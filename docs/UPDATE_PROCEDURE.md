# BGI scheduled update procedure

This is the runbook the Monday morning run follows. Every run starts fresh, so it reads this file first. The window to check is from `last_update` in data/progress_manifest.json to today.

## Rules that never change

- Never invent data. Every new or changed record needs a source with a URL, a publisher and a date, and a verification code (P, X, O, S, D, R, C) as defined in docs/METHODOLOGY.md.
- Primary sources (government orders, gazettes, official directories, PIB, ECI, Lok Sabha and Rajya Sabha sites, state assembly sites) outrank news. A news-only change is coded S, never P or X.
- If a change is reported but not confirmed (an officer "named", a reshuffle "likely"), record it as PENDING or as an upcoming item, not as fact.
- No em dashes and no exclamation marks in any text. Restrained tone.
- Only the files that scripts/build_site.py copies are public. Docs, scripts, raw files and db stay in the private repository.
- Publishing is automatic, but only through the checks in "Checks before publishing" below. Work on a branch named `update/YYYY-MM-DD`; merge into main only when every check passes. Anything that fails a check is held back for the owner, never published.
- Depth: the 12 priority states (MH, GJ, TG, AP, TN, KA, KL, UP, HR, RJ, OD, WB, in data/progress_manifest.json) are checked in depth. All other States and UTs are checked for headline changes only (Governor, CM, cabinet, Chief Secretary, elections).

## Self-repair (owner's standing instruction, 14 Dec 2026)

The owner wants problems fixed on every run, not left waiting. Before the checklist, and again before publishing:

1. **Open hold pull requests.** List them with `gh api repos/arunashan-coder/bgi/pulls?state=open`. For every held item, look again for an official source (the state or UT administration site, GAD or MHA order, PIB, All India Radio, DD News). If one is found, add the item to this run as a normal change with that source and let it go through every check below. When every item in a hold pull request is published or superseded, comment what happened and close it (`gh api -X PATCH repos/arunashan-coder/bgi/pulls/N -f state=closed`). Do not delete hold branches.
2. **Tooling causes are fixed, not held.** If a check blocks because of the scripts or the build setup rather than the data (for example source ids shifting, a parser error, a count that a script gets wrong), fix the script on the update branch, rebuild, and prove that unchanged data builds unchanged: guard.py must list only the changes you intended. Then publish through every check as usual, and say in the digest what was fixed. Source ids are permanent (data/raw/officials/source_ids.json); new sources take the next free id.
3. **Build or deploy failures.** If the Cloudflare build on main fails, read the build result, fix the cause in the repository and push again. If the live site is broken and the fix is not quick, restore the last restore branch (see the undo line). Preview builds on other branches run `npx wrangler preview`, which needs the `previews` block in wrangler.jsonc and builds dist/ through its `build` command. Keep both. If a preview build fails, read its log and fix the cause.
4. **Never self-repaired.** Data that fails the second-pass check, high-impact changes without an official source, and anything that would weaken guard.py or validate.py stay held. Never change a check to make a change pass.

## The weekly checklist

Work through every section. For each one, record in the run notes either the changes found or "checked, no change".

