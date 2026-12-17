import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { inflateSync } from 'node:zlib';
import { JSDOM } from 'jsdom';
import { cvEn as cv } from '../src/data/cv-en.ts';
import { formatPeriod } from '../src/resume-dates.ts';

const pages = [
  ['index.html', 'Resume', '/react-cv/'],
  ['projects/index.html', 'Projects', '/react-cv/projects'],
  ['contracts/index.html', 'Contracts', '/react-cv/contracts'],
];

function decodeHexUnicode(hex) {
  let out = '';
  for (let i = 0; i < hex.length; i += 4) {
    out += String.fromCodePoint(Number.parseInt(hex.slice(i, i + 4), 16));
  }
  return out;
}

function parseToUnicodeCMap(cmap) {
  const map = new Map();
  for (const match of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const line of match[1].trim().split('\n')) {
      const m = line.match(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/);
      if (m) map.set(m[1].toLowerCase().padStart(4, '0'), decodeHexUnicode(m[2]));
    }
  }
  for (const match of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const line of match[1].trim().split('\n')) {
      const arrayRange = line.match(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*\[([^\]]+)\]/);
      if (arrayRange) {
        let code = Number.parseInt(arrayRange[1], 16);
        for (const item of arrayRange[3].matchAll(/<([0-9a-fA-F\s]+)>/g)) {
          map.set(
            code.toString(16).padStart(4, '0'),
            decodeHexUnicode(item[1].replaceAll(/\s+/g, '')),
          );
          code += 1;
        }
        continue;
      }
      const seqRange = line.match(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/);
      if (seqRange) {
        const start = Number.parseInt(seqRange[1], 16);
        const end = Number.parseInt(seqRange[2], 16);
        let target = Number.parseInt(seqRange[3], 16);
        for (let code = start; code <= end; code += 1) {
          map.set(code.toString(16).padStart(4, '0'), String.fromCodePoint(target));
          target += 1;
        }
      }
    }
  }
  return map;
}

function extractPdfText(pdfBuffer) {
  const raw = pdfBuffer.toString('latin1');
  const objects = new Map();
  for (const match of raw.matchAll(/(\d+)\s+0\s+obj\b([\s\S]*?)endobj/g)) {
    let stream = '';
    const streamOffset = match[0].indexOf('stream\n');
    if (streamOffset !== -1) {
      const start = match.index + streamOffset + 7;
      const end = raw.indexOf('\nendstream', start);
      if (end !== -1) {
        try {
          stream = inflateSync(pdfBuffer.subarray(start, end)).toString('utf8');
        } catch {
          stream = '';
        }
      }
    }
    objects.set(match[1], { body: match[2], stream });
  }

  const pages = [];
  for (const object of objects.values()) {
    if (!/\/Type\s*\/Page\b/.test(object.body)) continue;
    const resourcesId = object.body.match(/\/Resources\s+(\d+)\s+0\s+R/)?.[1];
    const resourcesBody = resourcesId ? (objects.get(resourcesId)?.body ?? '') : object.body;
    const fonts = new Map();
    for (const fontMatch of resourcesBody.matchAll(/\/(F\d+)\s+(\d+)\s+0\s+R/g)) {
      const fontObject = objects.get(fontMatch[2]);
      const toUnicodeId = fontObject?.body.match(/\/ToUnicode\s+(\d+)\s+0\s+R/)?.[1];
      if (toUnicodeId) {
        fonts.set(fontMatch[1], parseToUnicodeCMap(objects.get(toUnicodeId)?.stream ?? ''));
      }
    }
    const contentsId = object.body.match(/\/Contents\s+(\d+)\s+0\s+R/)?.[1];
    const contentStream = contentsId ? (objects.get(contentsId)?.stream ?? '') : '';
    let currentFont = '';
    let lastY = null;
    const tokens = [];
    for (const token of contentStream.matchAll(
      /\/(F\d+)\s+[\d.]+\s+Tf|[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+([\d.-]+)\s+([\d.-]+)\s+Tm|\[(.*?)\]\s*TJ/g,
    )) {
      if (token[1]) {
        currentFont = token[1];
      } else if (token[3]) {
        const y = Number.parseFloat(token[3]);
        if (lastY !== null && Math.abs(lastY - y) > 2) tokens.push('\n');
        lastY = y;
      } else if (token[4]) {
        const cmap = fonts.get(currentFont);
        let run = '';
        for (const hex of token[4].matchAll(/<([0-9a-fA-F]+)>/g)) {
          const code = hex[1].toLowerCase();
          for (let i = 0; i < code.length; i += 4) {
            run += cmap?.get(code.slice(i, i + 4)) ?? '\uFFFD';
          }
        }
        tokens.push(run);
      }
    }
    pages.push(tokens.join(''));
  }
  return pages.join('\n');
}

test('the download button and both public CV URLs serve generated PDFs', async () => {
  const { document } = new JSDOM(await readFile('dist/index.html', 'utf8')).window;
  const link = document.querySelector('main a[download]');
  assert.equal(link?.getAttribute('href'), '/react-cv/resume.pdf');
  assert.equal(link.textContent.trim(), 'Download PDF');
  for (const file of ['resume.pdf', 'mykola diachok.pdf']) {
    const pdf = await readFile('dist/' + file);
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.ok(pdf.subarray(-32).toString().trimEnd().endsWith('%%EOF'));
    assert.ok(pdf.length <= 2_500_000, file + ' exceeds 2.5 MB');
    const raw = pdf.toString('latin1');
    const pageCount = raw.match(/\/Type\s*\/Page\b/g)?.length ?? 0;
    assert.ok(pageCount > 0 && pageCount <= 2, file + ' has ' + pageCount + ' pages');
    assert.ok(raw.includes('/ToUnicode'), file + ' is missing Unicode text mapping');

    const extracted = extractPdfText(pdf);
    assert.ok(!extracted.includes('\uFFFD'), file + ' has unmapped glyphs');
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
        ...(index < 6 ? [role.shotDescription.trim().replaceAll('**', '').replaceAll('`', '')] : []),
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
