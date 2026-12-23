#!/usr/bin/env python3
"""依 site.js 的 SITE_URL，重新產生 s/ 底下 8 個分享頁，並更新首頁的預覽標籤。"""
import html, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
base = re.search(r'SITE_URL="([^"]*)"', (root / "site.js").read_text("utf8")).group(1)
if not base.startswith("https://"):
    sys.exit("請先在 site.js 填入 https:// 開頭的 SITE_URL")
base = base.rstrip("/") + "/"
CTA = "一起來測測企業的永續準備度，看看哪個代表字最能凸顯公司的永續價值。"

def tags(title, desc, url, img):
    e = lambda v: html.escape(v, quote=True)
    rows = [("property", "og:type", "website"), ("property", "og:site_name", "ESG 會客室"),
            ("property", "og:locale", "zh_TW"), ("property", "og:title", title),
            ("property", "og:description", desc), ("property", "og:url", url),
            ("property", "og:image", img), ("property", "og:image:type", "image/jpeg"),
            ("property", "og:image:width", "1200"), ("property", "og:image:height", "630"),
            ("name", "twitter:card", "summary_large_image"), ("name", "twitter:title", title),
            ("name", "twitter:description", desc), ("name", "twitter:image", img)]
    return "\n".join(f'<meta {a}="{k}" content="{e(v)}">' for a, k, v in rows)

app = (root / "app.js").read_text("utf8")
types = re.findall(r'"([01]{3})":\{c:"([^"]+)",n:"([^"]+)",d:"([^"]+)"', app)
assert len(types) == 8, "app.js 裡應該有 8 種類型"
(root / "s").mkdir(exist_ok=True)
for key, char, name, _ in types:
    title = f"我們的公司代表字是「{char}」：{name}"
    page = f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}｜ESG 會客室</title>
{tags(title, CTA, f"{base}s/{key}.html", f"{base}s/{key}.jpg")}
<script>location.replace("../")</script>
</head>
<body><p><a href="../">前往 ESG 會客室，測測企業的永續準備度</a></p></body>
</html>
"""
    (root / "s" / f"{key}.html").write_text(page, "utf8")
idx = root / "index.html"
t = idx.read_text("utf8")
block = "<!-- og -->\n" + tags("ESG 會客室｜測測企業的永續準備度", CTA, base, base + "s/home.jpg") + "\n<!-- /og -->\n"
t = re.sub(r"<!-- og -->.*?<!-- /og -->\n", "", t, flags=re.S).replace("<link rel=\"preconnect\"", block + "<link rel=\"preconnect\"", 1)
idx.write_text(t, "utf8")
print("完成：", base)
