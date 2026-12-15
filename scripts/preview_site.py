"""Serve a built Jekyll site on loopback with GitHub Pages extensionless links."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from functools import partial


class Preview(SimpleHTTPRequestHandler):
    def translate_path(self, request_path):
        path = Path(super().translate_path(urlsplit(request_path).path))
        if not path.exists() and Path(str(path) + '.html').is_file():
            return str(path) + '.html'
        return str(path)

    def list_directory(self, path):
        self.send_error(404)
        return None

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=4173)
    args = parser.parse_args()
    public = Path(__file__).resolve().parents[1] / '_site'
    if not (public / 'index.html').is_file():
        parser.error('Build the website with Jekyll first.')
    server = ThreadingHTTPServer(('127.0.0.1', args.port), partial(Preview, directory=str(public)))
    print(f'Preview at http://127.0.0.1:{args.port}/', flush=True)
    server.serve_forever()
