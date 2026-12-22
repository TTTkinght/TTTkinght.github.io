import { $, esc, status, copy } from './ui.js';
import { MODELS, OPT, PORTS, decode, encode, look, code, lines, price, range, packing, plan, coverage, fmt, today, D, store, moq } from './data.js';
const u = new URLSearchParams(location.search), c = decode(location.search), m = MODELS[c.model], p = plan(c), pk = packing(c), cov = coverage(c), id = u.get('ref'), r = (store.get('inq') || []).find(x => x.id === id), g = OPT.gas[c.gas]?.off || 0, logo = document.querySelector('#lg').innerHTML;
document.title = `${id && /^SQ-[\d-]+$/.test(id) ? id + ' ' : ''}${code(c)} specification sheet | SITCO`;
const dl = a => `<dl>${a.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
$('#spec').innerHTML = `<div class="tool"><a href="configurator.html?${encode(c)}">Back to the configurator</a><span></span><button type="button" id="cp">Copy link</button><button type="button" class="btn" id="pr">Print or save as PDF</button></div>
<article class="a4"><header><div class="lgx">${logo}</div><div><b>Specification sheet</b><br>${id && r ? `${esc(id)}, ` : ''}${fmt(D(today()), 1)}</div></header>
<h1>${m.name}</h1><p class="cdx">${code(c)}</p>
<div class="figs"><figure><img id="i1" src="assets/img/stu_${c.model}.webp" alt="${m.name} as configured, front"></figure><div><figure><img id="i2" alt="Rear view" hidden></figure><figure><img id="i3" alt="Parts" hidden></figure></div></div>
<div class="cols"><section><h2>Configuration</h2><table>${lines(c).map(l => `<tr><th>${l[0]}</th><td>${esc(l[2])}</td><td>${l[1]}</td></tr>`).join('')}</table></section>
<section><h2>Dimensions and load</h2>${dl([['Overall', m.size], ['Seat height', m.lounge ? '450 mm' : `${m.seatH[0] + g}–${m.seatH[1] + g} mm`], ['Rated load', m.load + ' kg'], ['Net weight', m.kg + ' kg'], ['Carton', m.carton.join(' × ') + ' cm']])}<h2>Order</h2>${dl([['Quantity', `${c.qty.toLocaleString('en-US')} pcs (minimum ${moq(c).q})`], ['Destination', PORTS[c.port].slice(0, 2).join(', ')], ['Load', `${pk.boxes}, ${pk.cbm.toFixed(1)} m³`], ['Reference price', `${range(price(c))} each<br>FOB Ningbo or Shanghai`]])}</section></div>
<div class="cols"><section><h2>Dates if confirmed ${fmt(p.start, 1)}</h2><table>${p.P.map(x => `<tr><th>${x.n}</th><td>${fmt(x.a)} – ${fmt(x.b)}</td><td>${x.days} days</td></tr>`).join('')}<tr><th>Loaded</th><td><b>${fmt(p.etd, 1)}</b></td><td></td></tr></table>${p.hit ? '<p class="s">Factory closed 30 Jan – 20 Feb 2027 for Spring Festival.</p>' : ''}</section>
<section><h2>Test report</h2><p>${status(c)}</p><p class="s">${m.std.join('<br>')}<br>${m.report}. Tested: ${m.tested}.</p>${cov.out.map(o => `<p class="s"><b>${o.item}.</b> ${o.why}</p>`).join('')}</section></div>
<footer><span>Sample data for a fictional company. Reference price, not an offer. The quotation governs.</span><span>export@sitco.example</span></footer></article>`;
$('#pr').onclick = () => print(); $('#cp').onclick = async e => { await copy(location.href); e.target.textContent = 'Link copied'; };
(async () => {
  try {
    const V = await import('./viewer.js'); if (!V.webglOK() || u.has('nogl')) throw 0; let img = null; const lg = store.get('logo'); if (lg && c.logo !== 'none') { img = new Image(); img.src = lg; await img.decode().catch(() => { img = null; }); }
    await document.fonts.ready; const cv = document.createElement('canvas'), v = V.createViewer(cv, { still: true, interactive: false }); await v.set(look(c, img));
    const put = async (id, w, h, o) => { const i = $(id); i.src = await v.snapshot(w, h, o); i.hidden = false; }; await put('#i1', 1200, 1180, { view: 'front', zoom: .93 }); await put('#i2', 620, 580, { view: c.logo !== 'none' ? 'logo' : 'back', zoom: .95 }); await put('#i3', 620, 580, c.model === 'L1' ? { view: 'side' } : { view: 'front', exploded: true, zoom: .95 }); v.dispose();
  } catch { $('.figs').classList.add('one'); }
  document.body.dataset.ready = 1;
})();
