-- Bharat Governance Intelligence: production schema (PostgreSQL 15+; SQLite-compatible apart from JSONB and GIN indexes)
-- Principles: stable surrogate ids, no linking by name, history kept with valid_from/valid_to, every fact row cites sources.

CREATE TABLE source (
  id            TEXT PRIMARY KEY,                 -- e.g. S15
  title         TEXT NOT NULL,
  publisher     TEXT NOT NULL,
  url           TEXT NOT NULL,
  source_type   TEXT NOT NULL CHECK (source_type IN ('primary','official-media','research','secondary','reference','user')),
  published_on  DATE,
  effective_on  DATE,
  retrieved_on  DATE NOT NULL,
  verified_on   DATE,
  sha256        TEXT,                             -- content hash for change detection
  note          TEXT
);

CREATE TABLE government (                          -- Union, each State, each UT
  id        TEXT PRIMARY KEY,                     -- IN, MH, KL ...
  name      TEXT NOT NULL,
  kind      TEXT NOT NULL CHECK (kind IN ('union','state','ut_legislature','ut_no_legislature')),
  former_names TEXT[]
);

CREATE TABLE geo_unit (                            -- division, district, constituency, local body
  id         TEXT PRIMARY KEY,
  gov_id     TEXT REFERENCES government(id),
  parent_id  TEXT REFERENCES geo_unit(id),
  kind       TEXT NOT NULL,                       -- division | district | pc | ac | lc | municipal_corporation | zilla_parishad ...
  name       TEXT NOT NULL,
  code       TEXT,                                -- official code (ECI, LGD)
  reserved   TEXT                                 -- SC | ST | NULL
);

CREATE TABLE party (id TEXT PRIMARY KEY, name TEXT NOT NULL, abbrev TEXT);
CREATE TABLE alliance_membership (party_id TEXT REFERENCES party(id), alliance TEXT, gov_id TEXT REFERENCES government(id), valid_from DATE, valid_to DATE);

CREATE TABLE person (
  id          TEXT PRIMARY KEY,                   -- stable, never derived from name
  full_name   TEXT NOT NULL,
  aliases     TEXT[],
  service     TEXT,                               -- IAS, IPS, IRS ... for officials
  batch       INT,
  cadre       TEXT,
  official_photo_url TEXT,
  -- deliberately no private phone, home address or family fields
  created_on  DATE DEFAULT CURRENT_DATE
);

CREATE TABLE institution (                         -- ministry, department, attached office, PSU, board, authority, SPV
  id        TEXT PRIMARY KEY,
  gov_id    TEXT REFERENCES government(id),
  parent_id TEXT REFERENCES institution(id),
  kind      TEXT NOT NULL,
  name      TEXT NOT NULL,
  mandate   TEXT,
  website   TEXT
);

CREATE TABLE position (                            -- an office that outlives its holder
  id             TEXT PRIMARY KEY,
  institution_id TEXT REFERENCES institution(id),
  gov_id         TEXT REFERENCES government(id),
  title          TEXT NOT NULL,                   -- Chief Secretary; CEO, MIDC; Cabinet Minister ...
  reports_to     TEXT REFERENCES position(id),
  geo_id         TEXT REFERENCES geo_unit(id)     -- for MLAs, MPs, Collectors
);

CREATE TABLE appointment (                         -- who held which position when (history is never overwritten)
  id           BIGSERIAL PRIMARY KEY,
  person_id    TEXT REFERENCES person(id),
  position_id  TEXT REFERENCES position(id),
  charge_type  TEXT DEFAULT 'regular' CHECK (charge_type IN ('regular','additional','acting','deputation')),
  party_at_start TEXT REFERENCES party(id),        -- for elected offices: affiliation at election time
  valid_from   DATE,
  valid_to     DATE,                               -- NULL = current
  end_reason   TEXT,                               -- transfer | resignation | retirement | death | disqualification | term_end
  order_ref    TEXT,                               -- appointment/transfer order number
  verification TEXT NOT NULL CHECK (verification IN ('P','X','O','S','D','R','C')),
  source_ids   TEXT[] NOT NULL
);
CREATE INDEX appointment_current ON appointment (position_id) WHERE valid_to IS NULL;

CREATE TABLE portfolio (appointment_id BIGINT REFERENCES appointment(id), institution_id TEXT REFERENCES institution(id), label TEXT);

CREATE TABLE election (id TEXT PRIMARY KEY, gov_id TEXT REFERENCES government(id), house TEXT, kind TEXT, notified BOOLEAN, poll_date DATE, result_date DATE, source_ids TEXT[]);
CREATE TABLE election_result (election_id TEXT REFERENCES election(id), geo_id TEXT REFERENCES geo_unit(id), person_id TEXT REFERENCES person(id), party_id TEXT REFERENCES party(id), votes BIGINT, vote_share NUMERIC, margin BIGINT, won BOOLEAN);

