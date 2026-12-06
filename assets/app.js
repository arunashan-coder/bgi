/* Bharat Governance Intelligence - application logic (vanilla JS, no build step).
   All counts on screen are computed from window.BGI at runtime. Private workspace data lives in localStorage only. */
{
const B = window.BGI;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => n == null || isNaN(n) ? '–' : Number(n).toLocaleString('en-IN', {maximumFractionDigits: 2});
const lakh = n => n == null ? '–' : (n / 100000).toLocaleString('en-IN', {maximumFractionDigits: 2}) + ' lakh cr';
const SRC = Object.fromEntries(B.sources.map(s => [s.id, s]));
const STATE = Object.fromEntries(B.states.map(s => [s.id, s]));
const FIN = Object.fromEntries(B.state_finance.map(s => [s.id, s]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('bgi.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('bgi.' + k, JSON.stringify(v)); return true; } catch (e) { toast('Browser storage is not available here; changes will not persist.'); return false; } }
};

/* ---------- normalised entities ---------- */
const UNION = B.union.map((r, i) => ({id: 'UM' + String(i + 1).padStart(2, '0'), name: r[0], rank: r[1], port: r[2], st: r[3] || 'serving', left: r[4] || null, src: r[5] || ['S01'], note: r[6] || '', vs: r[3] ? 'X' : (r[6] ? 'X' : 'O')}));
const RANK = {C: 'Cabinet Minister', I: 'MoS (Independent Charge)', M: 'Minister of State'};
const govName = g => g === 'IN' ? 'Union' : (STATE[g]?.n || g);
const SCHEME = Object.fromEntries(B.schemes.map(s => [s.id, s]));
B.events.sort((a, b) => a[0].localeCompare(b[0]));
const UPCOMING = (B.upcoming || []).slice().sort((a, b) => a[0].localeCompare(b[0]));
const CSOF = Object.fromEntries(B.officials.filter(o => /^(Chief Secretary|Adviser to the Administrator)/.test(o.post)).map(o => [o.gov, o]));
/* state councils of ministers: Maharashtra from mh_cabinet, others from data/bgi-cabinets.js */
const RANKLBL = {CM: 'Chief Minister', DyCM: 'Deputy CM', Cabinet: 'Cabinet', Minister: 'Minister (rank not stated)', 'MoS(I/C)': 'MoS (independent charge)', MoS: 'Minister of State'};
const cabinetOf = id => id === 'MH' ? {m: B.mh_cabinet.map(m => [m[0], m[1], m[2] === 'MoS' ? 'MoS' : m[2], m[3]]), src: B.mh_cabinet_meta.src, vs: B.mh_cabinet_meta.vs, note: B.mh_cabinet_meta.note, asOf: ''} : (B.cabinets || {})[id];
const ministerCeiling = s => s.id === 'DL' ? 7 : s.id === 'PY' ? 6 : s.id === 'JK' ? 9 : Math.max(12, Math.round(s.seats * 0.15));
/* null-safe finance helpers: missing values show as 'n/a', never 0 */
const NA = 'n/a';
const pctv = v => v == null ? NA : v + '%';
const capShare = f => f.capOutlay == null || !f.netExp ? null : f.capOutlay / f.netExp * 100;
const expGsdp = f => f.gsdp ? f.netExp / f.gsdp * 100 : null;
const PRIORITY_DEFAULT = ['MH','GJ','TG','AP','TN','KA','KL','UP','HR','RJ','OD','WB'];

/* ---------- small renderers ---------- */
const vsTag = v => v ? `<span class="tag vs vs-${esc(v)}" title="Verification status">${esc(B.meta.vsLabels[v] || v)}</span>` : '';
const srcs = arr => (arr || []).map(id => SRC[id] ? `<a class="src" href="${esc(SRC[id].url)}" target="_blank" rel="noopener" title="${esc(SRC[id].pub + ': ' + SRC[id].t)}">${esc(id)}</a>` : '').join('');
const kpi = (v, l, d = '') => `<div class="card kpi"><div class="v">${v}</div><div class="l">${l}</div>${d ? `<div class="d">${d}</div>` : ''}</div>`;
const head = (crumb, title, sub = '', right = '') => `<div class="crumb">${crumb}</div><div class="head"><div style="flex:1"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>`;
const crumb = (...p) => ['<a href="#overview">India</a>', ...p].join(' / ');
const empty = (t, b) => `<div class="empty"><b>${t}</b><div>${b}</div></div>`;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); }
async function copy(text) { try { await navigator.clipboard.writeText(text); toast('Copied to clipboard'); } catch (e) { openDlg(`<h2>Copy manually</h2><p class="note">Clipboard access is blocked in this view. Select the text below.</p><textarea class="ctrl" rows="14">${esc(text)}</textarea><div class="row" style="margin-top:8px"><button class="btn" data-close>Close</button></div>`); } }
function download(name, text, type = 'application/json') {
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('Download started (if your viewer allows downloads; otherwise use Copy)'); } catch (e) { copy(text); }
}
function openDlg(html) { $('#dlgc').innerHTML = html; $('#dlg').classList.add('on'); }
function closeDlg() { $('#dlg').classList.remove('on'); }
const csv = rows => rows.map(r => r.map(c => { const s = String(c ?? ''); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',')).join('\n');

/* ---------- colours ---------- */
const PARTY = {BJP:'#e07b24',INC:'#2f74c8',TDP:'#c9a512',TVK:'#a8323b',AAP:'#1f9690',JMM:'#2b7a4b',JKNC:'#b0473c',NPP:'#6b4fb0',ZPM:'#5f7280',NPF:'#4e63d0',SKM:'#c2558f',AINRC:'#7d5f52'};
const ALLY = {NDA:'#e07b24',INDIA:'#2f74c8',UDF:'#2f74c8',Other:'#5f7280',None:'#8e9b95'};
function allyOf(s) { const a = s.alliance || ''; if (/NDA/.test(a)) return 'NDA'; if (/INDIA|UDF/.test(a)) return 'INDIA'; if (s.t === 'UN') return 'None'; return 'Other'; }

/* ---------- navigation ---------- */
const NAV = [
 ['Overview', [['overview','IO','India Overview'],['map','PM','Political Map'],['ask','AQ','Ask the data']]],
 ['Political', [['states','SE','State Explorer'],['union','UG','Union Government'],['parliament','PA','Parliament'],['ministers','SM','State Ministers'],['org','OC','Organisation Charts'],['mla','ML','MLAs and MLCs',1]]],
 ['Administrative', [['people','BU','Bureaucracy'],['districts','DC','District and Constituency',1]]],
 ['Financial', [['finance','BE','Budget Explorer'],['money','FM','Follow the Money'],['statefin','SF','State Finances'],['lines','SL','Scheme Budget Lines']]],
 ['Development', [['schemes','SP','Schemes and Policies'],['gatishakti','GS','Gati Shakti and Portals'],['projects','PJ','Project Intelligence',1],['tenders','TI','Tenders',1],['vendors','CV','Contracts and Vendors',1],['psu','PS','PSUs and Authorities',1],['audit','AG','Audit and Gaps',1]]],
 ['Opportunity', [['opps','OR','Opportunity Radar'],['crm','CR','My Government CRM'],['watch','WA','Watchlist and Alerts']]],
 ['Data', [['sources','SR','Source Registry'],['quality','DQ','Data Quality Centre'],['roadmap','RM','Build Status'],['settings','ST','Settings and Export']]]
];
const NOTBUILT = {
 mla: ['MLA and MLC directory', 'No member records are loaded. The directory needs around 4,100 MLA records plus MLCs, each reconciled against house strength. Use scripts/ingest_members.py with the official assembly member lists, then rebuild data.'],
 districts: ['District and constituency explorer', 'Needs the official district list, parliamentary and assembly constituency mapping (ECI delimitation order 2008) and district officials. Not collected in Phase 1.'],
 projects: ['Project intelligence', 'Project-level records are not collected; no placeholder projects are shown. Aggregate PM GatiShakti figures and state single-window portals are on the Gati Shakti and Portals page. Project records need PM GatiShakti public data, state project dashboards and PRAGATI disclosures.'],
 tenders: ['Tender intelligence', 'Needs GeM, CPPP and state e-procurement feeds. A reusable ingestion design is in docs/ARCHITECTURE.md; no tenders were collected, so none are shown.'],
 vendors: ['Contract and vendor intelligence', 'Needs awarded-contract disclosures (CPPP award of contract, GeM orders). Not collected.'],
 psu: ['PSUs and authorities', 'Needs the Department of Public Enterprises survey and state PSU lists. Not collected.'],
 audit: ['Audit and implementation gaps', 'Needs CAG and committee report extraction with page citations. Not collected.']
};
function renderNav(active) {
  $('#rail').innerHTML = NAV.map(([g, items]) => `<div class="grp">${g}</div>` + items.map(([id, ic, lbl, off]) => `<a href="#${id}" class="${active === id ? 'on' : ''} ${off ? 'off' : ''}" title="${esc(lbl)}${off ? ' (not built yet)' : ''}"><span class="ic">${ic}</span><span class="lbl">${esc(lbl)}${off ? ' ·' : ''}</span></a>`).join('')).join('');
}

/* ---------- derived numbers ---------- */
const serving = UNION.filter(m => m.st === 'serving');
const legislatures = B.states.filter(s => s.seats);
const totalSeats = legislatures.reduce((a, s) => a + s.seats, 0);
const byType = t => B.states.filter(s => s.t === t).length;
function allRecords() {
  return [
    ...B.national.map(r => ({cat: 'National', vs: r.vs})), ...UNION.map(r => ({cat: 'Union ministers', vs: r.vs})),
    ...B.states.map(r => ({cat: 'States and UTs', vs: r.vs})), ...B.officials.map(r => ({cat: 'Officials', vs: r.vs})),
    ...B.schemes.map(r => ({cat: 'Schemes and laws', vs: r.vs})), ...B.state_finance.map(r => ({cat: 'State finance', vs: r.vs})),
    {cat: 'Union budget', vs: B.union_budget.vs}, ...(B.scheme_lines?.demands || []).map(d => ({cat: 'Scheme budget lines', vs: d.vs})), ...(B.gatishakti || []).map(g => ({cat: 'Gati Shakti', vs: g.vs})), ...(B.portals || []).map(p => ({cat: 'Portals', vs: p.vs})), ...B.parliament.blocs.map(r => ({cat: 'Parliament', vs: r.vs}))
  ];
}

/* ---------- views ---------- */
const V = {};

V.overview = () => {
  const ub = B.union_budget, g = Object.fromEntries(ub.glance.map(r => [r[0], r]));
  const parties = {}; legislatures.forEach(s => { parties[s.party] = (parties[s.party] || 0) + 1; });
  const pl = Object.entries(parties).sort((a, b) => b[1] - a[1]);
  const upcoming = B.states.filter(s => s.next && /2027/.test(s.next)).map(s => `${esc(s.n)} <span class="note">${esc(s.next)}</span>`);
  const watched = store.get('watch', []);
  return `<div class="crumb">India</div>
  <section class="band">
    <div>
      <h1>${pl[0][0]} heads ${pl[0][1]} of ${legislatures.length} elected governments; ${legislatures.filter(s => (s.cmSince || '').startsWith('2026')).length} of them chose a new chief minister in 2026</h1>
      <p>Phase 1 foundation: national leadership, all ${B.states.length} States and UTs, the Union Budget 2026-27 and a Maharashtra deep dive. Every figure links to its source. Gaps are shown, never filled.</p>
      <div class="grid g4" style="margin-top:14px">
        ${kpi(byType('S'), 'States')}${kpi(byType('UL') + byType('UN'), 'Union Territories', `${byType('UL')} with legislature`)}
        ${kpi(B.parliament.ls.sanctioned, 'Lok Sabha seats', `effective ${B.parliament.ls.effective} ${srcs(B.parliament.ls.src)}`)}
        ${kpi(serving.length, 'Union ministers serving', `${UNION.length - serving.length} resigned in 2026`)}
      </div>
    </div>
    <div><div class="map" id="ovmap" aria-label="Tile map of States and UTs by governing party"></div>
      <div class="legend" style="color:#d9ece6">${pl.slice(0, 7).map(([p, n]) => `<span><i style="background:${PARTY[p] || '#8e9b95'}"></i>${esc(p)} ${n}</span>`).join('')}<span><i style="background:#8e9b95;border-radius:50%"></i>No legislature</span></div>
      <p class="note" style="color:#bfe0d6">Tile map: equal-sized tiles, not boundaries. Select a tile to open the state.</p></div>
  </section>
  <div class="grid g4">
    ${kpi('Rs ' + lakh(g['Total expenditure'][4]), 'Union expenditure BE 2026-27', `+${((g['Total expenditure'][4] / g['Total expenditure'][3] - 1) * 100).toFixed(1)}% over RE 2025-26 ${srcs(ub.src)}`)}
    ${kpi('4.3%', 'Fiscal deficit target, % GDP', `from 4.36% in 2025-26 RE ${srcs(['S18'])}`)}
    ${kpi('Rs ' + lakh(g['Capital expenditure'][4]), 'Union capital expenditure', `+11.5% ${srcs(['S15'])}`)}
    ${kpi(B.opportunities.length, 'Evidence-linked proposals', `<a href="#opps">${scored().filter(o => o.score >= 70).length} score 70 or above</a>`)}
  </div>
  <div class="grid g2" style="margin-top:12px">
    <div class="card"><h3>What changed in 2026</h3><ul class="timeline">${[...B.events].reverse().slice(0, 9).map(e => `<li><time>${esc(e[0])}</time><span>${esc(e[2])} ${srcs([e[3]])} ${e[1] !== 'IN' ? `<a class="tag" href="#state-${e[1]}">${esc(govName(e[1]))}</a>` : ''}</span></li>`).join('')}</ul></div>
    <div class="grid" style="align-content:start">
      <div class="card"><h3>Assembly elections due in 2027 (term-based, not yet notified)</h3><div>${upcoming.join(' · ')}</div><p class="note">Dates derived from five-year terms. Only ECI notifications are dates of record. ${srcs(['S51'])}</p></div>
      <div class="card"><h3>Data completeness</h3>${coverageRows().slice(0, 6).map(c => `<div class="bar"><span class="nm">${esc(c.k)}</span><span class="t"><i style="width:${c.pct}%" class="${c.pct < 50 ? 'hl' : ''}"></i></span><span class="val">${c.label}</span></div>`).join('')}<p class="note"><a href="#quality">Open the Data Quality Centre</a></p></div>
      <div class="card"><h3>Coming up</h3><ul class="timeline">${UPCOMING.slice(0, 5).map(e => `<li><time>${esc(e[0])}</time><span>${esc(e[2])} ${srcs([e[3]])}</span></li>`).join('')}</ul></div>
      <div class="card"><h3>Your watchlist</h3>${watched.length ? watched.map(w => `<a class="tag" href="#watch">${esc(watchName(w))}</a>`).join(' ') + ' <a class="note" href="#watch">Open watchlist</a>' : '<span class="note">Nothing followed yet. Use Follow on a state, official, scheme or proposal.</span>'}</div>
    </div>
  </div>`;
};
function drawMap(el, mode = 'party') {
  if (!el) return;
  const cells = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 11; c++) {
    const id = Object.keys(B.grid).find(k => B.grid[k][0] === c && B.grid[k][1] === r);
    if (!id) { cells.push('<span></span>'); continue; }
    const s = STATE[id];
    let col = '#8e9b95';
    if (s.t !== 'UN') col = mode === 'party' ? (PARTY[s.party] || '#5f7280') : mode === 'alliance' ? ALLY[allyOf(s)] : mode === 'depth' ? ({deep: '#0a6b5b', finance: '#62a88f', foundation: '#b7c9c1'})[s.depth] : (/2027/.test(s.next) ? '#ff6f59' : /2028/.test(s.next) ? '#d9a441' : '#7fa79a');
    if (mode === 'depth' && s.t === 'UN') col = '#b7c9c1';
    cells.push(`<button class="tile ${s.t !== 'S' ? 'ut' : ''}" style="background:${col}" data-go="state-${id}" title="${esc(s.n)}${s.cm ? ': ' + esc(s.cm) + ' (' + esc(s.party) + ')' : ''}">${id}</button>`);
  }
  el.innerHTML = cells.join('');
}

