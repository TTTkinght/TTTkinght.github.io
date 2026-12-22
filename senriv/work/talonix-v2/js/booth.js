/* Loop player for the stand screens. ?t=12 freezes the loop at 12 s for stills. */
(function () {
  const st = document.getElementById('stage'), W = +st.dataset.w, H = +st.dataset.h, sc = [...st.querySelectorAll('[data-a]')], len = +st.dataset.len;
  const fit = () => { const k = Math.min(innerWidth / W, innerHeight / H); st.style.transform = `translate(${(innerWidth - W * k) / 2}px,${(innerHeight - H * k) / 2}px) scale(${k})`; };
  addEventListener('resize', fit); fit();
  const q = new URLSearchParams(location.search), fz = q.has('t') ? +q.get('t') : null, cl = v => Math.max(0, Math.min(1, v)), ez = v => 1 - Math.pow(1 - v, 3);
  function draw(t) {
    for (const s of sc) {
      const a = +s.dataset.a, b = +s.dataset.b, o = Math.min(a === 0 && !s.dataset.fade ? 1 : cl((t - a) / .7), b >= len ? 1 : cl((b - t) / .7)); s.style.opacity = o; s.style.visibility = o > 0 ? 'visible' : 'hidden';
      for (const c of s.querySelectorAll('[data-in]')) { const u = ez(cl((t - a - +c.dataset.in) / .9)); c.style.opacity = u; c.style.transform = `translateY(${(1 - u) * 26}px)`; }
      for (const c of s.querySelectorAll('[data-wipe]')) c.style.clipPath = `inset(0 ${(1 - ez(cl((t - a - +c.dataset.wipe) / 1.6))) * 100}% 0 0)`;
      for (const c of s.querySelectorAll('[data-pan]')) { const [x, y, z] = c.dataset.pan.split(',').map(Number), u = cl((t - a) / (b - a)); c.style.transform = `translate(${x * u}px,${y * u}px) scale(${1 + z * u})`; }
    }
    st.dispatchEvent(new CustomEvent('tick', { detail: t }));
  }
  if (fz !== null) { draw(fz); setTimeout(() => draw(fz), 300); return; }
  const t0 = performance.now(); (function f(n) { draw((Math.max(0, n - t0) / 1000) % len); requestAnimationFrame(f); })(t0);
})();
