"""Serve ./out on 127.0.0.1:8768 with Vercel-style clean URLs (for Lighthouse etc.). Ctrl+C to stop."""
import http.server, os, socketserver

OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "out"))


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=OUT, **k)

    def translate_path(self, path):
        p = path.split("?")[0].split("#")[0]
        full = os.path.join(OUT, p.lstrip("/"))
        if p != "/" and os.path.exists(full + ".html"):
            return full + ".html"
        return super().translate_path(path)

    def do_GET(self):
        # gzip text assets like Vercel does (brotli/gzip), so Lighthouse sees realistic transfer sizes
        import gzip, io, mimetypes
        path = self.translate_path(self.path)
        if os.path.isfile(path) and "gzip" in self.headers.get("Accept-Encoding", "") and path.endswith((".html", ".js", ".css", ".svg", ".txt", ".xml")):
            data = gzip.compress(open(path, "rb").read(), 6)
            ctype = mimetypes.guess_type(path)[0] or "application/octet-stream"
            self.send_response(200)
            self.send_header("Content-Type", ctype + ("; charset=utf-8" if ctype.startswith("text") or "javascript" in ctype else ""))
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "public, max-age=3600")
        super().end_headers()

    def log_message(self, *a):
        pass


socketserver.TCPServer.allow_reuse_address = True
socketserver.TCPServer(("127.0.0.1", 8768), H).serve_forever()
