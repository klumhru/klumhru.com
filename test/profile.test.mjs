import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseProfile } from '../build/profile.mjs';
import { renderSite } from '../build/site.mjs';
import { renderCv } from '../build/cv.mjs';
import { pdfText, htmlText } from './text.mjs';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url));
const profile = parseProfile(await read('profile.yaml').then(String));

test('a fact is filled in wherever the wording names it', () => {
  const { line } = parseProfile('facts: {years: 25}\nline: More than {years} years');
  assert.equal(line, 'More than 25 years');
});

test('wording that names a missing fact is an error', () => {
  assert.throws(() => parseProfile('facts: {years: 25}\nline: "{yaers} years"'), /yaers/);
});

test('text is escaped in both pages', () => {
  const risky = structuredClone(profile);
  risky.site.intro = 'Games & <b>servers</b>';
  risky.cv.profile = 'Games & <b>servers</b>';
  for (const html of [renderSite(risky), renderCv(risky)]) {
    assert.ok(html.includes('Games &amp; &lt;b&gt;servers&lt;/b&gt;'));
  }
});

test('the committed page is what profile.yaml builds', async () => {
  assert.equal(String(await read('public/index.html')), renderSite(profile));
});

test('the committed CV says what profile.yaml says, on two pages', async () => {
  const { text, pages } = await pdfText(await read('public/hogni-gylfason-cv.pdf'));
  assert.equal(text, htmlText(renderCv(profile)));
  assert.equal(pages, 2);
});
