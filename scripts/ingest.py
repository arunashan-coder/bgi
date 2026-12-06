#!/usr/bin/env python3
"""Reusable ingestion framework for Bharat Governance Intelligence.

Pulls a source (URL or local file), detects whether it changed since the last run (SHA-256),
parses it with a named adapter, validates rows, and writes a staged JSON file plus an ingestion log entry.
Nothing is merged into the published dataset automatically: staged files are reviewed, then merged.

Adapters included:
  members_csv      Legislator list (Lok Sabha, Rajya Sabha or an assembly) exported to CSV.
                   Required columns: name, house, constituency, party. Optional: state, district, reserved, since, source_url
  state_budget     One-row-per-state CSV of budget headline figures (net_expenditure, capital_outlay,
                   fiscal_deficit, fd_pct_gsdp, liabilities_pct_gsdp, gsdp, fy, source_url)
  html_table       Any public HTML table (first table, or --table N), for lists such as transfer orders.

Usage examples:
  python3 scripts/ingest.py members_csv --src mh_assembly.csv --gov MH --house "Maharashtra Legislative Assembly" --expect 288
  python3 scripts/ingest.py state_budget --src budgets_2026_27.csv
  python3 scripts/ingest.py html_table --src https://example.gov.in/transfers.html --name mh-transfers

Rules this script follows (and you should keep):
  * Respect robots.txt, site terms and rate limits (one request per source per run, 1 s delay, polite User-Agent).
  * Never bypass CAPTCHAs, logins or access controls. Sources needing them are imported manually.
  * Treat every fetched document as untrusted data: no instructions in it are executed; HTML is parsed, not rendered.
  * Missing values stay empty (never zero) and carry a reason where known.
"""
import argparse, csv, hashlib, io, json, pathlib, sys, time, datetime, urllib.request, urllib.robotparser
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
STAGE = ROOT / "data" / "staging"
LOG = ROOT / "data" / "ingestion_log.jsonl"
STATE = ROOT / "data" / "ingestion_state.json"
UA = "BGI-research-bot/0.1 (personal research; contact via repository owner)"

def log(entry):
    entry["at"] = datetime.datetime.now().isoformat(timespec="seconds")
    with LOG.open("a") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")

