// Builds public/index.html and the CV PDF from profile.yaml.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseProfile } from './profile.mjs';
import { renderSite } from './site.mjs';
import { renderCv } from './cv.mjs';

process.chdir(join(import.meta.dirname, '..'));

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((path) => path && existsSync(path));
if (!chrome) throw new Error('The CV is printed with Chrome, which was not found. Set CHROME_PATH to its program file.');

const profile = parseProfile(readFileSync('profile.yaml', 'utf8'));
const work = mkdtempSync(join(tmpdir(), 'cv-'));
try {
  writeFileSync(join(work, 'cv.html'), renderCv(profile));
  // Chrome embeds a variable font as drawn shapes, so the CV uses fixed weights instead of the page's font file.
  for (const weight of [400, 700]) {
    copyFileSync(`node_modules/@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${weight}-normal.woff2`, join(work, `${weight}.woff2`));
  }
  execFileSync(chrome, [
    '--headless',
    ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
    `--user-data-dir=${join(work, 'chrome')}`,
    '--no-pdf-header-footer',
    `--print-to-pdf=${join(work, 'cv.pdf')}`,
    `file://${join(work, 'cv.html')}`,
  ], { stdio: 'pipe', timeout: 60_000 });
  copyFileSync(join(work, 'cv.pdf'), 'public/hogni-gylfason-cv.pdf');
} finally {
  rmSync(work, { recursive: true, force: true });
}
writeFileSync('public/index.html', renderSite(profile));
console.log('Built public/index.html and public/hogni-gylfason-cv.pdf');