V.map = () => {
  const mode = store.get('mapmode', 'party');
  const modes = [['party', 'Governing party'], ['alliance', 'Alliance'], ['election', 'Next election'], ['depth', 'Research depth']];
  const legend = mode === 'party' ? Object.entries(PARTY).filter(([p]) => legislatures.some(s => s.party === p)).map(([p, c]) => `<span><i style="background:${c}"></i>${p} (${legislatures.filter(s => s.party === p).length})</span>`).join('')
    : mode === 'alliance' ? ['NDA', 'INDIA', 'Other'].map(a => `<span><i style="background:${ALLY[a]}"></i>${a} (${legislatures.filter(s => allyOf(s) === a).length})</span>`).join('')
    : mode === 'depth' ? `<span><i style="background:#0a6b5b"></i>Deep dive</span><span><i style="background:#62a88f"></i>Finance profile</span><span><i style="background:#b7c9c1"></i>Foundation only</span>`
    : `<span><i style="background:#ff6f59"></i>Due 2027</span><span><i style="background:#d9a441"></i>Due 2028</span><span><i style="background:#7fa79a"></i>2029 or later</span>`;
  return head(crumb('Political Map'), 'Political map of India', 'Equal-area tile map. Circles are Union Territories. Historical election-year layers are not yet collected.') +
  `<div class="row" role="tablist">${modes.map(([k, l]) => `<button class="btn sm ${mode === k ? 'on' : ''}" data-mapmode="${k}">${l}</button>`).join('')}</div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><div class="map" id="bigmap"></div><div class="legend">${legend}<span><i style="background:#8e9b95;border-radius:50%"></i>No legislature</span></div></div>
  <div class="card"><h3>Seats held by governing alliance (elected legislatures only)</h3>${['NDA', 'INDIA', 'Other'].map(a => { const ss = legislatures.filter(s => allyOf(s) === a); const seats = ss.reduce((x, s) => x + s.seats, 0); return `<div class="bar"><span class="nm">${a}: ${ss.length} governments</span><span class="t"><i style="width:${seats / totalSeats * 100}%;background:${ALLY[a]}"></i></span><span class="val">${fmt(seats)} seats</span></div>`; }).join('')}
  <p class="note">"Seats" here is the total house strength of legislatures each alliance governs (${fmt(totalSeats)} in all), not seats won by the alliance.</p>
  <h3 style="margin-top:14px">Governments formed in 2026</h3><ul class="timeline">${legislatures.filter(s => (s.cmSince || '').startsWith('2026')).sort((a, b) => a.cmSince.localeCompare(b.cmSince)).map(s => `<li><time>${s.cmSince}</time><span><a href="#state-${s.id}">${esc(s.n)}</a>: ${esc(s.cm)} (${esc(s.party)}) ${srcs(s.src)}</span></li>`).join('')}</ul></div></div>`;
};

V.states = () => {
  const pr = store.get('priority', PRIORITY_DEFAULT);
  const sortKey = store.get('stsort', 'priority');
  let rows = [...B.states];
  if (sortKey === 'priority') rows.sort((a, b) => ((pr.indexOf(a.id) + 1) || 99) - ((pr.indexOf(b.id) + 1) || 99) || a.n.localeCompare(b.n));
  else if (sortKey === 'name') rows.sort((a, b) => a.n.localeCompare(b.n));
  else if (sortKey === 'seats') rows.sort((a, b) => (b.seats || 0) - (a.seats || 0));
  return head(crumb('State Explorer'), `${B.states.length} States and Union Territories`, `${byType('S')} states, ${byType('UL')} UTs with legislatures, ${byType('UN')} UTs without. Sorted by your priority order (change it in Settings).`,
   `<select class="ctrl" id="stsort" aria-label="Sort"><option value="priority">Priority order</option><option value="name">Name</option><option value="seats">Assembly size</option></select><input class="ctrl" id="stfilter" placeholder="Filter" aria-label="Filter states">`) +
  `<div class="tw"><table class="stack" id="sttable"><thead><tr><th>State / UT</th><th>Type</th><th>Head of State/UT</th><th>Chief Minister</th><th>Party</th><th class="n">Seats</th><th>Last election</th><th>Next due</th><th>Depth</th><th>Status</th></tr></thead><tbody>${rows.map(s => `<tr data-f="${esc((s.n + ' ' + (s.cm || '') + ' ' + (s.party || '') + ' ' + (s.head || '')).toLowerCase())}"><td><a href="#state-${s.id}">${esc(s.n)}</a></td><td>${({S: 'State', UL: 'UT with legislature', UN: 'UT without legislature'})[s.t]}</td><td>${esc(s.head)}</td><td>${esc(s.cm || '–')}</td><td>${esc(s.party || '–')}</td><td class="n">${s.seats || '–'}</td><td>${esc(s.last || '–')}</td><td>${esc(s.next || '–')}</td><td>${esc(s.depth)}</td><td>${vsTag(s.vs)} ${srcs(s.src)}</td></tr>`).join('')}</tbody></table></div>
  <p class="note">"Next due" is derived from the five-year term and is not an ECI date. Election months and house strengths are reference values pending primary re-check ${srcs(['S51'])}.</p>`;
};

function watchBtn(key) { const w = store.get('watch', []); return `<button class="btn sm ${w.includes(key) ? 'on' : ''}" data-watch="${esc(key)}">${w.includes(key) ? 'Following' : 'Follow'}</button>`; }

