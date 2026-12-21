/* Kestrel ESS · 收益测算引擎（简化模型，示例电价） */
(function (g) {
  const H = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

  const MODELS = {
    C215: { id: 'C215', name: 'Kestrel C215', kwh: 215, kw: 100, price: 1.25, cell: 'LFP 280Ah' },
    C261: { id: 'C261', name: 'Kestrel C261', kwh: 261, kw: 125, price: 1.15, cell: 'LFP 314Ah' },
  };

  const A = {
    dod: 0.9,        // 放电深度
    eta: 0.88,       // 系统循环效率（含 PCS、辅助用电）
    deg: 0.02,       // 年容量衰减
    om: 0.012,       // 运维 + 保险，占设备投资/年
    years: 10,
    tLimit: 0.9 * 0.85, // 变压器可用于充电的上限：功率因数 0.9 × 负载率 85%
    base: 0.15,      // 非生产时段基础负荷 / 生产负荷
    absorb: 0.95,    // 放电不超过同时段负荷的 95%（防逆流）
    disc: 0.06,      // NPV 折现率
    emcShare: 0.2,
    avail: 0.95,     // 系统可用率（检修、调度偏差）
  };

  const SHIFTS = {
    s1: { id: 's1', name: '单班', sub: '8:00–17:00', hours: H(8, 17), days: 300 },
    s2: { id: 's2', name: '两班', sub: '8:00–24:00', hours: H(8, 24), days: 310 },
    s3: { id: 's3', name: '三班', sub: '24 小时连续', hours: H(0, 24), days: 330 },
  };

  const PERIOD = { s: '尖峰', p: '高峰', f: '平段', v: '低谷', d: '深谷' };

  // 示例电价（元/kWh，1–10kV 工商业，含输配电价与基金附加的近似值），以当地实际为准
  const REGIONS = [
    { id: 'suzhou', prov: '江苏', city: '苏州', tou: 'vvvvvvvvpppffffffpppppff', price: { p: 1.083, f: 0.640, v: 0.286 },
      cycles: [{ chg: H(0, 8), dis: H(8, 11) }, { chg: H(11, 17), dis: H(17, 22) }] },
    { id: 'ningbo', prov: '浙江', city: '宁波', tou: 'vvvvvvvvpssvvppsspppppvv', price: { s: 1.162, p: 0.968, v: 0.376 },
      cycles: [{ chg: H(0, 8), dis: H(8, 11) }, { chg: H(11, 13), dis: H(13, 17) }] },
    { id: 'dongguan', prov: '广东', city: '东莞', tou: 'vvvvvvvvffpsffpssppfffff', price: { s: 1.262, p: 1.118, f: 0.664, v: 0.271 },
      cycles: [{ chg: H(0, 8), dis: H(10, 12) }, { chg: H(12, 14), dis: H(14, 19) }] },
    { id: 'shanghai', prov: '上海', city: '上海', tou: 'vvvvvvffpppfffffffpppfvv', price: { p: 1.046, f: 0.631, v: 0.298 },
      cycles: [{ chg: H(0, 6), dis: H(8, 11) }, { chg: H(11, 18), dis: H(18, 21) }] },
    { id: 'qingdao', prov: '山东', city: '青岛', tou: 'vvvvvvfffffdddffpssspp' + 'ff', price: { s: 1.176, p: 0.982, f: 0.618, v: 0.331, d: 0.238 },
      cycles: [{ chg: H(11, 14), dis: H(16, 22) }, { chg: H(0, 6), dis: H(6, 11) }] },
    { id: 'hefei', prov: '安徽', city: '合肥', tou: 'vvvvvvvvfpppvvvfppsssp' + 'ff', price: { s: 1.126, p: 0.958, f: 0.612, v: 0.338 },
      cycles: [{ chg: H(0, 8), dis: H(9, 12) }, { chg: H(12, 15), dis: H(16, 22) }] },
    { id: 'wuhan', prov: '湖北', city: '武汉', tou: 'vvvvvvvfffffffffppppsspv', price: { s: 1.296, p: 1.061, f: 0.652, v: 0.312 },
      cycles: [{ chg: [23, ...H(0, 7)], dis: H(16, 23) }] },
    { id: 'chongqing', prov: '重庆', city: '重庆', tou: 'vvvvvvvvfffpppfffpppppff', price: { p: 0.962, f: 0.598, v: 0.301 },
      cycles: [{ chg: H(0, 8), dis: H(11, 14) }, { chg: H(14, 17), dis: H(17, 22) }] },
  ];

  const TRANSFORMERS = [315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300];

  const region = id => REGIONS.find(r => r.id === id) || REGIONS[0];
  const priceAt = (r, h) => r.price[r.tou[h]];
  const spread = r => { const ps = Object.values(r.price); return Math.max(...ps) - Math.min(...ps); };

  function loadProfile(monthly, shift) {
    const s = SHIFTS[shift];
    const daily = monthly / (s.days / 12);
    const H_ = s.hours.length;
    const L = daily / (H_ + A.base * (24 - H_));
    const load = Array.from({ length: 24 }, (_, h) => (s.hours.includes(h) ? L : L * A.base));
    return { L, load, daily };
  }

  // 单日逐小时调度：按价格排序，便宜时段充、贵时段放；受柜体功率、变压器余量、同时段负荷约束
  function simulateDay(inp, model, n, capFactor = 1) {
    const r = region(inp.region), m = MODELS[model];
    const { load, L } = loadProfile(inp.monthly, inp.shift);
    const mean = Object.values(r.price).reduce((a, b) => a + b, 0) / Object.keys(r.price).length;
    const priceAt = (r_, h) => { const p = r_.price[r_.tou[h]]; return inp.adj ? mean + (p - mean) * inp.adj : p; };
    const P = n * m.kw;
    const usable = n * m.kwh * A.dod * capFactor;
    const tCap = inp.kva * A.tLimit;
    const batt = new Array(24).fill(0);
    let rev = 0, eIn = 0, eOut = 0, chgCost = 0, disValue = 0;
    const cyc = [];
    for (const c of r.cycles) {
      const chg = [...c.chg].sort((a, b) => priceAt(r, a) - priceAt(r, b));
      const head = h => Math.max(0, Math.min(P, tCap - load[h]));
      const inMax = chg.reduce((s, h) => s + head(h), 0);
      let remain = Math.min(usable, inMax * A.eta);
      const dis = [...c.dis].sort((a, b) => priceAt(r, b) - priceAt(r, a));
      let D = 0, val = 0;
      for (const h of dis) {
        if (remain <= 0.01) break;
        const e = Math.min(P, load[h] * A.absorb, remain);
        if (e <= 0) continue;
        batt[h] -= e; D += e; remain -= e; val += e * priceAt(r, h);
      }
      let need = D / A.eta, C = 0, cost = 0;
      for (const h of chg) {
        if (need <= 0.01) break;
        const e = Math.min(head(h), need);
        batt[h] += e; C += e; need -= e; cost += e * priceAt(r, h);
      }
      cyc.push({ dis: D, chg: C, value: val, cost, rev: val - cost });
      rev += val - cost; eIn += C; eOut += D; chgCost += cost; disValue += val;
    }
    return { rev, eIn, eOut, chgCost, disValue, batt, load, L, P, usable, cycles: cyc, tCap };
  }

  function irr(cf) {
    const npv = r => cf.reduce((s, v, i) => s + v / Math.pow(1 + r, i), 0);
    let lo = -0.9, hi = 3;
    if (npv(lo) * npv(hi) > 0) return null;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (npv(lo) * npv(mid) <= 0) hi = mid; else lo = mid;
    }
    return (lo + hi) / 2;
  }

  function payback(cf) {
    let cum = cf[0];
    if (cum >= 0) return 0;
    for (let i = 1; i < cf.length; i++) {
      const prev = cum; cum += cf[i];
      if (cum >= 0) return i - 1 + (-prev / cf[i]);
    }
    return null;
  }

  function finance(inp, model, n, share) {
    const m = MODELS[model], s = SHIFTS[inp.shift];
    share = share == null ? A.emcShare : share;
    const kwh = n * m.kwh;
    const capex = kwh * 1000 * m.price;
    const om = capex * A.om;
    const years = [];
    const day1 = simulateDay(inp, model, n, 1);
    for (let y = 1; y <= A.years; y++) {
      const f = Math.pow(1 - A.deg, y - 1);
      const d = y === 1 ? day1 : simulateDay(inp, model, n, f);
      const gross = d.rev * s.days * A.avail;
      years.push({ y, cap: f, gross, om, net: gross - om, emc: gross * share, eOut: d.eOut * s.days * A.avail });
    }
    const cfBuy = [-capex, ...years.map(x => x.net)];
    const cfEmc = [0, ...years.map(x => x.emc)];
    const cum = cf => cf.reduce((a, v, i) => (a.push((a[i - 1] || 0) + v), a), []);
    const npv = cfBuy.reduce((s_, v, i) => s_ + v / Math.pow(1 + A.disc, i), 0);
    return {
      model, n, kwh, kw: n * m.kw, capex, om, share, years, day: day1,
      buy: { cf: cfBuy, cum: cum(cfBuy), payback: payback(cfBuy), irr: irr(cfBuy), total: cfBuy.reduce((a, b) => a + b, 0), year1: years[0].net },
      emc: { cf: cfEmc, cum: cum(cfEmc), total: cfEmc.reduce((a, b) => a + b, 0), year1: years[0].emc },
      npv,
    };
  }

  function quickNpv(inp, model, n) {
    const m = MODELS[model], s = SHIFTS[inp.shift];
    const capex = n * m.kwh * 1000 * m.price;
    const d = simulateDay(inp, model, n, 1);
    let v = -capex;
    for (let y = 1; y <= A.years; y++) {
      v += (d.rev * s.days * A.avail * Math.pow(1 - A.deg * 0.6, y - 1) - capex * A.om) / Math.pow(1 + A.disc, y);
    }
    return v;
  }

  function recommend(inp) {
    const cands = [];
    for (const model of ['C215', 'C261']) {
      for (let n = 1; n <= 40; n++) cands.push({ model, n, kwh: n * MODELS[model].kwh, npv: quickNpv(inp, model, n) });
    }
    const best = Math.max(...cands.map(c => c.npv));
    if (best <= 0) return { model: 'C215', n: 1, weak: true };
    const ok = cands.filter(c => c.npv >= best * 0.9).sort((a, b) => a.kwh - b.kwh);
    return { model: ok[0].model, n: ok[0].n, weak: false };
  }

  function autoKva(monthly, shift) {
    const { L } = loadProfile(monthly, shift);
    return TRANSFORMERS.find(t => t * 0.6 >= L) || TRANSFORMERS[TRANSFORMERS.length - 1];
  }

  const fmt = {
    wan: (v, d = 1) => (v / 1e4).toLocaleString('zh-CN', { minimumFractionDigits: d, maximumFractionDigits: d }),
    int: v => Math.round(v).toLocaleString('zh-CN'),
    yuan: v => '¥' + Math.round(v).toLocaleString('zh-CN'),
    pct: (v, d = 1) => (v * 100).toFixed(d) + '%',
    yr: v => (v == null ? '> 10' : v.toFixed(1)),
    hh: h => String(h).padStart(2, '0') + ':00',
  };

  function animateNum(el, to, opt = {}) {
    const from = el._v == null ? 0 : el._v;
    const dur = opt.dur || 700, f = opt.format || (v => v.toFixed(1));
    const t0 = performance.now();
    cancelAnimationFrame(el._raf);
    const step = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      const v = from + (to - from) * e;
      el.textContent = f(v);
      if (k < 1) el._raf = requestAnimationFrame(step); else el._v = to;
    };
    el._raf = requestAnimationFrame(step);
  }

  // 24 小时调度图：上方琥珀=放电，下方靛蓝=充电，背景色带=电价时段
  function dayChart(sim, r, o = {}) {
    const W = o.w || 640, Hh = o.h || 240, dark = !!o.dark;
    const padL = o.padL == null ? 34 : o.padL, padR = 8, top = 30, bot = 22;
    const cw = (W - padL - padR) / 24, mid = top + (Hh - top - bot) / 2, half = (Hh - top - bot) / 2 - 4;
    const mx = Math.max(1, ...sim.batt.map(Math.abs));
    const col = { v: '#5361FF', d: '#2E3AC4', f: dark ? '#4A505A' : '#C4C6CC', p: '#FFB54D', s: '#FF7A1A' };
    const tint = { v: 'rgba(83,97,255,.10)', d: 'rgba(46,58,196,.16)', f: 'rgba(128,128,128,.0)', p: 'rgba(255,154,31,.09)', s: 'rgba(255,122,26,.14)' };
    const txt = dark ? '#8E939B' : '#7A7C80', ax = dark ? '#3A404A' : '#CFCCC4';
    let s = `<svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="24 小时充放电计划" style="display:block;font-family:var(--fd)">`;
    for (let h = 0; h < 24; h++) {
      const x = padL + h * cw, p = r.tou[h];
      s += `<rect x="${x}" y="${top}" width="${cw}" height="${Hh - top - bot}" fill="${tint[p]}"/>`;
      s += `<rect x="${x + .5}" y="8" width="${cw - 1}" height="7" rx="2" fill="${col[p]}"/>`;
    }
    let lastP = null;
    for (let h = 0; h < 24; h++) {
      const p = r.tou[h];
      if (p !== lastP) {
        let e = h; while (e < 24 && r.tou[e] === p) e++;
        if ((e - h) * cw > 26) s += `<text x="${padL + h * cw + 2}" y="26" font-size="9.5" fill="${txt}">${r.price[p].toFixed(2)}</text>`;
        lastP = p;
      }
    }
    s += `<line x1="${padL}" x2="${W - padR}" y1="${mid}" y2="${mid}" stroke="${ax}"/>`;
    for (let h = 0; h < 24; h++) {
      const v = sim.batt[h]; if (Math.abs(v) < 0.5) continue;
      const bh = Math.abs(v) / mx * half, x = padL + h * cw + cw * 0.16, w = cw * 0.68;
      s += v < 0
        ? `<rect class="bar" x="${x}" y="${mid - bh}" width="${w}" height="${bh}" rx="2" fill="#FF9A1F"/>`
        : `<rect class="bar" x="${x}" y="${mid}" width="${w}" height="${bh}" rx="2" fill="#5361FF"/>`;
    }
    for (let h = 0; h <= 24; h += 6) s += `<text x="${padL + h * cw}" y="${Hh - 6}" font-size="10" fill="${txt}" text-anchor="${h === 0 ? 'start' : h === 24 ? 'end' : 'middle'}">${String(h).padStart(2, '0')}:00</text>`;
    if (padL > 20) {
      s += `<text x="0" y="${mid - half + 10}" font-size="10" fill="#C96F00">放电</text>`;
      s += `<text x="0" y="${mid + half - 2}" font-size="10" fill="#5361FF">充电</text>`;
    }
    return s + '</svg>';
  }

  g.Kestrel = { dayChart, MODELS, A, SHIFTS, REGIONS, PERIOD, TRANSFORMERS, region, priceAt, spread, loadProfile, simulateDay, finance, recommend, autoKva, irr, payback, fmt, animateNum };
})(window);
