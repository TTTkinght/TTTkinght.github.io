import { $ } from './ui.js';
import { COLOURS, defaults, look, encode } from './data.js';
import { createViewer, webglOK } from './viewer.js';
const c = { ...defaults('E7'), mesh: '04', seat: '04' }, cv = $('#cv'), ex = $('#ex'); let v;
const fall = () => { const i = new Image(); i.src = 'assets/img/stu_E7.webp'; i.alt = 'Arc E7 chair'; i.className = 'fb'; cv.replaceWith(i); ex.remove(); v = null; };
function paint() { $('#sw').innerHTML = Object.entries(COLOURS).map(([k, x]) => `<button type="button" data-k="${k}" style="--c:${x.hex}" aria-label="${x.n}" aria-pressed="${c.mesh === k}"></button>`).join(''); $('#swn').textContent = COLOURS[c.mesh].n + (COLOURS[c.mesh].mto ? ', to order' : ''); $('#cfg').href = 'configurator.html?' + encode(c); v?.set(look(c)); }
try { if (!webglOK()) throw 0; v = createViewer(cv, { wheel: false }); v.set(look(c)).then(() => { document.body.dataset.ready = 1; }).catch(fall); } catch { fall(); }
paint(); $('#sw').onclick = e => { const b = e.target.closest('button'); if (b) { c.mesh = c.seat = b.dataset.k; paint(); $(`#sw [data-k="${c.mesh}"]`).focus(); } };
ex.onclick = () => { const on = !v.exploded; v.explode(on); ex.textContent = on ? 'Put it back' : 'Take it apart'; ex.setAttribute('aria-pressed', on); };
