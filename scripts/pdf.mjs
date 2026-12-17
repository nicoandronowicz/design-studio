// Usage: node scripts/pdf.mjs <file.html> [out.pdf]
// For multi-page documents (one .page element per sheet, CSS @page size set in the HTML).
// Writes, next to the HTML unless out.pdf says otherwise:
//   - one PDF with every page, in order (never one file per page)
//   - pages/page-01@2x.png ... for close review
//   - shot.png: all pages side by side, the contact sheet canvas.mjs shows
// Also runs layout checks: content running into the footer or off the page, missing fonts.
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [file, outArg] = process.argv.slice(2);
if (!file) { console.error('usage: pdf.mjs <file.html> [out.pdf]'); process.exit(1); }
const abs = path.resolve(file);
const dir = path.dirname(abs);
const out = path.resolve(outArg || path.join(dir, path.basename(abs, '.html') + '.pdf'));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
await page.goto('file://' + abs, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

// 1. Checks, on the screen layout (same geometry as print).
const report = await page.evaluate(() => {
  const issues = [];
  const pages = [...document.querySelectorAll('.page')];
  pages.forEach((p, i) => {
    const pr = p.getBoundingClientRect();
    const footer = p.querySelector('.footer');
    const limit = footer ? footer.getBoundingClientRect().top - 6 : pr.bottom;
    for (const el of p.querySelectorAll('*')) {
      if (footer && (el === footer || footer.contains(el))) continue;
      if (el.closest('.running-head')) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.bottom > limit + 0.5) { issues.push(`page ${i + 1}: "${(el.textContent || el.className).trim().slice(0, 40)}" runs into the footer by ${Math.round(r.bottom - limit)}px`); break; }
      if (r.right > pr.right - 1 || r.left < pr.left + 1) { issues.push(`page ${i + 1}: "${(el.textContent || el.className).trim().slice(0, 40)}" touches the page edge`); break; }
    }
    // text that overflows its own box (clipped or squeezed)
    for (const el of p.querySelectorAll('p, span, div, td, dt, dd, h1, h2, h3, li')) {
      if (el.children.length) continue;
      if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') issues.push(`page ${i + 1}: text overflows "${el.textContent.trim().slice(0, 40)}"`);
    }
  });
  // placeholders left from the template: [Client], [000,000]...
  const left = (document.body.innerText.match(/\[[^\]\n]{1,60}\]/g) || []);
  if (left.length) issues.push(`${left.length} template placeholder(s) left, e.g. ${[...new Set(left)].slice(0, 4).join(' ')}`);
  // page numbers "01 / 04" must match the real count
  const nums = [...document.querySelectorAll('.footer span:last-child')].map(s => s.textContent.trim());
  nums.forEach((t, i) => { const m = t.match(/^(\d+)\s*\/\s*(\d+)$/); if (m && (+m[1] !== i + 1 || +m[2] !== pages.length)) issues.push(`page ${i + 1}: footer says "${t}"`); });
  const used = [...new Set([...document.querySelectorAll('body *')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))];
  return { pages: pages.length, issues, used };
});

// 2. One PDF with every page.
await page.emulateMedia({ media: 'print' });
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await page.emulateMedia({ media: 'screen' });

// 3. Page PNGs at 2x (no screen shadow around the sheets).
await page.addStyleTag({ content: '.page { box-shadow: none !important; }' });
const pngDir = path.join(dir, 'pages');
fs.mkdirSync(pngDir, { recursive: true });
const handles = await page.$$('.page');
for (let i = 0; i < handles.length; i++) {
  await handles[i].screenshot({ path: path.join(pngDir, `page-${String(i + 1).padStart(2, '0')}@2x.png`) });
}

// 4. Contact sheet for the canvas: every page side by side.
await page.addStyleTag({ content: `
  body { display: flex; gap: 32px; padding: 32px !important; width: max-content; background: #D9D6CF; }
  .page { margin: 0 !important; flex: none; }` });
const size = await page.evaluate(() => ({ w: document.body.scrollWidth, h: document.body.scrollHeight }));
const sheet = await browser.newPage({ viewport: { width: size.w, height: size.h }, deviceScaleFactor: 1 });
await sheet.setContent(await page.content(), { waitUntil: 'networkidle' });
await sheet.evaluate(() => document.fonts.ready);
await sheet.screenshot({ path: path.join(dir, 'shot.png'), fullPage: true });
await browser.close();

// The fonts actually used for text, so a fallback is never silent.
const { execSync } = await import('node:child_process');
const installed = (f) => { try { return execSync(`fc-list | grep -i "${f}"`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().length > 0; } catch { return false; } };
const missing = report.used.filter(f => !['system-ui', 'ui-monospace', 'monospace', 'sans-serif'].includes(f) && !installed(f));

console.log(out);
console.log(`pages: ${report.pages}  ·  page PNGs: ${pngDir}  ·  contact sheet: ${path.join(dir, 'shot.png')}`);
console.log('fonts used:', report.used.join(', '), missing.length ? `  ·  NOT INSTALLED (fallback in use): ${missing.join(', ')}` : '');
if (report.issues.length) { console.log('layout issues:'); for (const i of report.issues) console.log('  - ' + i); }
else console.log('layout checks: ok');
