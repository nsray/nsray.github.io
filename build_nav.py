#!/usr/bin/env python3
"""
build_nav.py — Connect every page on nsray.github.io to one shared site
directory, so no page is a dead end.

What it does
------------
1. Injects a floating "site directory" nav into every HTML page, wrapped in
   <!-- site-nav:start --> / <!-- site-nav:end --> markers so the script is
   idempotent (re-running refreshes the block, never duplicates it).
   The directory links: Home (/en) · Instructions · Website Policy ·
   Social Media · GitHub · Official Website.
2. Injects the matching styles once per page <head>.
3. Rebuilds sitemap.xml from the pages that actually exist on disk.

The 404 page and the root redirect shell are skipped on purpose: the 404 page
already carries its own "Return to Home" control plus a fixed footer, and the
root page is a pure redirect.

Run after adding pages or changing routes:

    python3 scripts/build_nav.py

Standard library only.
"""

from __future__ import annotations

import re
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://nsray.github.io"
NAV_START = "<!-- site-nav:start -->"
NAV_END = "<!-- site-nav:end -->"

# Pages that must not receive the dock (see module docstring).
SKIP = {"index.html", "404.html", "instructions/index.html"}

# (key, label, href, title)
NAV_LINKS: tuple[tuple[str, str, str, str], ...] = (
    ("home", "Home", "/en", "Home — Nabajit Shivam Ray"),
    ("instructions", "Instructions", "/en/instructions", "Official instructions"),
    ("social", "Social Media", "/social-media", "Official social media hub"),
    ("github", "GitHub", "https://github.com/nsray", "Source repository on GitHub"),
    ("website", "Official Website", "https://nsray.vercel.app", "Official main website"),
)

# Which nav entry counts as "current" for a given page.
CURRENT_PAGE = {
    "en/index.html": "home",
    "en/instructions/index.html": "instructions",
}
ROUTE_CURRENT = {
    "social-media": "social",
}

NAV_CSS = """/* site-nav:v1 */
.nav-dock{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:90;display:flex;gap:6px;max-width:min(94vw,560px);overflow-x:auto;padding:7px;border-radius:999px;background:rgba(8,10,20,.82);border:1px solid rgba(255,201,120,.26);box-shadow:0 12px 34px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.06);-webkit-backdrop-filter:blur(14px) saturate(1.1);backdrop-filter:blur(14px) saturate(1.1);scrollbar-width:none;font-family:system-ui,-apple-system,'Segoe UI',sans-serif}
.nav-dock::-webkit-scrollbar{display:none}
.nav-dock .nav-link{flex:0 0 auto;padding:7px 13px;border-radius:999px;font-size:.78rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#d8d2c4;text-decoration:none;white-space:nowrap;transition:background .18s ease,color .18s ease}
.nav-dock .nav-link:hover{background:rgba(255,201,120,.16);color:#ffe6bd}
.nav-dock .nav-link:focus-visible{outline:2px solid #ffc978;outline-offset:2px}
.nav-dock .nav-link[aria-current="page"]{background:rgba(255,201,120,.22);color:#fff3dc;box-shadow:inset 0 0 0 1px rgba(255,201,120,.45)}
body:has(>.nav-dock){padding-bottom:calc(72px + env(safe-area-inset-bottom))}
@media(max-width:380px){.nav-dock .nav-link{font-size:.72rem;padding:6px 10px}}
@media(prefers-reduced-motion:reduce){.nav-dock .nav-link{transition:none}}
/* end site-nav */"""

NAV_BLOCK_RE = re.compile(re.escape(NAV_START) + r".*?" + re.escape(NAV_END), re.DOTALL)
NAV_STYLE_RE = re.compile(r"<style>/\* site-nav:v\d+ \*/.*?/\* end site-nav \*/</style>\n?", re.DOTALL)


def active_key(text: str, rel: str) -> str:
    """data-nav="..." on a page wins; otherwise fall back to route tables."""
    m = re.search(r'data-nav="([a-z]+)"', text)
    if m:
        return m.group(1)
    if rel in CURRENT_PAGE:
        return CURRENT_PAGE[rel]
    top = rel.split("/")[0]
    return ROUTE_CURRENT.get(top, "")


def render_nav(active: str) -> str:
    items = []
    for key, label, href, title in NAV_LINKS:
        attrs = [f'class="nav-link"', f'href="{href}"', f'title="{escape(title, {chr(34): "&quot;"})}"']
        if href.startswith("https://"):
            attrs.append('target="_blank" rel="noopener"')
        if key == active:
            attrs.append('aria-current="page"')
        items.append(f'<a {" ".join(attrs)}>{label}</a>')
    return (
        f'{NAV_START}<nav class="nav-dock" aria-label="Site directory">'
        f'{"".join(items)}</nav>{NAV_END}'
    )


def render_page(text: str, rel: str) -> str:
    # Refresh semantics: drop any previous nav style + dock, then re-inject.
    text = NAV_STYLE_RE.sub("", text)
    text = text.replace("</head>", f"<style>{NAV_CSS}</style>\n</head>", 1)
    text = NAV_BLOCK_RE.sub("", text)
    return text.replace("</body>", f"{render_nav(active_key(text, rel))}</body>", 1)


def build_sitemap() -> str:
    routes: list[str] = []
    seen: set[str] = set()

    for p in sorted(ROOT.rglob("index.html")):
        rel = p.relative_to(ROOT).as_posix()
        if rel in {"index.html", "instructions/index.html"}:  # redirect shells, not indexable routes
            continue
        route = ("/" + rel[: -len("index.html")]).rstrip("/") or "/"
        if route not in seen:
            seen.add(route)
            routes.append(route)

    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    lines += [f"  <url><loc>{escape(SITE + route)}</loc></url>" for route in routes]
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def main() -> int:
    changed = 0
    total = 0
    for p in sorted(ROOT.rglob("*.html")):
        rel = p.relative_to(ROOT).as_posix()
        if rel in SKIP:
            continue
        old = p.read_text(encoding="utf-8")
        new = render_page(old, rel)
        total += 1
        if new != old:
            p.write_text(new, encoding="utf-8")
            changed += 1

    (ROOT / "sitemap.xml").write_text(build_sitemap(), encoding="utf-8")
    print(f"Connected {total} page(s) ({changed} updated); rebuilt sitemap.xml.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
