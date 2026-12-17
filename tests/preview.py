"""Capture the sharing card and touch icon from the local header and hero."""

from playwright.sync_api import sync_playwright
import os

with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--disable-gpu", "--disable-crash-reporter"])
    page = browser.new_page(
        viewport=dict(width=1200, height=630), reduced_motion="reduce"
    )
    page.goto(os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000"))
    page.wait_for_selector('#pause[aria-label="Play motion"]')
    page.evaluate("document.fonts.ready")
    page.add_style_tag(content="""
    header, .copy p,.copy .row,.controls,.strip,.online,.hero-status{display:none}
    .hero{height:630px;min-height:0;width:89%}
    .copy{padding:0}
    h1{font-size:99px}
    .role{font-size:27px}
    .visual{width:126%;margin-left:-12%}
    .intro{background:radial-gradient(ellipse at 76% 50%,#17325b,transparent 62%),#060a13}
    .hero:after{position:absolute;bottom:0;left:0;right:0;content:'';height:8px;background:linear-gradient(90deg,var(--a),var(--b),var(--c))}
    .brand{display:flex;font-size:27px;margin-bottom:32px}
    .brand svg{width:45px;height:45px}
    """)
    page.evaluate(
        "document.querySelector('.copy').prepend(document.querySelector('.brand'))"
    )
    page.evaluate(
        "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))"
    )
    page.screenshot(path="public/portfolio-preview.png")
    page.goto(os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000") + "/icon.svg")
    page.set_viewport_size(dict(width=180, height=180))
    page.screenshot(path="public/apple-touch-icon.png")
    browser.close()
