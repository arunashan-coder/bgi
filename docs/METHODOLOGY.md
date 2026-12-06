# Research methodology

## 1. Source audit (what was reachable in this session)

| Source family | Examples | Access in this session | Use |
|---|---|---|---|
| Constitutional offices | President's Secretariat press communiques, PMO council list | Reachable via web fetch | Primary for appointments; PMO page found stale (last updated 16 Sep 2026) |
| Official media | All India Radio News (newsonair.gov.in), PIB | Reachable | Primary-adjacent for dated events |
| Budget | PRS analyses (Union and state), PIB budget summary, RBI Handbook | Reachable | PRS for tables, RBI for long series |
| Legislatures | Lok Sabha / Rajya Sabha / assembly member lists | Not ingested | Phase 2 |
| Election Commission | results portal, notifications | Not ingested; election months entered from historical record and flagged "Reference" | Phase 2 re-check |
| Procurement | GeM, CPPP, state e-procurement | Not ingested | Phase 4 |
| Secondary | National newspapers, Wikipedia | Reachable | Cross-checks only; never sole basis where a primary source exists |

The workspace shell cannot reach government websites directly (network allowlist), so the ingestion scripts were tested on local files. They are built to run on your own machine or a server.

## 2. Verification protocol
Each record carries `src` (source ids) and `vs`:
- **P** primary official source; **X** two or more independent sources agree; **O** official but likely outdated; **S** single secondary source; **D** derived by calculation (formula shown); **R** reference value from historical record, re-check pending; **C** sources conflict (both kept, discrepancy explained).

Rules applied:
- An appointment counts only when an order, communique or two independent reports confirm it. Speculation about reshuffles is not recorded.
- Political announcements are not treated as delivery. Schemes carry status: announced, appropriated, notified, in force.
- Where official sources conflicted with later events (PMO page vs resignations), the later dated source governs and the stale page is labelled.
- Criminal-case, caste, religion and private-life data are out of scope. Only officially published professional details are stored for officials.

## 3. Phase 1 collection plan as executed
1. National leadership and Union Council of Ministers, then 2026 changes (resignations, additional charges).
2. All 36 States and UTs: head of State/UT, CM, party, alliance, deputies; 2026 elections and leadership changes; two rounds of Governor appointments (5 Mar and 12 Oct 2026).
3. Union Budget 2026-27: at-a-glance table, ministries, transfers, subsidies, receipts; deficit and expenditure series.
4. State budgets 2026-27 for MH, GJ, KA, TG, TN.
5. Maharashtra deep dive: cabinet portfolios, Chief Secretary, MIDC, Maritime Board, Transport and Ports; Logistics Policy 2024; budget.
6. Proposals built only on verified policies, budget lines or documented needs.

## 4. Next collection steps (in order)
1. Re-verify election dates and house strengths from ECI; add party-wise tallies for all 31 legislatures.
2. Member directories: Lok Sabha, Rajya Sabha, then MLAs for the 12 priority states (`ingest.py members_csv`).
3. State cabinets and Chief Secretaries for GJ, TG, AP, TN, KA, KL, UP, HR, RJ, OD, WB.
4. Union secretaries from the DoPT / ministry directories.
5. Scheme catalogue for priority sectors, then GeM and CPPP tenders for logistics, ports, skilling and IT.
6. CAG reports for the priority departments with page-level citations.
