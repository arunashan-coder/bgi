#!/usr/bin/env python3
"""Validate the dataset and write docs/COVERAGE_AND_VALIDATION.md.

Checks: schema of key entities, every source id resolves, verification codes are known,
financial reconciliation, seat tallies against house strength, duplicate names, coverage.
Exit code 1 if a hard check fails (soft flags such as known source conflicts do not fail the run).

Usage:  python3 scripts/validate.py
"""
import json, pathlib, sys, datetime
from build_json import load

ROOT = pathlib.Path(__file__).resolve().parent.parent
VS = set("PXOSDRC")

def main():
    B = load()
    src = {s["id"] for s in B["sources"]}
    hard, soft, ok = [], [], []

    def check(name, cond, is_hard=True):
        (ok if cond else (hard if is_hard else soft)).append(name)

    # schema and references
    for coll in ("states", "officials", "schemes", "opportunities", "state_finance"):
        for r in B[coll]:
            check(f"{coll}/{r['id']}: has sources", bool(r.get("src")))
            for s in r.get("src", []):
                check(f"{coll}/{r['id']}: source {s} exists", s in src)
            if "vs" in r:
                check(f"{coll}/{r['id']}: verification code valid", r["vs"] in VS)
    ids = [s["id"] for s in B["states"]]
    check("36 States/UTs loaded", len(ids) == 36)
    check("State ids unique", len(set(ids)) == len(ids))
    check("28 states / 3 UTs with legislature / 5 without",
          [sum(s["t"] == t for s in B["states"]) for t in ("S", "UL", "UN")] == [28, 3, 5])
    check("Every state has a tile-map position", set(B["grid"]) == set(ids))

    # finance reconciliation (tolerance 2 crore for published rounding)
    g = {r[0]: r for r in B["union_budget"]["glance"]}
    for i, col in enumerate(B["union_budget"]["glanceCols"], start=1):
        check(f"Union {col}: total = revenue + capital expenditure",
              g["Total expenditure"][i] == g["Revenue expenditure"][i] + g["Capital expenditure"][i])
        fd = g["Total expenditure"][i] - g["Revenue receipts"][i] - g["Non-debt capital receipts"][i]
        check(f"Union {col}: fiscal deficit reconciles within Rs 2 crore", abs(fd - g["Fiscal deficit"][i]) <= 2)

    # state finance: missing values stay null, never zero; required core fields present
    for f in B["state_finance"]:
        check(f"state_finance/{f['id']}: net expenditure and fiscal deficit present", bool(f.get("netExp")) and f.get("fd") is not None)
        for k in ("fdPct", "debtPct", "gsdp", "capOutlay"):
            check(f"state_finance/{f['id']}: {k} is null or positive", f.get(k) is None or f[k] > 0)
        if f.get("fdPct") and f.get("gsdp"):
            check(f"state_finance/{f['id']}: fiscal deficit % GSDP reconciles within 0.15 pt",
                  abs(f["fd"] / f["gsdp"] * 100 - f["fdPct"]) <= 0.15, is_hard=False)
    fin_ids = [f["id"] for f in B["state_finance"]]
    check("State finance ids unique", len(set(fin_ids)) == len(fin_ids))
    cs = [o["gov"] for o in B["officials"] if o["post"].startswith(("Chief Secretary", "Adviser to the Administrator"))]
    check("At most one Chief Secretary or Adviser per State/UT", len(cs) == len(set(cs)))
    oids = [o["id"] for o in B["officials"]]
    check("Official ids unique", len(set(oids)) == len(oids))
    src_ids = [x["id"] for x in B["sources"]]
    check("Source ids unique", len(set(src_ids)) == len(src_ids))

    # state councils of ministers
    st = {x["id"]: x for x in B["states"]}
    for gid, c in (B.get("cabinets") or {}).items():
        check(f"cabinets/{gid}: state exists", gid in st)
        for sid in c["src"]:
            check(f"cabinets/{gid}: source {sid} exists", sid in src)
        cms = [m for m in c["m"] if m[2] == "CM"]
        check(f"cabinets/{gid}: exactly one Chief Minister", len(cms) == 1)
        if cms and gid in st:
            a, b = cms[0][0].lower().split()[-1], (st[gid].get("cm") or "").lower().split()[-1]
            check(f"cabinets/{gid}: CM matches state record", a[:5] == b[:5])
            ceil = {"DL": 7, "PY": 6, "JK": 9}.get(gid, max(12, int(st[gid]["seats"] * 0.15 + 0.5)))
            check(f"cabinets/{gid}: {len(c['m'])} members within ceiling {ceil}", len(c["m"]) <= ceil)
        names = [m[0] for m in c["m"]]
        check(f"cabinets/{gid}: no duplicate names", len(names) == len(set(names)))

    # seats
    for s in B["states"]:
        if s.get("tally"):
            check(f"{s['n']}: itemised seats <= house strength", sum(t[1] for t in s["tally"]) <= s["seats"], is_hard=False)

    names = [u[0] for u in B["union"]]
    check("No duplicate Union minister names", len(names) == len(set(names)))

    serving = sum(1 for u in B["union"] if len(u) < 4 or u[3] is None)
    seats = sum(s.get("seats") or 0 for s in B["states"])
    vs_count = {}
    for coll in ("states", "officials", "schemes", "state_finance", "national"):
        for r in B[coll]:
            vs_count[r["vs"]] = vs_count.get(r["vs"], 0) + 1

    rep = [f"# Coverage and validation report", "",
           f"Generated {datetime.date.today().isoformat()} from data/bgi-data.js (baseline {B['meta']['baseline']}).", "",
           "## Coverage", "", "| Dataset | Collected | Target | Note |", "|---|---|---|---|",
           f"| States and UTs (leadership) | {len(ids)} | 36 | Heads of State/UT and CMs for all |",
           f"| Union Council of Ministers | {serving} serving, {len(names)-serving} resigned | full council | Base list plus 2026 resignations |",
           f"| Lok Sabha / Rajya Sabha members | 0 | 543 / 245 | Not collected |",
           f"| MLAs | 0 | {seats} | Sum of house strengths; not collected |",
           f"| State budget profiles 2026-27 | {len(B["state_finance"])} | 31 | All 28 states and 3 UTs with legislatures (PRS); 5 UTs without legislatures have no state budget |",
           f"| Union ministry allocations | {len(B['union_budget']['ministries'])} | all demands | BE 2026-27 |",
           f"| Senior officials | {len(B['officials'])} | n/a | Maharashtra in depth; Chief Secretaries or Advisers for {len(set(cs))} of 36 States/UTs |",
           f"| State councils of ministers | {len(B.get('cabinets') or {}) + 1} | 31 | Maharashtra plus {len(B.get('cabinets') or {})} others; {sum(len(c['m']) for c in (B.get('cabinets') or {}).values()) + len(B['mh_cabinet'])} ministers |",
           f"| Election-time seat tallies | {sum(1 for s in B['states'] if s.get('tally'))} | 31 | One per legislature |",
           f"| Schemes, policies, laws | {len(B['schemes'])} | catalogue | Priority sectors only |",
           f"| Projects, tenders, contracts, PSUs, audits | 0 | n/a | Not collected |",
           f"| Sources | {len(src)} | n/a | |", "",
           "## Verification status of records", "", "| Status | Records |", "|---|---|"]
    rep += [f"| {B['meta']['vsLabels'][k]} | {v} |" for k, v in sorted(vs_count.items())]
    rep += ["", f"## Checks: {len(ok)} passed, {len(hard)} failed, {len(soft)} flagged", ""]
    rep += [f"- FAIL: {h}" for h in hard] + [f"- FLAG (source conflict, kept as-is): {s}" for s in soft]
    rep += ["", "All other checks passed." if not hard else ""]
    (ROOT / "docs" / "COVERAGE_AND_VALIDATION.md").write_text("\n".join(rep) + "\n")
    print(f"{len(ok)} passed, {len(hard)} failed, {len(soft)} flagged")
    for h in hard: print("FAIL", h)
    for s in soft: print("FLAG", s)
    sys.exit(1 if hard else 0)

if __name__ == "__main__":
    main()