CREATE TABLE fiscal_year (id TEXT PRIMARY KEY);    -- '2026-27'
CREATE TABLE budget_line (
  id           BIGSERIAL PRIMARY KEY,
  gov_id       TEXT REFERENCES government(id),
  institution_id TEXT REFERENCES institution(id),
  scheme_id    TEXT,
  head_code    TEXT,                               -- demand / major head
  label        TEXT NOT NULL,
  fy           TEXT REFERENCES fiscal_year(id),
  stage        TEXT NOT NULL CHECK (stage IN ('BE','RE','actual','provisional','audited','released','sanctioned','committed','spent')),
  amount_cr    NUMERIC,                            -- NULL when unavailable; never 0 for missing
  revenue_capital TEXT CHECK (revenue_capital IN ('revenue','capital')),
  missing_reason TEXT,
  verification TEXT NOT NULL, source_ids TEXT[] NOT NULL
);

CREATE TABLE fund_flow (                            -- one edge of follow-the-money; transfer_kind prevents double counting
  id BIGSERIAL PRIMARY KEY, fy TEXT, from_node TEXT NOT NULL, to_node TEXT NOT NULL,
  amount_cr NUMERIC, transfer_kind TEXT CHECK (transfer_kind IN ('devolution','grant','css_central_share','css_state_share','loan','own_spend','external_aid','csr')),
  traceable BOOLEAN DEFAULT TRUE, source_ids TEXT[]
);

CREATE TABLE scheme (id TEXT PRIMARY KEY, gov_id TEXT REFERENCES government(id), name TEXT NOT NULL, acronym TEXT, owner_institution TEXT REFERENCES institution(id),
  status TEXT CHECK (status IN ('proposed','announced','approved','notified','active','merged','renamed','discontinued')),
  replaced_by TEXT REFERENCES scheme(id), legal_basis TEXT, portal TEXT, source_ids TEXT[]);

CREATE TABLE policy_instrument (id TEXT PRIMARY KEY, gov_id TEXT REFERENCES government(id), kind TEXT, title TEXT NOT NULL,
  status TEXT CHECK (status IN ('proposed','approved','notified','commenced','implemented','struck_down')), number TEXT, dated DATE, effective_on DATE, source_ids TEXT[]);

CREATE TABLE project (id TEXT PRIMARY KEY, gov_id TEXT REFERENCES government(id), name TEXT NOT NULL, sector TEXT, geo_id TEXT REFERENCES geo_unit(id),
  implementing_agency TEXT REFERENCES institution(id), sanctioning_authority TEXT, stage TEXT, lat NUMERIC, lon NUMERIC, source_ids TEXT[]);
CREATE TABLE project_revision (project_id TEXT REFERENCES project(id), field TEXT, value TEXT, as_of DATE, source_ids TEXT[]);  -- cost and date revisions kept

CREATE TABLE tender (id TEXT PRIMARY KEY, portal TEXT, portal_ref TEXT, institution_id TEXT REFERENCES institution(id), title TEXT, value_cr NUMERIC,
  method TEXT, published_on DATE, prebid_on DATE, due_on DATE, status TEXT, doc_url TEXT, raw JSONB);
CREATE TABLE contract (id TEXT PRIMARY KEY, tender_id TEXT REFERENCES tender(id), vendor TEXT, value_cr NUMERIC, starts_on DATE, ends_on DATE, source_ids TEXT[]);

CREATE TABLE audit_finding (id TEXT PRIMARY KEY, report TEXT, page TEXT, institution_id TEXT REFERENCES institution(id), finding TEXT, response TEXT, remediation_status TEXT, source_ids TEXT[]);

CREATE TABLE opportunity (id TEXT PRIMARY KEY, title TEXT NOT NULL, unit TEXT, gov_id TEXT REFERENCES government(id), problem TEXT, route TEXT,
  scores INT[9], confidence TEXT, risk TEXT, evidence_ids TEXT[] NOT NULL, label TEXT DEFAULT 'proposal');

-- Private workspace: separate schema, separate permissions, excluded from public exports by default
CREATE SCHEMA private;
CREATE TABLE private.contact (id TEXT PRIMARY KEY, owner TEXT NOT NULL, person_id TEXT REFERENCES person(id), position_id TEXT REFERENCES position(id), name TEXT, role_at_contact TEXT, notes TEXT, follow_up DATE, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE private.watch (owner TEXT, entity_key TEXT, PRIMARY KEY (owner, entity_key));

CREATE TABLE change_log (id BIGSERIAL PRIMARY KEY, entity TEXT, entity_id TEXT, field TEXT, old_value TEXT, new_value TEXT, source_id TEXT REFERENCES source(id), changed_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE ingestion_run (id BIGSERIAL PRIMARY KEY, source_key TEXT, status TEXT CHECK (status IN ('unchanged','staged','merged','failed')), rows INT, problems INT, error TEXT, at TIMESTAMPTZ DEFAULT now());
