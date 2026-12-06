# BGI scheduled update procedure

This is the runbook a scheduled update run follows. Every run starts fresh, so it reads this file first.

## Rules that never change

- Never invent data. Every new or changed record needs a source with a URL, a publisher and a date, and a verification code (P, X, O, S, D, R, C) as defined in docs/METHODOLOGY.md.
- Primary sources (government orders, gazettes, official directories) outrank news. A news-only change is coded S, never P or X.
- If a change is reported but not confirmed (for example, an officer "named" or "likely"), record it as PENDING in the raw file, not as fact.
- No em dashes and no exclamation marks in any text. Restrained tone.
- Only the files that scripts/build_site.py copies are public. Docs, scripts, raw files and db stay in the private repository.
- Never push to main. Every run works on a new branch and opens a pull request for the owner to review.

## Steps

1. Create a branch named `update/YYYY-MM-DD`.
2. Search for changes since the date in data/progress_manifest.json (`last_update`):
   - IAS transfers and postings for each State and UT, Chief Secretary changes, retirements and extensions;
   - Council of Ministers changes: swearing-in, resignations, portfolio reallocations, new governments;
   - Union Cabinet changes;
   - anything listed under PENDING in data/raw/officials/*.txt, to confirm or drop it.
   Prefer state GAD or DoPT orders, state government who's-who pages and gazettes. Use news aggregators only to find leads.
3. Edit the raw files only:
   - data/raw/cabinets/XX.txt for ministers (update #ASOF and #VS);
   - data/raw/officials/XX.txt for secretariat officials (add #SRC lines, update posts and dates);
   - data/bgi-data.js only for Chief Secretaries, events and upcoming dates, and only by editing the existing records;
   - data/raw/schemelines, gatishakti.txt and portals.txt only when a new official figure is published (revised estimates, a new PIB release); budget lines do not change week to week.
4. Rebuild and check:
   ```
   python3 scripts/build_cabinets.py
   python3 scripts/build_officials.py
   python3 scripts/build_schemelines.py
   python3 scripts/validate.py
   python3 scripts/build_json.py
   python3 scripts/build_site.py
   ```
   `validate.py` must report 0 failed. Check that no em dash has entered any file: `grep -rlP '\x{2014}' data assets index.html` must print nothing.
5. Update data/progress_manifest.json `last_update` to today and add a one-line entry describing the run.
6. Commit with a message listing the states touched, push the branch and open a pull request. The pull request body lists every change as: state, person, old value, new value, source, verification code. A second section lists leads that could not be confirmed. If nothing changed, do not open a pull request; report "no confirmed changes" with the leads checked.
