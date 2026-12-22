import { $, $$, portOptions, gantt, shutNote } from './ui.js';
import { defaults, plan, fmt, iso, D, DAY, today } from './data.js';
const top = $('.top'), dd = $('.dd'), bur = $('.bur');
if (dd) {
  const b = $('button', dd), set = o => { dd.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }; b.onclick = () => set(!dd.classList.contains('open'));
  if (matchMedia('(hover:hover) and (min-width:1081px)').matches) { let t; dd.onpointerenter = () => { clearTimeout(t); t = setTimeout(() => set(true), 90); }; dd.onpointerleave = () => { clearTimeout(t); t = setTimeout(() => set(false), 160); }; }
  addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); menu(false); } }); document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
}
function menu(o) { top.classList.toggle('mopen', o); bur.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; }
if (bur) bur.onclick = () => menu(!top.classList.contains('mopen'));
const pd = $('#pd');
if (pd) {
  $('#pp').innerHTML = portOptions('RTM'); pd.value = iso(new Date(+D(today()) + 14 * DAY));
  const go = () => { const c = { ...defaults('E7'), qty: +$('#pq').value || 300, port: $('#pp').value, date: pd.value || today() }, p = plan(c); $('#planout').innerHTML = `<div class="out"><p><b>${fmt(p.etd, 1)}</b>loaded in Anji</p><p><b>${fmt(p.eta)}</b>about, at ${$('#pp').selectedOptions[0].text}</p><p><b>${p.bulk} days</b>from deposit, factory open</p></div>${gantt(p)}${shutNote(p)}<p class="mute" style="margin-top:20px">Arc E7 in stock colours, sample first. Sample figures; sailing times are typical, not guaranteed. <a href="configurator.html?m=E7&q=${c.qty}&to=${c.port}&d=${c.date}">Use these dates in the configurator</a></p>`; };
  ['#pd', '#pq', '#pp'].forEach(s => $(s).addEventListener('input', go)); go();
}
const cap = $('#cap');
if (cap) cap.innerHTML = '<div class="cap">' + [['January', 92], ['February', 100, 'Closed until the 21st'], ['March', 88], ['April', 74], ['May', 61], ['June', 55]].map(([m, v, t]) => `<div><i style="height:${v}%" class="${t ? 'x' : v > 85 ? 'h' : ''}"></i><b>${t ? '' : v + '%'}</b><span>${m}${t ? `<small>${t}</small>` : ''}</span></div>`).join('') + '</div>';
