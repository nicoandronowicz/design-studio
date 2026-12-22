// Animated deck proposal: scaffold, check, screenshots and PDF.
//   node scripts/deck.mjs new <dir> [brand]     copy the template (and the brand's licensed fonts, if synced) into <dir>
//   node scripts/deck.mjs check <dir>           layout, copy and behaviour checks
//   node scripts/deck.mjs shots <dir> [n ...]   shots/NN.png per slide (all by default) and shot.png, the contact sheet
//   node scripts/deck.mjs pdf <dir> [out.pdf]   one PDF, one slide per page
// Each command but `new` serves <dir> on a free local port, so relative paths behave as they do online.
import { createRequire } from 'node:module';
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const [cmd, dirArg, ...rest] = process.argv.slice(2);
if (!['new', 'check', 'shots', 'pdf'].includes(cmd) || !dirArg) { console.error('usage: deck.mjs new|check|shots|pdf <dir> [...]'); process.exit(1); }
const root = path.resolve(import.meta.dirname, '..'), dir = path.resolve(dirArg);

if (cmd === 'new') {
  if (fs.existsSync(path.join(dir, 'index.html'))) { console.error(`${dir} already has a deck`); process.exit(1); }
  fs.cpSync(path.join(root, 'templates/deliveries/animated-deck-proposal/template'), dir, { recursive: true });
  const src = path.join(root, 'projects', rest[0] || 'aerolab', 'brand/fonts'), got = [];
  const find = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'trial' ? [] : find(path.join(d, e.name))) : [path.join(d, e.name)]) : [];
  for (const f of find(src)) if (/^(ABCRepro-(Regular|Medium)|Inter)\.woff2$/.test(path.basename(f))) { fs.copyFileSync(f, path.join(dir, 'assets/fonts', path.basename(f))); got.push(path.basename(f)); }
  console.log(dir); console.log(got.length ? `fonts: ${got.join(', ')}` : `fonts: none in ${path.relative(root, src)}. Run scripts/fonts/install.sh first, or the deck falls back to installed fonts`);
  process.exit(0);
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const f = path.join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(dir + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;
const { chromium } = require('playwright');
let browser; try { browser = await chromium.launch(); } catch { browser = await chromium.launch({ channel: 'chrome', args: ['--no-sandbox'] }); }
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const issues = [], notes = [];
page.on('pageerror', e => issues.push(`script error: ${e.message}`));
page.on('response', r => { if (r.status() >= 400 && !/fonts\/|favicon/.test(r.url())) issues.push(`missing file: ${r.url().replace(base, '')}`); });
const open = async () => { await page.goto(base + 'index.html?print'); await page.waitForSelector('body[data-ready]'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(600); };
await open();
const slides = page.locator('#stage>.s'), total = await slides.count();

if (cmd === 'shots') {
  const out = path.join(dir, 'shots'); fs.mkdirSync(out, { recursive: true });
  const want = rest.length ? rest.map(Number) : Array.from({ length: total }, (_, i) => i + 1), thumbs = [];
  for (const n of want) { const b = await slides.nth(n - 1).screenshot({ path: path.join(out, `${String(n).padStart(2, '0')}.png`) }); thumbs.push(b.toString('base64')); }
  const sheet = await browser.newPage({ viewport: { width: 1960, height: 600 } });
  await sheet.setContent(`<body style="margin:0;padding:16px;background:#77736a;display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${thumbs.map(t => `<img style="width:100%;display:block" src="data:image/png;base64,${t}">`).join('')}`);
  await sheet.screenshot({ path: path.join(dir, 'shot.png'), fullPage: true });
  console.log(`${want.length} slides -> ${out}\ncontact sheet -> ${path.join(dir, 'shot.png')}`);
}

if (cmd === 'pdf') {
  // Chrome stores WebP uncompressed inside a PDF. Opaque images are swapped for JPEG first, which keeps the file small.
  await page.evaluate(async () => {
    const jpeg = async src => {
      const im = new Image(); im.src = src; await im.decode(); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i] < 255) return null;
      return c.toDataURL('image/jpeg', .88);
    };
    for (const im of document.querySelectorAll('img[src*=".webp"]')) { const j = await jpeg(im.src); if (j) { im.src = j; await im.decode(); } }
    for (const e of document.querySelectorAll('*')) { const b = getComputedStyle(e).backgroundImage, m = [...b.matchAll(/url\("([^"]+\.webp)"\)/g)]; if (!m.length) continue; let v = b; for (const k of m) { const j = await jpeg(k[1]); if (j) v = v.replace(k[1], j); } e.style.backgroundImage = v; }
  });
  const out = path.resolve(rest[0] || path.join(dir, '..', path.basename(dir) + '.pdf'));
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  console.log(`${out}  ·  ${total} slides  ·  ${(fs.statSync(out).size / 1e6).toFixed(1)} MB`);
}

if (cmd === 'check') {
  const r = await page.evaluate(() => {
    const issues = [], notes = [], S = [...document.querySelectorAll('#stage>.s')];
    const rows = e => { const g = document.createRange(); g.selectNodeContents(e); const t = [...g.getClientRects()].filter(q => q.width > 1).map(q => q.top).sort((a, b) => a - b); return t.filter((y, i) => !i || y - t[i - 1] > 6).length; };
    const short = e => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 38);
    S.forEach((s, i) => {
      const at = `slide ${i + 1} (${s.dataset.t || s.dataset.sec})`, b = s.getBoundingClientRect(), add = m => issues.push(`${at}: ${m}`);
      const inPhone = e => e.closest('.ph'), vis = e => { const q = e.getBoundingClientRect(); return q.width && q.height; };
      // safe zone: nothing but the footer, phones and full-bleed art below 930 px or past the sides
      const T = [...s.querySelectorAll('h1,h2,h3,p,li,td,b,small,.lg,.it,.loop,.br,.bxx')].filter(e => !inPhone(e) && !e.closest('.gal,.bento,.pulse,.noprint') && vis(e));
      const low = T.filter(e => e.getBoundingClientRect().bottom - b.top > 936), wide = T.filter(e => { const q = e.getBoundingClientRect(); return q.right - b.left > 1802 || q.left - b.left < 118; });
      if (low.length) add(`${low.length} element(s) under the safe zone, e.g. "${short(low[0])}"`);
      if (wide.length) add(`${wide.length} element(s) past the side margins, e.g. "${short(wide[0])}"`);
      s.querySelectorAll('.br,.ph3,.it,.pc,.loop,.role').forEach(e => { if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) add(`text does not fit in its box: "${short(e)}"`); });
      // items side by side or in one list have the same number of lines
      const G = {}; s.querySelectorAll('.li>div>span,.loop>p,.pc>p,.fact>span,.role>p,.pl p,.nn p,.inc>div').forEach(e => { if (inPhone(e)) return; const c = e.closest('.steps,.trio,.pipe,.facts,.ppl,.pl,.mom,.inc,.g2,.wk') || e.closest('.li')?.parentElement; if (c) (G[c.className] ||= []).push(rows(e)); });
      Object.values(G).forEach(l => { if (new Set(l).size > 1) add(`uneven text lines across items: ${l.join(' ')}`); });
      // copy
      s.querySelectorAll('h1,h2').forEach(h => { const t = (h.getAttribute('aria-label') || h.textContent).trim(); if (/[.:]$/.test(t)) add(`title ends in "${t.slice(-1)}"`); if (h.tagName === 'H2' && t.replace(/\[[^\]]*\]/g, 'x').split(/\s+/).length > 4) add(`title is a phrase, not a label: "${t}"`); });
      const txt = s.innerText; if (/—/.test(txt)) add('em dash in the copy');
      s.querySelectorAll('p').forEach(p => { if (inPhone(p) || p.children.length || rows(p) < 2) return; const w = p.textContent.trimEnd(), k = w.lastIndexOf(' '), n = p.firstChild; if (k < 0 || n?.nodeType !== 3) return; const g = (a, z) => { const r = document.createRange(); r.setStart(n, a); r.setEnd(n, z); return r.getBoundingClientRect().top; }; if (g(k + 1, w.length) - g(k - 1, k) > 6) add(`last line is one word: "${w.slice(k + 1)}"`); });
      // images: at least 1.2 px of file per px on the slide
      s.querySelectorAll('img').forEach(m => { const q = m.getBoundingClientRect(); if (q.width > 60 && m.naturalWidth && !/\.svg|^data:/.test(m.src) && m.naturalWidth < q.width * 1.2) add(`low resolution image: ${m.src.split('/').pop()} (${m.naturalWidth}px shown at ${Math.round(q.width)}px)`); });
      const body = [...s.children].filter(e => !e.matches('.f,.k')).map(e => e.innerText || '').join('\n'), left = [...new Set(body.match(/\[[^\]\n]{1,60}\]/g) || [])], todo = s.querySelectorAll('.todo').length;
      if (left.length || todo) notes.push(`${at}: ${left.length} placeholder(s)${left.length ? ` ${left.slice(0, 3).join(' ')}` : ''}${todo ? `, ${todo} yellow marker(s)` : ''}`);
    });
    const hd = [document.title, document.body.dataset.header, document.body.dataset.footer].join(' ').match(/\[[^\]]+\]/g); if (hd) notes.unshift(`page title and header: ${[...new Set(hd)].join(' ')}`);
    return { issues, notes, fonts: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))] };
  });
  issues.push(...r.issues); notes.push(...r.notes);
  // logos: the artwork, not the file box, is what has to sit in the middle of its cell
  const cells = page.locator('.lgw span');
  for (let i = 0; i < await cells.count(); i++) {
    if (!await cells.nth(i).locator('img').count()) continue;
    const png = (await cells.nth(i).screenshot()).toString('base64');
    const off = await page.evaluate(async b => { const m = new Image(); m.src = 'data:image/png;base64,' + b; await m.decode(); const c = document.createElement('canvas'); c.width = m.width; c.height = m.height; const x = c.getContext('2d'); x.drawImage(m, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; const bg = [0, 1, 2].map(k => d[(5 * c.width + 5) * 4 + k]); let l = 1e9, r = 0; for (let y = 4; y < c.height - 4; y++) for (let q = 0; q < c.width; q++) { const p = (y * c.width + q) * 4; if (Math.abs(d[p] - bg[0]) + Math.abs(d[p + 1] - bg[1]) + Math.abs(d[p + 2] - bg[2]) > 90) { l = Math.min(l, q); r = Math.max(r, q); } } return Math.round((l + r) / 2 - c.width / 2); }, png);
    if (Math.abs(off) > 6) issues.push(`client logo ${i + 1}: artwork is ${Math.abs(off)}px off centre. Crop the file to its artwork`);
  }
  // behaviour: tapping the phone stays on the slide, the prototype comes back to it
  if (await page.locator('#prototype').count()) {
    await page.goto(base + 'index.html#prototype'); await page.waitForTimeout(900); const before = page.url();
    for (let i = 0; i < 2; i++) { await page.locator('.s.on .tapme .tab [data-go]').nth(i).click(); await page.waitForTimeout(700); }
    if (page.url() !== before) issues.push('tapping the phone moved the deck to another slide');
    if (fs.existsSync(path.join(dir, 'prototype.html'))) {
      await page.goto(base + 'prototype.html'); await page.locator('a[href^="index.html"]').click(); await page.waitForTimeout(900);
      if (page.url() !== before) issues.push('the prototype does not come back to its slide');
    }
  }
  console.log(`slides: ${total}  ·  fonts loaded: ${r.fonts.join(', ') || 'none (fallback in use)'}`);
  if (notes.length) console.log(`still open:\n${notes.map(n => '  - ' + n).join('\n')}`);
  console.log(issues.length ? `issues:\n${issues.map(n => '  - ' + n).join('\n')}` : 'checks: ok');
  if (issues.length) process.exitCode = 1;
}
await browser.close(); server.close();
