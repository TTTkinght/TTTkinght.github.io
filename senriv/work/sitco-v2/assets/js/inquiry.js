import { MODELS, decode, defaults, encode, code, lines, price, range, plan, fmt, coverage } from './data.js';
import { $, status, copy, esc } from './ui.js';
import { mount, doneHTML } from './form.js';
const u = new URLSearchParams(location.search), has = u.has('m'), c = has ? decode(location.search) : defaults('E7'), T = { visit: 'I would like to visit the factory. Preferred dates: ', report: 'Please send the full test report for model: ' };
const note = T[u.get('topic')] || (u.get('model') ? `Model: ${u.get('model').slice(0, 40)}` : ''); let picked = has;
function side() {
  const p = plan(c), v = coverage(c);
  $('#side').innerHTML = `<label class="fld"><span>Chair</span><select id="mm">${Object.entries(MODELS).map(([k, m]) => `<option value="${k}"${k === c.model ? ' selected' : ''}>${m.name}, ${m.series.toLowerCase()}</option>`).join('')}</select></label><img src="assets/img/stu_${c.model}.webp" alt="${MODELS[c.model].name}" style="width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 70%"><dl class="kv sm">${lines(c).map(l => `<dt>${l[0]}</dt><dd>${esc(l[2])}</dd>`).join('')}<dt>Code</dt><dd>${code(c)}</dd><dt>FOB, sample</dt><dd>${range(price(c))} each at ${c.qty}</dd><dt>Loads</dt><dd>${fmt(p.etd, 1)}</dd><dt>Test report</dt><dd>${status(c)}</dd></dl><p style="margin-top:20px"><a class="lk" href="configurator.html?${encode(c)}">Change it in 3D</a></p>`;
  $('#mm').onchange = e => { const { qty, port } = c; Object.keys(c).forEach(k => delete c[k]); Object.assign(c, defaults(e.target.value), { qty, port }); side(); };
}
side(); mount($('#inq'), () => c, { orderFields: true, note, onChange: o => { Object.assign(c, o); side(); }, onDone: r => { $('#inqwrap').innerHTML = doneHTML(r); $('[data-copy]').onclick = async e => { await copy(new URL('configurator.html?' + r.q, location.href).href); e.target.textContent = 'Link copied'; }; scrollTo({ top: 0, behavior: 'smooth' }); } });
