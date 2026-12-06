#!/usr/bin/env python3
"""Export data/bgi-data.js to one JSON file per entity under data/json/, plus a combined file.

Usage:  python3 scripts/build_json.py
Needs:  Node.js (used only to evaluate the JS data file safely in a sandboxed context).
"""
import json, subprocess, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "bgi-data.js"
OUT = ROOT / "data" / "json"

JS = """
const fs=require('fs'),vm=require('vm');
const ctx={window:{}};vm.createContext(ctx);
for (const f of process.argv.slice(1)) if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
process.stdout.write(JSON.stringify(ctx.window.BGI));
"""

def load():
    extra = [str(ROOT / "data" / f) for f in ("bgi-cabinets.js", "bgi-officials.js", "bgi-schemelines.js")]
    r = subprocess.run(["node", "-e", JS, str(SRC), *extra], capture_output=True, text=True)
    if r.returncode:
        sys.exit("Could not evaluate data file: " + r.stderr)
    return json.loads(r.stdout)

def main():
    data = load()
    OUT.mkdir(parents=True, exist_ok=True)
    union_cols = ["name", "rank", "portfolios", "status", "left_on", "sources", "note"]
    for key, val in data.items():
        if key == "union":
            val = [dict(zip(union_cols, row)) | {"id": f"UM{i+1:02d}"} for i, row in enumerate(val)]
        (OUT / f"{key}.json").write_text(json.dumps(val, indent=1, ensure_ascii=False))
    (ROOT / "data" / "bgi-dataset.json").write_text(json.dumps(data, indent=1, ensure_ascii=False))
    print(f"Wrote {len(data)} entity files to {OUT.relative_to(ROOT)} and data/bgi-dataset.json")

if __name__ == "__main__":
    main()
