from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
import os

out = Path("comparisons/revised")
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--disable-gpu", "--disable-crash-reporter"])
    page = browser.new_page(reduced_motion="reduce")
    page.goto(os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000"))
    page.wait_for_selector("#send:enabled")
    page.evaluate("document.fonts.ready")
    for width in (1440, 375, 320, 911, 768):
        page.set_viewport_size(dict(width=width, height=900))
        page.evaluate("scrollTo(0,0)")
        page.screenshot(path=out / f"{width}.png", full_page=True)
        full = Image.open(out / f"{width}.png")
        for selector in (
            "#list",
            "#experience",
            "#about",
            "#education",
            "#mcp",
            "#contact",
        ):
            box = page.locator(selector).bounding_box()
            full.crop(
                (0, round(box["y"]), width, round(box["y"] + box["height"]))
            ).save(out / f"{width}-{selector[1:]}.png")
        if width in (1440, 375):
            page.click("#theme")
            page.evaluate("scrollTo(0,0)")
            page.screenshot(path=out / f"{width}-light.png", full_page=True)
            page.click("#theme")
    browser.close()