### A. Dated items in the dataset (always first)
1. Every entry in `B.upcoming` (data/bgi-data.js) whose date has passed or falls in the window: confirm what happened, then move it to `B.events` with its source, or update it if it slipped.
2. Every `open_checks` item in data/progress_manifest.json: resolve it or note why it is still open.
3. Every `#PENDING` line in data/raw/officials/*.txt: confirm, update or drop.
4. Every official whose tenure note (`retire`) falls in the window or the next 30 days: check for retirement, extension or successor.

### B. Union government
1. Union Council of Ministers: swearing-in, resignations, portfolio changes (President's Secretariat and PIB notifications; pmindia.gov.in council list).
2. Cabinet and CCEA decisions announced through PIB in the window that touch the priority sectors: logistics, ports and shipping, railways, roads, civil aviation, trade and exports, MSME, skills and employment, electronics and IT, manufacturing and PLI, higher education. Record new schemes or approved outlays in `B.schemes` with status "Approved by Cabinet".
3. Appointments Committee of the Cabinet: Secretaries appointed to the ministries above (DoPT ACC orders).
4. Parliament: session dates, bills passed or introduced in the priority sectors, and the state ratification count for the 132nd Amendment.
5. Governors and Lieutenant Governors: appointments and transfers (President's Secretariat).

### C. States and UTs
1. Chief Ministers, Deputy CMs and governments: resignations, swearing-in, President's Rule, floor tests.
2. Councils of ministers: expansions, resignations, dismissals and portfolio reallocations. Prefer the state gazette or the Governor's notification.
3. Chief Secretaries: appointments, additional charge, extensions, retirements (all 36).
4. Senior secretariat (priority states in depth): transfers and postings of ACS, Principal Secretaries and Secretaries in industries, finance, planning, transport, ports, skills, IT, MSME and the CM's office, and heads of industrial development bodies (MIDC, GIDC, TSIIC and their equivalents).
5. Elections: ECI schedules announced, by-election results, and changes in assembly strength.

### D. Money
1. State budgets: if any state presented a budget, supplementary demands or a vote on account in the window, add or update its `state_finance` profile from the budget documents or the PRS analysis. Peak season is February to March.
2. Union: supplementary demands for grants, mid-year review, revised estimates (from the next Union Budget), and any official release that changes a scheme figure in data/raw/schemelines.
3. Major sanctioned outlays announced for the priority sectors (Cabinet approvals, Network Planning Group recommendations).

### E. Policy and development
1. New or amended state policies in the priority states: logistics, industrial, IT, export, MSME, skilling, EV and warehousing policies; state logistics plans. Use the state gazette or the department's order where possible.
2. PM GatiShakti: Network Planning Group meetings and recommendations, new aggregate figures from PIB, ULIP and National Logistics Policy updates; update data/raw/gatishakti.txt with date and source.
3. State single-window portals: try once more for Gujarat, Karnataka and Andhra Pradesh; record any that can now be verified.

### F. Opportunity radar
1. For each proposal in `B.opportunities`, look for new evidence in the window: a policy, a budget line, an appointment or an announcement that strengthens or weakens it. Add the source to the proposal and note the change; do not change scores without saying why.
2. List any new development that fits Softlink, Softlink Academy or KVF areas (logistics technology, customs and trade compliance, port community systems, skilling and academic partnerships, MSME digitisation) as an opportunity lead in the digest. Leads are not added to the dataset until the owner approves them.

### G. Data health (first Monday of each month only)
1. Open a sample of 20 source URLs across the registry; record dead links and look for the current official location.
2. Records coded O or R that are more than 90 days old in the priority states: re-check and upgrade or leave with a note.
3. Re-run the full checklist for the non-priority states at the same depth as the priority states, one region per month in rotation (North, South, East and North East, West and Central).

## Editing and building

1. Edit the raw files only:
   - data/raw/cabinets/XX.txt for ministers (update #ASOF and #VS);
   - data/raw/officials/XX.txt for secretariat officials (add #SRC lines, update posts and dates) new #SRC lines can go anywhere: their ids are fixed in data/raw/officials/source_ids.json, which the build updates; commit it and never edit or renumber existing entries;
   - data/bgi-data.js for Chief Secretaries, Union ministers, Governors and CMs, events, upcoming dates, schemes, opportunities and state finance, editing existing records rather than appending duplicates;
   - data/raw/schemelines, gatishakti.txt and portals.txt only when a new official figure is published.
2. Keep a change list as you go (data/runs/YYYY-MM-DD.md): one row per change with the item, old value, new value, source URL and the exact sentence in the source that supports it.
3. Rebuild:
   ```
   python3 scripts/build_cabinets.py
   python3 scripts/build_officials.py
   python3 scripts/build_schemelines.py
   python3 scripts/build_json.py
   python3 scripts/build_site.py
   ```

## Checks before publishing

Every check must pass. Do them in this order.

1. **Self-check.** Re-read every row of the change list against its source sentence. Fix or undo anything that does not match exactly (names, dates, posts, figures).
2. **Second-pass source check (independent).** Start a separate subagent that has not seen your work. Give it only the change list (item, new value, source URL). It opens every source again and answers, for each row, "confirmed", "not confirmed" or "source unreachable". Undo every change that is not confirmed, and record it under "Held" in the run notes. Changes to a Chief Minister, Governor, Union minister or Chief Secretary must be confirmed by an official source in this pass.
3. **Validator.** `python3 scripts/validate.py` must report 0 failed.
4. **Change guard.** `git fetch origin main` then `python3 scripts/guard.py origin/main` must print "OK to publish". It blocks: shrinking datasets, removed or altered sources, records without sources, high-impact changes without an official source, more than 60 changed records in one run, em dashes, exclamation marks and confidential names in public data. If it blocks, undo the blocked changes (keep them on a separate branch `hold/YYYY-MM-DD`), rebuild, and run checks 3 and 4 again.
5. **Load check.** Evaluate the built data with Node (scripts/build_json.py does this) and confirm the counts in the report are in line with last week. If Playwright is available, open dist/index.html and confirm the overview, a priority state page and the Scheme Budget Lines page render without errors.
6. **Hygiene.** `grep -rlP '\x{2014}' data assets index.html` prints nothing.

## Publishing

1. Set `lastRefresh` in `B.meta` (data/bgi-data.js) to today's date; the live check below looks for it. Update data/progress_manifest.json: set `last_update` to today, add a session_log entry, and update `open_checks` and `verified_as_of`. Commit the run notes in data/runs/.
2. Save the current main as a restore point branch (tag pushes are refused by the session's git proxy): `git push origin origin/main:refs/heads/restore/YYYY-MM-DD`.
3. Merge the update branch into main, then push main. Confirm the restore branch exists with `git ls-remote --heads origin restore/*`. Cloudflare runs the validator again before it deploys; if that fails, the live site stays on the previous version.
4. If anything was held, push `hold/YYYY-MM-DD` and open a pull request for it, listing each held change and why it was held. Nothing on that branch goes live unless the owner merges it.
5. If nothing changed, publish nothing.
6. **Live check.** The live site sits behind Cloudflare Access (owner login), so the run cannot read its pages. About five minutes after pushing main, open https://bgi.ashan-arun.workers.dev/ : a redirect to a cloudflareaccess.com login page means the site is up and protected; an error page or a site that opens without a login means something is wrong, and the digest must say so at the top ("Site down" or "Site no longer protected by login"). Confirm the deploy itself from the build result in GitHub (commit status or check run on main) where available.
7. **Weekly site health, even with no changes:** open the live site once and report in the digest whether it showed the login page as expected.

To undo a published update: `git push origin origin/restore/YYYY-MM-DD:main --force-with-lease` restores the previous data, and Cloudflare redeploys it. Put this line in every digest that published something.

## Reporting

End every run with a weekly digest, short enough to read on a phone:
- Published: number of changes by section (A to G), and the main ones in one line each.
- Held for you: changes that failed a check, with the reason and the pull request link.
- Leads not confirmed: what was reported, where, and what would confirm it.
- Opportunity leads: new developments relevant to Softlink, Softlink Academy or KVF, each with a source.
- Coming up in the next 30 days.
- Checked with no change: the sections and states covered.
- The undo line, if anything was published.
