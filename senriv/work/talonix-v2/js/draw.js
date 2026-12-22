/* Shared drawings: robot side view, site elevation, zone plans. All units in the robot are millimetres. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (e, z) => (zh ? z : e);
  const el = (n, a, p) => {
    const e = document.createElementNS(NS, n);
    for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]);
    if (p) p.appendChild(e);
    return e;
  };
  const txt = (p, x, y, s, a) => { const e = el('text', Object.assign({ x, y }, a), p); e.textContent = s; return e; };
  const C = { ink: '#17211F', grey: '#56625F', line: '#B9C3C0', body: '#85AA9C', rib: '#5E8476', deep: '#4B6F62', leg: '#3A403F', leg2: '#565E5C', red: '#C93A1E', act: '#1F5A4C' };

  const defs = document.createElement('div');
  defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  defs.innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>
    <pattern id="z0" width="9" height="9" patternUnits="userSpaceOnUse"><ellipse cx="2.4" cy="2.4" rx="1.7" ry="1.2" fill="#C93A1E"/><ellipse cx="6.9" cy="6.9" rx="1.7" ry="1.2" fill="#C93A1E"/></pattern>
    <pattern id="z1" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0L9 9M9 0L0 9" stroke="#17211F" stroke-width=".9"/></pattern>
    <pattern id="z2" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M-1 12L12 -1M-1 1L1 -1M10 12L12 10" stroke="#17211F" stroke-width=".75"/></pattern>
    <pattern id="z1w" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0L9 9M9 0L0 9" stroke="#fff" stroke-width="1"/></pattern>
    <pattern id="z2w" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M-1 12L12 -1M-1 1L1 -1M10 12L12 10" stroke="#fff" stroke-width="1"/></pattern>
    <pattern id="zx" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M-1 15L15 -1M-1 1L1 -1M13 15L15 13" stroke="#C93A1E" stroke-width="1.6"/></pattern>
    <pattern id="earth" width="16" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0" stroke="#8E9A97" stroke-width="1"/></pattern>
  </defs></svg>`;
  document.body.prepend(defs);

  /* Head points to +x. y is up in robot space, flipped by the wrapper group. */
  function robot(parent, o = {}) {
    const line = o.line, wrap = el('g', { class: 'tx4' }, parent), g = el('g', { transform: 'scale(1,-1)' }, wrap);
    const S = line ? { stroke: C.ink, 'stroke-width': 7, 'stroke-linejoin': 'round' } : { stroke: 'none' };
    const f = c => (line ? '#fff' : c);
    const rect = (x, y, w, h, c, p, r) => el('rect', Object.assign({ x, y, width: w, height: h, fill: f(c), rx: r || 0 }, S), p);
    const far = el('g', { 'data-part': 'legs' }, g), body = el('g', {}, g), near = el('g', { 'data-part': 'legs' }, g);

    const shell = el('g', { 'data-part': 'shell' }, body);
    rect(-400, 465, 800, 250, C.body, shell);
    for (let i = 0; i < 9; i++) el('path', { d: `M-385 ${487 + i * 26}H330`, stroke: line ? C.ink : C.rib, 'stroke-width': line ? 3 : 7 }, shell);
    rect(-452, 440, 52, 300, C.deep, shell, 6); rect(-478, 470, 26, 240, C.body, shell, 6);
    rect(345, 465, 55, 250, C.body, shell);
    rect(400, 440, 52, 300, C.deep, shell, 6);
    const cam = el('g', { 'data-part': 'cam' }, body);
    rect(452, 470, 24, 240, C.body, cam, 6); rect(476, 545, 22, 90, '#1B2120', cam, 5);
    for (const y of [468, 540, 612, 684]) for (const x of [-462, 452]) rect(x, y, 12, 16, '#C9D1CE', shell);
    const rail = el('g', { 'data-part': 'rail' }, body);
    rect(-390, 762, 520, 16, C.body, rail, 8); rect(-380, 712, 16, 60, C.body, rail); rect(100, 712, 16, 60, C.body, rail);
    const tur = el('g', { 'data-part': 'turret' }, body);
    rect(185, 712, 120, 80, C.rib, tur); rect(135, 785, 220, 125, C.body, tur, 16);
    rect(232, 815, 123, 62, '#141A19', tur, 4);
    if (!line) rect(135, 893, 220, 17, C.deep, tur, 8);

    const L1 = 205, L2 = 285, legs = [];
    const mk = (hx, layer, dark, off) => {
      const p = el('g', {}, layer), c1 = line ? '#fff' : dark ? '#2C3231' : C.leg, c2 = line ? '#fff' : dark ? '#373E3C' : C.leg2;
      const lg = { hx, off, thigh: el('path', Object.assign({ fill: c1 }, S), p), shank: el('path', Object.assign({ fill: c2 }, S), p), knee: el('circle', Object.assign({ r: 36, fill: c1 }, S), p), ank: el('circle', Object.assign({ r: 27, fill: c1 }, S), p), foot: el('rect', Object.assign({ width: 96, height: 34, rx: 8, fill: line ? C.ink : '#151918' }, line ? { stroke: C.ink, 'stroke-width': 4 } : S), p) };
      if (!dark) { el('circle', Object.assign({ cx: hx, cy: 480, r: 84, fill: c1 }, S), p); el('circle', { cx: hx, cy: 480, r: 48, fill: 'none', stroke: line ? C.ink : '#6E7775', 'stroke-width': 6 }, p); }
      legs.push(lg);
    };
    mk(272, far, true, 0.5); mk(-268, far, true, 0); mk(300, near, false, 0); mk(-300, near, false, 0.5);
    const taper = (x1, y1, r1, x2, y2, r2) => { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return `M${x1 + c * r1} ${y1 + s * r1}L${x2 + c * r2} ${y2 + s * r2}L${x2 - c * r2} ${y2 - s * r2}L${x1 - c * r1} ${y1 - s * r1}Z`; };
    function pose(ph, amp = 1) {
      for (const l of legs) {
        const front = l.hx > 0, rest = l.hx + (front ? 75 : -70);
        let fx = rest + (amp < 0.02 ? (l.off ? -28 : 28) : 0), fy = 62;
        if (amp >= 0.02) {
          const u = (((ph + l.off) % 1) + 1) % 1;
          if (u < 0.55) fx = rest + (0.5 - u / 0.55) * 210 * amp;
          else { const v = (u - 0.55) / 0.45; fx = rest + (v - 0.5) * 210 * amp; fy = 62 + Math.sin(v * Math.PI) * 95 * amp; }
        }
        const hy = 480, dx = fx - l.hx, dy = fy - hy, d = Math.min(Math.hypot(dx, dy), L1 + L2 - 2), base = Math.atan2(dy, dx);
        const a = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)), kx = l.hx + L1 * Math.cos(base - a), ky = hy + L1 * Math.sin(base - a);
        l.thigh.setAttribute('d', taper(l.hx, hy, 52, kx, ky, 32)); l.shank.setAttribute('d', taper(kx, ky, 32, fx, fy, 22));
        l.knee.setAttribute('cx', kx); l.knee.setAttribute('cy', ky); l.ank.setAttribute('cx', fx); l.ank.setAttribute('cy', fy);
        l.foot.setAttribute('x', fx - 48); l.foot.setAttribute('y', fy - 62);
      }
    }
    pose(0, 0);
    return { g: wrap, pose, place(x, y, s, dir = 1) { wrap.setAttribute('transform', `translate(${x} ${y}) scale(${s * dir} ${s})`); } };
  }

  /* Site elevation, 20 px = 1 m; the robot is drawn 5x. */
  const STOPS = [
    { x: 175, look: null },
    { x: 415, look: [548, 462], read: ['Seal 61.2 °C', '机封 61.2 °C'] },
    { x: 1052, look: [968, 445], dir: -1, read: ['LEL 0.0 %', 'LEL 0.0%'] },
    { x: 1205, look: [1300, 402], read: ['Coupling dry', '接头无渗漏'] },
    { x: 1392, look: null, stop: true }
  ];
  function site(svg, o = {}) {
    const W = 1600, H = 560, G = 480;
    svg.innerHTML = ''; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const F = { 'font-size': o.fs || 18, fill: C.ink }, st = { stroke: C.ink, 'stroke-width': 2, fill: '#fff' };
    el('rect', { x: 0, y: G, width: W, height: 14, fill: 'url(#earth)' }, svg); el('path', { d: `M0 ${G}H${W}`, stroke: C.ink, 'stroke-width': 2.5 }, svg);
    const zones = el('g', { class: 'lay-zones' }), names = el('g', { class: 'lay-names' }), B = el('g', {}, svg);
    // dock
    el('path', Object.assign({ d: `M60 ${G}V330H270V${G}` }, st, { fill: '#F6F8F7' }), B); el('path', { d: 'M50 330L60 316H280V330Z', fill: C.ink }, B);
    el('rect', { x: 74, y: 380, width: 34, height: 100, fill: '#DCE4E1', stroke: C.ink, 'stroke-width': 1.5 }, B); el('rect', { x: 108, y: G - 8, width: 140, height: 8, fill: C.leg2 }, B);
    el('path', { d: 'M322 250V508', stroke: C.ink, 'stroke-width': 1.6, 'stroke-dasharray': '14 5 3 5' }, B);
    // pump house
    el('path', Object.assign({ d: `M356 ${G}V306L496 276L636 306V${G}` }, st, { fill: '#fff' }), B);
    const zr = (d, f, s) => el('path', { d, fill: `url(#${f})`, stroke: s || C.ink, 'stroke-width': 1.2 }, zones);
    zr(`M358 ${G}V307L496 278L634 307V${G}Z`, 'z2'); el('circle', { cx: 548, cy: 452, r: 44, fill: '#fff' }, zones); el('path', { d: `M513 ${G}A44 44 0 1 1 583 ${G}Z`, fill: 'url(#z1)', stroke: C.ink, 'stroke-width': 1.2 }, zones);
    const top = el('g', {});
    el('rect', { x: 490, y: 442, width: 42, height: 26, fill: C.line, stroke: C.ink, 'stroke-width': 1.6 }, top); el('circle', { cx: 556, cy: 455, r: 19, fill: C.line, stroke: C.ink, 'stroke-width': 1.6 }, top); el('path', { d: `M532 455H540M556 436V360H636M484 ${G}V472H590V${G}`, stroke: C.ink, 'stroke-width': 4, fill: 'none' }, top);
    // tank in bund
    el('path', Object.assign({ d: `M668 ${G}V440H680V${G}M1118 ${G}V440H1130V${G}` }, st, { fill: '#DCE4E1' }), B);
    zr(`M680 ${G}V440H722V180Q722 128 780 122H982Q1040 128 1040 180V440H1118V${G}Z`, 'z2');
    el('path', Object.assign({ d: `M782 ${G}V200L881 178L980 200V${G}Z` }, st), top);
    el('rect', { x: 783, y: 296, width: 196, height: G - 297, fill: '#DDE6E3' }, top); el('path', { d: 'M783 296H979', stroke: C.ink, 'stroke-width': 1.2 }, top);
    const z0 = el('path', { d: 'M784 296V201L881 180L978 201V296Z', fill: 'url(#z0)', class: 'lay-zones' }, top);
    el('path', { d: 'M875 180V160H887V180M869 160H893', stroke: C.ink, 'stroke-width': 3, fill: 'none' }, top);
    el('circle', { cx: 881, cy: 160, r: 34, fill: '#fff' }, zones); el('circle', { cx: 881, cy: 160, r: 34, fill: 'url(#z1)', stroke: C.ink, 'stroke-width': 1.2 }, zones);
    el('path', { d: `M980 452H1006V${G}`, stroke: C.ink, 'stroke-width': 5, fill: 'none' }, top);
    // loading bay
    zr(`M1160 ${G}V300H1356V${G}Z`, 'z2'); el('circle', { cx: 1300, cy: 392, r: 34, fill: '#fff' }, zones); el('circle', { cx: 1300, cy: 392, r: 34, fill: 'url(#z1)', stroke: C.ink, 'stroke-width': 1.2 }, zones);
    el('path', { d: `M1150 300H1366M1166 300V${G}M1350 300V${G}`, stroke: C.ink, 'stroke-width': 5 }, top); el('path', { d: 'M1300 303V392', stroke: C.ink, 'stroke-width': 4 }, top);
    el('rect', { x: 1258, y: 400, width: 84, height: 48, rx: 22, fill: '#fff', stroke: C.ink, 'stroke-width': 2 }, top); for (const x of [1276, 1300, 1326]) el('circle', { cx: x, cy: 464, r: 14, fill: '#fff', stroke: C.ink, 'stroke-width': 4 }, top); el('path', { d: 'M1258 450H1342', stroke: C.ink, 'stroke-width': 4 }, top);
    // hydrogen
    el('rect', { x: 1452, y: 340, width: 120, height: G - 340, fill: '#fff', stroke: C.red, 'stroke-width': 2.5 }, B); el('rect', { x: 1432, y: 300, width: 160, height: G - 300, fill: 'url(#zx)', stroke: C.red, 'stroke-width': 1.6, 'stroke-dasharray': '8 5', class: 'lay-zones', opacity: .8 }, B);
    el('rect', { x: 1470, y: 392, width: 84, height: 40, fill: '#fff' }, B); txt(B, 1512, 420, 'H₂ IIC', { 'text-anchor': 'middle', 'font-size': 23, fill: C.red, 'font-weight': 600 });
    svg.appendChild(zones); svg.appendChild(top);
    const route = el('g', { class: 'lay-route' }, svg); el('path', { d: `M175 525H1392`, stroke: C.act, 'stroke-width': 3, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }, route);
    const dots = STOPS.map((s, i) => { const g = el('g', { class: 'stopdot', transform: `translate(${s.x} 525)`, tabindex: -1 }, route); el('circle', { r: 17, fill: '#fff', stroke: s.stop ? C.red : C.act, 'stroke-width': 2.5 }, g); txt(g, 0, 6.5, i + 1, { 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: s.stop ? C.red : C.act }); return g; });
    svg.appendChild(names);
    const nm = (x, y, e, z, a) => { const n = txt(names, x, y, t(e, z), Object.assign({}, F, a)); return n; };
    const tag = (x, y, e, z, red) => { const s = t(e, z), w = (zh ? s.length * 17 : s.length * 9.4) + 12; el('rect', { x, y: y - 18, width: w, height: 25, fill: '#fff', class: 'lay-zones' }, names); txt(names, x + 6, y, s, { 'font-size': 18, fill: red ? C.red : C.ink, class: 'lay-zones', 'font-weight': 500 }); };
    nm(60, 300, 'Dock, unclassified', '充电桩，非危险区'); nm(356, 262, 'Pump house', '泵房'); nm(1022, 150, 'Tank T-203', 'T-203 储罐', { x: 1052 }); nm(1160, 286, 'Tanker loading', '槽车装卸'); nm(1592, 286, 'H₂ compressor', '氢压缩机', { 'text-anchor': 'end' });
    tag(372, 332, 'Zone 2', '2 区'); tag(505, 402, 'Zone 1', '1 区'); tag(842, 250, 'Zone 0', '0 区', true); tag(926, 158, 'Zone 1', '1 区'); tag(690, 210, 'Zone 2', '2 区'); tag(1172, 332, 'Zone 2', '2 区'); tag(1196, 378, 'Zone 1', '1 区');
    const cone = el('path', { fill: C.act, opacity: 0 }, svg), rb = robot(svg), lab = el('g', { opacity: 0 }, svg), lr = el('rect', { height: 32, fill: C.act }, lab), lt = txt(lab, 10, 22, '', { 'font-size': 18, fill: '#fff', 'font-weight': 500 });
    const nogo = el('g', { opacity: 0, transform: 'translate(1430 420)' }, svg); el('path', { d: 'M0 -120V60', stroke: C.red, 'stroke-width': 6 }, nogo);
    const S = 0.108;
    let x = STOPS[0].x, dir = 1, raf = 0, cur = 0;
    const put = (ph, amp) => { rb.place(x, G, S, dir); rb.pose(ph, amp); };
    function arrive(i) {
      const s = STOPS[i]; cone.setAttribute('opacity', 0); lab.setAttribute('opacity', 0); nogo.setAttribute('opacity', s.stop ? 1 : 0);
      if (s.look) {
        const ex = x + dir * 34, ey = G - 91, [lx, ly] = s.look, a = Math.atan2(ly - ey, lx - ex) + Math.PI / 2;
        cone.setAttribute('d', `M${ex} ${ey}L${lx + Math.cos(a) * 20} ${ly + Math.sin(a) * 20}L${lx - Math.cos(a) * 20} ${ly - Math.sin(a) * 20}Z`); cone.setAttribute('opacity', .38);
        lt.textContent = t(...s.read); lab.setAttribute('opacity', 1); const w = lt.getComputedTextLength() + 20; lr.setAttribute('width', w); lab.setAttribute('transform', `translate(${x - w / 2} ${G - 142})`);
      }
    }
    const small = () => svg.clientWidth < 700 && !o.fixed;
    function view() { if (small()) { const w = 520, vx = Math.max(0, Math.min(W - w, x - w / 2 + (dir > 0 ? 40 : -40))); svg.setAttribute('viewBox', `${vx} 90 ${w} 470`); } else svg.setAttribute('viewBox', `0 ${o.y0 ?? 100} ${W} ${H - (o.y0 ?? 100)}`); }
    function go(i, instant) {
      cancelAnimationFrame(raf); cur = i; dots.forEach((d, k) => d.classList.toggle('on', k === i));
      const s = STOPS[i], from = x, dist = Math.abs(s.x - from); cone.setAttribute('opacity', 0); lab.setAttribute('opacity', 0); nogo.setAttribute('opacity', 0);
      const end = () => { x = s.x; dir = s.dir || 1; put(0, 0); view(); arrive(i); o.onarrive && o.onarrive(i); };
      if (instant || dist < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return end();
      dir = s.x > from ? 1 : -1; const T = Math.max(900, dist / (o.speed || 0.34)), t0 = performance.now();
      (function step(n) { const u = Math.min(1, (n - t0) / T), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; x = from + (s.x - from) * e; put(Math.abs(x - from) / 40, 1); view(); u < 1 ? raf = requestAnimationFrame(step) : end(); })(t0);
    }
    dots.forEach((d, i) => { d.style.cursor = 'pointer'; d.addEventListener('click', () => (o.onpick ? o.onpick(i) : go(i))); });
    go(o.start || 0, true); addEventListener('resize', view);
    return { go, get cur() { return cur; }, layer(n, on) { svg.classList.toggle('hide-' + n, !on); } };
  }

  /* Dimensioned side + front view of TX-4. */
  function dims(svg) {
    svg.innerHTML = ''; svg.setAttribute('viewBox', '-760 -1080 2340 1340');
    const r = robot(svg, { line: true }); r.place(0, 0, 1);
    const D = { stroke: C.grey, 'stroke-width': 4, fill: 'none' }, T = { 'font-size': 54, fill: C.ink, 'text-anchor': 'middle' };
    el('path', { d: 'M-700 0H1540', stroke: C.ink, 'stroke-width': 6 }, svg);
    const dim = (x1, y1, x2, y2, s) => {
      const v = x1 === x2; el('path', Object.assign({ d: `M${x1} ${y1}L${x2} ${y2}` + (v ? `M${x1 - 22} ${y1 + 22}l44 -44M${x1 - 22} ${y2 + 22}l44 -44` : `M${x1 - 22} ${y1 + 22}l44 -44M${x2 - 22} ${y2 + 22}l44 -44`) }, D), svg);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; txt(svg, v ? mx - 24 : mx, v ? my : my - 22, s, Object.assign({}, T, v ? { transform: `rotate(-90 ${mx - 24} ${my})` } : {}));
    };
    el('path', Object.assign({ d: 'M-530 30V150M530 30V150M-660 -910H120M-660 0H-560' }, D, { 'stroke-width': 2 }), svg);
    dim(-530, 120, 530, 120, '1,060'); dim(-630, -910, -630, 0, '910');
    // front view
    const g = el('g', { transform: 'translate(1190 0) scale(1,-1)' }, svg), S = { fill: '#fff', stroke: C.ink, 'stroke-width': 7 };
    const R = (x, y, w, h, p, rx) => el('rect', Object.assign({ x, y, width: w, height: h, rx: rx || 0 }, S), p || g);
    const L = el('g', { 'data-part': 'legs' }, g);
    for (const s of [-1, 1]) { const X = (x, w) => (s > 0 ? x : -x - w); R(X(150, 70), 396, 70, 168, L, 10); R(X(178, 62), 230, 62, 200, L); R(X(190, 44), 60, 44, 200, L); R(X(166, 104), 0, 104, 36, L, 8); }
    const F = el('g', { 'data-part': 'shell' }, g); el('circle', Object.assign({ cx: 0, cy: 590, r: 152 }, S), F); el('circle', { cx: 0, cy: 590, r: 112, fill: 'none', stroke: C.ink, 'stroke-width': 4 }, F);
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .3; el('circle', { cx: Math.cos(a) * 132, cy: 590 + Math.sin(a) * 132, r: 9, fill: C.ink }, F); }
    const cm = el('g', { 'data-part': 'cam' }, g); el('circle', Object.assign({ cx: 0, cy: 590, r: 46 }, S), cm); el('circle', { cx: 0, cy: 590, r: 26, fill: C.ink }, cm);
    const tr = el('g', { 'data-part': 'turret' }, g); R(-60, 735, 120, 60, tr); R(-110, 785, 220, 125, tr, 16); el('rect', { x: -110, y: 815, width: 220, height: 62, fill: C.ink }, tr);
    el('path', Object.assign({ d: 'M920 30V150M1460 30V150' }, D, { 'stroke-width': 2 }), svg); dim(920, 120, 1460, 120, '540');
    return r;
  }

  window.TX = { NS, el, txt, t, zh, C, robot, site, dims, STOPS };
  document.querySelectorAll('svg[data-dims]').forEach(dims);
  document.querySelectorAll('svg[data-site-static]').forEach(s => site(s, { fixed: true, start: +s.dataset.siteStatic }));
})();
