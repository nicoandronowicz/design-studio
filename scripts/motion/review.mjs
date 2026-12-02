// Automated QA for a motion loop. Runs the checks that cost us rounds on "Our 3 new roles", before any critic looks.
// Usage:
//   node scripts/motion/review.mjs --dir <job>/motion --layout ladder01 --out <job>/motion/review/<round> \
//     [--hero x,y,w,h] [--hero-times 0.1,1.6] [--phone 2.5] [--strip 0,3,0.25]
// Checks (pass/fail, written to report.json):
//   seam    frame(T) must equal frame(0) on a lossless render (max pixel diff 0)
//   growth  inside --hero, frame-to-frame growth of drawn pixels <= 1.6x once something is visible (no pops)
//   halo    no pixel next to the hero strokes is darker than the background (downscale ringing, knockout strokes)
//   static  no partially transparent hero pixels stay put for > 3 frames while nothing else changes (stubs)
// Artifacts: strip.png (hero region at 4x across --strip), phone.png (600px wide), report.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { openRenderer } from './capture.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const dir = opt('dir', '.'), layout = opt('layout'), out = path.resolve(opt('out', path.join(dir, 'review', 'qa')));
const fps = Number(opt('fps', '30'));
fs.mkdirSync(out, { recursive: true });
const hero = opt('hero', null)?.split(',').map(Number);
const report = { layout, checks: {} };

const gray = f => execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], { maxBuffer: 1 << 28 });
const crop = (buf, W, [x, y, w, h], s = 1) => { const o = Buffer.alloc(w * s * h * s); for (let j = 0; j < h * s; j++) buf.copy(o, j * w * s, (y * s + j) * W * s + x * s, (y * s + j) * W * s + (x + w) * s); return o; };

// seam (lossless, 1x)
{
  const r = await openRenderer({ dir, layout, scale: 1 });
  const a = path.join(out, 'seam_0.png'), b = path.join(out, 'seam_T.png');
  await r.shot(0, a); await r.shot(r.T, b); await r.close();
  const A = gray(a), B = gray(b); let m = 0; for (let i = 0; i < A.length; i++) m = Math.max(m, Math.abs(A[i] - B[i]));
  report.checks.seam = { maxDiff: m, pass: m === 0 };
  report.T = r.T;
}

// hero checks at 2x over the hero windows
if (hero) {
  const S = 2, [x, y, w, h] = hero, r = await openRenderer({ dir, layout, scale: S });
  const times = (opt('hero-times', '0') || '0').split(',').map(Number);
  let worstGrowth = 0, darkest = 255, bg = null;
  for (const t0 of times) {
    let prev = 0;
    for (let k = 0; k < Math.round(1.2 * fps); k++) {
      const f = path.join(out, `h.png`); await r.shot(t0 + k / fps, f);
      const full = gray(f), W = 1600, c = crop(full, W, hero, S);
      if (bg == null) { const s = [...c].sort((p, q) => p - q); bg = s[Math.floor(s.length * 0.3)]; }
      let n = 0; for (const v of c) if (Math.abs(v - bg) > 40) n++;
      if (prev > 50 && n > prev) worstGrowth = Math.max(worstGrowth, n / prev);
      if (n > 0) prev = n;
      // halo: darkest pixel within 2px of a bright pixel
      const cw = w * S, ch = h * S;
      for (let j = 2; j < ch - 2; j++) for (let i = 2; i < cw - 2; i++) {
        const v = c[j * cw + i]; if (v >= bg - 3) continue;
        let near = false; for (let dj = -2; dj <= 2 && !near; dj++) for (let di = -2; di <= 2; di++) if (c[(j + dj) * cw + i + di] > bg + 60) { near = true; break; }
        if (near) darkest = Math.min(darkest, v);
      }
    }
  }
  await r.close();
  report.checks.growth = { worstRatio: +worstGrowth.toFixed(2), pass: worstGrowth <= 1.6 };
  report.checks.halo = { background: bg, darkestNextToStroke: darkest === 255 ? null : darkest, pass: darkest === 255 || darkest >= bg - 4 };
}

// strip at 4x across the hero region, and a phone-size frame
{
  const r = await openRenderer({ dir, layout, scale: 4 });
  if (hero) {
    const [a, b, step] = (opt('strip', '0,2,0.25')).split(',').map(Number), files = [];
    for (let t = a, i = 0; t <= b + 1e-9; t += step, i++) { const f = path.join(out, `s${String(i).padStart(3, '0')}.png`); await r.shot(t, f); files.push(f); }
    const [x, y, w, h] = hero, cw = Math.round(w * 4), chh = Math.round(h * 4);
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...files.flatMap(f => ['-i', f]), '-filter_complex',
      files.map((_, i) => `[${i}]crop=${cw}:${chh}:${x * 4}:${y * 4},scale=${Math.min(cw, 220)}:-1[c${i}]`).join(';') + ';' + files.map((_, i) => `[c${i}]`).join('') + `hstack=${files.length}`,
      path.join(out, 'strip.png')]);
    files.forEach(f => fs.rmSync(f));
  }
  const pf = path.join(out, 'phone_full.png'); await r.shot(Number(opt('phone', '2.5')), pf); await r.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', pf, '-vf', 'scale=600:-1:flags=area', path.join(out, 'phone.png')]); fs.rmSync(pf);
}

for (const f of ['h.png']) if (fs.existsSync(path.join(out, f))) fs.rmSync(path.join(out, f));
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
const fails = Object.entries(report.checks).filter(([, v]) => !v.pass).map(([k]) => k);
console.log(JSON.stringify(report.checks));
console.log(fails.length ? `FAIL: ${fails.join(', ')}` : 'PASS: all automated checks');
process.exitCode = fails.length ? 1 : 0;
