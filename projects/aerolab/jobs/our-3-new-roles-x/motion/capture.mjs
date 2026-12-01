// Usage: node capture.mjs <layout> <fps> <out.mp4> [--scale 2] [--config '{"k":v}'] [--frames 0,60,120]
// Renders render.html frame by frame (pure function of t) and encodes an H.264 loop.
// --frames: only export these frame numbers as PNGs (for critique contact sheets).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const [layout = 'ladder04', fpsArg = '30', out = `out-${layout}.mp4`] = args.filter(a => !a.startsWith('--') && !a.startsWith('{'));
const opt = (name, d) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : d; };
const fps = Number(fpsArg), scale = Number(opt('scale', '2'));
const geomAll = JSON.parse(fs.readFileSync(new URL('./geom.json', import.meta.url), 'utf8'));
const config = { layout, ...(geomAll[layout]?.T ? { T: geomAll[layout].T } : {}), ...JSON.parse(opt('config', '{}')) };
const T = config.T || 8;
const onlyFrames = opt('frames', null)?.split(',').map(Number);

const root = path.dirname(new URL(import.meta.url).pathname);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(0);
const port = server.address().port;

const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'frames-'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: scale });
await page.addInitScript(c => { window.CONFIG = c; }, config);
await page.goto(`http://127.0.0.1:${port}/render.html`);
await page.evaluate(() => window.ready);

const total = Math.round(T * fps);
const list = onlyFrames ?? [...Array(total).keys()];
const t0 = Date.now();
for (const f of list) {
  await page.evaluate(t => window.renderFrame(t), f / fps);
  const name = onlyFrames ? path.join(path.dirname(path.resolve(out)), `${path.basename(out, '.mp4')}_f${String(f).padStart(4, '0')}.png`) : path.join(tmp, `f${String(f).padStart(4, '0')}.png`);
  await page.locator('canvas').screenshot({ path: name, animations: 'disabled' });
}
await browser.close(); server.close();
console.log(`${list.length} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

if (!onlyFrames) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(tmp, 'f%04d.png'),
    '-vf', 'scale=1600:900:flags=area', '-c:v', 'libx264', '-preset', 'slow', '-crf', '11', '-tune', 'animation', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', path.resolve(out)]);
  console.log(path.resolve(out));
}
fs.rmSync(tmp, { recursive: true, force: true });
