# Data dictionary (Phase 1 portable dataset, `data/bgi-data.js`)

Common fields: `id` stable identifier (never a name), `src` array of source ids, `vs` verification code (P, X, O, S, D, R, C).

| Entity | Field | Meaning |
|---|---|---|
| meta | baseline, lastRefresh, refreshMode, vsLabels | Research date, last successful refresh, how refresh happened, labels for verification codes |
| sources | id, t, pub, url, typ, date, note | Title, publisher, link, type (primary, official-media, research, secondary, reference), publication date |
| national | role, name, since | Constitutional and parliamentary office holders |
| parliament.ls / rs | sanctioned, effective, asOf | House strength and strength net of vacancies on a date |
| parliament.blocs | house, bloc, seats, asOf, note | Bloc strength; `vs: C` when sources disagree |
| parliament.pending | t, status, asOf | Constitutional or major bills in progress |
| union (rows) | name, rank (C cabinet, I MoS independent charge, M MoS), portfolios, status, left date, sources, note | Union Council of Ministers; `id` UM01.. assigned on load |
| states | n name, aka, t (S, UL, UN), head, headSince, cm, party, alliance, cmSince, dcm, seats (house strength), last (last general election, YYYY-MM), next (term-based window), depth, tally [[party, seats]], tallyNote, note | One row per State/UT |
| grid | id: [col, row] | Tile-map position (not geography) |
| union_budget.glance | [item, Actuals 2024-25, BE 2025-26, RE 2025-26, BE 2026-27] | Rs crore |
| union_budget.ministries | [ministry, BE 2026-27 Rs crore] | Demand-level allocations |
| union_budget.transfers, subsidies, receipts | [item, RE 2025-26, BE 2026-27] | Rs crore |
| union_budget.expSeries, fdSeries | years, values | Total expenditure (Rs lakh crore); fiscal deficit (% GDP) |
| state_finance | fy, netExp (excl. debt repayment), capOutlay, fd, fdPct, rd (+ surplus, − deficit), debtPct (outstanding liabilities % GSDP), gsdp, committedPctRR, top, notes | Rs crore unless %, state budget estimates |
| mh_cabinet | [name, party, rank, portfolios] | Maharashtra Council of Ministers |
| officials | name, svc, batch, cadre, post, since or asOf, prev [[post, from, to]], retire, gov | Senior officials; professional details only |
| schemes | n, gov, kind, owner, status, sector, fact | Schemes, policies, Acts and Bills |
| events | [date, gov, text, source] | Dated chronology |
| opportunities | t, unit, gov, ev (scheme ids), problem, route, sc (9 scores 0 to 10), conf, risk, riskNote | Proposals, never government initiatives |
| weightsDefault | [parameter, weight] | Default scoring weights (sum 100) |
| coverage | k, target, have, why | Coverage targets for the quality centre |

Computed in the app (not stored): serving minister counts, total legislative seats, reconciliation checks, opportunity scores (weighted mean × evidence factor 1.00 / 0.95 / 0.85), classifications, fiscal-health index.

Relational model for production: `db/schema.sql` (person, position and appointment are separate so transfers keep history; budget lines carry stage BE/RE/actual/released/spent; fund_flow carries transfer_kind to prevent double counting).
