"""Functional mobile QA (menu, FAQ, sticky CTA, affiliate links, back navigation, keyboard, perf metrics).

Usage: python tests/mobile_qa.py   (after `npm run build`; serves ./out on :8767)
Prints PASS/FAIL per check and writes test-artifacts/qa-results.json.
"""
import http.server, json, os, socketserver, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "out")
ART = os.path.join(ROOT, "test-artifacts")
AFF = "https://forbiddenchinawealth.com?&shield=bd08d2jcedctnbc40qe0r2py1i&tid=org"
BASE = "http://127.0.0.1:8767"


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=OUT, **k)

    def translate_path(self, path):
        p = path.split("?")[0].split("#")[0]
        full = os.path.join(OUT, p.lstrip("/"))
        if p != "/" and os.path.exists(full + ".html"):
            return full + ".html"
        return super().translate_path(path)

    def log_message(self, *a):
        pass


socketserver.TCPServer.allow_reuse_address = True
threading.Thread(target=socketserver.TCPServer(("127.0.0.1", 8767), H).serve_forever, daemon=True).start()

results = []


def check(name, ok, detail=""):
    results.append({"check": name, "pass": bool(ok), "detail": str(detail)})
    print(("PASS " if ok else "FAIL ") + name + (" :: " + str(detail) if detail else ""))


with sync_playwright() as p:
    b = p.chromium.launch()
    for vw, vh in [(320, 700), (360, 800), (390, 844), (430, 932)]:
        ctx = b.new_context(viewport={"width": vw, "height": vh}, has_touch=True, is_mobile=True)
        pg = ctx.new_page()
        tag = "%dpx" % vw
        pg.goto(BASE + "/forbidden-china-wealth-review", wait_until="networkidle")

        # --- menu ---
        btn = pg.locator("button.menu-btn")
        check(tag + " menu button visible and >=44px", btn.is_visible() and btn.bounding_box()["width"] >= 44 and btn.bounding_box()["height"] >= 44)
        check(tag + " menu closed by default (aria-expanded=false)", btn.get_attribute("aria-expanded") == "false")
        btn.click()
        check(tag + " menu opens", pg.locator("#mobile-menu").is_visible() and btn.get_attribute("aria-expanded") == "true")
        items = pg.locator("#mobile-menu a")
        check(tag + " menu links >=44px tall", all(items.nth(i).bounding_box()["height"] >= 44 for i in range(items.count())), items.count())
        check(tag + " menu has no horizontal overflow", pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth") <= 0)
        pg.keyboard.press("Escape")
        check(tag + " Escape closes menu and returns focus to button", (not pg.locator("#mobile-menu").count()) and pg.evaluate("document.activeElement.classList.contains('menu-btn')"))
        btn.click()
        pg.mouse.click(vw // 2, vh - 20)
        check(tag + " outside tap closes menu", pg.locator("#mobile-menu").count() == 0)
        btn.click()
        pg.locator("#mobile-menu a", has_text="Price").first.click()
        pg.wait_for_load_state("networkidle")
        check(tag + " menu link navigates", pg.url.endswith("/forbidden-china-wealth-price"), pg.url)
        pg.go_back()
        pg.wait_for_load_state("networkidle")
        check(tag + " browser back returns to previous page", pg.url.endswith("/forbidden-china-wealth-review"), pg.url)

        # --- keyboard: skip link + focus visible ---
        pg.goto(BASE + "/", wait_until="networkidle")
        pg.keyboard.press("Tab")
        check(tag + " first Tab focuses skip link", pg.evaluate("document.activeElement.classList.contains('skip-link')"))

        # --- affiliate links ---
        pg.goto(BASE + "/forbidden-china-wealth-price", wait_until="networkidle")
        links = pg.locator("a[href*='forbiddenchinawealth.com']")
        n = links.count()
        check(tag + " affiliate links present and exact", n >= 2 and all(links.nth(i).get_attribute("href") == AFF for i in range(n)), n)
        check(tag + " affiliate links rel=sponsored", all("sponsored" in (links.nth(i).get_attribute("rel") or "") for i in range(n)))
        cta = pg.locator(".cta-box .btn-cta").first
        bb = cta.bounding_box()
        check(tag + " inline CTA >=44px high and fits viewport", bb["height"] >= 44 and bb["x"] >= 0 and bb["x"] + bb["width"] <= vw, bb)

        # --- FAQ accordion ---
        pg.goto(BASE + "/forbidden-china-wealth-faq", wait_until="networkidle")
        d = pg.locator(".faq details").first
        d.locator("summary").click()
        check(tag + " FAQ opens on tap", d.evaluate("e => e.open"))
        d.locator("summary").click()
        check(tag + " FAQ closes on second tap", not d.evaluate("e => e.open"))

        # --- sticky CTA ---
        pg.goto(BASE + "/forbidden-china-wealth-review", wait_until="networkidle")
        check(tag + " sticky CTA hidden on first screen", pg.locator("[data-sticky-cta]").count() == 0)
        pg.evaluate("window.scrollTo({top: 1600, behavior: 'instant'})")
        pg.wait_for_timeout(400)
        check(tag + " sticky CTA appears after scrolling", pg.locator("[data-sticky-cta]").count() == 1)
        sb = pg.locator("[data-sticky-cta]").bounding_box()
        check(tag + " sticky CTA <= 90px tall (does not dominate the screen)", sb["height"] <= 90, sb["height"])
        pg.evaluate("window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'})")
        pg.wait_for_timeout(500)
        check(tag + " sticky CTA hidden when footer is visible (never covers footer links)", pg.locator("[data-sticky-cta]").count() == 0)
        pg.evaluate("window.scrollTo({top: 1600, behavior: 'instant'})")
        pg.wait_for_timeout(400)
        pg.locator("[data-sticky-cta] .x").click()
        check(tag + " sticky CTA can be dismissed", pg.locator("[data-sticky-cta]").count() == 0)
        ctx.close()

    # --- performance (mobile emulation, local server, no throttling: indicative only) ---
    perf = {}
    perf = {}
    for route in ["/", "/forbidden-china-wealth-review", "/forbidden-china-wealth-price"]:
        ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
        pg = ctx.new_page()
        reqs = []
        pg.on("response", lambda r: reqs.append((r.url, len(r.body()) if r.ok else 0, r.request.resource_type)))
        pg.add_init_script("""
          window.__m = {cls: 0, lcp: 0};
          new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value; }).observe({type: 'layout-shift', buffered: true});
          new PerformanceObserver(l => { const e = l.getEntries().pop(); window.__m.lcp = e.startTime; }).observe({type: 'largest-contentful-paint', buffered: true});
        """)
        pg.goto(BASE + route, wait_until="networkidle")
        pg.wait_for_timeout(800)
        m = pg.evaluate("window.__m")
        fcp = pg.evaluate("performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0")
        tot = {}
        for u, sz, t in reqs:
            tot[t] = tot.get(t, 0) + sz
        perf[route] = {"lcp_ms": round(m["lcp"]), "cls": round(m["cls"], 4), "fcp_ms": round(fcp), "bytes_by_type_decoded": tot, "requests": len(reqs)}
        ctx.close()
    b.close()

os.makedirs(ART, exist_ok=True)
json.dump({"checks": results, "perf": perf}, open(os.path.join(ART, "qa-results.json"), "w"), indent=1)
fails = [r for r in results if not r["pass"]]
print("\nTOTAL %d checks, %d failed" % (len(results), len(fails)))
print("PERF (local, unthrottled, indicative):", json.dumps(perf, indent=1))
