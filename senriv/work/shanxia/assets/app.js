/* 山下烘焙 会员小程序 · interactive prototype */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (n, s = 22, w = 1.7) => SX.icon(n, s, w);
  const C = SX.C;
  const qs = new URLSearchParams(location.search);
  const EMBED = qs.has('embed');
  const IMG = 'img/';

  /* ---------------- data ---------------- */
  const NOW = { h: 15, m: 12 };
  const nowStr = `${NOW.h}:${String(NOW.m).padStart(2, '0')}`;
  const addMin = (min) => { const t = NOW.h * 60 + NOW.m + min; return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };

  const STORES = [
    ['麓山南路店', 320, '岳麓区麓山南路 186 号（湖南师大东门对面）', '1 号店 · 2016'],
    ['阜埠河店', 1100, '岳麓区阜埠河路 77 号'],
    ['桃子湖店', 1600, '岳麓区桃子湖路 12 号'],
    ['观沙岭店', 3900, '岳麓区茶子山中路 318 号'],
    ['五一广场店', 4300, '芙蓉区五一大道 389 号地铁站 C 口'],
    ['黄兴南路店', 4800, '天心区黄兴南路步行街 66 号'],
    ['侯家塘店', 5600, '天心区芙蓉中路三段 520 号'],
    ['梅溪湖店', 6200, '岳麓区梅溪湖路 1099 号'],
    ['东塘店', 6900, '雨花区韶山北路 211 号'],
    ['洋湖店', 7400, '岳麓区洋湖大道 300 号'],
    ['德思勤店', 8800, '雨花区湘府中路 18 号'],
    ['雨花亭店', 9100, '雨花区劳动东路 139 号'],
    ['月湖店', 9700, '开福区月湖街道鸭子铺路 9 号'],
    ['四方坪店', 10600, '开福区东二环三段 282 号'],
    ['高桥店', 11200, '雨花区高桥大市场东门'],
    ['坪塘店', 13800, '岳麓区坪塘大道 455 号'],
    ['望城店', 21500, '望城区郭亮中路 88 号'],
    ['星沙店', 23400, '长沙县星沙大道 1588 号']
  ].map(([name, dist, addr, tag], i) => ({ id: i, name, dist, addr, tag }));
  const fmtDist = (m) => (m < 1000 ? `${m}m` : `${(m / 1000).toFixed(1)}km`);

  const P = {
    salt: { n: '海盐黄油卷', d: '2 只装 · 发酵黄油 · 每天 4 炉', p: 12, img: 'p-salt-roll', tags: [['15:30 出炉', 'butter']], heat: 1 },
    croissant: { n: '法式黄油可颂', d: '法国发酵黄油 · 27 层手工开酥', p: 14, img: 'p-croissant', tags: [['15:30 出炉', 'butter']], heat: 1 },
    rousong: { n: '肉松小贝', d: '2 只装 · 门店现打沙拉酱', p: 16, img: 'p-rousong', tags: [['门店销冠', 'red']] },
    eggtart: { n: '葡式蛋挞', d: '3 只装 · 焦糖脆面 · 17:30 出炉', p: 18, img: 'p-eggtart', tags: [], heat: 1 },
    baguette: { n: '传统法棍', d: '24 小时冷发酵 · 外脆里韧', p: 15, img: 'p-baguette', tags: [], slice: 1 },
    taro: { n: '芋泥麻薯包', d: '荔浦芋头 · 现打麻薯 · 拉丝', p: 16, img: 'p-taro', tags: [['新品', 'green']] },
    matcha: { n: '抹茶麻薯欧包', d: '宇治抹茶 · 减糖 30%', p: 18, img: 'p-matcha', tags: [['新品', 'green']] },
    cinnamon: { n: '锡兰肉桂卷', d: '冬季限定 · 香草糖霜', p: 15, img: 'p-cinnamon', tags: [['冬季限定', 'green']], heat: 1 },
    toast: { n: '山形生吐司', d: '整条约 450g · 可免费切片', p: 26, img: 'p-toast', tags: [['招牌', 'red']], slice: 1 },
    brownsugar: { n: '红糖吐司', d: '整条约 420g · 古法红糖', p: 24, img: 'p-brownsugar', tags: [], slice: 1 },
    walnut: { n: '全麦核桃欧包', d: '30% 全麦 · 核桃满满 · 低油', p: 28, img: 'p-walnut', tags: [['控糖可选', 'green']], slice: 1 },
    basque: { n: '巴斯克芝士', d: '切块 · 焦香微苦 · 需冷藏', p: 26, img: 'p-basque', tags: [] },
    tiramisu: { n: '提拉米苏杯', d: '马斯卡彭 · 意式浓缩 · 需冷藏', p: 22, img: 'p-tiramisu', tags: [] },
    latte: { n: '拿铁', d: '热 · 中杯 · 云南保山咖啡豆', p: 18, img: 'p-latte', tags: [] },
    milktea: { n: '桂花乌龙奶茶', d: '冰 · 少糖 · 湖南桂花', p: 16, img: 'p-milktea', tags: [['冬日特调', 'butter']] },
    teaset: { n: '下午茶双人套餐', d: '可颂 ×2 + 蛋挞 ×2 + 拿铁 ×2', p: 88, img: 'p-teaset', tags: [['比单点省 ¥20', 'red']] }
  };
  Object.entries(P).forEach(([k, v]) => { v.id = k; v.mp = Math.round(v.p * 0.9 * 10) / 10; });
  const CATS = [
    ['new', '今日新品', ['taro', 'matcha', 'cinnamon']],
    ['bread', '现烤面包', ['salt', 'croissant', 'rousong', 'eggtart', 'baguette']],
    ['toast', '吐司', ['toast', 'brownsugar']],
    ['euro', '欧包', ['walnut', 'matcha']],
    ['dessert', '甜点', ['basque', 'tiramisu']],
    ['drink', '饮品', ['latte', 'milktea']],
    ['set', '下午茶', ['teaset']]
  ];

  const SIZES = [
    { s: 4, ppl: '1–2 人', serve: '4 份', cm: 12, price: 98, scale: .6 },
    { s: 6, ppl: '3–5 人', serve: '6 份', cm: 15, price: 168, scale: .74 },
    { s: 8, ppl: '6–10 人', serve: '8–10 份', cm: 20, price: 238, scale: .88 },
    { s: 10, ppl: '10–14 人', serve: '12–14 份', cm: 25, price: 318, scale: 1 }
  ];
  const FLAVORS = [
    { id: 'strawberry', n: '草莓奶油', d: '丹东红颜草莓 · 动物奶油', add: 20, img: 'c-strawberry', tags: ['小朋友最爱', '当季'], kid: 3, choc: 0, low: 1, nut: 0, fruit: 3 },
    { id: 'chocolate', n: '黑巧树莓', d: '64% 黑巧 · 树莓夹心', add: 0, img: 'c-chocolate', tags: ['不腻', '成人口味'], kid: 2, choc: 3, low: 0, nut: 0, fruit: 1 },
    { id: 'mango', n: '芒果椰椰', d: '台农芒果 · 椰子脆片', add: 0, img: 'c-mango', tags: ['清爽', '奶油少'], kid: 3, choc: 0, low: 2, nut: 0, fruit: 3 },
    { id: 'earlgrey', n: '伯爵栗子', d: '伯爵红茶奶油 · 糖渍栗子', add: 10, img: 'c-earlgrey', tags: ['可做少糖', '长辈喜欢'], kid: 0, choc: 0, low: 3, nut: 1, fruit: 0 }
  ];
  const fl = (id) => FLAVORS.find(f => f.id === id);
  const sz = (s) => SIZES.find(x => x.s === s);
  const cakePrice = (s, f) => sz(s).price + fl(f).add;

  const LEVELS = [['麦粒', 'GRAIN', 0], ['麦穗', 'EAR', 800], ['麦田', 'FIELD', 2000], ['丰收', 'HARVEST', 5000]];
  const PROFILES = {
    old: { name: '小满', phone: '138****6624', lv: 2, growth: 1374, points: 1286, balance: 86.5, coupons: 3, bday: [1, 13], avg: 48, newbie: false },
    new: { name: '山下新朋友', phone: '138****6624', lv: 1, growth: 0, points: 0, balance: 0, coupons: 2, bday: null, avg: 0, newbie: true }
  };
  const REDEEM = [['croissant', 300], ['salt', 260], ['latte', 450], ['cake20', 800]];

  const DAYS = (() => {
    const out = []; const wk = '日一二三四五六'; const d0 = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + i);
      out.push({ i, m: d.getMonth() + 1, d: d.getDate(), w: i === 0 ? '今天' : i === 1 ? '明天' : '周' + wk[d.getDay()], date: d });
    }
    return out;
  })();
  const SLOTS = ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '18:30', '19:00', '19:30', '20:00'];
  const FULL = { 1: ['18:00', '18:30'], 3: ['18:00', '18:30', '19:00'], 4: ['17:00', '18:00'] };
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

  /* ---------------- state ---------------- */
  const S = {
    tab: 'home', stack: [], entry: 'loc', located: false, store: STORES[0], login: false, profile: null,
    cart: {}, pickup: 'now', slot: '16:30', slice: true, heat: true, pay: 'wx', newbieUsed: false,
    cake: { size: 6, flavor: 'strawberry', msg: '生日快乐', plaque: 'white', candle: 6, candleOn: true, day: 1, time: '17:00' },
    orders: [], ai: { msgs: [], ctx: {}, busy: false }, trialTaken: false, recharge: 300, orderSeq: 27
  };
  function setIdentity(mode) {
    S.login = mode === 'old'; S.profile = mode === 'old' ? { ...PROFILES.old } : null; S.newbieUsed = false;
    S.orders = mode === 'old' ? [
      { kind: 'history', date: '12月18日 周五 08:12', store: '麓山南路店', items: { salt: 1, latte: 1 }, paid: 27, state: '已完成' },
      { kind: 'history', date: '12月11日 周五 07:58', store: '麓山南路店', items: { toast: 1, croissant: 2 }, paid: 48.6, state: '已完成' },
      { kind: 'history', date: '12月04日 周五 18:40', store: '阜埠河店', items: { eggtart: 1, rousong: 1 }, paid: 30.6, state: '已完成' }
    ] : [];
    S.pay = 'wx';
  }
  setIdentity(qs.get('login') === '1' ? 'old' : 'guest');

  /* ---------------- helpers ---------------- */
  const yuan = (v, cls = '') => `<span class="price ${cls}"><small>¥</small>${(+v).toFixed(v % 1 ? 1 : 0).replace(/\.0$/, '')}</span>`;
  const money = (v) => (Math.round(v * 10) / 10).toFixed(Math.round(v * 10) % 10 ? 1 : 0);
  const cartCount = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
  const cartSum = (member = S.login) => Object.entries(S.cart).reduce((a, [k, q]) => a + (member ? P[k].mp : P[k].p) * q, 0);
  const cartSave = () => cartSum(false) - cartSum(true);
  const newbieOff = () => (S.profile && S.profile.newbie && !S.newbieUsed ? 5 : 0);
  const payTotal = () => Math.max(0, cartSum() - (S.login ? newbieOff() : 0));
  const lvName = (lv) => LEVELS[lv - 1][0];
  const daysToBday = (b) => {
    const t = new Date(); t.setHours(0, 0, 0, 0);
    let d = new Date(t.getFullYear(), b[0] - 1, b[1]); if (d < t) d = new Date(t.getFullYear() + 1, b[0] - 1, b[1]);
    return Math.round((d - t) / 864e5);
  };
  function toast(msg, ms = 1800, top = false) {
    const t = $('#toast'); t.innerHTML = msg; t.classList.toggle('top', top); t.classList.add('on');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), ms);
  }
  function plaqueHTML(msg, style, cls = '') {
    const len = [...(msg || '')].reduce((a, ch) => a + (/[\x00-\xff]/.test(ch) ? .55 : 1), 0);
    const fs = len <= 5 ? 19 : len <= 7 ? 17 : len <= 9 ? 14.5 : 12.5;
    return `<div class="plaque ${style === 'dark' ? 'dark' : ''} ${cls}"><span style="font-size:${fs}px">${esc(msg || ' ')}</span></div>`;
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- shell ---------------- */
  const TABS = [['home', '首页', 'home'], ['order', '点单', 'bag'], ['cake', '蛋糕', 'cake'], ['orders', '订单', 'receipt'], ['member', '我的', 'user']];
  const SUBS = ['checkout', 'pickup', 'ai', 'stores'];
  const app = $('#app');
  app.innerHTML = `
    <div class="island"></div>
    <div class="statusbar" id="sbar"><span class="num" style="font-family:var(--sans)">${nowStr}</span><span class="r">
      <svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1 4.4a9.9 9.9 0 0 1 14 0l-1.4 1.4a7.9 7.9 0 0 0-11.2 0z" fill="currentColor"/></svg>
      <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".45"/></svg></span></div>
    <div class="capsule" id="capsule"><span><svg width="20" height="6" viewBox="0 0 20 6"><circle cx="3" cy="3" r="2.3" fill="currentColor"/><circle cx="10" cy="3" r="2.8" fill="currentColor"/><circle cx="17" cy="3" r="2.3" fill="currentColor"/></svg></span><i></i><span><svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7.3" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="9" r="2.6" fill="currentColor"/></svg></span></div>
    <div class="pages">${[...TABS.map(t => t[0]), ...SUBS].map(p => `<section class="page ${SUBS.includes(p) ? 'sub' : 'has-tab'} ${p === 'ai' ? 'ai-page' : ''}" data-page="${p}"></section>`).join('')}</div>
    <nav class="tabbar" id="tabbar">${TABS.map(([k, l, i]) => `<button data-tab="${k}">${ic(i, 24, 1.6)}<span>${l}</span>${k === 'order' ? '<span class="bd" id="cartBadge" hidden></span>' : ''}</button>`).join('')}</nav>
    <div class="mask" id="mask"></div>
    <div class="sheet" id="sheet"></div>
    <div class="toast" id="toast"></div>
    <div class="home-ind"></div>`;
  const pageEl = (p) => $(`.page[data-page="${p}"]`, app);

  function navbar(title, { back = false, cls = '' } = {}) {
    return `<div class="navbar ${cls}">${back ? `<button class="bk" data-act="back" aria-label="返回">${ic('back', 24, 2)}</button>` : ''}<div class="t">${title}</div></div>`;
  }

  /* ---------------- pages ---------------- */
  const R = {};

  R.home = () => {
    const st = S.store; const pf = S.profile;
    const nextOven = toMin('15:30') - (NOW.h * 60 + NOW.m);
    const storeMeta = !S.located ? '无需登录，仅用于推荐离你最近的门店' :
      S.entry === 'scan' ? '扫的是本店桌贴码，已自动选好' : `距你 ${fmtDist(st.dist)} · 步行 ${Math.max(2, Math.round(st.dist / 75))} 分钟 · 营业至 22:00`;
    return `<div class="content" data-keep>
      <div class="home-top">
        <div class="home-brand">${SX.mark({ size: 30, sw: 7 })}${SX.wordCN({ height: 18, color: C.cocoa, sw: 10 })}</div>
        <button class="storebar card" data-act="stores" style="width:100%;text-align:left">
          ${ic('pin', 22, 1.8)}
          <div style="min-width:0"><div class="nm">${S.located ? st.name : '正在为你找最近的门店'} ${S.located ? `<span class="chip green">${S.entry === 'scan' ? '你在店内' : '营业中'}</span>` : '<span class="locating"><i></i><i></i><i></i></span>'}</div>
          <div class="mt">${storeMeta}</div></div>
          <span class="sw">切换${ic('right', 14, 2)}</span>
        </button>
      </div>
      <div class="hero">
        <img src="${IMG}hero-counter.jpg" alt="">
        <div class="tx"><div class="k">FRESH FROM THE OVEN</div><h2>下午第二炉<br>海盐黄油卷 15:30 出炉</h2></div>
        <div class="bk"><div class="cd">还有 <b>${nextOven}</b> 分钟<br><span style="opacity:.8">本店这炉 48 个</span></div>
          <button class="go" data-act="preorder">先订一份${ic('right', 14, 2.2)}</button></div>
      </div>
      <div class="qk">
        <button class="card big order" data-tab="order"><div class="t">到店点单</div><div class="s">排队时先下单<br>到柜台直接拿</div><span class="ico">${ic('bag', 24, 1.8)}</span></button>
        <button class="card big cake" data-tab="cake"><div class="t">蛋糕预订</div><div class="s">选口味、写祝福<br>6 寸最快 3 小时取</div><span class="ico">${ic('cake', 24, 1.8)}</span></button>
        <button class="card sm" data-go="ai"><span class="ico" style="background:var(--butter-l);color:#8A6412">${ic('spark', 20, 1.7)}</span><div><div class="t">AI 蛋糕顾问</div><div class="s">说一句话帮你挑</div></div></button>
        <button class="card sm" data-act="recharge"><span class="ico" style="background:var(--hill-l);color:var(--hill)">${ic('wallet', 20, 1.7)}</span><div><div class="t">储值有礼</div><div class="s">充 300 送 30</div></div></button>
      </div>
      ${S.login ? `<button class="mcard" data-tab="member" style="width:calc(100% - 32px);text-align:left">
          ${SX.illus.level(pf.lv, 38)}
          <div><div class="t">${lvName(pf.lv)}会员 · ${esc(pf.name)}</div><div class="s">${pf.newbie ? '新人券 ¥5 已放入卡包' : '明天周二会员日，面包 9 折'}</div></div>
          <div class="stats"><div><b>${pf.points.toLocaleString()}</b><span>积分</span></div><div><b>${money(pf.balance)}</b><span>余额</span></div><div><b>${pf.coupons}</b><span>券</span></div></div>
        </button>` : `<div class="mcard">
          ${SX.mark({ size: 38, fg: '#FFF6E9', sun: C.butter, sw: 7 })}
          <div><div class="t">加入山下会员</div><div class="s">面包 9 折 · 生日蛋糕减 ¥30</div></div>
          <button class="btn" data-act="login">一键加入</button>
        </div>`}
      <div class="sec"><div class="sec-h"><h4>今日新品</h4><button class="l" data-tab="order">全部${ic('right', 14, 2)}</button></div>
        <div class="hscroll">${['taro', 'matcha', 'cinnamon', 'salt', 'croissant'].map(k => pcard(k)).join('')}</div></div>
      <div class="sec"><div class="sec-h"><h4>今日出炉时间</h4><span class="s">${S.store.name} · 每炉约 40 分钟</span></div>
        <div class="card ovens">
          ${[['07:30', '山形生吐司 · 红糖吐司', '早餐炉', 'done'], ['11:00', '全麦核桃欧包 · 传统法棍', '午间炉', 'done'], ['15:30', '海盐黄油卷 · 法式黄油可颂', '下午第二炉', 'next'], ['17:30', '葡式蛋挞 · 锡兰肉桂卷', '下班炉', '']].map(([t, n, s, c]) => `
            <div class="oven-row ${c}"><span class="tm">${t}</span><span class="nm">${n}<small>${s}${c === 'done' ? ' · 已出炉' : ''}</small></span>
            ${c === 'next' ? `<button class="btn sm ghost" data-act="remind">提醒我</button>` : c === 'done' ? `<span class="chip">在售</span>` : `<span class="muted" style="font-size:12px">待出炉</span>`}</div>`).join('')}
        </div></div>
      <div class="foot-mark">${SX.illus.store(220)}<div style="margin-top:8px">山下烘焙 · 长沙 18 家社区门店 · 2016 年至今</div>Concept project by SENRIV 思洄 · 虚构客户，仅作作品展示</div>
    </div>`;
  };
  function pcard(k) {
    const p = P[k]; const t = p.tags[0];
    return `<div class="card pcard"><div class="im"><img src="${IMG}${p.img}.jpg" alt="" loading="lazy">${t ? `<span class="chip ${t[1]}">${t[0]}</span>` : ''}</div>
      <div class="bd"><div class="n">${p.n}</div><div class="ft"><div>${yuan(S.login ? p.mp : p.p)}${S.login ? '' : `<div class="mprice">会员 ¥${p.mp}</div>`}</div>${addCtl(k)}</div></div></div>`;
  }
  function addCtl(k) {
    const q = S.cart[k] || 0;
    if (!q) return `<button class="addb" data-act="add" data-id="${k}" aria-label="加入">${ic('plus', 18, 2.4)}</button>`;
    return `<span class="stepper"><button class="addb o" data-act="sub" data-id="${k}">${ic('minus', 18, 2.4)}</button><span class="q">${q}</span><button class="addb" data-act="add" data-id="${k}">${ic('plus', 18, 2.4)}</button></span>`;
  }

  function steps3(cur) {
    const L = ['选好面包', '确认取货时间', '到店取'];
    return `<div class="steps3">${L.map((l, i) => `${i ? '<span class="ln"></span>' : ''}<span class="st ${i + 1 < cur ? 'done' : i + 1 === cur ? 'on' : ''}"><i>${i + 1 < cur ? '✓' : i + 1}</i>${l}</span>`).join('')}</div>`;
  }

  R.order = () => {
    const st = S.store;
    return `${navbar('点单')}
      <div class="ord-head">
        <button class="card ord-store" data-act="stores" style="width:100%;text-align:left">${ic('pin', 20, 1.8)}<div style="min-width:0"><div class="nm">${st.name}</div><div class="mt">${S.entry === 'scan' ? '你在店内' : `距你 ${fmtDist(st.dist)}`} · 现在下单约 ${addMin(8)} 可取</div></div>
          <span class="mode"><span class="on">到店自提</span><span>堂食</span></span></button>
        ${steps3(1)}
      </div>
      <div class="ord-body">
        <div class="cats" id="cats">${CATS.map(([k, l], i) => `<button data-act="cat" data-cat="${k}" class="${i ? '' : 'on'}">${l}<span class="c" data-catc="${k}" hidden></span></button>`).join('')}</div>
        <div class="plist" id="plist" data-keep>${CATS.map(([k, l, ids]) => `<h6 id="cat-${k}">${l}<span>${{ new: '本周上新', bread: '每天 4 炉', toast: '支持免费切片', euro: '低糖少油', dessert: '冷藏柜现取', drink: '可与面包一起取', set: '2 人份' }[k]}</span></h6>${ids.map(prow).join('')}`).join('')}
          <div style="height:40px"></div></div>
      </div>
      <div class="cartbar" id="cartbar"></div>`;
  };
  function prow(k) {
    const p = P[k];
    return `<div class="prow"><div class="im"><img src="${IMG}${p.img}.jpg" alt="" loading="lazy"></div><div class="bd">
      <div class="n">${p.n}</div><div class="d">${p.d}</div>
      ${p.tags.length ? `<div class="tg">${p.tags.map(t => `<span class="chip ${t[1]}">${t[0]}</span>`).join('')}</div>` : ''}
      <div class="ft"><div>${S.login ? `${yuan(p.mp)} <s class="muted" style="font-size:11px">¥${p.p}</s>` : `${yuan(p.p)}<div class="mprice">会员 ¥${p.mp}</div>`}</div><span data-ctl="${k}">${addCtl(k)}</span></div></div></div>`;
  }
  function paintCartbar() {
    const cb = $('#cartbar'); if (!cb) return;
    const n = cartCount();
    cb.className = 'cartbar' + (n ? '' : ' empty');
    cb.innerHTML = `<button class="bag" data-act="cartsheet">${ic('bag', 22, 1.8)}${n ? `<span class="n">${n}</span>` : ''}</button>
      <div class="sum">${n ? `<b>¥${money(cartSum())}</b><small>${S.login ? `会员价已省 ¥${money(cartSave())}` : `付款时一键登录，会员价再省 ¥${money(cartSave())}`}</small>` : `<b style="font-size:15px;font-family:var(--sans)">还没选面包</b><small>不用登录，先逛逛</small>`}</div>
      <button class="go" data-act="checkout">选好了</button>`;
  }
  function refreshCart(bumpId) {
    $$('[data-ctl]', app).forEach(el => { el.innerHTML = addCtl(el.dataset.ctl); });
    $$('.pcard .ft', app).forEach(el => { const b = el.querySelector('[data-id]'); if (b) el.lastElementChild.outerHTML = addCtl(b.dataset.id); });
    paintCartbar();
    CATS.forEach(([k, , ids]) => { const el = $(`[data-catc="${k}"]`, app); if (!el) return; const c = ids.reduce((a, id) => a + (S.cart[id] || 0), 0); el.hidden = !c; el.textContent = c; });
    const bd = $('#cartBadge'); const n = cartCount(); bd.hidden = !n; bd.textContent = n;
    if (bumpId) { const cb = $('#cartbar'); if (cb) { cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); } }
    if (S.tab === 'home' && !S.stack.length) {/* keep home stable */}
  }

  R.checkout = () => {
    const st = S.store; const items = Object.entries(S.cart);
    const hasSlice = items.some(([k]) => P[k].slice); const hasHeat = items.some(([k]) => P[k].heat);
    const pickLbl = { now: ['现在就取', `约 ${addMin(8)} 可取`], batch: ['等这炉出炉', '15:30 热乎的'], later: ['晚点再来', '选个时间'] };
    const sub = cartSum(false), save = cartSave(), nb = S.login ? newbieOff() : 0;
    const bal = S.profile ? S.profile.balance : 0; const total = payTotal();
    return `${navbar('确认取货', { back: true })}
      <div class="content" data-keep>
        <div style="padding:0 16px">${steps3(2)}</div>
        <div class="card ck-sec" style="display:flex;align-items:center;gap:12px">
          <span style="width:40px;height:40px;border-radius:12px;background:var(--oak-l);color:var(--crust);display:flex;align-items:center;justify-content:center;flex:none">${ic('store', 22, 1.7)}</span>
          <div style="min-width:0;flex:1"><div style="font-weight:700;font-size:15px">${st.name} · 到店自提</div><div class="muted" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${st.addr}</div></div>
          <button data-act="stores" class="muted" style="font-size:12.5px;flex:none">更换</button>
        </div>
        <div class="card ck-sec"><h5>什么时候来取<span>到店报取餐码即可</span></h5>
          <div class="pick">${Object.entries(pickLbl).map(([k, [b, s]]) => `<button data-act="pick" data-v="${k}" class="${S.pickup === k ? 'on' : ''}"><b>${b}</b><span>${s}</span></button>`).join('')}</div>
          ${S.pickup === 'later' ? `<div class="slots">${['16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '20:00', '21:00'].map(t => `<button data-act="slot" data-v="${t}" class="${S.slot === t ? 'on' : ''}">${t}</button>`).join('')}</div>` : ''}
        </div>
        <div class="card ck-sec"><h5>已选 ${cartCount()} 件<button class="l muted" data-act="back" style="font-size:12px">继续加${ic('right', 12, 2)}</button></h5>
          ${items.map(([k, q]) => `<div class="ck-item"><img src="${IMG}${P[k].img}.jpg" alt=""><div style="flex:1;min-width:0"><div class="n">${P[k].n}</div><div class="o">${P[k].d.split(' · ')[0]}</div></div><span class="muted" style="font-size:13px">×${q}</span>${yuan((S.login ? P[k].mp : P[k].p) * q)}</div>`).join('')}
          ${hasSlice ? `<div class="ck-line" style="border-top:.5px solid var(--line);margin-top:6px;padding-top:12px"><span>${ic('knife', 16, 1.7)} 吐司帮我切片 <span class="muted" style="font-size:12px">免费 · 约 1.5cm</span></span><button class="toggle ${S.slice ? 'on' : ''}" data-act="tg" data-v="slice"></button></div>` : ''}
          ${hasHeat ? `<div class="ck-line" ${hasSlice ? '' : 'style="border-top:.5px solid var(--line);margin-top:6px;padding-top:12px"'}><span>${ic('fire', 16, 1.7)} 取餐时帮我加热 <span class="muted" style="font-size:12px">可颂、蛋挞更酥</span></span><button class="toggle ${S.heat ? 'on' : ''}" data-act="tg" data-v="heat"></button></div>` : ''}
        </div>
        <div class="card ck-sec">
          <div class="ck-line"><span>商品原价</span><span class="v">¥${money(sub)}</span></div>
          ${S.login ? `<div class="ck-line disc"><span>${lvName(S.profile.lv)}会员价 9 折</span><span class="v">-¥${money(save)}</span></div>
            ${nb ? `<div class="ck-line disc"><span>新人券</span><span class="v">-¥${nb}</span></div>` : ''}` :
            `<div class="ck-line"><span class="muted">会员价 -¥${money(save)} · 新人券 -¥5</span><span class="chip butter">支付时一键登录即享</span></div>`}
          ${S.login ? `<div class="paym" style="border-top:.5px solid var(--line);margin-top:6px;padding-top:4px">
            <button data-act="paym" data-v="wx" class="${S.pay === 'wx' ? 'on' : ''}"><span class="pi" style="background:#E6F7EE;color:var(--wx)">${ic('check', 18, 2.2)}</span>微信支付<span class="rd">${ic('check', 13, 3)}</span></button>
            <button data-act="paym" data-v="bal" class="${S.pay === 'bal' ? 'on' : ''}" ${bal < total ? 'style="opacity:.5"' : ''}><span class="pi" style="background:var(--oak-l);color:var(--crust)">${ic('wallet', 18, 1.8)}</span>储值余额 <span class="muted" style="font-size:12px">¥${money(bal)}${bal < total ? ' · 不足' : ''}</span><span class="rd">${ic('check', 13, 3)}</span></button>
          </div>` : ''}
        </div>
        <div class="hint">${ic('clock', 15, 1.8)}<span>${S.pickup === 'batch' ? '海盐卷、可颂会在 15:30 出炉后第一时间为你装袋，其余面包现在备好。' : S.pickup === 'later' ? `为你保留到 ${S.slot}，超过 30 分钟未取会通过服务通知提醒你。` : '门店已开始备货，到柜台报取餐码或手机尾号即可。'}</span></div>
        <div style="height:20px"></div>
      </div>
      <div class="botbar"><div class="tot"><b>¥${money(total)}</b><small>${S.login ? `已优惠 ¥${money(save + nb)}` : `登录后预计 ¥${money(cartSum(true) - 5)}`}</small></div>
        <button class="btn" data-act="pay" ${items.length ? '' : 'disabled'}>${S.login && S.pay === 'bal' ? '余额支付' : '微信支付'}</button></div>`;
  };

  R.pickup = () => {
    const o = S.orders.find(x => x.kind === 'bread' && x.active) || S.orders[0];
    if (!o) return navbar('取餐', { back: true }) + '<div class="empty">暂无进行中的订单</div>';
    const stage = o.stage || 1;
    const pf = S.profile; const next = LEVELS[pf.lv] || LEVELS[3];
    return `${navbar('取餐', { back: true })}
      <div class="content" data-keep>
        <div style="padding:0 16px">${steps3(3)}</div>
        <div class="card pk-hero">
          <div class="lb">取餐码 · ${o.store}</div>
          <div class="code">${o.code}</div>
          <div class="eta">${stage >= 3 ? '已经装好了，到柜台报取餐码即可' : `预计 <b>${o.eta}</b> 可取`}</div>
          <div class="progress"><span class="bar" style="width:${stage >= 3 ? 'calc(100% - 44px)' : stage === 2 ? 'calc(50% - 22px)' : '0'}"></span>
            ${['已下单', o.batch ? '等出炉' : '备货中', '可取餐'].map((l, i) => `<div class="p ${i + 1 < stage || (stage === 3 && i === 2) ? 'done' : i + 1 === stage ? 'now' : ''}"><i>${i + 1 < stage || (stage === 3 && i === 2) ? ic('check', 13, 3) : ''}</i>${l}</div>`).join('')}</div>
        </div>
        <div class="card ck-sec">${Object.entries(o.items).map(([k, q]) => `<div class="ck-item"><img src="${IMG}${P[k].img}.jpg" alt=""><div style="flex:1"><div class="n">${P[k].n}</div><div class="o">${o.opts || ''}</div></div><span class="muted">×${q}</span></div>`).join('')}
          <div class="ck-line" style="border-top:.5px solid var(--line);margin-top:6px;padding-top:10px"><span>实付</span><span class="v">¥${money(o.paid)}</span></div></div>
        <div class="card ck-sec" style="display:flex;gap:12px;align-items:center">
          ${SX.illus.level(pf.lv, 44)}
          <div style="flex:1"><div style="font-weight:700">本单 +${Math.round(o.paid)} 积分</div><div class="muted" style="font-size:12px">${pf.lv < 4 ? `再积累 ${next[2] - pf.growth} 成长值升级${next[0]}会员` : '你已是最高等级'}</div></div>
          <button class="btn sm ghost" data-tab="member">看权益</button></div>
        <div class="hint">${ic('chat', 15, 1.8)}<span>可取餐时会推送微信服务通知。不想排队？下次打开小程序，首页就是“再来一单”。</span></div>
      </div>`;
  };

  R.orders = () => {
    const act = S.orders.filter(o => o.active); const cakes = S.orders.filter(o => o.kind === 'cake');
    const hist = S.orders.filter(o => o.kind === 'history');
    if (!S.orders.length) return `${navbar('订单')}<div class="content"><div class="empty">${SX.illus.basket(150)}<div style="font-weight:700;color:var(--cocoa);font-size:16px">还没有订单</div><div style="margin:4px 0 16px">排队时扫码点单，到柜台直接取</div><button class="btn" data-tab="order">去点单</button></div></div>`;
    return `${navbar('订单')}
      <div class="content" data-keep>
        ${act.map(o => `<button class="card ord-card" data-go="pickup" style="display:block;width:calc(100% - 32px);text-align:left">
          <div class="hd"><b>${o.store} · 自提</b><span class="chip ${o.stage >= 3 ? 'green' : 'butter'}">${o.stage >= 3 ? '可取餐' : '备货中'}</span></div>
          <div class="row" style="justify-content:space-between;margin-top:8px"><div class="ims" style="margin:0">${Object.keys(o.items).map(k => `<img src="${IMG}${P[k].img}.jpg" alt="">`).join('')}</div><div style="text-align:right"><div class="muted" style="font-size:11px">取餐码</div><div class="num" style="font-size:28px;font-weight:700;line-height:1">${o.code}</div></div></div></button>`).join('')}
        ${cakes.map(o => `<div class="card ord-card"><div class="hd"><b>生日蛋糕预订 · ${o.store}</b><span class="chip red">待取货</span></div>
          <div class="row" style="gap:12px;margin:10px 0"><img src="${IMG}${fl(o.flavor).img}.jpg" style="width:56px;height:56px;border-radius:50%;object-fit:cover"><div><div style="font-weight:700">${o.size} 寸 · ${fl(o.flavor).n}</div><div class="muted" style="font-size:12px">“${esc(o.msg)}”${o.candle ? ` · 数字蜡烛 ${o.candle}` : ''}</div></div></div>
          <div class="ft"><span>${o.when} 取</span><span>预订号 ${o.no}</span></div></div>`).join('')}
        ${hist.length ? `<div class="sec" style="margin-top:18px"><div class="sec-h"><h4>常买</h4><span class="s">平均每周来 1 次</span></div></div>` : ''}
        ${hist.map((o, i) => `<div class="card ord-card"><div class="hd"><span class="muted">${o.date}</span><span class="muted">${o.state}</span></div>
          <div class="ims">${Object.keys(o.items).map(k => `<img src="${IMG}${P[k].img}.jpg" alt="">`).join('')}</div>
          <div class="ft"><span>${o.store} · ${Object.entries(o.items).map(([k, q]) => `${P[k].n}×${q}`).join('、')}</span><button class="btn sm" data-act="again" data-i="${S.orders.indexOf(o)}">再来一单</button></div></div>`).join('')}
        <div style="height:20px"></div>
      </div>`;
  };

  R.stores = () => `${navbar('选择门店', { back: true })}
    <div style="padding:0 16px 10px"><div class="msg-in" style="height:40px">${ic('search', 18, 1.8)}<input placeholder="搜索门店、地址" disabled></div>
      <div class="muted" style="font-size:12px;margin-top:8px">长沙 18 家门店 · 按离你的距离排序</div></div>
    <div class="content" data-keep><div class="card" style="margin:0 16px 20px">
      ${STORES.map(s => `<button class="st-row ${S.store.id === s.id ? 'on' : ''}" data-act="pickstore" data-id="${s.id}">
        <div style="min-width:0"><div class="n">${s.name}${s.tag ? `<span class="chip">${s.tag}</span>` : ''}${S.store.id === s.id ? ic('check', 16, 2.4) : ''}</div><div class="a">${s.addr}</div><div class="a">07:30–22:00 · ${s.id % 5 === 2 ? '当前排队较多' : '当前不用排队'}</div></div>
        <div class="d"><b>${fmtDist(s.dist)}</b>${ic('nav', 15, 1.8)}</div></button>`).join('')}
    </div></div>`;

  R.cake = () => {
    const c = S.cake;
    return `${navbar('蛋糕预订')}
      <div class="content" data-keep id="cakeContent">
        <div class="ck-prev" id="ckPrev"></div>
        <button class="ck-ai" data-go="ai">${SX.illus.advisor(36)}<div style="flex:1"><div class="t">不知道选哪款？问问 AI 蛋糕顾问</div><div class="s">说“给 6 岁女儿过生日、8 个人”就行</div></div>${ic('right', 16, 2)}</button>
        <div class="sec"><div class="sec-h"><h4>选尺寸</h4><span class="s">按人数选，不用记“寸”</span></div>
          <div class="sizes" id="sizes"></div></div>
        <div class="sec"><div class="sec-h"><h4>选口味</h4><span class="s">均为动物奶油</span></div>
          <div class="flavors" id="flavors"></div></div>
        <div class="sec"><div class="sec-h"><h4>写祝福语</h4><span class="s">会写在巧克力牌上</span></div>
          <div class="plq-strip" id="plqStrip"></div>
          <div class="msg-in">${ic('heart', 18, 1.7)}<input id="msgIn" maxlength="12" value="${esc(c.msg)}" placeholder="例如：小满 6 岁生日快乐"><span class="cnt" id="msgCnt">${[...c.msg].length}/12</span></div>
          <div class="qchips">${['生日快乐', '宝贝 6 岁啦', '妈妈生日快乐', '纪念日快乐', 'Happy Birthday'].map(t => `<button data-act="msgchip" data-v="${t}">${t}</button>`).join('')}</div>
          <div class="card" style="margin-top:12px;padding:2px 14px">
            <div class="optrow"><div class="l"><b>巧克力牌</b><span>白巧牌配深色字，黑巧牌配奶油字</span></div><div class="pseg" id="plq">${[['white', '白巧'], ['dark', '黑巧']].map(([k, l]) => `<button data-act="plaque" data-v="${k}" class="${c.plaque === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
            <div class="optrow"><div class="l"><b>数字蜡烛</b><span>免费 · 另送普通蜡烛 1 包</span></div><div class="stepper" id="cdl"></div></div>
            <div class="optrow"><div class="l"><b>餐具</b><span>按尺寸免费附送</span></div><span style="font-size:13px;font-weight:600" id="ware"></span></div>
          </div></div>
        <div class="sec"><div class="sec-h"><h4>取货门店与时间</h4></div>
          <button class="card ck-store" data-act="stores" style="width:100%;text-align:left">${ic('store', 20, 1.7)}<div style="flex:1;min-width:0"><div style="font-weight:700">${S.store.name}</div><div class="muted" style="font-size:12px">${S.store.addr}</div></div><span class="muted" style="font-size:12.5px;flex:none">更换${ic('right', 12, 2)}</span></button>
          <div class="days" id="days" style="margin-top:10px"></div>
          <div class="slots" id="cslots"></div>
          <div class="hint" style="margin:10px 0 0">${ic('clock', 15, 1.8)}<span>6 寸及以下当天最快 3 小时可取；8 寸及以上需提前 1 天。取货前 2 小时会提醒你。</span></div>
        </div>
        <div style="height:24px"></div>
      </div>
      <div class="botbar" style="padding-bottom:10px" id="cakeBar"></div>`;
  };
  function paintCake(parts = 'all') {
    const c = S.cake; const f = fl(c.flavor); const s = sz(c.size);
    const all = parts === 'all';
    const prev = $('#ckPrev');
    if (prev && (all || parts.includes('prev'))) {
      prev.innerHTML = `<div class="bg"></div><div class="cake" style="transform:scale(${s.scale})"><img src="${IMG}${f.img}.jpg" alt="">${plaqueHTML(c.msg, c.plaque, 'typing-off')}</div>
        <div class="lbl"><span class="chip">${c.size} 寸 · 直径 ${s.cm}cm</span><span class="chip">${s.ppl} · ${s.serve}</span></div>
        ${c.candleOn ? `<div class="cdl"><span class="chip dark" style="height:26px;padding:0 10px;font-size:12px">${ic('candle', 14, 1.8)} 数字蜡烛 ${c.candle}</span></div>` : ''}`;
    }
    const strip = $('#plqStrip');
    if (strip && (all || parts.includes('prev'))) {
      const typing = strip.querySelector('.plaque.typing');
      strip.style.backgroundImage = `url(${IMG}${f.img}.jpg)`;
      strip.innerHTML = `<span class="chip">牌面预览</span>${plaqueHTML(c.msg, c.plaque, typing ? 'typing' : '')}`;
    }
    if (all || parts.includes('opts')) {
      const el = $('#sizes'); if (el) el.innerHTML = SIZES.map(x => `<button data-act="size" data-v="${x.s}" class="${c.size === x.s ? 'on' : ''}"><span class="o" style="width:${18 + x.s * 2.6}px;height:${18 + x.s * 2.6}px">${x.s}</span><b>${x.s} 寸</b><span>${x.ppl}</span><span class="num" style="color:var(--cocoa);font-weight:600">¥${x.price + f.add}</span></button>`).join('');
      const fe = $('#flavors'); if (fe) fe.innerHTML = FLAVORS.map(x => `<button data-act="flavor" data-v="${x.id}" class="${c.flavor === x.id ? 'on' : ''}"><img src="${IMG}${x.img}.jpg" alt=""><div style="min-width:0"><b>${x.n}</b><span>${x.d}</span><span style="color:var(--crust);font-weight:600;margin-top:2px">${x.tags[0]}${x.add ? ` · +¥${x.add}` : ''}</span></div></button>`).join('');
      const cd = $('#cdl'); if (cd) cd.innerHTML = c.candleOn ? `<button class="addb o" data-act="cdl" data-v="-1">${ic('minus', 16, 2.4)}</button><span class="q">${c.candle}</span><button class="addb" data-act="cdl" data-v="1">${ic('plus', 16, 2.4)}</button><button class="muted" style="font-size:12px;margin-left:4px" data-act="cdloff">不要</button>` : `<button class="btn sm ghost" data-act="cdlon">加数字蜡烛</button>`;
      const w = $('#ware'); if (w) w.textContent = `${{ 4: 4, 6: 6, 8: 10, 10: 14 }[c.size]} 套刀叉盘`;
      const pq = $('#plq'); if (pq) $$('button', pq).forEach(b => b.classList.toggle('on', b.dataset.v === c.plaque));
      const de = $('#days');
      if (de) {
        if (c.size >= 8 && c.day === 0) c.day = 1;
        de.innerHTML = DAYS.map(d => { const dis = d.i === 0 && c.size >= 8; return `<button data-act="day" data-v="${d.i}" class="${c.day === d.i ? 'on' : ''}" ${dis ? 'disabled' : ''}><span>${d.w}</span><b>${d.m}/${d.d}</b>${dis ? '<span>需提前1天</span>' : ''}</button>`; }).join('');
      }
      const se = $('#cslots');
      if (se) {
        const earliest = c.day === 0 ? toMin(addMin(180)) : 0;
        const ok = (t) => toMin(t) >= earliest && !(FULL[c.day] || []).includes(t);
        if (!ok(c.time)) c.time = SLOTS.find(ok) || SLOTS[SLOTS.length - 1];
        se.innerHTML = SLOTS.map(t => { const full = (FULL[c.day] || []).includes(t); const early = toMin(t) < earliest; return `<button data-act="ctime" data-v="${t}" class="${c.time === t ? 'on' : ''}" ${full || early ? 'disabled' : ''}>${t}${full ? '<small style="font-family:var(--sans);font-size:10px;margin-left:3px">约满</small>' : ''}</button>`; }).join('');
        se.style.marginTop = '10px';
      }
    }
    const bar = $('#cakeBar');
    if (bar) {
      const price = cakePrice(c.size, c.flavor); const mem = S.login ? Math.round(price * .95) : price;
      const d = DAYS[c.day];
      bar.innerHTML = `<div class="tot"><b>¥${mem}</b><small>${d.w} ${d.m}/${d.d} ${c.time} · ${S.store.name}${S.login ? ' · 会员 95 折' : ''}</small></div><button class="btn" data-act="bookcake">提交预订</button>`;
    }
  }

  R.member = () => {
    if (!S.login) {
      return `<div class="content" data-keep><div class="mem-top" style="padding-bottom:16px">
        <div class="mem-user"><div class="avatar">${SX.illus.advisor(54)}</div><div><div class="n">你好，欢迎来山下</div><div class="p">登录后查看等级、积分和余额</div></div></div>
        <div class="guest-card"><h3>加入山下会员，每周都有理由回来</h3>
          <ul><li>${ic('wheat', 15)} 面包会员价 9 折</li><li>${ic('gift', 15)} 新人券 ¥5 立即可用</li><li>${ic('cake', 15)} 生日蛋糕立减 ¥30</li><li>${ic('wallet', 15)} 储值充 300 送 30</li></ul>
          <button class="btn block" data-act="login">微信一键加入</button></div></div>
        ${levelsIntro()}
        <div class="foot-mark">Concept project by SENRIV 思洄 · 虚构客户，仅作作品展示</div></div>`;
    }
    const pf = S.profile; const cur = LEVELS[pf.lv - 1]; const nxt = LEVELS[pf.lv];
    const segW = 100 / 3; const pct = nxt ? (pf.lv - 1) * segW + ((pf.growth - cur[2]) / (nxt[2] - cur[2])) * segW : 100;
    const bd = pf.bday ? daysToBday(pf.bday) : null;
    const R2 = 34, CIRC = 2 * Math.PI * R2;
    const perks = pf.newbie ? [
      ['ticket', '新人券 ¥5', '首单自动抵扣', S.newbieUsed ? '已使用' : '可用', S.newbieUsed, 'var(--butter-l)', '#8A6412'],
      ['wheat', '会员价 9 折', '面包每次自动生效，不用领券', '常驻', false, 'var(--oak-l)', 'var(--crust)'],
      ['gift', '生日特权', '填写生日后解锁 ¥30 蛋糕券', '待解锁', false, '#F8E0DA', 'var(--berry)'],
      ['coin', '消费累积分', '1 元 = 1 积分，可兑换面包', '常驻', false, 'var(--hill-l)', 'var(--hill)']
    ] : [
      ['wheat', '周二会员日', '面包 9 折，本月还剩 2 次：12/22、12/29', 'meter', false, 'var(--oak-l)', 'var(--crust)'],
      ['croissant', '新品试吃', S.trialTaken ? '已领取，到店出示会员码' : '每月 1 份，本月是芋泥麻薯包', S.trialTaken ? '已领取' : 'claim', S.trialTaken, 'var(--butter-l)', '#8A6412'],
      ['knife', '切片与加热', '吐司切片、可颂回烤，免费不限次', '常驻', false, 'var(--hill-l)', 'var(--hill)'],
      ['coin', '积分 1.2 倍', '麦穗会员专享，自动累计', '常驻', false, '#F8E0DA', 'var(--berry)']
    ];
    return `${navbar('', { cls: 'clear' }).replace('class="navbar clear"', 'class="navbar clear" style="position:absolute;left:0;right:0;top:0"')}
      <div class="content" data-keep>
      <div class="mem-top">
        <div class="mem-user"><div class="avatar">${SX.illus.advisor(54)}</div><div><div class="n">${esc(pf.name)}</div><div class="p">${pf.phone} · ${pf.newbie ? '今天加入' : '2019 年加入 · 第 7 个冬天'}</div></div>
          <button class="qr" data-act="memcode">${ic('qr', 26, 1.6)}会员码</button></div>
        <div class="lvcard">
          <div class="hd">${SX.illus.level(pf.lv, 34)}<div><div class="lv">${cur[0]}会员</div><div class="en">${cur[1]} MEMBER</div></div><button class="r" data-act="levels">等级权益${ic('right', 13, 2)}</button></div>
          <div class="track"><span class="ln"></span><span class="fl" style="width:calc((100% - 16px) * ${(pct / 100).toFixed(3)})"></span>
            ${LEVELS.map((l, i) => `<span class="nd ${i + 1 < pf.lv ? 'done' : i + 1 === pf.lv ? 'cur' : ''}" style="left:calc(8px + (100% - 16px) * ${i / 3})"><i></i>${l[0]}</span>`).join('')}</div>
          <div class="gap">${nxt ? `再积累 <b>${nxt[2] - pf.growth}</b> 成长值升级${nxt[0]}会员${pf.avg ? `，按你平均每次 ¥${pf.avg}，约再来 ${Math.ceil((nxt[2] - pf.growth) / pf.avg)} 次` : '，消费 1 元 = 1 成长值'}` : '已是最高等级'}</div>
        </div>
        <div class="card mstats"><button data-act="recharge"><b>${money(pf.balance)}</b><span>储值余额</span></button><button data-act="toPoints"><b>${pf.points.toLocaleString()}</b><span>积分</span></button><button data-act="coupons"><b>${pf.coupons}</b><span>优惠券</span></button></div>
      </div>
      <div class="sec">
        ${bd !== null ? `<div class="card bday">
          <div class="ring"><svg width="78" height="78" viewBox="0 0 78 78"><circle cx="39" cy="39" r="${R2}" fill="none" stroke="#F3E3DA" stroke-width="7"/><circle cx="39" cy="39" r="${R2}" fill="none" stroke="var(--berry)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${CIRC}" stroke-dashoffset="${(CIRC * bd / 365).toFixed(1)}"/></svg><div class="c"><b>${bd}</b><span>天</span></div></div>
          <div style="flex:1;min-width:0"><div class="t">距离你的生日 ${pf.bday[0]} 月 ${pf.bday[1]} 日</div><div class="s">生日前后 7 天，6 寸及以上蛋糕立减 ¥30。券会在 ${pf.bday[0]} 月 ${Math.max(1, pf.bday[1] - 7)} 日自动到账。</div>
          <button class="btn sm" style="margin-top:8px" data-act="bdaycake">提前订生日蛋糕</button></div></div>` :
          `<div class="card bday"><div style="flex:none">${SX.illus.birthday(84)}</div><div style="flex:1"><div class="t">告诉我们你的生日</div><div class="s">生日前后 7 天，6 寸及以上蛋糕立减 ¥30，到时自动提醒。</div><button class="btn sm" style="margin-top:8px" data-act="setbday">填写生日</button></div></div>`}
      </div>
      <div class="sec"><div class="sec-h"><h4>${new Date().getMonth() + 1} 月权益</h4><span class="s">${pf.newbie ? '新会员已解锁 3 项' : '本月可用 4 项 · 已用 2 次会员日'}</span></div>
        <div class="perks">${perks.map(([i, t, s, st, used, bg, fg]) => `<div class="card perk ${used ? 'used' : ''}"><div class="hd"><span class="pi" style="background:${bg};color:${fg}">${ic(i, 18, 1.7)}</span><b>${t}</b></div><div class="s">${s}</div>
          <div class="ft">${st === 'meter' ? `<span class="meter"><i class="on"></i><i class="on"></i><i></i><i></i></span><span class="muted" style="font-size:11px">已用 2/4</span>` : st === 'claim' ? `<button class="btn sm" data-act="trial">领取</button>` : `<span class="chip ${used ? '' : st === '待解锁' ? 'red' : 'green'}">${st}</span>`}</div></div>`).join('')}</div></div>
      <div class="sec"><div class="sec-h"><h4>储值</h4><span class="s">18 家门店通用 · 长期有效</span></div>
        <div class="card stv"><div class="big"><b>充 300 <em>送 30</em></b><span class="chip red">最多人选</span></div>
          <div class="s">相当于每 10 个面包多送 1 个；赠送金额同样享会员价</div>
          <div class="bal"><div><span>当前余额</span><b>¥${money(pf.balance)}</b></div><button class="btn sm" data-act="recharge">去充值</button></div></div></div>
      <div class="sec" id="points"><div class="sec-h"><h4>积分兑换</h4><span class="s">可用 <b class="num" style="color:var(--cocoa)">${pf.points.toLocaleString()}</b> 积分</span></div>
        <div class="hscroll redeem">${REDEEM.map(([k, pt]) => k === 'cake20' ? `<div class="card pcard"><div class="im" style="display:flex;align-items:center;justify-content:center;background:#F8E0DA">${SX.illus.birthday(96)}</div><div class="bd"><div class="n">蛋糕抵扣 ¥20</div><div class="ft"><span class="num" style="font-weight:600">${pt}<small style="font-size:11px;font-family:var(--sans)"> 积分</small></span><button class="btn sm" style="height:26px;padding:0 10px;font-size:12px" data-act="redeem" data-pt="${pt}" data-n="蛋糕抵扣券">兑</button></div></div></div>` :
          `<div class="card pcard"><div class="im"><img src="${IMG}${P[k].img}.jpg" alt="" loading="lazy"></div><div class="bd"><div class="n">${P[k].n}</div><div class="ft"><span class="num" style="font-weight:600">${pt}<small style="font-size:11px;font-family:var(--sans)"> 积分</small></span><button class="btn sm" style="height:26px;padding:0 10px;font-size:12px" data-act="redeem" data-pt="${pt}" data-n="${P[k].n}">兑</button></div></div></div>`).join('')}</div></div>
      <div class="sec"><div class="card menu-l">
        <button data-tab="orders">${ic('receipt', 20)}我的订单<span class="r">${ic('right', 14, 2)}</span></button>
        <button data-go="stores">${ic('store', 20)}门店与营业时间<span class="r">18 家${ic('right', 14, 2)}</span></button>
        <button data-act="call">${ic('phone', 20)}联系门店<span class="r">${S.store.name}${ic('right', 14, 2)}</span></button>
      </div></div>
      <div class="foot-mark">Concept project by SENRIV 思洄 · 虚构客户，仅作作品展示</div>
      </div>`;
  };
  function levelsIntro() {
    return `<div class="sec"><div class="sec-h"><h4>四个等级，看得懂</h4><span class="s">消费 1 元 = 1 成长值</span></div>
      <div class="card" style="padding:4px 14px">${[[1, '麦粒', '加入即是', '面包 9 折 · 新人券 ¥5'], [2, '麦穗', '成长值 800', '+ 周二会员日 · 新品试吃 · 积分 1.2 倍'], [3, '麦田', '成长值 2,000', '+ 每月饮品券 · 生日蛋糕 8 折'], [4, '丰收', '成长值 5,000', '+ 新品品鉴会 · 节日礼盒']].map(([lv, n, t, d]) => `
        <div class="optrow" style="justify-content:flex-start;gap:12px">${SX.illus.level(lv, 36)}<div class="l"><b>${n}会员 <span class="muted" style="font-weight:400;font-size:12px">${t}</span></b><span>${d}</span></div></div>`).join('')}</div></div>`;
  }

  R.ai = () => `${navbar('AI 蛋糕顾问', { back: true })}
    <div class="content" data-keep id="chatScroll"><div class="chat" id="chat"></div></div>
    <div class="ai-in"><button class="mic" data-act="mic" aria-label="语音">${ic('mic', 20, 1.7)}</button>
      <div class="f"><input id="aiIn" placeholder="说说谁过生日、几个人…" enterkeyhint="send"><button class="snd" data-act="send" aria-label="发送">${ic('send', 17, 1.9)}</button></div></div>`;

  /* ---------------- AI advisor ---------------- */
  const CN = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  const cnNum = (s) => { if (/^\d+$/.test(s)) return +s; if (s.length === 1) return CN[s]; if (s[0] === '十') return 10 + (CN[s[1]] || 0); if (s[1] === '十') return CN[s[0]] * 10 + (CN[s[2]] || 0); return null; };
  function parse(t) {
    const x = {};
    let m = t.match(/(\d+|[一二两三四五六七八九十]{1,3})\s*(个|位)?\s*(人|口|位)/); if (m) x.ppl = cnNum(m[1]);
    m = t.match(/(\d+|[一二两三四五六七八九十]{1,3})\s*(岁|周岁)/); if (m) x.age = cnNum(m[1]);
    if (/女儿|闺女|小公主/.test(t)) x.who = '女儿'; else if (/儿子|男孩/.test(t)) x.who = '儿子'; else if (/孩子|宝宝|小朋友|宝贝/.test(t)) x.who = '孩子';
    else if (/妈妈|母亲|老妈/.test(t)) x.who = '妈妈'; else if (/爸爸|父亲|老爸/.test(t)) x.who = '爸爸'; else if (/奶奶|爷爷|外婆|外公|老人/.test(t)) x.who = '长辈';
    else if (/老婆|老公|女朋友|男朋友|对象|纪念日/.test(t)) x.who = '另一半'; else if (/公司|同事|团建|部门|办公室/.test(t)) x.who = '同事';
    if (/两个人|二人|2 ?人/.test(t) && !x.ppl) x.ppl = 2;
    if (/少糖|低糖|控糖|不要太甜|血糖/.test(t)) x.low = true;
    if (/过敏|坚果/.test(t)) x.nut = true;
    if (/巧克力|可可/.test(t)) x.prefer = 'chocolate'; else if (/芒果/.test(t)) x.prefer = 'mango'; else if (/草莓/.test(t)) x.prefer = 'strawberry'; else if (/伯爵|茶/.test(t)) x.prefer = 'earlgrey';
    m = t.match(/预算\s*(\d+)|(\d+)\s*(块|元)?\s*(以内|以下|左右)/); if (m) x.budget = +(m[1] || m[2]);
    if (/今天|马上|今晚/.test(t)) x.today = true;
    return x;
  }
  function sizeFor(n) { return n <= 2 ? 4 : n <= 5 ? 6 : n <= 10 ? 8 : 10; }
  function advise(text) {
    const nx = parse(text); const ctx = Object.assign(S.ai.ctx, nx); const known = Object.keys(nx).length;
    if (!known || (!ctx.ppl && !ctx.who && !ctx.age)) {
      return { text: '可以多告诉我一点：<b>给谁过生日、大概几个人、有没有忌口</b>？比如“妈妈 60 岁生日，10 个人，少糖”。', sugg: ['给 6 岁女儿过生日、8 个人', '妈妈 60 岁生日，10 个人，少糖', '两个人的纪念日'] };
    }
    const kid = ctx.age ? ctx.age < 13 : /女儿|儿子|孩子/.test(ctx.who || '');
    const elder = (ctx.age && ctx.age >= 50) || /妈妈|爸爸|长辈/.test(ctx.who || '');
    const ppl = ctx.ppl || (ctx.who === '另一半' ? 2 : 6);
    let size = sizeFor(ppl);
    let flv = FLAVORS.filter(f => !(ctx.nut && f.nut)).map(f => ({ f, sc: (kid ? f.kid * 2 : 0) + (elder ? f.low * 2 : 0) + (ctx.low ? f.low * 2 : 0) + (ctx.who === '另一半' ? f.choc + 1 : 0) + (ctx.who === '同事' ? f.fruit : 0) + (ctx.prefer === f.id ? 10 : 0) + (f.fruit * .3) }));
    flv.sort((a, b) => b.sc - a.sc);
    let budgetNote = '';
    if (ctx.budget) {
      const fit = flv.filter(o => cakePrice(size, o.f.id) <= ctx.budget);
      if (!fit.length && size > 4) { const s2 = SIZES.filter(s => s.s < size).reverse().find(s => flv.some(o => cakePrice(s.s, o.f.id) <= ctx.budget)); if (s2) { budgetNote = `按 ¥${ctx.budget} 的预算，${size} 寸会超出一点，我换成了 <b>${s2.s} 寸</b>，再加 2 份切块甜点就够分。`; size = s2.s; } }
      flv = flv.filter(o => cakePrice(size, o.f.id) <= ctx.budget).concat(flv.filter(o => cakePrice(size, o.f.id) > ctx.budget));
    }
    const picks = flv.slice(0, 3).map(o => o.f);
    const who = ctx.who === '女儿' || ctx.who === '儿子' ? `${ctx.age ? ctx.age + ' 岁的' : ''}${ctx.who}` : ctx.who || '寿星';
    const s = sz(size);
    const msgFor = () => ctx.age && kid ? `宝贝 ${ctx.age} 岁生日快乐` : ctx.who === '妈妈' ? '妈妈生日快乐' : ctx.who === '爸爸' ? '爸爸生日快乐' : ctx.who === '另一半' ? '纪念日快乐' : ctx.who === '同事' ? '生日快乐 · 一起加油' : ctx.age ? `${ctx.age} 岁生日快乐` : '生日快乐';
    let lead = `${ppl} 个人选 <b>${size} 寸</b>刚好（直径 ${s.cm}cm，能切 ${s.serve}`;
    lead += kid ? '，小朋友吃得少，还能留两块给家里人）。' : ppl > 14 ? '）。超过 14 人建议再加一份下午茶套餐。' : '）。';
    if (kid) lead += `${who}一般更喜欢水果和奶油，${picks.some(p => p.id === 'chocolate') ? '巧克力放在备选。' : '我把偏苦的黑巧放到了后面。'}`;
    else if (elder || ctx.low) lead += '长辈过生日，我优先挑了不太甜、口感轻的款，伯爵栗子可以做少糖。';
    else if (ctx.who === '另一半') lead += '两个人的话，口味可以更“成人”一点。';
    if (ctx.nut && nx.nut) lead = '收到。伯爵栗子含栗子，已帮你排除；下面几款都不含坚果原料，下单时我会备注“坚果过敏”，门店单独分装。';
    if (budgetNote) lead += budgetNote;
    if (ctx.today && nx.today) lead = size >= 8 ? `今天的话 8 寸来不及（需提前 1 天）。可以改成 <b>6 寸 + 4 份切块</b>，今天 ${addMin(180).replace(/:\d+$/, ':30')} 以后就能取；或者明天取 8 寸。` : `可以，${size} 寸今天 ${addMin(180).replace(/:\d+$/, ':30')} 以后就能取。`;
    const why = (f) => {
      if (f.id === 'strawberry') return kid ? '草莓颜色好看，奶油轻，小朋友接受度最高。' : '当季丹东草莓，口味最不会出错。';
      if (f.id === 'mango') return ctx.low || elder ? '奶油用量少，芒果自然甜，吃完不腻。' : '颜色明亮，拍照好看，奶油比较少。';
      if (f.id === 'chocolate') return kid ? '如果小朋友爱巧克力，可以选这款，树莓能中和甜度。' : '64% 黑巧，偏苦不腻，适合大人。';
      return '茶香明显，可做少糖版，长辈最常复购。';
    };
    const thinking = [`识别：${[who !== '寿星' ? who : '', `${ppl} 人`, ctx.low ? '少糖' : '', ctx.nut ? '坚果过敏' : '', ctx.budget ? `预算 ¥${ctx.budget}` : ''].filter(Boolean).join(' · ')}`, `匹配尺寸：${ppl} 人 → ${size} 寸`, `筛选：${S.store.name}${size >= 8 ? '明天' : '今天'}可做的口味`];
    return {
      thinking, text: lead,
      recs: picks.map((f, i) => ({ f, size, msg: msgFor(), candle: ctx.age && ctx.age < 100 ? ctx.age % 10 === ctx.age ? ctx.age : ctx.age : null, best: i === 0, why: why(f), price: cakePrice(size, f.id) })),
      sugg: ctx.nut ? ['预算 200 以内', '能今天取吗？'] : kid ? ['有小朋友对坚果过敏', '预算 200 以内', '想要巧克力口味'] : ['预算 200 以内', '能今天取吗？', '想要巧克力口味']
    };
  }
  function recCard(r, idx) {
    const s = sz(r.size);
    return `<div class="card rec ${r.best ? 'best' : ''}"><div class="im"><img src="${IMG}${r.f.img}.jpg" alt="">${r.best ? '<span class="chip dark">最推荐</span>' : ''}<div class="mini-plaque">${plaqueHTML(r.msg, 'white')}</div></div>
      <div class="bd"><div class="n">${r.f.n}${yuan(r.price)}</div>
        <div class="meta"><span class="chip">${r.size} 寸 · ${s.serve}</span>${r.f.tags.slice(0, 1).map(t => `<span class="chip green">${t}</span>`).join('')}${r.candle ? `<span class="chip butter">蜡烛 ${r.candle}</span>` : ''}</div>
        <div class="why">${r.why}</div>
        <button class="btn block" data-act="airec" data-i="${idx}">${ic('plus', 15, 2.4)}一键加入预订</button></div></div>`;
  }
  let REC_POOL = [];
  function renderChat(animateLast = false) {
    const ch = $('#chat'); if (!ch) return;
    ch.innerHTML = S.ai.msgs.map((m, i) => {
      if (m.role === 'me') return `<div class="msg me"><div class="bb">${esc(m.text)}</div></div>`;
      if (m.role === 'typing') return `<div class="msg"><div class="av">${SX.illus.advisor(34)}</div><div class="bb"><div class="think">${(m.thinking || []).map((t, j) => `<div style="animation-delay:${j * .35}s">${ic('check', 13, 2.4)}${t}</div>`).join('')}</div><span class="typing"><i></i><i></i><i></i></span></div></div>`;
      let h = `<div class="msg"><div class="av">${SX.illus.advisor(34)}</div><div class="bb">${m.text}${m.src ? `<div class="src">${ic('spark', 12, 1.8)}${m.src}</div>` : ''}</div></div>`;
      if (m.recs) h += `<div class="recs">${m.recs.map(r => { REC_POOL.push(r); return recCard(r, REC_POOL.length - 1); }).join('')}</div>`;
      if (m.sugg && i === S.ai.msgs.length - 1) h += `<div class="sugg">${m.sugg.map(s => `<button data-act="ask" data-v="${s}">${s}</button>`).join('')}</div>`;
      return h;
    }).join('');
    const sc = $('#chatScroll'); requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; });
  }
  function aiInit() {
    if (S.ai.msgs.length) return;
    S.ai.msgs.push({ role: 'ai', text: `你好，我是山下的蛋糕顾问<b>小麦</b>。告诉我<b>谁过生日、几个人、有没有忌口</b>，我帮你挑尺寸和口味，选好可以直接带进预订单。`, src: '基于微信小程序 AI 能力 · 概念演示，推荐仅供参考', sugg: ['给 6 岁女儿过生日、8 个人', '妈妈 60 岁生日，10 个人，少糖', '两个人的纪念日', '公司下午茶 15 人'] });
  }
  function ask(text, instant = false) {
    if (!text.trim() || S.ai.busy) return;
    S.ai.msgs.forEach(m => delete m.sugg);
    S.ai.msgs.push({ role: 'me', text });
    const res = advise(text);
    if (instant) { S.ai.msgs.push({ role: 'ai', text: res.text, recs: res.recs, sugg: res.sugg }); REC_POOL = []; renderChat(); return; }
    S.ai.busy = true;
    S.ai.msgs.push({ role: 'typing', thinking: res.thinking }); REC_POOL = []; renderChat();
    setTimeout(() => { S.ai.msgs.pop(); S.ai.msgs.push({ role: 'ai', text: res.text, recs: res.recs, sugg: res.sugg }); S.ai.busy = false; REC_POOL = []; renderChat(); }, res.thinking ? 1700 : 700);
  }

  /* ---------------- navigation ---------------- */
  function paint(p) {
    const el = pageEl(p); if (!el) return;
    const keep = $$('[data-keep]', el).map(e => e.scrollTop);
    el.innerHTML = R[p]();
    $$('[data-keep]', el).forEach((e, i) => { if (keep[i]) e.scrollTop = keep[i]; });
    after(p, el);
  }
  function after(p, el) {
    if (p === 'order') { paintCartbar(); refreshCart(); bindSpy(); }
    if (p === 'cake') { paintCake(); bindCakeInput(); }
    if (p === 'ai') { aiInit(); REC_POOL = []; renderChat(); bindAiInput(); }
    if (p === 'home' || p === 'member') refreshCart();
  }
  function chrome() {
    const top = S.stack.length ? S.stack[S.stack.length - 1] : S.tab;
    $$('.page', app).forEach(el => { const p = el.dataset.page; const on = p === top || (!SUBS.includes(p) && p === S.tab); el.classList.toggle('on', on); });
    $('#tabbar').classList.toggle('hide', !!S.stack.length);
    $$('#tabbar button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
    $('#sbar').classList.remove('light'); $('#capsule').classList.remove('dark');
    try { history.replaceState(null, '', location.pathname + location.search + '#' + top); } catch (e) { }
    window.dispatchEvent(new CustomEvent('sx:route', { detail: top }));
  }
  function goTab(t) { closeSheet(); S.stack.forEach(p => pageEl(p).classList.remove('on')); S.stack = []; S.tab = t; paint(t); chrome(); pageEl(t).querySelectorAll('[data-keep]').forEach(e => e.scrollTop = e.scrollTop); }
  function push(p) { closeSheet(); if (S.stack[S.stack.length - 1] === p) return; S.stack.push(p); paint(p); chrome(); }
  function back() {
    const p = S.stack.pop(); if (!p) return;
    const el = pageEl(p); el.classList.add('out');
    setTimeout(() => { el.classList.remove('out', 'on'); }, 250);
    if (p === 'pickup') { S.tab = 'orders'; S.stack = []; }
    const top = S.stack.length ? S.stack[S.stack.length - 1] : S.tab; paint(top); chrome();
  }
  function go(route) { if (TABS.some(t => t[0] === route)) goTab(route); else push(route); }

  /* ---------------- sheets ---------------- */
  function openSheet(html, cls = '') { const sh = $('#sheet'); sh.className = 'sheet ' + cls; sh.innerHTML = html; requestAnimationFrame(() => { sh.classList.add('on'); $('#mask').classList.add('on'); }); }
  function closeSheet() { $('#sheet').classList.remove('on'); $('#mask').classList.remove('on'); }
  let onAuth = null, onPaid = null;
  function needLogin(then, why) {
    if (S.login) return then();
    onAuth = then;
    openSheet(`<div class="wx-auth"><div class="app"><span class="lg">${SX.mark({ size: 18, fg: '#fff', sun: C.butter, sw: 9 })}</span>山下烘焙 申请</div>
      <h6>获取你的手机号</h6><p>${why || '用于会员积分和取餐通知。授权后本单自动享会员价和新人券，不会发营销短信。'}</p>
      <div class="phone"><div>138****6624<small>微信绑定号码</small></div><span class="ck">${ic('check', 22, 2.4)}</span></div>
      <div class="other">使用其它手机号码</div>
      <div class="bt"><button data-act="deny">不允许</button><button class="y" data-act="allow">允许</button></div></div>`, 'wx');
  }
  function wxPay(amount, merchant, then, viaBalance = false) {
    onPaid = then;
    openSheet(`<div class="wx-pay"><button class="x" data-act="closesheet">${ic('close', 22, 2)}</button>
      <div class="m" style="margin-top:6px">${viaBalance ? '山下烘焙 · 储值余额' : '微信支付'}</div><div class="m" style="color:#888;font-size:13px">${merchant}</div>
      <div class="amt"><small>¥</small>${(+amount).toFixed(2)}</div>
      <div class="way"><span>付款方式</span><span>${viaBalance ? `储值余额（¥${money(S.profile.balance)}）` : '零钱'}</span></div>
      <button class="go" data-act="dopay" ${viaBalance ? 'style="background:var(--crust)"' : ''}>${viaBalance ? '确认支付' : '支付'}</button></div>`, 'wx');
  }
  function doPay() {
    const sh = $('#sheet');
    sh.querySelector('.wx-pay').innerHTML = `<div class="spin"></div><div class="m">正在支付…</div><div style="height:90px"></div>`;
    setTimeout(() => {
      sh.querySelector('.wx-pay').innerHTML = `<div class="done">${ic('check', 30, 2.6)}</div><div style="font-size:17px;font-weight:600">支付成功</div><div style="height:90px"></div>`;
      setTimeout(() => { closeSheet(); const f = onPaid; onPaid = null; f && f(); }, 750);
    }, 800);
  }
  function placeBreadOrder() {
    const total = payTotal(); const viaBal = S.pay === 'bal' && S.login;
    wxPay(total, `山下烘焙（${S.store.name}）`, () => {
      const code = 'A' + (S.orderSeq++);
      const eta = S.pickup === 'now' ? addMin(8) : S.pickup === 'batch' ? '15:35' : S.slot;
      const opts = [Object.keys(S.cart).some(k => P[k].slice) && S.slice ? '吐司已切片' : '', Object.keys(S.cart).some(k => P[k].heat) && S.heat ? '取餐时加热' : ''].filter(Boolean).join(' · ');
      if (viaBal) S.profile.balance -= total;
      if (S.profile.newbie) S.newbieUsed = true;
      S.profile.points += Math.round(total); S.profile.growth += Math.round(total);
      S.orders.forEach(o => o.active = false);
      const o = { kind: 'bread', active: true, code, eta, items: { ...S.cart }, paid: total, store: S.store.name, stage: S.pickup === 'batch' ? 2 : 1, batch: S.pickup === 'batch', opts };
      S.orders.unshift(o); S.cart = {}; refreshCart();
      S.stack = ['pickup']; S.tab = 'orders'; paint('pickup'); chrome();
      $$('.page.sub', app).forEach(el => { if (el.dataset.page !== 'pickup') el.classList.remove('on'); });
      setTimeout(() => { o.stage = 2; if (S.stack[0] === 'pickup') paint('pickup'); }, 1600);
      setTimeout(() => { o.stage = 3; if (S.stack[0] === 'pickup') { paint('pickup'); toast('面包已装好，到柜台报取餐码就能拿', 2200, true); } }, 4200);
    }, viaBal);
  }
  function rechargeSheet() {
    const T = [[300, 30, '最多人选'], [500, 60, ''], [1000, 150, '送得最多']];
    openSheet(`<div class="sh-h"><h5>储值有礼</h5><button data-act="closesheet">${ic('close', 22, 2)}</button></div>
      <div class="sh-b"><div class="tiers">${T.map(([a, b, t]) => `<button data-act="tier" data-v="${a}" class="${S.recharge === a ? 'on' : ''}">${t ? `<span class="chip ${a === 300 ? 'red' : 'butter'}">${t}</span>` : ''}<b>¥${a}</b><span>送 ¥${b}</span></button>`).join('')}</div>
      <div class="kvs"><div><dt>到账</dt><dd id="rcArr">¥${S.recharge + T.find(t => t[0] === S.recharge)[1]}</dd></div><div><dt>可用门店</dt><dd>长沙 18 家门店通用</dd></div><div><dt>有效期</dt><dd>长期有效，赠送金额同享会员价</dd></div></div>
      <button class="btn block" data-act="dorecharge">微信支付 ¥${S.recharge}</button>
      <p class="muted" style="font-size:11px;text-align:center;margin-top:10px">储值余额不可提现；如需退款请联系门店，按实际充值金额退还。</p></div>`);
  }

  /* ---------------- actions ---------------- */
  function fly(fromEl) {
    try {
      const a = app.getBoundingClientRect(); const r = fromEl.getBoundingClientRect(); const sc = a.width / app.offsetWidth;
      const tgt = $('#cartbar .bag') || $('#tabbar [data-tab="order"]'); const t = tgt.getBoundingClientRect();
      const d = document.createElement('div'); d.className = 'fly'; app.appendChild(d);
      const x0 = (r.left - a.left) / sc + 6, y0 = (r.top - a.top) / sc + 6, x1 = (t.left - a.left) / sc + t.width / sc / 2 - 8, y1 = (t.top - a.top) / sc + 6;
      d.animate([{ transform: `translate(${x0}px,${y0}px) scale(1)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 60}px) scale(.9)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(.5)`, opacity: .6 }], { duration: 520, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = () => d.remove();
      d.style.left = '0'; d.style.top = '0';
    } catch (e) { }
  }
  const A = {
    back, closesheet: closeSheet,
    add(el) { const k = el.dataset.id; S.cart[k] = (S.cart[k] || 0) + 1; fly(el); refreshCart(k); if (S.tab === 'home' && !S.stack.length && cartCount() === 1) toast('已加入，不用登录<br>去“点单”页一起结算', 1700); },
    sub(el) { const k = el.dataset.id; S.cart[k] = (S.cart[k] || 0) - 1; if (S.cart[k] <= 0) delete S.cart[k]; refreshCart(); if (!cartCount()) closeSheet(); else if ($('#sheet').classList.contains('on')) A.cartsheet(); },
    preorder() { S.cart.salt = (S.cart.salt || 0) + 1; S.pickup = 'batch'; refreshCart(); goTab('order'); setTimeout(() => { scrollCat('bread'); toast('海盐黄油卷已加入<br>取货时间已设为“等这炉出炉”', 2000); }, 120); },
    remind() { toast('出炉前 5 分钟会通过<br>微信服务通知提醒你', 1800); },
    cat(el) { scrollCat(el.dataset.cat); },
    cartsheet() {
      if (!cartCount()) return;
      openSheet(`<div class="sh-h"><h5>已选 ${cartCount()} 件</h5><button class="muted" style="font-size:13px" data-act="clearcart">清空</button></div>
        <div class="sh-b cart-list">${Object.entries(S.cart).map(([k]) => `<div class="ci"><img src="${IMG}${P[k].img}.jpg" alt=""><div style="flex:1"><div class="n">${P[k].n}</div>${yuan(S.login ? P[k].mp : P[k].p)}</div>${addCtl(k)}</div>`).join('')}</div>
        <button class="btn block" style="margin-top:14px" data-act="checkout">选好了 · ¥${money(cartSum())}</button>`);
    },
    clearcart() { S.cart = {}; refreshCart(); closeSheet(); },
    checkout() { if (!cartCount()) return; closeSheet(); push('checkout'); },
    pick(el) { S.pickup = el.dataset.v; paint('checkout'); },
    slot(el) { S.slot = el.dataset.v; paint('checkout'); },
    tg(el) { S[el.dataset.v] = !S[el.dataset.v]; paint('checkout'); },
    paym(el) { if (el.dataset.v === 'bal' && S.profile.balance < payTotal()) { rechargeSheet(); return; } S.pay = el.dataset.v; paint('checkout'); },
    pay() {
      if (!cartCount()) return;
      if (!S.login) {
        const before = cartSum(false);
        needLogin(() => { paint('checkout'); paintTabs(); toast(`已登录 · 会员价和新人券已生效<br>本单省 ¥${money(before - payTotal())}`, 1500, true); setTimeout(placeBreadOrder, 900); });
      } else placeBreadOrder();
    },
    login() { needLogin(() => { paintTabs(); toast('欢迎加入山下会员<br>新人券 ¥5 已放入卡包', 1800); }, '用于创建山下会员、积分和生日特权。不会发营销短信。'); },
    allow() {
      closeSheet(); S.login = true; S.profile = S.profile || { ...PROFILES.new };
      const f = onAuth; onAuth = null; setTimeout(() => f && f(), 280);
    },
    deny() { closeSheet(); onAuth = null; toast('没关系，可以继续逛<br>付款时再登录也行', 1600); },
    dopay: doPay,
    stores() { push('stores'); },
    pickstore(el) { S.store = STORES[+el.dataset.id]; S.entry = 'loc'; back(); toast(`已切换到${S.store.name}`, 1200); paintTabs(); },
    recharge() { needLogin(rechargeSheet, '用于开通储值卡，余额与手机号绑定，换手机也不丢。'); },
    tier(el) { S.recharge = +el.dataset.v; rechargeSheet(); },
    dorecharge() { const a = S.recharge; const b = { 300: 30, 500: 60, 1000: 150 }[a]; wxPay(a, '山下烘焙 · 储值卡', () => { S.profile.balance += a + b; paintTabs(); if (S.stack.includes('checkout')) paint('checkout'); toast(`储值成功，到账 ¥${a + b}`, 1600); }); },
    toPoints() { const el = $('#points'); el && el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    coupons() { toast(S.profile.newbie ? '新人券 ¥5 · 饮品第二杯半价' : '生日券将在 1 月 6 日到账<br>另有饮品券 2 张、满 50 减 5 券 1 张', 2000); },
    redeem(el) { const pt = +el.dataset.pt; if (S.profile.points < pt) { toast(`还差 ${pt - S.profile.points} 积分`, 1300); return; } S.profile.points -= pt; paint('member'); toast(`已兑换「${el.dataset.n}」<br>到店出示会员码使用`, 1800); },
    trial() { S.trialTaken = true; paint('member'); toast('已领取新品试吃<br>到店出示会员码即可', 1600); },
    memcode() { openSheet(`<div class="sh-h"><h5>会员码</h5><button data-act="closesheet">${ic('close', 22, 2)}</button></div><div style="text-align:center;padding:10px 0 8px">${qrSVG()}<div class="num" style="font-size:20px;letter-spacing:.12em;margin-top:10px">6624 0193 2716</div><div class="muted" style="font-size:12px;margin-top:4px">收银时出示，自动享会员价、累积分</div></div>`); },
    levels() { openSheet(`<div class="sh-h"><h5>等级与权益</h5><button data-act="closesheet">${ic('close', 22, 2)}</button></div><div class="sh-b" style="margin:0 -16px">${levelsIntro()}</div>`); },
    setbday() { openSheet(`<div class="sh-h"><h5>填写生日</h5><button data-act="closesheet">${ic('close', 22, 2)}</button></div><p class="muted" style="font-size:13px">生日填写后不可修改，用于发放生日券。</p><div class="row" style="gap:10px;margin:16px 0"><div class="msg-in" style="flex:1"><input id="bdM" type="number" min="1" max="12" value="1"><span class="muted">月</span></div><div class="msg-in" style="flex:1"><input id="bdD" type="number" min="1" max="31" value="13"><span class="muted">日</span></div></div><button class="btn block" data-act="savebday">保存</button>`); },
    savebday() { S.profile.bday = [Math.min(12, Math.max(1, +$('#bdM').value || 1)), Math.min(31, Math.max(1, +$('#bdD').value || 1))]; closeSheet(); paint('member'); toast('已保存，生日券会准时到账', 1500); },
    bdaycake() { S.cake.msg = `${S.profile.name}生日快乐`.slice(0, 12); goTab('cake'); },
    call() { toast(`${S.store.name} 0731-8888 ${String(1000 + S.store.id * 37).slice(-4)}`, 1600); },
    again(el) { const o = S.orders[+el.dataset.i]; Object.entries(o.items).forEach(([k, q]) => S.cart[k] = (S.cart[k] || 0) + q); refreshCart(); push('checkout'); },
    /* cake */
    size(el) { S.cake.size = +el.dataset.v; paintCake(); },
    flavor(el) { S.cake.flavor = el.dataset.v; paintCake(); },
    plaque(el) { S.cake.plaque = el.dataset.v; paintCake(['prev', 'opts']); },
    msgchip(el) { S.cake.msg = el.dataset.v; const i = $('#msgIn'); if (i) i.value = S.cake.msg; $('#msgCnt').textContent = `${[...S.cake.msg].length}/12`; paintCake(['prev']); },
    cdl(el) { S.cake.candle = Math.min(9, Math.max(0, S.cake.candle + +el.dataset.v)); paintCake(['prev', 'opts']); },
    cdloff() { S.cake.candleOn = false; paintCake(['prev', 'opts']); },
    cdlon() { S.cake.candleOn = true; paintCake(['prev', 'opts']); },
    day(el) { S.cake.day = +el.dataset.v; paintCake(['opts']); },
    ctime(el) { S.cake.time = el.dataset.v; paintCake(['opts']); },
    bookcake() {
      const c = S.cake;
      needLogin(() => {
        const price = Math.round(cakePrice(c.size, c.flavor) * .95); const d = DAYS[c.day];
        wxPay(price, `山下烘焙（${S.store.name}）· 蛋糕预订`, () => {
          const no = `C${String(d.m).padStart(2, '0')}${String(d.d).padStart(2, '0')}-${String(S.orderSeq++).padStart(3, '0')}`;
          S.orders.unshift({ kind: 'cake', size: c.size, flavor: c.flavor, msg: c.msg, candle: c.candleOn ? c.candle : null, when: `${d.m}/${d.d} ${d.w} ${c.time}`, store: S.store.name, no });
          paintTabs();
          openSheet(`<div class="success"><div class="ok">${ic('check', 30, 2.8)}</div><h3>预订成功</h3><p class="muted" style="font-size:13px;margin-top:4px">门店已收到，蛋糕师会按你的祝福语手写</p>
            <dl class="kvs"><div><dt>预订号</dt><dd class="num">${no}</dd></div><div><dt>取货</dt><dd>${d.m}月${d.d}日 ${d.w} ${c.time} · ${S.store.name}</dd></div><div><dt>蛋糕</dt><dd>${c.size} 寸 ${fl(c.flavor).n}${c.candleOn ? ` · 数字蜡烛 ${c.candle}` : ''}</dd></div><div><dt>祝福语</dt><dd>“${esc(c.msg)}”</dd></div></dl>
            <div class="row" style="gap:10px"><button class="btn ghost" style="flex:1" data-act="closesheet">好的</button><button class="btn" style="flex:1" data-tab="orders">查看订单</button></div>
            <p class="muted" style="font-size:11.5px;margin-top:12px">取货前 2 小时会通过微信服务通知提醒你，不用再打电话确认。</p></div>`);
        });
      }, '用于蛋糕预订和取货提醒。授权后自动享会员 95 折。');
    },
    /* ai */
    ask(el) { ask(el.dataset.v); },
    send() { const i = $('#aiIn'); const v = i.value; i.value = ''; ask(v); },
    mic() { const v = '给 6 岁女儿过生日、8 个人'; toast('正在听…', 900); setTimeout(() => ask(v), 900); },
    airec(el) {
      const r = REC_POOL[+el.dataset.i]; if (!r) return;
      Object.assign(S.cake, { size: r.size, flavor: r.f.id, msg: r.msg.slice(0, 12), candleOn: !!r.candle, candle: r.candle || S.cake.candle, day: r.size >= 8 && S.cake.day === 0 ? 1 : S.cake.day });
      goTab('cake');
      setTimeout(() => toast(`已带入预订单<br>${r.size} 寸 · ${r.f.n} · “${esc(r.msg)}”`, 2000, true), 150);
    }
  };
  function scrollCat(k) {
    const pl = $('#plist'); const h = $('#cat-' + k); if (!pl || !h) return;
    spyLock = true; $$('#cats button').forEach(b => b.classList.toggle('on', b.dataset.cat === k));
    pl.scrollTo({ top: h.offsetTop - pl.offsetTop, behavior: 'smooth' });
    clearTimeout(scrollCat._t); scrollCat._t = setTimeout(() => spyLock = false, 600);
  }
  let spyLock = false;
  function bindSpy() {
    const pl = $('#plist'); if (!pl) return;
    pl.addEventListener('scroll', () => {
      if (spyLock) return; let cur = CATS[0][0];
      CATS.forEach(([k]) => { const h = $('#cat-' + k); if (h && h.offsetTop - pl.offsetTop - 20 <= pl.scrollTop) cur = k; });
      $$('#cats button').forEach(b => b.classList.toggle('on', b.dataset.cat === cur));
    }, { passive: true });
  }
  function bindCakeInput() {
    const i = $('#msgIn'); if (!i) return;
    i.addEventListener('input', () => { S.cake.msg = i.value; $('#msgCnt').textContent = `${[...i.value].length}/12`; paintCake(['prev']); $$('#ckPrev .plaque, #plqStrip .plaque').forEach(p => p.classList.add('typing')); });
    i.addEventListener('blur', () => { $$('#ckPrev .plaque, #plqStrip .plaque').forEach(p => p.classList.remove('typing')); });
  }
  function bindAiInput() { const i = $('#aiIn'); i && i.addEventListener('keydown', (e) => { if (e.key === 'Enter') A.send(); }); }
  function paintTabs() { [S.tab, ...S.stack].forEach(p => paint(p)); }
  function qrSVG() {
    let s = ''; let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) { const f = (x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17); if (f) continue; if (rnd() > .52) s += `<rect x="${x * 6}" y="${y * 6}" width="6" height="6"/>`; }
    const fd = (x, y) => `<rect x="${x}" y="${y}" width="42" height="42" fill="none" stroke="${C.cocoa}" stroke-width="6"/><rect x="${x + 12}" y="${y + 12}" width="18" height="18"/>`;
    return `<svg width="180" height="180" viewBox="-6 -6 162 162" style="display:block;margin:0 auto"><g fill="${C.cocoa}">${s}${fd(3, 3)}${fd(105, 3)}${fd(3, 105)}</g><rect x="60" y="60" width="30" height="30" rx="8" fill="${C.paper}"/><g transform="translate(62 62) scale(.26)">${SX.mark({ size: 100 }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`;
  }

  app.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act],[data-tab],[data-go]'); if (!t || !app.contains(t)) return;
    if (t.dataset.act && A[t.dataset.act]) { A[t.dataset.act](t, e); return; }
    if (t.dataset.tab) { goTab(t.dataset.tab); return; }
    if (t.dataset.go) push(t.dataset.go);
  });
  $('#mask').addEventListener('click', () => { if (!$('#sheet').classList.contains('wx')) closeSheet(); });

  /* ---------------- boot ---------------- */
  const demo = qs.get('demo') || '';
  if (/cart/.test(demo)) S.cart = { salt: 2, croissant: 1, latte: 1 };
  if (qs.get('entry') === 'scan') S.entry = 'scan';
  if (demo.includes('cake')) Object.assign(S.cake, { size: 8, flavor: 'strawberry', msg: '宝贝 6 岁生日快乐', candle: 6 });
  if (demo.includes('later')) S.pickup = 'batch';
  const startHash = (location.hash || '#home').slice(1);
  const instantLoc = EMBED || demo || qs.has('static');
  S.located = !!instantLoc;
  if (SUBS.includes(startHash)) { S.tab = startHash === 'checkout' ? 'order' : startHash === 'pickup' ? 'orders' : 'home'; paint(S.tab); S.stack = [startHash]; paint(startHash); }
  else { S.tab = TABS.some(t => t[0] === startHash) ? startHash : 'home'; paint(S.tab); }
  chrome(); refreshCart();
  if (demo.includes('ai')) { aiInit(); ask('给 6 岁女儿过生日、8 个人', true); }
  if (!S.located) setTimeout(() => { S.located = true; if (S.tab !== 'home' || S.stack.length) return; paint('home'); toast(S.entry === 'scan' ? '已为你选好扫码门店' : '已为你选好最近的门店<br>可随时切换', 1500, true); }, 1100);

  window.SXAPP = {
    go, goTab, back, S,
    setIdentity(m) { setIdentity(m); S.cart = {}; S.ai = { msgs: [], ctx: {}, busy: false }; S.stack.forEach(p => pageEl(p).classList.remove('on')); S.stack = []; refreshCart(); paint(S.tab); chrome(); toast(m === 'old' ? '已切换为老会员“小满”' : '已切换为第一次扫码的新顾客', 1400); },
    setEntry(e) { S.entry = e; S.store = STORES[0]; paintTabs(); },
    ask
  };
})();
