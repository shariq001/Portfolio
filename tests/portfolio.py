"""Run against the production preview and optionally a separate mocked form build."""

import ast
import json
import os
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

url = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:3000")
source = Path("Muhammad_Shariq_Portfolio.html").read_text("utf8")
pdf = Path("Muhammad Shariq Resume Updated.pdf").read_bytes()
assert (
    pdf.startswith(b"%PDF-") and pdf == Path("public/Muhammad_Shariq.pdf").read_bytes()
)
assert re.search(rb"/Count\s+1\b", pdf)
projects = ast.literal_eval(
    source.split("const projects=")[1]
    .split("\n\n")[0]
    .replace("base+'", "'https://mushariq01.github.io/SEM3-")
)
stages = ast.literal_eval(source.split("const stages=")[1].split("\nconst tech")[0])
hues = ast.literal_eval(source.split("const hues=")[1].split(",signs")[0])
errors = []


def open_page(browser, target=url, **opts):
    page = browser.new_page(reduced_motion="reduce", **opts)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on(
        "console",
        lambda msg: (
            errors.append(msg.text)
            if msg.type in ("warning", "error")
            and target == url
            and not msg.location.get("url", "").startswith("https://formspree.io/f/")
            else None
        ),
    )
    response = page.goto(target)
    assert (
        response.ok and "Career Vixa" in response.text() and "GIAIC" in response.text()
    )
    page.wait_for_selector("#send:enabled", timeout=30000)
    page.evaluate("document.fonts.ready")
    return page


def responsive(page):
    for width in [
        320,
        360,
        375,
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
        1440,
        1920,
        2560,
    ]:
        page.set_viewport_size(dict(width=width, height=350 if width == 741 else 850))
        assert page.evaluate(
            "document.documentElement.scrollWidth <= innerWidth"
        ), width
        assert page.evaluate(
            """()=>[...document.querySelectorAll('button,a:not(.skip),.step,.panel,h1,h2,.field,.tags,.socials')].every(e=>!e.clientWidth || e.scrollWidth<=e.clientWidth+1)"""
        ), width
        assert page.evaluate(
            "document.querySelector('.brand').getBoundingClientRect().right < document.querySelector('#theme').getBoundingClientRect().left"
        ), width
        assert page.locator("#menu").is_visible() == (width <= 910)
        assert len(
            page.locator("#list")
            .evaluate("e=>getComputedStyle(e).gridTemplateColumns")
            .split()
        ) == (1 if width <= 535 else 2 if width <= 910 else 3)
    print("Responsive checks passed")


def navigation(page):
    page.set_viewport_size(dict(width=375, height=812))
    menu = page.locator("#menu")
    menu.focus()
    page.keyboard.press("Enter")
    expect(page.locator("nav a").first).to_be_focused()
    page.keyboard.press("Escape")
    expect(menu).to_be_focused()
    menu.click()
    page.mouse.click(10, 450)
    expect(menu).to_have_attribute("aria-expanded", "false")
    menu.click()
    page.click('nav [href="#work"]')
    expect(menu).to_have_attribute("aria-expanded", "false")
    menu.click()
    page.set_viewport_size(dict(width=1440, height=800))
    expect(menu).to_have_attribute("aria-expanded", "false")
    for section in [
        "home",
        "work",
        "experience",
        "about",
        "education",
        "stack",
        "contact",
        "home",
    ]:
        page.click(f'header a[href="#{section}"]')
        page.wait_for_function(
            """id=>Math.abs(document.getElementById(id).getBoundingClientRect().top-79)<2 || scrollY+innerHeight>=document.documentElement.scrollHeight-1""",
            arg=section,
        )
    page.reload()
    page.wait_for_selector("#send:enabled")
    page.click("#theme")
    page.reload()
    expect(page.locator("#theme")).to_have_attribute("aria-label", "Use dark theme")
    page.click(".quick-view")
    expect(page.get_by_role("dialog")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator(".quick-view")).to_be_focused()
    page.click(".quick-view")
    page.click('.sheet-actions a[href="#contact"]')
    expect(page.get_by_role("dialog")).not_to_be_visible()
    assert page.url.endswith("#contact")
    expect(page.locator("[download]")).to_have_count(4)
    for link in page.locator("[download]").all():
        if not link.is_visible():
            page.click(".quick-view")
        with page.expect_download() as download:
            link.click()
        assert download.value.suggested_filename == "Muhammad_Shariq.pdf"
        assert download.value.path().read_bytes() == pdf
        page.keyboard.press("Escape")
    page.click('.overview [href="#feature"]')
    expect(page.locator(".details h3")).to_have_text("AI Daily Briefing")
    print("Navigation, theme and download passed")


