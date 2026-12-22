(function () {
  const { t, el, txt, C, zh } = window.TX, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement.dataset.root || '';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { return JSON.parse(sessionStorage.getItem('tx-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { sessionStorage.setItem('tx-' + k, JSON.stringify(v)); } catch (e) {} } };

  const app = $('.app'), nb = $('#night');
  const dark = on => { app.classList.toggle('dark', on); nb.setAttribute('aria-pressed', on); nb.textContent = on ? t('Day view', '日间') : t('Night view', '夜间'); store.set('dark', on); };
  nb.addEventListener('click', () => dark(!app.classList.contains('dark'))); dark(store.get('dark', false));

  /* ---------- plan drawing ---------- */
  const Z = { 0: ['z0', t('Zone 0', '0 区')], 1: ['z1', t('Zone 1', '1 区')], 2: ['z2', t('Zone 2', '2 区')], n: ['', t('Unclassified', '非危险区')] };
  const N = { A: [110, 580], B: [110, 330], C: [110, 90], D: [420, 90], E: [420, 330], F: [420, 580], G: [720, 90], H: [720, 330], I: [720, 580], J: [950, 330] };
  const E = ['AB', 'BC', 'CD', 'DE', 'EF', 'FA', 'BE', 'DG', 'GH', 'HI', 'IF', 'EH', 'HJ'];
  const P = {
    V117: { n: t('Valve V-117', 'V-117 阀门'), z: 2, m: t('LEL, flange temperature', '可燃气、法兰温度'), r: 2, x: 265, y: 136, e: 'CD' },
    T201: { n: t('Tank T-201', 'T-201 储罐'), z: 2, m: t('LEL, level gauge', '可燃气、液位计'), r: 2, x: 200, y: 282, e: 'BE' },
    T202: { n: t('Tank T-202', 'T-202 储罐'), z: 2, m: t('LEL, level gauge', '可燃气、液位计'), r: 2, x: 330, y: 282, e: 'BE' },
    P204: { n: t('Pumps P-204 A/B', 'P-204 A/B 泵'), z: 1, m: t('Bearings, sound, pressure', '轴承、声音、压力'), r: 4, x: 215, y: 440, e: 'BE' },
    P205: { n: t('Pump P-205', 'P-205 泵'), z: 1, m: t('Bearing, sound', '轴承、声音'), r: 2, x: 315, y: 440, e: 'BE' },
    FL207: { n: t('Flange FL-207', 'FL-207 法兰'), z: 2, m: t('Temperature, LEL', '温度、可燃气'), r: 2, x: 570, y: 392, e: 'EH' },
    T203: { n: t('Tank T-203', 'T-203 储罐'), z: 2, m: t('LEL, level gauge', '可燃气、液位计'), r: 2, x: 495, y: 282, e: 'EH' },
    LB1: { n: t('Loading arm LB-1', 'LB-1 装车臂'), z: 1, m: t('Coupling, floor', '接头、地面'), r: 2, x: 520, y: 520, e: 'IF' },
    TR1: { n: t('Transformer TR-1', 'TR-1 变压器'), z: 'n', m: t('Bushing temperature', '套管温度'), r: 1, x: 655, y: 520, e: 'IF' },
    V203: { n: t('T-203 vapour space', 'T-203 罐内气相'), z: 0, x: 495, y: 208, e: 'EH', no: [t('T-203 is Zone 0 inside', 'T-203 罐内是 0 区'), t('Zone 0 needs EPL Ga. TX-4 is Gb. Use the level gauge outside instead.', '0 区要求 Ga 级，TX-4 为 Gb 级。可改用罐外液位计点位。')] },
    S4: { n: t('Bund step S-4', 'S-4 围堰踏步'), z: 2, x: 640, y: 142, e: 'DG', no: [t('Step S-4 is 24 cm high', 'S-4 踏步高 24 厘米'), t('TX-4 climbs up to 20 cm. A half-step would open the T-204 bund.', 'TX-4 最高可上 20 厘米。加半级踏板后即可进入 T-204 围堰。')] },
    H2: { n: t('H₂ compressor K-301', 'K-301 氢压缩机'), z: 1, x: 850, y: 232, e: 'HJ', no: [t('K-301 handles hydrogen, group IIC', 'K-301 介质为氢气，IIC 类'), t('The certificate covers IIA and IIB. Talon Cloud will not route TX-4 here, and no user can override it.', '证书只覆盖 IIA 和 IIB。Talon Cloud 不会把 TX-4 派到这里，任何账号都不能强制添加。')] }
  };
  const acc = p => { const [a, b] = [N[p.e[0]], N[p.e[1]]]; return a[0] === b[0] ? [a[0], p.y] : [p.x, a[1]]; };
  function route(ids) {
    const G = {}, pos = {}; const link = (a, b) => { const d = Math.hypot(pos[a][0] - pos[b][0], pos[a][1] - pos[b][1]); (G[a] = G[a] || []).push([b, d]); (G[b] = G[b] || []).push([a, d]); };
    for (const k in N) pos[k] = N[k]; ids.forEach(i => { pos['p' + i] = [P[i].x, P[i].y]; pos['q' + i] = acc(P[i]); });
    for (const e of E) { const [a, b] = e; const on = ids.filter(i => P[i].e === e).map(i => 'q' + i).sort((m, n) => Math.hypot(pos[m][0] - pos[a][0], pos[m][1] - pos[a][1]) - Math.hypot(pos[n][0] - pos[a][0], pos[n][1] - pos[a][1])); [a, ...on, b].reduce((m, n) => (link(m, n), n)); }
    ids.forEach(i => link('p' + i, 'q' + i));
    const sp = (s, d) => { const D = { [s]: 0 }, V = {}, F = {}; for (;;) { let u = null; for (const k in D) if (!V[k] && (u === null || D[k] < D[u])) u = k; if (u === d || u === null) break; V[u] = 1; for (const [v, w] of G[u]) if (D[v] === undefined || D[u] + w < D[v]) { D[v] = D[u] + w; F[v] = u; } } const r = [d]; while (r[0] !== s) r.unshift(F[r[0]]); return r; };
    const seq = ['A', ...ids.map(i => 'p' + i), 'A']; let out = [N.A]; for (let i = 1; i < seq.length; i++) out = out.concat(sp(seq[i - 1], seq[i]).slice(1).map(k => pos[k]));
    let len = 0; for (let i = 1; i < out.length; i++) len += Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]);
    return { pts: out, m: len * .25 };
  }
  function base(svg) {
    svg.setAttribute('viewBox', '0 0 1000 640'); const g = el('g', {}, svg), S = { stroke: C.ink, 'stroke-width': 1.8 };
    el('rect', { width: 1000, height: 640, fill: '#fff' }, g);
    for (const e of E) { const [a, b] = [N[e[0]], N[e[1]]]; el('path', { d: `M${a}L${b}`, stroke: '#E4E9E7', 'stroke-width': 34, 'stroke-linecap': 'square' }, g); }
    const zone = (x, y, w, h, p, c) => el('rect', { x, y, width: w, height: h, fill: `url(#${p})`, stroke: c || C.ink, 'stroke-width': 1.6 }, g);
    const lab = (x, y, s, c, a) => { const w = [...s].reduce((n, ch) => n + (ch.charCodeAt(0) > 255 ? 16.5 : 8.7), 0) + 10; el('rect', { x: a === 'end' ? x - w + 5 : x - 5, y: y - 17, width: w, height: 23, fill: '#fff' }, g); txt(g, x, y, s, { 'font-size': 16.5, fill: c || C.ink, 'font-weight': 500, 'text-anchor': a }); };
    zone(140, 122, 250, 180, 'z2'); zone(450, 122, 240, 180, 'z2'); zone(150, 372, 230, 160, 'z2'); zone(450, 360, 240, 62, 'z2'); zone(450, 450, 140, 96, 'z2'); zone(760, 122, 200, 180, 'zx', C.red);
    for (const [x, y, n] of [[200, 208, 'T-201'], [330, 208, 'T-202'], [495, 208, 'T-203'], [625, 208, 'T-204']]) { el('circle', Object.assign({ cx: x, cy: y, r: 47, fill: '#fff' }, S), g); el('circle', { cx: x, cy: y, r: 45, fill: 'url(#z0)', opacity: .55 }, g); lab(x - 21, y - 28, n); }
    for (const x of [200, 300]) { el('circle', { cx: x, cy: 460, r: 36, fill: '#fff' }, g); el('circle', { cx: x, cy: 460, r: 36, fill: 'url(#z1)', stroke: C.ink }, g); el('rect', Object.assign({ x: x - 16, y: 470, width: 32, height: 16, fill: C.line }, S), g); }
    el('circle', { cx: 505, cy: 505, r: 26, fill: '#fff' }, g); el('circle', { cx: 505, cy: 505, r: 26, fill: 'url(#z1)', stroke: C.ink }, g);
    el('path', { d: 'M450 378H690M450 404H690', stroke: C.ink, 'stroke-width': 3 }, g); el('rect', Object.assign({ x: 625, y: 470, width: 60, height: 34, fill: '#fff' }, S), g);
    el('rect', Object.assign({ x: 815, y: 180, width: 90, height: 34, fill: '#fff' }, S, { stroke: C.red }), g);
    el('rect', Object.assign({ x: 24, y: 556, width: 58, height: 50, fill: '#fff' }, S), g); el('path', { d: 'M82 580H110', stroke: C.act, 'stroke-width': 3 }, g);
    lab(24, 546, t('Dock', '充电桩')); lab(158, 524, t('Pump house', '泵房')); lab(600, 442, t('Pipe rack', '管廊')); lab(456, 468, t('Loading', '装卸')); lab(770, 144, t('Hydrogen, IIC', '氢气，IIC'), C.red);
    el('path', { d: 'M750 610H950M750 602V618M950 602V618', stroke: C.ink, 'stroke-width': 1.6 }, g); txt(g, 850, 600, '50 m', { 'font-size': 16, 'text-anchor': 'middle', fill: C.ink });
    return g;
  }

  /* ---------- missions ---------- */
  if ($('#plan')) {
    const svg = $('#plan'); base(svg);
    const path = el('path', { fill: 'none', stroke: C.act, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': '1 9' }, svg), pts = el('g', {}, svg), bot = el('g', { opacity: 0 }, svg);
    el('circle', { r: 17, fill: C.act, stroke: '#fff', 'stroke-width': 3 }, bot); el('path', { d: 'M9 0L-6 -7V7Z', fill: '#fff' }, bot);
    let ids = store.get('stops', ['V117', 'T201', 'T202', 'P204', 'P205', 'FL207']), R, raf = 0, sent = false;
    const say = (h, b, ok) => { const s = $('.say'); s.hidden = false; s.classList.toggle('ok', !!ok); $('b', s).textContent = h; $('span', s).textContent = b; };
    $('.say button').addEventListener('click', () => $('.say').hidden = true);
    const hhmm = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.round(m) % 60).padStart(2, '0')}`;
    function draw() {
      R = route(ids); path.setAttribute('d', ids.length ? 'M' + R.pts.map(p => p.join(' ')).join('L') : '');
      pts.innerHTML = '';
      for (const k in P) {
        const p = P[k], i = ids.indexOf(k), g = el('g', { class: 'pt', transform: `translate(${p.x} ${p.y})`, tabindex: 0, role: 'button', 'aria-label': p.n + ', ' + Z[p.z][1] + (i >= 0 ? t(', stop ', '，第 ') + (i + 1) : p.no ? t(', not available', '，不可添加') : t(', add', '，可添加')), 'data-k': k }, pts);
        el('title', {}, g).textContent = p.n;
        el('circle', { class: 'hit', r: 16, fill: i >= 0 ? C.act : '#fff', stroke: p.no ? C.red : C.act, 'stroke-width': 2.6 }, g);
        if (i >= 0) txt(g, 0, 6, i + 1, { 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 600, fill: '#fff' });
        else if (p.no) el('path', { d: 'M-6 -6L6 6M6 -6L-6 6', stroke: C.red, 'stroke-width': 3 }, g); else el('path', { d: 'M-7 0H7M0 -7V7', stroke: C.act, 'stroke-width': 3 }, g);
        const f = () => { stopWalk(); if (p.no) return say(p.no[0], p.no[1]); if (i >= 0) ids = ids.filter(x => x !== k); else ids = [...ids, k]; sent = false; $('.say').hidden = true; draw(); const n = $(`[data-k=${k}]`, pts); n && document.activeElement === document.body && n.focus({ preventScroll: true }); };
        g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
      }
      $('#stops').innerHTML = ids.map((k, i) => `<li><span class="n num">${i + 1}</span><span><b>${P[k].n}</b><small>${Z[P[k].z][1]}. ${P[k].m}</small></span><span><button class="ic" data-u="${i}" ${i ? '' : 'disabled'} aria-label="${t('Move up', '上移')}">↑</button><button class="ic" data-x="${i}" aria-label="${t('Remove', '移除')}">×</button></span></li>`).join('') || `<li style="grid-template-columns:1fr">${t('No stops yet. Select a + on the drawing.', '还没有点位，请在图上点选 +。')}</li>`;
      const rd = ids.reduce((s, k) => s + P[k].r, 0), mins = R.m / .6 / 60 + rd * 1.5, st = $('#start').value.split(':').map(Number);
      $('#sDist').textContent = ids.length ? Math.round(R.m) + ' m' : '–'; $('#sTime').textContent = ids.length ? Math.round(mins) + t(' min', ' 分钟') : '–'; $('#sBat').textContent = ids.length ? Math.ceil(mins / 210 * 100) + '%' : '–';
      $('#sEnd').textContent = ids.length ? t(`${rd} readings, back at the dock ${hhmm(st[0] * 60 + st[1] + mins)}`, `${rd} 项读数，${hhmm(st[0] * 60 + st[1] + mins)} 回到充电桩`) : '';
      $('#send').disabled = !ids.length; $('#walk').disabled = !ids.length; $('#send').textContent = sent ? t('Sent to TX-4 no. 07', '已下发 TX-4 07 号') : t('Send to TX-4 no. 07', '下发到 TX-4 07 号'); store.set('stops', ids);
    }
    $('#stops').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stopWalk(); if (b.dataset.u) { const i = +b.dataset.u; [ids[i - 1], ids[i]] = [ids[i], ids[i - 1]]; } else ids = ids.filter((_, i) => i !== +b.dataset.x); sent = false; draw(); });
    $('#start').addEventListener('change', draw);
    function stopWalk() { cancelAnimationFrame(raf); bot.setAttribute('opacity', 0); $('#walk').textContent = t('Preview walk', '预览路线'); raf = 0; }
    $('#walk').addEventListener('click', () => {
      if (raf) return stopWalk(); $('#walk').textContent = t('Stop preview', '停止预览'); bot.setAttribute('opacity', 1); const L = path.getTotalLength(), t0 = performance.now(), T = Math.max(5000, L * 3.2);
      (function f(n) { const u = Math.min(1, (n - t0) / T), a = path.getPointAtLength(u * L), b = path.getPointAtLength(Math.min(L, u * L + 3)); bot.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${u < 1 ? Math.atan2(b.y - a.y, b.x - a.x) * 57.3 : 0})`); u < 1 ? raf = requestAnimationFrame(f) : stopWalk(); })(t0);
    });
    $('#send').addEventListener('click', () => { sent = true; draw(); say(t(`Sent. Next start ${$('#start').value}`, `已下发，下次出发 ${$('#start').value}`), t('All stops are inside the certificate: IIA and IIB, Zone 1 and Zone 2.', '所有点位都在证书范围内：IIA、IIB 类，1 区与 2 区。'), true); });
    $('#clear').addEventListener('click', () => { stopWalk(); ids = ['V117', 'T201', 'T202', 'P204', 'P205', 'FL207']; sent = false; $('.say').hidden = true; draw(); });
    stopWalk(); draw();
  }

  /* ---------- small instruments ---------- */
  function gauge(v, lo, hi, max, unit) {
    const s = document.createElementNS(TX.NS, 'svg'); s.setAttribute('viewBox', '0 0 360 200'); const a = x => (-210 + x / max * 240) * Math.PI / 180, p = (x, r) => [180 + Math.cos(a(x)) * r, 118 + Math.sin(a(x)) * r];
    el('rect', { width: 360, height: 200, fill: '#DCE4E1' }, s); el('circle', { cx: 180, cy: 118, r: 100, fill: '#fff', stroke: C.ink, 'stroke-width': 7 }, s);
    const arc = (x1, x2, c) => el('path', { d: `M${p(x1, 78)}A78 78 0 ${(x2 - x1) / max * 240 > 180 ? 1 : 0} 1 ${p(x2, 78)}`, stroke: c, 'stroke-width': 11, fill: 'none' }, s); arc(lo, hi, '#8DB3A6'); arc(hi, max, C.red);
    for (let i = 0; i <= 10; i++) el('path', { d: `M${p(max * i / 10, 90)}L${p(max * i / 10, 82)}`, stroke: C.ink, 'stroke-width': 3 }, s);
    el('path', { d: `M${p(v, 70)}L180 118`, stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, s); el('circle', { cx: 180, cy: 118, r: 8, fill: C.ink }, s); txt(s, 180, 172, `${v} ${unit}`, { 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 600 }); return s;
  }
  function trend(d, lim, unit, max) {
    const s = document.createElementNS(TX.NS, 'svg'); s.setAttribute('viewBox', '0 0 720 190'); s.style.width = '100%'; const X = i => 46 + i * 660 / (d.length - 1), Y = v => 160 - v / max * 140, q = { fill: 'currentColor', 'font-size': 15 };
    el('path', { d: 'M46 160H706', stroke: 'currentColor', 'stroke-width': 1.5 }, s); el('path', { d: `M46 ${Y(lim)}H706`, stroke: 'var(--r)', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, s); txt(s, 50, Y(lim) - 7, t('Limit ', '限值 ') + lim + ' ' + unit, Object.assign({}, q, { fill: 'var(--r)' }));
    el('path', { d: 'M' + d.map((v, i) => X(i) + ' ' + Y(v)).join('L'), stroke: 'var(--a)', 'stroke-width': 3, fill: 'none' }, s); d.forEach((v, i) => el('circle', { cx: X(i), cy: Y(v), r: i === d.length - 1 ? 7 : 4, fill: v > lim ? 'var(--r)' : 'var(--a)' }, s));
    txt(s, 46, 182, t('15 Dec', '12 月 15 日'), q); txt(s, 706, 182, t('22 Dec, 03:10', '12 月 22 日 03:10'), Object.assign({ 'text-anchor': 'end' }, q)); return s;
  }

  /* ---------- alarms ---------- */
  const A = {
    1182: { h: t('Bearing hot, P-204B', 'P-204B 轴承过热'), w: '03:10', z: t('Pump house, Zone 1', '泵房，1 区'), hi: 1, fig: 'thermal', tr: [[3.1, 2.8, 4, 3.6, 5.2, 8.4, 17.2], 15, '°C', 24], k: [[t('P-204B bearing', 'P-204B 轴承'), '78.4 °C', 1], [t('P-204A, same duty', 'P-204A，同工况'), '61.2 °C'], [t('Difference', '温差'), '17.2 °C', 1], [t('Limit', '限值'), '15 °C']], tx: t('Bearing noise is up as well. Difference to the twin pump, last seven days:', '轴承声音同时变大。近七天与同型泵的温差：'), re: [t('Difference 3.4 °C', '温差 3.4 °C'), 1], s: 0 },
    1181: { h: t('Gas above alert level, V-117', 'V-117 可燃气超过提醒值'), w: '02:57', z: t('Tank bund, Zone 2', '围堰，2 区'), hi: 1, fig: 'gauge', g: [6, 0, 5, 20, '% LEL'], tr: [[0, 0, 1, 0, 1, 2, 6], 5, '% LEL', 10], k: [['LEL', '6%', 1], [t('Alert', '提醒值'), '5%'], ['H₂S', '0 ppm'], [t('Wind', '风速'), '0.8 m/s']], tx: t('Two readings, three minutes apart, at the packing gland. Last seven days:', '在填料函处间隔三分钟测了两次。近七天读数：'), re: [t('LEL 1%', '可燃气 1% LEL'), 1], s: 1 },
    1180: { h: t('Pressure out of range, PI-302', 'PI-302 压力超出范围'), w: '03:12', z: t('Pump house, Zone 1', '泵房，1 区'), fig: 'gauge', g: [.62, .4, .55, .8, 'MPa'], tr: [[.48, .5, .49, .51, .53, .54, .62], .55, 'MPa', .8], k: [['PI-302', '0.62 MPa', 1], [t('Range', '正常范围'), '0.40–0.55'], [t('Control system', '中控读数'), '0.61 MPa'], [t('Reading error', '读数误差'), '±1.5% FS']], tx: t('The control system agrees. Last seven days:', '与中控读数一致。近七天读数：'), re: [t('0.51 MPa', '0.51 MPa'), 1], s: 2 },
    1177: { h: t('Route blocked, bund gate 3', '3 号围堰口被挡'), w: t('Yesterday', '昨天'), z: t('Road, unclassified', '道路，非危险区'), fig: 'dock', k: [[t('Stops skipped', '跳过点位'), '2'], [t('Waited', '等待'), t('5 min', '5 分钟')], [t('Cause', '原因'), t('Scaffolding', '脚手架')], [t('Closed by', '关闭人'), t('Luo J.', '罗建平')]], tx: '', s: 5 }
  };
  const ST = store.get('alarms', Object.fromEntries(Object.keys(A).map(k => [k, { s: A[k].s, who: A[k].s > 1 ? t('Zhou Min, mechanical', '周敏，机修') : '' }])));
  const NAMES = [t('New', '新报警'), t('Acknowledged', '已确认'), t('Assigned', '已派单'), t('Repaired, waiting for TX-4', '已维修，待复测'), t('Re-measured', '已复测'), t('Closed', '已关闭')];
  if ($('#queue')) {
    let cur = +(location.hash.slice(1) || 1182), open = true, raf = 0; if (!A[cur]) cur = 1182;
    const F = $$('[data-f]'); F.forEach(b => b.addEventListener('click', () => { open = b.dataset.f === 'open'; F.forEach(x => x.setAttribute('aria-pressed', x === b)); list(); }));
    function list() {
      const ks = Object.keys(A).sort((a, b) => b - a).filter(k => !open || ST[k].s < 5); $('#cnt').textContent = Object.keys(A).filter(k => ST[k].s < 5).length;
      $('#queue').innerHTML = ks.map(k => `<button data-k="${k}" aria-current="${+k === cur}"><b>${A[k].h}</b><span class="num">${A[k].w}</span><small>${A[k].z}</small><small class="${ST[k].s === 0 ? 'hi' : ''}">${NAMES[ST[k].s]}</small></button>`).join('') || `<p style="padding:24px">${t('No open alarms.', '没有未关闭的报警。')}</p>`;
    }
    $('#queue').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cancelAnimationFrame(raf); cur = +b.dataset.k; list(); detail(); if (innerWidth < 860) $('.mid').scrollIntoView(); } });
    function detail() {
      const a = A[cur], m = $('.mid');
      m.innerHTML = `<h1>${a.h}</h1><p class="note" style="margin-top:6px">A-${cur}, ${a.w}, ${a.z}. ${t('TX-4 no. 07, round 02', 'TX-4 07 号，第 02 轮')}</p><figure class="${a.fig === 'gauge' ? 'fig2' : ''}"></figure><div class="kvs num">${a.k.map(x => `<div class="${x[2] ? 'hi' : ''}">${x[0]}<b>${x[1]}</b></div>`).join('')}</div>${a.tr ? `<p style="margin:14px 0 6px">${a.tx}</p><div id="tr"></div>` : ''}`;
      const f = $('figure', m); if (a.fig === 'gauge') { const g = gauge(...a.g); g.style.cssText = 'width:100%;height:min(38vh,340px)'; f.appendChild(g); } else f.innerHTML = `<img src="${root}img/${a.fig}.jpg" alt="${a.h}">`;
      if (a.tr) $('#tr').appendChild(trend(...a.tr)); act();
    }
    const adv = n => { ST[cur].s = n; store.set('alarms', ST); list(); act(); };
    function act() {
      const s = ST[cur].s, a = A[cur], who = ST[cur].who, steps = [[t('Acknowledge', '确认'), t('Night shift', '夜班')], [t('Assign', '派单'), who], [t('Repair', '维修'), ''], [t('TX-4 measures again', 'TX-4 复测'), s > 3 && a.re ? a.re[0] : ''], [t('Close', '关闭'), '']];
      const B = (id, l, x = '') => `<button class="btn" id="${id}" ${x}>${l}</button>`;
      const form = [B('go', t('Acknowledge', '确认报警')), `<label>${t('Responsible', '负责人')}<select id="who"><option>${t('Zhou Min, mechanical', '周敏，机修')}</option><option>${t('Tang Lei, instruments', '唐磊，仪表')}</option><option>${t('Contractor on call', '值班外协')}</option></select></label>` + B('go', t('Assign', '派单')), `<p>${t('Work permit WP-2231 is open. TX-4 stays out of the area until the repair is reported.', '作业票 WP-2231 进行中。维修完成前，TX-4 不进入该区域。')}</p>` + B('go', t('Report repair as done', '登记维修完成')), `<p>${t('TX-4 no. 07 is at the dock, 86% charged.', 'TX-4 07 号在充电桩，电量 86%。')}</p><div class="prog" hidden><i></i></div>` + B('go', t('Send TX-4 to measure again', '派 TX-4 复测')), `<p>${t('New reading: ', '新读数：')}<b>${a.re ? a.re[0] : ''}</b>. ${t('Within the limit.', '已回到限值内。')}</p>` + B('go', t('Close alarm', '关闭报警')), `<p>${t('Closed. The full history goes into the inspection report.', '已关闭，处理过程会写入巡检报告。')}</p><a class="btn line" href="cloud-report.html">${t('Open the report', '打开报告')}</a>${a.re ? `<button id="reset" style="text-decoration:underline;min-height:40px">${t('Reset the demo', '重置演示')}</button>` : ''}`][s];
      $('.rt').innerHTML = `<h2>${NAMES[s]}</h2><ol class="steps">${steps.map((x, i) => `<li class="${i < s ? 'd' : i === s ? 'c' : ''}"><span>${x[0]}${x[1] ? `<small>${x[1]}</small>` : ''}</span></li>`).join('')}</ol><div class="do" aria-live="polite">${form}</div>`;
      const g = $('#go'), r = $('#reset'); r && r.addEventListener('click', () => { ST[cur] = { s: A[cur].s, who: '' }; adv(A[cur].s); });
      g && g.addEventListener('click', () => {
        if (s === 1) ST[cur].who = $('#who').value;
        if (s !== 3) return adv(s + 1);
        g.disabled = true; g.textContent = t('Walking to the point', '正在前往点位'); const bar = $('.prog'), i = $('i', bar), t0 = performance.now(); bar.hidden = false;
        (function f(n) { const u = Math.min(1, (n - t0) / 2600); i.style.width = u * 100 + '%'; if (u > .72) g.textContent = t('Measuring', '正在测量'); u < 1 ? raf = requestAnimationFrame(f) : adv(4); })(t0);
      });
    }
    list(); detail();
  }

  /* ---------- report ---------- */
  if ($('#rows')) {
    const OK = t('Normal', '正常'), rows = [['V-117', 'LEL', '6%', '≤ 5%', 1181], ['V-117', t('Flange temperature', '法兰温度'), '21.6 °C', '≤ 60 °C'], ['T-201', 'LEL', '0%', '≤ 5%'], ['T-201', t('Level gauge', '液位计'), '7.42 m', t('Control 7.41 m', '中控 7.41 m')], ['T-202', 'LEL', '0%', '≤ 5%'], ['T-202', t('Level gauge', '液位计'), t('Not read', '未读到'), t('Glass fogged', '表面起雾'), 'nr'], ['P-204A', t('Bearing', '轴承'), '61.2 °C', '≤ 85 °C'], ['P-204B', t('Bearing', '轴承'), '78.4 °C', t('Difference ≤ 15 °C', '温差 ≤ 15 °C'), 1182], ['P-204B', t('Sound', '声音'), t('Louder', '变大'), t('Watch', '关注')], ['PI-302', t('Pressure', '压力'), '0.62 MPa', '0.40–0.55', 1180], ['P-205', t('Bearing', '轴承'), '58.8 °C', '≤ 85 °C'], ['P-205', t('Sound', '声音'), OK, OK], ['FL-207', t('Temperature', '温度'), '48.6 °C', '≤ 60 °C'], ['FL-207', 'LEL', '0%', '≤ 5%']];
    let only = false; const chk = $('#only');
    const draw = () => { $('#rows').innerHTML = rows.filter(r => !only || r[4]).map(r => `<tr class="${typeof r[4] === 'number' ? 'ex' : ''}"><th>${r[0]}</th><td>${r[1]}</td><td class="num"><b style="font-weight:600">${r[2]}</b></td><td>${r[3]}</td><td>${typeof r[4] === 'number' ? `<a href="cloud-alarms.html#${r[4]}">A-${r[4]}</a>, ${NAMES[ST[r[4]].s]}` : r[4] === 'nr' ? t('Person to check', '需人工补查') : OK}</td></tr>`).join(''); chk.setAttribute('aria-pressed', only); };
    chk.addEventListener('click', () => { only = !only; draw(); }); draw();
    $('#g1').appendChild(gauge(6, 0, 5, 20, '% LEL')); $('#g2').appendChild(gauge(.62, .4, .55, .8, 'MPa'));
    $$('[data-st]').forEach(e => e.textContent = NAMES[ST[e.dataset.st].s]);
    const sign = v => { $('#sig').innerHTML = v ? `<span class="sig">${esc(v)}</span><br>${t('Signed 22 December 2026, 07:42', '2026 年 12 月 22 日 07:42 签字')}` : `<span class="bad" style="font-weight:600">${t('Not signed yet', '尚未签字')}</span>`; $('#signBtn').textContent = v ? t('Withdraw signature', '撤回签字') : t('Sign report', '签字'); $('#signer').disabled = !!v; store.set('sign', v); };
    let sv = store.get('sign', ''); if (sv) $('#signer').value = sv; sign(sv);
    $('#signBtn').addEventListener('click', () => { if (sv) sv = ''; else { sv = $('#signer').value.trim(); if (!sv) { $('#sErr').hidden = false; return $('#signer').focus(); } } $('#sErr').hidden = true; sign(sv); });
    $('#print').addEventListener('click', () => print());
  }
})();
