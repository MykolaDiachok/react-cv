import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { JSDOM } from 'jsdom';
import { cvEn as cv } from '../src/data/cv-en.ts';
import { formatPeriod } from '../src/resume-dates.ts';

const pages = [
  ['index.html', 'Resume', '/react-cv/'],
  ['projects/index.html', 'Projects', '/react-cv/projects'],
  ['contracts/index.html', 'Contracts', '/react-cv/contracts'],
];

test('resume.json exposes the public profile with stable IDs and ISO dates', async () => {
  const profile = JSON.parse(await readFile('dist/resume.json', 'utf8'));
  const select = (record, keys) =>
    Object.fromEntries(
      keys
        .split(' ')
        .filter((key) => record[key] !== undefined)
        .map((key) => [key, record[key]]),
    );
  const date = (value) => value?.toISOString().slice(0, 10);
  const projectFields = 'id name description role maturity skills startDate endDate';
  const projectIds = new Set();
  const assertProject = (project, source, portfolio = false) => {
    const expected = {
      ...select(
        source,
        portfolio ? projectFields + ' achievements impact caseStudy' : projectFields,
      ),
      skills: source.skills ?? [],
    };
    for (const key of ['startDate', 'endDate']) {
      if (source[key]) expected[key] = date(source[key]);
    }
    assert.deepEqual(project, expected);
    assert.ok(!projectIds.has(project.id), 'Duplicate project ID: ' + project.id);
    projectIds.add(project.id);
  };

  assert.equal(profile.schemaVersion, 1);
  if (profile.sourceCommitSha !== undefined) assert.match(profile.sourceCommitSha, /^[\da-f]{40}$/);
  if (/^[\da-f]{40}$/i.test(process.env.GITHUB_SHA ?? '')) {
    assert.equal(profile.sourceCommitSha, process.env.GITHUB_SHA.toLowerCase());
  }
  const profileFields =
    'id name title summary description location workAuthorization email phone profiles specialization';
  assert.deepEqual(select(profile, profileFields), select(cv, profileFields));
  const fields = Object.keys(select(cv, profileFields)).concat(
    'schemaVersion',
    'skills',
    'experiences',
    'projects',
    'aiProjectIds',
    'education',
    'languages',
    ...(profile.sourceCommitSha === undefined ? [] : ['sourceCommitSha']),
  );
  assert.deepEqual(Object.keys(profile).sort(), fields.sort());
  assert.deepEqual(
    profile.skills,
    cv.skills.map(({ id, name }) => ({ id, name })),
  );
  assert.deepEqual(profile.languages, cv.languages ?? []);
  assert.equal(profile.experiences.length, cv.experiences.length);
  assert.equal(new Set(profile.experiences.map(({ id }) => id)).size, cv.experiences.length);
  for (const [index, source] of cv.experiences.entries()) {
    const { projects, ...role } = profile.experiences[index];
    assert.deepEqual(role, {
      ...select(
        source,
        'id jobTitle companyName companyNameLocal companyDescription location link careerNote',
      ),
      startDate: date(source.startDate),
      endDate: date(source.endDate) ?? null,
      description: source.shotDescription,
      keyFeatures: source.keyFeatures ?? [],
      skills: source.skills ?? [],
    });
    assert.equal(projects.length, (source.projects ?? []).length);
    for (const [projectIndex, project] of (source.projects ?? []).entries()) {
      assertProject(projects[projectIndex], project);
    }
  }
  assert.equal(profile.projects.length, (cv.projects ?? []).length);
  for (const [index, project] of (cv.projects ?? []).entries()) {
    assertProject(profile.projects[index], project, true);
  }
  assert.deepEqual(
    profile.aiProjectIds,
    cv.ai.projects.map(({ id }) => id),
  );
  assert.ok(
    profile.aiProjectIds.every((id) => projectIds.has(id)),
    'An AI project reference is unresolved',
  );
  assert.deepEqual(
    profile.education,
    (cv.educations ?? []).map((school) => ({
      ...select(school, 'id institutionName degree description location link'),
      startDate: date(school.startDate),
      ...(school.endDate ? { endDate: date(school.endDate) } : {}),
    })),
  );
});