def work(page):
    for label, count in [("AI agents", 2), ("Web", 4), ("University", 3), ("All", 9)]:
        button = page.get_by_role("button", name=label, exact=True)
        button.click()
        expect(page.locator(".pick")).to_have_count(count)
        expect(page.locator(".pick").first).to_have_attribute("aria-pressed", "true")
    page.set_viewport_size(dict(width=320, height=700))
    for i, project in enumerate(projects):
        pick = page.locator(".pick").nth(i)
        pick.press("Enter")
        expect(pick).to_have_attribute("aria-pressed", "true")
        expect(page.locator(".details h3")).to_have_text(project[0])
        page.locator(".build-note summary").click()
        expect(page.locator(".build-note div")).to_be_visible()
        expect(page.locator(".details p")).to_have_text(project[3].strip())
        assert page.locator(".details a").evaluate_all("els=>els.map(a=>a.href)") == [
            project[4],
            *project[9:],
        ]
        assert (
            page.locator(".stage").evaluate("e=>e.style.getPropertyValue('--t').trim()")
            == hues[i]
        )
        expect(page.locator(".workflow-title")).to_have_text(stages[i][0])
        assert all(
            step in text
            for step, text in zip(
                stages[i][1:], page.locator(".step").all_text_contents()
            )
        )
        assert page.evaluate(
            "document.documentElement.scrollWidth===innerWidth && [...document.querySelectorAll('.step')].every(e=>e.scrollWidth<=e.clientWidth+1)"
        )
    print("All projects passed")


def motion(page):
    page.evaluate("scrollTo(0,0)")
    page.click("#pause")
    diagram = page.locator("#mcp svg")
    assert diagram.evaluate("e=>e.getAnimations({subtree:true}).length>=3")
    packet = page.locator("#mcp path[pathLength]").first
    offset = packet.evaluate("e=>getComputedStyle(e).strokeDashoffset")
    page.wait_for_function(
        "n=>getComputedStyle(document.querySelector('#mcp path[pathLength]')).strokeDashoffset!==n",
        arg=offset,
        timeout=6000,
    )
    page.mouse.move(150, 200)
    page.wait_for_function(
        "document.documentElement.style.getPropertyValue('--cursor')"
    )
    frame = "document.querySelector('canvas').toDataURL()"
    page.wait_for_function("data=>" + frame + "!==data", arg=page.evaluate(frame))
    page.click("#pause")
    assert diagram.evaluate("e=>e.getAnimations({subtree:true}).length===0")
    frozen = page.evaluate(frame)
    page.wait_for_timeout(150)
    assert frozen == page.evaluate(frame)
    page.click("#theme")
    assert frozen != page.evaluate(frame)
    page.set_viewport_size(dict(width=640, height=450))
    assert page.evaluate(
        "document.querySelector('canvas').width===document.querySelector('canvas').clientWidth*2"
    )
    print("Motion passed")


def form(page, enabled=False):
    posts = []

    def intercept(route):
        posts.append(route.request)
        if len(posts) == 1:
            route.fulfill(status=500, json={})
        elif len(posts) == 2:
            route.abort()
        else:
            route.fulfill(status=200, json={"ok": True})

    page.route("**/f/**", intercept)
    requests = []
    page.on("request", lambda req: requests.append(req.url))
    name = page.locator("[name=name]")
    message = page.locator("textarea")
    send = page.locator("#send")
    expect(send).to_contain_text("Send message" if enabled else "Preview message")
    name.fill("   ")
    message.fill("<b>test</b>")
    page.fill("[name=email]", "invalid")
    send.click()
    assert not posts
    page.fill("[name=email]", "test@example.invalid")
    send.click()
    assert not posts
    name.fill("Test")
    if not enabled:
        send.click()
        expect(page.locator("#feedback")).to_contain_text("<b>test</b>")
        assert not requests and not posts and message.input_value()
        assert not page.locator("#feedback b").count()
    else:
        for _ in range(2):
            send.click()
            expect(page.locator("#feedback")).to_contain_text("Delivery could not")
            expect(send).to_be_enabled()
            assert message.input_value()
        send.evaluate("b=>{b.click();b.click()}")
        expect(page.locator("#feedback")).to_contain_text("was sent")
        assert not message.input_value() and len(posts) == 3
        req = posts[0]
        if os.getenv("EXPECTED_ENDPOINT"):
            assert req.url == os.environ["EXPECTED_ENDPOINT"]
        assert req.method == "POST" and req.headers["accept"] == "application/json"
        assert all(
            f'name="{field}"' in req.post_data
            for field in ["name", "email", "message", "topic", "_gotcha"]
        )
    print("Mock delivery passed" if enabled else "Preview passed")


