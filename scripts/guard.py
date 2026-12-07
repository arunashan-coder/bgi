#!/usr/bin/env python3
"""Change guard for automatic publishing.

Compares the dataset in the working tree with the dataset at a base git ref (default origin/main)
and refuses changes that should not go live without a person looking at them.

Usage:  python3 scripts/guard.py [BASE_REF]
Exit 0: safe to publish. Exit 1: blocked; reasons are printed. Exit 2: could not run.

Rules (each one is a reason to block):
  1. A dataset shrinks by more than 10% (officials, sources, states, Union ministers, cabinets, schemes,
     state finance, scheme lines), or any source id is removed or reused for a different URL.
  2. A new or changed record has no source, cites a source id that does not exist, or has an invalid
     verification code.
  3. A high-impact change rests on anything weaker than an official source: a Chief Minister, Governor,
     Lieutenant Governor or Administrator, a Union minister, a Chief Secretary, or a state CM in a cabinet
     list. These need verification code P or X and at least one primary source.
  4. More than 60 records change in one run (an unusually large update gets a person's eye).
  5. Text hygiene: em dashes or exclamation marks in data text, or the confidential project code anywhere in
     the public data files.
"""
import json, pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ["data/bgi-data.js", "data/bgi-cabinets.js", "data/bgi-officials.js", "data/bgi-schemelines.js"]
JS = """
const fs=require('fs'),vm=require('vm');
const ctx={window:{}};vm.createContext(ctx);
for (const f of process.argv.slice(1)) if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
process.stdout.write(JSON.stringify(ctx.window.BGI));
"""
VS = set("PXOSDRC")
STRONG = {"P", "X"}
MAX_CHANGES = 60
CONFIDENTIAL = "BG" + "SS"


def load(base_dir):
    r = subprocess.run(["node", "-e", JS, *[str(base_dir / f) for f in FILES]], capture_output=True, text=True)
    if r.returncode:
        print("guard: could not evaluate data files:", r.stderr); sys.exit(2)
    return json.loads(r.stdout)


def load_ref(ref):
    tmp = pathlib.Path(tempfile.mkdtemp())
    for f in FILES:
        r = subprocess.run(["git", "-C", str(ROOT), "show", f"{ref}:{f}"], capture_output=True, text=True)
        if r.returncode == 0:
            (tmp / f).parent.mkdir(parents=True, exist_ok=True)
            (tmp / f).write_text(r.stdout, encoding="utf-8")
    return load(tmp)


