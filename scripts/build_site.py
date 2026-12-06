#!/usr/bin/env python3
"""Build the Cloudflare Pages upload folder (dist/) and BGI-site.zip.

Only the files the website needs are copied. docs/, scripts/, db/ and data/json/ stay out,
so private notes and planning documents are never published.

Usage:  python3 scripts/build_site.py
Then in Cloudflare: Workers & Pages > your BGI project > Create deployment > upload dist/ (or the zip).
"""
import shutil, pathlib, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
FILES = ["index.html", "_headers", "assets/app.css", "assets/app.js", "data/bgi-data.js", "data/bgi-cabinets.js", "data/bgi-officials.js", "data/bgi-schemelines.js"]

def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    for f in FILES:
        src, dst = ROOT / f, DIST / f
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
    z = ROOT.parent / "BGI-site.zip"
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
        for f in FILES:
            zf.write(DIST / f, f)
    print(f"dist/ ready with {len(FILES)} files; upload zip at {z}")

if __name__ == "__main__":
    main()