test('featured projects render their summaries in static HTML', async () => {
  const { document } = new JSDOM(await readFile('dist/projects/index.html', 'utf8')).window;
  const section = document.querySelector('[aria-labelledby="case-studies"]');
  assert.ok(section);
  assert.equal(section.querySelector('h2')?.textContent.trim(), 'Featured projects');
  const projects = cv.projects.filter((project) => project.caseStudy);
  assert.ok(projects.length > 0);
  for (const project of projects) {
    const card = [...section.querySelectorAll('li')].find((item) =>
      item.querySelector('button')?.textContent.includes(project.name),
    );
    assert.ok(card, 'Missing featured project card: ' + project.name);
    const button = card.querySelector('button');
    assert.equal(button.getAttribute('aria-expanded'), 'false');
    const details = document.getElementById(button.getAttribute('aria-controls'));
    assert.ok(
      details?.hidden && card.contains(details),
      'Missing collapsed panel: ' + project.name,
    );
    assert.ok(
      !details.contains(card.querySelector('dl')),
      'The project summary should stay visible',
    );
    assert.deepEqual(
      [...card.querySelectorAll('dd')].map((item) => item.textContent),
      [project.caseStudy.problem, project.description, project.caseStudy.outcome],
    );
  }
});

function extractPdfText(file) {
  const script = [
    'import sys',
    'import pymupdf',
    'with pymupdf.open(sys.argv[1]) as document:',
    '    for page in document:',
    '        sys.stdout.buffer.write(page.get_text().encode("utf-8"))',
  ].join('\n');
  return execFileSync('python', ['-c', script, 'dist/' + file], { encoding: 'utf8' });
}

test('the download button and both public CV URLs serve generated PDFs', async () => {
  const { document } = new JSDOM(await readFile('dist/index.html', 'utf8')).window;
  const link = document.querySelector('main a[download]');
  assert.equal(link?.getAttribute('href'), '/react-cv/resume.pdf');
  assert.equal(link.textContent.trim(), 'Download PDF');
  let firstExtracted;
  for (const file of ['resume.pdf', 'mykola diachok.pdf']) {
    const pdf = await readFile('dist/' + file);
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.ok(pdf.subarray(-32).toString().trimEnd().endsWith('%%EOF'));
    assert.ok(pdf.length <= 2_500_000, file + ' exceeds 2.5 MB');
    const raw = pdf.toString('latin1');
    const pageCount = raw.match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    assert.ok(pageCount > 0 && pageCount <= 2, file + ' has ' + pageCount + ' pages');
    assert.ok(raw.includes('/ToUnicode'), file + ' is missing Unicode text mapping');

    if (process.env.CV_VERIFY_PDF_TEXT === '1') {
      const extracted = extractPdfText(file);
      assert.ok(!extracted.includes('\uFFFD'), file + ' has unmapped glyphs');
      if (firstExtracted === undefined) firstExtracted = extracted;
      else assert.equal(extracted, firstExtracted, 'Both PDF URLs should contain the same text');
      const headings = [
        'Professional Summary',
        'Technical Skills',
        'Professional Experience',
        'AI Engineering & Automation',
        'Education',
        'Languages',
      ];
      let previousHeading = -1;
      for (const heading of headings) {
        const index = extracted.indexOf(heading);
        assert.ok(
          index > previousHeading,
          file + ' has a missing or misordered heading: ' + heading,
        );
        previousHeading = index;
      }
      const normalized = extracted.replaceAll(/\s+/g, ' ');
      const compact = extracted.replaceAll(/\s+/g, '');
      const expected = [
        cv.name,
        cv.title,
        cv.summary,
        cv.location,
        cv.workAuthorization,
        cv.email,
        cv.phone,
        ...cv.specialization,
        ...cv.skills.map((skill) => skill.name),
        ...cv.ai.projects.flatMap((project) => [
          project.name,
          project.maturity,
          project.description,
          ...project.skills,
        ]),
        ...cv.experiences.flatMap((role, index) => [
          role.jobTitle,
          role.companyName,
          formatPeriod(role.startDate, role.endDate),
          ...(role.careerNote ? [role.careerNote] : []),
          ...(index < 6
            ? [role.shotDescription.trim().replaceAll('**', '').replaceAll('`', '')]
            : []),
        ]),
        ...cv.educations.flatMap((education) => [
          education.degree,
          education.institutionName,
          formatPeriod(education.startDate, education.endDate),
        ]),
        ...cv.languages.map((language) => `${language.name} (${language.proficiency})`),
      ];
      for (const value of expected) {
        assert.ok(
          normalized.includes(value) || compact.includes(value.replaceAll(/\s+/g, '')),
          file + ' missing extracted PDF text: ' + value,
        );
      }
    }
  }
  const print = await readFile('dist/resume-print/index.html', 'utf8');
  assert.ok(print.includes('/react-cv/resume.pdf'));
  assert.ok(print.includes('noindex'));
  const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
  assert.ok(!sitemap.includes('/resume-print/'));
  assert.ok(sitemap.includes('/react-cv/'));
});