with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--disable-gpu", "--disable-crash-reporter"])
    page = open_page(browser)
    assert not re.search(
        r"(?i)[\w.+-]+@[\w.-]+\.[a-z]{2,}|mailto:|tel:|(?:\+92|03)\d{9}",
        page.inner_text("body") + page.title(),
    )
    canonical = "https://muhammad---shariq.vercel.app/"
    assert page.locator('link[rel="canonical"]').get_attribute(
        "href"
    ) == canonical.rstrip("/")
    for key in ["og:image", "twitter:image"]:
        assert (
            page.locator(f'meta[property="{key}"],meta[name="{key}"]').get_attribute(
                "content"
            )
            == canonical + "portfolio-preview.png"
        )
    assert page.locator('meta[property="og:url"]').get_attribute(
        "content"
    ) == canonical.rstrip("/")
    assert (
        json.loads(page.locator('script[type="application/ld+json"]').text_content())[
            "mainEntity"
        ]["name"]
        == "Muhammad Shariq"
    )
    assert canonical + "sitemap.xml" in page.request.get(url + "/robots.txt").text()
    assert (
        "<loc>" + canonical + "</loc>" in page.request.get(url + "/sitemap.xml").text()
    )
    for path in ["/icon.svg", "/apple-touch-icon.png", "/portfolio-preview.png"]:
        assert page.request.get(url + path).ok
    assert page.locator('link[rel="icon"][href*="icon.svg"]').count()
    assert "GIAIC" not in page.inner_text("#experience")
    assert "GIAIC" in page.inner_text("#education")
    assert not page.locator("#education .goal").count()
    print("SEO, assets and section checks passed")
    page.click(".mcp-link")
    assert abs(page.locator("#mcp").bounding_box()["y"] - 79) < 2
    assert page.locator("#mcp svg").evaluate(
        "e=>e.getAnimations({subtree:true}).length===0"
    )
    page.evaluate("scrollTo(0,0)")
    responsive(page)
    navigation(page)
    work(page)
    form(page, "Send message" in page.inner_text("#send"))
    page.close()
    page = open_page(browser, device_scale_factor=2)
    motion(page)
    page.add_init_script(
        "Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})"
    )
    page.goto("about:blank")
    page.goto(url + "/#about")
    page.wait_for_selector("#send:enabled")
    page.wait_for_function(
        "Math.abs(document.querySelector('#about').getBoundingClientRect().top-66)<2",
        timeout=3000,
    )
    page.click("#theme")
    expect(page.locator("html")).to_have_class(re.compile("light"))
    if os.getenv("MOCK_URL"):
        form(open_page(browser, os.environ["MOCK_URL"]), True)
    browser.close()
    webkit = os.getenv("WEBKIT_BIN", pw.webkit.executable_path)
    if Path(webkit).exists():
        browser = pw.webkit.launch(executable_path=webkit)
        page = open_page(
            browser,
            is_mobile=True,
            has_touch=True,
            device_scale_factor=2,
            viewport=dict(width=375, height=812),
        )
        page.click("#menu")
        page.click('nav a[href="#work"]')
        expect(page.locator("#menu")).to_have_attribute("aria-expanded", "false")
        assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
        Path("comparisons").mkdir(exist_ok=True)
        page.screenshot(path="comparisons/webkit.png")
        browser.close()
        print("WebKit passed")
    assert not errors, errors
