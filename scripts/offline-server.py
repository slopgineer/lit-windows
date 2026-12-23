"""Serves site/ on localhost for the offline checks in scripts/check.sh.

GET  /__wait    blocks (up to 25 s) until the test page has posted its results, so Chromium's
                load event, and therefore --dump-dom, waits for the asynchronous service-worker test.
POST /__result  receives the test results and writes them to the file given as argv[2].
"""
import sys, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

port, out = int(sys.argv[1]), sys.argv[2]
done = threading.Event()

class H(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path.startswith('/__wait'):
            done.wait(25)
            self.send_response(204); self.end_headers(); return
        super().do_GET()
    def do_POST(self):
        if self.path == '/__result':
            body = self.rfile.read(int(self.headers.get('Content-Length', 0))).decode('utf-8', 'replace')
            open(out, 'w').write(body); done.set()
            self.send_response(204); self.end_headers(); return
        self.send_response(404); self.end_headers()

ThreadingHTTPServer(('127.0.0.1', port), functools.partial(H, directory='site')).serve_forever()
