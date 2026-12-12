#!/usr/bin/env python3
"""build-and-view.py — build the EE Guide with Hugo in Docker and open it in the browser.

Nothing is installed on the host. Hugo runs in a container with this repository mounted;
the site is served with live reload, so edits to content/ show up in the open page.

Usage:
    python3 build-and-view.py                 # serve on http://localhost:1313 and open the browser
    python3 build-and-view.py --port 8080     # another port
    python3 build-and-view.py --no-open       # do not open the browser
    python3 build-and-view.py --build-only    # build the static site into ./public, no server
    python3 build-and-view.py --drafts        # include pages with draft: true

The Hextra theme is a Hugo module. The first run downloads it into ./.hugo_cache.
"""

from __future__ import annotations

import argparse
import os
import shutil
import subprocess
import sys
import threading
import time
import urllib.request
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
IMAGE = "hugomods/hugo:latest"  # Hugo extended, including Go for Hugo modules
CACHE = "/src/.hugo_cache"


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    sys.exit(1)


def open_when_up(url: str, timeout: float = 120.0) -> None:
    """Open the browser as soon as the server answers."""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            urllib.request.urlopen(url, timeout=1).close()
        except OSError:
            time.sleep(0.5)
            continue
        print(f"▶ Opening {url}")
        webbrowser.open(url)
        return
    print(f"The server did not answer within {timeout:.0f} s; open {url} yourself.", file=sys.stderr)


def main() -> None:
    parser = argparse.ArgumentParser(description="Build the EE Guide with Hugo in Docker and open it.")
    parser.add_argument("--port", type=int, default=1313, help="port on this machine (default: %(default)s)")
    parser.add_argument("--no-open", action="store_true", help="do not open the browser")
    parser.add_argument("--build-only", action="store_true", help="build into ./public and exit, no server")
    parser.add_argument("--drafts", action="store_true", help="include drafts")
    parser.add_argument("--image", default=IMAGE, help="Docker image with Hugo extended (default: %(default)s)")
    args = parser.parse_args()

    if not shutil.which("docker"):
        fail("docker not found. Hugo runs in a container so the host stays clean.")

    docker = [
        "docker", "run", "--rm",
        # Files written into the repo belong to you, not to root.
        "--user", f"{os.getuid()}:{os.getgid()}",
        "-e", "HOME=/tmp",
        "-v", f"{ROOT}:/src",
        "-w", "/src",
    ]
    drafts = ["--buildDrafts"] if args.drafts else []

    if args.build_only:
        print("▶ Building into ./public")
        result = subprocess.run(
            [*docker, args.image, "hugo", "--minify", "--cleanDestinationDir", "--cacheDir", CACHE, *drafts]
        )
        if result.returncode != 0:
            fail("Hugo build failed (see above)")
        print(f"✓ {ROOT / 'public'}")
        return

    url = f"http://localhost:{args.port}/"
    print(f"▶ Serving the guide at {url} (Ctrl+C stops it)")
    if not args.no_open:
        threading.Thread(target=open_when_up, args=(url,), daemon=True).start()
    try:
        result = subprocess.run(
            [
                *docker, "--init", "-p", f"127.0.0.1:{args.port}:1313", args.image,
                "hugo", "server", "--bind", "0.0.0.0", "--port", "1313",
                # The browser reaches the server through the published port.
                "--baseURL", url, "--appendPort=false",
                "--disableFastRender", "--cacheDir", CACHE, *drafts,
                # Otherwise the browser keeps an old css/custom.css after a change.
                "--noHTTPCache",
            ]
        )
        if result.returncode not in (0, 130):
            fail("Hugo server stopped with an error (see above)")
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