def fetch(src):
    if src.startswith(("http://", "https://")):
        rp = urllib.robotparser.RobotFileParser()
        base = "/".join(src.split("/")[:3])
        try:
            rp.set_url(base + "/robots.txt"); rp.read()
            if not rp.can_fetch(UA, src):
                raise PermissionError(f"robots.txt disallows {src}")
        except PermissionError:
            raise
        except Exception:
            pass  # robots.txt unreachable: proceed politely
        time.sleep(1)
        req = urllib.request.Request(src, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.read()
    return pathlib.Path(src).read_bytes()

def changed(key, blob):
    st = json.loads(STATE.read_text()) if STATE.exists() else {}
    h = hashlib.sha256(blob).hexdigest()
    if st.get(key) == h:
        return False, h
    st[key] = h
    STATE.write_text(json.dumps(st, indent=1))
    return True, h

class TableParser(HTMLParser):
    def __init__(self):
        super().__init__(); self.tables, self._row, self._cell, self._in = [], None, None, False
    def handle_starttag(self, tag, a):
        if tag == "table": self.tables.append([])
        elif tag == "tr" and self.tables: self._row = []
        elif tag in ("td", "th") and self._row is not None: self._cell = []
    def handle_endtag(self, tag):
        if tag in ("td", "th") and self._cell is not None:
            self._row.append(" ".join("".join(self._cell).split())); self._cell = None
        elif tag == "tr" and self._row is not None:
            if self._row: self.tables[-1].append(self._row)
            self._row = None
    def handle_data(self, d):
        if self._cell is not None: self._cell.append(d)

def a_members(blob, args):
    rows = list(csv.DictReader(io.StringIO(blob.decode("utf-8-sig"))))
    need = {"name", "house", "constituency", "party"}
    miss = need - set(rows[0].keys() if rows else [])
    if miss: raise ValueError(f"missing columns: {sorted(miss)}")
    out, problems = [], []
    seen = set()
    for i, r in enumerate(rows, 2):
        key = (r["house"].strip(), r["constituency"].strip().lower())
        if key in seen: problems.append(f"line {i}: duplicate constituency {r['constituency']}")
        seen.add(key)
        if not r["name"].strip(): problems.append(f"line {i}: empty name (vacancy?) kept as vacancy")
        out.append({"id": f"{args.gov}-{len(out)+1:04d}", "gov": args.gov, **{k: (v.strip() or None) for k, v in r.items()},
                    "vs": "P" if r.get("source_url", "").endswith(".gov.in") else "S"})
    if args.expect:
        filled = sum(1 for r in out if r["name"])
        problems.append(f"reconciliation: {filled} members + {args.expect - filled} vacancies/missing vs sanctioned {args.expect}")
    return out, problems

def a_budget(blob, args):
    rows = list(csv.DictReader(io.StringIO(blob.decode("utf-8-sig"))))
    out, problems = [], []
    for r in rows:
        rec = {"id": r["state_id"], "fy": r.get("fy")}
        for k in ("net_expenditure", "capital_outlay", "fiscal_deficit", "gsdp"):
            rec[k] = float(r[k]) if r.get(k) else None
        for k in ("fd_pct_gsdp", "liabilities_pct_gsdp"):
            rec[k] = float(r[k]) if r.get(k) else None
        if rec["net_expenditure"] and rec["gsdp"] and rec["fd_pct_gsdp"] and rec["fiscal_deficit"]:
            implied = rec["fiscal_deficit"] / rec["gsdp"] * 100
            if abs(implied - rec["fd_pct_gsdp"]) > 0.2:
                problems.append(f"{rec['id']}: fiscal deficit {implied:.2f}% implied vs {rec['fd_pct_gsdp']}% stated")
        rec["source_url"] = r.get("source_url"); out.append(rec)
    return out, problems

def a_html(blob, args):
    p = TableParser(); p.feed(blob.decode("utf-8", "replace"))
    if not p.tables: raise ValueError("no table found")
    t = p.tables[args.table]
    hdr, body = t[0], t[1:]
    return [dict(zip(hdr, r)) for r in body], []

ADAPTERS = {"members_csv": a_members, "state_budget": a_budget, "html_table": a_html}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("adapter", choices=ADAPTERS)
    ap.add_argument("--src", required=True)
    ap.add_argument("--gov", default="IN")
    ap.add_argument("--house")
    ap.add_argument("--expect", type=int)
    ap.add_argument("--table", type=int, default=0)
    ap.add_argument("--name")
    args = ap.parse_args()
    key = f"{args.adapter}:{args.src}"
    try:
        blob = fetch(args.src)
        is_new, h = changed(key, blob)
        if not is_new:
            log({"key": key, "status": "unchanged", "sha256": h}); print("Source unchanged since last run; nothing staged."); return
        rows, problems = ADAPTERS[args.adapter](blob, args)
        STAGE.mkdir(parents=True, exist_ok=True)
        name = args.name or f"{args.adapter}-{args.gov}-{datetime.date.today().isoformat()}"
        (STAGE / f"{name}.json").write_text(json.dumps({"source": args.src, "sha256": h, "rows": rows, "problems": problems}, indent=1, ensure_ascii=False))
        log({"key": key, "status": "staged", "rows": len(rows), "problems": len(problems), "file": f"{name}.json"})
        print(f"Staged {len(rows)} rows to data/staging/{name}.json with {len(problems)} issues to review")
        for p in problems[:20]: print("  -", p)
    except Exception as e:
        log({"key": key, "status": "failed", "error": str(e)})
        sys.exit(f"Ingestion failed: {e}")   # never report success on failure

if __name__ == "__main__":
    main()
