// Aerolab motion backgrounds: the brand's weather language as reusable, loopable layers.
// Extracted from jobs/our-3-new-roles-x (client 9.5). Every layer is a pure function of t, periodic in P.T.
//
// Usage (in a job's render.html, after d3-array + d3-contour for 'pressure'):
//   <script src="brand/motion/backgrounds.js"></script>      (capture.mjs serves the project's brand/ folder)
//   const BG = AerolabBackgrounds({ W, H, dpr, P, masks });  // P: shared params object, masks: type boxes [{x,y,w,h}]
//   BG.draw(kind, ctx, t);                                   // kind: 'pressure' | 'wind' | 'dots'
//
// Kinds:
//   pressure  Isobars from an evolving pressure field + wind particles (southern-hemisphere flow). Head of design found the
//             concentric rings odd as a background: use for weather-forward pieces only.
//   wind      Fixed 24px matrix of 10px lines rotating in place along a wind pattern, with a breeze crossing once per loop.
//   dots      Fixed 24px dot grid; a gust nudges dots <=1.5px. Client: 9, "correct as is".
// Pattern kinds run uniformly under everything (no knockouts behind type). Params read from P (with defaults below).
(function () {
  const DEFAULTS = {
    T: 8, isoStep: 8, isoAlphaHigh: 0.075, isoAlphaLow: 0.13, seedSpacing: 112, life: 3.4, lifeJitter: 0.8,
    fadeIn: 0.8, fadeOut: 1.0, arrowAlpha: 0.30, speedRef: 30, inflow: 8, eyeR: [55, 125], trail: 1.35, trailAlpha: 0.5,
    typeDim: 0.55, typeClear: [30, 72],
  };
  window.AerolabBackgrounds = function (env) {
    const { W, H, dpr } = env, masks = env.masks || [];
    const P = env.P;
    for (const k in DEFAULTS) if (P[k] === undefined) P[k] = DEFAULTS[k];
    const TAU = Math.PI * 2, w = TAU / P.T;
    let ctx = null;

  // ---------- pressure field (matches the static Figma background at t = 0) ----------
  function field(x, y, t) {
    const s = Math.sin(w * t), c1 = Math.sin(w * t + 1.1);
    const dA = Math.min(1, P.T / 8); // same drift speed whatever the loop length
    const cx = 1230 + 8 * dA * s, cy = 430 + 5 * dA * (Math.sin(w * t + 0.6) - Math.sin(0.6));
    const depth = 1.0 + 0.008 * (c1 - Math.sin(1.1));
    const low = -depth * Math.exp(-(((x - cx) / (340 * (1 + 0.006 * (Math.sin(w * t + 2.0) - Math.sin(2.0))))) ** 2 + ((y - cy) / 300) ** 2));
    const high = 0.7 * Math.exp(-(((x + 120 + 4 * Math.sin(w * t + 2.4) - 4 * Math.sin(2.4)) / 520) ** 2 + ((y - 1050) / 420) ** 2));
    const ridge = 0.25 * Math.exp(-(((x - 520 - 3 * Math.sin(w * t + 0.7) + 3 * Math.sin(0.7)) / 260) ** 2 + ((y + 80) / 260) ** 2));
    const ph = 0.06 * Math.sin(w * t) + 0.025 * (Math.sin(2 * w * t + 0.4) - Math.sin(0.4)), ph2 = 0.045 * Math.sin(w * t + 1.7) - 0.045 * Math.sin(1.7);
    const wave = 0.035 * Math.sin(x / 170 + y / 240 + ph) + 0.02 * Math.cos(x / 90 - y / 130 - ph2);
    return low + high + ridge + wave + (x / W) * 0.18;
  }
  function grad(x, y, t) { const e = 1.5; return [(field(x + e, y, t) - field(x - e, y, t)) / (2 * e), (field(x, y + e, t) - field(x, y - e, t)) / (2 * e)]; }

  // Southern-hemisphere geostrophic wind (clockwise around lows on screen), with surface friction
  // turning it a few degrees across the isobars toward low pressure.
  const inflow = P.inflow * Math.PI / 180;
  let gRef = 0;
  for (let i = 0; i < 400; i++) { const g = grad(40 + (i % 20) * 80, 40 + Math.floor(i / 20) * 42, 0); gRef = Math.max(gRef, Math.hypot(g[0], g[1])); }
  function wind(x, y, t) {
    const [gx, gy] = grad(x, y, t);
    const m = Math.hypot(gx, gy) || 1e-9;
    const vx = -gy, vy = gx;                 // tangent: clockwise around the low on screen
    const ix = -gx / m, iy = -gy / m;        // toward low pressure
    const sp = m / gRef;                     // 0..1 relative speed
    const ca = Math.cos(inflow), sa = Math.sin(inflow);
    const ux = (vx / m) * ca + ix * sa, uy = (vy / m) * ca + iy * sa;
    const spn = Math.min(1, sp / 0.45) ** 0.85;          // ~8 px/s at the edges, ~30 px/s where rings are tight
    const v = (0.27 + 0.73 * spn) * P.speedRef;
    return [ux * v, uy * v, spn];
  }

  // ---------- isobars ----------
  const gw = Math.ceil(W / P.isoStep) + 1, gh = Math.ceil(H / P.isoStep) + 1;
  const vals = new Float64Array(gw * gh);
  let levels;
  (function () { // fixed thresholds from t = 0 so contours never pop between frames
    let mn = Infinity, mx = -Infinity;
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = field(i * P.isoStep, j * P.isoStep, 0); mn = Math.min(mn, v); mx = Math.max(mx, v); }
    levels = []; for (let v = mn + 0.06; v < mx; v += 0.085) levels.push(v);
  })();
  function smoothPath(pts, closed) {
    ctx.beginPath();
    if (closed) {
      const n = pts.length; const m0 = mid(pts[n - 1], pts[0]); ctx.moveTo(m0[0], m0[1]);
      for (let i = 0; i < n; i++) { const p = pts[i], m = mid(p, pts[(i + 1) % n]); ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]); }
    } else {
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length - 1; i++) { const m = mid(pts[i], pts[i + 1]); ctx.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); }
      const l = pts[pts.length - 1]; ctx.lineTo(l[0], l[1]);
    }
  }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  const isoCv = document.createElement('canvas'); isoCv.width = W * dpr; isoCv.height = H * dpr;
  const ictx = isoCv.getContext('2d');
  function drawIsobars(t) {
    const main = ctx; ctx = ictx; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) vals[j * gw + i] = field(i * P.isoStep, j * P.isoStep, t);
    const polys = d3.contours().size([gw, gh]).thresholds(levels)(vals);
    ctx.lineWidth = 1; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    polys.forEach((poly, li) => {
      const a = P.isoAlphaHigh + (P.isoAlphaLow - P.isoAlphaHigh) * (1 - li / (levels.length - 1));
      ctx.strokeStyle = `rgba(252,252,252,${a.toFixed(3)})`;
      for (const rings of poly.coordinates) for (const ring of rings) {
        const pts = ring.map(([x, y]) => [x * P.isoStep, y * P.isoStep]);
        const inside = p => p[0] > 1 && p[0] < W - 1 && p[1] > 1 && p[1] < H - 1;
        // Split at the frame border so open isolines don't trace the edge
        const segs = []; let cur = [];
        for (const p of pts) { if (inside(p)) cur.push(p); else { if (cur.length > 2) segs.push(cur); cur = []; } }
        if (cur.length > 2) segs.push(cur);
        const closed = segs.length === 1 && segs[0].length === pts.length;
        for (const s of segs) { smoothPath(s, closed); ctx.stroke(); }
      }
    });
    ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.filter = 'blur(22px)';
    ctx.fillStyle = `rgba(0,0,0,${P.typeDim})`;
    for (const r of masks) ctx.fillRect(r.x - 12, r.y - 8, r.w + 24, r.h + 16);
    ctx.restore();
    ctx = main; ctx.drawImage(isoCv, 0, 0, W, H);
  }

  // ---------- wind particles ----------
  function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  const seeds = [];
  for (let gy = 0, k = 0; gy < Math.ceil(H / P.seedSpacing) + 1; gy++) for (let gx = 0; gx < Math.ceil(W / P.seedSpacing) + 1; gx++, k++) {
    const x = (gx + 0.15 + 0.7 * hash(k)) * P.seedSpacing - P.seedSpacing * 0.3;
    const y = (gy + 0.15 + 0.7 * hash(k + 91)) * P.seedSpacing - P.seedSpacing * 0.3;
    if (x < 20 || x > W - 20 || y < 20 || y > H - 20) continue;
    const n = seeds.length, gr = 0.6180339887498949;
    seeds.push({ x, y, len: 0.85 + 0.3 * hash(k + 31), op: 0.9 + 0.2 * hash(k + 57), b: ((n * gr + 0.37) % 1) * P.T, L: P.life + ((((n * 0.7548776662 + 0.11) % 1)) - 0.5) * P.lifeJitter });
  }
  { // densify the open right side of the map
    const sp = P.seedSpacing;
    for (let gy = 0, k = 5000; gy < Math.ceil(H / sp) + 1; gy++) for (let gx = 0; gx < Math.ceil(W / sp) + 1; gx++, k++) {
      const x = (gx + 0.5 + 0.6 * (hash(k) - 0.5)) * sp, y = (gy + 0.5 + 0.6 * (hash(k + 91) - 0.5)) * sp;
      if (x < 900 || x > W - 20 || y < 20 || y > H - 20 || hash(k + 3) > 0.55) continue;
      const n = seeds.length, gr = 0.6180339887498949;
      seeds.push({ x, y, len: 0.85 + 0.3 * hash(k + 31), op: 0.9 + 0.2 * hash(k + 57), b: ((n * gr + 0.37) % 1) * P.T, L: P.life + ((((n * 0.7548776662 + 0.11) % 1)) - 0.5) * P.lifeJitter });
    }
  }
  function maskAt(x, y) {
    let m = 1;
    for (const r of masks) {
      const dx = Math.max(r.x - x, 0, x - (r.x + r.w)), dy = Math.max(r.y - y, 0, y - (r.y + r.h));
      const d = Math.hypot(dx, dy);
      m = Math.min(m, smooth(P.typeClear[0], P.typeClear[1], d));
    }
    return m;
  }
  function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function drawParticles(t) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of seeds) {
      const age = ((t - s.b) % P.T + P.T) % P.T;
      if (age > s.L) continue;
      // integrate from birth along the time-varying flow (RK2, 1/60s)
      let x = s.x, y = s.y, tt = t - age; const dt = 1 / 60; let v = wind(x, y, tt);
      const trail = []; const nTrail = 4, tStep = P.trail / nTrail;
      for (let a = 0; a < age; a += dt) {
        const h = Math.min(dt, age - a);
        const k1 = wind(x, y, tt), k2 = wind(x + k1[0] * h / 2, y + k1[1] * h / 2, tt + h / 2);
        x += k2[0] * h; y += k2[1] * h; tt += h; v = k2;
        const back = age - (a + h);
        for (let j = 1; j <= nTrail; j++) if (!trail[j] && back <= j * tStep && back > j * tStep - h) trail[j] = [x, y];
      }
      const sp = v[2];
      let alpha = s.op * P.arrowAlpha * smooth(0, P.fadeIn, age) * smooth(0, P.fadeOut, s.L - age) * (0.7 + 0.3 * Math.min(1, sp * 1.6));
      alpha *= maskAt(x, y);
      const lc = lowCenter(t); alpha *= smooth(P.eyeR[0], P.eyeR[1], Math.hypot(x - lc[0], y - lc[1]));
      if (alpha < 0.004) continue;
      const ang = Math.atan2(v[1], v[0]);
      const half = (7 + 3 * sp) * s.len; // stronger wind, slightly longer glyph; +-15% per seed
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const hx = x + ux * half, hy = y + uy * half, bx = x - ux * half, by = y - uy * half;
      ctx.strokeStyle = `rgba(252,252,252,${alpha.toFixed(3)})`; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(hx, hy);
      const hl = 5;
      ctx.moveTo(hx - hl * Math.cos(ang - 0.6), hy - hl * Math.sin(ang - 0.6)); ctx.lineTo(hx, hy);
      ctx.lineTo(hx - hl * Math.cos(ang + 0.6), hy - hl * Math.sin(ang + 0.6));
      ctx.stroke();
      // trail: the path it just travelled, tapering from the glyph tail; per-seed variation so they don't look stamped
      let px = bx, py = by, drawn = 0;
      ctx.lineWidth = 1;
      for (let j = 1; j <= nTrail; j++) {
        if (!trail[j]) break;
        const [qx, qy] = trail[j];
        if (Math.hypot(qx - x, qy - y) <= half + 0.5) continue; // still under the glyph
        const k0 = drawn / nTrail, k1 = (drawn + 1) / nTrail;
        const g = ctx.createLinearGradient(px, py, qx, qy);
        g.addColorStop(0, `rgba(252,252,252,${(alpha * P.trailAlpha * (1 - k0)).toFixed(3)})`);
        g.addColorStop(1, `rgba(252,252,252,${(alpha * P.trailAlpha * (1 - k1)).toFixed(3)})`);
        ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(qx, qy); ctx.stroke();
        px = qx; py = qy; drawn++;
      }
    }
  }
  function lowCenter(t) { const dA = Math.min(1, P.T / 8); return [1230 + 8 * dA * Math.sin(w * t), 430 + 5 * dA * (Math.sin(w * t + 0.6) - Math.sin(0.6))]; }

  // ---------- texture backgrounds (Dami's feedback: a subtle trama of lines or dots instead of rings) ----------
  // A soft gust crosses once per loop (diagonal, left to right). It starts and ends fully off-screen, so the loop is seamless.
  function gustAt(x, y, t) {
    const gx = -1100 + (W + 2200) * (t / P.T); // starts/ends fully off-screen
    const d = (x + 0.35 * (y - H / 2)) - gx;
    return Math.exp(-((d / 420) ** 2));   // wide, soft gust
  }
  // Pattern backgrounds (client, r5): one fixed matrix, uniform under everything (no knockouts behind type).
  const PAT = { sp: 24 };
  // Wind pattern: short lines on the same 24px matrix as the dots. They never move, only rotate a little in place.
  // Static field like the reference: near-horizontal on the left, turning to ~45deg on the right in curved bands;
  // a slow periodic swell adds +-7deg so it breathes like wind.
  function patternAngle(x, y, t) {
    const band = smooth(0.38 * W, 0.86 * W, x + 150 * Math.sin(y / 210) + 60 * Math.sin(y / 97 + 1.3));
    const base = -0.82 * band + 0.07 * Math.sin(x / 150 + y / 115) * (1 - 0.6 * band);
    const swell = 0.16 * Math.sin(w * t - x / 320 + y / 540);            // background breathing, ~+-9deg
    const breeze = 0.35 * gustAt(x, y, t);                                 // a visible breeze crossing once per loop, ~20deg
    return base + swell + breeze;
  }
  function drawWindField(t) {
    const sp = PAT.sp, half = 5;                           // 10px lines on a 24px grid: they can never touch
    ctx.strokeStyle = 'rgba(252,252,252,0.14)'; ctx.lineWidth = 1.3; ctx.lineCap = 'butt';
    ctx.beginPath();
    for (let y = sp / 2; y < H; y += sp) for (let x = sp / 2; x < W; x += sp) {
      const th = patternAngle(x, y, t), ux = Math.cos(th) * half, uy = Math.sin(th) * half;
      ctx.moveTo(x - ux, y - uy); ctx.lineTo(x + ux, y + uy);
    }
    ctx.stroke();
  }
  // Dot grid: same matrix, uniform everywhere. The gust nudges dots <=1.5px downwind and brightens them slightly.
  function drawDotGrid(t) {
    const sp = PAT.sp, r = 1.4;
    for (let y = sp / 2; y < H; y += sp) for (let x = sp / 2; x < W; x += sp) {
      const g = gustAt(x, y, t);
      const th = patternAngle(x, y, t), off = 1.5 * g;
      ctx.fillStyle = `rgba(252,252,252,${(0.12 + 0.06 * g).toFixed(3)})`;
      ctx.beginPath(); ctx.arc(x + Math.cos(th) * off, y + Math.sin(th) * off, r, 0, Math.PI * 2); ctx.fill();
    }
  }

    return {
      draw(kind, target, t) {
        ctx = target;
        if (kind === 'wind') drawWindField(t);
        else if (kind === 'dots') drawDotGrid(t);
        else { drawIsobars(t); drawParticles(t); }
      },
      lowCenter, patternAngle, gustAt,
    };
  };
})();