V.state = (id, tab) => {
  const s = STATE[id]; if (!s) return empty('Unknown state', 'No record with that identifier.');
  tab = tab || store.get('sttab', 'overview');
  const f = FIN[id];
  const tabs = [['overview', 'Political overview'], ['finance', 'State finances'], ['cabinet', 'Cabinet'], ['officials', 'Bureaucracy'], ['schemes', 'Policies and schemes'], ['opps', 'Ideas and opportunities'], ['updates', 'Latest updates'], ['gaps', 'Not yet collected']];
  const off = B.officials.filter(o => o.gov === id), sch = B.schemes.filter(x => x.gov === id), op = scored().filter(o => o.gov === id), ev = B.events.filter(e => e[1] === id), up = UPCOMING.filter(e => e[1] === id);
  let body = '';
  if (tab === 'overview') {
    const tally = s.tally ? s.tally.map(([p, n]) => `<div class="bar"><span class="nm">${esc(p)}</span><span class="t"><i style="width:${n / s.seats * 100}%;background:${PARTY[p] || ALLY[p] || '#5f7280'}"></i></span><span class="val">${n} of ${s.seats}</span></div>`).join('') + `<p class="note">${esc(s.tallyNote || '')}${s.tallyVs ? ' ' + vsTag(s.tallyVs) : ''}</p>` : empty('Party-wise seat distribution not collected', 'Election-time and current seat tallies need ECI results plus subsequent by-elections and resignations. Not yet ingested for this legislature.');
    body = `<div class="grid g2"><div class="card"><h3>Leadership</h3><dl class="kv">
      <dt>${s.t === 'S' ? 'Governor' : s.t === 'UL' ? 'Lieutenant Governor' : 'Administrator / LG'}</dt><dd>${esc(s.head)}${s.headSince ? ` <span class="note">(${esc(s.headSince)})</span>` : ''}</dd>
      ${s.cm ? `<dt>Chief Minister</dt><dd>${esc(s.cm)} <span class="note">since ${esc(s.cmSince)}</span></dd><dt>Party / alliance</dt><dd>${esc(s.party)} · ${esc(s.alliance)}</dd>` : '<dt>Legislature</dt><dd>None: administered directly by the Union through the Administrator</dd>'}
      ${s.dcm ? `<dt>Deputy CM(s)</dt><dd>${s.dcm.map(esc).join('<br>')}</dd>` : ''}
      ${s.seats ? `<dt>Assembly strength</dt><dd>${s.seats} · majority ${Math.floor(s.seats / 2) + 1}</dd><dt>Last election</dt><dd>${esc(s.last)}</dd><dt>Next due</dt><dd>${esc(s.next)}</dd>` : ''}
      ${CSOF[id] ? `<dt>Chief Secretary</dt><dd>${esc(CSOF[id].name)} <span class="note">${esc(/^Adviser/.test(CSOF[id].post) ? 'Adviser to the Administrator, ' : '')}IAS ${CSOF[id].batch || 'batch n/a'}, since ${esc(CSOF[id].since || 'date n/a')}${CSOF[id].retire ? '; ' + esc(CSOF[id].retire) : ''}</span> ${srcs(CSOF[id].src)}</dd>` : ''}
      ${s.aka ? `<dt>Also known as</dt><dd>${esc(s.aka)}</dd>` : ''}
      ${(B.portals || []).filter(p => p.gov === id).map(p => `<dt>Investment single window</dt><dd><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.n)}</a> <span class="note">${esc(p.owner)}</span></dd>`).join('')}
      </dl>${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}<p>${vsTag(s.vs)} ${srcs(s.src)}</p></div>
      <div class="card"><h3>Seat distribution at last election</h3>${tally}</div></div>`;
  } else if (tab === 'finance') {
    body = f ? finCard(f) : empty('No state budget profile collected yet', `PRS publishes state budget analyses; add this state with scripts/ingest_state_budget.py. Aggregate for all states 2026-27 BE: total expenditure Rs ${lakh(B.allStates.totalExp)}, fiscal deficit ${B.allStates.fdPctGDP}% of GDP ${srcs(B.allStates.src)}.`);
  } else if (tab === 'cabinet') {
    const c = cabinetOf(id);
    body = c ? `<div class="warn">${c.asOf ? 'List as of ' + esc(c.asOf) + '. ' : ''}${esc(c.note || '')} Portfolios change often; confirm against the state's latest allocation notification before external use. ${vsTag(c.vs)} ${srcs(c.src)}</div><div class="tw" style="margin-top:10px"><table class="stack"><thead><tr><th>Minister</th><th>Party</th><th>Rank</th><th>Portfolios</th></tr></thead><tbody>${c.m.map(m => `<tr><td>${esc(m[0])}</td><td>${esc(m[1] || 'not stated')}</td><td>${esc(RANKLBL[m[2]] || m[2])}</td><td>${esc(m[3])}</td></tr>`).join('')}</tbody></table></div><p class="note">${c.m.length} members listed${s.seats ? `; the ceiling for this legislature is ${ministerCeiling(s)}` : ''}. Minister-level detail only; no private contact data.</p>`
      : empty('Council of Ministers not collected', s.t === 'UN' ? 'This Union Territory has no legislature or council of ministers; it is run by the Administrator and an Adviser or Chief Secretary.' : 'Not yet collected for this legislature.');
  } else if (tab === 'officials') {
    const pend = (B.officials_pending || {})[id];
    body = (pend ? `<div class="warn">Reported, not confirmed: ${esc(pend)}</div>` : '') + (off.length ? officialsTable(off) + `<p class="note">${off.length} officials listed. Postings change often; each row carries its own date and source. Only officially published professional details are stored.</p>` : empty('No officials collected', 'Not yet collected for this State/UT beyond what the overview shows.'));
  } else if (tab === 'schemes') {
    body = sch.length ? schemeCards(sch) : empty('No state policies collected', 'Union schemes that apply nationally are listed under Schemes and Policies.');
  } else if (tab === 'opps') {
    body = op.length ? oppTable(op) : empty('No proposals for this state yet', 'Proposals are created only where a policy, budget line or documented need has been verified.');
  } else if (tab === 'updates') {
    body = (up.length ? `<div class="warn" style="margin-bottom:10px"><b>Coming up:</b> ${up.map(e => esc(e[0]) + ': ' + esc(e[2])).join('; ')}</div>` : '') + (ev.length ? `<ul class="timeline">${[...ev].reverse().map(e => `<li><time>${esc(e[0])}</time><span>${esc(e[2])} ${srcs([e[3]])}</span></li>`).join('')}</ul>` : empty('No tracked events', 'No 2026 events recorded for this state yet.'));
  } else {
    body = `<div class="grid g3">${[['MLAs', s.seats ? `${s.seats} members: 0 collected` : 'No legislature'], ['Districts and constituencies', 'Not collected'], ['Departments and secretaries', off.length ? `${off.length} official(s) collected` + (id === 'MH' ? '' : '; Chief Secretary only') : 'Not collected'], ['Infrastructure projects', 'Not collected'], ['Tenders and vendors', 'Not collected'], ['Audit findings', 'Not collected']].map(([a, b]) => `<div class="empty"><b>${a}</b><div>${b}</div></div>`).join('')}</div>`;
  }
  return head(crumb('<a href="#states">States</a>', esc(s.n)), esc(s.n), `${({S: 'State', UL: 'Union Territory with legislature', UN: 'Union Territory without legislature'})[s.t]} · research depth: ${esc(s.depth)}`, watchBtn('state:' + id) + ` <button class="btn sm" data-brief="state:${id}">State brief</button>`) +
    `<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-sttab="${k}" data-st="${id}">${l}</button>`).join('')}</div>` + body;
};
function finCard(f) {
  const s = STATE[f.id];
  return `<div class="grid g4">${kpi('Rs ' + lakh(f.netExp), 'Net expenditure ' + f.fy)}${kpi(pctv(f.fdPct), 'Fiscal deficit, % GSDP', 'Rs ' + fmt(f.fd) + ' cr')}${kpi(pctv(f.debtPct), 'Outstanding liabilities, % GSDP')}${kpi(f.capOutlay == null ? NA : 'Rs ' + lakh(f.capOutlay), 'Capital outlay', capShare(f) == null ? 'Not stated in source' : capShare(f).toFixed(1) + '% of net expenditure')}</div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Largest allocations (Rs crore)</h3><div class="bars">${!(f.top || []).length ? '<p class="note">No sector-wise ranking published in the source.</p>' : ''}${(f.top || []).map(([k, v]) => `<div class="bar"><span class="nm" title="${esc(k)}">${esc(k)}</span><span class="t"><i style="width:${v / f.top[0][1] * 100}%"></i></span><span class="val">${fmt(v)}</span></div>`).join('')}</div></div>
  <div class="card"><h3>Notes</h3><dl class="kv"><dt>GSDP</dt><dd>${f.gsdp ? 'Rs ' + lakh(f.gsdp) : NA}</dd><dt>Revenue balance</dt><dd>${f.rd >= 0 ? 'Surplus' : 'Deficit'} Rs ${fmt(Math.abs(f.rd))} cr</dd><dt>Expenditure per GSDP</dt><dd>${expGsdp(f) == null ? NA : expGsdp(f).toFixed(1) + '%'}</dd>${f.committedPctRR ? `<dt>Committed spending</dt><dd>${f.committedPctRR}% of revenue receipts</dd>` : ''}</dl><ul>${f.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul><p>${vsTag(f.vs)} ${srcs(f.src)}</p></div></div>`;
}
function officialsTable(list) {
  return `<div class="tw"><table class="stack"><thead><tr><th>Name</th><th>Service, batch</th><th>Current post</th><th>Since / as of</th><th>Previous</th><th>Status</th><th></th></tr></thead><tbody>${list.map(o => `<tr><td>${esc(o.name)}</td><td>${esc(o.svc)} ${o.batch || ''} ${esc(o.cadre || '')}</td><td>${esc(o.post)}${o.retire ? `<div class="note">Tenure: ${esc(o.retire)}</div>` : ''}${o.note ? `<div class="note">${esc(o.note)}</div>` : ''}</td><td>${esc(o.since || (o.asOf ? 'as of ' + o.asOf : 'n/a'))}</td><td>${(o.prev || []).map(p => `${esc(p[0])} <span class="note">${esc(p[1] || '?')} to ${esc(p[2])}</span>`).join('<br>')}</td><td>${vsTag(o.vs)} ${srcs(o.src)}</td><td>${watchBtn('official:' + o.id)}</td></tr>`).join('')}</tbody></table></div>`;
}
function schemeCards(list) {
  return `<div class="grid g3">${list.map(x => `<div class="card"><div class="row" style="justify-content:space-between"><span class="tag">${esc(x.kind)}</span><span class="tag">${esc(govName(x.gov))}</span></div><h3 style="margin-top:8px">${esc(x.n)}</h3><dl class="kv"><dt>Owner</dt><dd>${esc(x.owner)}</dd><dt>Status</dt><dd>${esc(x.status)}</dd><dt>Sector</dt><dd>${esc(x.sector)}</dd></dl><p>${esc(x.fact)}</p><div class="row">${vsTag(x.vs)} ${srcs(x.src)} ${watchBtn('scheme:' + x.id)}</div></div>`).join('')}</div>`;
}

V.union = () => {
  const f = store.get('unfilter', 'serving');
  const list = UNION.filter(m => f === 'all' || (f === 'serving' ? m.st === 'serving' : m.st !== 'serving'));
  const c = r => serving.filter(m => m.rank === r).length;
  return head(crumb('Union Government'), 'Union Council of Ministers', esc(B.unionNote)) +
  `<div class="grid g4">${kpi(serving.length + 1, 'Council incl. Prime Minister')}${kpi(c('C'), 'Cabinet Ministers')}${kpi(c('I'), 'MoS (Independent Charge)')}${kpi(c('M'), 'Ministers of State')}</div>
  <div class="card flat" style="margin:12px 0"><dl class="kv">${B.national.map(n => `<dt>${esc(n.role)}</dt><dd>${esc(n.name)} ${vsTag(n.vs)} ${srcs(n.src)}</dd>`).join('')}<dt>Prime Minister also holds</dt><dd>Personnel, Public Grievances and Pensions; Atomic Energy; Space; all portfolios not allocated ${srcs(['S01'])}</dd></dl></div>
  <div class="row" style="margin-bottom:8px">${[['serving', 'Serving'], ['left', 'Left in 2026'], ['all', 'All']].map(([k, l]) => `<button class="btn sm ${f === k ? 'on' : ''}" data-unf="${k}">${l}</button>`).join('')}<input class="ctrl" id="unq" placeholder="Filter by name or ministry" style="flex:1;max-width:340px"></div>
  <div class="tw"><table class="stack" id="untable"><thead><tr><th>Minister</th><th>Rank</th><th>Portfolios</th><th>Status</th><th>Sources</th></tr></thead><tbody>${list.map(m => `<tr class="${m.st !== 'serving' ? 'dim' : ''}" data-f="${esc((m.name + ' ' + m.port).toLowerCase())}"><td>${esc(m.name)}</td><td>${RANK[m.rank]}</td><td>${esc(m.port)}${m.note ? `<div class="note">${esc(m.note)}</div>` : ''}</td><td>${m.st === 'serving' ? 'Serving' : 'Resigned ' + esc(m.left)}</td><td>${vsTag(m.vs)} ${srcs(m.src)}</td></tr>`).join('')}</tbody></table></div>
  <p class="note">"Official, possibly outdated" means the PMO page still lists the minister but no later confirmation was found. Political responsibility sits with ministers; statutory, financial and administrative authority is exercised by departmental officials under delegated financial powers.</p>`;
};

V.parliament = () => {
  const P = B.parliament;
  return head(crumb('Parliament'), 'Parliament: strength and pending constitutional business', 'Member-level databases (MP profiles, attendance, questions, MPLADS) are not yet collected. Strength figures are reconciled below.') +
  `<div class="grid g4">${kpi(P.ls.sanctioned, 'Lok Sabha sanctioned')}${kpi(P.ls.effective, 'Lok Sabha effective', `${P.ls.sanctioned - P.ls.effective} vacancies, as of ${P.ls.asOf}`)}${kpi(P.rs.sanctioned, 'Rajya Sabha sanctioned')}${kpi(P.rs.effective, 'Rajya Sabha effective', `${P.rs.sanctioned - P.rs.effective} vacancy`)}</div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Bloc strength</h3>${P.blocs.map(b => `<div class="bar"><span class="nm">${esc(b.house)}: ${esc(b.bloc)}</span><span class="t"><i class="${b.vs === 'C' ? 'hl' : ''}" style="width:${b.seats / (b.house === 'Lok Sabha' ? P.ls.effective : P.rs.effective) * 100}%"></i></span><span class="val">${b.seats}</span></div><p class="note">${esc(b.note)} ${vsTag(b.vs)} ${srcs(b.src)}</p>`).join('')}
  <p class="note">Two-thirds of effective strength: Lok Sabha ${Math.ceil(P.ls.effective * 2 / 3)}, Rajya Sabha ${Math.ceil(P.rs.effective * 2 / 3)} (if all members vote).</p></div>
  <div class="card"><h3>Pending</h3>${P.pending.map(p => `<p><b>${esc(p.t)}</b><br>${esc(p.status)} as of ${esc(p.asOf)} ${srcs(p.src)}</p>`).join('')}${empty('Member directory not built', `0 of ${P.ls.sanctioned + P.rs.sanctioned} MPs collected. Use scripts/ingest_members.py with the Lok Sabha and Rajya Sabha member lists.`)}</div></div>`;
};

V.org = () => {
  const node = (t, s = '', cls = '') => `<div class="card ${cls}" style="padding:8px 10px"><b>${t}</b>${s ? `<div class="note">${s}</div>` : ''}</div>`;
  const nat = Object.fromEntries(B.national.map(n => [n.id, n]));
  return head(crumb('Organisation Charts'), 'Organisation charts', 'Structural charts built from loaded records. Departments, attached offices and PSUs below ministry level are not yet collected.') +
  `<div class="grid g2"><div class="card"><h3>Union Executive</h3><div class="grid" style="gap:6px">${node('President of India', nat.N1.name)}<div style="padding-left:18px;border-left:2px solid var(--line)" class="grid">${node('Prime Minister', nat.N3.name + ' · also Personnel, Atomic Energy, Space')}<div style="padding-left:18px;border-left:2px solid var(--line)" class="grid">${node('Cabinet Ministers', serving.filter(m => m.rank === 'C').length + ' ministers')}${node('Ministers of State (Independent Charge)', serving.filter(m => m.rank === 'I').length)}${node('Ministers of State', serving.filter(m => m.rank === 'M').length)}${node('Cabinet Secretariat, PMO, NITI Aayog', 'Officials not yet collected', 'flat')}</div></div>${node('Vice President', nat.N2.name + ' · Chairman, Rajya Sabha')}</div></div>
  <div class="card"><h3>Maharashtra: ports and industry chain</h3><div class="grid" style="gap:6px">${node('Governor', STATE.MH.head)}${node('Chief Minister', 'Devendra Fadnavis · Home, Finance, Planning, GAD')}<div style="padding-left:18px;border-left:2px solid var(--line)" class="grid">${node('Minister, Industries', 'Uday Samant')}<div style="padding-left:18px;border-left:2px solid var(--line)">${node('CEO, MIDC', 'Deependra Singh Kushwah (IAS 2006)')}</div>${node('Minister, Ports Development', 'Nitesh Rane · Chairman, MMB')}<div style="padding-left:18px;border-left:2px solid var(--line)" class="grid">${node('ACS, Transport and Ports', 'Sanjay Sethi')}${node('CEO, Maharashtra Maritime Board', 'Pradeep P.')}</div>${node('Minister, Skill Development', 'Mangal Prabhat Lodha')}</div>${node('Chief Secretary', 'Manisha Patankar-Mhaiskar (IAS 1992), from 30 Nov 2026', 'flat')}</div><p class="note">${srcs(['S26', 'S27', 'S28', 'S31'])} Portfolio lines from a secondary source, see Cabinet tab caveat.</p></div></div>`;
};

V.ministers = () => {
  const rows = []; B.states.forEach(st => { const c = cabinetOf(st.id); if (c) c.m.forEach(m => rows.push({st, m, c})); });
  const q = store.get('smq', '');
  const covered = B.states.filter(st => cabinetOf(st.id)).length;
  return head(crumb('State Ministers'), `${rows.length} ministers across ${covered} state and UT governments`, 'Search by portfolio to see who holds the same subject in every state, for example "industries", "skill", "ports" or "transport". Each list carries its own date and source; aggregator lists are marked as such.') +
  `<div class="row" style="margin-bottom:10px"><input class="ctrl" id="smq" style="flex:1" placeholder="Filter by portfolio, name, party or state" value="${esc(q)}"></div>
  <div class="tw"><table class="stack" id="mintable"><thead><tr><th>State / UT</th><th>Minister</th><th>Party</th><th>Rank</th><th>Portfolios</th><th>Source</th></tr></thead><tbody>${rows.map(({st, m, c}) => `<tr data-f="${esc((st.n + ' ' + m.join(' ')).toLowerCase())}"><td><a href="#state-${st.id}">${esc(st.n)}</a></td><td>${esc(m[0])}</td><td>${esc(m[1] || 'not stated')}</td><td>${esc(RANKLBL[m[2]] || m[2])}</td><td>${esc(m[3])}</td><td>${vsTag(c.vs)} ${srcs(c.src)}<div class="note">${esc(c.asOf || '')}</div></td></tr>`).join('')}</tbody></table></div>`;
};
V.people = () => head(crumb('Bureaucracy'), `${B.officials.length} senior officials, including ${Object.keys(CSOF).length} Chief Secretaries and Advisers`, 'Only officially published professional details are stored; no private contact data. Extensions and retirements are shown only where a source reports them.') +
  `<h2 style="margin:4px 0 8px">Chief Secretaries: tenure watch</h2><div class="tw"><table class="stack"><thead><tr><th>State</th><th>Chief Secretary</th><th>Batch</th><th>Since</th><th>Tenure note</th><th>Status</th></tr></thead><tbody>${Object.values(CSOF).sort((a, b) => STATE[a.gov].n.localeCompare(STATE[b.gov].n)).map(o => `<tr><td><a href="#state-${o.gov}">${esc(STATE[o.gov].n)}</a></td><td>${esc(o.name)}</td><td>${o.batch || '–'}</td><td>${esc(o.since || 'n/a')}</td><td>${esc([o.retire, o.note].filter(Boolean).join(' ') || '–')}</td><td>${vsTag(o.vs)} ${srcs(o.src)}</td></tr>`).join('')}</tbody></table></div>` +
  `<h2 style="margin:16px 0 8px">All officials</h2>` + officialsTable(B.officials) + `<h2 style="margin:16px 0 8px">Movement tracker</h2><ul class="timeline">${B.officials.flatMap(o => (o.prev || []).map(p => [p[2], `${o.name}: ${p[0]} → ${o.post}`, o.src])).sort((a, b) => String(b[0]).localeCompare(a[0])).map(r => `<li><time>${esc(r[0])}</time><span>${esc(r[1])} ${srcs(r[2])}</span></li>`).join('')}</ul>
  <p class="note">Retirement dates are shown only where a source reports them. Union secretaries are not yet collected.</p>`;

V.finance = () => {
  const ub = B.union_budget, maxM = ub.ministries[1][1];
  const show = store.get('minshow', 20), q = store.get('minq', '');
  const mins = ub.ministries.filter(m => m[1] && m[0].toLowerCase().includes(q.toLowerCase()));
  const sumM = ub.ministries.reduce((a, m) => a + m[1], 0);
  return head(crumb('Budget Explorer'), 'Union Budget 2026-27: spending grows 7.7% as capex rises 11.5% and the deficit target eases to 4.3% of GDP', `All figures Rs crore unless stated. ${srcs(ub.src)}`) +
  `<div class="grid g4">${ub.ratios.map(r => kpi(esc(r.v), esc(r.k), vsTag(r.vs) + ' ' + srcs(r.src))).join('')}</div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Budget at a glance</h3><div class="tw" style="max-height:none"><table><thead><tr><th>Item</th>${ub.glanceCols.map(c => `<th class="n">${c}</th>`).join('')}<th class="n">Change</th></tr></thead><tbody>${ub.glance.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="n">${fmt(v)}</td>`).join('')}<td class="n">${((r[4] / r[3] - 1) * 100).toFixed(1)}%</td></tr>`).join('')}</tbody></table></div><p class="note">Change is BE 2026-27 over RE 2025-26.</p></div>
  <div class="card"><h3>Fiscal deficit, % of GDP</h3><div class="fig" id="fdfig"></div><p class="note">Central government gross fiscal deficit. ${vsTag(ub.fdSeries.vs)} ${srcs(ub.fdSeries.src)}</p></div></div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Total expenditure, Rs lakh crore</h3><div class="fig" id="expfig"></div><p class="note">${srcs(ub.expSeries.src)}</p></div>
  <div class="card"><h3>Transfers to states (Rs crore)</h3><div class="tw" style="max-height:none"><table><thead><tr><th>Item</th><th class="n">RE 2025-26</th><th class="n">BE 2026-27</th></tr></thead><tbody>${ub.transfers.map(r => `<tr><td>${r[0]}</td><td class="n">${fmt(r[1])}</td><td class="n">${fmt(r[2])}</td></tr>`).join('')}</tbody></table></div><h3 style="margin-top:12px">Major subsidies</h3><div class="tw" style="max-height:none"><table><thead><tr><th>Subsidy</th><th class="n">RE 2025-26</th><th class="n">BE 2026-27</th></tr></thead><tbody>${ub.subsidies.map(r => `<tr><td>${r[0]}</td><td class="n">${fmt(r[1])}</td><td class="n">${fmt(r[2])}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="n"><b>${fmt(ub.subsidies.reduce((a, r) => a + r[1], 0))}</b></td><td class="n"><b>${fmt(ub.subsidies.reduce((a, r) => a + r[2], 0))}</b></td></tr></tbody></table></div></div></div>
  <div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><h3>Ministry-wise allocation, BE 2026-27 (${ub.ministries.length} demands, Rs ${lakh(sumM)})</h3><div class="row"><input class="ctrl" id="minq" value="${esc(q)}" placeholder="Find ministry"><button class="btn sm" data-minshow>${show > 20 ? 'Show top 20' : 'Show all'}</button></div></div>
  <div class="bars">${mins.slice(0, show).map(m => `<div class="bar"><span class="nm" title="${esc(m[0])}">${esc(m[0])}</span><span class="t"><i class="${/Skill|Ports|Micro|Commerce/.test(m[0]) ? 'hl' : ''}" style="width:${Math.min(100, m[1] / maxM * 100)}%"></i></span><span class="val">${fmt(Math.round(m[1]))}</span></div>`).join('')}</div>
  <p class="note">Bars scaled to Defence; Finance (Rs ${fmt(Math.round(ub.ministries[0][1]))} cr) runs off the scale. Coral marks ministries in your priority sectors. ${esc(ub.ministriesNote)} ${srcs(ub.ministriesSrc)}</p></div>
  <div class="card" style="margin-top:12px"><h3>Receipts (Rs crore)</h3><div class="tw" style="max-height:none"><table><thead><tr><th>Item</th><th class="n">RE 2025-26</th><th class="n">BE 2026-27</th><th class="n">Change</th></tr></thead><tbody>${ub.receipts.map(r => `<tr><td>${r[0]}</td><td class="n">${fmt(r[1])}</td><td class="n">${fmt(r[2])}</td><td class="n">${((r[2] / r[1] - 1) * 100).toFixed(1)}%</td></tr>`).join('')}</tbody></table></div><p class="note">${esc(ub.receiptsNote)}</p></div>`;
};
function lineChart(el, labels, vals, unit, bar) {
  if (!el) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.innerHTML = ''; el.appendChild(svg);
  const draw = () => {
    const W = el.clientWidth, H = el.clientHeight; if (W < 80 || H < 80) return; const p = {l: 34, r: 10, t: 16, b: 34}, max = Math.max(...vals) * 1.12, n = vals.length;
    const x = i => p.l + (W - p.l - p.r) * (bar ? (i + .5) / n : i / (n - 1)), y = v => H - p.b - (H - p.t - p.b) * v / max;
    const narrow = W < 520; let g = '';
    for (let k = 0; k <= 4; k++) { const v = max * k / 4; g += `<line x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${p.l - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="currentColor" opacity=".6">${v.toFixed(max < 20 ? 1 : 0)}</text>`; }
    if (bar) { const bw = (W - p.l - p.r) / n * .62; vals.forEach((v, i) => g += `<rect x="${x(i) - bw / 2}" y="${y(v)}" width="${bw}" height="${H - p.b - y(v)}" rx="2" fill="${i === n - 1 ? '#ff6f59' : '#0a6b5b'}"/><text x="${x(i)}" y="${y(v) - 4}" font-size="11" text-anchor="middle" fill="currentColor">${v}</text>`); }
    else { g += `<polyline fill="none" stroke="#0a6b5b" stroke-width="2.5" points="${vals.map((v, i) => x(i) + ',' + y(v)).join(' ')}"/>`; vals.forEach((v, i) => g += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${i === n - 1 ? '#ff6f59' : '#0a6b5b'}"/>`); g += `<text x="${x(n - 1) - 4}" y="${y(vals[n - 1]) - 8}" font-size="12" font-weight="700" text-anchor="end" fill="currentColor">${vals[n - 1]}${unit}</text>`; }
    labels.forEach((l, i) => { if (!narrow || i % 2 === 0 || i === n - 1) g += `<text x="${x(i)}" y="${H - 14}" font-size="10.5" text-anchor="middle" fill="currentColor" opacity=".7">${narrow ? l.slice(2, 7) : l.replace(' RE', '').replace(' BE', '')}</text>`; });
    svg.innerHTML = g;
  };
  const ro = new ResizeObserver(draw); ro.observe(el);
}

V.money = () => {
  const ub = B.union_budget, g = Object.fromEntries(ub.glance.map(r => [r[0], r[4]]));
  const net = ub.netTax.v, rr = g['Revenue receipts'], nontax = rr - net, ncr = g['Non-debt capital receipts'], fd = g['Fiscal deficit'];
  const subs = ub.subsidies.reduce((a, r) => a + r[2], 0), intr = ub.interest.v, capex = g['Capital expenditure'], other = g['Revenue expenditure'] - intr - subs;
  const L = [['Net tax revenue', net, 'S20'], ['Non-tax revenue (derived)', nontax, 'D'], ['Non-debt capital receipts', ncr, 'S15'], ['Borrowing (fiscal deficit)', fd, 'S15']];
  const R = [['Interest payments', intr, 'S19'], ['Major subsidies', subs, 'S15'], ['Other revenue spending (derived)', other, 'D'], ['Capital expenditure', capex, 'S15']];
  const tl = L.reduce((a, r) => a + r[1], 0), tr = R.reduce((a, r) => a + r[1], 0);
  window.__sankey = {L, R, tl, tr};
  return head(crumb('Follow the Money'), 'Where the Union\'s Rs 53.5 lakh crore comes from and goes, 2026-27 BE', 'First stage of the flow only: sources to broad uses. Ministry, scheme, state, agency, district and beneficiary stages need PFMS and scheme release data, which are not yet ingested.') +
  `<div class="card"><div class="fig tall" id="sankey"></div></div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Reconciliation</h3><dl class="kv"><dt>Sources total</dt><dd>Rs ${fmt(tl)} cr</dd><dt>Uses total</dt><dd>Rs ${fmt(tr)} cr</dd><dt>Difference</dt><dd>${fmt(tl - tr)} ${tl === tr ? '(balanced)' : '<span class="tag vs vs-C">unbalanced</span>'}</dd></dl><p class="note">Derived lines are computed by subtraction: non-tax revenue = revenue receipts minus net tax; other revenue expenditure = revenue expenditure minus interest minus major subsidies. Tax devolution to states (Rs ${fmt(ub.transfers[0][2])} cr) is already excluded from net tax, so it is not counted again.</p></div>
  <div class="card"><h3>Where traceability ends</h3><ul><li>Ministry → scheme: ministry totals available (Budget Explorer); scheme lines collected only for a few schemes.</li><li>Scheme → state → agency → district: needs PFMS releases and state treasury data. <b>Not traceable in Phase 1.</b></li><li>Contractor and beneficiary: needs contract awards and DBT data. <b>Not traceable in Phase 1.</b></li></ul></div></div>`;
};
function drawSankey() {
  const el = $('#sankey'); if (!el || !window.__sankey) return;
  const {L, R, tl} = window.__sankey;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.innerHTML = ''; el.appendChild(svg);
  const cl = ['#0a6b5b', '#3f9c86', '#7fbfaa', '#ff6f59'], cr = ['#c2412e', '#d9a441', '#7fa79a', '#0a6b5b'];
  const draw = () => {
    const W = el.clientWidth, H = el.clientHeight; if (W < 80 || H < 80) return; const gap = 10, nw = 14, narrow = W < 560, x0 = narrow ? 6 : 190, x1 = W - (narrow ? 6 : 232) - nw, xm = (x0 + x1) / 2;
    const k = (H - 40 - gap * 3) / tl; let g = '', yl = 20, yr = 20, ym = 20;
    const ph = tl * k;
    g += `<rect x="${xm - nw / 2}" y="${ym}" width="${nw}" height="${ph}" fill="currentColor" opacity=".7"/>`;
    let mi = ym, mo = ym;
    L.forEach((r, i) => { const h = r[1] * k; g += `<path d="M${x0 + nw},${yl} C${(x0 + xm) / 2},${yl} ${(x0 + xm) / 2},${mi} ${xm - nw / 2},${mi} L${xm - nw / 2},${mi + h} C${(x0 + xm) / 2},${mi + h} ${(x0 + xm) / 2},${yl + h} ${x0 + nw},${yl + h}Z" fill="${cl[i]}" opacity=".45"/><rect x="${x0}" y="${yl}" width="${nw}" height="${h}" fill="${cl[i]}"/>`;
      if (!narrow) g += `<text x="${x0 - 8}" y="${yl + h / 2}" font-size="12" text-anchor="end" fill="currentColor"><tspan x="${x0 - 8}" dy="-2">${r[0]}</tspan><tspan x="${x0 - 8}" dy="15" opacity=".7">${(r[1] / 100000).toFixed(2)} lakh cr</tspan></text>`;
      mi += h; yl += h + gap; });
    R.forEach((r, i) => { const h = r[1] * k; g += `<path d="M${xm + nw / 2},${mo} C${(xm + x1) / 2},${mo} ${(xm + x1) / 2},${yr} ${x1},${yr} L${x1},${yr + h} C${(xm + x1) / 2},${yr + h} ${(xm + x1) / 2},${mo + h} ${xm + nw / 2},${mo + h}Z" fill="${cr[i]}" opacity=".45"/><rect x="${x1}" y="${yr}" width="${nw}" height="${h}" fill="${cr[i]}"/>`;
      if (!narrow) g += `<text x="${x1 + nw + 8}" y="${yr + h / 2}" font-size="12" fill="currentColor"><tspan x="${x1 + nw + 8}" dy="-2">${r[0]}</tspan><tspan x="${x1 + nw + 8}" dy="15" opacity=".7">${(r[1] / 100000).toFixed(2)} lakh cr</tspan></text>`;
      mo += h; yr += h + gap; });
    svg.innerHTML = g;
  };
  const ro2 = new ResizeObserver(draw); ro2.observe(el);
  if (el.clientWidth < 560) el.insertAdjacentHTML('afterend', `<div class="bars" style="margin-top:8px">${[...L, ...R].map(r => `<div class="bar"><span class="nm">${r[0]}</span><span class="t"><i style="width:${r[1] / tl * 100}%"></i></span><span class="val">${(r[1] / 100000).toFixed(2)} L cr</span></div>`).join('')}</div>`);
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fiscalIndex = f => f.debtPct == null || f.fdPct == null || capShare(f) == null ? null : clamp(40 * (1 - f.debtPct / 40), 0, 40) + clamp(30 * (1 - f.fdPct / 4.5), 0, 30) + clamp(30 * (f.capOutlay / f.netExp * 100) / 30, 0, 30);
V.statefin = () => {
  const list = B.state_finance;
  return head(crumb('State Finances'), `State budgets 2026-27: ${list.length} of ${legislatures.length} profiled`, 'Normalised measures only (percent of GSDP and of expenditure) so large and small states compare fairly. Ranking ignores states without a profile.') +
  `<div class="tw"><table class="stack"><thead><tr><th>State</th><th class="n">Net expenditure (Rs cr)</th><th class="n">Exp. % GSDP</th><th class="n">Fiscal deficit % GSDP</th><th class="n">Liabilities % GSDP</th><th class="n">Capital outlay % exp.</th><th class="n">Revenue balance (Rs cr)</th><th>Source</th></tr></thead><tbody>${list.map(f => `<tr><td><a href="#state-${f.id}">${esc(STATE[f.id].n)}</a></td><td class="n">${fmt(f.netExp)}</td><td class="n">${expGsdp(f) == null ? NA : expGsdp(f).toFixed(1) + '%'}</td><td class="n">${pctv(f.fdPct)}</td><td class="n">${pctv(f.debtPct)}</td><td class="n">${capShare(f) == null ? NA : capShare(f).toFixed(1) + '%'}</td><td class="n">${f.rd >= 0 ? '+' : '-'}${fmt(Math.abs(f.rd))}</td><td>${vsTag(f.vs)} ${srcs(f.src)}</td></tr>`).join('')}</tbody></table></div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Fiscal health rank (lower liabilities and deficit, higher capex share)</h3>${[...list].map(f => ({f, s: fiscalIndex(f)})).filter(r => r.s != null).sort((a, b) => b.s - a.s).map((r, i) => `<div class="bar"><span class="nm">${i + 1}. ${esc(STATE[r.f.id].n)}</span><span class="t"><i style="width:${r.s}%"></i></span><span class="val">${r.s.toFixed(0)} / 100</span></div>`).join('')}<p class="note">Method (out of 100): debt 40 × (1 − liabilities/40% of GSDP) + deficit 30 × (1 − fiscal deficit/4.5% of GSDP) + capex 30 × (capital outlay share of expenditure ÷ 30%), each part capped between 0 and its maximum. An illustrative index, not an official ranking.${list.filter(f => fiscalIndex(f) == null).length ? ' Not ranked for lack of ratios in the source: ' + esc(list.filter(f => fiscalIndex(f) == null).map(f => STATE[f.id].n).join(', ')) + '.' : ''}</p></div>
  <div class="card"><h3>All states, 2026-27 BE</h3><dl class="kv"><dt>Total expenditure</dt><dd>Rs ${lakh(B.allStates.totalExp)}</dd><dt>Fiscal deficit</dt><dd>${B.allStates.fdPctGDP}% of GDP</dd></dl><p>${vsTag(B.allStates.vs)} ${srcs(B.allStates.src)}</p></div></div>`;
};

V.schemes = () => {
  const f = store.get('schf', 'all');
  const kinds = ['all', ...new Set(B.schemes.map(s => s.sector))];
  const list = B.schemes.filter(s => f === 'all' || s.sector === f);
  return head(crumb('Schemes and Policies'), `${B.schemes.length} schemes, policies and laws tracked`, 'Status labels distinguish announced, appropriated, notified and in force. A comprehensive scheme catalogue is not yet ingested.') +
  `<div class="row" style="margin-bottom:10px">${kinds.map(k => `<button class="btn sm ${f === k ? 'on' : ''}" data-schf="${esc(k)}">${k === 'all' ? 'All' : esc(k)}</button>`).join('')}</div>` + schemeCards(list);
};

/* ---------- Phase 3c: scheme budget lines, Gati Shakti, portals ---------- */
const SL = B.scheme_lines || {demands: [], cols: []};
const chg = (a, b) => a == null || b == null || a === 0 ? null : (b - a) / a * 100;
const chgTag = v => v == null ? '<span class="note">n/a</span>' : `<span class="${v < 0 ? 'neg' : 'pos'}">${v > 0 ? '+' : ''}${v.toFixed(0)}%</span>`;
function lineRows() { const r = []; SL.demands.forEach(d => d.lines.forEach(l => r.push({d, l}))); return r; }
V.lines = () => {
  const sec = store.get('slsec', 'all');
  const secs = ['all', ...new Set(SL.demands.map(d => d.sector))];
  const ds = SL.demands.filter(d => sec === 'all' || d.sector === sec).slice().sort((a, b) => b.total[3] - a.total[3]);
  const rows = lineRows();
  const nLines = rows.length;
  const up = rows.filter(x => x.l.v[2] != null && x.l.v[3] != null && x.l.v[3] - x.l.v[2] >= 100).map(x => ({...x, g: x.l.v[3] - x.l.v[2]})).sort((a, b) => b.g - a.g).slice(0, 8);
  const under = rows.filter(x => x.l.v[1] >= 100 && x.l.v[2] != null && x.l.v[2] / x.l.v[1] < 0.6).map(x => ({...x, u: x.l.v[2] / x.l.v[1] * 100})).sort((a, b) => a.u - b.u).slice(0, 8);
  const q = store.get('slq', '');
  return head(crumb('<a href="#finance">Budget Explorer</a>', 'Scheme Budget Lines'), `${nLines} scheme lines in ${SL.demands.length} Union demands, ${SL.fy}`, 'Scheme-level figures from the Notes on Demands for Grants 2026-27 (Railways from the PRS analysis). Rs crore. Each demand total is checked against the ministry allocation on the Budget Explorer page. Only the larger and sector-relevant lines are listed, so lines do not add up to the demand total.') +
  `<div class="grid g2">
    <div class="card"><h3>Largest increases, BE 2026-27 over RE 2025-26</h3><table class="stack"><tbody>${up.map(x => `<tr><td>${esc(x.l.n)}<div class="note">${esc(x.d.min)}</div></td><td class="n">+${fmt(Math.round(x.g))}</td></tr>`).join('')}</tbody></table></div>
    <div class="card"><h3>Spent well below budget in 2025-26</h3><p class="note">RE 2025-26 under 60% of BE 2025-26, for lines budgeted at Rs 100 crore or more. A signal of slow uptake or redesign, worth asking about.</p><table class="stack"><tbody>${under.map(x => `<tr><td>${esc(x.l.n)}<div class="note">${esc(x.d.min)}</div></td><td class="n">${x.u.toFixed(0)}% of BE</td></tr>`).join('')}</tbody></table></div>
  </div>
  <div class="row" style="margin:12px 0 10px">${secs.map(k => `<button class="btn sm ${sec === k ? 'on' : ''}" data-slsec="${esc(k)}">${k === 'all' ? 'All sectors' : esc(k)}</button>`).join('')}<input class="ctrl" id="slq" style="flex:1;min-width:180px" placeholder="Filter lines, for example PM-SETU, Sagarmala, PLI" value="${esc(q)}"></div>` +
  ds.map(d => `<div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><h3>${esc(d.min)} <span class="note">Demand ${d.no} · ${esc(d.sector)}</span></h3><span>${vsTag(d.vs)} ${srcs(d.src)}</span></div>
    <div class="tw"><table class="stack sltable"><thead><tr><th>Line</th>${SL.cols.map(c => `<th class="n">${esc(c)}</th>`).join('')}<th class="n">BE vs BE</th><th class="n">BE vs RE</th></tr></thead><tbody>
    ${d.lines.map(l => `<tr data-f="${esc((l.n + ' ' + (l.note || '') + ' ' + d.min).toLowerCase())}"><td>${esc(l.n)}${l.note ? `<div class="note">${esc(l.note)}</div>` : ''}</td>${l.v.map(v => `<td class="n">${fmt(v)}</td>`).join('')}<td class="n">${chgTag(chg(l.v[1], l.v[3]))}</td><td class="n">${chgTag(chg(l.v[2], l.v[3]))}</td></tr>`).join('')}
    <tr data-f="${esc(d.min.toLowerCase())} total" style="font-weight:600"><td>${d.no === 85 ? 'Total capital expenditure' : 'Demand total'}${d.totalNote ? `<div class="note">${esc(d.totalNote)}</div>` : ''}</td>${d.total.map(v => `<td class="n">${fmt(v)}</td>`).join('')}<td class="n">${chgTag(chg(d.total[1], d.total[3]))}</td><td class="n">${chgTag(chg(d.total[2], d.total[3]))}</td></tr>
    </tbody></table></div></div>`).join('');
};
V.gatishakti = () => {
  const G = B.gatishakti || [], P = B.portals || [];
  return head(crumb('Gati Shakti and Portals'), 'PM GatiShakti and state single windows', 'Aggregate PM GatiShakti figures from official releases, each with its own date, and the state investment single-window portals verified for the priority states. Project-level records are not collected yet.') +
  `<div class="grid g2"><div class="card"><h3>PM GatiShakti National Master Plan</h3><table class="stack"><tbody>${G.map(g => `<tr><td><b>${esc(g.k)}</b>${g.note ? `<div class="note">${esc(g.note)}</div>` : ''}</td><td>${esc(g.v)}<div class="note">${g.asOf ? 'as of ' + esc(g.asOf) : ''}</div></td><td>${vsTag(g.vs)} ${srcs(g.src)}</td></tr>`).join('')}</tbody></table></div>
  <div class="card"><h3>State investment single windows</h3><p class="note">Checked on ${esc(B.meta.baseline)} by opening each portal. ${esc((B.portals_gap || []).join(' '))}</p><table class="stack"><thead><tr><th>State</th><th>Portal</th><th>Run by</th><th></th></tr></thead><tbody>${P.map(p => `<tr><td><a href="#state-${esc(p.gov)}">${esc(govName(p.gov))}</a></td><td><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.n)}</a><div class="note">${esc(p.kind)}</div></td><td>${esc(p.owner)}</td><td>${vsTag(p.vs)} ${srcs(p.src)}</td></tr>`).join('')}</tbody></table></div></div>`;
};

/* ---------- opportunities ---------- */
function weights() { return store.get('weights', B.weightsDefault.map(w => w[1])); }
const CONF = {High: 1, Medium: .95, Low: .85};
function scored() {
  const w = weights(), tw = w.reduce((a, b) => a + b, 0) || 1;
  return B.opportunities.map(o => { const raw = o.sc.reduce((a, s, i) => a + s * 10 * w[i], 0) / tw; const score = raw * CONF[o.conf]; return {...o, raw, score}; }).sort((a, b) => b.score - a.score);
}
function classify(o) { if (o.conf === 'Low' && o.score < 70) return ['Insufficient evidence', 'lo']; return o.score >= 80 ? ['Immediate pursuit', ''] : o.score >= 72 ? ['High-priority engagement', ''] : o.score >= 65 ? ['Pilot exploration', 'mid'] : o.score >= 55 ? ['Monitor and develop', 'mid'] : ['Long-term opportunity', 'lo']; }
function oppTable(list) {
  return `<div class="tw"><table class="stack"><thead><tr><th>Proposal</th><th>For</th><th>Where</th><th class="n">Score</th><th>Class</th><th>Confidence / risk</th></tr></thead><tbody>${list.map(o => { const c = classify(o); return `<tr><td><a href="#opp-${o.id}">${esc(o.t)}</a></td><td>${esc(o.unit)}</td><td>${esc(govName(o.gov))}</td><td class="n"><span class="score" style="font-size:16px">${o.score.toFixed(1)}</span></td><td><span class="cls ${c[1]}">${c[0]}</span></td><td>${esc(o.conf)} / ${esc(o.risk)}</td></tr>`; }).join('')}</tbody></table></div>`;
}
V.opps = () => {
  const u = store.get('oppunit', 'All'), w = weights();
  const units = ['All', 'Softlink Global', 'Softlink Academy', 'Karuna Vriksha Foundation', 'New venture'];
  const list = scored().filter(o => u === 'All' || o.unit === u);
  return head(crumb('Opportunity Radar'), 'Opportunity Radar: evidence-linked proposals', 'Every item is a proposal, not an existing government initiative. Each cites the policy, budget line or documented need it rests on. Parameter scores are analyst estimates you can challenge; weights are yours to set.') +
  `<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(280px,1fr);gap:12px">
   <div><div class="row" style="margin-bottom:8px">${units.map(k => `<button class="btn sm ${u === k ? 'on' : ''}" data-unit="${esc(k)}">${k}</button>`).join('')}</div>${oppTable(list)}
   <p class="note">Score = weighted mean of nine parameters (0 to 10 each, scaled to 100) × evidence factor (High 1.00, Medium 0.95, Low 0.85), so documented needs outrank speculative ones. Low-confidence items under 70 are classed "Insufficient evidence".</p></div>
   <div class="card"><h3>Scoring weights</h3>${B.weightsDefault.map((d, i) => `<div class="slider"><label for="w${i}">${esc(d[0])}</label><input type="range" id="w${i}" min="0" max="30" value="${w[i]}" data-w="${i}"><span class="n" id="wv${i}">${w[i]}</span></div>`).join('')}
   <p class="note">Total weight: <b id="wt">${w.reduce((a, b) => a + b, 0)}</b> (normalised automatically).</p><button class="btn sm" data-wreset>Reset to default weights</button></div></div>`;
};
V.opp = id => {
  const o = scored().find(x => x.id === id); if (!o) return empty('Unknown proposal', '');
  const c = classify(o), names = B.weightsDefault.map(w => w[0]);
  return head(crumb('<a href="#opps">Opportunity Radar</a>', esc(o.id)), esc(o.t), `${esc(o.unit)} · ${esc(govName(o.gov))} · proposal, not a government initiative`, watchBtn('opp:' + o.id) + ` <button class="btn sm pri" data-brief="opp:${o.id}">Meeting brief</button>`) +
  `<div class="grid g2"><div class="card"><div class="row"><span class="score">${o.score.toFixed(1)}</span><span class="cls ${c[1]}">${c[0]}</span><span class="tag">Confidence ${esc(o.conf)}</span><span class="tag">Risk ${esc(o.risk)}</span></div>
   <h3 style="margin-top:12px">Problem and evidence</h3><p>${esc(o.problem)}</p><p>${o.ev.map(e => SCHEME[e] ? `<span class="tag">${esc(SCHEME[e].n)}</span>` : '').join(' ')} ${srcs(o.src)}</p>
   <h3>Institutional route</h3><p>${esc(o.route)}</p><h3>Main risk</h3><p>${esc(o.riskNote)}</p></div>
   <div class="card"><h3>Parameter scores (analyst estimate)</h3>${o.sc.map((s, i) => `<div class="bar"><span class="nm" title="${esc(names[i])}">${esc(names[i])}</span><span class="t"><i style="width:${s * 10}%"></i></span><span class="val">${s}/10</span></div>`).join('')}<p class="note">Raw weighted score ${o.raw.toFixed(1)}; after evidence factor ${o.score.toFixed(1)}.</p></div></div>`;
};
function brief(key) {
  const [k, id] = key.split(':');
  if (k === 'opp') {
    const o = scored().find(x => x.id === id);
    return `MEETING PREPARATION NOTE (template generated from verified records; edit before use)\n\nProposal: ${o.t}\nPresented by: ${o.unit}\nJurisdiction: ${govName(o.gov)}\nStatus: Proposal. Not an existing government initiative.\n\n1. Why this matters to the department\n${o.problem}\n\n2. Evidence\n${o.ev.map(e => SCHEME[e] ? '- ' + SCHEME[e].n + ': ' + SCHEME[e].fact + ' (' + SCHEME[e].status + ')' : '').filter(Boolean).join('\n')}\nSources: ${o.src.map(s => s + ' ' + SRC[s].url).join('; ')}\n\n3. Appropriate institutional route\n${o.route}\n\n4. Proposed discussion agenda\n- Department's current targets and timelines under the policy or scheme\n- Systems already in use and existing service providers\n- Data, reporting and monitoring gaps the department has identified\n- Pilot scope, success measures and a permissible procurement route\n\n5. Questions to ask\n- Which unit owns implementation and monitoring for this programme?\n- What digital systems are already in place, and who maintains them?\n- What does the department need to report upward, and how often?\n- Is there a budget head for technology, training or programme management?\n- Would a time-bound pilot with published success measures be acceptable under current procurement rules?\n\n6. Main risk\n${o.riskNote}\n\nEngagement principle: transparent, rule-compliant engagement only; no request for non-public procurement information.`;
  }
  const s = STATE[id], f = FIN[id];
  return `STATE GOVERNMENT BRIEF: ${s.n} (as of ${B.meta.baseline})\n\nHead: ${s.head}\n${s.cm ? `Chief Minister: ${s.cm} (${s.party}, ${s.alliance}) since ${s.cmSince}\n` : ''}${s.dcm ? 'Deputy CM(s): ' + s.dcm.join('; ') + '\n' : ''}${s.seats ? `Assembly: ${s.seats} seats; last election ${s.last}; next due ${s.next}\n` : ''}${f ? `\nFinances ${f.fy}: net expenditure Rs ${fmt(f.netExp)} cr; fiscal deficit ${pctv(f.fdPct)} of GSDP; liabilities ${pctv(f.debtPct)} of GSDP; capital outlay ${f.capOutlay == null ? NA : 'Rs ' + fmt(f.capOutlay) + ' cr'}\n${f.notes.map(n => '- ' + n).join('\n')}\n` : ''}${B.officials.filter(o => o.gov === id).map(o => `\nOfficial: ${o.name}, ${o.post}${o.retire ? ' (' + o.retire + ')' : ''}`).join('')}\n${B.schemes.filter(x => x.gov === id).map(x => `\nPolicy: ${x.n}: ${x.fact}`).join('')}\n\nVerification: ${B.meta.vsLabels[s.vs]}. Sources: ${s.src.map(x => x + ' ' + SRC[x].url).join('; ')}`;
}

/* ---------- CRM and watchlist (private, browser-local) ---------- */
V.crm = () => {
  const c = store.get('crm', []);
  return head(crumb('My Government CRM'), 'My Government CRM', 'Private notes stored only in this browser. They are never mixed with public research and are excluded from exports unless you include them.') +
  `<div class="grid" style="grid-template-columns:minmax(280px,1fr) minmax(0,1.6fr);gap:12px"><form class="card" id="crmform"><h3>Add a contact or interaction</h3>
   <label class="note">Name</label><input class="ctrl" name="name" required style="width:100%">
   <label class="note">Institutional role (the office, not the person)</label><input class="ctrl" name="role" style="width:100%" placeholder="e.g. CEO, Maharashtra Maritime Board">
   <label class="note">Linked record</label><select class="ctrl" name="link" style="width:100%"><option value="">None</option>${B.officials.map(o => `<option value="official:${o.id}">${esc(o.name)} · ${esc(o.post)}</option>`).join('')}${B.states.map(s => `<option value="state:${s.id}">${esc(s.n)}</option>`).join('')}${B.opportunities.map(o => `<option value="opp:${o.id}">${esc(o.t)}</option>`).join('')}</select>
   <label class="note">Notes, commitments, next step</label><textarea class="ctrl" name="notes" rows="4"></textarea>
   <label class="note">Follow-up date</label><input class="ctrl" type="date" name="due">
   <div class="row" style="margin-top:8px"><button class="btn pri" type="submit">Save</button></div></form>
   <div class="card"><h3>${c.length} entries</h3>${c.length ? `<div class="tw"><table class="stack"><thead><tr><th>Name / role</th><th>Linked</th><th>Notes</th><th>Follow-up</th><th></th></tr></thead><tbody>${[...c].sort((a, b) => String(a.due || '9').localeCompare(String(b.due || '9'))).map(e => `<tr><td>${esc(e.name)}<div class="note">${esc(e.role)}</div></td><td>${esc(e.link || '–')}</td><td>${esc(e.notes)}<div class="note">saved ${esc(e.at)}</div></td><td>${esc(e.due || '–')}${e.due && e.due < today() ? ' <span class="tag vs vs-C">overdue</span>' : ''}</td><td><button class="btn sm" data-crmdel="${esc(e.id)}">Delete</button></td></tr>`).join('')}</tbody></table></div>` : empty('No entries yet', 'Add the first contact or meeting. When an official is transferred, the institutional role stays with the office while your note stays with the person.')}</div></div>`;
};
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function watchName(k) {
  const i = k.indexOf(':'), kind = k.slice(0, i), id = k.slice(i + 1);
  if (kind === 'official') { const o = B.officials.find(x => x.id === id); return o ? `${o.name} (${govName(o.gov)})` : 'Official no longer in dataset'; }
  if (kind === 'state') return govName(id);
  if (kind === 'opp') { const o = B.opportunities.find(x => x.id === id); return o ? o.t : k; }
  if (kind === 'scheme') { const x = B.schemes.find(y => y.id === id); return x ? x.n : k; }
  return k;
}
function watchItem(k) {
  const [kind, id] = [k.slice(0, k.indexOf(':')), k.slice(k.indexOf(':') + 1)];
  if (kind === 'official') { const o = B.officials.find(x => x.id === id); return o ? {gov: o.gov, kind: 'Official', html: `<a href="#state-${esc(o.gov)}">${esc(o.name)}</a><div class="note">${esc(o.post)}${o.since ? ' · since ' + esc(o.since) : ''}${o.retire ? ' · ' + esc(o.retire) : ''}</div>`} : {kind: 'Official', html: `${esc(k)}<div class="note">No longer in the dataset; the record was renumbered or removed. Unfollow and follow again from the state page.</div>`}; }
  if (kind === 'state') { return {gov: id, kind: 'State/UT', html: `<a href="#state-${esc(id)}">${esc(govName(id))}</a>`}; }
  if (kind === 'opp') { const o = B.opportunities.find(x => x.id === id); return {kind: 'Opportunity', gov: o && o.gov, html: o ? `<a href="#opp-${esc(id)}">${esc(o.t)}</a>` : esc(k)}; }
  if (kind === 'scheme') { const x = B.schemes.find(y => y.id === id); return {kind: 'Scheme', gov: x && x.gov, html: x ? `${esc(x.n)}<div class="note">${esc(govName(x.gov))}</div>` : esc(k)}; }
  return {kind: '', html: esc(k)};
}
V.watch = () => {
  const w = store.get('watch', []); const items = w.map(k => [k, watchItem(k)]);
  const govs = new Set(items.map(([, i]) => i.gov).filter(g => g && g !== 'IN'));
  const hits = [...B.events.filter(e => govs.has(e[1]))].reverse(); const upw = UPCOMING.filter(e => govs.has(e[1]) || e[1] === 'IN');
  return head(crumb('Watchlist and Alerts'), 'Watchlist and alerts', 'Alerts are computed against the loaded dataset when you open this page. No background service is running, so nothing arrives by itself; scheduled digests need the refresh service described in docs/ARCHITECTURE.md.') +
  `<div class="grid g2"><div class="card"><h3>Following (${w.length})</h3>${w.length ? items.map(([k, i]) => `<div class="row" style="justify-content:space-between;align-items:flex-start;border-bottom:1px solid var(--line);padding:6px 0"><span>${i.kind ? `<span class="tag">${esc(i.kind)}</span> ` : ''}${i.html}</span><button class="btn sm" data-watch="${esc(k)}">Unfollow</button></div>`).join('') : '<p class="note">Nothing followed.</p>'}<p class="note">Following an official also follows their state for the alerts on the right.</p></div>
  <div class="card"><h3>Coming up (followed states and Union)</h3><ul class="timeline">${upw.map(e => `<li><time>${esc(e[0])}</time><span>${esc(e[2])} ${srcs([e[3]])}</span></li>`).join('')}</ul><h3 style="margin-top:12px">Changes touching followed states</h3>${hits.length ? `<ul class="timeline">${hits.map(e => `<li><time>${esc(e[0])}</time><span>${esc(e[2])} ${srcs([e[3]])}</span></li>`).join('')}</ul>` : '<p class="note">No recorded changes for followed states.</p>'}</div></div>`;
};

/* ---------- Ask the data (structured search, not AI) ---------- */
function index() {
  if (index.c) return index.c;
  const I = [];
  B.states.forEach(s => I.push({t: s.n, s: `${s.cm ? 'CM ' + s.cm + ' (' + s.party + ')' : 'UT'} · ${s.head}`, h: '#state-' + s.id, k: 'State/UT', src: s.src, x: [s.n, s.aka, s.cm, s.party, s.head, s.alliance, ...(s.dcm || [])].join(' ')}));
  UNION.forEach(m => I.push({t: m.name, s: `${RANK[m.rank]} · ${m.port}${m.st !== 'serving' ? ' (resigned)' : ''}`, h: '#union', k: 'Union minister', src: m.src, x: m.name + ' ' + m.port}));
  B.national.forEach(n => I.push({t: n.name, s: n.role, h: '#union', k: 'National', src: n.src, x: n.name + ' ' + n.role}));
  B.officials.forEach(o => I.push({t: o.name, s: o.post, h: '#people', k: 'Official', src: o.src, x: o.name + ' ' + o.post}));
  B.states.forEach(st => { const c = cabinetOf(st.id); if (c) c.m.forEach(m => I.push({t: m[0], s: st.n + ' · ' + (RANKLBL[m[2]] || m[2]) + ' · ' + m[3], h: '#state-' + st.id, k: 'State minister', src: c.src, x: (m.join(' ') + ' ' + st.n).toLowerCase()})); });
  B.schemes.forEach(x => I.push({t: x.n, s: x.status + ' · ' + govName(x.gov), h: '#schemes', k: 'Scheme/policy', src: x.src, x: [x.n, x.fact, x.owner, x.sector, govName(x.gov)].join(' ')}));
  B.union_budget.ministries.forEach(m => I.push({t: 'Ministry of ' + m[0], s: 'BE 2026-27: Rs ' + fmt(m[1]) + ' crore', h: '#finance', k: 'Budget line', src: B.union_budget.ministriesSrc, x: 'ministry budget allocation ' + m[0]}));
  (B.scheme_lines?.demands || []).forEach(d => d.lines.forEach(l => I.push({t: l.n, s: `${d.min} · BE 2026-27 Rs ${fmt(l.v[3])} crore`, h: '#lines', k: 'Scheme line', src: d.src, x: [l.n, l.note || '', d.min, d.sector, 'scheme budget allocation'].join(' ')})));
  (B.portals || []).forEach(p => I.push({t: p.n, s: govName(p.gov) + ' · ' + p.kind, h: '#gatishakti', k: 'Portal', src: p.src, x: [p.n, p.kind, p.owner, govName(p.gov), 'single window investment portal'].join(' ')}));
  B.opportunities.forEach(o => I.push({t: o.t, s: o.unit + ' · proposal', h: '#opp-' + o.id, k: 'Proposal', src: o.src, x: [o.t, o.unit, o.problem, govName(o.gov)].join(' ')}));
  B.sources.forEach(s => I.push({t: s.id + ' ' + s.t, s: s.pub, h: '#sources', k: 'Source', src: [s.id], x: s.t + ' ' + s.pub}));
  UPCOMING.forEach(e => I.push({t: e[2], s: 'Upcoming ' + e[0], h: e[1] === 'IN' ? '#overview' : '#state-' + e[1], k: 'Upcoming', src: [e[3]], x: e[2] + ' ' + govName(e[1])}));
  B.events.forEach(e => I.push({t: e[2], s: e[0], h: e[1] === 'IN' ? '#overview' : '#state-' + e[1], k: 'Event', src: [e[3]], x: e[2] + ' ' + govName(e[1])}));
  I.forEach(r => r.lx = r.x.toLowerCase());
  return index.c = I;
}
const STOP = new Set('the of a an in is who what which are for to and on by with me my show tell does do how much'.split(' '));
function search(q) {
  const toks = q.toLowerCase().split(/[^a-z0-9.]+/).filter(t => t.length > 1 && !STOP.has(t));
  if (!toks.length) return [];
  return index().map(r => ({r, s: toks.reduce((a, t) => a + (r.lx.includes(t) ? (r.t.toLowerCase().includes(t) ? 3 : 1) : 0), 0)})).filter(x => x.s >= Math.max(1, toks.length - 1)).sort((a, b) => b.s - a.s).map(x => x.r);
}
function answer(q) {
  const lq = q.toLowerCase(), out = [];
  const st = B.states.find(s => lq.includes(s.n.toLowerCase()) || (s.aka && lq.includes('kerala') && s.id === 'KL'));
  if (/compare/.test(lq)) { const ids = B.states.filter(s => lq.includes(s.n.toLowerCase())).map(s => s.id); if (ids.length > 1) out.push(`<div class="card"><h3>Comparison</h3><div class="tw" style="max-height:none"><table><thead><tr><th>Measure</th>${ids.map(i => `<th>${esc(STATE[i].n)}</th>`).join('')}</tr></thead><tbody>${[['Chief Minister', i => STATE[i].cm], ['Party', i => STATE[i].party], ['Net expenditure 2026-27 (Rs cr)', i => FIN[i] ? fmt(FIN[i].netExp) : 'not collected'], ['Fiscal deficit % GSDP', i => FIN[i] ? pctv(FIN[i].fdPct) : 'not collected'], ['Capital outlay % exp.', i => FIN[i] ? (capShare(FIN[i]) == null ? NA : capShare(FIN[i]).toFixed(1) + '%') : 'not collected'], ['Logistics policy collected', i => B.schemes.some(x => x.gov === i && /Logistics/.test(x.sector)) ? 'Yes' : 'Not collected']].map(([l, fn]) => `<tr><td>${l}</td>${ids.map(i => `<td>${esc(fn(i))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">${ids.map(i => srcs((FIN[i] || STATE[i]).src)).join(' ')}</p></div>`); }
  if (st && /(who|head|chief|governor|cm|lead)/.test(lq)) out.push(`<div class="card"><h3>${esc(st.n)}</h3><p>${st.cm ? `Chief Minister <b>${esc(st.cm)}</b> (${esc(st.party)}), since ${esc(st.cmSince)}. ` : ''}Head of State/UT: <b>${esc(st.head)}</b>.${B.officials.filter(o => o.gov === st.id && /Chief Secretary/.test(o.post)).map(o => ` Chief Secretary: <b>${esc(o.name)}</b>.`).join('')}</p><p>${vsTag(st.vs)} ${srcs(st.src)} <a href="#state-${st.id}">Open state</a></p></div>`);
  const min = B.union_budget.ministries.find(m => lq.includes(m[0].toLowerCase().split(',')[0].split(' and ')[0]) && /(budget|allocation|spend)/.test(lq));
  if (min) out.push(`<div class="card"><h3>Ministry of ${esc(min[0])}</h3><p>BE 2026-27 allocation: <b>Rs ${fmt(min[1])} crore</b>. ${srcs(B.union_budget.ministriesSrc)}</p></div>`);
  return out.join('');
}
V.ask = () => {
  const q = store.get('askq', '');
  const hits = q ? search(q) : [];
  return head(crumb('Ask the data'), 'Ask the data', 'A structured query interface over the verified dataset. It is not an AI model: it matches your words to records, answers a few question patterns (who heads a state, ministry budgets, state comparisons) and always shows sources. Unknowns are stated, not guessed.') +
  `<form id="askf" class="row"><input class="ctrl" id="askq" style="flex:1;font-size:16px" value="${esc(q)}" placeholder="e.g. Compare Maharashtra, Gujarat, Telangana and Tamil Nadu"><button class="btn pri">Ask</button></form>
  <div class="row" style="margin:8px 0">${['Who heads Maharashtra?', 'Budget of Skill Development ministry', 'Compare Maharashtra, Gujarat, Telangana and Tamil Nadu', 'logistics policy', 'Which officials were transferred', 'Ports Shipping Waterways'].map(s => `<button class="btn sm" data-ask="${esc(s)}">${esc(s)}</button>`).join('')}</div>
  <div class="grid">${q ? (answer(q) || '') + (hits.length ? `<div class="card"><h3>${hits.length} matching records</h3>${hits.slice(0, 25).map(r => `<div style="padding:6px 0;border-bottom:1px solid var(--line)"><a href="${r.h}">${esc(r.t)}</a> <span class="tag">${esc(r.k)}</span><div class="note">${esc(r.s)} ${srcs(r.src)}</div></div>`).join('')}</div>` : empty('No verified record matches', 'The dataset may not cover this yet. See Build Status for what is collected.')) : ''}</div>`;
};

/* ---------- data management ---------- */
function coverageRows() {
  return B.coverage.map(c => {
    let have = c.have, target = c.target;
    if (c.cat === 'states') have = B.states.filter(s => s.head).length;
    if (c.cat === 'union') { have = serving.length; target = serving.length; }
    if (c.cat === 'officials') { have = B.officials.length; target = null; }
    if (c.cat === 'cs') have = B.states.filter(st => CSOF[st.id]).length;
    if (c.cat === 'secretariat') have = new Set(B.officials.filter(o => !/^(Chief Secretary|Adviser to the Administrator)/.test(o.post)).map(o => o.gov)).size;
    if (c.cat === 'cabinets') have = B.states.filter(st => cabinetOf(st.id)).length;
    if (c.cat === 'tally') have = B.states.filter(st => st.tally).length;
    if (c.cat === 'ministries') { have = B.union_budget.ministries.length; target = null; }
    if (c.cat === 'state_finance') have = B.state_finance.length;
    if (target === 'seats') target = totalSeats;
    const pct = target ? Math.round(have / target * 100) : (have ? 100 : 0);
    return {...c, have, target, pct, label: target ? `${have} / ${fmt(target)}` : (have ? `${have} (no target set)` : '0')};
  });
}
function checks() {
  const ub = B.union_budget, g = Object.fromEntries(ub.glance.map(r => [r[0], r]));
  const C = [];
  [1, 2, 3, 4].forEach(i => C.push([`Total = revenue + capital expenditure (${ub.glanceCols[i - 1]})`, g['Total expenditure'][i] === g['Revenue expenditure'][i] + g['Capital expenditure'][i]]));
  [1, 2, 3, 4].forEach(i => C.push([`Fiscal deficit = total expenditure − receipts excl. borrowing, within Rs 2 cr rounding (${ub.glanceCols[i - 1]})`, Math.abs(g['Fiscal deficit'][i] - (g['Total expenditure'][i] - g['Revenue receipts'][i] - g['Non-debt capital receipts'][i])) <= 2]));
  const sk = (() => { V.money(); return window.__sankey; })(); C.push(['Follow-the-money sources equal uses', sk.tl === sk.tr]);
  B.states.filter(s => s.tally).forEach(s => C.push([`${s.n}: itemised seats ≤ house strength`, s.tally.reduce((a, t) => a + t[1], 0) <= s.seats]));
  const names = UNION.map(m => m.name); C.push(['No duplicate Union minister names', new Set(names).size === names.length]);
  C.push(['Every record cites at least one known source', [...B.states, ...B.officials, ...B.schemes, ...B.opportunities].every(r => (r.src || []).every(id => SRC[id]) && (r.src || []).length)]);
  C.push(['Union ministers serving + resigned = loaded', serving.length + UNION.filter(m => m.st !== 'serving').length === UNION.length]);
  return C;
}
V.quality = () => {
  const recs = allRecords(), byVs = {}; recs.forEach(r => byVs[r.vs] = (byVs[r.vs] || 0) + 1);
  const C = checks();
  const conflicts = [...B.states.filter(s => s.vs === 'C').map(s => [s.n, s.tallyNote]), ...B.parliament.blocs.filter(b => b.vs === 'C').map(b => [b.house + ' ' + b.bloc, b.note])];
  return head(crumb('Data Quality Centre'), `${recs.length} records loaded; ${C.filter(c => c[1]).length} of ${C.length} consistency checks pass`, 'Missing data is never treated as zero. Counts below are computed live from the dataset.') +
  `<div class="grid g4">${Object.entries(B.meta.vsLabels).map(([k, l]) => kpi(byVs[k] || 0, l)).join('')}</div>
  <div class="grid g2" style="margin-top:12px"><div class="card"><h3>Coverage</h3>${coverageRows().map(c => `<div class="bar"><span class="nm" title="${esc(c.why || '')}">${esc(c.k)}</span><span class="t"><i style="width:${c.pct}%" class="${c.pct < 50 ? 'hl' : ''}"></i></span><span class="val">${c.label}</span></div>${c.why ? `<p class="note" style="margin:0 0 6px">${esc(c.why)}</p>` : ''}`).join('')}</div>
  <div class="card"><h3>Consistency checks</h3>${C.map(c => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:5px 0"><span>${esc(c[0])}</span><span class="tag vs ${c[1] ? 'vs-P' : 'vs-C'}">${c[1] ? 'Pass' : 'Fail'}</span></div>`).join('')}
  <h3 style="margin-top:12px">Conflicting or inconsistent records</h3>${conflicts.map(c => `<p><b>${esc(c[0])}</b>: ${esc(c[1])}</p>`).join('')}
  <h3>Possibly outdated</h3><p class="note">${UNION.filter(m => m.vs === 'O').length} Union minister records rest only on the PMO page last updated 16 Sep 2026. Rajya Sabha bloc strength dates from June 2026.</p>
  <h3>Ingestion log</h3><p class="note">No automated ingestion has run. Last successful refresh: manual research session, ${esc(B.meta.lastRefresh)}.</p></div></div>`;
};
V.sources = () => head(crumb('Source Registry'), `${B.sources.length} sources`, 'Primary official sources are preferred; secondary sources are labelled and cross-checked where possible. Retrieval date for all: ' + B.meta.baseline + '.') +
  `<div class="tw"><table class="stack"><thead><tr><th>ID</th><th>Title</th><th>Publisher</th><th>Type</th><th>Date</th><th>Note</th></tr></thead><tbody>${B.sources.map(s => `<tr><td>${s.id}</td><td><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.t)}</a></td><td>${esc(s.pub)}</td><td>${esc(s.typ)}</td><td>${esc(s.date || '–')}</td><td>${esc(s.note || '')}</td></tr>`).join('')}</tbody></table></div>`;
V.roadmap = () => head(crumb('Build Status'), 'What is built, what is not', 'Modules marked "not built" have no data and show no placeholders.') +
  `<div class="grid g3">${NAV.flatMap(([g, items]) => items.map(([id, ic, l, off]) => `<div class="${off ? 'empty' : 'card'}"><b>${esc(l)}</b><div class="note">${off ? 'Not built: ' + esc(NOTBUILT[id][1]) : 'Working, Phase 1 data'}</div></div>`)).join('')}</div>`;
V.settings = () => {
  const pr = store.get('priority', PRIORITY_DEFAULT);
  return head(crumb('Settings and Export'), 'Settings and export', 'Downloads may be blocked inside the hosted viewer; Copy always works. The portable version downloads files normally.') +
  `<div class="grid g2"><div class="card"><h3>Deep-dive priority order</h3><p class="note">Comma-separated state codes. Used to sort the State Explorer.</p><input class="ctrl" id="prio" style="width:100%" value="${esc(pr.join(', '))}"><div class="row" style="margin-top:8px"><button class="btn pri" data-prio>Save order</button><button class="btn" data-prioreset>Reset</button></div><p class="note">Codes: ${B.states.map(s => s.id + ' ' + esc(s.n)).join(' · ')}</p></div>
  <div class="card"><h3>Export</h3><label class="row"><input type="checkbox" id="incpriv"> Include my private CRM notes and watchlist</label>
  ${[['all', 'Full dataset (JSON)'], ['states', 'States and UTs (CSV)'], ['union', 'Union ministers (CSV)'], ['ministries', 'Ministry budgets (CSV)'], ['opps', 'Scored proposals (CSV)'], ['sources', 'Source registry (CSV)']].map(([k, l]) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span>${l}</span><span class="row"><button class="btn sm" data-exp="${k}" data-how="dl">Download</button><button class="btn sm" data-exp="${k}" data-how="copy">Copy</button></span></div>`).join('')}</div></div>`;
};
function exportData(k, priv) {
  if (k === 'all') { const o = JSON.parse(JSON.stringify(B)); if (priv) o.private = {crm: store.get('crm', []), watch: store.get('watch', [])}; return ['bgi-dataset.json', JSON.stringify(o, null, 1), 'application/json']; }
  const T = {
    states: [['id', 'name', 'type', 'head', 'cm', 'party', 'alliance', 'cm_since', 'seats', 'last_election', 'next_due', 'verification', 'sources'], ...B.states.map(s => [s.id, s.n, s.t, s.head, s.cm, s.party, s.alliance, s.cmSince, s.seats, s.last, s.next, s.vs, s.src.join(' ')])],
    union: [['id', 'name', 'rank', 'portfolios', 'status', 'left', 'verification', 'sources'], ...UNION.map(m => [m.id, m.name, RANK[m.rank], m.port, m.st, m.left, m.vs, m.src.join(' ')])],
    ministries: [['ministry', 'be_2026_27_rs_crore'], ...B.union_budget.ministries],
    opps: [['id', 'title', 'unit', 'jurisdiction', 'score', 'class', 'confidence', 'risk', 'sources'], ...scored().map(o => [o.id, o.t, o.unit, govName(o.gov), o.score.toFixed(1), classify(o)[0], o.conf, o.risk, o.src.join(' ')])],
    sources: [['id', 'title', 'publisher', 'url', 'type', 'date'], ...B.sources.map(s => [s.id, s.t, s.pub, s.url, s.typ, s.date])]
  };
  return ['bgi-' + k + '.csv', csv(T[k]), 'text/csv'];
}

/* ---------- router ---------- */
function route() {
  const h = (location.hash || '#overview').slice(1);
  let html, nav = h;
  try {
    if (h.startsWith('state-')) { html = V.state(h.slice(6)); nav = 'states'; }
    else if (h.startsWith('opp-')) { html = V.opp(h.slice(4)); nav = 'opps'; }
    else if (NOTBUILT[h]) html = head(crumb(esc(NOTBUILT[h][0])), esc(NOTBUILT[h][0]), '') + empty('Not built in Phase 1', esc(NOTBUILT[h][1]));
    else if (V[h]) html = V[h]();
    else { html = V.overview(); nav = 'overview'; }
  } catch (e) { html = `<div class="warn">This view failed to render: ${esc(e.message)}</div>`; console.error(e); }
  renderNav(nav);
  $('#main').innerHTML = html; $('#main').scrollTop = 0;
  drawMap($('#ovmap'), 'party'); drawMap($('#bigmap'), store.get('mapmode', 'party'));
  if (h === 'finance') { lineChart($('#fdfig'), B.union_budget.fdSeries.years, B.union_budget.fdSeries.pct, '%', true); lineChart($('#expfig'), B.union_budget.expSeries.years, B.union_budget.expSeries.lakhCr, ''); }
  if (h === 'money') drawSankey();
  if (h === 'ministers' && store.get('smq', '')) filterRows('#mintable', store.get('smq', ''));
  if (h === 'lines' && store.get('slq', '')) filterRows('.sltable', store.get('slq', ''));
  const ss = $('#stsort'); if (ss) ss.value = store.get('stsort', 'priority');
  $('#app').classList.remove('navopen');
}

/* ---------- events ---------- */
function filterRows(tableSel, q) { document.querySelectorAll(tableSel + ' tbody tr').forEach(tr => tr.style.display = tr.dataset.f.includes(q.toLowerCase()) ? '' : 'none'); }
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (!t) { if (e.target.id === 'dlg') closeDlg(); return; }
  const d = t.dataset;
  if (d.go) location.hash = d.go;
  else if (d.close !== undefined) closeDlg();
  else if (d.mapmode) { store.set('mapmode', d.mapmode); route(); }
  else if (d.sttab) { store.set('sttab', d.sttab); $('#main').innerHTML = V.state(d.st, d.sttab); }
  else if (d.unf) { store.set('unfilter', d.unf); route(); }
  else if (d.schf) { store.set('schf', d.schf); route(); }
  else if (d.slsec) { store.set('slsec', d.slsec); route(); }
  else if (d.unit) { store.set('oppunit', d.unit); route(); }
  else if (d.wreset !== undefined) { store.set('weights', B.weightsDefault.map(w => w[1])); route(); }
  else if (d.minshow !== undefined) { store.set('minshow', store.get('minshow', 20) > 20 ? 20 : 999); route(); }
  else if (d.watch) { const w = store.get('watch', []); const i = w.indexOf(d.watch); i < 0 ? w.push(d.watch) : w.splice(i, 1); store.set('watch', w); t.classList.toggle('on'); t.textContent = i < 0 ? 'Following' : 'Follow'; if (location.hash === '#watch') route(); }
  else if (d.brief) { const txt = brief(d.brief); openDlg(`<h2>Generated brief</h2><p class="note">Assembled from verified records only. Review and edit before sharing.</p><pre class="brief">${esc(txt)}</pre><div class="row"><button class="btn pri" id="cpb">Copy</button><button class="btn" data-close>Close</button></div>`); $('#cpb').onclick = () => copy(txt); }
  else if (d.crmdel) { store.set('crm', store.get('crm', []).filter(x => x.id !== d.crmdel)); route(); }
  else if (d.ask) { store.set('askq', d.ask); route(); }
  else if (d.prio !== undefined) { const v = $('#prio').value.toUpperCase().split(/[^A-Z]+/).filter(x => STATE[x]); store.set('priority', v); toast('Priority order saved: ' + v.length + ' states'); }
  else if (d.prioreset !== undefined) { store.set('priority', PRIORITY_DEFAULT); route(); }
  else if (d.exp) { const [n, txt, type] = exportData(d.exp, $('#incpriv')?.checked); d.how === 'dl' ? download(n, txt, type) : copy(txt); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'stfilter') filterRows('#sttable', t.value);
  if (t.id === 'smq') { store.set('smq', t.value); filterRows('#mintable', t.value); }
  if (t.id === 'unq') filterRows('#untable', t.value);
  if (t.id === 'slq') { store.set('slq', t.value); filterRows('.sltable', t.value); }
  if (t.dataset.w) { const w = weights(); w[+t.dataset.w] = +t.value; store.set('weights', w); $('#wv' + t.dataset.w).textContent = t.value; $('#wt').textContent = w.reduce((a, b) => a + b, 0); clearTimeout(window.__wt); window.__wt = setTimeout(route, 250); }
  if (t.id === 'minq') { store.set('minq', t.value); clearTimeout(window.__mq); window.__mq = setTimeout(() => { route(); const m = $('#minq'); m.focus(); m.setSelectionRange(m.value.length, m.value.length); }, 400); }
  if (t.id === 'q') liveSearch(t.value);
});
document.addEventListener('change', e => { if (e.target.id === 'stsort') { store.set('stsort', e.target.value); route(); } });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'askf') { store.set('askq', $('#askq').value); route(); }
  if (e.target.id === 'crmform') { const f = new FormData(e.target), c = store.get('crm', []); c.push({id: 'c' + Date.now(), name: f.get('name'), role: f.get('role'), link: f.get('link'), notes: f.get('notes'), due: f.get('due'), at: new Date().toLocaleString('en-IN')}); store.set('crm', c); route(); toast('Saved in this browser'); }
});
let sel = -1;
function liveSearch(q) {
  const box = $('#sres'), hits = q.trim().length > 1 ? search(q).slice(0, 12) : [];
  sel = -1;
  box.innerHTML = hits.map(r => `<a href="${r.h}">${esc(r.t)} <small>· ${esc(r.k)} · ${esc(r.s)}</small></a>`).join('') + (q.trim().length > 1 ? `<a href="#ask" data-askall="${esc(q)}"><small>Open full results in Ask the data</small></a>` : '');
  box.classList.toggle('on', q.trim().length > 1);
}
$('#sres').addEventListener('click', e => { const a = e.target.closest('a'); if (a?.dataset.askall) store.set('askq', a.dataset.askall); $('#sres').classList.remove('on'); $('#q').value = ''; });
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
  if (e.key === 'Escape') { closeDlg(); $('#sres').classList.remove('on'); }
  if (document.activeElement.id === 'q' && /ArrowDown|ArrowUp|Enter/.test(e.key)) {
    const items = [...document.querySelectorAll('#sres a')]; if (!items.length) return;
    if (e.key === 'Enter') { e.preventDefault(); (items[sel] || items[0]).click(); location.hash = (items[sel] || items[0]).getAttribute('href'); return; }
    e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((a, i) => a.classList.toggle('act', i === sel));
  }
});
$('#burger').addEventListener('click', () => { if (innerWidth <= 760) $('#app').classList.toggle('navopen'); else { $('#app').classList.toggle('collapsed'); store.set('collapsed', $('#app').classList.contains('collapsed')); } });
if (store.get('collapsed', false)) $('#app').classList.add('collapsed');
$('#fresh').textContent = `Baseline ${B.meta.baseline} · last refresh ${B.meta.lastRefresh} (manual)`;
window.addEventListener('hashchange', route);
window.BGI_APP = {checks, coverageRows, scored, search, exportData};
route();
}
