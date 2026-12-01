// Usage: node scripts/canvas.mjs <round dir> [--inline] [--no-open]
// Builds canvas.html: every option's shot.png side by side, with idea + scores, linking to the live HTML.
// --inline embeds images as base64 so the file works on its own (e.g. published as an Artifact).
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';

const args = process.argv.slice(2);
const dir = path.resolve(args.find(a => !a.startsWith('--')) || '.');
const inline = args.includes('--inline');
const noOpen = args.includes('--no-open');

const options = fs.readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'shot.png')))
  .map(d => d.name).sort();

const scoresFile = path.join(dir, 'scores.json');
const scores = fs.existsSync(scoresFile) ? JSON.parse(fs.readFileSync(scoresFile, 'utf8')).options || {} : {};
const criticAvg = (o) => {
  if (o?.critic_avg != null) return Number(o.critic_avg);
  const v = Object.values(o?.critic || {}).filter(n => typeof n === 'number');
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const scoreFor = (opt) => {
  const o = scores[opt]; if (!o) return '';
  const parts = [];
  if (criticAvg(o) != null) parts.push(`critics ${criticAvg(o).toFixed(1)}`);
  if (o.human?.score != null) parts.push(`you ${o.human.score}`);
  return parts.join(' / ');
};
const sortKey = (opt) => scores[opt]?.human?.score ?? criticAvg(scores[opt]) ?? -1;
const ideaFor = (opt) => {
  if (scores[opt]?.idea) return scores[opt].idea;
  const f = path.join(dir, opt, 'rationale.md');
  if (!fs.existsSync(f)) return '';
  return fs.readFileSync(f, 'utf8').split('\n').map(s => s.replace(/^#+\s*/, '').trim()).find(Boolean) || '';
};
const esc = (s) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = (opt) => inline
  ? 'data:image/png;base64,' + fs.readFileSync(path.join(dir, opt, 'shot.png')).toString('base64')
  : `${opt}/shot.png`;

const cards = [...options].sort((a, b) => sortKey(b) - sortKey(a)).map(o => `
  <figure>
    <a href="${o}/index.html" target="_blank"><img src="${img(o)}" alt="Option ${o.toUpperCase()}"></a>
    <figcaption><b>${o.toUpperCase()}${scores[o]?.direction ? ' - ' + esc(scores[o].direction) : ''}</b>${scoreFor(o) ? `<span class="s">${esc(scoreFor(o))}</span>` : ''}<p>${esc(ideaFor(o))}</p></figcaption>
  </figure>`).join('');

const round = path.basename(dir);
const job = path.basename(path.dirname(path.dirname(dir)));
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(job)} ${round}</title><style>
:root{--bg:#f4f4f2;--fg:#1d1d1b;--muted:#6b6b66;--card:#fff}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#161615;--fg:#f2f2ef;--muted:#9a9a94;--card:#222220}}
:root[data-theme="dark"]{--bg:#161615;--fg:#f2f2ef;--muted:#9a9a94;--card:#222220}
body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.4 Inter,system-ui,sans-serif;padding:24px 16px}
h1{font-size:15px;font-weight:600;margin:0 0 20px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:20px}
figure{margin:0;background:var(--card);border-radius:6px;overflow:hidden}
img{display:block;width:100%;height:auto}
figcaption{padding:10px 12px}figcaption b{font-size:13px}
.s{float:right;color:var(--muted);font-variant-numeric:tabular-nums}
p{margin:4px 0 0;color:var(--muted)}
</style></head><body><h1>${esc(job)} / ${round}</h1><div class="grid">${cards}</div></body></html>`;

const out = path.join(dir, 'canvas.html');
fs.writeFileSync(out, html);
console.log(out);
if (!noOpen && !inline) {
  const cmd = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer' : 'xdg-open';
  execFile(cmd, [out], () => {});
}
