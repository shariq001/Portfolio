"""Inspect the production build and the Strict Mode development server."""

import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--disable-gpu", "--disable-crash-reporter"])
    for url in filter(
        None,
        [os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000"), os.getenv("MOCK_URL")],
    ):
        p = browser.new_page(viewport=dict(width=1440, height=900))
        p.add_init_script("""
        window.shifts=0; window.draws=0; window.pointers=new Set()
        new PerformanceObserver(entries=>{
            for(const e of entries.getEntries())if(!e.hadRecentInput) shifts+=e.value
        }).observe({type:'layout-shift', buffered:true})
        const clear=CanvasRenderingContext2D.prototype.clearRect
        CanvasRenderingContext2D.prototype.clearRect=function(...args){
            if(this.canvas.closest('.visual'))draws++
            return clear.apply(this,args)
        }
        for(const key of ['addEventListener','removeEventListener']){
            const original=window[key]
            window[key]=function(...args){
                if(args[0]==='pointermove')pointers[key==='addEventListener'?'add':'delete'](args[1])
                return original.apply(this,args)
            }
        }
        """)
        p.goto(url)
        p.wait_for_function("draws>3")
        p.wait_for_timeout(1100)
        print(url, p.evaluate("({shifts,draws,listeners:pointers.size})"))
        assert p.evaluate("shifts<0.1 && pointers.size===1")
        p.evaluate("draws=0")
        p.wait_for_timeout(1000)
        assert 1 < p.evaluate("draws") < 34
        p.evaluate("scrollTo({top:document.body.scrollHeight,behavior:'instant'})")
        p.wait_for_timeout(300)
        before = p.evaluate("draws")
        p.wait_for_timeout(300)
        assert p.evaluate("draws") == before
        p.evaluate("scrollTo({top:0,behavior:'instant'})")
        p.wait_for_function("n=>draws>n", arg=before)
        for _ in range(4):
            p.click("#pause")
        assert p.evaluate("pointers.size===1")
        session = p.context.new_cdp_session(p)
        session.send("Emulation.setPageScaleFactor", {"pageScaleFactor": 2})
        assert p.evaluate("visualViewport.scale===2")
        session.send("Emulation.setPageScaleFactor", {"pageScaleFactor": 1})
        # Also check reflow with the effective CSS viewport halved.
        session.send(
            "Emulation.setDeviceMetricsOverride",
            dict(width=720, height=450, deviceScaleFactor=2, mobile=False),
        )
        assert p.evaluate(
            "innerWidth===720 && document.documentElement.scrollWidth===720"
        )
        p.close()
    browser.close()
