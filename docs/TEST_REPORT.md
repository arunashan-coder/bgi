# Test report

## Phase 3c run (6 Dec 2026)
Added Scheme Budget Lines and Gati Shakti and Portals pages. Validator: 1,968 checks, 0 failures (new: each demand total matches the ministry allocation on the Budget Explorer page, Commerce plus DPIIT matches Commerce and Industry, listed lines never exceed the demand total after recoveries, no negative figures, sources exist, portal states exist). Both new pages render with no "NaN", "undefined" or render failure at 1366 px and 375 px; the sector filter and line search work; scheme lines and portals appear in global search; each priority state with a verified portal shows it on its overview tab.

## Phase 3b re-run (6 Dec 2026)
Added state cabinets and secretariat officials. Validator: 1,775 checks, 0 failures (new: one CM per cabinet and matching the state record, council size within the constitutional ceiling, no duplicate names, unique official ids). Cabinet, overview, finance and bureaucracy tabs open for all 36 States/UTs with no "NaN", "undefined" or render failure; the new State Ministers page renders and filters.

## Phase 3 re-run (6 Dec 2026)
All 30 routes (25 earlier plus Puducherry, Jammu and Kashmir, Tripura, Dadra and Nagar Haveli and Daman and Diu, Rajasthan) render without errors in light and dark modes at 1366 × 768 and at 375 px. A second script opened the Political overview, State finances and Bureaucracy tabs for all 36 States/UTs and found no "NaN", "undefined" or render failure. Validator: 702 checks, 0 failures, 0 flags. New checks: state-finance core fields present, missing ratios stored as null (never zero), fiscal deficit as % of GSDP reconciles to within 0.15 point for every state that publishes both figures, one Chief Secretary or Adviser per State/UT, unique official and source ids. The only console error in the test environment was the Google Fonts request, which the sandbox network blocks; the fallback font stack renders correctly.

## Phase 2 re-run (6 Dec 2026)
All 25 routes render without errors in light and dark modes at 1366 × 768 and at 375 px; global search, Ask the data, scoring sliders and CRM pass. Validator: 337 checks, 0 failures, 0 flags (the Assam conflict was resolved with ECI data). New: Chief Secretary table, upcoming-changes list, 12 state budget profiles, rebuilt fiscal index (bounded 0 to 100), Cloudflare `_headers` with a CSP that allows no inline or third-party scripts (the app uses none).

## Phase 1 run

Run on 6 Dec 2026 with headless Chromium (Playwright) against the portable build, plus `scripts/validate.py`.

## Passed
| Area | Test | Result |
|---|---|---|
| Navigation | 25 routes (all built modules, three state pages, one proposal page, two not-built modules) render without script errors, light and dark | Pass |
| Layout | 1366 × 768: no horizontal overflow in the main panel on any route | Pass |
| Layout | 375 px phone width: page width stays at 375 px on overview, Maharashtra, budget, money flow, radar | Pass |
| Panels | Main panel and module rail scroll independently; header stays fixed | Pass |
| Search | Global search returns ranked records (e.g. "sonowal" → Union minister, Ports) | Pass |
| Ask the data | "Compare Maharashtra, Gujarat, Telangana and Tamil Nadu" returns a comparison table; "Who heads Maharashtra?" names CM, Governor and Chief Secretary | Pass |
| Scoring | Moving a weight slider re-ranks proposals and persists | Pass |
| CRM | Saving an entry stores and lists it | Pass |
| Finance | Union total = revenue + capital expenditure for all four columns | Pass |
| Finance | Fiscal deficit = expenditure − non-borrowed receipts, within Rs 2 crore published rounding, all four columns | Pass |
| Money flow | Sources equal uses (Rs 53,47,315 crore); devolution not double counted | Pass |
| Integrity | All 36 States/UTs present, ids unique, 28 / 3 / 5 split, every record cites a known source, no duplicate minister names | Pass |
| Counts | Every count on screen is computed from the dataset | Pass (by construction; no literals for counts) |
| Validator | 267 checks | 267 pass, 1 flag |

## Flagged (kept, not corrected)
- Assam 2026 seat tally from the secondary source sums above house strength. Shown as Conflicting.

## Not tested or not applicable
- Web fonts (the test sandbox had no internet; the app falls back to system fonts).
- Downloads inside the hosted claude.ai viewer, which blocks them; the Copy buttons are the fallback there. Downloads work when opened locally.
- Screen-reader walkthrough (semantic landmarks and labels are present but not audited).
- Live ingestion against government sites (the build sandbox cannot reach them). The ingestion script was tested on local CSV: change detection, duplicate detection, vacancy handling and strength reconciliation all worked.

## Unresolved issues
- Union portfolios vacated by three resigned Ministers of State are shown without a confirmed new holder.
- Maharashtra cabinet portfolio list relies on a secondary source beyond the CM and Deputy CMs.
