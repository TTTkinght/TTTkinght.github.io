/* 山下烘焙 SHANXIA BAKERY · brand library (SVG, no external assets) */
(function () {
  const C = {
    flour: '#F7F1E6', paper: '#FFFCF6', oak: '#E3CBA6', oakD: '#C49A6C', crust: '#A8532B', crustD: '#87401F',
    cocoa: '#3A2A20', ink2: '#7A685A', line: '#EADCC8', hill: '#5E6B45', hillL: '#DCE2CC', berry: '#C2473A', butter: '#F1CF77'
  };

  /* Monoline Chinese wordmark 山下烘焙, each glyph on a 100-unit grid. Hand-drawn strokes, rounded caps. */
  const GLYPHS = {
    '山': [
      'M50 12 C50.5 36 50 60 50 84',
      'M16 40 C16.5 56 16 70 16.5 84 C38 84.5 62 83.5 84 84',
      'M84 38 C84.5 54 84 70 84 84'
    ],
    '下': [
      'M10 20 C36 19 64 20.5 90 19.5',
      'M47 20 C47.5 44 47 68 47.5 92',
      'M56 42 C63 47 68 52 72 58'
    ],
    '烘': [
      'M8 38 C10 43 11.5 48 12.5 53',
      'M33 32 C31 37 29 42 26.5 46',
      'M20 14 C20.5 30 20.5 44 19.5 54 C17 70 12 81 4 91',
      'M21 60 C27 68 31.5 75 35 83',
      'M46 37 C62 36.5 80 37 96 36.5',
      'M60 15 C60.5 32 60 48 60.5 64',
      'M82 15 C82.5 32 82 48 82.5 64',
      'M43 64.5 C61 64 80 65 99 64',
      'M61 76 C58 81 55 86 50 91',
      'M80 76 C84 81 88 86 93 91'
    ],
    '焙': [
      'M8 38 C10 43 11.5 48 12.5 53',
      'M33 32 C31 37 29 42 26.5 46',
      'M20 14 C20.5 30 20.5 44 19.5 54 C17 70 12 81 4 91',
      'M21 60 C27 68 31.5 75 35 83',
      'M71 8 C71.5 12 71.5 16 71 20',
      'M50 24 C64 23.5 78 24.5 92 24',
      'M58 32 C60 37 61.5 41 62.5 46',
      'M84 32 C82.5 37 81 41 79 46',
      'M45 52.5 C62 52 79 53 97 52',
      'M53 62 C53.5 72 53 82 53.5 92 C64 91.5 76 92.5 88 92 C88.5 82 88 72 88.5 62 C76 62.5 64 61.5 53 62'
    ]
  };

  function wordCN({ color = 'currentColor', sw = 8.5, gap = 16, height = 40, cls = '' } = {}) {
    const chars = ['山', '下', '烘', '焙'];
    const W = chars.length * 100 + (chars.length - 1) * gap;
    const pad = sw;
    let g = '';
    chars.forEach((ch, i) => {
      const x = i * (100 + gap);
      g += `<g transform="translate(${x} 0)">${GLYPHS[ch].map(d => `<path d="${d}"/>`).join('')}</g>`;
    });
    const vb = `${-pad} ${-pad} ${W + pad * 2} ${100 + pad * 2}`;
    const w = (height * (W + pad * 2)) / (100 + pad * 2);
    return `<svg class="${cls}" viewBox="${vb}" width="${w.toFixed(1)}" height="${height}" role="img" aria-label="山下烘焙" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`;
  }

  /* Mark: a 山形吐司 (mountain-shaped shokupan) whose three domes read as 山, with the sun rising behind. */
  const LOAF = 'M15 86 L15 54 C15 43 22 36.5 31 36.5 C33.5 25 41 19 50 19 C59 19 66.5 25 69 36.5 C78 36.5 85 43 85 54 L85 86 Z';
  function mark({ size = 40, fg = C.crust, sun = C.butter, bg = 'none', sw = 6.5, cls = '' } = {}) {
    const back = bg !== 'none' ? `<rect x="0" y="0" width="100" height="100" rx="26" fill="${bg}"/>` : '';
    return `<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="山下烘焙" xmlns="http://www.w3.org/2000/svg">${back}
      <circle cx="78" cy="22" r="8.5" fill="${sun}"/>
      <g fill="none" stroke="${fg}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
        <path d="${LOAF}"/>
        <path d="M34 39 C35.5 46 35.5 53 34.5 60"/>
        <path d="M66 39 C64.5 46 64.5 53 65.5 60"/>
        <path d="M8 86 L92 86"/>
      </g></svg>`;
  }

  function lockup({ fg = C.cocoa, accent = C.crust, sun = C.butter, h = 44, en = true, sub = '' } = {}) {
    return `<span class="sx-lockup" style="display:inline-flex;align-items:center;gap:${h * 0.28}px;color:${fg}">
      ${mark({ size: h * 1.08, fg: accent, sun })}
      <span style="display:flex;flex-direction:column;gap:${h * 0.1}px">
        ${wordCN({ color: fg, height: h * 0.62, sw: 9 })}
        ${en ? `<span style="font-family:'SX Fraunces',Georgia,serif;font-size:${h * 0.2}px;letter-spacing:.2em;font-weight:600;line-height:1;white-space:nowrap">SHANXIA BAKERY${sub ? ` <span style="opacity:.55">· ${sub}</span>` : ''}</span>` : ''}
      </span></span>`;
  }

  /* 24px line icons, 1.7 stroke */
  const I = {
    home: '<path d="M4 10.5 12 4l8 6.5"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5.5h4V20"/>',
    store: '<path d="M4 9h16l-1.4-4.5H5.4z"/><path d="M4 9c0 1.7 1.3 2.8 2.7 2.8S9.3 10.7 9.3 9c0 1.7 1.2 2.8 2.7 2.8S14.7 10.7 14.7 9c0 1.7 1.2 2.8 2.6 2.8S20 10.7 20 9"/><path d="M5.5 12v8h13v-8"/><path d="M10 20v-4.5h4V20"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"/>',
    cake: '<path d="M4.5 20h15"/><path d="M5.5 20v-6.5h13V20"/><path d="M5.5 16c1.5 1 2.8 1 4.2 0s2.8-1 4.2 0 2.8 1 4.6 0"/><path d="M8 13.5V11h8v2.5"/><path d="M12 11V8.5"/><path d="M12 4.5c.9 1 1.2 1.8.9 2.6-.2.6-1.6.6-1.8 0-.3-.8 0-1.6.9-2.6z"/>',
    receipt: '<path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4z"/><path d="M9 8.5h6M9 12h6M9 15.5h3.5"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-3.8 3.7-6 7.5-6s6.7 2.2 7.5 6"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/>',
    oven: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 8.5h17"/><rect x="6.5" y="11" width="11" height="5.5" rx="1"/><path d="M7 6.5h.01M10 6.5h.01"/>',
    wheat: '<path d="M12 21V8"/><path d="M12 12c-2.8 0-4.5-1.6-4.5-4 2.6 0 4.5 1.6 4.5 4zM12 12c2.8 0 4.5-1.6 4.5-4-2.6 0-4.5 1.6-4.5 4zM12 16.5c-2.8 0-4.5-1.6-4.5-4 2.6 0 4.5 1.6 4.5 4zM12 16.5c2.8 0 4.5-1.6 4.5-4-2.6 0-4.5 1.6-4.5 4zM12 7.5c-1.2-1-1.5-2.6-.1-4.5 1.5 1.9 1.2 3.5.1 4.5z"/>',
    gift: '<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M5.5 13v7h13v-7M12 9v11"/><path d="M12 9c-1.5-3.6-5.5-4.2-5.5-1.6C6.5 9 12 9 12 9zM12 9c1.5-3.6 5.5-4.2 5.5-1.6C17.5 9 12 9 12 9z"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    coin: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="5"/><path d="M12 9.6l.8 1.6 1.6.8-1.6.8-.8 1.6-.8-1.6-1.6-.8 1.6-.8z"/>',
    wallet: '<path d="M4 7.5h14a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 7.5 15 4.2V7.5"/><path d="M20 12h-3.5a1.8 1.8 0 0 0 0 3.6H20"/>',
    candle: '<path d="M9 20.5V11h6v9.5"/><path d="M6 20.5h12"/><path d="M12 11V8.5"/><path d="M12 3.5c1 1.2 1.4 2.2 1 3.2-.3.6-1.7.6-2 0-.4-1 0-2 1-3.2z"/><path d="M9 14.5l6-2M9 18l6-2"/>',
    spark: '<path d="M12 3.5l1.6 4.6 4.6 1.6-4.6 1.6L12 15.9l-1.6-4.6-4.6-1.6 4.6-1.6z"/><path d="M18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/><path d="M5.5 15.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z"/>',
    chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>',
    croissant: '<path d="M8.5 7.8c2.3-1.2 4.7-1.2 7 0L14.5 17h-5z"/><path d="M8.5 7.8C5.5 9 3.8 12 3.5 15.5c1.5 1.3 3.5 1.5 6 1.5"/><path d="M15.5 7.8c3 1.2 4.7 4.2 5 7.7-1.5 1.3-3.5 1.5-6 1.5"/>',
    loaf: '<path d="M4 19.5V12c0-2.2 1.5-3.6 3.4-3.6.5-2.4 2.3-3.9 4.6-3.9s4.1 1.5 4.6 3.9c1.9 0 3.4 1.4 3.4 3.6v7.5z"/><path d="M8 9.5c.4 1.4.4 2.7.2 4M16 9.5c-.4 1.4-.4 2.7-.2 4"/>',
    cup: '<path d="M5 9h11v5.5A4.5 4.5 0 0 1 11.5 19h-2A4.5 4.5 0 0 1 5 14.5z"/><path d="M16 10.5h1.5a2.3 2.3 0 0 1 0 4.6H16"/><path d="M8.5 3.5c-.8 1 .8 2-.1 3M12 3.5c-.8 1 .8 2-.1 3"/><path d="M4 21h13"/>',
    ticket: '<path d="M3.5 7.5h17v3a1.8 1.8 0 0 0 0 3.6v3h-17v-3a1.8 1.8 0 0 0 0-3.6z"/><path d="M14.5 7.5v1.6M14.5 11.2v1.6M14.5 14.9v2.2"/>',
    nav: '<path d="M4 11 20 4l-7 16-2-7z"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2C10.7 19 5 13.3 4.5 5.7A2 2 0 0 1 6.5 3.5z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2v2h-2zM18 14h2M14 19.5h2"/>',
    star: '<path d="M12 4l2.3 4.8 5.2.7-3.8 3.6.9 5.2L12 15.8l-4.6 2.5.9-5.2-3.8-3.6 5.2-.7z"/>',
    heart: '<path d="M12 19.5s-7.5-4.4-7.5-9.6A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.5c0 5.2-7.5 9.6-7.5 9.6z"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V20.5"/>',
    send: '<path d="M4 12 20 4.5 16.5 20 11.5 13.5z"/><path d="M11.5 13.5 20 4.5"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    minus: '<path d="M6 12h12"/>',
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    right: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    down: '<path d="M6 9.5l6 6 6-6"/>',
    swap: '<path d="M7 7.5h11l-3-3M17 16.5H6l3 3"/>',
    snow: '<path d="M12 3.5v17M4.6 7.8l14.8 8.4M4.6 16.2l14.8-8.4"/><path d="M9.6 4.8 12 6.6l2.4-1.8M9.6 19.2 12 17.4l2.4 1.8"/>',
    knife: '<path d="M4 20 16.5 7.5a2.5 2.5 0 0 1 3.5 3.5L13 18"/><path d="M4 20l4.5-1.2L13 18"/>',
    fire: '<path d="M12 21c-3.8 0-6-2.6-6-5.8 0-3.6 3-5.4 3.6-9.2 2.3 1.2 3.6 3.2 3.8 5.2.9-.5 1.6-1.6 1.7-2.8 1.8 1.6 2.9 4 2.9 6.6C18 18.4 15.8 21 12 21z"/>'
  };
  function icon(name, size = 22, sw = 1.7, extra = '') {
    return `<svg class="ic ic-${name}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${I[name] || ''}</svg>`;
  }

  /* Spot illustrations: warm fills + cocoa line, slight hand-drawn wobble */
  const L = C.cocoa;
  const illus = {
    store: (w = 320) => `<svg viewBox="0 0 320 190" width="${w}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="248" cy="50" r="20" fill="${C.butter}"/>
      <path d="M0 132 C40 92 66 70 104 72 C134 74 150 98 176 96 C206 94 226 62 262 66 C292 69 308 92 320 104 L320 190 L0 190 Z" fill="${C.hillL}"/>
      <path d="M-4 150 C46 120 86 110 130 118 C176 126 214 108 258 112 C290 115 310 126 326 134 L326 190 L-4 190 Z" fill="#C9D2B1"/>
      <path d="M0 132 C40 92 66 70 104 72 C134 74 150 98 176 96 C206 94 226 62 262 66 C292 69 308 92 320 104" fill="none" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/>
      <g stroke="${L}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M98 176 V120 H222 V176" fill="${C.paper}"/>
        <path d="M90 120 L104 98 H216 L230 120 Z" fill="${C.crust}"/>
        <path d="M90 120 c0 8 7 12 14 12 s14-4 14-12 c0 8 7 12 14 12 s14-4 14-12 c0 8 7 12 14 12 s14-4 14-12 c0 8 7 12 14 12 s14-4 14-12 c0 8 7 12 14 12 s14-4 14-12" fill="${C.paper}"/>
        <rect x="112" y="140" width="46" height="36" rx="3" fill="${C.oak}"/>
        <path d="M112 152 H158" fill="none"/>
        <path d="M176 176 V142 a14 14 0 0 1 28 0 V176" fill="${C.oakD}"/>
        <path d="M120 147 c3-4 8-4 11 0 M137 147 c3-4 8-4 11 0" fill="none"/>
        <path d="M70 176 V146" fill="none"/>
        <path d="M70 150 c-12 0-18-10-14-20 c-6-8 2-20 12-17 c4-10 18-8 20 2 c10 2 10 16 2 20 c2 9-8 16-20 15z" fill="#B7C29A"/>
        <path d="M40 176 H286" fill="none"/>
      </g>
      <g fill="${L}"><circle cx="196" cy="160" r="1.8"/></g>
      <path d="M128 112 c2-3 5-3 7 0 M156 112 c2-3 5-3 7 0 M184 112 c2-3 5-3 7 0" stroke="${C.paper}" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,
    birthday: (w = 200) => `<svg viewBox="0 0 200 170" width="${w}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="${L}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <ellipse cx="100" cy="150" rx="78" ry="9" fill="${C.oak}"/>
        <path d="M34 146 V100 H166 V146 Z" fill="${C.paper}"/>
        <path d="M34 108 c9 10 17 10 26 0 s17 10 26 0 17 10 26 0 17 10 26 0 17 10 28 0" fill="none"/>
        <path d="M56 100 V74 H144 V100" fill="#F6D9D3"/>
        <path d="M56 80 c7 7 14 7 22 0 s14 7 22 0 14 7 22 0 14 7 22 0" fill="none"/>
        <path d="M80 74 V54 M100 74 V48 M120 74 V54" fill="none"/>
        <path d="M80 38 c4 5 5 9 2 12 s-6 0-6-4 2-5 4-8z M100 32 c4 5 5 9 2 12 s-6 0-6-4 2-5 4-8z M120 38 c4 5 5 9 2 12 s-6 0-6-4 2-5 4-8z" fill="${C.butter}"/>
        <rect x="80" y="112" width="40" height="18" rx="9" fill="${C.cocoa}" stroke="none"/>
      </g>
      <path d="M90 121 h20" stroke="${C.paper}" stroke-width="2.2" stroke-linecap="round"/>
      <g fill="${C.berry}"><circle cx="64" cy="90" r="4"/><circle cx="136" cy="90" r="4"/><circle cx="100" cy="88" r="4"/></g>
      <g stroke-width="2.4" stroke-linecap="round"><path d="M22 40 l8 6" stroke="${C.crust}"/><path d="M178 34 l-6 8" stroke="${C.hill}"/><path d="M160 60 l8 2" stroke="${C.berry}"/><path d="M36 70 l-7 3" stroke="${C.butter}"/></g>
      <g fill="${C.crust}"><circle cx="48" cy="24" r="3"/><circle cx="154" cy="20" r="2.5"/></g>
    </svg>`,
    advisor: (w = 44) => `<svg viewBox="0 0 64 64" width="${w}" height="${w}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="${C.butter}"/>
      <path d="M13 46 V33 c0-6 4-9.5 9-9.5 1.5-6 5.5-9.5 10-9.5 s8.5 3.5 10 9.5 c5 0 9 3.5 9 9.5 V46 z" fill="${C.paper}" stroke="${L}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="26" cy="36" r="2" fill="${L}"/><circle cx="38" cy="36" r="2" fill="${L}"/>
      <path d="M28.5 41 c2 2 5 2 7 0" stroke="${L}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="21.5" cy="40.5" r="2.4" fill="#F0B9A6"/><circle cx="42.5" cy="40.5" r="2.4" fill="#F0B9A6"/>
      <path d="M50 10 l1.4 3.6 3.6 1.4 -3.6 1.4 -1.4 3.6 -1.4 -3.6 -3.6 -1.4 3.6 -1.4z" fill="${C.crust}"/>
    </svg>`,
    basket: (w = 150) => `<svg viewBox="0 0 160 120" width="${w}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="${L}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M44 52 c4-22 16-34 36-34 s32 12 36 34" fill="none"/>
        <path d="M56 54 c-6-14 2-26 14-24 4-8 18-8 20 2 12-2 18 10 12 22z" fill="${C.oakD}"/>
        <path d="M70 34 c2 6 2 12 0 18 M88 34 c-2 6-2 12 0 18" fill="none"/>
        <path d="M26 54 H134 L122 104 H38 Z" fill="${C.oak}"/>
        <path d="M32 72 H128 M36 88 H124 M60 54 L64 104 M80 54 V104 M100 54 L96 104" fill="none"/>
      </g>
      <ellipse cx="80" cy="110" rx="54" ry="5" fill="${C.line}"/>
    </svg>`,
    level: (lv = 2, w = 40) => {
      const pal = [C.oak, C.butter, C.crust, C.hill][lv - 1];
      const sprouts = { 1: '<ellipse cx="32" cy="36" rx="7" ry="10" fill="' + C.paper + '" stroke="' + L + '" stroke-width="2.4"/><path d="M32 30 v12" stroke="' + L + '" stroke-width="2" />',
        2: '<path d="M32 50 V18" stroke="' + L + '" stroke-width="2.4"/><g fill="' + C.paper + '" stroke="' + L + '" stroke-width="2.2"><path d="M32 30 c-6 0-9-4-9-8 5 0 9 3 9 8z"/><path d="M32 30 c6 0 9-4 9-8 -5 0-9 3-9 8z"/><path d="M32 40 c-6 0-9-4-9-8 5 0 9 3 9 8z"/><path d="M32 40 c6 0 9-4 9-8 -5 0-9 3-9 8z"/><path d="M32 20 c-2.5-2-3-5 0-8 3 3 2.5 6 0 8z"/></g>',
        3: '<g stroke="' + L + '" stroke-width="2.2" fill="' + C.paper + '"><path d="M22 50 V24 M32 50 V18 M42 50 V24" fill="none"/><path d="M22 30 c-4-2-5-6-3-9 4 2 5 6 3 9zM42 30 c4-2 5-6 3-9 -4 2-5 6-3 9zM32 26 c-5 0-7-4-7-7 4 0 7 3 7 7zM32 26 c5 0 7-4 7-7 -4 0-7 3-7 7zM32 36 c-5 0-7-4-7-7 4 0 7 3 7 7zM32 36 c5 0 7-4 7-7 -4 0-7 3-7 7z"/></g>',
        4: '' };
      sprouts[4] = sprouts[3].replace(/fill="[^"]*"/, 'fill="' + C.butter + '"') + '<path d="M18 50 c6-5 22-5 28 0" stroke="' + L + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
      return `<svg viewBox="0 0 64 64" width="${w}" height="${w}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="${pal}"/>${sprouts[lv]}</svg>`;
    },
    plaque: '' // drawn in CSS
  };

  window.SX = { C, wordCN, mark, lockup, icon, icons: Object.keys(I), illus, GLYPHS };
})();
