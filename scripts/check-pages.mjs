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
