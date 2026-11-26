#!/usr/bin/env python3
"""Render the bilingual Picks home page: / (zh) and /en/ (en)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"

PRODUCTS = [
    {
        "key": "pickup",
        "room_zh": "壹 / MEMORY",
        "room_en": "01 / MEMORY",
        "name": "Pickup",
        "slogan_zh": "把日子，拾起来。",
        "slogan_en": "Gather your days.",
        "href": "/products/pickup/",
        "github": "https://github.com/smartlotus/pickup-ios",
        "poster": "/products/pickup/assets/video-poster.png",
        "video": "/products/pickup/assets/pickup-ios-intro.mp4",
        "icon": "/products/pickup/assets/icon.png",
    },
    {
        "key": "pickplan",
        "room_zh": "贰 / INTENT",
        "room_en": "02 / INTENT",
        "name": "Pickplan",
        "slogan_zh": "做计划，说大白话。",
        "slogan_en": "Plans in plain words.",
        "href": "/products/pickplan/",
        "github": "https://github.com/smartlotus/pickplan-ios",
        "poster": "/products/pickplan/assets/video-poster.jpg",
        "video": "/products/pickplan/assets/pickplan-ios-intro.mp4",
        "icon": "/products/pickplan/assets/pickplanlogo.jpg",
    },
    {
        "key": "pickbank",
        "room_zh": "叁 / LEDGER",
        "room_en": "03 / LEDGER",
        "name": "PickBank",
        "slogan_zh": "把账，记明白。",
        "slogan_en": "Every cent, accounted.",
        "href": "/products/pickbank/",
        "github": "https://github.com/smartlotus/pickbank-ios",
        "poster": "/products/pickbank/assets/pets/rooms/cat_day.jpg",
        "video": "/products/pickbank/media/pickbank-ios-intro.mp4",
        "icon": "/products/pickbank/assets/pickbanklogo.jpg",
    },
]

T = {
    "zh": {
        "html_lang": "zh-Hans",
        "title": "Picks · 拾起日常",
        "description": "Picks 是一家独立软件公司，做三件原生 iOS / iPadOS 小软件：Pickup、Pickplan、PickBank。",
        "skip": "跳到主要内容",
        "nav_work": "作品",
        "nav_top": "回到顶部",
        "lang_label": "EN",
        "lang_href": "/en/",
        "lang_note": "Switch to English",
        "brand_aria": "Picks 首页",
        "kicker": "独立软件 · 原生打造",
        "hero_lines": ["拾起", "日常。"],
        "hero_sub": "三件原生 iOS / iPadOS 小软件。",
        "cta_work": "看看作品",
        "stage_aria": "Picks 三件产品",
        "object_aria": "进入 {name} 产品介绍",
        "scroll_cue": "下滑",
        "work_index": "01 — 03",
        "work_title": "三件作品",
        "enter": "进入",
        "open_product": "打开 {name} 完整产品页",
        "film_caption": "NATIVE FILM / HOVER",
        "prev": "上一件作品",
        "next": "下一件作品",
        "ledger": [
            ("原生打造", "NATIVE"),
            ("本地优先", "LOCAL-FIRST"),
            ("自由安装", "FREE TO INSTALL"),
        ],
        "closing": "拾起日常。",
        "footer_note": "© 2026 Picks",
    },
    "en": {
        "html_lang": "en",
        "title": "Picks · Pick up the everyday",
        "description": "Picks is an independent software company making three small native iOS / iPadOS apps: Pickup, Pickplan, and PickBank.",
        "skip": "Skip to content",
        "nav_work": "Work",
        "nav_top": "Back to top",
        "lang_label": "中文",
        "lang_href": "/",
        "lang_note": "切换到中文",
        "brand_aria": "Picks home",
        "kicker": "INDEPENDENT SOFTWARE · BUILT NATIVE",
        "hero_lines": ["PICK UP", "THE EVERYDAY."],
        "hero_sub": "Three small native apps for iPhone and iPad.",
        "cta_work": "See the work",
        "stage_aria": "The three Picks products",
        "object_aria": "Open the {name} product page",
        "scroll_cue": "SCROLL",
        "work_index": "01 — 03",
        "work_title": "The work",
        "enter": "Explore",
        "open_product": "Open the full {name} product page",
        "film_caption": "NATIVE FILM / HOVER",
        "prev": "Previous work",
        "next": "Next work",
        "ledger": [
            ("Built native", "原生"),
            ("Local-first", "本地"),
            ("Free to install", "自由"),
        ],
        "closing": "Pick up the everyday.",
        "footer_note": "© 2026 Picks",
    },
}


def render(lang: str) -> str:
    t = T[lang]
    other = "en" if lang == "zh" else "zh"
    ot = T[other]

    objects = []
    object_meta = [
        ("pickup", "--depth: 1; --x: 6%; --y: 4%; --delay: .1s", "Pickup", "MEMORY"),
        ("pickplan", "--depth: 1.4; --x: 55%; --y: 22%; --delay: .34s", "Pickplan", "INTENT"),
        ("pickbank", "--depth: .85; --x: 20%; --y: 62%; --delay: .58s", "PickBank", "LEDGER"),
    ]
    for key, style, name, meta in object_meta:
        p = next(pr for pr in PRODUCTS if pr["key"] == key)
        objects.append(f'''        <a class="product-object object-{key}" href="{p['href']}" style="{style}" aria-label="{t['object_aria'].format(name=name)}">
          <img src="{p['icon']}" alt="" width="112" height="112">
          <span class="object-label"><strong>{name}</strong><small>{meta}</small></span>
        </a>''')
    objects_html = "\n".join(objects)

    panels = []
    for p in PRODUCTS:
        room = p["room_zh"] if lang == "zh" else p["room_en"]
        slogan = p["slogan_zh"] if lang == "zh" else p["slogan_en"]
        panels.append(f'''            <article class="product-panel panel-{p['key']}" data-product-panel="{p['key']}" aria-labelledby="{p['key']}-title">
              <div class="panel-copy">
                <p class="instrument product-room">{room}</p>
                <h3 id="{p['key']}-title">{p['name']}</h3>
                <p class="product-slogan">{slogan}</p>
                <div class="panel-actions">
                  <a class="button button-primary" href="{p['href']}">{t['enter']} {p['name']}<span aria-hidden="true"> →</span></a>
                  <a class="text-link" href="{p['github']}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                </div>
              </div>
              <a class="panel-media" href="{p['href']}" aria-label="{t['open_product'].format(name=p['name'])}">
                <video muted loop playsinline preload="none" poster="{p['poster']}" data-hover-video>
                  <source src="{p['video']}" type="video/mp4">
                </video>
                <img class="panel-icon" src="{p['icon']}" alt="" width="88" height="88">
                <span class="media-caption instrument">{t['film_caption']}</span>
              </a>
            </article>''')
    panels_html = "\n\n".join(panels)

    ledger_cells = "\n".join(
        f'''        <li data-reveal="rise"><strong>{a}</strong><small class="instrument">{b}</small></li>'''
        for a, b in t["ledger"]
    )

    hero_lines = "\n          ".join(f"<span>{line}</span>" for line in t["hero_lines"])

    canonical = "/" if lang == "zh" else "/en/"

    return f'''<!doctype html>
<html lang="{t['html_lang']}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#050B12">
  <meta name="description" content="{t['description']}">
  <title>{t['title']}</title>
  <link rel="icon" href="/assets/picks-wave-tile.svg" type="image/svg+xml">
  <link rel="alternate" hreflang="{T[lang]['html_lang']}" href="{canonical}">
  <link rel="alternate" hreflang="{T[other]['html_lang']}" href="{'/' if other == 'zh' else '/en/'}">
  <link rel="preload" href="/assets/fusion-pixel-subset.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css">
  <script>document.documentElement.classList.add('js');</script>
  <script src="/app.js" defer></script>
</head>
<body data-lang="{lang}">
  <a class="skip-link" href="#main">{t['skip']}</a>
  <canvas id="tide-field" aria-hidden="true"></canvas>
  <div class="page-vignette" aria-hidden="true"></div>

  <header class="site-header" data-reveal="down">
    <a class="brand-lockup" href="{canonical}" aria-label="{t['brand_aria']}">
      <img src="/assets/picks-wave-tile.svg" alt="" width="34" height="34">
      <span class="brand-word">PICKS</span>
    </a>
    <nav class="site-nav" aria-label="Picks">
      <a href="#work">{t['nav_work']}</a>
      <a class="lang-toggle" href="{t['lang_href']}" hreflang="{T[other]['html_lang']}" aria-label="{t['lang_note']}">{t['lang_label']}</a>
    </nav>
  </header>

  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="instrument hero-kicker" data-reveal="fade">{t['kicker']}</p>
        <h1 id="hero-title" class="hero-title" data-reveal="rise">
          {hero_lines}
        </h1>
        <p class="hero-sub" data-reveal="rise">{t['hero_sub']}</p>
        <div class="hero-actions" data-reveal="rise">
          <a class="button button-primary" href="#work">{t['cta_work']}<span aria-hidden="true"> ↓</span></a>
        </div>
      </div>

      <div class="hero-stage" aria-label="{t['stage_aria']}">
        <img class="stage-wave" src="/assets/picks-wave.svg" alt="" aria-hidden="true">
{objects_html}
      </div>

      <p class="scroll-cue instrument" aria-hidden="true">{t['scroll_cue']}<span class="cue-line"></span></p>
    </section>

    <section class="work-section" id="work" aria-labelledby="work-title">
      <div class="rail-sticky">
        <div class="rail-heading">
          <p class="instrument" data-reveal="fade">{t['work_index']}</p>
          <h2 id="work-title" data-reveal="rise">{t['work_title']}</h2>
          <div class="rail-controls" aria-label="work navigation">
            <button type="button" class="rail-button" data-rail-prev aria-label="{t['prev']}">←</button>
            <button type="button" class="rail-button" data-rail-next aria-label="{t['next']}">→</button>
          </div>
        </div>

        <div class="rail-viewport">
          <div class="rail-track">
{panels_html}
          </div>
        </div>

        <div class="rail-progress" aria-hidden="true">
          <span class="rail-progress-fill"></span>
        </div>
      </div>
    </section>

    <section class="ledger-section" aria-label="Picks principles">
      <ul class="ledger-strip">
{ledger_cells}
      </ul>
    </section>

    <section class="closing-section" aria-labelledby="closing-title">
      <img class="closing-mark" src="/assets/picks-wave-tile.svg" alt="" width="72" height="72" data-reveal="rise">
      <h2 id="closing-title" data-reveal="rise">{t['closing']}</h2>
      <div class="closing-links" data-reveal="rise">
        <a href="/products/pickup/">Pickup</a>
        <a href="/products/pickplan/">Pickplan</a>
        <a href="/products/pickbank/">PickBank</a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>{t['footer_note']}</p>
    <a href="#main">{t['nav_top']} ↑</a>
  </footer>
</body>
</html>
'''


def main() -> None:
    (SITE / "en").mkdir(parents=True, exist_ok=True)
    (SITE / "index.html").write_text(render("zh"), encoding="utf-8")
    (SITE / "en" / "index.html").write_text(render("en"), encoding="utf-8")
    print("rendered zh → site/index.html, en → site/en/index.html")


if __name__ == "__main__":
    main()
