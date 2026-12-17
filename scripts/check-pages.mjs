import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';

const pages = [
  ['index.html', 'Resume', '/react-cv/'],
  ['projects/index.html', 'Projects', '/react-cv/projects'],
  ['contracts/index.html', 'Contracts', '/react-cv/contracts'],
];

for (const [file, name, path] of pages) {
  test(`${name} renders with GitHub Pages navigation`, async () => {
    const html = await readFile(`dist/${file}`, 'utf8');
    const document = new JSDOM(html).window.document;
    assert.ok(document.querySelector('main')?.textContent.trim());
    const canonical = document.querySelector('link[rel="canonical"]').href;
    assert.equal(new URL(canonical).pathname.replace(/\/$/, ''), path.replace(/\/$/, ''));
    for (const [, label, target] of pages) {
      const link = document.querySelector(`nav a[href="${target}"]`);
      assert.equal(link?.textContent.trim(), label);
    }
  });
}
