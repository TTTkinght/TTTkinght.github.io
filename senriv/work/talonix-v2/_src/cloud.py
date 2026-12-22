from layout import T, LOGO, legend

NAV = [("cloud-missions", "Missions", "任务"), ("cloud-alarms", "Alarms", "报警"), ("cloud-report", "Report", "报告")]


def shell(L, slug, title, body):
    t = T(L)
    R = "../" if L == "zh" else ""
    other = f"../{slug}.html" if L == "zh" else f"zh/{slug}.html"
    nav = "".join(f'<a href="{s}.html"{" class=on aria-current=page" if s == slug else ""}>{t(a, b)}</a>' for s, a, b in NAV)
    return f'''<!doctype html><html lang="{t("en", "zh-CN")}" data-root="{R}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} | Talon Cloud</title>
<link rel="icon" href="{R}img/icon.svg"><link rel="stylesheet" href="{R}css/site.css"><link rel="stylesheet" href="{R}css/cloud.css"></head><body><div class="app">
<header class="bar"><a class="logo" href="talon-cloud.html" aria-label="{t("Back to Talon Cloud", "返回 Talon Cloud 介绍")}">{LOGO}<span style="letter-spacing:0">Talon Cloud</span></a><nav aria-label="{t("Screens", "界面")}">{nav}</nav>
<div class="r"><span class="st">{t("Linjiang Chemical Park", "临江化工园")}</span><span class="st">{t("TX-4 no. 07: docked, 86%", "TX-4 07 号：充电中 86%")}</span><button id="night" aria-pressed="false"></button><a href="{other}" lang="{t("zh-CN", "en")}">{t("中文", "English")}</a></div></header>
{body}
</div><script src="{R}js/draw.js"></script><script src="{R}js/cloud.js"></script></body></html>'''


def missions(L, R):
    t = T(L)
    return f'''<main class="plan"><section class="left"><div class="hd"><h1>{t("Round 02, tank farm and pumps", "第 02 轮：罐区与机泵")}</h1><div class="row"><label>{t("Start", "出发时间")}<select id="start"><option>02:50</option><option>06:50</option><option>22:50</option></select></label><label>{t("Repeat", "重复")}<select><option>{t("Every 4 hours, nights", "夜间每 4 小时")}</option><option>{t("Once", "仅一次")}</option></select></label></div></div>
<ol class="list" id="stops"></ol><div class="sum num"><div>{t("Distance", "距离")}<b id="sDist"></b></div><div>{t("Time", "用时")}<b id="sTime"></b></div><div>{t("Battery", "耗电")}<b id="sBat"></b></div></div>
<p class="note" id="sEnd" style="padding:12px 24px 0;border-top:1px solid var(--l)"></p><div class="act" style="border-top:0"><button class="btn line" id="walk"></button><button class="btn" id="send"></button></div></section>
<section class="map"><div class="cv"><svg id="plan" class="pl" role="group" aria-label="{t("Site plan with zones and stops", "厂区平面图：分区与点位")}"></svg></div><div class="say" hidden role="alert"><b></b><span></span><button aria-label="{t("Dismiss", "关闭提示")}">×</button></div>
<div class="kb">{legend(L)}<span>{t("Red hatching: outside the certificate", "红色斜线：证书范围外")}</span><span style="flex:1"></span><button id="clear" style="text-decoration:underline;min-height:32px">{t("Reset the round", "恢复原路线")}</button></div></section></main>'''


def alarms(L, R):
    t = T(L)
    return f'''<main class="al"><section class="left"><div class="hd"><h1>{t("Alarms", "报警")} <span id="cnt" class="num"></span></h1><div class="seg"><button data-f="open" aria-pressed="true">{t("Open", "未关闭")}</button><button data-f="all" aria-pressed="false">{t("All", "全部")}</button></div></div><div class="q" id="queue" style="border-top:1px solid var(--l)"></div></section><section class="mid"></section><aside class="rt"></aside></main>'''


