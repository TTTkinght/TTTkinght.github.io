"""Shared page shell and components. Every string is written as t(en, zh)."""

LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#1F5A4C" fill-rule="evenodd" d="M20 1a19 19 0 1 1 0 38 19 19 0 0 1 0-38ZM10 12.4v5h7.4V31h5.2V17.4H30v-5Z"/><g fill="#EEF1F0"><circle cx="20" cy="5" r="1.5"/><circle cx="30.6" cy="9.4" r="1.5"/><circle cx="35" cy="20" r="1.5"/><circle cx="30.6" cy="30.6" r="1.5"/><circle cx="20" cy="35" r="1.5"/><circle cx="9.4" cy="30.6" r="1.5"/><circle cx="5" cy="20" r="1.5"/><circle cx="9.4" cy="9.4" r="1.5"/></g></svg>'

SHEETS = [
    ("index", "01", "Home", "首页"),
    ("tx-4", "02", "TX-4 robot", "TX-4 机器人"),
    ("solutions-chemical", "03", "Chemical parks", "化工园区"),
    ("solutions-power", "04", "Power plants", "电厂"),
    ("solutions-tunnels", "05", "Utility tunnels", "地下管廊"),
    ("safety", "06", "Safety and certification", "安全与认证"),
    ("cases", "07", "Cases", "案例"),
    ("talon-cloud", "08", "Talon Cloud", "Talon Cloud 平台"),
    ("about", "09", "About and careers", "关于与招聘"),
    ("contact", "10", "Contact", "联系与预约"),
]


def T(L):
    return lambda en, zh: zh if L == "zh" else en


def key(z):
    return f'<svg viewBox="0 0 34 22" aria-hidden="true"><rect width="34" height="22" fill="url(#z{z})"/></svg>'


def legend(L):
    t = T(L)
    return "".join(f'<span class="key">{key(z)}{t("Zone " + z, z + " 区")}</span>' for z in "012")


def shell(L, slug, title, desc, body, scripts=("draw", "site")):
    t = T(L)
    R = "../" if L == "zh" else ""
    other = f"../{slug}.html" if L == "zh" else f"zh/{slug}.html"
    on = lambda *s: ' class="on" aria-current="page"' if slug in s else ""
    no = next((s[1] for s in SHEETS if s[0] == slug), "00")
    name = next((t(s[2], s[3]) for s in SHEETS if s[0] == slug), title)
    idx = "".join(f'<a href="{s[0]}.html"{on(s[0])}><span class="num">{s[1]}</span><span>{t(s[2], s[3])}</span></a>' for s in SHEETS)
    return f'''<!doctype html>
<html lang="{t("en", "zh-CN")}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<link rel="icon" href="{R}img/icon.svg"><link rel="stylesheet" href="{R}css/site.css">
<link rel="alternate" hreflang="{t("zh-CN", "en")}" href="{other}">
</head>
<body>
<a class="skip" href="#main">{t("Skip to content", "跳到正文")}</a>
<header class="top"><div class="w">
<a class="logo" href="index.html" aria-label="{t("Talonix home", "岩隼智能首页")}">{LOGO}<span>TALONIX</span>{t("", "<small>岩隼智能</small>")}</a>
<button class="burger" aria-expanded="false" aria-controls="nav"><i></i>{t("Menu", "菜单")}</button>
<nav class="nav" id="nav" aria-label="{t("Main", "主导航")}">
<a href="tx-4.html"{on("tx-4")}>{t("TX-4 robot", "TX-4 机器人")}</a>
<div class="has"><a href="solutions-chemical.html"{on("solutions-chemical", "solutions-power", "solutions-tunnels")}>{t("Solutions", "解决方案")}</a><div class="sub"><a href="solutions-chemical.html">{t("Chemical parks", "化工园区")}</a><a href="solutions-power.html">{t("Power plants", "电厂")}</a><a href="solutions-tunnels.html">{t("Utility tunnels", "地下管廊")}</a></div></div>
<a href="safety.html"{on("safety")}>{t("Safety and certification", "安全与认证")}</a>
<a href="talon-cloud.html"{on("talon-cloud")}>Talon Cloud</a>
<a href="cases.html"{on("cases")}>{t("Cases", "案例")}</a>
<a href="about.html"{on("about")}>{t("About", "关于")}</a>
<a class="lang" href="{other}" lang="{t("zh-CN", "en")}" hreflang="{t("zh-CN", "en")}">{t("中文", "English")}</a>
<a class="btn{" on" if slug == "contact" else ""}" href="contact.html">{t("Book a demo", "预约演示")}</a>
</nav></div></header>
<main id="main">
{body}
</main>
<footer class="foot"><div class="w">
<div class="tb">
<div class="cell"><div class="logo">{LOGO}<span>TALONIX</span>{t("", "<small>岩隼智能</small>")}</div>
<p style="margin-top:16px">{t("Chengdu Talonix Intelligent Technology Co., Ltd.<br>Chengdu, China", "成都岩隼智能科技有限公司<br>中国 · 成都")}</p>
<p>{t("Hannover Messe, 5 to 8 April 2027<br>Hall 17, Stand C28", "汉诺威工业博览会<br>2027 年 4 月 5 日至 8 日，17 号馆 C28")}</p></div>
<nav class="cell idx" aria-label="{t("Sheet index", "图纸目录")}">{idx}</nav>
<div class="cell meta">
<div><span>{t("Sheet", "图名")}</span><b>{name}</b></div>
<div><span>{t("Sheet no.", "图号")}</span><b class="num">TLX-{no} / 10</b></div>
<div><span>{t("Revision", "版次")}</span><b>C, 2026-12-22</b></div>
<div><span>{t("Certificate", "证书")}</span><b>{t("China Ex. ATEX and IECEx not yet issued", "中国防爆；ATEX、IECEx 尚未取得")}</b></div>
</div></div>
<div class="end"><span>© 2026 Talonix 岩隼智能</span><span>Concept project by SENRIV 思洄 · 虚构客户，仅作作品展示</span></div>
</div></footer>
{"".join(f'<script src="{R}js/{s}.js"></script>' for s in scripts)}
</body></html>'''


