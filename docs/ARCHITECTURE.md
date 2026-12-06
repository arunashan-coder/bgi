# Production architecture, integrations, refresh and infrastructure

## Hosting decision: Cloudflare (adopted Dec 2026)
BGI is deployed on **Cloudflare Pages**. Every later phase is designed to stay inside Cloudflare so nothing has to move again:

| Need | Cloudflare service | Notes |
|---|---|---|
| Static app | Pages | Upload `dist/` from `scripts/build_site.py`; `_headers` sets security headers and CSP |
| Keep it private | Cloudflare Access (Zero Trust) | Email-based login in front of the `pages.dev` site; check the free-user allowance |
| API and server logic | Pages Functions (Workers) | `/functions/api/*`; holds API keys as encrypted secrets, never in the browser |
| Database | D1 (SQLite) | `db/schema.sql` needs small changes for SQLite: arrays and JSONB become JSON text, `BIGSERIAL` becomes `INTEGER PRIMARY KEY`, the `private` schema becomes `private_` table prefixes |
| Documents (PDF, HTML snapshots) | R2 | Keyed by sha256 for exact citations |
| Scheduled refresh and alert digests | Cron Triggers on a Worker | Runs the ingestion adapters; sends digests by email via a mail API |
| Cache | KV | Cached API responses and search index |
| AI research assistant | Pages Function calling the Claude API (or Workers AI) | Retrieval over D1 and R2; must cite record ids |
| Multi-device CRM | D1 private tables behind Access | Replaces browser-only storage |

Free-tier quotas apply to Functions, D1, R2 and Cron; check current limits in the Cloudflare dashboard before Phase 5. Note: `_headers` is honoured by Cloudflare Pages but not by the private claude.ai preview.


## Recommended architecture
1. **Ingestion workers** (Python): one adapter per source family, running `scripts/ingest.py`-style fetch → hash → parse → validate → stage. Respect robots.txt, terms and rate limits; no CAPTCHA or login bypass.
2. **Review queue**: staged changes are diffed against the database and approved by a person before merge (critical for appointments and money).
3. **PostgreSQL** with `db/schema.sql`; history kept via `valid_from` / `valid_to` and `change_log`.
4. **Search**: PostgreSQL full-text first; Meilisearch or OpenSearch when the record count passes about 100,000.
5. **Document store**: original PDFs and HTML snapshots in object storage, keyed by sha256, so every citation can show the exact version.
6. **Optional vector index** (pgvector) over parsed documents for the AI research assistant, which must answer only from retrieved records and cite them.
7. **API** (FastAPI): read endpoints for the frontend; private CRM endpoints behind authentication with per-user row security.
8. **Frontend**: the current app, switched from the embedded data file to API calls.
9. **Scheduler** (cron or a managed scheduler) for refresh and alert digests; email or WhatsApp Business delivery.

## API and data integrations needed
| Need | Source | Method |
|---|---|---|
| Open data tables | data.gov.in (OGD) | Official API key (server-side only) |
| Tenders | GeM, CPPP (eprocure.gov.in), state portals | Public listings and RSS where offered; manual export where not |
| Gazette | egazette.gov.in | Scheduled document pull, PDF parsing |
| Budgets | indiabudget.gov.in, state finance department portals, CGA monthly accounts | Document pull |
| Legislators | Lok Sabha and Rajya Sabha member pages, assembly websites, ECI results | Document pull and CSV export |
| Officials | DoPT civil lists, state GAD orders | Document pull |
| Macro data | RBI DBIE, MoSPI | Official downloads |
| AI assistant | Claude API (server-side key) | Retrieval-augmented, citation-required |
| Your network | LinkedIn data export you download yourself | Upload; no scraping |

## Refresh schedule
| Dataset | Frequency |
|---|---|
| Ministerial changes, transfers, tenders, policy announcements | Daily |
| Election developments | Daily during election periods |
| Legislator membership | Weekly and on events |
| Project and scheme progress | Monthly or on official update |
| Budgets, audit reports, economic indicators | On publication |

Change detection: a source is re-parsed only when its sha256 changes. A refresh is reported successful only when ingestion succeeded; failures are logged in `ingestion_run`.

## Security and governance
Authentication for hosted use; roles (owner, team member, viewer); private schema for CRM; exports exclude private data by default; audit logging; server-side secrets only; HTML sanitisation and escaping (the current app escapes every value it renders); uploaded documents parsed in an isolated worker and never executed.

## Estimated infrastructure (single user, priority-state coverage)
| Component | Size | Indicative monthly cost |
|---|---|---|
| Managed PostgreSQL | 2 vCPU, 4 GB, 50 GB | USD 30 to 60 |
| Worker and API host | 2 vCPU, 4 GB | USD 20 to 40 |
| Object storage for documents | 50 to 200 GB | USD 2 to 5 |
| AI assistant usage | depends on queries | usage-based |
Full national coverage with all MLAs, tenders and documents roughly doubles storage and compute.
