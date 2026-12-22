// Deck engine: contents, dividers, header, footer, entrances, phones, wires, world map, counters, navigation and print view.
// Everything it numbers is computed, so slides can be added, moved or removed freely.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pdf = new URLSearchParams(location.search).has('print');
  if (pdf) document.documentElement.classList.add('pt');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slides = $$('.s'), pad = n => String(n).padStart(2, '0');
  const KITE = 'M73.29 110.6C66.3 114.51 58.2 115.55 51 114.02 33.81 110.36 23.77 96.32 21.24 76.19 20.24 68.26 19.19 59.14 15.75 51.49 13.01 45.36 8.57 40.26.86 38.28.26 38.13-.1 37.54.02 36.95.54 34.53 1.78 28.71 2.3 26.26 2.36 25.96 2.54 25.7 2.79 25.54 3.07 25.38 3.37 25.33 3.67 25.4 16.15 28.41 23.38 36.32 27.78 46.1 31.72 54.93 33.17 65.41 34.31 74.55 36.04 88.32 41.98 98.63 53.74 101.13 58.35 102.11 63.61 101.29 67.94 98.43 68.39 98.14 68.56 97.6 68.39 97.11 65.89 90.25 48.42 42.11 45.88 35.13 45.7 34.64 45.89 34.09 46.31 33.8 52.16 30 90.17 5.3 96.7 1.07 97.21.73 97.91.88 98.26 1.4 102.47 7.91 127.2 45.95 131 51.8 131.29 52.24 131.22 52.82 130.87 53.2 125.22 59.03 83.3 102.36 83.3 102.36 81.55 104.18 77.49 108.24 73.29 110.6Z';
  $$('svg[data-i]').forEach(e => { e.outerHTML = icon(e.dataset.i); });

  // ---- sections: the contents slide, the dividers and the header all read from data-sec and data-t
  const secs = []; slides.forEach((s, i) => { if (s.dataset.sec) secs.push({ t: s.dataset.sec, ic: s.dataset.ic, n: i, p: [] }); else if (secs.length && s.dataset.t !== 'Close' && !('skip' in s.dataset)) secs.at(-1).p.push([s.dataset.t, i]); s.sec = i > 1 && s.dataset.t !== 'Close' && secs.length ? secs.at(-1).t : ''; });
  const main = secs.filter(x => x.t !== 'Appendix');
  secs.forEach(x => { x.to = (secs[secs.indexOf(x) + 1]?.n ?? slides.length) - (slides[(secs[secs.indexOf(x) + 1]?.n ?? 0) - 1]?.dataset.t === 'Close' ? 1 : 0); });
  $('.idx').innerHTML = secs.map(x => `<a href="#${x.n + 1}" data-in>${icon(x.ic)}<b>${x.t}</b><i></i><span>${x.n + 1} – ${x.to}</span></a>`).join('');
  secs.forEach(x => { const s = slides[x.n]; $('.n', s).textContent = x.t === 'Appendix' ? '' : `Section ${main.indexOf(x) + 1}`; $('ol', s).innerHTML = x.p.map(p => `<li data-in><a href="#${p[1] + 1}"><b>${p[0]}</b><i></i><span>${p[1] + 1}</span></a></li>`).join(''); });

  // ---- context curve: one smooth line, computed so it has no joints
  if ($('.pulse')) { const y = x => 470 - 400 * Math.exp(-((x - 690) ** 2) / (2 * (x < 690 ? 150 : 175) ** 2)), P = Array.from({ length: 321 }, (_, i) => `${i * 6} ${y(i * 6).toFixed(1)}`).join('L');
    $('.pulse .c').setAttribute('d', 'M' + P); $('.pulse .ar').setAttribute('d', 'M0 560L' + P + 'L1920 560Z'); }

  // ---- scope, from content.js
  const { scope: S, when, roadmap: M } = window.DECK;
  if ($('#legend')) $('#legend').innerHTML = when.map((w, i) => `<span><i class="m${i + 1}"></i>${w}</span>`).join('');
  if ($('#board')) $('#board').innerHTML = S.map((x, i) => `<div class="it m${x[4] + 1}" data-in style="--i:${i * .35 + 2}">${icon(x[0])}<span>${x[1]}</span></div>`).join('');
  $$('[data-n]').forEach(e => { e.textContent = e.dataset.n === 'all' ? S.length : S.filter(x => x[4] == e.dataset.n).length; });
  if ($('#scope')) $('#scope').innerHTML = '<tr><td>Item</td><td></td><td>Size</td><td class="r">Date</td></tr>' + S.map(x => `<tr><td>${x[1]}</td><td>${x[2]}</td><td>${x[3]}</td><td class="r">${when[x[4]]}</td></tr>`).join('');

  // ---- roadmap, from content.js. One soft line per row ties the label to its bars
  if ($('#rm')) {
    const weeks = M.phases.reduce((a, p) => a + p[1], 0), x0 = 300, cw = (1660 - x0) / weeks, step = Math.min(110, 450 / M.rows.length), top0 = 120, H = top0 + step * M.rows.length + 50, t0 = new Date(M.start + 'T12:00Z');
    const lab = i => new Date(+t0 + i * 6048e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); let at = 0;
    const box = (cls, a, b, i, extra, html) => `<div class="${cls}" style="--i:${i};left:${x0 + a * cw + 3}px;width:${(b - a) * cw - 6}px;${extra}">${html}</div>`;
    $('#rm').style.height = H + 'px';
    $('#rm').innerHTML = Array.from({ length: weeks }, (_, i) => `<div class="cg" style="left:${x0 + i * cw}px;height:${H}px"><span style="position:absolute;bottom:0;white-space:nowrap">${lab(i)}</span></div>`).join('')
      + Array.from({ length: M.rows.length + 1 }, (_, i) => `<div class="rl" style="top:${top0 + i * step}px"></div>`).join('')
      + M.phases.map((p, i) => { const a = at; at += p[1]; return box('ph3' + (p[1] < 2 ? ' nr' : ''), a, at, i * 3, `background:var(--${p[2]})`, `${p[0]}<small>${p[1]} week${p[1] > 1 ? 's' : ''}</small>`); }).join('')
      + M.rows.map((r, i) => { const y = top0 + i * step + (step - 52) / 2; return `<div class="rw" style="top:${y}px">${icon(r[0])}${r[1]}</div>` + r[2].map((b, j) => box('br ' + (b[3] || ''), b[0], b[1], i * 2 + j * 2 + 4, `top:${y}px`, b[2])).join(''); }).join('');
  }

  // ---- client logos: five per row, last row centred. Crop every file to its own artwork so it sits in the middle
  $$('.lgw').forEach(w => { const c = [...w.children]; w.innerHTML = ''; for (let i = 0; i < c.length; i += 5) { const r = document.createElement('div'); c.slice(i, i + 5).forEach((e, j) => { const s = document.createElement('span'); s.dataset.in = ''; s.style.setProperty('--i', i / 2.5 + j * .5); s.append(e); r.append(s); }); w.append(r); } });
  const g = $('.gal'); if (g && !pdf) g.innerHTML += g.innerHTML;

  // ---- header, footer and staggering
  slides.forEach((s, i) => {
    s.insertAdjacentHTML('beforeend', `<div class="f a">${document.body.dataset.header}${s.sec ? `<b>${s.sec}</b>` : ''}</div><svg class="k" viewBox="0 0 132 115" aria-hidden="true"><path d="${KITE}"/></svg><div class="f b">Strictly confidential</div><div class="f c">${document.body.dataset.footer}</div><div class="f d">${pad(i + 1)}</div>`);
    let n = 0; $$('[data-in]', s).forEach(e => { if (!e.style.getPropertyValue('--i')) e.style.setProperty('--i', n++); });
    $$('h1,h2', s).forEach(h => {
      let w = 0;
      const wrap = (t, em) => t.split(/(\s+)/).map(p => /^\s*$/.test(p) ? p : `<span class="w"><i style="--w:${w++}">${em ? `<em>${p}</em>` : p}</i></span>`).join('');
      h.setAttribute('aria-label', h.textContent);
      h.innerHTML = [...h.childNodes].map(c => c.nodeType === 3 ? wrap(c.textContent) : c.tagName === 'BR' ? '<br>' : wrap(c.textContent, c.tagName === 'EM')).join('');
    });
  });

  // ---- phones
  const phones = $$('[data-flow]').map(el => {
    el.classList.add('ph'); if (!pdf && !el.hasAttribute('data-still')) el.classList.add('tapme'); if (el.dataset.z) el.style.setProperty('--z', el.dataset.z);
    const s = el.closest('.s'), p = new Phone(el, {
      still: pdf || el.hasAttribute('data-still'),
      on: st => {
        const a = $$('[data-st]', s), k = a.findIndex(x => x.dataset.st == st);
        if (st === 'home') a.forEach(x => x.classList.remove('y'));
        if (k >= 0) a.forEach((x, i) => x.classList.toggle('y', s.hasAttribute('data-keep') ? i <= k : i === k));
      },
    });
    p.slide = s; p.flow = el.dataset.flow; p.still(p.flow);
    return p;
  });

  // ---- wires from each deciding signal to the reason it became
  if ($('.wires')) { const s = $('.wires').closest('.s'), b = s.getBoundingClientRect(), k = b.width / 1920, box = e => { const r = e.getBoundingClientRect(); return { l: (r.left - b.left) / k, r: (r.right - b.left) / k, y: (r.top + r.height / 2 - b.top) / k }; };
    const src = $$('.sig .y', s).map(box), ph = phones.find(p => p.slide === s), to = [$('[data-lead]', ph.el), ...$$('.why', ph.el)].map(box), x = box($('.ph-in', ph.el)).l - 20;
    $('.wires').innerHTML = src.map((a, i) => `<path d="M${a.r} ${a.y}C${a.r + 200} ${a.y} ${x - 200} ${to[i].y} ${x} ${to[i].y}"/>`).join(''); }

  // ---- world map of dots. Routes between hubs draw themselves, rest and fade
  const AC = (() => { const e = document.createElement('i'); e.style.color = 'var(--accent)'; document.body.append(e); const c = getComputedStyle(e).color.match(/[\d.]+/g).slice(0, 3).join(','); e.remove(); return c; })();
  const WD = window.WORLD, R = [['mex', 'mad'], ['nyc', 'lon'], ['mia', 'los'], ['par', 'dxb'], ['mex', 'nyc'], ['ist', 'jkt'], ['bog', 'mia'], ['nbo', 'cai'], ['dxb', 'tyo'], ['nyc', 'mex'], ['lon', 'jnb'], ['ath', 'nyc'], ['mia', 'par'], ['jnb', 'jkt']];
  const nets = $$('canvas.net').map(c => {
    c.width = 1920; c.height = 1080; const base = document.createElement('canvas'); base.width = 1920; base.height = 1080; const bx = base.getContext('2d'), x = c.getContext('2d');
    for (let i = 0; i < WD.d.length; i += 2) { bx.fillStyle = `rgba(215,232,230,${.13 + .07 * ((i * 7919) % 13) / 13})`; bx.beginPath(); bx.arc(WD.d[i], WD.d[i + 1], 2.1, 0, 7); bx.fill(); }
    const arc = (a, b, k, al) => { const p = WD.c[a], q = WD.c[b], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 - Math.hypot(q[0] - p[0], q[1] - p[1]) * .3, at = t => [(1 - t) ** 2 * p[0] + 2 * t * (1 - t) * mx + t * t * q[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * my + t * t * q[1]];
      x.strokeStyle = `rgba(${AC},${.5 * al})`; x.lineWidth = 1.5; x.beginPath(); for (let i = 0; i <= 50 * k; i++) { const z = at(i / 50); i ? x.lineTo(...z) : x.moveTo(...z); } x.stroke();
      const h = at(k); x.fillStyle = `rgba(${AC},${al})`; [[...p, 3.4], [...h, 3]].forEach(d => { x.beginPath(); x.arc(d[0], d[1], d[2], 0, 7); x.fill(); }); };
    const draw = t => { x.clearRect(0, 0, 1920, 1080); x.drawImage(base, 0, 0);
      Object.values(WD.c).forEach((p, i) => { const a = .3 + .2 * Math.sin(t / 1500 + i * 2); x.fillStyle = `rgba(${AC},${a})`; x.beginPath(); x.arc(p[0], p[1], 2.8, 0, 7); x.fill(); });
      for (let n = 0; n < 4; n++) { const T = 7200, u = (t + n * T / 4) / T, j = Math.floor(u), f = u - j, r = R[(j * 4 + n * 5) % R.length], g = 1 - (1 - Math.min(1, f / .42)) ** 3; arc(r[0], r[1], g, f > .72 ? (1 - f) / .28 : 1); } };
    draw(4100); if (pdf) { const im = new Image(); im.className = 'net'; im.src = c.toDataURL('image/png'); c.replaceWith(im); return {}; } return { slide: c.closest('.s'), draw };
  });
  let raf; const animate = s => { cancelAnimationFrame(raf); const n = nets.find(n => n.slide === s); if (!n || reduced || pdf) return; const f = t => { n.draw(t); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };

  const count = el => {
    const end = +el.dataset.count, fmt = v => Math.round(v).toLocaleString('en-US'); if (reduced || pdf) { el.textContent = fmt(end); return; }
    const t0 = performance.now() + 250; const f = now => { const k = Math.min(1, Math.max(0, (now - t0) / 1500)); el.textContent = fmt(end * (1 - Math.pow(1 - k, 4))); if (k < 1 && el.closest('.s').classList.contains('on')) requestAnimationFrame(f); else if (k < 1) el.textContent = fmt(end); }; requestAnimationFrame(f);
  };
  $$('[data-count]').forEach(e => { e.textContent = (+e.dataset.count).toLocaleString('en-US'); });
  if (pdf) { document.body.dataset.ready = 1; return; }

  // The pause switch in the operations slide flips by itself so the point lands without narration
  let flip; const consoleLoop = s => { clearInterval(flip); const t = $('#flip', s), l = $('#flipl', s); if (!t || reduced) return; flip = setInterval(() => { const off = t.classList.toggle('off'); l.textContent = off ? 'Paused for everyone' : 'Running'; l.classList.toggle('off', off); }, 2600); };

  // ---- navigation
  let cur = -1; const stage = $('#stage');
  const at = () => { const h = location.hash.slice(1), i = slides.findIndex(s => s.id && s.id === h); return i >= 0 ? i : (parseInt(h) || 1) - 1; }; // #6 or the id of a slide
  const fit = () => stage.style.setProperty('--k', Math.min(innerWidth / 1920, innerHeight / 1080)); addEventListener('resize', fit); fit();
  const go = n => {
    n = Math.max(0, Math.min(slides.length - 1, n)); if (n === cur) return; cur = n;
    slides.forEach((s, i) => { s.classList.toggle('on', i === n); s.inert = i !== n; });
    const s = slides[n]; phones.forEach(p => { p.stop(); if (p.slide === s && !p.opt.still && !reduced) p.play(p.flow, true); });
    $$('[data-count]', s).forEach(count); animate(s); consoleLoop(s);
    $('#num').textContent = `${pad(n + 1)} / ${slides.length}`; $('#prog').style.width = (n + 1) / slides.length * 100 + '%'; history.replaceState(null, '', '#' + (n + 1));
  };
  $('#prev').onclick = () => go(cur - 1); $('#next').onclick = () => go(cur + 1);
  addEventListener('keydown', e => {
    if (e.target.closest('.tapme')) return;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    if (e.key === 'Home') go(0); if (e.key === 'End') go(slides.length - 1); if (e.key === 'f') document.documentElement.requestFullscreen?.();
  });
  stage.addEventListener('click', e => { if (!e.composedPath().some(n => n.matches?.('a,button,.tapme'))) go(cur + (e.clientX > innerWidth / 3 ? 1 : -1)); });
  let tx; addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true }); addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1)); });
  let idle; const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => document.body.classList.add('idle'), 2500); }; addEventListener('mousemove', wake); wake();
  addEventListener('hashchange', () => go(at())); go(at());
})();