def status_short(L):
    t = T(L)
    row = lambda m, a, s, d: f'<li><i class="mk {m}"></i><b>{a}</b><span class="s">{s}</span><small>{d}</small></li>'
    return '<ul class="stat3">' + \
        row("held", t("China Ex certificate", "中国防爆合格证"), t("Issued", "已取得"), t("Ex db ib mb IIB T4 Gb. May 2024 to May 2029", "Ex db ib mb IIB T4 Gb，2024 年 5 月至 2029 年 5 月")) + \
        row("rev", "ATEX", t("Under review", "审核中"), t("Not yet certified. Planned Q4 2027", "尚未取得，计划 2027 年第四季度")) + \
        row("rev", "IECEx", t("Under review", "审核中"), t("Not yet certified. Planned Q1 2028", "尚未取得，计划 2028 年第一季度")) + "</ul>"


def status_full(L):
    t = T(L)
    pc = lambda y: f"{(y - 2024) / 6 * 100:.2f}%"
    bar = lambda c, a, b, s: f'<span class="bar {c}" style="left:{pc(a)};width:{(b - a) / 6 * 100:.2f}%">{s}</span>'
    now = f'<i class="now" style="left:{pc(2026.97)}"></i>'
    row = lambda m, n, s, use, why, bars: f'<div class="row"><div><h3>{n}</h3><p style="display:flex;gap:10px;margin-top:6px;font-weight:600"><i class="mk {m}"></i>{s}</p></div><div class="use">{use}<span>{why}</span></div><div class="tl">{bars}{now}</div></div>'
    return f'''<div class="cert"><div class="row yr"><div></div><div></div><div class="yrs num"><span>2024</span><span>2025</span><span>2026</span><span>2027</span><span>2028</span><span>2029</span></div></div>
{row("held", t("China Ex certificate", "中国防爆合格证"), t("Issued", "已取得"), t("You can use it today", "现在可以使用"), t("Zone 1 and Zone 2, groups IIA and IIB, in China", "中国境内 1 区、2 区，IIA、IIB 类气体"), bar("h", 2024.35, 2029.35, t('<span class="lg">Valid&nbsp;</span>May 2024 to May 2029', '<span class="lg">有效期&nbsp;</span>2024.5 至 2029.5')))}
{row("rev", "ATEX (2014/34/EU)", t("Under review", "审核中"), t("Not for use in the EU yet", "还不能在欧盟使用"), t("Application accepted Sept 2026, samples in test", "2026 年 9 月受理，样机试验中"), bar("r", 2026.7, 2027.83, t("Review", "审核")) + bar("t", 2027.83, 2030, t('<span class="lg">Planned from&nbsp;</span>Q4 2027', '<span class="lg">计划&nbsp;</span>2027 四季度')))}
{row("rev", "IECEx", t("Under review", "审核中"), t("No certificate to show yet", "目前没有证书可出示"), t("Needs a production quality audit, booked for Q3 2027", "须先通过生产质量审核，安排在 2027 年第三季度"), bar("r", 2026.7, 2028.08, t("Review", "审核")) + bar("t", 2028.08, 2030, t('<span class="lg">Planned from&nbsp;</span>Q1 2028', '<span class="lg">计划&nbsp;</span>2028 一季度')))}
{row("none", t("North America", "北美"), t("Not filed", "未申请"), t("We do not supply classified areas", "不向危险区域供货"), t("No application and no date", "没有申请，也没有时间表"), "")}
</div>
<p class="note" style="margin-top:14px">{t("The vertical line marks today, 22 December 2026. Dates after it are plans, not commitments by a certification body.", "竖线是今天，2026 年 12 月 22 日。之后的日期是我们的计划，不代表认证机构的承诺。")}</p>'''
