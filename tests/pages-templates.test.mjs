// Pass 83: a small rendered-template test for each public page type.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const text = (rel) => fs.readFileSync(new URL('../docs/' + rel, import.meta.url), 'utf8');
const headingText = (html) => [...html.matchAll(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/gi)]
  .map((m) => m[1].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&middot;/g, '·').replace(/&#39;|&#x27;/g, "'").replace(/\s+/g, ' ').trim());

const CASES = [
  {
    name: 'carbon index',
    file: 'mockup/carbon/index.html',
    headings: ['Carbon, with the data shown.', 'Four pages.', 'The grid carbon figure in the data.', 'See where the estimates come from.'],
  },
  {
    name: 'pricing',
    file: 'mockup/pricing/index.html',
    headings: ['Plans and pricing.', 'Six plans. Test checkout, browser-only accounts, no retirement.', 'Plans side by side.', 'Start with one request.'],
  },
  {
    name: 'docs index',
    file: 'docs/index.html',
    headings: ['Kleen developer docs.', 'What is in the preview.'],
  },
];

for (const c of CASES) {
  test(`${c.name} has its headings and is not the 404 page`, () => {
    const html = text(c.file);
    const got = headingText(html);
    for (const h of c.headings) assert.ok(got.includes(h), `${c.file} should have heading: ${h}`);
    assert.ok(!/page not found/i.test(html), `${c.file} must not contain Page not found`);
    assert.ok(!/This page does not exist/i.test(html), `${c.file} must not contain the 404 message`);
  });
}
