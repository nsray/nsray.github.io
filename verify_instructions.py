#!/usr/bin/env python3
"""
verify_instructions.py — Verify that docs/INSTRUCTIONS.md, meta.json, the
protected SVG portraits, and the connected-page navigation are present and
valid.

Connected-page checks (added by scripts/build_nav.py):
  * every HTML page except the root redirect and 404 carries the site nav,
  * every site-nav target exists on disk (relative links) or is https,
  * sitemap.xml lists every route that exists on disk.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAV_START = "<!-- site-nav:start -->"
SKIP_NAV = {"index.html", "404.html", "instructions/index.html"}


def fail(message: str) -> int:
    print(message, file=sys.stderr)
    return 1


def verify_connected_pages() -> int:
    nav_targets: set[str] = set()
    for page in sorted(ROOT.rglob("*.html")):
        rel = page.relative_to(ROOT).as_posix()
        text = page.read_text(encoding="utf-8")
        if rel in SKIP_NAV:
            continue
        if NAV_START not in text:
            return fail(f"Page is not connected (missing site nav): {rel}")
        for href in re.findall(r'class="nav-link" href="([^"]+)"', text):
            nav_targets.add(href)

    if not nav_targets:
        return fail("Site nav has no links — run python3 scripts/build_nav.py")

    for href in nav_targets:
        if href.startswith("https://"):
            continue
        target = ROOT / href.lstrip("/")
        if not (target.is_file() or (target / "index.html").is_file()):
            return fail(f"Site nav points at a missing page: {href}")

    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    listed = set(re.findall(r"<loc>https://nsray\.github\.io(/[^<]*)</loc>", sitemap))
    missing = []
    for page in ROOT.rglob("index.html"):
        rel = page.relative_to(ROOT).as_posix()
        if rel in {"index.html", "instructions/index.html"}:
            continue
        route = ("/" + rel[: -len("index.html")]).rstrip("/") or "/"
        if route not in listed:
            missing.append(route)
    if missing:
        return fail("Routes missing from sitemap.xml: " + ", ".join(sorted(missing)))

    return 0


def main() -> int:
    required_files = [
        ROOT / "README.md",
        ROOT / "docs" / "INSTRUCTIONS.md",
        ROOT / "onboarding.md",
        ROOT / "meta.json",
        ROOT / "src" / "portrait.ts",
        ROOT / "scripts" / "build_nav.py",
    ]
    missing = [str(p.relative_to(ROOT)) for p in required_files if not p.exists()]
    if missing:
        return fail("Missing required files: " + ", ".join(missing))

    meta = json.loads((ROOT / "meta.json").read_text(encoding="utf-8"))
    assert meta["official_website"] == "https://nsray.vercel.app"
    assert meta["canonical_website"] == "https://nabajitshivamray.vercel.app"

    if verify_connected_pages() != 0:
        return 1

    print("All instructions, policies, metadata, code-rendered portrait, and page connections verified.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
