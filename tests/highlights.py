from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import os

out = Path("comparisons/highlights")
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--disable-gpu", "--disable-crash-reporter"])
    page = browser.new_page(reduced_motion="reduce")
    page.goto(os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000"))
    page.wait_for_selector("#send:enabled")
    page.evaluate("document.fonts.ready")
    for width in (1440, 320, 375, 390, 414, 768, 911, 1024, 1280):
        page.set_viewport_size(dict(width=width, height=960 if width > 1080 else 812))
        page.evaluate("scrollTo(0,0)")
        print(
            width,
            page.evaluate(
                """()=>[...document.querySelectorAll('.hero .flow>*:not(dialog)')].map(e=>e.getBoundingClientRect().top)"""
            ),
        )
        page.screenshot(path=out / f"{width}-hero.png")
        page.click(".quick-view")
        sheet = page.get_by_role("dialog")
        expect(sheet).to_be_visible()
        assert sheet.evaluate("e=>e.scrollWidth===e.clientWidth")
        page.screenshot(path=out / f"{width}-resume.png")
        page.keyboard.press("Escape")
        if width in (1440, 375, 320):
            page.locator("#list").evaluate("e=>e.scrollIntoView()")
            page.screenshot(path=out / f"{width}-projects.png")
            page.click("#theme")
            page.evaluate("scrollTo(0,0)")
            page.screenshot(path=out / f"{width}-light.png")
            page.click("#theme")
    browser.close()
