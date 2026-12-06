# Known limitations and roadmap

## Not built or not populated in Phase 1
- MP, MLA and MLC directories (0 of 788 MPs and 0 of 4,123 MLAs collected).
- District, constituency and local-body explorer.
- Projects, tenders, contracts and vendors, PSUs, audit findings, governance performance indicators.
- Union secretaries; state bureaucracies below Chief Secretary outside Maharashtra.
- Historical election layers on the map (no past results loaded).
- Real scheduled alerts and digests (need a background service).
- AI research assistant (the "Ask the data" page is a structured search and is labelled as such).
- Document upload and extraction.
- LinkedIn import and matching.
- Historical "as of a date" view (the schema supports it; the portable data does not yet).

## Data caveats
- The PMO council list (S01) was last updated 16 Sep 2026. Portfolios vacated by three Ministers of State who resigned in 2026 have not been confirmed as reallocated. A Union reshuffle was widely reported as pending in November 2026.
- Governor appointments of 12 Oct 2026 are recorded as appointments; dates of assuming charge were not verified.
- Maharashtra cabinet portfolios rest on a secondary wiki table except the CM and Deputy CM lines.
- State budget profiles for the 19 states added in Phase 3 come from PRS analyses (secondary). Tripura and Delhi publish no GSDP or ratios in that analysis; Puducherry has no capital outlay, liabilities or sector ranking; Jammu and Kashmir has no sector ranking and its liabilities ratio is for end-2024-25. These show as "n/a" and are left out of the fiscal health rank. Sikkim's PRS page gives two GSDP figures (62,962 and 62,973 crore); the text figure is used.
- Chief Secretary records for Goa, Mizoram, Arunachal Pradesh, Tripura, Puducherry, Andaman and Nicobar, Lakshadweep and DNH and DD come from MHA or DoPT lists of Jan 2025 or Dec 2024 and are marked "official, possibly outdated". Chhattisgarh (Vikas Sheel) rests on a report that his appointment was cleared; Uttarakhand (Anand Bardhan) rests on a reference list. Himachal Pradesh and Jammu and Kashmir have officers holding charge, not regular appointees. Chandigarh's Chief Secretary is not collected.
- Seat tallies are election-time results. For Rajasthan, Jammu and Kashmir and Jharkhand one or two single-seat winners are not itemised; Manipur shows the BJP's 32 only; Meghalaya, Nagaland and Sikkim come from secondary reports of ECI figures.
- State councils of ministers (30 states and UTs besides Maharashtra, 566 ministers) come mainly from Wikipedia ministry pages and news aggregators; Tamil Nadu is from the state gazette and Assam from the Governor's allocation notification. Tripura's list is from 2022 and stale; Manipur lists only five ministers; Puducherry now comes from the August 2026 gazette allocation (six ministers; one party label not stated); Rajasthan ranks below Deputy CM are not stated; Bihar parties are mostly not stated. Each list shows its own date.
- Senior secretariat officials (beyond Chief Secretaries) (277 officials) are collected for 31 States/UTs, every legislature plus Ladakh, from transfer orders and official directories. Not yet collected: Andaman and Nicobar, Chandigarh, Dadra and Nagar Haveli and Daman and Diu, Lakshadweep. Nagaland carries a pending Chief Secretary change (Benchilo Thong named; effective date not confirmed). Manipur, Ladakh and Mizoram lists are short. Jharkhand's list is mostly 2024-dated. Transfer news is secondary; state GAD civil lists are the primary check.
- Election months and assembly strengths are reference values awaiting ECI re-check.
- Seat tallies are election-time results from ECI (or secondary sources for Tamil Nadu). Later by-elections, deaths, defections and party splits are not applied yet.
- Tamil Nadu's ECI page could not be fetched; its tally remains partial from secondary sources.
- Chief Secretary records are mostly from specialist bureaucracy news sites (secondary); state GAD notifications are the primary check.
- Lok Sabha NDA strength is reported differently depending on the treatment of the breakaway TMC group; flagged as conflicting.
- Opportunity parameter scores are analyst judgements, editable through the weights and visible per proposal.

- Scheme budget lines (Phase 3c) list the larger and sector-relevant lines only, so they do not add up to each demand total. Railways figures are capital expenditure heads from the PRS analysis (secondary), not the full demand. Each other demand total matches the ministry allocation on the Budget Explorer page. 2025-26 figures for renamed schemes (PM-SETU, PM Viksit Bharat Rozgar Yojana) are the predecessor schemes' lines, as noted on each row.
- PM GatiShakti data-layer counts conflict between official releases (23,493 in the PIB backgrounder; more than 1,800 in the same week's statement as reported). Both are shown as conflicting. District Master Plan coverage and the State Logistics Policy count are older figures.
- Single-window portals for Gujarat, Karnataka and Andhra Pradesh could not be opened for verification and are not listed.

## Roadmap
| Phase | Scope | Outcome |
|---|---|---|
| 2 (done 6 Dec 2026) | Chief Secretaries for 12 priority states; budgets for all 12; ECI tallies for MH, BR, AS, WB, KL, PY; delimitation bills; Cloudflare packaging | Political and administrative depth |
| 3 (done 6 Dec 2026) | 2026-27 budget profiles for all 31 legislatures; Chief Secretaries or Advisers for 35 of 36 States/UTs; election-time tallies for all 31 legislatures | Every State/UT filled where data exists |
| 3b (done 6 Dec 2026) | Councils of ministers for all 31 legislatures (608 ministers); senior secretariat officials for 31 States/UTs; State Ministers page | Political and administrative depth |
| 3c (done 6 Dec 2026) | 95 scheme budget lines in 12 Union demands (ports, commerce, DPIIT, MSME, skills, labour, roads, railways, aviation, IT, heavy industries, higher education); PM GatiShakti aggregate figures; verified single-window portals for 9 priority states | Financial and development intelligence |
| 3d (next) | Lok Sabha and Rajya Sabha member lists; post-reshuffle Union council; scheme lines for the remaining demands; GJ, KA and AP portals; Gati Shakti project-level data where published | Coverage completion |
| 4 | GeM and CPPP tenders, awarded contracts, vendor map, PSU profiles | Commercial intelligence |
| 5 | Backend, scheduled refresh, alerts, document intelligence, Claude-based assistant with citations, multi-user CRM | Advanced intelligence |
