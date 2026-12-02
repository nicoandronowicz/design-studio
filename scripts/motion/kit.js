// Motion kit: the techniques that took "Our 3 new roles" from 6.5 to 9.5, as reusable helpers.
// Load in a job's render.html with <script src="kit.js"></script> (capture.mjs serves it).
// Everything here assumes the renderer is a pure function of t and is drawn into 2D canvases.
(function () {
  const K = {};

  // ---- time -------------------------------------------------------------------------------------
  // Wrap t into [0, T). Rendering must depend only on this value, so frame(T) === frame(0).
  K.wrap = (t, T) => ((t % T) + T) % T;
  K.clamp01 = x => Math.min(1, Math.max(0, x));
  // progress of a segment [start, start + dur] at time t, 0..1
  K.span = (t, start, dur) => K.clamp01((t - start) / dur);

  // ---- easing: ease-out only for anything that arrives or leaves (client rule, r4) --------------
  K.easeOutCubic = x => 1 - (1 - x) ** 3;
  K.easeOutQuart = x => 1 - (1 - x) ** 4;
  K.easeInOutSine = x => 0.5 - 0.5 * Math.cos(Math.PI * x);   // only for slow ambient drift, never for heroes

  // ---- layers -----------------------------------------------------------------------------------
  // Each hero element is drawn on its own layer at full opacity, then composited with one alpha.
  // Fading strokes individually makes overlaps (shaft/chevron joints) brighter. Never do that.
  K.layer = (W, H, dpr) => { const c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; return [c, c.getContext('2d')]; };
  K.blit = (ctx, src, box, dpr, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.drawImage(src, box.x * dpr, box.y * dpr, box.w * dpr, box.h * dpr, box.x, box.y, box.w, box.h);
    ctx.restore();
  };
  // Reset every piece of canvas state at the start of a frame (leaked lineCap once broke the seam).
  K.resetFrame = (ctx, dpr) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.filter = 'none';
  };

  // ---- reveal by soft fronts (never grow strokes piece by piece) ---------------------------------
  // A glyph is a list of parts. Each part is a stroked path in its final geometry plus an axis
  // [A, B] along which a soft front travels, and a window [start, end] of the global progress u.
  // Order parts so every visible piece is always joined to something already visible.
  K.maskAlong = (c, axis, u, keepBehind, feather = 6) => {
    const [A, B] = axis, L = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / L, dy = (B[1] - A[1]) / L;
    const pos = -feather + u * (L + 2 * feather);
    const g = c.createLinearGradient(A[0] + dx * (pos - feather / 2), A[1] + dy * (pos - feather / 2), A[0] + dx * (pos + feather / 2), A[1] + dy * (pos + feather / 2));
    g.addColorStop(0, keepBehind ? 'rgba(0,0,0,1)' : 'rgba(0,0,0,0)');
    g.addColorStop(1, keepBehind ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
    c.globalCompositeOperation = 'destination-in'; c.fillStyle = g; c.fillRect(-1e4, -1e4, 2e4, 2e4);
    c.globalCompositeOperation = 'source-over';
  };
  // Draw `parts` onto layer `dst`, showing what is behind front uShow and (optionally) ahead of uHide.
  // xf = { x, y, s } maps the glyph's design space (e.g. 64 units) to the frame. scratch = [canvas, ctx].
  K.revealStrokes = (dst, scratch, parts, xf, style, uShow, uHide, box, dpr) => {
    const [scCv, sctx] = scratch;
    for (const pt of parts) {
      const w = u => K.clamp01((u - pt.start) / (pt.end - pt.start));
      const show = w(uShow), hide = uHide == null ? 0 : w(uHide);
      if (show <= 0 || hide >= 1) continue;
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0); sctx.clearRect(box.x, box.y, box.w, box.h);
      sctx.save(); sctx.translate(xf.x, xf.y); sctx.scale(xf.s, xf.s);
      sctx.strokeStyle = style.color; sctx.lineWidth = style.width; sctx.lineCap = style.cap || 'square'; sctx.lineJoin = 'miter';
      sctx.beginPath(); sctx.moveTo(pt.path[0][0], pt.path[0][1]);
      for (const q of pt.path.slice(1)) sctx.lineTo(q[0], q[1]);
      sctx.stroke();
      if (show < 1) K.maskAlong(sctx, pt.axis, show, true);
      if (hide > 0) K.maskAlong(sctx, pt.axis, hide, false);
      sctx.restore();
      dst.save(); dst.setTransform(dpr, 0, 0, dpr, 0, 0);
      dst.drawImage(scCv, box.x * dpr, box.y * dpr, box.w * dpr, box.h * dpr, box.x, box.y, box.w, box.h);
      dst.restore();
    }
  };

  // ---- the Aerolab arrow (64-unit space, stroke 7, square caps) ------------------------------------
  // Shaft ends at 50,50 so its square cap tucks inside the head's corner (the "tip overflow" bug).
  K.ARROW = {
    SE: { shaft: [[9, 9], [50, 50]], corner: [53, 53], arms: [[53, 20], [20, 53]] },
    NE: { shaft: [[9, 55], [50, 14]], corner: [53, 11], arms: [[20, 11], [53, 44]] },
  };
  // Parts for a tail-to-tip reveal: shaft first (0..0.8), then the head tip-first (0.74..1),
  // revealed by a front perpendicular to the arrow that starts at the outer tip and moves back.
  K.arrowParts = (dir, cap = 3.5) => {
    const a = K.ARROW[dir], [s0, s1] = a.shaft, C = a.corner;
    const unit = (p, q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; };
    const ext = (p, q) => { const u = unit(p, q); return [[p[0] - u[0] * cap, p[1] - u[1] * cap], [q[0] + u[0] * cap, q[1] + u[1] * cap]]; };
    const d = unit(s0, s1), proj = q => q[0] * d[0] + q[1] * d[1];
    const tip = [C[0] + d[0] * cap * Math.SQRT2, C[1] + d[1] * cap * Math.SQRT2];
    const ends = a.arms.map(e => { const u = unit(C, e); return [e[0] + u[0] * cap, e[1] + u[1] * cap]; });
    const span = proj(tip) - Math.min(...ends.map(proj)) + 1;
    return [
      { path: [s0, s1], axis: ext(s0, s1), start: 0, end: 0.8 },
      { path: [a.arms[0], C, a.arms[1]], axis: [tip, [tip[0] - d[0] * span, tip[1] - d[1] * span]], start: 0.74, end: 1 },
    ];
  };

  // ---- sequencing ----------------------------------------------------------------------------------
  // Hero sequence used in r4v5 (client 9.5): each item draws on in the accent, settles to white as the
  // next arrives, holds, then items fade in turn. Times in seconds. Returns { p, q, fade } 0..1.
  K.seqState = (t, s, d = { draw: 0.9, settle: 0.7, fade: 0.6 }) => ({
    p: K.easeOutQuart(K.span(t, s.in, d.draw)),
    q: K.easeOutCubic(K.span(t, s.toWhite, d.settle)),
    fade: 1 - K.easeOutCubic(K.span(t, s.out, d.fade)),
  });

  window.MotionKit = K;
})();
