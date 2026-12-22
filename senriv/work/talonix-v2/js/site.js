(function () {
  const { t, el, txt, robot, site, zh } = window.TX;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const top = $('.top'), burger = $('.burger');
  burger && burger.addEventListener('click', () => { const o = top.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && top && top.classList.contains('open')) { top.classList.remove('open'); burger.setAttribute('aria-expanded', false); burger.focus(); } });
  const lang = $('.lang'); lang && lang.addEventListener('click', () => { if (location.hash) lang.href = lang.href.split('#')[0] + location.hash; });

  $$('.ovl').forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.closest('.site-photo').classList.toggle('off', !on); }));

  /* arrow keys inside a tab row */
  $$('[role=tablist]').forEach(l => l.addEventListener('keydown', e => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
    const b = $$('[role=tab]', l), i = b.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault(); const n = b[(i + k + b.length) % b.length]; n.focus(); n.click();
  }));
  const pick = (btns, b, a = 'aria-selected') => btns.forEach(x => { x.setAttribute(a, x === b); if (a === 'aria-selected') x.tabIndex = x === b ? 0 : -1; });

  /* site elevation */
  const S = $('#site');
  if (S) {
    const btns = $$('.stops button'), panes = $$('.stopinfo');
    const show = i => { pick(btns, btns[i]); panes.forEach((p, k) => p.hidden = k !== i); };
    const api = site(S, { start: 1, onpick: i => { show(i); api.go(i); } });
    show(1); btns.forEach((b, i) => b.addEventListener('click', () => { show(i); api.go(i); }));
    $$('[data-layer]').forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); api.layer(b.dataset.layer, on); }));
  }

  /* robots placed inside static drawings */
  $$('g[data-robot]').forEach(g => { const [x, y, s, d] = g.dataset.robot.split(',').map(Number); const r = robot(g); r.place(x, y, s, d || 1); r.pose(.2, .7); });

  $$('.tw svg[data-site-static]').forEach(s => { const w = s.parentNode; w.scrollLeft = s.clientWidth * .65 - w.clientWidth / 2; });

  /* thermal spot meter */
  $$('.therm').forEach(box => {
    const img = $('img', box), pt = $('.pt', box), lab = $('span', pt), cv = document.createElement('canvas'); let cx;
    const init = () => { try { cv.width = 640; cv.height = 360; cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0, 640, 360); cx.getImageData(0, 0, 1, 1); } catch (e) { cx = null; } at(.700, .53); };
    function at(u, v) {
      const r = box.getBoundingClientRect(), k = Math.max(r.width / 16, r.height / 9), iw = 16 * k, ih = 9 * k;
      const X = u * iw + (r.width - iw) / 2, Y = v * ih + (r.height - ih) / 2;
      pt.style.left = X + 'px'; pt.style.top = Y + 'px'; pt.classList.toggle('flip', X > r.width - 130);
      let T = 78.4;
      if (cx) { const d = cx.getImageData(Math.max(0, u * 640 - 2) | 0, Math.max(0, v * 360 - 2) | 0, 5, 5).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += .3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2]; T = Math.min(78.4, 12.5 + s / 25 * .305); }
      lab.textContent = T.toFixed(1) + ' °C';
    }
    const mv = e => { const r = box.getBoundingClientRect(), k = Math.max(r.width / 16, r.height / 9), iw = 16 * k, ih = 9 * k; at((e.clientX - r.left - (r.width - iw) / 2) / iw, (e.clientY - r.top - (r.height - ih) / 2) / ih); };
    box.addEventListener('pointermove', mv); box.addEventListener('pointerdown', mv); box.addEventListener('pointerleave', () => at(.700, .53));
    img.complete ? init() : img.addEventListener('load', init); addEventListener('resize', () => at(.700, .53));
  });

  /* spec explorer */
  const SP = $('.spec');
  if (SP) {
    const btns = $$('.tabs button', SP), panes = $$('.pane table', SP), dr = $('.dr', SP); let imp = false;
    const show = b => { pick(btns, b); panes.forEach(p => p.hidden = p.dataset.g !== b.dataset.g); const parts = b.dataset.parts.split(' '); dr.classList.add('hl'); $$('[data-part]', dr).forEach(p => p.classList.toggle('hit', parts.includes(p.dataset.part))); };
    btns.forEach(b => b.addEventListener('click', () => show(b))); show(btns[0]);
    $$('[data-unit]').forEach(b => b.addEventListener('click', () => { imp = b.dataset.unit === 'imp'; pick($$('[data-unit]'), b, 'aria-pressed'); $$('[data-imp]', SP).forEach(c => { c.dataset.met = c.dataset.met || c.textContent; c.textContent = imp ? c.dataset.imp : c.dataset.met; }); }));
  }

  /* comparison: on small screens the table keeps TX-4 plus the chosen category */
  const CM = $('.cmp');
  if (CM) {
    const btns = $$('[data-col]');
    const show = b => { pick(btns, b, 'aria-pressed'); const c = b.dataset.col; $$('th[data-c],td[data-c]', CM).forEach(x => { const off = c !== 'all' && x.dataset.c !== c; x.style.display = off ? 'none' : ''; x.classList.toggle('hidem', c === 'all' && x.dataset.c !== 'tracked'); }); $$('[data-verdict]').forEach(v => v.hidden = v.dataset.verdict !== c); };
    btns.forEach(b => b.addEventListener('click', () => show(b))); show(btns[0]);
  }

  /* marking decoder */
  const MK = $('.mark');
  if (MK) { const b = $$('button', MK), p = $$('.dec'); const show = i => { pick(b, b[i]); p.forEach((x, k) => x.hidden = k !== i); }; b.forEach((x, i) => x.addEventListener('click', () => show(i))); show(4); }

  /* certificate scope check, shared by Safety and Contact */
  const GAS = [['Methane, natural gas', '甲烷、天然气', 'IIA', 'T1'], ['Propane', '丙烷', 'IIA', 'T2'], ['Butane', '丁烷', 'IIA', 'T2'], ['Ammonia', '氨', 'IIA', 'T1'], ['Methanol', '甲醇', 'IIA', 'T2'], ['Acetone', '丙酮', 'IIA', 'T1'], ['Benzene', '苯', 'IIA', 'T1'], ['Toluene', '甲苯', 'IIA', 'T1'], ['Styrene', '苯乙烯', 'IIA', 'T1'], ['Hexane', '己烷', 'IIA', 'T3'], ['Acetaldehyde', '乙醛', 'IIA', 'T4'], ['Carbon monoxide', '一氧化碳', 'IIB', 'T1'], ['Ethylene', '乙烯', 'IIB', 'T2'], ['Ethylene oxide', '环氧乙烷', 'IIB', 'T2'], ['Acrylonitrile', '丙烯腈', 'IIB', 'T1'], ['Hydrogen sulphide', '硫化氢', 'IIB', 'T3'], ['Diethyl ether', '乙醚', 'IIB', 'T4'], ['Hydrogen', '氢气', 'IIC', 'T1'], ['Acetylene', '乙炔', 'IIC', 'T2'], ['Carbon disulphide', '二硫化碳', 'IIC', 'T6'], ['Combustible dust', '可燃性粉尘', 'III', '']];
  function verdict({ gas, zone, region }) {
    const g = GAS[gas];
    if (g[2] === 'III') return ['no', t('Not covered: TX-4 is not certified for dust', '不在范围内：TX-4 没有粉尘防爆认证'), t('Coal bunkers, conveyors, silos and other Zone 20, 21 or 22 areas are outside the certificate.', '煤仓、输煤栈桥、料仓等 20、21、22 区都不在证书范围内。')];
    if (g[2] === 'IIC') return ['no', t(`Not covered: ${g[0].toLowerCase()} is group IIC`, `不在范围内：${g[1]}属于 IIC 类`), t('TX-4 is certified for groups IIA and IIB. Its flameproof joints are not tested for IIC. Please use fixed detection or equipment certified for IIC.', 'TX-4 的证书只覆盖 IIA 和 IIB，隔爆接合面没有按 IIC 试验。请使用固定式探测，或取得 IIC 认证的设备。')];
    if (zone === '0') return ['no', t('Not covered: Zone 0 needs EPL Ga', '不在范围内：0 区要求 Ga 级设备'), t('TX-4 is Gb equipment. It stays outside vessels, sumps and any space where gas is present for long periods.', 'TX-4 是 Gb 级设备，不进入储罐内部、集液坑等长时间存在可燃气体的空间。')];
    if (zone === 'none') return ['ok', t('No Ex certificate is needed here', '此处不要求防爆认证'), t('TX-4 can work here, but a standard inspection robot will usually cost less. We will tell you if that is the better answer.', 'TX-4 可以用，但普通巡检机器人通常更便宜。如果它更合适，我们会直说。')];
    const cover = t(`${g[0]} is ${g[2]} ${g[3]}, inside IIB T4.`, `${g[1]}为 ${g[2]} ${g[3]}，在 IIB T4 范围内。`);
    if (region === 'eu') return ['wait', t('Technically in range, but not yet approved for the EU', '技术参数覆盖，但还不能在欧盟使用'), cover + t(' The ATEX EU-type examination is under way; we plan for Q4 2027. Until the certificate is issued we do not offer TX-4 for classified areas in the EU.', ' ATEX 欧盟型式检验正在进行，计划 2027 年第四季度完成。取得证书之前，我们不向欧盟的危险区域供货。')];
    if (region === 'na') return ['no', t('No certification planned for this market yet', '该市场暂无认证计划'), cover + t(' We have not filed for North American approval, so we cannot supply a classified area there.', ' 我们没有提交北美认证申请，因此不能向当地危险区域供货。')];
    if (region === 'other') return ['wait', t('Technically in range, local acceptance is open', '技术参数覆盖，当地是否认可待确认'), cover + t(' Many markets ask for an IECEx certificate; ours is planned for Q1 2028. Tell us the country and we will check what the authority accepts.', ' 许多市场要求 IECEx 证书，我们计划 2028 年第一季度取得。请告诉我们具体国家，我们先核实当地主管机构认可什么。')];
    return ['ok', t(`Covered in China, Zone ${zone}`, `中国境内 ${zone} 区可用`), cover + t(' Charging still has to be placed in a non-hazardous area.', ' 充电桩仍须设在非危险区。')];
  }
  $$('select[data-gas]').forEach(s => { s.innerHTML = GAS.map((g, i) => `<option value="${i}">${t(g[0], g[1])}</option>`).join(''); });
  $$('[data-check]').forEach(f => {
    const out = $('.verdict', f), run = () => { const v = verdict({ gas: +$('[name=gas]', f).value, zone: $('[name=zone]', f).value, region: $('[name=region]', f).value }); out.className = 'verdict ' + v[0]; out.innerHTML = `<h3>${v[1]}</h3><p>${v[2]}</p>`; f.dataset.result = v[1]; };
    $$('select', f).forEach(s => s.addEventListener('change', run)); run();
  });

  /* contact */
  const CF = $('#book');
  if (CF) {
    let day = 0, slot = null; const days = zh ? ['4 月 5 日 周一', '4 月 6 日 周二', '4 月 7 日 周三', '4 月 8 日 周四'] : ['Mon 5 April', 'Tue 6 April', 'Wed 7 April', 'Thu 8 April'];
    const times = ['09:30', '10:30', '11:30', '13:00', '14:00', '15:00', '16:00', '17:00'], full = [['10:30', '14:00'], ['09:30', '11:30', '15:00'], ['13:00'], ['16:00', '17:00']];
    const D = $('#days'), T = $('#slots'), kind = $$('[name=kind]', CF);
    const draw = () => {
      D.innerHTML = days.map((d, i) => `<button type="button" data-d="${i}" aria-pressed="${i === day}">${d}</button>`).join('');
      T.innerHTML = times.map(h => { const x = full[day].includes(h); return `<button type="button" data-h="${h}" ${x ? 'disabled title="' + t('Taken', '已约满') + '"' : ''} aria-pressed="${slot === h}">${h}</button>`; }).join('');
    };
    draw();
    D.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { day = +b.dataset.d; slot = null; draw(); } });
    T.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) { slot = b.dataset.h; draw(); $('#slotErr').hidden = true; } });
    const mode = () => { $('#fair').hidden = kind.find(k => k.checked).value !== 'fair'; };
    if (location.hash === '#video') kind[1].checked = true; if (location.hash === '#site') kind[2].checked = true;
    kind.forEach(k => k.addEventListener('change', mode)); mode();
    CF.addEventListener('submit', e => {
      e.preventDefault(); let bad = null; const k = kind.find(x => x.checked);
      $$('[data-req]', CF).forEach(i => { const ok = i.type === 'email' ? /^\S+@\S+\.\S+$/.test(i.value) : i.value.trim(); i.parentNode.querySelector('.err').hidden = !!ok; i.setAttribute('aria-invalid', !ok); if (!ok && !bad) bad = i; });
      if (k.value === 'fair' && !slot) { $('#slotErr').hidden = false; bad = bad || $('#slots button:not([disabled])'); }
      if (bad) return bad.focus();
      const chk = $('[data-check]'), r = chk ? chk.dataset.result : '';
      const box = $('#done'); CF.hidden = true; box.hidden = false;
      $('#doneBody').innerHTML = `<dl class="defs"><div><dt>${t('Request', '预约类型')}</dt><dd>${esc(k.dataset.l)}${k.value === 'fair' ? `, ${days[day]} ${slot}, ${t('Hall 17, Stand C28', '17 号馆 C28 展位')}` : ''}</dd></div><div><dt>${t('Contact', '联系人')}</dt><dd>${esc($('[name=name]', CF).value)}, ${esc($('[name=company]', CF).value)}<br>${esc($('[name=email]', CF).value)}</dd></div><div><dt>${t('Scope check', '范围预检')}</dt><dd>${r}</dd></div></dl>`;
      box.querySelector('h2').focus(); box.scrollIntoView({ block: 'center' });
    });
    $('#again').addEventListener('click', () => { $('#done').hidden = true; CF.hidden = false; slot = null; draw(); $('[name=name]', CF).focus(); });
  }
})();
