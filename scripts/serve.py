#!/usr/bin/env python3
"""Serve this site's local files on 127.0.0.1 using only the Python standard library."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
import sys
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
HOST = "127.0.0.1"


class PreviewServer(ThreadingHTTPServer):
    # A browser can request both the original and destination assets during a redirect.
    request_queue_size = 64


class LocalSiteHandler(SimpleHTTPRequestHandler):
    """Do not expose directory listings, dotfiles, or files outside the site root."""

    def safe_path(self, request_path):
        try:
            decoded = unquote(urlsplit(request_path).path, errors="strict")
        except (ValueError, UnicodeError) as exc:
            raise ValueError("Invalid path") from exc
        if "\x00" in decoded or "\\" in decoded:
            raise ValueError("Invalid path")
        parts = PurePosixPath(decoded).parts
        if any(part.startswith(".") for part in parts):
            raise ValueError("Hidden paths are unavailable")
        path = (ROOT / decoded.lstrip("/")).resolve()
        try:
            relative = path.relative_to(ROOT)
        except ValueError as exc:
            raise ValueError("Path is outside the site root") from exc
        if any(part.startswith(".") for part in relative.parts):
            raise ValueError("Hidden paths are unavailable")
        return path

    def translate_path(self, path):
        return str(self.safe_path(path))

    def send_head(self):
        try:
            path = self.safe_path(self.path)
            if path.is_dir():
                for name in ("index.html", "index.htm"):
                    candidate = path / name
                    if candidate.is_file():
                        resolved = candidate.resolve()
                        relative = resolved.relative_to(ROOT)
                        if any(part.startswith(".") for part in relative.parts):
                            raise ValueError("Hidden index is unavailable")
                        break
        except (ValueError, OSError, RuntimeError):
            self.send_error(404, "File not found")
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404, "Directory listing is disabled")
        return None


def port_number(value):
    try:
        port = int(value)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("port must be an integer") from exc
    if not 1 <= port <= 65535:
        raise argparse.ArgumentTypeError("port must be between 1 and 65535")
    return port


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=port_number, default=8766,
                        help="local HTTP port (default: 8766)")
    args = parser.parse_args()
    handler = partial(LocalSiteHandler, directory=str(ROOT))
    try:
        server = PreviewServer((HOST, args.port), handler)
    except OSError as exc:
        print(f"Cannot start local server: {exc}", file=sys.stderr)
        print("Try another port: python3 scripts/serve.py --port 8767", file=sys.stderr)
        return 1
    with server:
        print(f"Peptide Design Radar: http://{HOST}:{args.port}/", flush=True)
        print("Local files only. Press Ctrl+C to stop.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nLocal server stopped.", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
