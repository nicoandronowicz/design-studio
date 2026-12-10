// Render a job's motion loop (render.html, a pure function of t) and encode it.
// Usage:
//   node scripts/motion/capture.mjs --dir <job>/motion <layout> <fps> <out.mp4> [--scale 2] [--size 1920x1080] [--config '{...}'] [--frames 0,30,60]
// - Serves <dir> plus scripts/motion/kit.js at /kit.js.
// - Loop length T comes from geom.json[layout].T (or --config {"T":..}); default 8s.
// - --frames: write only those frames as PNGs next to <out> (for review strips) and skip encoding.
// - Renders at --scale (default 2) and downsamples with area averaging (Lanczos left a dark halo).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

export async function openRenderer({ dir, layout, scale = 2, config = {}, size = [1600, 900] }) {
  const root = path.resolve(dir);
  // Project brand assets (e.g. projects/aerolab/brand/motion/) are served at /brand/ from the nearest ancestor with a brand/ folder.
  let brandRoot = null; for (let d = root; d !== path.dirname(d); d = path.dirname(d)) if (fs.existsSync(path.join(d, 'brand'))) { brandRoot = path.join(d, 'brand'); break; }
  const kit = path.join(path.dirname(new URL(import.meta.url).pathname), 'kit.js');
  const geomFile = path.join(root, 'geom.json');
  const geomAll = fs.existsSync(geomFile) ? JSON.parse(fs.readFileSync(geomFile, 'utf8')) : {};
  const cfg = { layout, ...(geomAll[layout]?.T ? { T: geomAll[layout].T } : {}), ...config };
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const server = http.createServer((req, res) => {
    const rel = decodeURIComponent(req.url.split('?')[0]);
    const f = rel === '/kit.js' ? kit : (brandRoot && rel.startsWith('/brand/')) ? path.join(brandRoot, rel.slice(7)) : path.join(root, rel);
    const allowed = f === kit || f.startsWith(root) || (brandRoot && f.startsWith(brandRoot));
    if (!allowed || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: scale });
  await page.addInitScript(c => { window.CONFIG = c; }, cfg);
  await page.goto(`http://127.0.0.1:${server.address().port}/render.html`);
  await page.evaluate(() => window.ready);
  return {
    T: cfg.T || 8,
    async shot(t, file) { await page.evaluate(x => window.renderFrame(x), t); await page.locator('canvas').screenshot({ path: file, animations: 'disabled' }); },
    // capture only a region (frame coordinates): much faster than full-frame shots at 4x
    async shotClip(t, file, clip) { await page.evaluate(x => window.renderFrame(x), t); await page.screenshot({ path: file, clip, animations: 'disabled' }); },
    async close() { await browser.close(); server.close(); },
  };
}

export function encode(framesGlob, fps, out, size = [1600, 900]) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', framesGlob,
    '-vf', `scale=${size[0]}:${size[1]}:flags=area`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '11', '-tune', 'animation',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.resolve(out)]);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
  const flagVals = new Set(['--dir', '--scale', '--config', '--frames', '--size'].flatMap(f => { const i = args.indexOf(f); return i >= 0 ? [i, i + 1] : []; }));
  const pos = args.filter((a, i) => !flagVals.has(i));
  const [layout, fpsArg = '30', out = `out-${layout}.mp4`] = pos;
  const dir = opt('dir', '.'), fps = Number(fpsArg), scale = Number(opt('scale', '2'));
  const r = await openRenderer({ dir, layout, scale, config: JSON.parse(opt('config', '{}')) });
  const only = opt('frames', null)?.split(',').map(Number);
  const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'frames-'));
  const list = only ?? [...Array(Math.round(r.T * fps)).keys()];
  const t0 = Date.now();
  for (const f of list) {
    const file = only ? path.join(path.dirname(path.resolve(out)), `${path.basename(out, '.mp4')}_f${String(f).padStart(4, '0')}.png`) : path.join(tmp, `f${String(f).padStart(4, '0')}.png`);
    await r.shot(f / fps, file);
  }
  await r.close();
  console.log(`${list.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  const outSize = (opt('size', '1600x900')).split('x').map(Number); // e.g. --size 1920x1080 for X/HD delivery
  if (!only) { encode(path.join(tmp, 'f%04d.png'), fps, out, outSize); console.log(path.resolve(out)); }
  fs.rmSync(tmp, { recursive: true, force: true });
}
