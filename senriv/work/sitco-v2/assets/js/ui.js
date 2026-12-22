import { PORTS, MODELS, DAY, fmt, D, SHUT, coverage, price, range, plan, packing, usd, adders, tier, moq } from './data.js';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const portOptions = v => Object.entries(PORTS).map(([k, p]) => `<option value="${k}"${k === v ? ' selected' : ''}>${p[0]}, ${p[1]}</option>`).join('');
export const status = c => { const v = coverage(c); return `<span class="st ${v.s}">${v.label}</span>`; };
export function gantt(p, sea = true) {
  const a = +p.start, b = sea ? +p.eta : +p.etd, w = b - a, pc = t => (100 * (t - a) / w).toFixed(2), s0 = Math.max(a, +D(SHUT[0])), s1 = Math.min(b, +D(SHUT[1]) + DAY), shut = p.hit && s1 > s0 ? `<u title="Spring Festival shutdown" style="left:${pc(s0)}%;width:${(100 * (s1 - s0) / w).toFixed(2)}%"></u>` : '';
  const row = (n, who, x, y, cls, txt) => { const l = +pc(x), r = +pc(y), right = r > 66; return `<li><span><b>${n}</b></span><div class="bar">${shut}<i class="${cls}" style="left:${l}%;width:${(r - l).toFixed(2)}%"></i><em style="${right ? `right:${(100 - l).toFixed(2)}%` : `left:${r}%`}">${txt}</em></div></li>`; };
  return `<ol class="gan">${p.P.map(x => row(x.n, x.who, +x.a, +x.b + DAY, x.who === 'You' ? 'you' : '', `${fmt(x.a)} – ${fmt(x.b)}`)).join('')}${sea ? row('At sea', '', +p.etd, +p.eta, 'sea', `about ${p.transit} days`) : ''}</ol>`;
}
export function shutNote(p) { return p.hit ? `<p class="note">This plan crosses our Spring Festival shutdown, 30 January to 20 February 2027.${p.ramp ? ' We also add five days because the lines restart slowly.' : ''} ${p.start < D('2027-01-08') ? '' : 'To load before it, you would have to confirm by 8 January without a sample stage.'}</p>` : p.ramp ? '<p class="note">Includes five extra days: the lines restart slowly after Spring Festival.</p>' : ''; }
export async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } }
