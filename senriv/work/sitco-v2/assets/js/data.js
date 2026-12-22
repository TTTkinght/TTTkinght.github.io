/* SITCO sample data. Every figure is illustrative and belongs to a fictional company. */
export const COLOURS = {
  '01': { n: 'Graphite', hex: '#2B2F33' }, '02': { n: 'Fog', hex: '#8E9698' }, '03': { n: 'Sand', hex: '#BCA689' }, '04': { n: 'Moss', hex: '#40584A' },
  '05': { n: 'Ink navy', hex: '#2A3C6E' }, '06': { n: 'Ice', hex: '#C3D0D4' }, '07': { n: 'Terracotta', hex: '#9C442D', mto: 1 }, '08': { n: 'Ochre', hex: '#B98630', mto: 1 },
};
export const MODELS = {
  E7: { name: 'Arc E7', series: 'Ergonomic', page: 'series-ergonomic.html', fob: 92, mat: 12, prod: 13, kg: 19.5, carton: [72, 34, 66], size: 'W 730 × D 730 × H 1240–1340 mm', seatH: [460, 560], load: 150, surf: 'mesh', head: 1,
    std: ['ANSI/BIFMA X5.1-2017 (R2022)', 'EN 1335-1:2020+A1:2022, EN 1335-2:2018'], report: 'Sample report SR-E7-014', tested: 'E7 with headrest, 4D arms, 100 mm class 4 gas lift, black nylon base and polished aluminium base, 60 mm casters',
    cover: { arm: { '4d': 'ok', '2d': 'letter', loop: 'letter', none: 'ok' }, base: { nylon: 'ok', alub: 'ok', alu: 'ok', nylonw: 'letter' }, gas: { std: 'ok', low: 'letter', tall: 'retest' }, caster: { std: 'ok', pu: 'ok', blade: 'letter', glide: 'retest' } } },
  T3: { name: 'Flex T3', series: 'Task', page: 'series-task.html', fob: 46, mat: 10, prod: 11, kg: 12.8, carton: [64, 30, 58], size: 'W 730 × D 730 × H 940–1050 mm', seatH: [450, 550], load: 136, surf: 'mesh',
    std: ['ANSI/BIFMA X5.1-2017 (R2022)', 'EN 1335-1:2020+A1:2022, EN 1335-2:2018'], report: 'Sample report SR-T3-009', tested: 'T3 with loop arms, 100 mm class 4 gas lift, black nylon base, 60 mm nylon casters',
    cover: { arm: { loop: 'ok', none: 'ok', '2d': 'letter', '4d': 'letter' }, base: { nylon: 'ok', nylonw: 'letter', alub: 'letter', alu: 'letter' }, gas: { std: 'ok', low: 'letter', tall: 'retest' }, caster: { std: 'ok', pu: 'ok', blade: 'letter', glide: 'retest' } } },
  C5: { name: 'Meridian C5', series: 'Conference', page: 'series-conference.html', fob: 88, mat: 13, prod: 12, kg: 14.2, carton: [64, 56, 52], size: 'W 730 × D 730 × H 820–900 mm', seatH: [440, 520], load: 136, surf: 'fabric', wood: 1,
    std: ['ANSI/BIFMA X5.1-2017 (R2022)'], report: 'Sample report SR-C5-006', tested: 'C5 walnut shell with loop arms, 80 mm class 4 gas lift, polished aluminium base, 60 mm PU casters',
    cover: { arm: { loop: 'ok', none: 'ok' }, base: { alu: 'ok', alub: 'ok', nylon: 'retest', nylonw: 'retest' }, gas: { std: 'ok', low: 'letter', tall: 'retest' }, caster: { pu: 'ok', std: 'ok', blade: 'letter', glide: 'letter' } } },
  G2: { name: 'Vanta G2', series: 'Gaming', page: 'series-gaming.html', fob: 96, mat: 14, prod: 14, kg: 22.4, carton: [82, 36, 64], size: 'W 730 × D 730 × H 1240–1340 mm', seatH: [470, 570], load: 150, surf: 'pu', head: 1,
    std: ['ANSI/BIFMA X5.1-2017 (R2022)'], report: 'Sample report SR-G2-011', tested: 'G2 with 4D arms, 100 mm class 4 gas lift, black aluminium base, 60 mm PU casters',
    cover: { arm: { '4d': 'ok', '2d': 'letter', none: 'ok' }, base: { alub: 'ok', alu: 'ok', nylon: 'retest', nylonw: 'retest' }, gas: { std: 'ok', low: 'letter', tall: 'retest' }, caster: { pu: 'ok', std: 'ok', blade: 'ok', glide: 'retest' } } },
  L1: { name: 'Haven L1', series: 'Lounge', page: 'series-lounge.html', fob: 118, mat: 14, prod: 14, kg: 17.5, carton: [74, 70, 72], size: 'W 740 × D 700 × H 800 mm', seatH: [450, 450], load: 136, surf: 'fabric', lounge: 1,
    std: ['ANSI/BIFMA X5.4-2020 (R2025)'], report: 'Sample report SR-L1-003', tested: 'L1 on four walnut legs',
    cover: { legs: { wood: 'ok', sled: 'retest', swivel: 'retest' } } },
};
export const OPT = {
  frame: { K: { n: 'Black', hex: '#232528' }, G: { n: 'Metal grey', hex: '#63686B' }, W: { n: 'Warm white', hex: '#DCDCD9', p: 2 } },
  wood: { WN: { n: 'Walnut veneer', hex: '#7A5438' }, WB: { n: 'Black-stained ash', hex: '#2C2A29', tint: '#4a4644', p: 3 } },
  arm: { '4d': { c: 'A4', n: '4D adjustable', d: 'Height, width, depth and angle', p: 12 }, '2d': { c: 'A2', n: '2D adjustable', d: 'Height and angle', p: 5 }, loop: { c: 'A1', n: 'Fixed loop', d: 'One-piece loop with soft pad', p: 0 }, none: { c: 'A0', n: 'No arms', d: 'Tucks fully under the desk', p: -6 } },
  base: { nylon: { c: 'B1', n: 'Black nylon', d: 'Glass-filled PA6, 690 mm', p: 0 }, nylonw: { c: 'B4', n: 'White nylon', d: 'Glass-filled PA6, 690 mm', p: 2 }, alub: { c: 'B2', n: 'Black aluminium', d: 'Die-cast, powder coated', p: 9 }, alu: { c: 'B3', n: 'Polished aluminium', d: 'Die-cast, hand polished', p: 14 } },
  gas: { std: { c: 'H1', n: 'Standard stroke', d: 'Class 4', p: 0 }, low: { c: 'H2', n: 'Low stroke', d: 'Seat 30 mm lower', p: 0, off: -30 }, tall: { c: 'H3', n: 'Tall stroke', d: 'Seat 40 mm higher', p: 1.5, off: 40 } },
  caster: { std: { c: 'C1', n: '60 mm nylon', d: 'For carpet', p: 0 }, pu: { c: 'C2', n: '60 mm soft PU', d: 'For hard floors', p: 3 }, blade: { c: 'C3', n: '75 mm clear wheel', d: 'Quiet, for wood floors', p: 7 }, glide: { c: 'C4', n: 'Glides', d: 'Does not roll', p: -2 } },
  legs: { wood: { c: 'K1', n: 'Four walnut legs', d: 'Solid walnut, tapered', p: 0 }, sled: { c: 'K2', n: 'Steel sled', d: '17 mm steel rod', p: 4 }, swivel: { c: 'K3', n: 'Four-star swivel', d: 'Die-cast aluminium', p: 16 } },
  logo: { none: { c: 'L0', n: 'No logo', p: 0 }, print: { c: 'L1', n: 'Pad print', d: 'One colour, from 100 pcs', p: 0.8 }, embroidery: { c: 'L2', n: 'Embroidery', d: 'Thread, from 100 pcs', p: 1.6 }, badge: { c: 'L3', n: 'Metal badge', d: 'Etched, from 200 pcs, +3 days', p: 2.5, moq: 200, days: 3 } },
};
export const ALLOWED = { E7: { arm: ['4d', '2d', 'loop', 'none'] }, T3: { arm: ['loop', '2d', '4d', 'none'] }, C5: { arm: ['loop', 'none'] }, G2: { arm: ['4d', '2d', 'none'] }, L1: {} };
export const PORTS = {
  RTM: ['Rotterdam', 'NL', 32], HAM: ['Hamburg', 'DE', 34], ANR: ['Antwerp', 'BE', 33], FXT: ['Felixstowe', 'GB', 31], GDN: ['Gdansk', 'PL', 38], BCN: ['Barcelona', 'ES', 27], LAX: ['Los Angeles', 'US', 16], NYC: ['New York', 'US', 32], SAV: ['Savannah', 'US', 30], HOU: ['Houston', 'US', 34], YVR: ['Vancouver', 'CA', 15], JEA: ['Jebel Ali', 'AE', 20], DMM: ['Dammam', 'SA', 24], JED: ['Jeddah', 'SA', 22], SYD: ['Sydney', 'AU', 18],
};
export const DEFAULTS = {
  E7: { model: 'E7', mesh: '02', seat: '01', frame: 'K', head: 1, arm: '4d', base: 'alu', gas: 'std', caster: 'pu' }, T3: { model: 'T3', mesh: '01', seat: '05', frame: 'K', arm: 'loop', base: 'nylon', gas: 'std', caster: 'std' },
  C5: { model: 'C5', seat: '03', wood: 'WN', arm: 'loop', base: 'alu', gas: 'std', caster: 'pu' }, G2: { model: 'G2', seat: '04', head: 1, arm: '4d', base: 'alub', gas: 'std', caster: 'pu' }, L1: { model: 'L1', seat: '06', legs: 'wood' },
};
const ORDER = { qty: 300, port: 'RTM', sample: 1, logo: 'none', logoText: '', ink: '#E8EAEA' };
export const defaults = (m = 'E7') => ({ ...ORDER, ...DEFAULTS[m] });

