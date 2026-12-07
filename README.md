# Bharat Governance Intelligence (BGI), Phase 3

A personal governance-intelligence application for Arun Ashan: who is responsible, where the money is, what is being done, what is not being done adequately, and what can legitimately be proposed.

Research baseline: 6 December 2026. Every record carries its source ids and a verification status. Where data was not collected, the app says so; it contains no sample politicians, invented figures or placeholder projects.

## Run it

**Portable (no install):** unzip, then open `index.html` in Chrome, Edge or Firefox. Everything works offline except the web fonts (falls back to system fonts) and the outbound source links.

**Local server (recommended for development):**

```
cd bgi
python3 -m http.server 8080
# open http://localhost:8080
```

**Data tools** (Python 3.10+ and Node.js 18+):

```
python3 scripts/build_json.py          # export data/bgi-data.js to data/json/*.json and data/bgi-dataset.json
cd scripts && python3 validate.py      # schema, reference, reconciliation and coverage checks; writes docs/COVERAGE_AND_VALIDATION.md
python3 scripts/ingest.py --help       # staged ingestion with change detection
```

## Deploy to Cloudflare Pages (current hosting)

```
python3 scripts/build_site.py      # builds dist/ and ../BGI-site.zip with only the website files
```

In the Cloudflare dashboard: Workers & Pages, open the BGI project, Create deployment, upload the `dist` folder (or the contents of BGI-site.zip). Only the website files are published; `docs/`, `scripts/`, `db/` stay private. To restrict access to yourself, add Cloudflare Access to the project.

## What is in the package

| # | Deliverable | Where |
|---|---|---|
| 1 | Functional HTML dashboard | `index.html` |
| 2 | CSS and JavaScript | `assets/app.css`, `assets/app.js` |
| 3 | Structured data files | `data/bgi-data.js` (source of truth), `data/json/`, `data/bgi-dataset.json` |
| 4 | Data dictionary | `docs/DATA_DICTIONARY.md` |
| 5 | Database schema | `db/schema.sql` |
| 6 | Data ingestion scripts | `scripts/ingest.py`, `scripts/build_json.py` |
| 7 | Source registry | in the app (Source Registry) and `data/json/sources.json` |
| 8 | Research methodology | `docs/METHODOLOGY.md` |
| 9 and 10 | Coverage and validation report | `docs/COVERAGE_AND_VALIDATION.md` (generated) |
| 11 | Testing report | `docs/TEST_REPORT.md` |
| 12 | Setup instructions | this file |
| 13 | User manual | `docs/USER_MANUAL.md` |
| 14 | Refresh and maintenance | `docs/ARCHITECTURE.md`, section "Refresh" |
| 15 to 17 | Production architecture, API integrations, infrastructure | `docs/ARCHITECTURE.md` |
| 18 and 19 | Known limitations and roadmap | `docs/LIMITATIONS_AND_ROADMAP.md` |
| 20 | Initial opportunity report | `docs/OPPORTUNITY_REPORT.md` |
| | Progress manifest for the next session | `data/progress_manifest.json` |

## What needs what

| Function | Internet | Local server | Backend or API key |
|---|---|---|---|
| All dashboards, search, scoring, CRM, exports | No | No | No |
| Web fonts and source links | Yes | No | No |
| `scripts/ingest.py` fetching URLs | Yes | No | No |
| Scheduled refresh, real alerts, multi-user CRM, AI assistant | Yes | Yes | Yes (see ARCHITECTURE) |

No API keys exist anywhere in the frontend.

## Hosting and updates

- Live site: https://bgi.ashan-arun.workers.dev/

- Cloudflare (Worker named bgi, Workers Builds) builds from this repository's main branch. Build command: `python3 scripts/validate.py && python3 scripts/build_site.py`. Deploy command: `npx wrangler deploy`, which serves `dist/` as static assets per wrangler.jsonc. Root directory: empty. A failed validation stops the deploy.
- A weekly scheduled run follows docs/UPDATE_PROCEDURE.md and publishes automatically after a self-check, an independent second-pass source check, the validator and scripts/guard.py. Changes that fail any check are held on a hold/ branch with a pull request. Each run saves a restore point branch (restore/YYYY-MM-DD).
