// Usage: node scripts/canvas.mjs <round dir> [--inline] [--no-open]
// Builds canvas.html: every option's shot.png side by side, with its idea, linking to the live HTML.
// Order is shuffled and stable, and no critic opinion shows. Options dropped as broken sit apart, with the reason.
// --inline embeds images as base64 so the file works on its own (e.g. published as an Artifact).
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { shuffled, isDropped } from './lib/order.mjs';

const args = process.argv.slice(2);
const dir = path.resolve(args.find(a => !a.startsWith('--')) || '.');
const inline = args.includes('--inline');
const noOpen = args.includes('--no-open');

const options = fs.readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'shot.png')))
  .map(d => d.name).sort();

const scoresFile = path.join(dir, 'scores.json');
const scores = fs.existsSync(scoresFile) ? JSON.parse(fs.readFileSync(scoresFile, 'utf8')).options || {} : {};
const round = path.basename(dir);
const job = path.basename(path.dirname(path.dirname(dir)));
const order = shuffled(job, round, options.filter(o => !isDropped(scores[o])));
const dropped = options.filter(o => isDropped(scores[o]));
const scoreFor = (opt) => (scores[opt]?.human?.score != null ? `you ${scores[opt].human.score}` : '');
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

const card = (o) => `
  <figure>
    <a href="${o}/index.html" target="_blank"><img src="${img(o)}" alt="Option ${o.toUpperCase()}"></a>
    <figcaption><b>${o.toUpperCase()}${scores[o]?.direction ? ' - ' + esc(scores[o].direction) : ''}</b>${scoreFor(o) ? `<span class="s">${esc(scoreFor(o))}</span>` : ''}<p>${esc(ideaFor(o))}</p>${isDropped(scores[o]) ? `<p>Dropped: ${esc(scores[o].dropped_because || 'broken')}</p>` : ''}</figcaption>
  </figure>`;
const cards = order.map(card).join('');

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(job)} ${round}</title><style>
:root{--bg:#f4f4f2;--fg:#1d1d1b;--muted:#6b6b66;--card:#fff}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#161615;--fg:#f2f2ef;--muted:#9a9a94;--card:#222220}}
:root[data-theme="dark"]{--bg:#161615;--fg:#f2f2ef;--muted:#9a9a94;--card:#222220}
body{margin:0;background:var(--bg);color:var(--fg);font:14px/1.4 Inter,system-ui,sans-serif;padding:24px 16px}
h1,h2{font-size:15px;font-weight:600;margin:0 0 20px}h2{margin-top:40px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:20px}
.out{grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr))}
figure{margin:0;background:var(--card);border-radius:6px;overflow:hidden}
img{display:block;width:100%;height:auto}
figcaption{padding:10px 12px}figcaption b{font-size:13px}
.s{float:right;color:var(--muted);font-variant-numeric:tabular-nums}
p{margin:4px 0 0;color:var(--muted)}
</style></head><body><h1>${esc(job)} / ${round}</h1><div class="grid">${cards}</div>${dropped.length ? `<h2>Dropped before the gate</h2><div class="grid out">${dropped.map(card).join('')}</div>` : ''}</body></html>`;

const out = path.join(dir, 'canvas.html');
fs.writeFileSync(out, html);
console.log(out);
console.log(`order: ${order.join(' ')}${dropped.length ? ` | dropped: ${dropped.join(' ')}` : ''}`);
if (!noOpen && !inline) {
  const cmd = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer' : 'xdg-open';
  execFile(cmd, [out], () => {});
}
