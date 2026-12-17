from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from threading import Thread
from pathlib import Path
import json, sys

out = Path("comparisons")
out.mkdir(exist_ok=True)
ref = len(sys.argv) == 1
prefix = "reference" if ref else "app"
if ref:

    class ReferenceHandler(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != "/Muhammad_Shariq_Portfolio.html":
                self.send_error(404)
                return
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(Path("Muhammad_Shariq_Portfolio.html").read_bytes())

    server = ThreadingHTTPServer(("127.0.0.1", 0), ReferenceHandler)
    Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/Muhammad_Shariq_Portfolio.html"
else:
    url = sys.argv[1]
with sync_playwright() as pw:
    b = pw.chromium.launch(args=["--disable-gpu", "--disable-crash-reporter"])
    p = b.new_page(reduced_motion="reduce")
    p.on("pageerror", lambda e: print(e))
    for w in (
        1440,
        375,
        320,
        360,
        388,
        389,
        390,
        414,
        534,
        535,
        536,
        739,
        740,
        741,
        768,
        909,
        910,
        911,
        1024,
        1079,
        1080,
        1081,
        1280,
        1920,
        2560,
    ):
        p.set_viewport_size(dict(width=w, height=900 if w > 910 else 812))
        if w in (1440, 375, 320):
            p.goto(url)
            p.evaluate("localStorage.clear()")
            p.reload()
            p.wait_for_selector(".pick")
            if not ref:
                p.wait_for_selector('#pause[aria-label="Play motion"]')
        p.evaluate("document.fonts.ready")
        p.evaluate(
            "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))"
        )
        metrics = p.evaluate(
            """()=>Object.fromEntries(['header','.brand','.hero','h1','.copy p','.primary','canvas','.strip','#feature','.window','.step','#list','.timeline','.story','.stack','form','footer'].map(s=>{let {x,y,width,height}=document.querySelector(s).getBoundingClientRect();return [s,[x,y+scrollY,width,height]]}))"""
        )
        (out / f"{prefix}-{w}.json").write_text(json.dumps(metrics))
        if w in (1440, 375):

            def shot(name, full=False):
                p.screenshot(path=out / f"{prefix}-{w}-{name}.png", full_page=full)

            shot("dark", True)
            p.click("#theme")
            if w == 375:
                p.click("#menu")
            shot("light")
            if w == 375:
                p.keyboard.press("Escape")
            p.get_by_text("Web", exact=True).first.click()
            p.locator(".pick").nth(1).click()
            p.wait_for_function(
                "document.querySelector('.details h3').textContent==='TradeConnect'"
            )
            shot("work")
            p.locator("form").scroll_into_view_if_needed()
            shot("contact")
    b.close()
