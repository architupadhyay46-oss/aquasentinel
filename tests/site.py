"""Run with Python, Playwright and Chrome installed."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("requestfailed", lambda request: errors.append(request.url))
    for width in (320, 390, 768, 1024, 1440):
        page.set_viewport_size({"width": width, "height": 850})
        for path in root.glob("*.html"):
            page.goto(path.as_uri())
            assert page.locator("h1").count() == 1
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, path)
            for href in page.locator("a").evaluate_all("links => links.map(a => a.getAttribute('href'))"):
                assert (root / href).is_file(), href
        page.goto((root / "index.html").as_uri())
        if width < 1021:
            page.click("#menu")
            assert page.is_visible("nav")
            page.keyboard.press("Escape")
            assert not page.is_visible("nav")
        page.click(".btn-outline")
        for value, label in [(0,"GREEN"), (39,"GREEN"), (40,"AMBER"), (71,"AMBER"), (72,"RED"), (100,"RED")]:
            page.fill("#levelRange", str(value))
            assert page.inner_text("#heroStatus").startswith(label)
            assert page.inner_text("#levelText") == f"{value}%"
        page.goto((root / "pilot.html").as_uri())
        page.fill("textarea", "Check water level")
        with page.expect_download() as download:
            page.click("form button")
        assert "Check water level" in download.value.path().read_text(encoding="utf8")
        print(width, "passed")
    assert not errors, errors
    browser.close()
