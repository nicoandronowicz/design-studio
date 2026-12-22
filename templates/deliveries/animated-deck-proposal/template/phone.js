// Phone engine: draws the hardware, swaps views, plays scripted flows and answers taps. It knows nothing about the app.
// The screens and flows live in app.js (window.APP).
(() => {
  const BAR = '<div class="sb"><span>9:41</span><svg viewBox="0 0 27 13" fill="#fff"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="#fff" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.4"/><path d="M25 4.5v4c.9-.3 1.500-1.100 1.500-2S25.900 4.800 25 4.500z" opacity=".5"/></svg></div>';
  class Phone {
    constructor(el, opt = {}) {
      this.el = el; this.opt = opt; this.run = 0; this.on = opt.on || (() => {});
      el.innerHTML = `<div class="ph-in ${opt.still ? 'static' : ''}"><i class="hw" style="top:150px;height:32px"></i><i class="hw" style="top:206px;height:62px"></i><i class="hw" style="top:282px;height:62px"></i><i class="hw r" style="top:232px;height:98px"></i><div class="scr">${BAR}<div class="isl"></div><div class="tapdot"></div><div class="hb"></div></div></div>`;
      this.scr = el.querySelector('.scr'); this.dot = el.querySelector('.tapdot');
      if (!opt.still) this.scr.addEventListener('click', e => {
        const b = e.target.closest('[data-done]'), g = e.target.closest('[data-go]');
        if (b) this.done(b); else if (g) this.play(g.dataset.go);
      });
    }
    done(b) { b.classList.add('done'); b.innerHTML = icon('check') + b.dataset.done; }
    show(name, from = '') {
      const v = document.createElement('div'); v.className = `view ${from}`; v.innerHTML = APP.views[name]();
      const old = this.view; this.view = v; this.scr.append(v, ...['.sb', '.isl', '.tapdot', '.hb'].map(s => this.scr.querySelector(s)));
      if (from && !this.opt.still) { v.offsetWidth; v.classList.remove(from); if (old) { old.classList.add('gone'); setTimeout(() => old.remove(), 600); } }
      else { v.classList.remove(from || '_'); if (old) old.remove(); }
    }
    $(s) { return this.view.querySelector(s); } $$(s) { return [...this.view.querySelectorAll(s)]; }
    async pop(sel, gap = 300) { for (const c of this.$$(sel)) { c.classList.add('y'); await this.wait(gap); } }
    wait(ms, id = this.run) { return new Promise((ok, no) => setTimeout(() => (id === this.run ? ok() : no(0)), ms)); }
    async tap(sel) {
      const t = this.$(sel), a = t.getBoundingClientRect(), b = this.scr.getBoundingClientRect(), k = b.width / 390;
      this.dot.style.left = (a.left - b.left + a.width / 2) / k + 'px'; this.dot.style.top = (a.top - b.top + a.height / 2) / k + 'px';
      this.dot.classList.add('y'); await this.wait(420); this.dot.classList.remove('y'); await this.wait(180);
    }
    stop() { this.run++; this.dot.classList.remove('y'); }
    // the finished frame of a flow, for the PDF, for reduced motion and for phones that only illustrate
    still(name) { this.stop(); this.show(APP.last[name] || name); this.$$('.pop').forEach(p => p.classList.add('y')); }
    async play(name, loop = false) {
      this.stop();
      try { do { if (APP.flows[name]) await APP.flows[name](this); else { this.show(name, this.view ? 'in-r' : ''); await this.wait(400); await this.pop('.pop'); await this.wait(5000); } } while (loop); }
      catch (e) { if (e) throw e; } // 0 means another run took over
    }
  }
  window.Phone = Phone;
})();