def report(L, R):
    t = T(L)
    return f'''<main class="rp"><section class="left"><h1>{t("Report", "巡检报告")}</h1><p class="note">{t("Generated 03:34, eleven seconds after TX-4 docked.", "03:34 生成，TX-4 回到充电桩后 11 秒。")}</p>
<button class="chk" id="only" aria-pressed="false"><i></i>{t("Exceptions only", "只看异常")}</button>
<div style="border-top:1px solid var(--l);padding-top:16px;display:grid;gap:12px"><label for="signer" style="color:var(--i);font-weight:600">{t("Shift lead", "值班长")}<input type="text" id="signer" value="{t("Luo Jianping", "罗建平")}"></label><p class="err bad" id="sErr" hidden>{t("Enter a name to sign.", "请填写签字人。")}</p><button class="btn" id="signBtn"></button><button class="btn line" id="print">{t("Print or save as PDF", "打印或存为 PDF")}</button></div></section>
<article class="sheet"><div class="top2"><div><h1>{t("Inspection report, round 02", "巡检报告，第 02 轮")}</h1><p style="margin-top:8px">{t("Linjiang Chemical Park, tank farm and pump house<br>22 December 2026, 02:50 to 03:34, TX-4 no. 07", "临江化工园，罐区与泵房<br>2026 年 12 月 22 日 02:50 至 03:34，TX-4 07 号")}</p></div><p class="num" style="white-space:nowrap">R-20261222-02</p></div>
<div class="kvs num"><div>{t("Readings", "读数")}<b>14</b></div><div>{t("Normal", "正常")}<b>10</b></div><div class="hi">{t("Exceptions", "异常")}<b>3</b></div><div>{t("Not read", "未读到")}<b>1</b></div></div>
<h2>{t("What needs attention", "需要处理")}</h2><div class="exs"><div><img src="{R}img/thermal.jpg" alt="{t("Thermal image of P-204B", "P-204B 热成像")}" style="object-position:75% 50%"><b>{t("P-204B, 78.4 °C", "P-204B，78.4 °C")}</b><p>{t("17.2 °C above P-204A.", "比 P-204A 高 17.2 °C。")} <a href="cloud-alarms.html#1182" data-st="1182"></a></p></div><div><span id="g1"></span><b>{t("V-117, LEL 6%", "V-117，可燃气 6% LEL")}</b><p>{t("Alert level is 5%.", "提醒值为 5%。")} <a href="cloud-alarms.html#1181" data-st="1181"></a></p></div><div><span id="g2"></span><b>{t("PI-302, 0.62 MPa", "PI-302，0.62 MPa")}</b><p>{t("Range is 0.40 to 0.55.", "范围 0.40 至 0.55。")} <a href="cloud-alarms.html#1180" data-st="1180"></a></p></div></div>
<h2>{t("All readings", "全部读数")}</h2><div class="tw"><table><thead><tr><th>{t("Point", "点位")}</th><th>{t("Measured", "项目")}</th><th>{t("Reading", "读数")}</th><th>{t("Limit", "限值")}</th><th>{t("Result", "结果")}</th></tr></thead><tbody id="rows"></tbody></table></div>
<div class="signed"><div id="sig"></div><p class="note">{t("TX-4 measures. The shift lead decides.", "TX-4 负责测量，值班长负责判断。")}</p></div></article></main>'''


def build_cloud(ROOT):
    for L in ("en", "zh"):
        t = T(L)
        R = "../" if L == "zh" else ""
        out = ROOT / "zh" if L == "zh" else ROOT
        for slug, fn, ti in (("cloud-missions", missions, t("Missions", "任务规划")), ("cloud-alarms", alarms, t("Alarms", "报警处理")), ("cloud-report", report, t("Report", "巡检报告"))):
            (out / f"{slug}.html").write_text(shell(L, slug, ti, fn(L, R)), encoding="utf-8")
