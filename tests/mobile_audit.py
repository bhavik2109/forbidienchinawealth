"""Mobile audit / QA harness for the static export in ./out.

Usage (from the repo root, after `npm run build`):
    python tests/mobile_audit.py <label> [--shots]

Serves ./out locally (clean URLs like Vercel's cleanUrls), visits every route at 8 viewports and writes
test-artifacts/<label>/audit.json (+ screenshots with --shots). No network access to the vendor is used.
"""
import http.server, json, os, re, socketserver, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "out")
LABEL = sys.argv[1] if len(sys.argv) > 1 else "run"
SHOTS = "--shots" in sys.argv
ART = os.path.join(ROOT, "test-artifacts", LABEL)
os.makedirs(ART, exist_ok=True)
AFF = "https://forbiddenchinawealth.com?&shield=bd08d2jcedctnbc40qe0r2py1i&tid=org"

ROUTES = [
    "/", "/forbidden-china-wealth", "/forbidden-china-wealth-review", "/is-forbidden-china-wealth-legit",
    "/how-does-forbidden-china-wealth-work", "/forbidden-china-wealth-price", "/forbidden-china-wealth-benefits",
    "/forbidden-china-wealth-complaints", "/forbidden-china-wealth-faq", "/forbidden-china-wealth-frequency-explained",
    "/about", "/contact", "/affiliate-disclosure", "/editorial-policy", "/privacy-policy", "/terms-and-conditions", "/disclaimer",
]
VIEWPORTS = {
    "320x700": (320, 700), "360x800": (360, 800), "390x844": (390, 844), "430x932": (430, 932),
    "768x1024": (768, 1024), "1024x768": (1024, 768), "1366x768": (1366, 768), "1440x1000": (1440, 1000),
}
SHOT_ROUTES = {"/", "/forbidden-china-wealth-review", "/forbidden-china-wealth-price", "/forbidden-china-wealth-faq"}
SHOT_VPS = {"320x700", "360x800", "390x844", "430x932", "768x1024", "1440x1000"}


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
srv = socketserver.TCPServer(("127.0.0.1", 8766), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()

PROBE = r"""
() => {
  const vw = document.documentElement.clientWidth;
  const out = {};
  out.overflowX = document.documentElement.scrollWidth - vw;
  // elements poking past the viewport
  out.wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > vw + 1 && r.width > 0 && getComputedStyle(e).position !== 'fixed' && !e.closest('table'); }).slice(0, 5).map(e => e.tagName.toLowerCase() + '.' + (e.className||'').toString().slice(0, 30));
  const bodyP = document.querySelector('main .prose div > p:not(.note p)') || document.querySelector('main p');
  out.bodyFontPx = bodyP ? parseFloat(getComputedStyle(bodyP).fontSize) : null;
  const h1 = document.querySelector('h1'); const hs = h1 ? getComputedStyle(h1) : null;
  out.h1Px = hs ? parseFloat(hs.fontSize) : null; out.h1Height = h1 ? Math.round(h1.getBoundingClientRect().height) : null;
  out.h2Px = (() => { const e = document.querySelector('main h2'); return e ? parseFloat(getComputedStyle(e).fontSize) : null; })();
  const smallText = [...document.querySelectorAll('main p, main li, main td, main th, main a')].filter(e => parseFloat(getComputedStyle(e).fontSize) < 13 && e.textContent.trim()).length;
  out.textUnder13px = smallText;
  // tap targets: standalone controls (buttons, nav, cta). inline links inside paragraphs are exempt.
  const ctl = [...document.querySelectorAll('a,button,summary')].filter(e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('p, .prose li, td, th') && !e.classList.contains('skip-link'); });
  out.smallTapTargets = ctl.filter(e => { const r = e.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).slice(0, 8).map(e => ({t: (e.textContent||'').trim().slice(0, 24), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height)}));
  out.tables = [...document.querySelectorAll('main table')].map(t => ({sw: t.scrollWidth, cw: t.clientWidth, w: Math.round(t.getBoundingClientRect().width), display: getComputedStyle(t).display}));
  out.tablesScrolling = out.tables.filter(t => t.sw > t.cw + 1).length;
  const ctas = [...document.querySelectorAll('a[href*="forbiddenchinawealth.com"]')];
  out.ctaCount = ctas.length; out.ctaBadHref = ctas.filter(a => a.getAttribute('href') !== %(aff)r).length; out.ctaNoSponsored = ctas.filter(a => !/sponsored/.test(a.rel)).length;
  out.imgs = [...document.images].map(i => ({ok: i.complete && i.naturalWidth > 0, w: Math.round(i.getBoundingClientRect().width), hasWH: !!(i.getAttribute('width') && i.getAttribute('height'))}));
  out.imgBroken = out.imgs.filter(i => !i.ok).length; out.imgNoDims = out.imgs.filter(i => !i.hasWH).length;
  const firstFold = [...document.querySelectorAll('a[data-affiliate-cta]')].some(a => { const r = a.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
  out.ctaInFirstScreen = firstFold;
  out.docHeight = document.documentElement.scrollHeight;
  return out;
}
""" % {"aff": AFF}

results = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for vname, (w, h) in VIEWPORTS.items():
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, has_touch=w < 1000, is_mobile=w < 700)
        pg = ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("response", lambda r: errs.append("HTTP %d %s" % (r.status, r.url)) if r.status >= 400 and "no-such-page" not in r.url else None)
        for route in ROUTES + ["/no-such-page"]:
            errs.clear()
            pg.goto("http://127.0.0.1:8766" + route, wait_until="networkidle")
            data = pg.evaluate(PROBE)
            data["errors"] = list(errs) if route != "/no-such-page" else []
            results["%s %s" % (vname, route)] = data
            if SHOTS and route in SHOT_ROUTES and vname in SHOT_VPS:
                pg.screenshot(path=os.path.join(ART, "%s_%s.png" % (vname, (route.strip("/") or "home"))), full_page=(vname in ("390x844", "360x800", "320x700") and route == "/"))
        ctx.close()
    b.close()