def main():
    ref = sys.argv[1] if len(sys.argv) > 1 else "origin/main"
    old, new = load_ref(ref), load(ROOT)
    block, changes = [], []
    osrc = {s["id"]: s for s in old["sources"]}
    nsrc = {s["id"]: s for s in new["sources"]}
    primary = {i for i, s in nsrc.items() if s.get("typ") in ("primary", "official")}

    def sources_ok(where, src, vs):
        if not src:
            block.append(f"{where}: no source")
        for s in src or []:
            if s not in nsrc:
                block.append(f"{where}: source {s} does not exist")
        if vs not in VS:
            block.append(f"{where}: invalid verification code {vs!r}")

    def strong(where, src, vs, what):
        if vs not in STRONG or not any(s in primary for s in (src or [])):
            block.append(f"{where}: {what} changed without an official source (code {vs}, sources {src}); hold for review")

    # 1. shrinkage and source integrity
    sizes = {
        "sources": lambda B: len(B["sources"]), "officials": lambda B: len(B["officials"]),
        "states": lambda B: len(B["states"]), "union": lambda B: len(B["union"]),
        "cabinet members": lambda B: sum(len(c["m"]) for c in (B.get("cabinets") or {}).values()),
        "schemes": lambda B: len(B["schemes"]), "state_finance": lambda B: len(B["state_finance"]),
        "scheme lines": lambda B: sum(len(d["lines"]) for d in (B.get("scheme_lines") or {"demands": []})["demands"]),
    }
    for k, f in sizes.items():
        a, b = f(old), f(new)
        if a and b < a * 0.9:
            block.append(f"{k}: shrank from {a} to {b}")
    for i, s in osrc.items():
        if i not in nsrc:
            block.append(f"source {i} removed")
        elif nsrc[i]["url"] != s["url"]:
            block.append(f"source {i} now points to a different URL")

    # 2 and 3. states and UTs
    ost = {s["id"]: s for s in old["states"]}
    for s in new["states"]:
        o = ost.get(s["id"])
        if o == s:
            continue
        changes.append(f"state {s['id']}")
        sources_ok(f"state {s['id']}", s.get("src"), s.get("vs"))
        if o and (o.get("cm") != s.get("cm") or o.get("head") != s.get("head")):
            strong(f"state {s['id']}", s.get("src"), s.get("vs"), "Chief Minister or head of State/UT")

    # Union ministers
    ou = {r[0]: r for r in old["union"]}
    for r in new["union"]:
        o = ou.get(r[0])
        if o == r:
            continue
        changes.append(f"union {r[0]}")
        src = r[5] if len(r) > 5 and r[5] else ["S01"]
        vs = "X" if len(r) > 3 and r[3] else ("X" if len(r) > 6 and r[6] else "O")
        sources_ok(f"union {r[0]}", src, vs)
        if not any(s in primary for s in src):
            block.append(f"union {r[0]}: Union council change without an official source; hold for review")
    for name in set(ou) - {r[0] for r in new["union"]}:
        block.append(f"union {name}: removed from the council list; resignations must be recorded, not deleted")

    # officials (keyed by state and name, because ids are renumbered on rebuild)
    oo = {(x["gov"], x["name"]): x for x in old["officials"]}
    strip = lambda x: {k: v for k, v in x.items() if k != "id"}
    for x in new["officials"]:
        o = oo.get((x["gov"], x["name"]))
        if o and strip(o) == strip(x):
            continue
        changes.append(f"official {x['gov']} {x['name']}")
        sources_ok(f"official {x['gov']} {x['name']}", x.get("src"), x.get("vs"))
        if x["post"].startswith(("Chief Secretary", "Adviser to the Administrator")) and (not o or o["post"] != x["post"]):
            strong(f"official {x['gov']} {x['name']}", x.get("src"), x.get("vs"), "Chief Secretary")

    # cabinets
    ocab = old.get("cabinets") or {}
    for gid, c in (new.get("cabinets") or {}).items():
        o = ocab.get(gid)
        if o == c:
            continue
        changes.append(f"cabinet {gid}")
        sources_ok(f"cabinet {gid}", c.get("src"), c.get("vs"))
        ocm = [m[0] for m in (o or {"m": []})["m"] if m[2] == "CM"]
        ncm = [m[0] for m in c["m"] if m[2] == "CM"]
        if o and ocm != ncm:
            strong(f"cabinet {gid}", c.get("src"), c.get("vs"), "Chief Minister in the cabinet list")

    # schemes, state finance, opportunities, scheme lines, gatishakti, portals: sources must hold
    for coll, key in (("schemes", "id"), ("state_finance", "id"), ("opportunities", "id")):
        om = {r[key]: r for r in old.get(coll, [])}
        for r in new.get(coll, []):
            if om.get(r[key]) != r:
                changes.append(f"{coll} {r[key]}")
                sources_ok(f"{coll} {r[key]}", r.get("src"), r.get("vs", "D"))
    od = {d["no"]: d for d in (old.get("scheme_lines") or {"demands": []})["demands"]}
    for d in (new.get("scheme_lines") or {"demands": []})["demands"]:
        if od.get(d["no"]) != d:
            changes.append(f"scheme lines {d['no']}")
            sources_ok(f"scheme lines {d['no']}", d.get("src"), d.get("vs"))
    for coll, kf in (("gatishakti", "k"), ("portals", "gov")):
        om = {r[kf]: r for r in old.get(coll, [])}
        for r in new.get(coll, []):
            if om.get(r[kf]) != r:
                changes.append(f"{coll} {r[kf]}")
                sources_ok(f"{coll} {r[kf]}", r.get("src"), r.get("vs"))
    oev = {tuple(e[:3]) for e in old.get("events", [])}
    for e in new.get("events", []):
        if tuple(e[:3]) not in oev:
            changes.append(f"event {e[0]}")
            if len(e) < 4 or e[3] not in nsrc:
                block.append(f"event {e[0]} {e[2][:40]}: missing or unknown source")

    # 4. size of the update
    if len(changes) > MAX_CHANGES:
        block.append(f"{len(changes)} records changed in one run (limit {MAX_CHANGES}); hold for review")

    # 5. text hygiene in public data files
    for f in FILES:
        t = (ROOT / f).read_text(encoding="utf-8")
        if chr(0x2014) in t:
            block.append(f"{f}: contains an em dash")
        if CONFIDENTIAL in t:
            block.append(f"{f}: contains a confidential project name")
    def strings(v):
        if isinstance(v, str):
            yield v
        elif isinstance(v, dict):
            for x in v.values(): yield from strings(x)
        elif isinstance(v, list):
            for x in v: yield from strings(x)
    bangs = [t for t in strings({k: new[k] for k in new if k != "sources"}) if "!" in t and not t.startswith("http")]
    if bangs:
        block.append(f"exclamation mark in data text: {bangs[0][:60]!r}")

    print(f"guard: {len(changes)} changed records compared with {ref}")
    for c in changes[:80]:
        print("  changed:", c)
    if block:
        print(f"guard: BLOCKED ({len(block)} reasons)")
        for b in dict.fromkeys(block):
            print("  -", b)
        sys.exit(1)
    print("guard: OK to publish")


if __name__ == "__main__":
    main()
