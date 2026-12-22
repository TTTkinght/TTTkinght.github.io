"""python3 build.py  ->  writes *.html and zh/*.html next to _src."""
import pathlib
import re
from booth import build_booth
from cloud import build_cloud
from deck import build_deck
from layout import shell
from pages import PAGES

def nobreak(html):
    """Keep TX-4 on one line in running text; options and SVG text stay untouched."""
    a, m = html.split("<main", 1)
    m, z = m.split("</main>", 1)
    return a + "<main" + re.sub(r">([^<>]*TX-4[^<>]*)<", lambda k: ">" + k[1].replace("TX-4", '<span class="nb">TX-4</span>') + "<", m) + "</main>" + z


ROOT = pathlib.Path(__file__).resolve().parent.parent
for L in ("en", "zh"):
    out = ROOT / "zh" if L == "zh" else ROOT
    out.mkdir(exist_ok=True)
    i = 1 if L == "zh" else 0
    for slug, (fn, title, desc) in PAGES.items():
        (out / f"{slug}.html").write_text(nobreak(shell(L, slug, title[i], desc[i], fn(L, "../" if L == "zh" else ""))), encoding="utf-8")
build_cloud(ROOT)
build_deck(ROOT)
build_booth(ROOT)
print("built")
