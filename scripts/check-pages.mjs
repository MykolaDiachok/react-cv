import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';

const pages = [
  ['index.html', 'Resume', '/react-cv/'],
  ['projects/index.html', 'Projects', '/react-cv/projects'],
  ['contracts/index.html', 'Contracts', '/react-cv/contracts'],
];

test('the download button and both public CV URLs serve generated PDFs', async () => {
  const { document } = new JSDOM(await readFile('dist/index.html', 'utf8')).window;
  const link = document.querySelector('main a[download]');
  assert.equal(link?.getAttribute('href'), '/react-cv/resume.pdf');
  assert.equal(link.textContent.trim(), 'Download PDF');
  for (const file of ['resume.pdf', 'mykola diachok.pdf']) {
    const pdf = await readFile('dist/' + file);
    assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    assert.ok(pdf.subarray(-32).toString().trimEnd().endsWith('%%EOF'));
  }
});

for (const [file, name, path] of pages) {
  test(`${name} renders with GitHub Pages navigation`, async () => {
    const html = await readFile(`dist/${file}`, 'utf8');
    const document = new JSDOM(html).window.document;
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
