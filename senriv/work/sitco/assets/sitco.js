/* SITCO shared data + layered SVG chair renderer (concept prototype) */
(function (g) {
  'use strict';

  /* ---------------- catalogue ---------------- */
  const MODELS = {
    E7: { code: 'E7', name: 'ARC E7', series: 'Ergonomic', tag: 'High-back mesh with headrest', back: 'mesh', head: true,
      lead: [28, 32], price: 92, per40: 260, kg: 19.5, carton: '72 × 34 × 66 cm', dims: 'W 680 × D 680 × H 1180–1290 mm',
      seatH: '460–560 mm', mech: 'Synchro-tilt, 4-position lock, seat slide', load: '150 kg', warranty: '5 years',
      d: { mesh: 'M02', seat: 'M01', frame: 'K', arm: 'A4', base: 'B3', caster: 'C2' } },
    T3: { code: 'T3', name: 'FLEX T3', series: 'Task', tag: 'Mid-back mesh for everyday desks', back: 'mesh', head: false,
      lead: [25, 28], price: 46, per40: 400, kg: 12.8, carton: '64 × 30 × 58 cm', dims: 'W 620 × D 600 × H 940–1050 mm',
      seatH: '450–550 mm', mech: 'Tilt with tension knob, tilt-lock', load: '136 kg', warranty: '5 years',
      d: { mesh: 'M01', seat: 'M01', frame: 'K', arm: 'A1', base: 'B1', caster: 'C1' } },
    C5: { code: 'C5', name: 'MERIDIAN C5', series: 'Conference', tag: 'Upholstered mid-back for meeting rooms', back: 'uph', head: false,
      lead: [27, 31], price: 74, per40: 330, kg: 14.2, carton: '66 × 32 × 60 cm', dims: 'W 600 × D 590 × H 880–960 mm',
      seatH: '440–520 mm', mech: 'Knee-tilt with auto-return swivel', load: '136 kg', warranty: '5 years',
      d: { mesh: 'M03', seat: 'M03', frame: 'K', arm: 'A1', base: 'B3', caster: 'C4' } },
    G2: { code: 'G2', name: 'VANTA G2', series: 'Gaming', tag: 'Bucket back with integrated headrest', back: 'uph', head: true, headIntegrated: true,
      lead: [30, 35], price: 88, per40: 220, kg: 22.4, carton: '82 × 36 × 64 cm', dims: 'W 700 × D 700 × H 1240–1340 mm',
      seatH: '470–570 mm', mech: 'Multi-function tilt, 4-position lock', load: '150 kg', warranty: '5 years',
      d: { mesh: 'M04', seat: 'M04', frame: 'K', arm: 'A4', base: 'B2', caster: 'C2' } }
  };

  const COLORS = [
    { id: 'M01', name: 'Graphite', hex: '#2E3135', stock: true },
    { id: 'M02', name: 'Fog', hex: '#9B9FA0', stock: true },
    { id: 'M03', name: 'Sand', hex: '#C6B396', stock: true },
    { id: 'M04', name: 'Moss', hex: '#56664A', stock: true },
    { id: 'M05', name: 'Ink Navy', hex: '#2E3A55', stock: true },
    { id: 'M06', name: 'Ice', hex: '#C5CFD1', stock: true },
    { id: 'M07', name: 'Terracotta', hex: '#AE5E3E', stock: false },
    { id: 'M08', name: 'Ochre', hex: '#BC953D', stock: false }
  ];
  const FRAMES = {
    K: { name: 'Black', hex: '#202225' },
    G: { name: 'Graphite grey', hex: '#6A6E71' },
    W: { name: 'White', hex: '#E7E5E0' }
  };
  const ARMS = {
    A0: { name: 'No armrests', sub: 'Clean profile, slides under tables', price: -6 },
    A1: { name: 'Fixed loop', sub: 'One-piece arm, steel core', price: 0 },
    A2: { name: '2D adjustable', sub: 'Height + pad swivel', price: 5 },
    A3: { name: 'Flip-up', sub: 'Height adjust, flips up at the desk', price: 8 },
    A4: { name: '4D adjustable', sub: 'Height, depth, width, swivel', price: 12 }
  };
  const BASES = {
    B1: { name: 'Black nylon', sub: 'Ø700 mm, glass-fibre reinforced PA', price: 0, top: ['#3b3e42', '#1c1e21'], side: '#101113', hl: 'rgba(255,255,255,.22)', sleeve: 'dark' },
    B2: { name: 'Black aluminium', sub: 'Ø700 mm die-cast, powder-coated', price: 9, top: ['#5a5f64', '#17191b'], side: '#0c0d0e', hl: 'rgba(255,255,255,.55)', sleeve: 'dark' },
    B3: { name: 'Polished aluminium', sub: 'Ø700 mm die-cast, mirror polished', price: 14, top: ['#fdfdfd', '#9aa1a6'], side: '#767c81', hl: '#ffffff', sleeve: 'chrome' },
    B4: { name: 'White nylon', sub: 'Ø700 mm, glass-fibre reinforced PA', price: 2, top: ['#f7f6f3', '#d0cdc6'], side: '#a9a59d', hl: 'rgba(255,255,255,.9)', sleeve: 'white' }
  };
  const CASTERS = {
    C1: { name: '60 mm nylon twin-wheel', sub: 'For carpet', price: 0 },
    C2: { name: '60 mm PU soft-tread', sub: 'For hard floors, quiet roll', price: 3 },
    C3: { name: '65 mm hooded PU', sub: 'Design caster, colour-matched hood', price: 7 },
    C4: { name: 'Fixed glides', sub: 'Meeting rooms, no roll', price: -2 }
  };
  const LOGO_METHODS = {
    P: { name: 'Pad print', sub: '1–2 colours, any surface', price: 0.8 },
    E: { name: 'Embroidery', sub: 'Upholstered parts only', price: 1.6 },
    B: { name: 'Metal badge', sub: 'Die-struck, tooling incl.', price: 2.5 }
  };
  const PORTS = [
    { id: 'RTM', name: 'Rotterdam', c: 'NL', region: 'Europe', t: 32 },
    { id: 'HAM', name: 'Hamburg', c: 'DE', region: 'Europe', t: 34 },
    { id: 'ANR', name: 'Antwerp', c: 'BE', region: 'Europe', t: 33 },
    { id: 'FXT', name: 'Felixstowe', c: 'GB', region: 'Europe', t: 31 },
    { id: 'GDN', name: 'Gdańsk', c: 'PL', region: 'Europe', t: 38 },
    { id: 'BCN', name: 'Barcelona', c: 'ES', region: 'Europe', t: 27 },
    { id: 'LAX', name: 'Los Angeles / Long Beach', c: 'US', region: 'North America', t: 16 },
    { id: 'NYC', name: 'New York / Newark', c: 'US', region: 'North America', t: 32 },
    { id: 'SAV', name: 'Savannah', c: 'US', region: 'North America', t: 30 },
    { id: 'HOU', name: 'Houston', c: 'US', region: 'North America', t: 34 },
    { id: 'YVR', name: 'Vancouver', c: 'CA', region: 'North America', t: 15 },
    { id: 'JEA', name: 'Jebel Ali (Dubai)', c: 'AE', region: 'Middle East', t: 20 },
    { id: 'DMM', name: 'Dammam', c: 'SA', region: 'Middle East', t: 24 },
    { id: 'JED', name: 'Jeddah', c: 'SA', region: 'Middle East', t: 22 },
    { id: 'HMD', name: 'Hamad (Doha)', c: 'QA', region: 'Middle East', t: 23 },
    { id: 'SYD', name: 'Sydney', c: 'AU', region: 'Oceania', t: 18 }
  ];
  const SHUTDOWN = [new Date(2027, 0, 30), new Date(2027, 1, 20)]; // Spring Festival 2027

  const color = id => COLORS.find(c => c.id === id) || COLORS[0];
  const DAY = 864e5;
  const addDays = (d, n) => new Date(d.getTime() + n * DAY);

  function calc(cfg) {
    const m = MODELS[cfg.model];
    const qty = Math.max(0, +cfg.qty || 0);
    const notes = [];
    let moq = 100;
    const custom = [cfg.mesh, cfg.seat].some(id => !color(id).stock);
    if (custom) { moq = 300; notes.push('Made-to-order colour: MOQ 300 per colourway'); }
    if (cfg.logo && cfg.logoMethod === 'B') { moq = Math.max(moq, 200); notes.push('Metal badge tooling: MOQ 200'); }
    let lead = m.lead.slice();
    const add = n => { lead = [lead[0] + n, lead[1] + n]; };
    if (custom) add(5);
    if (cfg.logo && cfg.logoMethod === 'B') add(3);
    if (qty > 2000) add(6); else if (qty > 1000) add(3);
    let unit = m.price + ARMS[cfg.arm].price + BASES[cfg.base].price + CASTERS[cfg.caster].price
      + (cfg.logo ? LOGO_METHODS[cfg.logoMethod].price : 0) + (cfg.frame === 'W' ? 2 : 0) + (custom ? 3 : 0);
    if (qty >= 2000) unit *= 0.9; else if (qty >= 1000) unit *= 0.93; else if (qty >= 500) unit *= 0.96;
    const price = [Math.floor(unit * 0.95), Math.ceil(unit * 1.06)];
    const port = PORTS.find(p => p.id === cfg.port) || PORTS[0];
    const today = cfg.today ? new Date(cfg.today) : new Date();
    today.setHours(0, 0, 0, 0);
    const sample = addDays(today, 7);
    const bulkStart = addDays(today, 10);
    let bulkEnd = addDays(bulkStart, lead[1]);
    let holiday = false;
    if (bulkStart <= SHUTDOWN[1] && bulkEnd >= SHUTDOWN[0]) {
      holiday = true;
      bulkEnd = addDays(bulkEnd, Math.round((SHUTDOWN[1] - SHUTDOWN[0]) / DAY) + 1);
    }
    const etd = addDays(bulkEnd, 3);
    const eta = addDays(etd, port.t);
    const fill = qty / m.per40;
    let container;
    if (qty <= 0) container = '—';
    else if (fill < 0.35) container = 'LCL consolidation';
    const boxes = [];
    if (qty > 0 && fill >= 0.35) {
      let full = Math.floor(fill), rem = fill - full;
      if (rem > 0.42) { full += 1; rem = 0; }
      for (let i = 0; i < full; i++) boxes.push({ t: '40HQ', f: Math.min(1, fill - i) });
      if (rem >= 0.02) boxes.push({ t: '20GP', f: Math.min(1, rem / 0.42) });
      const n40 = boxes.filter(b => b.t === '40HQ').length, n20 = boxes.length - n40;
      container = [n40 ? n40 + ' × 40HQ' : '', n20 ? n20 + ' × 20GP' : ''].filter(Boolean).join(' + ');
    }
    return { moq, notes, lead, price, sample, bulkStart, bulkEnd, etd, eta, holiday, port, container, boxes, fill, custom, valid: qty >= moq };
  }

  function code(cfg) {
    const f = cfg.seat.replace('M', 'F');
    const logo = cfg.logo ? 'L' + cfg.logoMethod + ({ back: 'B', head: 'H', carton: 'C' })[cfg.logoPos] : 'L0';
    return 'SC-' + cfg.model + '-' + cfg.mesh + f + cfg.frame + '-' + cfg.arm + cfg.base + cfg.caster + '-' + logo;
  }

  const fmtDate = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtShort = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  function encode(cfg) {
    const o = Object.assign({}, cfg); delete o.logo; delete o.today;
    return Object.keys(o).map(k => k + '=' + encodeURIComponent(o[k] == null ? '' : o[k])).join('&');
  }
  function decode(str) {
    const o = {};
    (str || '').replace(/^[#?]/, '').split('&').forEach(p => { if (!p) return; const [k, v] = p.split('='); o[k] = decodeURIComponent(v || ''); });
    return o;
  }

  /* ---------------- colour helpers ---------------- */
  function rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); }
  function mix(h, t) {
    const r = rgb(h).map(v => (t > 0 ? v + (255 - v) * t : v * (1 + t)));
    return '#' + r.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  }
  const lum = h => { const [r, g2, b] = rgb(h); return (0.299 * r + 0.587 * g2 + 0.114 * b) / 255; };

  /* ---------------- geometry ---------------- */
  const HUB = [300, 596];
  const R = 165, K = 0.3;
  const LEGS = [-54, 234, 162, 18, 90].map(a => {
    const t = a * Math.PI / 180;
    return { a, x: 300 + R * Math.cos(t), y: 600 + R * K * Math.sin(t), s: a === 90 ? 1 : (a === 18 || a === 162 ? 0.92 : 0.8), back: a < 0 || a > 180 };
  });

  const BACK = {
    E7: 'M300,124 C360,124 424,127 430,150 C436,182 430,240 414,290 C404,322 404,350 412,380 C416,396 410,408 396,410 L204,410 C190,408 184,396 188,380 C196,350 196,322 186,290 C170,240 164,182 170,150 C176,127 240,124 300,124 Z',
    T3: 'M300,184 C362,184 412,191 416,214 C420,250 412,300 404,330 C398,354 400,380 406,396 C408,406 402,410 394,410 L206,410 C198,410 192,406 194,396 C200,380 202,354 196,330 C188,300 180,250 184,214 C188,191 238,184 300,184 Z',
    C5: 'M300,198 C370,198 410,202 414,222 L410,382 C409,402 398,410 380,410 L220,410 C202,410 191,402 190,382 L186,222 C190,202 230,198 300,198 Z',
    G2: 'M300,62 C350,62 372,66 376,80 L380,150 C400,156 426,166 432,182 C438,220 428,280 416,320 C408,346 410,376 418,396 C420,408 412,412 400,412 L200,412 C188,412 180,408 182,396 C190,376 192,346 184,320 C172,280 162,220 168,182 C174,166 200,156 220,150 L224,80 C228,66 250,62 300,62 Z'
  };
  const G2_PANEL = 'M300,78 C340,78 355,82 357,94 L359,150 C361,166 371,176 380,190 C386,232 378,282 368,320 C362,346 362,376 366,402 L234,402 C238,376 238,346 232,320 C222,282 214,232 220,190 C229,176 239,166 241,150 L243,94 C245,82 260,78 300,78 Z';
  const LUMBAR = {
    E7: 'M238,316 C270,306 330,306 362,316 L364,344 C330,353 270,353 236,344 Z',
    T3: 'M246,330 C272,322 328,322 354,330 L356,354 C328,362 272,362 244,354 Z'
  };
  const HEAD_E7 = 'M300,58 C350,58 378,62 382,74 L380,100 C378,110 350,114 300,114 C250,114 222,110 220,100 L218,74 C222,62 250,58 300,58 Z';
  const LOGO_BOX = {
    E7: { back: [262, 317, 76, 24], head: [264, 72, 72, 26] },
    T3: { back: [264, 331, 72, 22] },
    C5: { back: [266, 222, 68, 28] },
    G2: { back: [262, 222, 76, 32], head: [268, 96, 64, 28] }
  };
  const SEAT = {
    E7: { yb: 398, yf: 446, wb: 100, wf: 120, t: 22 },
    T3: { yb: 400, yf: 446, wb: 98, wf: 116, t: 18 },
    C5: { yb: 400, yf: 444, wb: 100, wf: 118, t: 16 },
    G2: { yb: 398, yf: 448, wb: 106, wf: 126, t: 24 }
  };

  let uid = 0;

  function defs(p, cfg) {
    const m = MODELS[cfg.model];
    const back = color(cfg.mesh).hex, frame = FRAMES[cfg.frame].hex, b = BASES[cfg.base];
    const meshLine = lum(back) > 0.55 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.13)';
    const meshLine2 = lum(back) > 0.55 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.28)';
    const cyl = {
      dark: ['#0d0e0f', '#3c3f43', '#1a1c1e', '#53575b', '#0e0f10'],
      chrome: ['#5f6468', '#f4f6f7', '#a2a7ab', '#ffffff', '#62676b'],
      white: ['#b2afa8', '#fbfaf7', '#dad7d0', '#ffffff', '#aeaba4']
    };
    const cy = s => `<stop offset="0" stop-color="${s[0]}"/><stop offset=".32" stop-color="${s[1]}"/><stop offset=".56" stop-color="${s[2]}"/><stop offset=".74" stop-color="${s[3]}"/><stop offset="1" stop-color="${s[4]}"/>`;
    const fr = lum(frame) > 0.6 ? [mix(frame, 0.5), frame, mix(frame, -0.22)] : [mix(frame, 0.28), frame, mix(frame, -0.35)];
    return `<defs>
<pattern id="${p}mesh" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
  <rect width="5" height="5" fill="${back}"/><path d="M0 .5H5M.5 0V5" stroke="${meshLine}" stroke-width="1"/><path d="M0 3H5" stroke="${meshLine2}" stroke-width=".6"/>
</pattern>
<filter id="${p}tex" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="1.25" numOctaves="2" seed="7" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.9 .62" result="a"/>
  <feComposite in="a" in2="SourceGraphic" operator="in" result="m"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="m"/></feMerge></filter>
<linearGradient id="${p}shH" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
<linearGradient id="${p}shV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
<radialGradient id="${p}lum" cx=".5" cy=".7" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}frame" x1="0" x2="1"><stop offset="0" stop-color="${fr[2]}"/><stop offset=".35" stop-color="${fr[0]}"/><stop offset=".6" stop-color="${fr[1]}"/><stop offset="1" stop-color="${fr[2]}"/></linearGradient>
<linearGradient id="${p}frameV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${fr[0]}"/><stop offset="1" stop-color="${fr[2]}"/></linearGradient>
<linearGradient id="${p}pad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4a4d51"/><stop offset=".35" stop-color="#2b2d30"/><stop offset="1" stop-color="#17181a"/></linearGradient>
<linearGradient id="${p}cyl" x1="0" x2="1">${cy(cyl[b.sleeve])}</linearGradient>
<linearGradient id="${p}chrome" x1="0" x2="1">${cy(cyl.chrome)}</linearGradient>
<linearGradient id="${p}cdark" x1="0" x2="1">${cy(cyl.dark)}</linearGradient>
<linearGradient id="${p}legTop" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${b.top[0]}"/><stop offset=".55" stop-color="${b.top[1]}"/><stop offset="1" stop-color="${mix(b.top[1], b.sleeve === 'dark' ? 0.08 : -0.08)}"/></linearGradient>
<linearGradient id="${p}metal" x1="0" x2="1"><stop offset="0" stop-color="${b.side}"/><stop offset=".4" stop-color="${b.top[0]}"/><stop offset=".7" stop-color="${b.top[1]}"/><stop offset="1" stop-color="${b.side}"/></linearGradient>
<radialGradient id="${p}shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a2620" stop-opacity=".30"/><stop offset=".6" stop-color="#2a2620" stop-opacity=".12"/><stop offset="1" stop-color="#2a2620" stop-opacity="0"/></radialGradient>
<filter id="${p}soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="${p}lgW" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
<filter id="${p}lgK" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .08  0 0 0 0 .08  0 0 0 0 .09  0 0 0 1 0"/></filter>
<filter id="${p}lgE" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.2"/></filter>
</defs>`;
  }

  /* --- parts --- */
  function caster(L, type, p, b) {
    const s = L.s, x = L.x, y = L.y;
    const stem = `<rect x="${x - 2.2 * s}" y="${y}" width="${4.4 * s}" height="${9 * s}" fill="#9aa0a4"/>`;
    if (type === 'C4') {
      return `<g><rect x="${x - 3 * s}" y="${y}" width="${6 * s}" height="${8 * s}" fill="#8f9599"/>
<ellipse cx="${x}" cy="${y + 10 * s}" rx="${11 * s}" ry="${4 * s}" fill="#1b1c1e"/><rect x="${x - 11 * s}" y="${y + 6 * s}" width="${22 * s}" height="${4 * s}" fill="#2a2c2f"/>
<ellipse cx="${x}" cy="${y + 6 * s}" rx="${11 * s}" ry="${3.4 * s}" fill="#3c3f43"/></g>`;
    }
    if (type === 'C3') {
      const w = 19 * s, h = 26 * s, top = y + 6 * s;
      const hood = b.sleeve === 'chrome' ? `url(#${p}chrome)` : b.sleeve === 'white' ? '#e9e7e2' : `url(#${p}cdark)`;
      return `<g>${stem}
<rect x="${x - w / 2 + 2 * s}" y="${top + 6 * s}" width="${w - 4 * s}" height="${h - 6 * s}" rx="${(w - 4 * s) / 2}" fill="#16171a"/>
<rect x="${x - w / 2 + 4.5 * s}" y="${top + 9 * s}" width="${w - 9 * s}" height="${h - 11 * s}" rx="${(w - 9 * s) / 2}" fill="#56595d" opacity=".55"/>
<path d="M${x - w / 2},${top + h * 0.62} L${x - w / 2},${top + 8 * s} A${w / 2},${8 * s} 0 0 1 ${x + w / 2},${top + 8 * s} L${x + w / 2},${top + h * 0.62} Z" fill="${hood}"/>
<path d="M${x - w / 2 + 2},${top + 5 * s} A${w / 2},${6 * s} 0 0 1 ${x + w / 2 - 2},${top + 5 * s}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/></g>`;
    }
    const w = 28 * s, h = 22 * s, top = y + 7 * s;
    const tread = type === 'C2' ? `<rect x="${x - w / 2 + 1}" y="${top + h * 0.45}" width="${w / 2 - 2.5}" height="${h * 0.55}" rx="${4 * s}" fill="#6e7275"/><rect x="${x + 1.5}" y="${top + h * 0.45}" width="${w / 2 - 2.5}" height="${h * 0.55}" rx="${4 * s}" fill="#6e7275"/>` : '';
    return `<g>${stem}
<rect x="${x - w / 2}" y="${top}" width="${w / 2 - 1}" height="${h}" rx="${8 * s}" fill="#1a1b1d"/>
<rect x="${x + 1}" y="${top}" width="${w / 2 - 1}" height="${h}" rx="${8 * s}" fill="#1a1b1d"/>${tread}
<path d="M${x - 8 * s},${top - 1} h${16 * s} l${2 * s},${h * 0.5} h${-20 * s} z" fill="#26282b"/>
<circle cx="${x}" cy="${top + h * 0.5}" r="${3 * s}" fill="#3d4044"/>
<path d="M${x - w / 2 + 3},${top + 4 * s} q${w / 4},${-4 * s} ${w / 2 - 4},0" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.2"/></g>`;
  }

  function leg(L, p, b) {
    const [hx, hy] = HUB, tx = L.x, ty = L.y;
    const dx = tx - hx, dy = ty - hy, len = Math.hypot(dx, dy);
    const nx = -dy / len, ny = dx / len;
    const w0 = 13, w1 = 6.5, th = 8;
    const a = [hx + nx * w0, hy + ny * w0], bb = [tx + nx * w1, ty + ny * w1], c = [tx - nx * w1, ty - ny * w1], d = [hx - nx * w0, hy - ny * w0];
    const lift = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2 - 7];
    const m1 = lift(a, bb), m2 = lift(c, d);
    const P = (o) => `M${a[0]},${a[1] + o} Q${m1[0]},${m1[1] + o} ${bb[0]},${bb[1] + o} L${c[0]},${c[1] + o} Q${m2[0]},${m2[1] + o} ${d[0]},${d[1] + o} Z`;
    const mid = lift([hx, hy], [tx, ty]);
    const hlS = [hx + dx * 0.18, hy + dy * 0.18 - 2], hlE = [tx - dx * 0.08, ty - dy * 0.08 - 2];
    return `<g><path d="${P(th)}" fill="${b.side}"/><path d="${P(0)}" fill="url(#${p}legTop)"/>
<path d="M${hlS[0]},${hlS[1]} Q${mid[0]},${mid[1] - 3} ${hlE[0]},${hlE[1]}" stroke="${b.hl}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
<rect x="${tx - 7}" y="${ty - 3}" width="14" height="10" rx="3" fill="${b.side}"/><ellipse cx="${tx}" cy="${ty - 3}" rx="7" ry="2.6" fill="${b.top[1]}"/></g>`;
  }

  function seatPath(S, o) {
    const { yb, yf, wb, wf } = S;
    return `M${300 - wb},${yb + o} C${300 - wb + 34},${yb - 9 + o} ${300 + wb - 34},${yb - 9 + o} ${300 + wb},${yb + o} L${300 + wf},${yf - 10 + o} C${300 + wf + 3},${yf + o} ${300 + wf - 6},${yf + 6 + o} ${300 + wf - 20},${yf + 8 + o} C${340},${yf + 14 + o} ${260},${yf + 14 + o} ${300 - wf + 20},${yf + 8 + o} C${300 - wf + 6},${yf + 6 + o} ${300 - wf - 3},${yf + o} ${300 - wf},${yf - 10 + o} Z`;
  }
  function seatFront(S, t) {
    const { yf, wf } = S;
    const top = `M${300 - wf},${yf - 10} C${300 - wf - 3},${yf} ${300 - wf + 6},${yf + 6} ${300 - wf + 20},${yf + 8} C260,${yf + 14} 340,${yf + 14} ${300 + wf - 20},${yf + 8} C${300 + wf - 6},${yf + 6} ${300 + wf + 3},${yf} ${300 + wf},${yf - 10}`;
    const bot = `L${300 + wf - 1},${yf - 10 + t} C${300 + wf + 2},${yf + t} ${300 + wf - 7},${yf + 6 + t} ${300 + wf - 21},${yf + 8 + t} C340,${yf + 14 + t} 260,${yf + 14 + t} ${300 - wf + 21},${yf + 8 + t} C${300 - wf + 7},${yf + 6 + t} ${300 - wf - 2},${yf + t} ${300 - wf + 1},${yf - 10 + t} Z`;
    return top + ' ' + bot;
  }

  function logoMarkup(cfg, p, opts, where) {
    const box = (LOGO_BOX[cfg.model] || {})[where];
    if (!box || cfg.logoPos !== where) return '';
    const [x, y, w, h] = box;
    if (!cfg.logo) {
      if (!opts.logoSlot && !cfg.logoSlot) return '';
      return `<g class="logo-slot"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-opacity=".75" stroke-dasharray="3 3"/>
<text x="${x + w / 2}" y="${y + h / 2 + 3.5}" text-anchor="middle" font-size="9.5" font-family="Space Grotesk, Arial" font-weight="700" letter-spacing="1.4" fill="#fff" fill-opacity=".85">YOUR LOGO</text></g>`;
    }
    const f = cfg.logoTone === 'white' ? `url(#${p}lgW)` : cfg.logoTone === 'black' ? `url(#${p}lgK)` : 'none';
    const badge = cfg.logoMethod === 'B' ? `<rect x="${x - 3}" y="${y - 2}" width="${w + 6}" height="${h + 4}" rx="4" fill="url(#${p}chrome)" stroke="rgba(0,0,0,.25)"/>` : '';
    const emb = cfg.logoMethod === 'E' ? ` opacity=".92"` : '';
    return `<g>${badge}<image href="${cfg.logo}" x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" preserveAspectRatio="xMidYMid meet" filter="${f}"${emb}/></g>`;
  }

  function armRight(cfg, p) {
    const a = cfg.arm;
    if (a === 'A0') return '';
    const pad = `url(#${p}pad)`;
    const post = `url(#${p}frame)`;
    const bracket = `<path d="M366,478 L430,478 L436,492 L366,494 Z" fill="#1f2123"/>`;
    if (a === 'A1') {
      const metal = cfg.base === 'B3' || cfg.base === 'B2';
      const st = metal ? `url(#${p}metal)` : `url(#${p}frame)`;
      return `<path d="M362,486 C414,488 440,476 442,440 L444,362" fill="none" stroke="${st}" stroke-width="13" stroke-linecap="round"/>
<path d="M362,486 C414,488 440,476 442,440 L444,362" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2" transform="translate(-3 -1)"/>
<rect x="420" y="346" width="46" height="15" rx="7.5" fill="${pad}"/><rect x="424" y="347.5" width="38" height="3" rx="1.5" fill="#fff" opacity=".12"/>`;
    }
    if (a === 'A2') {
      return `${bracket}<rect x="430" y="360" width="18" height="132" rx="4" fill="${post}"/>
<rect x="436" y="372" width="6" height="13" rx="2" fill="#000" opacity=".35"/>
<rect x="414" y="344" width="50" height="18" rx="8" fill="${pad}"/><rect x="419" y="346" width="40" height="3" rx="1.5" fill="#fff" opacity=".14"/>`;
    }
    if (a === 'A3') {
      return `${bracket}<rect x="432" y="366" width="14" height="108" rx="4" fill="${post}"/>
<circle cx="439" cy="474" r="10" fill="url(#${p}frameV)" stroke="rgba(0,0,0,.35)"/><circle cx="439" cy="474" r="3" fill="#0d0d0e"/>
<rect x="418" y="352" width="44" height="16" rx="7" fill="${pad}"/><rect x="422" y="354" width="36" height="3" rx="1.5" fill="#fff" opacity=".14"/>`;
    }
    return `${bracket}<rect x="427" y="408" width="24" height="86" rx="6" fill="${post}"/>
<rect x="432" y="360" width="14" height="52" rx="3" fill="url(#${p}cdark)"/>
<rect x="435" y="418" width="8" height="15" rx="3" fill="#000" opacity=".4"/>
<rect x="408" y="336" width="62" height="24" rx="11" fill="${pad}"/><rect x="414" y="338.5" width="50" height="4" rx="2" fill="#fff" opacity=".16"/>
<circle cx="466" cy="351" r="2.6" fill="#000" opacity=".5"/>`;
  }

  function build(cfg, opts) {
    opts = opts || {};
    const p = 'sc' + (++uid) + '_';
    const m = MODELS[cfg.model], b = BASES[cfg.base];
    const back = color(cfg.mesh).hex, seat = color(cfg.seat).hex, frame = FRAMES[cfg.frame].hex;
    const S = SEAT[cfg.model];
    const dy = cfg.caster === 'C4' ? 16 : 0;
    const L = {};

    /* shadow */
    const contacts = LEGS.map(l => `<ellipse cx="${l.x}" cy="${l.y + (cfg.caster === 'C4' ? 11 : 30) * l.s + dy}" rx="${16 * l.s}" ry="${4 * l.s}" fill="#1f1b16" opacity=".35" filter="url(#${p}soft)"/>`).join('');
    L.shadow = `<ellipse cx="300" cy="${648 + dy}" rx="235" ry="52" fill="url(#${p}shadow)"/>${contacts}`;

    /* casters */
    L.casters = LEGS.map(l => caster(l, cfg.caster, p, b)).join('');

    /* base */
    const backLegs = LEGS.filter(l => l.back).map(l => leg(l, p, b)).join('');
    const frontLegs = LEGS.filter(l => !l.back).map(l => leg(l, p, b)).join('');
    L.base = `${backLegs}<rect x="270" y="592" width="60" height="16" fill="${b.side}"/><ellipse cx="300" cy="608" rx="30" ry="9" fill="${b.side}"/>${frontLegs}
<ellipse cx="300" cy="592" rx="30" ry="9.5" fill="url(#${p}legTop)"/><ellipse cx="300" cy="591" rx="18" ry="5" fill="none" stroke="${b.hl}" stroke-opacity=".5"/>`;

    /* column + mechanism */
    const shell = cfg.frame === 'W' ? '#dcd9d3' : '#1d1f21';
    L.column = `<rect x="292" y="486" width="16" height="40" fill="url(#${p}chrome)"/>
<rect x="289" y="522" width="22" height="24" rx="2" fill="url(#${p}cyl)"/><rect x="287.5" y="544" width="25" height="24" rx="2" fill="url(#${p}cyl)"/><rect x="286" y="566" width="28" height="30" rx="2" fill="url(#${p}cyl)"/>
<path d="M248,474 L352,474 L344,500 L256,500 Z" fill="#232528"/><path d="M248,474 L352,474 L350,480 L250,480 Z" fill="#fff" opacity=".07"/>
<path d="M346,488 L394,494" stroke="#1a1b1d" stroke-width="5" stroke-linecap="round"/><circle cx="396" cy="494" r="5" fill="#2c2e31"/>
<rect x="291" y="498" width="18" height="11" rx="3" fill="#2a2c2f"/><ellipse cx="300" cy="509" rx="9" ry="3" fill="#151618"/>`;

    /* backrest */
    let backInner = '';
    const spine = `<rect x="288" y="396" width="24" height="84" rx="6" fill="url(#${p}frameV)"/>`;
    if (m.back === 'mesh') {
      const d = BACK[cfg.model];
      backInner = `${spine}<path d="${d}" fill="url(#${p}mesh)"/>
<path d="${d}" fill="url(#${p}shH)"/><path d="${d}" fill="url(#${p}shV)"/><path d="${d}" fill="url(#${p}lum)"/>
<path d="${d}" fill="none" stroke="url(#${p}frame)" stroke-width="12" stroke-linejoin="round"/>
<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${cfg.frame === 'W' ? 0.6 : 0.14}" stroke-width="1.2" transform="translate(0 -3)"/>`;
      const lb = LUMBAR[cfg.model];
      if (lb) {
        const ly = cfg.model === 'E7' ? 330 : 342;
        backInner += `<path d="M196,${ly} L240,${ly}" stroke="url(#${p}frameV)" stroke-width="5"/><path d="M360,${ly} L404,${ly}" stroke="url(#${p}frameV)" stroke-width="5"/>
<path d="${lb}" fill="url(#${p}frameV)"/><path d="${lb}" fill="none" stroke="#fff" stroke-opacity=".18" transform="translate(0 1)"/>`;
      }
    } else if (cfg.model === 'C5') {
      const d = BACK.C5;
      backInner = `${spine}<path d="${d}" fill="${back}" filter="url(#${p}tex)"/>
<path d="${d}" fill="url(#${p}shH)"/><path d="${d}" fill="url(#${p}shV)"/>
<path d="M262,214 C260,300 260,350 262,400 M338,214 C340,300 340,350 338,400" stroke="${mix(back, -0.32)}" stroke-width="1.6" fill="none"/>
<path d="M264,214 C262,300 262,350 264,400 M340,214 C342,300 342,350 340,400" stroke="${mix(back, 0.25)}" stroke-width="1" fill="none" opacity=".6"/>
<path d="${d}" fill="none" stroke="${mix(back, -0.35)}" stroke-width="3"/>
<path d="M226,202 C260,199 340,199 374,202" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" fill="none"/>`;
    } else {
      const d = BACK.G2, sec = cfg.frame === 'W' ? '#dedbd5' : (cfg.frame === 'G' ? '#4f5356' : '#222427');
      backInner = `${spine}<path d="${d}" fill="${sec}" filter="url(#${p}tex)"/><path d="${d}" fill="url(#${p}shH)"/>
<path d="${G2_PANEL}" fill="${back}" filter="url(#${p}tex)"/><path d="${G2_PANEL}" fill="url(#${p}shV)"/><path d="${G2_PANEL}" fill="url(#${p}lum)"/>
<path d="${G2_PANEL}" fill="none" stroke="${mix(back, 0.35)}" stroke-width="1" stroke-dasharray="3 2.4" transform="translate(300 240) scale(.955 .975) translate(-300 -240)"/>
<path d="M242,150 C270,156 330,156 358,150" stroke="${mix(back, -0.35)}" stroke-width="1.6" fill="none"/>
<rect x="250" y="128" width="16" height="9" rx="4.5" fill="#111"/><rect x="334" y="128" width="16" height="9" rx="4.5" fill="#111"/>
<path d="${d}" fill="none" stroke="${mix(sec, -0.4)}" stroke-width="2"/>`;
    }
    backInner += logoMarkup(cfg, p, opts, 'back');
    if (cfg.model === 'G2') backInner += logoMarkup(cfg, p, opts, 'head');
    L.back = backInner;

    if (cfg.model === 'E7') {
      L.head = `<rect x="293" y="108" width="14" height="22" rx="3" fill="url(#${p}frameV)"/><path d="M293,114h14M293,119h14M293,124h14" stroke="#000" stroke-opacity=".25"/>
<path d="${HEAD_E7}" fill="url(#${p}mesh)"/><path d="${HEAD_E7}" fill="url(#${p}shH)"/><path d="${HEAD_E7}" fill="url(#${p}shV)"/>
<path d="${HEAD_E7}" fill="none" stroke="url(#${p}frame)" stroke-width="9" stroke-linejoin="round"/>${logoMarkup(cfg, p, opts, 'head')}`;
    }

    /* arms */
    const ar = armRight(cfg, p);
    L.armR = ar;
    L.armL = ar ? `<g transform="matrix(-1 0 0 1 600 0)">${ar}</g>` : '';

    /* seat */
    const top = seatPath(S, 0);
    let seatSvg = `<path d="${seatPath(S, S.t + 6)}" fill="${shell}"/>
<path d="${seatFront(S, S.t)}" fill="${mix(seat, -0.32)}" filter="url(#${p}tex)"/>
<path d="${seatFront(S, S.t)}" fill="url(#${p}shH)"/>
<path d="${top}" fill="${seat}" filter="url(#${p}tex)"/>
<path d="${top}" fill="url(#${p}shH)" opacity=".7"/>
<path d="${top}" fill="url(#${p}shV)" opacity=".7"/>
<path d="${top}" fill="none" stroke="${mix(seat, -0.4)}" stroke-width="1" transform="translate(300 ${(S.yb + S.yf) / 2}) scale(.9 .74) translate(-300 -${(S.yb + S.yf) / 2})" opacity=".55"/>
<path d="M${300 - S.wf + 10},${S.yf - 4} C${300 - S.wf + 30},${S.yf + 6} ${300 + S.wf - 30},${S.yf + 6} ${300 + S.wf - 10},${S.yf - 4}" stroke="#fff" stroke-opacity=".2" stroke-width="1.6" fill="none"/>`;
    if (cfg.model === 'G2') {
      const sec = cfg.frame === 'W' ? '#dedbd5' : (cfg.frame === 'G' ? '#4f5356' : '#222427');
      const lb = `M${300 - S.wb},${S.yb} L${300 - S.wb + 26},${S.yb - 3} C${300 - S.wf + 36},${S.yf - 12} ${300 - S.wf + 34},${S.yf} ${300 - S.wf + 32},${S.yf + 10} C${300 - S.wf + 10},${S.yf + 8} ${300 - S.wf - 2},${S.yf} ${300 - S.wf},${S.yf - 10} Z`;
      seatSvg += `<path d="${lb}" fill="${sec}" filter="url(#${p}tex)"/><path d="${lb}" fill="${sec}" filter="url(#${p}tex)" transform="matrix(-1 0 0 1 600 0)"/>
<path d="M${300 - S.wb + 28},${S.yb} C${300 - S.wf + 38},${S.yf - 12} ${300 - S.wf + 36},${S.yf} ${300 - S.wf + 34},${S.yf + 8}" stroke="${mix(seat, 0.35)}" stroke-dasharray="3 2.4" fill="none"/>
<path d="M${300 - S.wb + 28},${S.yb} C${300 - S.wf + 38},${S.yf - 12} ${300 - S.wf + 36},${S.yf} ${300 - S.wf + 34},${S.yf + 8}" stroke="${mix(seat, 0.35)}" stroke-dasharray="3 2.4" fill="none" transform="matrix(-1 0 0 1 600 0)"/>`;
    }
    L.seat = seatSvg;

    const order = [
      { key: 'shadow', z: -60, ex: [0, 136] },
      { key: 'casters', z: 20, ex: [0, 136] },
      { key: 'base', z: 30, ex: [0, 96] },
      { key: 'column', z: 0, ex: [0, 52] },
      { key: 'back', z: -40, ex: [0, -36] },
      { key: 'head', z: -50, ex: [0, -76] },
      { key: 'armL', z: 10, ex: [-46, -6] },
      { key: 'armR', z: 10, ex: [46, -6] },
      { key: 'seat', z: 25, ex: [0, 14] }
    ];
    return { p, dy, defs: defs(p, cfg), layers: order.filter(o => L[o.key] != null).map(o => Object.assign({ svg: L[o.key] }, o)) };
  }

  function labels(cfg) {
    const m = MODELS[cfg.model];
    const backName = m.back === 'mesh' ? color(cfg.mesh).name + ' mesh ' + cfg.mesh : color(cfg.mesh).name + ' fabric ' + cfg.mesh;
    const out = [
      { key: 'back', x: m.back === 'mesh' && cfg.model === 'T3' ? 196 : 182, y: cfg.model === 'C5' ? 300 : 260, side: 'l', t: 'Backrest', v: backName },
      { key: 'seat', x: 418, y: 452, side: 'r', len: 96, t: 'Seat', v: color(cfg.seat).name + ' ' + cfg.seat.replace('M', 'F') + ' · moulded foam' },
      { key: 'armR', x: 466, y: 350, side: 'r', t: 'Armrests', v: ARMS[cfg.arm].name },
      { key: 'column', x: 312, y: 560, side: 'r', t: 'Mechanism', v: 'Class 4 gas lift · ' + m.mech.split(',')[0] },
      { key: 'base', x: 150, y: 612, side: 'l', t: 'Base', v: BASES[cfg.base].name },
      { key: 'casters', x: 470, y: 640, side: 'r', t: cfg.caster === 'C4' ? 'Glides' : 'Casters', v: CASTERS[cfg.caster].name }
    ];
    if (cfg.model === 'E7') out.push({ key: 'head', x: 382, y: 84, side: 'r', t: 'Headrest', v: '2-way adjustable' });
    if (cfg.arm === 'A0') out.splice(2, 1);
    return out;
  }

  /* flat SVG (spec sheet, thumbnails) */
  function svg(cfg, opts) {
    const r = build(cfg, opts || {});
    const body = r.layers.map(l => l.key === 'shadow' ? `<g>${l.svg}</g>` : `<g transform="translate(0 ${r.dy})">${l.svg}</g>`).join('');
    const vb = (opts && opts.viewBox) || '0 30 600 690';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${MODELS[cfg.model].name} configured chair">${r.defs}${body}</svg>`;
  }

  /* layered, pseudo-3D mount (configurator) */
  function mount(el, cfg, opts) {
    opts = opts || {};
    el.classList.add('chair-rig-wrap');
    el.innerHTML = '<div class="chair-rig"></div><div class="chair-labels"></div>';
    const rig = el.firstChild, lab = el.lastChild;
    let exploded = false, cur = cfg, rot = { x: 0, y: 0 };
    const VB = { x: 0, y: 30, w: 600, h: 690 };
    function render(c, changed) {
      cur = c;
      const r = build(c, opts);
      rig.innerHTML = `<svg class="defs-host" width="0" height="0" aria-hidden="true">${r.defs}</svg>` + r.layers.map(l =>
        `<svg class="layer layer-${l.key}${changed && changed.indexOf(l.key) > -1 ? ' pop' : ''}" data-key="${l.key}" data-z="${l.z}" data-ex="${l.ex.join(',')}" viewBox="${VB.x} ${VB.y} ${VB.w} ${VB.h}" aria-hidden="true"><g transform="translate(0 ${l.key === 'shadow' ? 0 : r.dy})">${l.svg}</g></svg>`).join('');
      lab.innerHTML = labels(c).map(t => `<div class="clabel ${t.side}" style="--len:${t.len || 34}px" data-key="${t.key}" data-x="${t.x}" data-y="${t.y + r.dy}"><b>${t.t}</b><span>${t.v}</span></div>`).join('');
      place();
    }
    function place() {
      const sc = exploded ? 0.8 : 1;
      rig.style.transform = `rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale(${sc})`;
      rig.querySelectorAll('.layer').forEach(s => {
        const z = +s.dataset.z, ex = s.dataset.ex.split(',').map(Number);
        const tx = exploded ? ex[0] / VB.w * 100 : 0, ty = exploded ? (ex[1] - 26) / VB.h * 100 : 0;
        s.style.transform = `translate3d(${tx}%, ${ty}%, ${z * (exploded ? 2.2 : 1)}px)`;
        if (s.dataset.key === 'shadow') s.style.opacity = exploded ? 0.7 : 1;
      });
      lab.classList.toggle('on', exploded);
      lab.querySelectorAll('.clabel').forEach(l => {
        const layer = rig.querySelector('.layer-' + l.dataset.key);
        const ex = layer ? layer.dataset.ex.split(',').map(Number) : [0, 0];
        const x = (+l.dataset.x + ex[0]), y = (+l.dataset.y + ex[1] - 26);
        const cx = 300 + (x - 300) * sc, cy = VB.y + VB.h / 2 + (y - VB.y - VB.h / 2) * sc;
        l.style.left = ((cx - VB.x) / VB.w * 100) + '%';
        l.style.top = ((cy - VB.y) / VB.h * 100) + '%';
      });
    }
    function setRot(x, y) { rot = { x, y }; place(); }
    render(cfg);
    return {
      update(c, changed) { render(c, changed); },
      explode(v) { exploded = v == null ? !exploded : v; place(); return exploded; },
      rotate: setRot,
      get exploded() { return exploded; },
      get cfg() { return cur; }
    };
  }

  const SAMPLE_LOGO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60"><circle cx="30" cy="30" r="20" fill="none" stroke="#E8E2D2" stroke-width="7"/><circle cx="30" cy="30" r="6" fill="#D9A441"/><text x="62" y="41" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="32" letter-spacing="5" fill="#E8E2D2">OSTRA</text></svg>');
  const TESTS = { E7: ['BIFMA X5.1', 'EN 1335'], T3: ['BIFMA X5.1', 'EN 1335'], C5: ['BIFMA X5.1', 'EN 1335'], G2: ['BIFMA X5.1'] };

  g.SITCO = { SAMPLE_LOGO, TESTS, MODELS, COLORS, FRAMES, ARMS, BASES, CASTERS, LOGO_METHODS, PORTS, SHUTDOWN, color, calc, code, encode, decode, fmtDate, fmtShort, svg, mount, labels, mix };
})(window);
