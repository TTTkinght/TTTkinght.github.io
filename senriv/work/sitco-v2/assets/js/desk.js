import { $, $$, esc, copy } from './ui.js';
import { MODELS, COLOURS, OPT, PORTS, decode, defaults, encode, look, code, price, adders, tier, moq, packing, plan, coverage, usd, fmt, iso, D, DAY, today, store } from './data.js';
import { STDS } from './form.js';
const CN = { '01': '石墨', '02': '雾灰', '03': '砂色', '04': '苔绿', '05': '墨蓝', '06': '冰灰', '07': '陶红', '08': '赭黄', '4d': '4D 扶手', '2d': '2D 扶手', loop: '固定环形扶手', none: '无', nylon: '黑尼龙脚', nylonw: '白尼龙脚', alub: '黑铝脚', alu: '抛光铝脚', std: '标准', low: '短行程', tall: '长行程', pu: 'PU 轮', blade: '75 透明轮', glide: '固定脚垫', wood: '胡桃木四脚', sled: '钢制雪橇脚', swivel: '四星转脚', print: '移印', embroidery: '刺绣', badge: '金属铭牌', K: '黑框', G: '灰框', W: '白框' };
const SER = { E7: '人体工学椅', T3: '职员椅', C5: '会议椅', G2: '电竞椅', L1: '休闲椅' }, PHASE = { Sample: '打样', 'Your approval': '客户确认样', Materials: '备料', Production: '生产', Inspection: '验货', 'Container loading': '装柜' };
const STD = { x51: 'BIFMA X5.1 报告', en: 'EN 1335 报告', both: 'X5.1 + EN 1335 报告', x54: 'BIFMA X5.4 报告', none: '不需要报告', unsure: '客户不确定，要我们建议' };
const T0 = '2026-12-22', S = (id, t, tz, company, cc, name, q, need, std, notes, email) => ({ id, t, tz, company, cc, name, q, need, std, notes, email, code: code(decode(q)) });
const SEED = [
  S('SQ-261222-040', '07:52', '洛杉矶 15:52', 'Harbor & Pine Workspace', '美国', 'Dana Whitlock', 'm=T3&b=01&s=01&f=K&a=loop&p=nylon&g=std&c=std&q=1160&to=LAX&sm=0', '2027-04-30', 'x51', 'Two full containers. Can you hold the price for a repeat order in summer?', 'dana@harborpine.example'),
  S('SQ-261222-039', '06:18', '纽约 17:18', 'Lowell Street Partners', '美国', 'Peter Amsel', 'm=C5&s=03&w=WN&a=loop&p=alu&g=std&c=pu&q=160&to=NYC&sm=1', '2027-06-01', 'x51', 'Same chair as last year. We need the FSC claim on the invoice again.', 'p.amsel@lowellstreet.example'),
  S('SQ-261222-038', '04:41', '休斯敦 14:41', 'Pylon Gear', '美国', 'Marcus Hale', 'm=G2&s=05&h=1&a=2d&p=nylon&g=std&c=pu&l=embroidery&lt=PYLON&q=800&to=HOU&sm=1', '2027-06-15', 'x51', 'Looking at a cheaper base this time. Is the test report still good?', 'marcus@pylon.example'),
  S('SQ-261222-037', '01:26', '鹿特丹 18:26', 'Dijk & Maas', '荷兰', 'Femke Dijk', 'm=E7&b=02&s=01&f=K&h=1&a=4d&p=alu&g=std&c=pu&q=220&to=RTM&sm=0', '2027-05-10', 'en', 'Follow-up to our 340. Must match the fog mesh we have.', 'femke@dijkmaas.example'),
  S('SQ-261222-036', '00:37', '迪拜 20:37', 'Al Noor Office Supply', '阿联酋', 'Rashid Karim', 'm=E7&b=01&s=01&f=K&h=1&a=2d&p=alu&g=std&c=std&q=420&to=JEA&sm=1', '2027-04-15', 'unsure', 'Government tender, please advise which certificate is needed.', 'rashid@alnoor.example'),
  S('SQ-261221-035', '22:54', '汉堡 15:54', 'Kontor Nord', '德国', 'Jan Petersen', 'm=T3&b=02&s=05&f=G&a=loop&p=nylon&g=std&c=pu&l=print&lt=KONTOR&q=580&to=HAM&sm=1', '2027-05-20', 'en', '', 'petersen@kontornord.example'),
  S('SQ-261221-034', '21:10', '奥胡斯 14:10', 'Hotel Sanden', '丹麦', 'Line Bech', 'm=L1&s=07&k=wood&q=120&to=HAM&sm=0', '2027-06-20', 'x54', 'Second hotel. You still have our terracotta fabric in stock.', 'line@sanden.example'),
];
const own = (store.get('inq') || []).map(r => ({ ...r, t: new Date(r.at).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Shanghai' }), tz: '刚从网站提交', cc: '', isNew: 1 }));
const L = [...own, ...SEED], st = store.get('desk') || {}; let cur = L.find(r => r.id === location.hash.slice(1))?.id || L[0].id, margin = 22;
const FOBX = { deposit: 0 };
function judge(r) {
  const c = decode(r.q), v = coverage(c), q = moq(c), ask = []; if (c.qty < q.q && !/in stock/.test(r.notes || '')) ask.push(`数量 ${c.qty} 低于起订量 ${q.q}`); if (r.std === 'unsure') ask.push('客户不清楚要哪份报告'); if (/en|both/.test(r.std) && !/EN 1335/.test(MODELS[c.model].std.join())) ask.push('这款没有 EN 1335 报告'); if (r.std === 'x51' && c.model === 'L1') ask.push('休闲椅适用 X5.4，不是 X5.1');
  if (v.s !== 'ok') ask.push(v.s === 'retest' ? '改动需要部分复测' : '改动需要实验室书面确认'); const p = plan(c), late = r.need && +p.eta > +D(r.need); if (late) ask.push(`赶不上客户要的 ${fmtc(D(r.need))}`); return { c, v, ask, p, late, ok: !ask.length };
}
const fmtc = d => `${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;
const cost = c => { const k = price(c).unit; const base = k * .78; return [['材料', base * .64], ['人工', base * .17], ['制造与检验', base * .11], ['包装、内陆运费、港杂', base * .08]]; };
const quote = c => Math.round(price(c).unit * .78 / (1 - margin / 100) * 20) / 20;
const ready = () => L.filter(r => !st[r.id] && judge(r).ok);
function mail(r) {
  const { c, v, p } = judge(r), m = MODELS[c.model], u = quote(c), pk = packing(c), who = (r.name || '').split(' ')[0]; let x = `Subject: Quotation ${r.id.replace('SQ', 'QT')} – ${c.qty} × ${m.name}, FOB Ningbo\n\nDear ${who},\n\nThank you for your enquiry. Here is our price for the chair you configured.\n\n${m.name}, code ${code(c)}\n${c.qty.toLocaleString('en-US')} pcs at US$${u.toFixed(2)} = US$${(u * c.qty).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}, FOB Ningbo\nLoad: ${pk.boxes}, ${pk.cbm.toFixed(1)} m³\nLoaded: ${fmt(p.etd, 1)} if you confirm by ${fmt(p.start, 1)}${p.hit ? ' (our factory is closed 30 Jan – 20 Feb for Spring Festival)' : ''}\nPayment: 30% deposit, 70% after inspection. Valid 30 days.\n`;
  x += v.s === 'ok' ? `\nTest report: ${m.std[0]}${/en|both/.test(r.std) && m.std[1] ? ' and EN 1335' : ''}. Your configuration is covered. Report attached.\n` : `\nTest report: ${v.out.map(o => o.why).join(' ')} This takes ${v.time}. We would confirm it in writing before you pay a deposit.\n`;
  if (c.qty < moq(c).q && !/in stock/.test(r.notes || '')) x += `\nThe minimum for this version is ${moq(c).q} pcs because of the ${moq(c).why.join(' and ') || 'model'}. In a stock colour we can supply ${c.qty >= 100 ? c.qty : 100}.\n`; if (/in stock/.test(r.notes || '')) x += '\nYes, your terracotta fabric is still here, so the 300 pcs minimum for a dyed colour does not apply.\n'; if (/FSC/.test(r.notes || '')) x += '\nWe will buy FSC-certified veneer and core for this order and print the claim on the invoice and delivery note.\n'; if (r.std === 'unsure') x += '\nWhich report does the tender name? For the Gulf it is usually ANSI/BIFMA X5.1, sometimes EN 1335. We have both for this model.\n';
  if (judge(r).late) x += `\nYou asked for ${fmt(D(r.need), 1)}. By sea we would arrive about ${fmt(p.eta, 1)}. Skipping the sample stage or splitting the order would bring it closer; tell me which you prefer.\n`; return x + '\nBest regards,\nChen Yizhou\nSITCO export office';
}
let V = null; const shots = {}; const PH = m => `assets/img/stu_${m}.webp`;
async function shot(r) { const k = r.q; if (shots[k]) return shots[k]; if (!V) return null; const c = decode(r.q); await V.set(look(c)); return shots[k] = await V.snapshot(560, 600, { view: 'front', zoom: .92 }); }
function desc(c) { const a = []; if (c.mesh) a.push(CN[c.mesh] + '网'); a.push(CN[c.seat] + (MODELS[c.model].surf === 'pu' ? '皮' : '布')); if (c.arm) a.push(c.arm === 'none' ? '无扶手' : CN[c.arm]); if (c.base) a.push(CN[c.base]); if (c.legs) a.push(CN[c.legs]); if (c.gas && c.gas !== 'std') a.push(CN[c.gas] + '气杆'); if (c.caster) a.push(c.caster === 'std' ? '尼龙轮' : CN[c.caster]); if (c.logo !== 'none') a.push(`${CN[c.logo]} logo${c.logoText ? `「${c.logoText}」` : ''}`); return a.join('，'); }
function draw() {
  const R = ready(), sent = L.filter(r => st[r.id]).length, askN = L.length - R.length - sent;
  $('#sum').innerHTML = `<h1>昨晚到今早，${L.length} 条询盘</h1><p>${sent ? `已报价 ${sent} 条。` : ''}${R.length ? `${R.length} 条信息齐、报告适用，可以直接报。` : '可直接报价的都处理完了。'}${askN ? `${askN} 条要先看一眼。` : ''}</p>`; const b = $('#all'); b.disabled = !R.length; b.textContent = R.length ? `一键报价 ${R.length} 条` : '没有待报的了';
  $('#list').innerHTML = L.map(r => { const j = judge(r), s = st[r.id] ? 'sent' : j.ok ? 'ok' : 'ask'; return `<li><button type="button" data-id="${r.id}" aria-current="${r.id === cur}"><span class="tm">${r.t}<small>${r.tz}</small></span><span class="who"><b>${esc(r.company)}</b><small>${SER[j.c.model]} ${j.c.model}，${j.c.qty.toLocaleString('en-US')} 把，${PORTS[j.c.port][0]}</small></span><span class="s ${s}">${{ sent: '已报价', ok: '可直接报', ask: esc(j.ask[0]) }[s]}</span></button></li>`; }).join('');
  const r = L.find(x => x.id === cur), { c, v, ask, p, late } = judge(r), m = MODELS[c.model], C = cost(c), u = quote(c), tot = C.reduce((a, b) => a + b[1], 0), done = st[r.id], pk = packing(c);
  $('#det').innerHTML = `<div class="dh"><div><h2>${esc(r.company)}</h2><p>${esc(r.name)}${r.cc ? '，' + r.cc : ''}，${esc(r.email)}</p></div><p class="rid">${r.id}<br>${STD[r.std] || ''}</p></div>
  <div class="dg"><figure><img id="shot" src="${shots[r.q] || PH(c.model)}" alt="${m.name}"><figcaption><a href="configurator.html?${r.q}" target="_blank">3D 查看</a><a href="spec.html?${r.q}&ref=${r.id}" target="_blank">规格单</a></figcaption></figure>
  <div class="inf"><h3>${m.name}，${c.qty.toLocaleString('en-US')} 把，到 ${PORTS[c.port][0]}</h3><p>${esc(desc(c))}</p><p class="cde">${r.code}</p>${r.notes ? `<blockquote>${esc(r.notes)}</blockquote>` : ''}
  <dl><dt>测试报告</dt><dd><span class="st ${v.s}">${{ ok: '这个配置在报告范围内', letter: '需要实验室书面确认，约 5 个工作日', retest: '需要部分复测，约 3–4 周' }[v.s]}</span>${v.out.map(o => `<small>${{ arm: '扶手', base: '五星脚', gas: '气杆', caster: '脚轮', legs: '椅脚' }[o.k]}和送测时不同：${CN[c[o.k]]}</small>`).join('')}</dd>
  <dt>装柜</dt><dd>${fmtc(p.etd)}装柜，约 ${fmtc(p.eta)}到港${late ? `<small class="bad">客户要 ${fmtc(D(r.need))}，晚了</small>` : r.need ? `<small>客户要 ${fmtc(D(r.need))}，来得及</small>` : ''}${p.hit ? '<small>含春节停工 1 月 30 日至 2 月 20 日</small>' : ''}</dd><dt>柜型</dt><dd>${pk.boxes}，装满 ${Math.round(pk.fill * 100)}%</dd></dl></div>
  <div class="pr"><h3>报价</h3><dl>${C.map(x => `<dt>${x[0]}</dt><dd>${usd(x[1])}</dd>`).join('')}<dt>成本合计</dt><dd>${usd(tot)}</dd></dl><label>毛利率 <b id="mg">${margin}%</b><input type="range" id="mr" min="12" max="35" value="${margin}"></label><p class="fob"><b id="fu">${usd(u)}</b> FOB 宁波，每把</p><p id="ft">合计 ${usd(u * c.qty, 0)}</p></div></div>
  <div class="ml"><div class="mh"><h3>${done ? `已在 ${done} 报价` : ask.length ? '回信草稿，先看这几点：' + ask.join('；') : '回信草稿'}</h3><button type="button" class="lkb" id="cpm">复制</button><button type="button" class="btn" id="send"${done ? ' disabled' : ''}>${done ? '已报价' : ask.length ? '看过了，发出' : '报价并发出'}</button></div><textarea id="tx" aria-label="回信内容" spellcheck="false">${esc(mail(r))}</textarea></div>`;
  shot(r).then(s => { if (s && cur === r.id) { const i = $('#shot'); if (i) i.src = s; } });
}
const now = () => new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Shanghai' });
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200); };
const mark = ids => { ids.forEach(i => { st[i] = now(); }); store.set('desk', st); };
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; if (b.dataset.id) { cur = b.dataset.id; draw(); if (innerWidth < 1000) $('#det').scrollIntoView({ behavior: 'smooth' }); }
  else if (b.id === 'all') { const R = ready(); mark(R.map(r => r.id)); const nx = L.find(r => !st[r.id]); if (nx) cur = nx.id; draw(); toast(`${R.length} 份报价已生成，附规格单和测试报告。演示环境不会真的发信。`); }
  else if (b.id === 'send') { mark([cur]); const nx = L.find(r => !st[r.id]); if (nx) cur = nx.id; draw(); toast('报价已生成。演示环境不会真的发信。'); }
  else if (b.id === 'cpm') { await copy($('#tx').value); b.textContent = '已复制'; } else if (b.id === 'rst') { for (const k in st) delete st[k]; store.set('desk', st); cur = L[0].id; draw(); }
});
document.addEventListener('input', e => { if (e.target.id !== 'mr') return; margin = +e.target.value; const r = L.find(x => x.id === cur), c = decode(r.q), u = quote(c); $('#mg').textContent = margin + '%'; $('#fu').textContent = usd(u); $('#ft').textContent = `合计 ${usd(u * c.qty, 0)}`; $('#tx').value = mail(r); });
draw();
import('./viewer.js').then(async M => { if (!M.webglOK()) return; V = M.createViewer(document.createElement('canvas'), { still: true, interactive: false }); const r = L.find(x => x.id === cur), s = await shot(r); if (s && $('#shot')) $('#shot').src = s; document.body.dataset.ready = 1; }).catch(() => {});