test('static resume contains the shared profile, employment, education and AI work', async () => {
  const { document } = new JSDOM(await readFile('dist/index.html', 'utf8')).window;
  const main = document.querySelector('main');
  const text = main.textContent.replace(/\s+/g, ' ');
  const expected = [
    cv.name,
    cv.title,
    cv.summary,
    cv.location,
    cv.workAuthorization,
    cv.email,
    cv.phone,
    ...cv.specialization,
    ...cv.skills.map((skill) => skill.name),
  ];
  for (const role of cv.experiences) {
    expected.push(role.companyName, role.jobTitle, formatPeriod(role.startDate, role.endDate));
  }
  for (const education of cv.educations) {
    expected.push(
      education.institutionName,
      education.degree,
      formatPeriod(education.startDate, education.endDate),
    );
  }
  for (const value of expected) assert.ok(text.includes(value), 'Missing field: ' + value);
  for (const language of cv.languages) {
    const term = [...main.querySelectorAll('dt')].find(
      (item) => item.textContent === language.name,
    );
    assert.equal(term?.nextElementSibling?.textContent, language.proficiency);
  }
  const section = main.querySelector('#ai-engineering');
  assert.equal(section.textContent.trim(), 'AI Engineering & Automation');
  const projects = [...section.parentElement.querySelectorAll('li')];
  for (const project of cv.ai.projects) {
    const item = projects.find((row) => row.querySelector('h3')?.textContent === project.name);
    assert.ok(item?.textContent.includes(project.maturity));
    assert.ok(item.textContent.includes(project.description));
  }
});

for (const [file, name, path] of pages) {
  test(`${name} renders with GitHub Pages navigation`, async () => {
    const html = await readFile(`dist/${file}`, 'utf8');
    const document = new JSDOM(html).window.document;
    const person = JSON.parse(
      document.querySelector('script[type="application/ld+json"]').textContent,
    );
    assert.equal(person['@type'], 'Person');
    assert.equal(person.name, cv.name);
    assert.equal(person.jobTitle, cv.title);
    assert.equal(person.description, cv.summary);
    assert.deepEqual(
      person.worksFor.map((org) => org.name),
      cv.experiences.filter((role) => !role.endDate).map((role) => role.companyName),
    );
    assert.deepEqual(person.sameAs, Object.values(cv.profiles));
    assert.deepEqual(
      person.knowsLanguage,
      cv.languages.map((language) => language.name),
    );
    assert.ok(person.knowsAbout.includes('Model Context Protocol (MCP)'));
    assert.equal(document.querySelectorAll('h1').length, 1);
    assert.ok(document.title.includes(cv.title));
    assert.equal(document.querySelector('meta[property="og:title"]').content, document.title);
    assert.equal(
      document.querySelector('meta[property="og:description"]').content,
      document.querySelector('meta[name="description"]').content,
    );
    assert.ok(document.querySelector('main')?.textContent.trim());
    const canonical = document.querySelector('link[rel="canonical"]').href;
    assert.equal(new URL(canonical).pathname.replace(/\/$/, ''), path.replace(/\/$/, ''));
    const navigation = document.querySelector('nav');
    const active = navigation.querySelectorAll('a[aria-current="page"]');
    assert.equal(active.length, 1);
    assert.equal(active[0].textContent.trim(), name);
    for (const [, label, target] of pages) {
      const link = [...navigation.querySelectorAll('a')].find(
        (item) => item.textContent.trim() === label,
      );
      assert.equal(link?.getAttribute('href'), target);
    }
  });
}