json.dump(results, open(os.path.join(ART, "audit.json"), "w"), indent=1)

# summary
rows = []
for k, v in results.items():
    vp, route = k.split(" ", 1)
    issues = []
    if v["overflowX"] > 0: issues.append("horizontal overflow %dpx %s" % (v["overflowX"], v["wide"][:2]))
    if v["errors"]: issues.append("%d console/http errors" % len(v["errors"]))
    if v["bodyFontPx"] and v["bodyFontPx"] < 16 and int(vp.split("x")[0]) <= 430: issues.append("body text %.1fpx" % v["bodyFontPx"])
    if v["tablesScrolling"]: issues.append("%d table(s) scroll horizontally" % v["tablesScrolling"])
    if v["smallTapTargets"]: issues.append("%d tap targets <44px %s" % (len(v["smallTapTargets"]), [t["t"] for t in v["smallTapTargets"][:3]]))
    if v["ctaBadHref"] or v["ctaNoSponsored"]: issues.append("affiliate link wrong/no sponsored")
    if v["imgBroken"]: issues.append("broken images")
    if v["imgNoDims"]: issues.append("%d images without width/height" % v["imgNoDims"])
    if issues: rows.append((vp, route, issues))
print("LABEL", LABEL, "viewport-route combinations:", len(results), "with issues:", len(rows))
by = {}
for vp, route, issues in rows:
    for i in issues:
        key = re.sub(r"\d+(\.\d+)?", "N", i)[:60]
        by.setdefault(key, []).append("%s %s" % (vp, route))
for k, v in sorted(by.items(), key=lambda x: -len(x[1])):
    print("%4d  %s   e.g. %s" % (len(v), k, v[0]))
