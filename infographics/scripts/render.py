#!/usr/bin/env python3
"""render.py: one 2x PNG per theme for an infographic page.

It waits for fonts, then finishes every animation, so the PNG shows the finished state.
It only renders and reports. It never decides the design.

Setup once:  pip install playwright && playwright install chromium

Usage:
  python3 scripts/render.py page.html --out renders
  python3 scripts/render.py page.html --out renders --selector "#canvas" --check

Options:
  --out DIR         where the PNGs go (default: renders)
  --selector CSS    screenshot only this element (default: #canvas if present, else the full page)
  --width N         desktop viewport width (default 1200)
  --themes a,b      theme names set on <html data-theme> (default: light,dark)
  --static          add ?static to the URL for pages that honor it
  --check           also run scripts/check.js at desktop width and at 390px for each theme
                    and write check-report.json next to the PNGs
"""
import argparse
import json
import pathlib
import sys

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Playwright is missing. Run: pip install playwright && playwright install chromium")

HERE = pathlib.Path(__file__).resolve().parent

FINISH = """
async () => {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  for (const a of document.getAnimations()) {
    try { a.finish(); } catch (e) { a.cancel(); }   // infinite ones cancel back to the finished base styles
  }
  await Promise.all(document.getAnimations().map(a => a.finished.catch(() => null)));
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  return document.fonts ? document.fonts.status : 'unknown';
}
"""


def set_theme(page, theme):
    page.evaluate(
        "(t) => { document.documentElement.setAttribute('data-theme', t); document.documentElement.dataset.theme = t; }",
        theme,
    )


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html")
    ap.add_argument("--out", default="renders")
    ap.add_argument("--selector")
    ap.add_argument("--width", type=int, default=1200)
    ap.add_argument("--themes", default="light,dark")
    ap.add_argument("--static", action="store_true")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()

    html = pathlib.Path(args.html).resolve()
    if not html.exists():
        sys.exit(f"Not found: {html}")
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    url = html.as_uri() + ("?static" if args.static else "")
    check_src = (HERE / "check.js").read_text()
    themes = [t.strip() for t in args.themes.split(",") if t.strip()]
    results = {}

    with sync_playwright() as p:
        browser = p.chromium.launch()
        # 2x PNGs at desktop width
        ctx = browser.new_context(viewport={"width": args.width, "height": 900}, device_scale_factor=2)
        page = ctx.new_page()
        page.goto(url, wait_until="load")
        for theme in themes:
            set_theme(page, theme)
            status = page.evaluate(FINISH)
            sel = args.selector or ("#canvas" if page.query_selector("#canvas") else None)
            target = out / f"{html.stem}-{theme}@2x.png"
            if sel:
                page.locator(sel).first.screenshot(path=str(target), animations="disabled")
            else:
                page.screenshot(path=str(target), full_page=True, animations="disabled")
            print(f"{target}  (fonts: {status})")
        ctx.close()

        if args.check:
            for width in (args.width, 390):
                ctx = browser.new_context(viewport={"width": width, "height": 900}, device_scale_factor=1)
                page = ctx.new_page()
                page.goto(url, wait_until="load")
                for theme in themes:
                    set_theme(page, theme)
                    page.evaluate(FINISH)
                    rep = page.evaluate(f"({check_src})()")
                    results[f"{theme}@{width}"] = rep
                    state = "PASS" if rep["pass"] else "FAIL"
                    counts = {k: len(v) for k, v in rep.items() if isinstance(v, list) and v}
                    if rep["fonts"]["problems"]:
                        counts["fonts"] = len(rep["fonts"]["problems"])
                    print(f"check {theme}@{width}: {state} {counts or ''}")
                    page.screenshot(path=str(out / f"{html.stem}-{theme}-{width}w.png"), full_page=True, animations="disabled")
                ctx.close()
            (out / "check-report.json").write_text(json.dumps(results, indent=2))
            print(out / "check-report.json")
        browser.close()


if __name__ == "__main__":
    main()