const KEYS = { model: 'm', mesh: 'b', seat: 's', frame: 'f', wood: 'w', head: 'h', arm: 'a', base: 'p', gas: 'g', caster: 'c', legs: 'k', logo: 'l', logoText: 'lt', ink: 'li', qty: 'q', port: 'to', sample: 'sm', date: 'd' };
export function encode(c) { const u = new URLSearchParams(); for (const k in KEYS) { const v = c[k]; if (v === undefined || v === '' || v === null) continue; if (k === 'ink' && (c.logo === 'none' || v === ORDER.ink)) continue; if (k === 'logoText' && c.logo === 'none') continue; u.set(KEYS[k], v); } return u.toString(); }
export function decode(s) {
  const u = new URLSearchParams(s), m = MODELS[u.get('m')] ? u.get('m') : 'E7', c = defaults(m), ok = { mesh: COLOURS, seat: COLOURS, frame: OPT.frame, wood: OPT.wood, arm: OPT.arm, base: OPT.base, gas: OPT.gas, caster: OPT.caster, legs: OPT.legs, logo: OPT.logo, port: PORTS };
  for (const k in KEYS) { const v = u.get(KEYS[k]); if (v === null || k === 'model') continue; if (ok[k]) { if (ok[k][v] && k in c && !(k === 'arm' && !ALLOWED[m].arm?.includes(v))) c[k] = v; } else if (k === 'head') { if (MODELS[m].head) c.head = +v ? 1 : 0; } else if (k === 'sample') c.sample = +v ? 1 : 0; else if (k === 'qty') c.qty = Math.min(20000, Math.max(1, parseInt(v) || 300)); else if (k === 'date') { if (/^\d{4}-\d\d-\d\d$/.test(v)) c.date = v; } else if (k === 'ink') { if (/^#[0-9a-f]{6}$/i.test(v)) c.ink = v; } else c.logoText = v.slice(0, 18); }
  return c;
}
/* what the 3D viewer needs */
export function look(c, image) {
  const m = MODELS[c.model]; return { model: c.model, meshHex: COLOURS[c.mesh]?.hex, seatHex: COLOURS[c.seat]?.hex, frame: c.frame || 'K', head: c.head, arm: c.arm || 'none', base: c.base || 'alu', caster: c.caster, legs: c.legs, gasOff: (OPT.gas[c.gas]?.off || 0) / 1000, pu: m.surf === 'pu' ? 1 : 0, threadHex: m.surf === 'pu' ? '#C5CAC6' : undefined, woodHex: OPT.wood[c.wood]?.tint, logo: c.logo && c.logo !== 'none' && (c.logoText || image) ? { text: c.logoText, image, method: c.logo, ink: c.ink } : null };
}
export function code(c) {
  const p = ['SC', c.model]; let a = ''; if (c.mesh) a += 'M' + c.mesh; a += (MODELS[c.model].surf === 'pu' ? 'P' : 'F') + c.seat; if (c.frame) a += c.frame; if (c.wood) a += c.wood; p.push(a);
  let b = ''; if (c.legs) b = OPT.legs[c.legs].c; else b = OPT.arm[c.arm].c + OPT.base[c.base].c + OPT.gas[c.gas].c + OPT.caster[c.caster].c; if (MODELS[c.model].head) b += c.head ? 'R1' : 'R0'; p.push(b, OPT.logo[c.logo || 'none'].c); return p.join('-');
}
export function lines(c) {
  const m = MODELS[c.model], L = []; const col = k => COLOURS[k].n + (COLOURS[k].mto ? ' (made to order)' : '');
  if (c.mesh) L.push(['Back mesh', 'M' + c.mesh, col(c.mesh)]); L.push([m.surf === 'pu' ? 'Upholstery, PU' : m.surf === 'mesh' ? 'Seat fabric' : 'Upholstery fabric', (m.surf === 'pu' ? 'P' : 'F') + c.seat, col(c.seat)]);
  if (c.frame) L.push(['Frame', c.frame, OPT.frame[c.frame].n]); if (c.wood) L.push(['Shell', c.wood, OPT.wood[c.wood].n]); if (m.head) L.push(['Headrest', c.head ? 'R1' : 'R0', c.head ? 'Upholstered headrest' : 'None']);
  for (const [k, t] of [['arm', 'Arms'], ['base', 'Base'], ['gas', 'Gas lift'], ['caster', 'Casters'], ['legs', 'Legs']]) if (c[k]) L.push([t, OPT[k][c[k]].c, OPT[k][c[k]].n]);
  L.push(['Logo', OPT.logo[c.logo].c, c.logo === 'none' ? 'None' : OPT.logo[c.logo].n + (c.logoText ? `, “${c.logoText}”` : ', artwork file')]); return L;
}
export const adders = c => { const A = []; const put = (n, p) => p && A.push([n, p]); for (const k of ['arm', 'base', 'gas', 'caster', 'legs', 'frame', 'wood', 'logo']) if (c[k]) put(OPT[k][c[k]].n, OPT[k][c[k]].p || 0); if (MODELS[c.model].head && !c.head) put('Without headrest', -5); for (const k of ['mesh', 'seat']) if (c[k] && COLOURS[c[k]].mto) put(`${COLOURS[c[k]].n} made to order`, 1.5); return A; };
export const tier = q => q >= 2000 ? .90 : q >= 1000 ? .93 : q >= 500 ? .96 : 1;
export function moq(c) { let q = 100; const why = []; if ([c.mesh, c.seat].some(k => k && COLOURS[k].mto)) { q = 300; why.push('made-to-order colour'); } if (c.logo === 'badge' && q < 200) { q = 200; why.push('metal badge'); } return { q, why }; }
export function price(c) { const u = (MODELS[c.model].fob + adders(c).reduce((s, a) => s + a[1], 0)) * tier(c.qty), r = x => Math.round(x * 2) / 2; return { unit: Math.round(u * 100) / 100, lo: r(u * .97), hi: r(u * 1.03) }; }
export function packing(c) { const m = MODELS[c.model], v = m.carton.reduce((a, b) => a * b, 1) / 1e6, per40 = Math.floor(65 / v / 5) * 5, per20 = Math.floor(27 / v / 5) * 5; return { v, per40, per20, cbm: v * c.qty, kg: Math.round((m.kg + 2.6) * c.qty), boxes: c.qty <= per20 ? '1 × 20GP' : Math.ceil(c.qty / per40) + ' × 40HQ', fill: c.qty <= per20 ? c.qty / per20 : c.qty / (Math.ceil(c.qty / per40) * per40) }; }

/* calendar */
export const DAY = 864e5, SHUT = ['2027-01-30', '2027-02-20'], RAMP = '2027-03-14';
export const D = s => new Date(s + 'T00:00:00Z'), iso = d => d.toISOString().slice(0, 10), fmt = (d, y) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(y ? { year: 'numeric' } : {}), timeZone: 'UTC' });
export const TODAY = '2026-12-22';
export const today = () => { const n = iso(new Date()); return n < TODAY || n > '2027-12-01' ? TODAY : n; };
export function plan(c) {
  const m = MODELS[c.model], start = D(c.date || iso(new Date(+D(today()) + 7 * DAY))), S0 = +D(SHUT[0]), S1 = +D(SHUT[1]); let t = +start, hit = false, ramp = false; const P = [];
  const run = (n, days, who) => { const a = t; let k = days; while (k > 0) { if (t >= S0 && t <= S1) hit = true; else k--; t += DAY; } while (t >= S0 && t <= S1) { hit = true; t += DAY; } P.push({ n, days, who, a: new Date(a), b: new Date(t - DAY) }); };
  if (c.sample) { run('Sample', 7, 'SITCO'); run('Your approval', 3, 'You'); }
  const dep = new Date(t); let mat = m.mat, prod = m.prod; if ([c.mesh, c.seat].some(k => k && COLOURS[k].mto)) mat += 5; if (c.logo === 'badge') mat += 3; if (c.qty > 2000) prod += 6; else if (c.qty > 1000) prod += 3;
  run('Materials', mat, 'SITCO'); if (t < +D(RAMP) && t + prod * DAY > S0) { ramp = true; prod += 5; } run('Production', prod, 'SITCO'); run('Inspection', 2, 'SITCO or your inspector'); run('Container loading', 2, 'SITCO');
  const etd = new Date(t), eta = new Date(t + PORTS[c.port][2] * DAY); return { start, dep, P, etd, eta, bulk: mat + prod + 4, hit, ramp, transit: PORTS[c.port][2] };
}
/* does the report cover this configuration? */
const WHY = {
  arm: { letter: 'Arm changed. Arm strength and durability are separate tests in the standard, so the lab must confirm them for this arm.' },
  base: { letter: 'Base changed. Same load path, different material batch or stiffness; the lab issues a written assessment.', retest: 'Base material changed. The base strength, drop and stability tests are repeated.' },
  gas: { letter: 'Shorter gas lift. Stability improves, but the report names the tested stroke, so the lab adds a written assessment.', retest: 'Taller gas lift. A higher seat changes tipping stability; the stability tests are repeated.' },
  caster: { letter: 'Wheel changed. Caster durability is tested as an assembly; the lab reviews it.', retest: 'Glides replace casters. Stability and leg tests are repeated without wheels.' },
  legs: { retest: 'Different legs carry the load differently. Leg strength and stability tests are repeated.' },
};
export function coverage(c) { const m = MODELS[c.model], out = []; for (const k in m.cover) { const s = m.cover[k][c[k]]; if (s && s !== 'ok') out.push({ k, s, item: OPT[k][c[k]].n, why: WHY[k][s] }); } const s = out.some(o => o.s === 'retest') ? 'retest' : out.length ? 'letter' : 'ok'; return { s, out, label: { ok: 'Covered by the report', letter: 'Lab assessment needed', retest: 'Partial retest needed' }[s], time: { ok: '', letter: 'about 5 working days, before the order', retest: 'about 3–4 weeks at an accredited lab, before the order' }[s] }; }
export const usd = (n, d = 2) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const range = p => `${usd(p.lo)}–${p.hi.toFixed(2)}`;
export const store = { get: k => { try { return JSON.parse(localStorage.getItem('sitco2:' + k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem('sitco2:' + k, JSON.stringify(v)); return true; } catch { return false; } } };
export const ref = () => { const n = (store.get('n') || 40) + 1; store.set('n', n); return `SQ-${iso(new Date()).slice(2).replace(/-/g, '')}-${String(n).padStart(3, '0')}`; };
