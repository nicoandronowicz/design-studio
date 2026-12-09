// Build a moodboard board from quick sketches and references.
// Usage: node scripts/moodboard.mjs <job>/moodboard/m1 [--format social-x] [--inline] [--no-render]
// Expects:
//   <dir>/<id>/index.html     one quick sketch per folder (any id: s01, s02...)
//   <dir>/<id>/meta.json      { "structure": "...", "scale": "...", "motif": "...", "idea": "one line" }
//   <dir>/refs/refs.json      optional: [{ "file": "refs/x.png", "note": "what to steal", "axis": "structure" }]
// Renders each sketch to shot.png (via scripts/render.mjs) and writes <dir>/moodboard.html:
// sketches grouped by structure, tagged by scale and motif, references in a strip, a pick field per tile.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const dir = path.resolve(args.find(a => !a.startsWith('--')) || '.');
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const inline = args.includes('--inline'), noRender = args.includes('--no-render');
const studio = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const formats = JSON.parse(fs.readFileSync(path.join(studio, 'templates', 'formats.json'), 'utf8'));
const fmt = formats[opt('format', 'social-x')] || formats['social-x'];

const sketches = fs.readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'index.html')))
  .map(d => {
    const metaFile = path.join(dir, d.name, 'meta.json');
    const meta = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, 'utf8')) : {};
    return { id: d.name, ...meta };
  }).sort((a, b) => (a.structure || '').localeCompare(b.structure || '') || a.id.localeCompare(b.id));

if (!noRender) for (const s of sketches)
  execFileSync('node', [path.join(studio, 'scripts', 'render.mjs'), path.join(dir, s.id, 'index.html'), `${fmt.w}x${fmt.h}`], { stdio: 'ignore' });

const refsFile = path.join(dir, 'refs', 'refs.json');
const refs = fs.existsSync(refsFile) ? JSON.parse(fs.readFileSync(refsFile, 'utf8')) : [];
const src = rel => {
  const f = path.join(dir, rel);
  if (!inline || !fs.existsSync(f)) return rel;
  const ext = path.extname(f).slice(1).replace('jpg', 'jpeg');
  return `data:image/${ext};base64,` + fs.readFileSync(f).toString('base64');
};
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const groups = {};
for (const s of sketches) (groups[s.structure || 'other'] ||= []).push(s);
const tile = s => `
  <figure data-id="${esc(s.id)}">
    <img src="${src(`${s.id}/shot.png`)}" alt="${esc(s.idea)}" loading="lazy">
    <figcaption><b>${esc(s.id)}</b><span>${esc(s.scale)} · ${esc(s.motif)}</span><p>${esc(s.idea)}</p></figcaption>
  </figure>`;
const job = path.basename(path.dirname(path.dirname(dir)));
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(job)} moodboard</title><style>
:root{--bg:#f4f4f2;--fg:#1d1d1b;--muted:#6b6b66;--card:#fff;--line:#e2e2de}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#161615;--fg:#f2f2ef;--muted:#9a9a94;--card:#222220;--line:#33332f}}
:root[data-theme="dark"]{--bg:#161615;--fg:#f2f2ef;--muted:#9a9a94;--card:#222220;--line:#33332f}
body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.4 Inter,system-ui,sans-serif;padding:24px 16px}
h1{font-size:15px;font-weight:600;margin:0 0 4px}.sub{color:var(--muted);margin:0 0 24px}
h2{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:28px 0 10px;border-top:1px solid var(--line);padding-top:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:16px}
figure{margin:0;background:var(--card);border-radius:6px;overflow:hidden}
img{display:block;width:100%;height:auto}
figcaption{padding:8px 10px}figcaption b{font-size:12px;margin-right:8px}figcaption span{color:var(--muted);font-size:12px}
figcaption p{margin:4px 0 0}
.refs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(180px,100%),1fr));gap:12px}
.refs figure p{color:var(--muted);font-size:12px}
</style></head><body>
<h1>${esc(job)} / ${esc(path.basename(dir))}</h1>
<p class="sub">${sketches.length} sketches. Pick 2-4 to take into exploration, or combine parts: "structure of s03 + motif of s07".</p>
${Object.entries(groups).map(([g, list]) => `<h2>${esc(g)}</h2><div class="grid">${list.map(tile).join('')}</div>`).join('\n')}
${refs.length ? `<h2>References</h2><div class="refs">${refs.map(r => `<figure><img src="${src(r.file)}" alt="${esc(r.note)}" loading="lazy"><figcaption><span>${esc(r.axis)}</span><p>${esc(r.note)}</p></figcaption></figure>`).join('')}</div>` : ''}
</body></html>`;
const out = path.join(dir, 'moodboard.html');
fs.writeFileSync(out, html);
console.log(`${sketches.length} sketches, ${refs.length} refs -> ${out}`);
