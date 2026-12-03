#!/usr/bin/env python3
"""Build every translated page from the English ones.

    python3 tools/build-langs.py        (run from the repository root)

Sources (edit these):
  index.html, products.html   English pages
  tools/i18n/keys.json        the English snippets that get translated, in order
  tools/i18n/<lang>.txt       one line per key: "NNN|translated snippet"
                              "=" keeps the English text, URL keys are filled in automatically
  tools/i18n/<lang>.json      page-level strings + strings used by the JavaScript

Output: <lang>/index.html and <lang>/products.html for each language, the language
menu and hreflang links in every page (English included), and sitemap.xml.
The script stops and names the problem if a key is missing, so nothing is lost silently.
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
I18N = ROOT / "tools" / "i18n"
SITE = "https://magnails.gr/"

# code, native name, short label, og:locale  (order = order in the menu)
LANGS = [
    ("en", "English", "EN", "en_GB"), ("el", "Ελληνικά", "ΕΛ", "el_GR"), ("ru", "Русский", "RU", "ru_RU"),
    ("tr", "Türkçe", "TR", "tr_TR"), ("de", "Deutsch", "DE", "de_DE"), ("it", "Italiano", "IT", "it_IT"),
    ("fr", "Français", "FR", "fr_FR"), ("nl", "Nederlands", "NL", "nl_NL"), ("fi", "Suomi", "FI", "fi_FI"),
    ("bg", "Български", "BG", "bg_BG"),
]
PAGES = {"index": ("index.html", ""), "products": ("products.html", "products.html")}
URL_KEYS = ('"url": "https://magnails.gr/', '<link rel="canonical"', '<meta property="og:url"')


def url(lang, page):
    return SITE + ("" if lang == "en" else lang + "/") + PAGES[page][1]


def alternates(page):
    out = [f'  <link rel="alternate" hreflang="{c}" href="{url(c, page)}" />' for c, *_ in LANGS]
    out.append(f'  <link rel="alternate" hreflang="x-default" href="{url("en", page)}" />')
    return "\n".join(out)


def menu(lang, page, label, extra=""):
    base = "" if lang == "en" else "../"
    cur = next(l for l in LANGS if l[0] == lang)
    items = []
    for c, name, short, _ in LANGS:
        href = base + ("" if c == "en" else c + "/") + PAGES[page][1]
        href = href or "./"
        here = ' aria-current="page"' if c == lang else ""
        items.append(f'          <li><a href="{href}" hreflang="{c}" lang="{c}"{here}><b>{short}</b> {name}</a></li>')
    return (f'      <div class="lang{extra}" data-lang-menu>\n'
            f'        <button class="lang__btn" type="button" aria-expanded="false" aria-label="{label}: {cur[1]}">'
            f'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/>'
            f'<path d="M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
            f'<span>{cur[2]}</span></button>\n'
            f'        <ul class="lang__list">\n' + "\n".join(items) + '\n        </ul>\n      </div>')


def set_block(html, name, content, src, optional=False):
    pat = re.compile(rf"( *)<!-- i18n:{name} -->.*?<!-- /i18n:{name} -->", re.S)
    if not pat.search(html):
        if optional:
            return html
        sys.exit(f"{src}: marker <!-- i18n:{name} --> not found")
    return pat.sub(lambda m: f"{m.group(1)}<!-- i18n:{name} -->\n{content}\n{m.group(1)}<!-- /i18n:{name} -->", html, count=1)


def load_lines(lang, n):
    lines = {}
    for raw in (I18N / f"{lang}.txt").read_text(encoding="utf-8").splitlines():
        if not raw.strip():
            continue
        num, _, text = raw.partition("|")
        lines[int(num)] = text
    missing = [i for i in range(1, n + 1) if i not in lines]
    extra = [i for i in lines if i > n]
    if missing or extra:
        sys.exit(f"{lang}.txt: missing lines {missing[:10]} extra lines {extra[:10]}")
    return lines


def main():
    keys = json.loads((I18N / "keys.json").read_text(encoding="utf-8"))
    global PRODUCT_KEYS
    PRODUCT_KEYS = json.loads((I18N / "products-en.json").read_text(encoding="utf-8"))
    en_meta = json.loads((I18N / "en.json").read_text(encoding="utf-8"))
    sources = {p: (ROOT / f).read_text(encoding="utf-8") for p, (f, _) in PAGES.items()}

    # English pages: refresh menu + alternates in place
    for page, (f, _) in PAGES.items():
        html = set_block(sources[page], "alternates", alternates(page), f)
        html = set_block(html, "menu", menu("en", page, en_meta["langLabel"]), f)
        html = set_block(html, "menuhero", menu("en", page, en_meta["langLabel"], " lang--hero"), f, optional=True)
        html = set_block(html, "data", "", f)
        sources[page] = html
        (ROOT / f).write_text(html, encoding="utf-8")

    for code, name, short, locale in LANGS[1:]:
        if not (I18N / f"{code}.json").exists():
            print(f"skipped {code}/ (no tools/i18n/{code}.json yet)")
            continue
        meta = json.loads((I18N / f"{code}.json").read_text(encoding="utf-8"))
        lines = load_lines(code, len(keys))
        for page, (f, _) in PAGES.items():
            html = sources[page]
            html = set_block(html, "menu", menu(code, page, meta["langLabel"]), f)
            html = set_block(html, "menuhero", menu(code, page, meta["langLabel"], " lang--hero"), f, optional=True)
            prod = dict(meta["products"])
            for k in ("types", "text"):  # lists follow the order in products-en.json
                if isinstance(prod.get(k), list):
                    src_keys = PRODUCT_KEYS[k]
                    if len(prod[k]) != len(src_keys):
                        sys.exit(f"{code}.json: products.{k} has {len(prod[k])} items, expected {len(src_keys)}")
                    prod[k] = dict(zip(src_keys, prod[k]))
            data = {"ui": meta["ui"], "products": prod}
            html = set_block(html, "data", "  <script>window.I18N = " + json.dumps(data, ensure_ascii=False) + ";</script>", f)
            structural = [
                ('<html lang="en">', f'<html lang="{code}" data-base="../">'),
                ('src="assets/', 'src="../assets/'), ('href="assets/', 'href="../assets/'), ('poster="assets/', 'poster="../assets/'),
                ('href="css/', 'href="../css/'), ('src="js/', 'src="../js/'), ('href="favicon.ico"', 'href="../favicon.ico"'),
                ('<meta property="og:site_name"', f'<meta property="og:locale" content="{locale}" />\n  <meta property="og:site_name"'),
                ('content="MAG Nails &amp; Beauty Shop logo"', f'content="{meta["logoAlt"]}"'),
                ('aria-label="MAG Nails home"', f'aria-label="{meta["homeLabel"]}"'),
            ]
            for a, b in structural:
                html = html.replace(a, b)
            missing = []
            for i, k in enumerate(keys, 1):
                if k["page"] != page:
                    continue
                en = k["en"]
                if en.startswith(URL_KEYS):
                    tr = en.replace(SITE, SITE + code + "/")
                else:
                    tr = lines[i]
                    tr = en if tr.strip() == "=" else tr
                if en not in html:
                    missing.append(f"{i:03d} {en[:80]}")
                    continue
                html = html.replace(en, tr)
            html = html.replace('href="index.html"', 'href="./"')
            if missing:
                sys.exit(f"{code}/{f}: English snippets not found (update tools/i18n/keys.json):\n  " + "\n  ".join(missing))
            out = ROOT / code / f
            out.parent.mkdir(exist_ok=True)
            out.write_text(html, encoding="utf-8")
        print(f"built {code}/")

    # sitemap with all languages linked as alternates
    rows = ['<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    import datetime
    today = datetime.date.today().isoformat()
    for page in PAGES:
        for c, *_ in LANGS:
            rows.append(f"  <url>\n    <loc>{url(c, page)}</loc>")
            for c2, *_ in LANGS:
                rows.append(f'    <xhtml:link rel="alternate" hreflang="{c2}" href="{url(c2, page)}" />')
            rows.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{url("en", page)}" />')
            rows.append(f"    <lastmod>{today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>{'1.0' if page == 'index' else '0.8'}</priority>\n  </url>")
    rows.append("</urlset>\n")
    (ROOT / "sitemap.xml").write_text("\n".join(rows), encoding="utf-8")
    print("wrote sitemap.xml")


main()
