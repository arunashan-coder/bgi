/* Bharat Governance Intelligence - verified dataset, Phase 1
   Research baseline: 6 December 2026. Every record carries src (source ids) and vs (verification status).
   vs codes: P = verified from primary official source; X = cross-verified (2+ independent sources);
             O = official but potentially outdated; S = secondary source only; D = derived/calculated;
             R = reference value from historical record, pending primary re-check; C = conflicting information.
   This file is generated-by-hand for Phase 1 and is the input to scripts/build_json.py. */
window.BGI = {
meta: {
  version: "0.3.0-phase3",
  baseline: "2026-12-06",
  lastRefresh: "2026-12-28",
  refreshMode: "manual research session (no scheduled ingestion is running)",
  vsLabels: {P:"Primary official", X:"Cross-verified", O:"Official, possibly outdated", S:"Secondary only", D:"Derived", R:"Reference, re-check pending", C:"Conflicting"}
},

sources: [
 {id:"S01",t:"Council of Ministers list (Assets and Liabilities 2025-26 page, last updated 16.09.2026)",pub:"PMO / pmindia.gov.in",url:"https://www.pmindia.gov.in/?p=16858830",typ:"primary",note:"Does not yet reflect July and October 2026 resignations"},
 {id:"S02",t:"Press Communique: Education Ministry assigned to Pralhad Joshi",pub:"President's Secretariat",url:"https://presidentofindia.nic.in/press_releases/press-communique-35",typ:"primary",date:"2026-07-25"},
 {id:"S03",t:"Murugan becomes third MoS since June to quit Union council",pub:"Business Standard",url:"https://www.business-standard.com/politics/murugan-becomes-third-mos-since-june-to-quit-union-council-of-ministers-126101301188_1.html",typ:"secondary",date:"2026-10-13"},
 {id:"S04",t:"Dr L. Murugan resigns as Minister of State, Rajya Sabha member",pub:"All India Radio News",url:"https://newsonair.gov.in/dr-l-murugan-resigns-as-minister-of-state-rajya-sabha-member/",typ:"official-media",date:"2026-10-13"},
 {id:"S05",t:"Press Communique: Governor and LG appointments, 5 March 2026",pub:"President's Secretariat",url:"https://presidentofindia.nic.in/press_releases/press-communique-32",typ:"primary",date:"2026-03-05"},
 {id:"S06",t:"President appoints nine new Governors and LGs (full list)",pub:"DeshGujarat",url:"https://deshgujarat.com/2026/03/06/president-appoints-nine-new-governors-and-lieutenant-governors/",typ:"secondary",date:"2026-03-06"},
 {id:"S07",t:"Governor appointments of 12 October 2026",pub:"The Logical Indian",url:"https://thelogicalindian.com/president-new-governors-list-130178/",typ:"secondary",date:"2026-10-12"},
 {id:"S08",t:"List of current Indian chief ministers",pub:"Wikipedia",url:"https://en.wikipedia.org/wiki/List_of_current_Indian_chief_ministers",typ:"secondary",note:"Used only with cross-checks"},
 {id:"S09",t:"List of current Indian governors",pub:"Wikipedia",url:"https://en.wikipedia.org/wiki/List_of_current_Indian_governors",typ:"secondary",note:"Stale for October 2026 changes"},
 {id:"S10",t:"Final results of 2026 Assembly elections: party-wise tally",pub:"NewsX",url:"https://www.newsx.com/elections/assembly-election-final-results-of-tamil-nadu-west-bengal-kerala-assam-puducherry-check-party-wise-seat-tally-across-states-212005/",typ:"secondary",date:"2026-05-05",note:"Partial tallies only"},
 {id:"S11",t:"Vijay wins trust vote with 144 MLAs",pub:"Outlook",url:"https://www.outlookindia.com/national/vijay-wins-trust-vote-with-144-mlas-tvk-secures-majority-in-tamil-nadu",typ:"secondary",date:"2026-05-13"},
 {id:"S12",t:"BJP's Samrat Choudhary sworn in as Bihar CM",pub:"Business Today",url:"https://www.businesstoday.in/india/story/bihar-politics-samrat-chaudhary-becomes-bihars-first-bjp-cm-brijendra-prasad-yadav-vijay-kumar-chaudhary-join-him-as-deputy-cms-525665-2026-04-15",typ:"secondary",date:"2026-04-15"},
 {id:"S13",t:"D K Shivakumar sworn in as Karnataka Chief Minister",pub:"All India Radio News",url:"https://newsonair.gov.in/d-k-shivakumar-sworn-in-as-karnataka-chief-minister/",typ:"official-media",date:"2026-06-03"},
 {id:"S14",t:"Kerala officially renamed Keralam (Act No. 18 of 2026, in force 25 Aug 2026)",pub:"The News Minute",url:"https://www.thenewsminute.com/kerala/kerala-is-now-officially-keralam-as-union-govt-notifies-name-change",typ:"secondary",date:"2026-08-26"},
 {id:"S15",t:"Union Budget 2026-27 Analysis",pub:"PRS Legislative Research",url:"https://prsindia.org/files/budget/budget_parliament/2026/Union_Budget_Analysis-2026-27.pdf",typ:"research",date:"2026-02-01"},
 {id:"S16",t:"Budget 2026: ministry-wise allocations, full list",pub:"India TV",url:"https://www.indiatvnews.com/business/budget/budget-2026-which-ministry-tops-list-with-highest-allocation-which-ministry-gets-lowest-check-full-list-2026-02-01-1028491",typ:"secondary",date:"2026-02-01"},
 {id:"S17",t:"Union Budget 2026-27: Growth and Structural Transformation (expenditure series)",pub:"ICAI CA Journal",url:"https://cajournal.icai.org/article-details/union-budget-2026-27-growth-and-structural-transformation",typ:"secondary"},
 {id:"S18",t:"Handbook of Statistics, Table 237: Fiscal indicators of the Central Government",pub:"Reserve Bank of India",url:"https://rbi.org.in/SCRIPTS/PublicationsView.aspx?id=24062",typ:"primary",date:"2026-07-31"},
 {id:"S19",t:"India's Union FY27 Budget (interest payments INR 14.04 trillion)",pub:"Continuum Economics",url:"https://continuumeconomics.com/a/361be221/indias-union-fy27-budget-a-pragmatic-blueprint-that-prioritises-stability-over-stimulus",typ:"secondary"},
 {id:"S20",t:"Union Budget 2026: Behind the math (net tax Rs 28.66 lakh crore)",pub:"Business Today",url:"https://www.businesstoday.in/union-budget/news/story/union-budget-2026-behind-the-math-in-numbers-513956-2026-02-01",typ:"secondary",date:"2026-02-01"},
 {id:"S21",t:"Maharashtra Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/maharashtra-budget-analysis-2026-27",typ:"research"},
 {id:"S22",t:"Gujarat Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/gujarat-budget-analysis-2026-27",typ:"research"},
 {id:"S23",t:"Karnataka Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/karnataka-budget-analysis-2026-27",typ:"research"},
 {id:"S24",t:"Telangana Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/telangana-budget-analysis-2026-27",typ:"research"},
 {id:"S25",t:"Tamil Nadu Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/tamil-nadu-budget-analysis-2026-27",typ:"research"},
 {id:"S26",t:"Manisha Patankar-Mhaiskar appointed Maharashtra Chief Secretary",pub:"Drishti IAS (state PCS)",url:"https://www.drishtiias.com/state-pcs-current-affairs/maharashtras-second-woman-chief-secretary",typ:"secondary",date:"2026-12-03"},
 {id:"S27",t:"Maharashtra transfers senior IAS officers; Kushwah to MIDC",pub:"ThePrint (PTI)",url:"https://theprint.in/india/maharashtra-govt-transfers-senior-ias-officers-mudgal-moved-to-cidco-kushwaha-to-midc/2961722/",typ:"secondary",date:"2026-06-19"},
 {id:"S28",t:"Maharashtra Maritime Board clears Dighi shipbuilding cluster (board meeting attendees)",pub:"Swarajya",url:"https://swarajyamag.com/news-brief/maharashtra-maritime-board-clears-dighi-shipbuilding-cluster-mandwa-jetty-upgrade-sets-tender-rules-for-mumbai-water-metro",typ:"secondary",date:"2026-08-13"},
 {id:"S29",t:"Maharashtra govt's logistics policy focuses on infra development and job creation",pub:"ThePrint (PTI)",url:"https://theprint.in/india/maharashtra-govts-logistics-policy-focuses-on-infra-development-and-job-creation/2212645",typ:"secondary",date:"2024-08-07"},
 {id:"S30",t:"Maharashtra Government Approves Logistics Policy 2024 (regional hubs)",pub:"Adda247 Current Affairs",url:"https://currentaffairs.adda247.com/maharashtra-government-approves-logistics-policy-2024/",typ:"secondary"},
 {id:"S31",t:"Maharashtra Council of Ministers (portfolio table, update 31 Jan 2026)",pub:"Bharatpedia",url:"https://en.bharatpedia.org/wiki/Maharashtra_Council_of_Ministers",typ:"secondary",note:"Uncited tables; treat as unverified until checked against GAD notification"},
 {id:"S32",t:"Sunetra Pawar given excise and sports portfolios, Fadnavis gets finance",pub:"Scroll",url:"https://scroll.in/latest/1090406/scroll_in",typ:"secondary",date:"2026-01-31"},
 {id:"S33",t:"Delimitation bill: how numbers are in favour of Modi government",pub:"Deccan Herald",url:"https://www.deccanherald.com/india/delimitation-bill-how-numbers-are-in-favour-of-modi-government-4235601",typ:"secondary",date:"2026-11"},
 {id:"S34",t:"Rajya Sabha numbers game: NDA at 152 after Nathwani's Jharkhand win",pub:"India TV",url:"https://www.indiatvnews.com/news/india/rajya-sabha-numbers-game-nda-inches-closer-to-two-thirds-majority-after-nathwani-s-jharkhand-win-2026-06-18-1045364",typ:"secondary",date:"2026-06-18"},
 {id:"S35",t:"Skill ministry's Budget allocation sees sharp rise to Rs 9,886 cr",pub:"Devdiscourse (PTI)",url:"https://www.devdiscourse.com/article/science-environment/3789522-skill-ministrys-budget-allocation-sees-sharp-rise-to-rs-9886-cr",typ:"secondary",date:"2026-02-01"},
 {id:"S36",t:"Rs 616.88 cr allocated for Sagarmala, Rs 1,000 cr for Maritime Development Fund",pub:"Projects Today",url:"https://www.projectstoday.com/News/Rs-61688-cr-allocated-for-Sagarmala-Rs-1000-cr-for-Maritime-Development-Fund-in-Union-Budget",typ:"secondary",date:"2026-02-03"},
 {id:"S37",t:"Summary of Union Budget 2026-27",pub:"Press Information Bureau",url:"https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc202621776101.pdf",typ:"primary",date:"2026-02-01"},
 {id:"S38",t:"India's Budget 2026-27, Part A (waterways, coastal cargo)",pub:"Adda247 Current Affairs",url:"https://currentaffairs.adda247.com/part-a-indias-budget-2026-27/",typ:"secondary"},
 {id:"S39",t:"Budget 2026-27: Highlights on Skilling, Employment and Education",pub:"National Skills Network",url:"https://nationalskillsnetwork.in/budget-2026-27-highlights-skill-education/",typ:"secondary",date:"2026-02-01"},
 {id:"S40",t:"Minister Nitesh Rane calls for single-window clearance for Maritime Board projects",pub:"Free Press Journal",url:"https://www.freepressjournal.in/amp/mumbai/minister-nitesh-rane-calls-for-single-window-clearance-for-maritime-board-projects",typ:"secondary"},
 {id:"S41",t:"Bihar Chief Minister Nitish Kumar takes oath as Rajya Sabha member (VP C.P. Radhakrishnan administers)",pub:"All India Radio News",url:"https://newsonair.gov.in/bihar-chief-minister-nitish-kumar-takes-oath-as-rajya-sabha-member/",typ:"official-media",date:"2026-04-10"},
 {id:"S42",t:"Pralhad Joshi gets education charge as President accepts Pradhan's resignation",pub:"Business Standard",url:"https://www.business-standard.com/india-news/president-accepts-pradhan-s-resignation-joshi-gets-education-charge-126072500979_1.html",typ:"secondary",date:"2026-07-25"},
 {id:"S43",t:"Ministry of Education: Yuva Shakti Driven Budget 2026-27",pub:"Ministry of Education",url:"https://www.education.gov.in/sites/upload_files/mhrd/files/Yuva_Shakti_Driven_Budget_2026.pdf",typ:"primary"},
 {id:"S44",t:"Assembly Elections 2026 results: BJP sweeps Bengal, retains Assam, TVK stuns TN, UDF in Kerala, NDA in Puducherry",pub:"India TV",url:"https://www.indiatvnews.com/news/india/assembly-election-results-2026-bjp-sweeps-bengal-retains-power-in-assam-tvk-stuns-tamil-nadu-udf-in-kerala-and-nda-in-puducherry-2026-05-04-1039928",typ:"secondary",date:"2026-05-04"},
 {id:"S45",t:"DK Shivakumar takes oath (attended by Kerala CM V D Satheesan; LoP Rahul Gandhi)",pub:"Kerala Kaumudi / Outlook",url:"https://keralakaumudi.com/en/india/general/d-k-shivakumar-sworn-in-chief-minister-of-karnataka-g-parameshwara-is-deputy-cm-1757959-amp",typ:"secondary",date:"2026-06-03"},
 {id:"S46",t:"Sunetra Pawar becomes Maharashtra's first woman Deputy CM (Ajit Pawar died 28 Jan 2026)",pub:"Business Today",url:"https://www.businesstoday.in/india/story/sunetra-pawar-becomes-maharashtras-first-woman-deputy-cm-takes-oath-amid-chants-for-ajit-pawar-513820-2026-01-31",typ:"secondary",date:"2026-01-31"},
 {id:"S47",t:"Maharashtra Budget 2026-27 key figures (outlay, deficits, debt)",pub:"Drishti IAS (state PCS)",url:"https://www.drishtiias.com/state-pcs-current-affairs/maharashtra-budget-2026-27/print_manually",typ:"secondary",date:"2026-03-09"},
 {id:"S48",t:"Nitish Kumar takes oath as RS member; J P Nadda Leader of the House",pub:"The Hitavada",url:"https://www.thehitavada.com/Encyc/2026/4/11/nitish-takes-oath-as-rs-member.html",typ:"secondary",date:"2026-04-11"},
 {id:"S49",t:"Telangana Budget: CM Overseas Employment Programme",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/telangana-budget-analysis-2026-27",typ:"research"},
 {id:"S50",t:"State Finances 2026-27 (aggregate all-state figures)",pub:"PRS Legislative Research",url:"https://prsindia.org/files/budget/SOSF_2026-27.pdf",typ:"research",date:"2026-11"},
 {id:"S51",t:"Electoral calendar and assembly strengths (historical record)",pub:"Election Commission of India (to be re-checked)",url:"https://www.eci.gov.in/",typ:"reference",note:"Election dates and house strengths entered from historical record; scheduled for primary re-check"},
 {id:"S52",t:"ECI results May 2026: Assam party-wise",pub:"Election Commission of India",url:"https://results.eci.gov.in/ResultAcGenMay2026/partywiseresult-S03.htm",typ:"primary",date:"2026-05-04"},
 {id:"S53",t:"ECI results May 2026: West Bengal party-wise",pub:"Election Commission of India",url:"https://results.eci.gov.in/ResultAcGenMay2026/partywiseresult-S25.htm",typ:"primary",date:"2026-05-04"},
 {id:"S54",t:"ECI results May 2026: Keralam party-wise",pub:"Election Commission of India",url:"https://results.eci.gov.in/ResultAcGenMay2026/partywiseresult-S11.htm",typ:"primary",date:"2026-05-04"},
 {id:"S55",t:"ECI results May 2026: Puducherry party-wise",pub:"Election Commission of India",url:"https://results.eci.gov.in/ResultAcGenMay2026/partywiseresult-U07.htm",typ:"primary",date:"2026-05-04"},
 {id:"S56",t:"ECI results November 2024: Maharashtra party-wise",pub:"Election Commission of India",url:"https://results.eci.gov.in/ResultAcGenNov2024/partywiseresult-S13.htm",typ:"primary",date:"2024-11-23"},
 {id:"S57",t:"ECI results November 2025: Bihar party-wise",pub:"Election Commission of India",url:"https://results.eci.gov.in/ResultAcGenNov2025",typ:"primary",date:"2025-11-14"},
 {id:"S58",t:"Constitution (132nd Amendment) Bill passed in Rajya Sabha, 177 to 65; needs ratification by half the states",pub:"Patrika / Business Today",url:"https://www.patrika.com/en/national-news/delimitation-bill-passes-rajya-sabha-women-reservation-constitution-amendment-177-votes-21117508",typ:"secondary",date:"2026-12-03"},
 {id:"S59",t:"President relieves L Murugan of MoS duties with effect from 15 Oct (gazette)",pub:"ThePrint (PTI)",url:"https://theprint.in/india/president-murmu-relieves-l-murugan-of-mos-duties-after-resignation/3116017/",typ:"secondary",date:"2026-12-02"},
 {id:"S60",t:"Modi cabinet reshuffle expected before December 15 (report, unconfirmed)",pub:"News Minimalist (aggregator)",url:"https://newsminimalist.com/articles/modi-cabinet-reshuffle-expected-before-december-15-with-new-ministers-ce7a23e6",typ:"secondary",date:"2026-12-04",note:"Speculative; recorded only as a watch item"},
 {id:"S61",t:"Gujarat appoints Manoj Kumar Das as Chief Secretary; retires 20 Dec 2026",pub:"DeshGujarat",url:"https://deshgujarat.com/2025/10/28/gujarat-govt-appoints-manoj-kumar-das-as-new-chief-secretary",typ:"secondary",date:"2025-10-28"},
 {id:"S62",t:"Sanjay Jaju takes charge as Telangana Chief Secretary; to serve till Feb 2029",pub:"Siasat / Telangana Today",url:"https://www.siasat.com/sanjay-jaju-officially-takes-charge-as-new-chief-secretary-3498972/amp/",typ:"secondary",date:"2026-06-30"},
 {id:"S63",t:"AP Chief Secretary G Sai Prasad gets further extension to 31 May 2027",pub:"Elets eGov",url:"https://egov.eletsonline.com/2026/10/andhra-pradesh-chief-secretary-g-sai-prasad-gets-six-month-extension/",typ:"secondary",date:"2026-10"},
 {id:"S64",t:"Tamil Nadu seeks a new Chief Secretary; M Sai Kumar extended to 28 Feb",pub:"South First",url:"https://thesouthfirst.com/tamilnadu/tamil-nadu-seeks-a-new-chief-secretary-three-senior-ias-officers-in-the-race/",typ:"secondary",date:"2026-09-21"},
 {id:"S65",t:"Karnataka Chief Secretary Shalini Rajneesh calls for AI-driven welfare delivery",pub:"Indian Masterminds",url:"https://indianmasterminds.com/news/karnataka-ai-based-welfare-delivery-shalini-rajneesh-252903/",typ:"secondary",date:"2026-11-24"},
 {id:"S66",t:"Bishwanath Sinha to assume office as Chief Secretary on June 30",pub:"Kerala Kaumudi",url:"https://keralakaumudi.com/en/kerala/general/bishwanath-sinha-state%E2%80%99s-next-chief-secretary-will-assume-office-on-june-30-1770653",typ:"secondary",date:"2026-06"},
 {id:"S67",t:"UP's new Chief Secretary Shashi Prakash Goyal; serves till January 2027",pub:"Drishti IAS",url:"https://www.drishtiias.com/state-pcs-current-affairs/up-s-new-chief-secretary-shashi-prakash-goyal",typ:"secondary",date:"2025-08-01"},
 {id:"S68",t:"Centre extends Haryana Chief Secretary Anurag Rastogi to 31 Dec 2026",pub:"Indian Masterminds",url:"https://indianmasterminds.com/news/haryana-chief-secretary-anurag-rastogi-six-month-extension-december-2026-213985/",typ:"secondary",date:"2026-06-30"},
 {id:"S69",t:"Rajasthan Chief Secretary V Srinivas gets six-month extension to 28 Feb 2027",pub:"The Secretariat",url:"https://thesecretariat.in/article/rajasthan-chief-secretary-v-srinivas-gets-six-month-extension",typ:"secondary",date:"2026-08-20"},
 {id:"S70",t:"Congratulations to Smt. Anu Garg on assuming office of Chief Secretary of Odisha",pub:"Chief Minister's Office, Odisha",url:"https://cm.odisha.gov.in/en/node/416",typ:"primary",date:"2025-12-31"},
 {id:"S71",t:"West Bengal CEO Manoj Kumar Agarwal appointed Chief Secretary",pub:"OrissaPOST (IANS)",url:"https://www.orissapost.com/?p=873963",typ:"secondary",date:"2026-05-11"},
 {id:"S72",t:"Andhra Pradesh Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/andhra-pradesh-budget-analysis-2026-27",typ:"research"},
 {id:"S73",t:"Uttar Pradesh Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/uttar-pradesh-budget-analysis-2026-27",typ:"research"},
 {id:"S74",t:"Rajasthan Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/rajasthan-budget-analysis-2026-27",typ:"research"},
 {id:"S75",t:"Odisha Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/odisha-budget-analysis-2026-27",typ:"research"},
 {id:"S76",t:"Haryana Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/haryana-budget-analysis-2026-27",typ:"research"},
 {id:"S77",t:"Keralam Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/kerala-budget-analysis-2026-27",typ:"research"},
 {id:"S78",t:"West Bengal Budget Analysis 2026-27",pub:"PRS Legislative Research",url:"https://prsindia.org/budgets/states/west-bengal-budget-analysis-2026-27",typ:"research"}
],

/* ---------- National leadership ---------- */
national: [
 {id:"N1",role:"President of India",name:"Droupadi Murmu",since:"2022-07-25",src:["S02","S05"],vs:"P"},
 {id:"N2",role:"Vice President and Chairman, Rajya Sabha",name:"C. P. Radhakrishnan",src:["S41"],vs:"X"},
 {id:"N3",role:"Prime Minister",name:"Narendra Modi",since:"2024-06-09",src:["S01"],vs:"P"},
 {id:"N4",role:"Leader of the House, Rajya Sabha",name:"J. P. Nadda",src:["S48"],vs:"S"},
 {id:"N5",role:"Leader of Opposition, Lok Sabha",name:"Rahul Gandhi",src:["S45"],vs:"S"}
],

parliament: {
 ls:{sanctioned:543,effective:538,asOf:"2026-11-29",src:["S33"],vs:"S",note:"Effective strength reported as 540 (three vacancies) in June 2026 and 538 by late November 2026."},
 rs:{sanctioned:245,effective:244,asOf:"2026-11-29",src:["S33"],vs:"S"},
 blocs:[
  {house:"Rajya Sabha",bloc:"NDA",seats:152,asOf:"2026-06-18",src:["S34"],vs:"S",note:"After June 2026 biennial polls; seven AAP MPs merged with BJP earlier in 2026. November 2026 UP polls may have changed this."},
  {house:"Lok Sabha",bloc:"NDA",seats:293,asOf:"2026-06",src:["S33"],vs:"C",note:"Reports vary between 293 and 313 depending on whether a breakaway group of TMC MPs is counted. Not reconciled."}
 ],
 pending:[{t:"Constitution (132nd Amendment) Bill, 2026 with Delimitation (Second) Bill and UT Laws (Amendment) Second Bill: Lok Sabha ceiling to 850, assembly ceiling to 650, 33% reservation for women after the next delimitation",status:"Passed Lok Sabha 1 Dec (363 to 166) and Rajya Sabha 3 Dec (177 to 65); ratified by 14 states by 10 Dec (Keralam rejected it on 10 Dec); Presidential assent to the Constitution (107th Amendment) Act on 12 Dec 2026 (Gazette)",asOf:"2026-12-12",src:["S58","S505","S506","S508","S519","S520"],vs:"X"},
  {t:"Bills listed for the Winter Session, 21 to 30 Dec 2026: Banking Corporate Governance Reforms Bill; Central, Integrated and Union Territory GST (Amendment) Bills; Delhi Laws (Special Provisions) Second (Amendment) Bill; National Anti-Doping (Amendment) Bill; also the Corporate Laws (Amendment) Bill, introduced in March",status:"Rajya Sabha passed the National Anti-Doping (Amendment) Bill on 23 Dec 2026; Lok Sabha passed the Central, Integrated and Union Territory GST (Amendment) Bills on 24 Dec 2026; other outcomes to be checked after the session ends on 30 Dec",asOf:"2026-12-24",src:["S524","S532","S533"],vs:"S"}]
},

/* ---------- Union Council of Ministers ---------- */
/* r: C = Cabinet, I = MoS (Independent Charge), M = Minister of State. st: serving | resigned */
union: [
 ["Rajnath Singh","C","Defence"],["Amit Shah","C","Home Affairs; Cooperation"],["Nitin Gadkari","C","Road Transport and Highways"],
 ["J. P. Nadda","C","Health and Family Welfare; Chemicals and Fertilizers"],["Shivraj Singh Chouhan","C","Agriculture and Farmers Welfare; Rural Development"],
 ["Nirmala Sitharaman","C","Finance; Corporate Affairs"],["S. Jaishankar","C","External Affairs"],["Manohar Lal","C","Housing and Urban Affairs; Power"],
 ["H. D. Kumaraswamy","C","Heavy Industries; Steel"],["Piyush Goyal","C","Commerce and Industry"],
 ["Dharmendra Pradhan","C","Education","resigned","2026-07-25",["S02","S42"]],
 ["Jitan Ram Manjhi","C","Micro, Small and Medium Enterprises"],["Lalan Singh (Rajiv Ranjan Singh)","C","Panchayati Raj; Fisheries, Animal Husbandry and Dairying"],
 ["Sarbananda Sonowal","C","Ports, Shipping and Waterways"],["Virendra Kumar","C","Social Justice and Empowerment"],["K. Rammohan Naidu","C","Civil Aviation"],
 ["Pralhad Joshi","C","Consumer Affairs, Food and Public Distribution; New and Renewable Energy; Education (additional charge from 25 Jul 2026)",null,null,["S01","S02"]],
 ["Jual Oram","C","Tribal Affairs"],["Giriraj Singh","C","Textiles"],["Ashwini Vaishnaw","C","Railways; Information and Broadcasting; Electronics and IT"],
 ["Jyotiraditya Scindia","C","Communications; Development of North Eastern Region"],["Bhupender Yadav","C","Environment, Forest and Climate Change"],
 ["Gajendra Singh Shekhawat","C","Culture; Tourism"],["Annpurna Devi","C","Women and Child Development"],["Kiren Rijiju","C","Parliamentary Affairs; Minority Affairs"],
 ["Hardeep Singh Puri","C","Petroleum and Natural Gas",null,null,["S01","S03"],"Rajya Sabha term ended November 2026 without renomination; continues as minister (constitutional six-month window applies)."],
 ["Mansukh Mandaviya","C","Labour and Employment; Youth Affairs and Sports"],["G. Kishan Reddy","C","Coal; Mines"],["Chirag Paswan","C","Food Processing Industries"],["C. R. Patil","C","Jal Shakti"],
 ["Rao Inderjit Singh","I","Statistics and Programme Implementation (IC); Planning (IC); MoS Culture"],
 ["Jitendra Singh","I","Science and Technology (IC); Earth Sciences (IC); MoS PMO, Personnel, Atomic Energy, Space"],
 ["Arjun Ram Meghwal","I","Law and Justice (IC); MoS Parliamentary Affairs"],["Prataprao Jadhav","I","Ayush (IC); MoS Health and Family Welfare"],
 ["Jayant Chaudhary","I","Skill Development and Entrepreneurship (IC); MoS Education"],
 ["Jitin Prasada","M","Commerce and Industry; Electronics and IT"],["Shripad Naik","M","Power; New and Renewable Energy"],
 ["Pankaj Chaudhary","M","Finance",null,null,["S01","S03"],"Also appointed BJP Uttar Pradesh president; continues as minister."],
 ["Krishan Pal","M","Cooperation"],["Ramdas Athawale","M","Social Justice and Empowerment"],["Ram Nath Thakur","M","Agriculture and Farmers Welfare"],
 ["Nityanand Rai","M","Home Affairs"],["Anupriya Patel","M","Health and Family Welfare; Chemicals and Fertilizers"],["V. Somanna","M","Jal Shakti; Railways"],
 ["Chandra Sekhar Pemmasani","M","Rural Development; Communications"],["S. P. Singh Baghel","M","Fisheries, Animal Husbandry and Dairying; Panchayati Raj"],
 ["Shobha Karandlaje","M","MSME; Labour and Employment"],["Kirti Vardhan Singh","M","Environment, Forest and Climate Change; External Affairs"],
 ["B. L. Verma","M","Consumer Affairs, Food and Public Distribution; Social Justice and Empowerment","resigned","2026-11-30",["S518","S03"],"Rajya Sabha term ended November 2026 without renomination; resignation accepted by the President on 30 Nov 2026."],
 ["Shantanu Thakur","M","Ports, Shipping and Waterways"],["Suresh Gopi","M","Petroleum and Natural Gas; Tourism"],
 ["L. Murugan","M","Information and Broadcasting; Parliamentary Affairs","resigned","2026-10-13",["S03","S04"]],
 ["Ajay Tamta","M","Road Transport and Highways"],["Bandi Sanjay Kumar","M","Home Affairs"],["Kamlesh Paswan","M","Rural Development"],
 ["Bhagirath Choudhary","M","Agriculture and Farmers Welfare"],["Satish Chandra Dubey","M","Coal; Mines"],["Sanjay Seth","M","Defence"],
 ["Ravneet Singh Bittu","M","Food Processing Industries; Railways","resigned","2026-07",["S03"]],
 ["Durgadas Uikey","M","Tribal Affairs"],["Raksha Nikhil Khadse","M","Youth Affairs and Sports"],["Sukanta Majumdar","M","Education; Development of North Eastern Region"],
 ["Savitri Thakur","M","Women and Child Development"],["Tokhan Sahu","M","Housing and Urban Affairs"],["Raj Bhushan Choudhary","M","Jal Shakti"],
 ["Bhupathiraju Srinivasa Varma","M","Heavy Industries; Steel"],
 ["Harsh Malhotra","M","Corporate Affairs; Road Transport and Highways",null,null,["S01","S03"],"Also appointed BJP Delhi president; continues as minister."],
 ["Nimuben Bambhaniya","M","Consumer Affairs, Food and Public Distribution"],["Murlidhar Mohol","M","Cooperation; Civil Aviation"],
 ["George Kurian","M","Minority Affairs; Fisheries, Animal Husbandry and Dairying","resigned","2026-06",["S03"]],
 ["Pabitra Margherita","M","External Affairs; Textiles"]
],
unionNote:"Base list from PMO page (S01, updated 16.09.2026), adjusted for resignations confirmed by later sources. Reallocation of portfolios vacated by the four resigned Ministers of State (Kurian, Bittu, Murugan and, on 30 Nov 2026, B. L. Verma, S518) has not been verified. Murugan was formally relieved by gazette notification with effect from 15 Oct 2026 (S59). A wider reshuffle was reported as likely before 15 Dec 2026 (S60, unconfirmed); none had been found in our checks up to 21 Dec 2026.",

/* ---------- States and UTs ---------- */
/* t: S state | UL UT with legislature | UN UT without legislature. depth: deep | finance | foundation */
states: [
 {id:"MH",n:"Maharashtra",t:"S",head:"Jishnu Dev Varma",headSince:"2026-03-10",cm:"Devendra Fadnavis",party:"BJP",alliance:"NDA (Mahayuti)",cmSince:"2024-12-05",dcm:["Eknath Shinde (Shiv Sena)","Sunetra Pawar (NCP), since 31 Jan 2026"],seats:288,last:"2024-11",next:"2029 (term-based)",depth:"deep",tally:[["BJP",132],["SHS",57],["NCP",41],["SHS(UBT)",20],["INC",16],["NCP(SP)",10],["SP",2],["Others and IND",10]],tallyNote:"Election-time result (ECI). Baramati fell vacant after Ajit Pawar's death in Jan 2026; Sunetra Pawar won the by-election (result 4 May 2026).",src:["S05","S06","S08","S46","S56","S515"],vs:"X"},
 {id:"GJ",n:"Gujarat",t:"S",head:"Acharya Devvrat",cm:"Bhupendra Patel",party:"BJP",alliance:"NDA",cmSince:"2021-09-13",dcm:["Harsh Sanghavi, since 17 Oct 2025"],seats:182,last:"2022-12",next:"late 2027 (term-based)",depth:"finance",src:["S08","S09","S22"],vs:"S"},
 {id:"TG",n:"Telangana",t:"S",head:"Shiv Pratap Shukla",headSince:"2026-03-11",cm:"A. Revanth Reddy",party:"INC",alliance:"INDIA",cmSince:"2023-12-07",dcm:["Mallu Bhatti Vikramarka"],seats:119,last:"2023-11",next:"late 2028 (term-based)",depth:"finance",src:["S05","S08","S24"],vs:"X"},
 {id:"AP",n:"Andhra Pradesh",t:"S",head:"S. Abdul Nazeer",cm:"N. Chandrababu Naidu",party:"TDP",alliance:"NDA",cmSince:"2024-06-12",dcm:["Pawan Kalyan (JSP)"],seats:175,last:"2024-05",next:"2029 (term-based)",depth:"finance",src:["S08","S09"],vs:"S"},
 {id:"TN",n:"Tamil Nadu",t:"S",head:"R. V. Arlekar",headSince:"2026-10 (transferred from Keralam)",cm:"C. Joseph Vijay",party:"TVK",alliance:"TVK-led coalition (INC, CPI, CPI(M), VCK, IUML support)",cmSince:"2026-05-10",seats:234,last:"2026-04",next:"2031 (term-based)",depth:"finance",tally:[["TVK",108],["DMK",59],["AIADMK",47],["INC",5],["VCK",2],["CPI",2],["CPI(M)",2]],tallyNote:"Partial tally from S10; remaining seats not itemised. Government won the confidence vote with 144 votes on 13 May 2026.",src:["S07","S10","S11","S25"],vs:"X"},
 {id:"KA",n:"Karnataka",t:"S",head:"Sudha Yadav",headSince:"Appointed 12 Oct 2026 (assumption of charge not verified)",cm:"D. K. Shivakumar",party:"INC",alliance:"INDIA",cmSince:"2026-06-03",dcm:["G. Parameshwara"],seats:224,last:"2023-05",next:"mid 2028 (term-based)",depth:"finance",src:["S07","S13","S23"],vs:"X"},
 {id:"KL",n:"Keralam",aka:"Kerala (renamed 25 Aug 2026)",t:"S",head:"Om Prakash Mathur",headSince:"Appointed 12 Oct 2026",cm:"V. D. Satheesan",party:"INC",alliance:"UDF",cmSince:"2026-05-18",seats:140,last:"2026-04",next:"2031 (term-based)",depth:"finance",tally:[["INC",63],["CPI(M)",26],["IUML",22],["CPI",8],["KEC",7],["RSP",3],["BJP",3],["RJD",1],["RMPOI",1],["KEC(J)",1],["CMPKSC",1],["IND",4]],tallyNote:"Election-time result (ECI), all 140 seats. Front totals reported as UDF 89, LDF 35.",src:["S07","S08","S54","S14","S45"],vs:"P"},
 {id:"UP",n:"Uttar Pradesh",t:"S",head:"Anandiben Patel",cm:"Yogi Adityanath",party:"BJP",alliance:"NDA",cmSince:"2017-03-19",dcm:["Keshav Prasad Maurya","Brajesh Pathak"],seats:403,last:"2022-02",next:"early 2027 (term-based)",depth:"finance",note:"Council of Ministers at constitutional maximum of 60 after May 2026 expansion.",src:["S08","S09"],vs:"S"},
 {id:"HR",n:"Haryana",t:"S",head:"Ashim Kumar Ghosh",cm:"Nayab Singh Saini",party:"BJP",alliance:"NDA",cmSince:"2024-03-12",seats:90,last:"2024-10",next:"2029 (term-based)",depth:"finance",src:["S08","S09"],vs:"S"},
 {id:"RJ",n:"Rajasthan",t:"S",head:"Haribhau Bagade",cm:"Bhajan Lal Sharma",party:"BJP",alliance:"NDA",cmSince:"2023-12-15",dcm:["Diya Kumari","Prem Chand Bairwa"],seats:200,last:"2023-11",next:"late 2028 (term-based)",depth:"finance",src:["S08","S09"],vs:"S"},
 {id:"OD",n:"Odisha",t:"S",head:"Braj Mohan Ram",headSince:"Appointed 12 Oct 2026",cm:"Mohan Charan Majhi",party:"BJP",alliance:"NDA",cmSince:"2024-06-12",dcm:["Kanak Vardhan Singh Deo","Pravati Parida"],seats:147,last:"2024-05",next:"2029 (term-based)",depth:"finance",src:["S07","S08"],vs:"S"},
 {id:"WB",n:"West Bengal",t:"S",head:"R. N. Ravi",headSince:"2026-03-12",cm:"Suvendu Adhikari",party:"BJP",alliance:"NDA",cmSince:"2026-05-09",seats:294,last:"2026-04",next:"2031 (term-based)",depth:"finance",tally:[["BJP",207],["AITC",80],["INC",2],["AJUP",2],["CPI(M)",1],["AISF",1]],tallyNote:"Election-time result (ECI). ECI shows 293 of 294 seats; one seat is not in the result. Later by-elections and defections not applied.",src:["S05","S08","S53","S44"],vs:"X"},
 {id:"AR",n:"Arunachal Pradesh",t:"S",head:"K. T. Parnaik",cm:"Pema Khandu",party:"BJP",alliance:"NDA",cmSince:"2016-07-17",dcm:["Chowna Mein"],seats:60,last:"2024-04",next:"2029 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"AS",n:"Assam",t:"S",head:"Lakshman Prasad Acharya",cm:"Himanta Biswa Sarma",party:"BJP",alliance:"NDA",cmSince:"2021-05-10",seats:126,last:"2026-04",next:"2031 (term-based)",depth:"foundation",tally:[["BJP",82],["INC",19],["BPF",10],["AGP",10],["AIUDF",2],["Raijor Dal",2],["AITC",1]],tallyNote:"Election-time result (ECI), all 126 seats. NDA (BJP, AGP, BPF) 102. The earlier secondary-source conflict is resolved.",src:["S08","S52","S44"],vs:"P"},
 {id:"BR",n:"Bihar",t:"S",head:"Syed Ata Hasnain",headSince:"2026-03-14",cm:"Samrat Choudhary",party:"BJP",alliance:"NDA",cmSince:"2026-04-15",dcm:["Bijendra Prasad Yadav (JD(U))","Vijay Kumar Chaudhary (JD(U))"],seats:243,last:"2025-11",next:"2030 (term-based)",depth:"foundation",tally:[["BJP",89],["JD(U)",85],["RJD",25],["LJP(RV)",19],["INC",6],["AIMIM",5],["HAM(S)",5],["Others",9]],tallyNote:"Election-time result (ECI). NDA 202.",note:"Nitish Kumar resigned as CM after taking Rajya Sabha oath on 10 Apr 2026.",src:["S06","S12","S41","S57"],vs:"X"},
 {id:"CG",n:"Chhattisgarh",t:"S",head:"Ramen Deka",cm:"Vishnu Deo Sai",party:"BJP",alliance:"NDA",cmSince:"2023-12-13",dcm:["Arun Sao","Vijay Sharma"],seats:90,last:"2023-11",next:"late 2028 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"GA",n:"Goa",t:"S",head:"Ashok Gajapathi Raju",cm:"Pramod Sawant",party:"BJP",alliance:"NDA",cmSince:"2019-03-19",seats:40,last:"2022-02",next:"early 2027 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"HP",n:"Himachal Pradesh",t:"S",head:"Kavinder Gupta",headSince:"2026-03-10",cm:"Sukhvinder Singh Sukhu",party:"INC",alliance:"INDIA",cmSince:"2022-12-11",dcm:["Mukesh Agnihotri"],seats:68,last:"2022-11",next:"late 2027 (term-based)",depth:"foundation",src:["S06","S08"],vs:"X"},
 {id:"JH",n:"Jharkhand",t:"S",head:"Santosh Kumar Gangwar",cm:"Hemant Soren",party:"JMM",alliance:"INDIA",cmSince:"2024-07-04",seats:81,last:"2024-11",next:"2029 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"MP",n:"Madhya Pradesh",t:"S",head:"Mangubhai Patel",cm:"Mohan Yadav",party:"BJP",alliance:"NDA",cmSince:"2023-12-13",dcm:["Rajendra Shukla","Jagdish Devda"],seats:230,last:"2023-11",next:"late 2028 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"MN",n:"Manipur",t:"S",head:"Ajay Kumar Bhalla",cm:"Yumnam Khemchand Singh",party:"BJP",alliance:"NDA",cmSince:"2026-02-04",dcm:["Nemcha Kipgen (BJP)","Losii Dikho (NPF)"],seats:60,last:"2022-02",next:"early 2027 (term-based)",depth:"foundation",note:"Popular government restored in February 2026; re-check with Raj Bhavan notification.",src:["S08","S09"],vs:"S"},
 {id:"ML",n:"Meghalaya",t:"S",head:"C. H. Vijayashankar",cm:"Conrad Sangma",party:"NPP",alliance:"NDA (MDA)",cmSince:"2018-03-06",seats:60,last:"2023-02",next:"early 2028 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"MZ",n:"Mizoram",t:"S",head:"V. K. Singh",cm:"Lalduhoma",party:"ZPM",alliance:"None",cmSince:"2023-12-08",seats:40,last:"2023-11",next:"late 2028 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"NL",n:"Nagaland",t:"S",head:"Nand Kishore Yadav",headSince:"2026-03-13",cm:"Neiphiu Rio",party:"NPF",alliance:"NDA (PDA)",cmSince:"2018-03-08",seats:60,last:"2023-02",next:"early 2028 (term-based)",depth:"foundation",src:["S06","S08"],vs:"X"},
 {id:"PB",n:"Punjab",t:"S",head:"Gulab Chand Kataria",cm:"Bhagwant Mann",party:"AAP",alliance:"None",cmSince:"2022-03-16",seats:117,last:"2022-02",next:"early 2027 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"SK",n:"Sikkim",t:"S",head:"Dushyant Gautam",headSince:"Appointed 12 Oct 2026",cm:"Prem Singh Tamang",party:"SKM",alliance:"NDA (NEDA)",cmSince:"2019-05-27",seats:32,last:"2024-04",next:"2029 (term-based)",depth:"foundation",src:["S07","S08"],vs:"S"},
 {id:"TR",n:"Tripura",t:"S",head:"N. Indrasena Reddy",cm:"Manik Saha",party:"BJP",alliance:"NDA",cmSince:"2022-05-15",seats:60,last:"2023-02",next:"early 2028 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"UK",n:"Uttarakhand",t:"S",head:"Dhal Singh Bisen",headSince:"2026-10-19",cm:"Pushkar Singh Dhami",party:"BJP",alliance:"NDA",cmSince:"2021-07-04",seats:70,last:"2022-02",next:"early 2027 (term-based)",depth:"foundation",src:["S07","S08","S501"],vs:"S"},
 {id:"DL",n:"Delhi",t:"UL",head:"Taranjit Singh Sandhu (LG)",headSince:"2026-03-11",cm:"Rekha Gupta",party:"BJP",alliance:"NDA",cmSince:"2025-02-20",seats:70,last:"2025-02",next:"2030 (term-based)",depth:"foundation",src:["S06","S08"],vs:"X"},
 {id:"JK",n:"Jammu and Kashmir",t:"UL",head:"Manoj Sinha (LG)",cm:"Omar Abdullah",party:"JKNC",alliance:"INDIA",cmSince:"2024-10-16",dcm:["Surinder Kumar Choudhary"],seats:90,last:"2024-09",next:"2029 (term-based)",depth:"foundation",src:["S08","S09"],vs:"S"},
 {id:"PY",n:"Puducherry",t:"UL",head:"K. Kailashnathan (LG)",cm:"N. Rangaswamy",party:"AINRC",alliance:"NDA",cmSince:"2021-05-07",seats:30,last:"2026-04",next:"2031 (term-based)",depth:"foundation",tally:[["AINRC",12],["DMK",5],["BJP",4],["TVK",2],["INC",1],["LJK",1],["AIADMK",1],["NYMK",1],["IND",3]],tallyNote:"Election-time result (ECI), 30 elected seats; nominated members excluded.",src:["S08","S55","S44"],vs:"P"},
 {id:"LA",n:"Ladakh",t:"UN",head:"Vinai Kumar Saxena (LG)",headSince:"2026-03-13",depth:"foundation",src:["S06","S09"],vs:"X"},
 {id:"AN",n:"Andaman and Nicobar Islands",t:"UN",head:"D. K. Joshi (LG)",depth:"foundation",src:["S09"],vs:"S"},
 {id:"CH",n:"Chandigarh",t:"UN",head:"Gulab Chand Kataria (Administrator, as Punjab Governor)",depth:"foundation",src:["S09"],vs:"S"},
 {id:"DD",n:"Dadra and Nagar Haveli and Daman and Diu",t:"UN",head:"Praful Khoda Patel (Administrator)",depth:"foundation",src:["S09"],vs:"S"},
 {id:"LD",n:"Lakshadweep",t:"UN",head:"Praful Khoda Patel (Administrator)",depth:"foundation",src:["S09"],vs:"S"}
],

/* Tile-grid positions for the cartogram (col,row). Not a geographic boundary map. */
grid:{JK:[3,0],LA:[4,0],HP:[3,1],PB:[2,1],CH:[2,2],UK:[4,1],HR:[3,2],DL:[4,2],UP:[5,2],RJ:[2,3],MP:[4,3],BR:[7,3],SK:[8,2],AR:[10,2],AS:[9,3],NL:[10,3],ML:[9,4],MN:[10,4],TR:[9,5],MZ:[10,5],JH:[6,4],WB:[7,4],GJ:[1,4],CG:[5,4],OD:[6,5],DD:[1,5],MH:[3,5],TG:[4,6],GA:[2,6],AP:[5,7],KA:[3,7],TN:[4,8],PY:[5,8],KL:[3,8],AN:[8,8],LD:[1,8]},

/* ---------- Finance ---------- */
union_budget: {
 fy:"2026-27",unit:"Rs crore",src:["S15"],vs:"S",
 glance:[
  ["Revenue expenditure",3600914,3944255,3869087,4125494],["Capital expenditure",1051953,1121090,1095755,1221821],
  ["Total expenditure",4652867,5065345,4964842,5347315],["Revenue receipts",3036619,3420409,3342323,3533150],
  ["Non-debt capital receipts",41818,76000,64027,118397],["Fiscal deficit",1574431,1568936,1558492,1695768],
  ["Revenue deficit",564296,523846,526764,592344],["Primary deficit",458856,292598,284154,291796]
 ],
 glanceCols:["Actuals 2024-25","BE 2025-26","RE 2025-26","BE 2026-27"],
 ratios:[{k:"Fiscal deficit",v:"4.3% of GDP",src:["S15","S18"],vs:"X"},{k:"Revenue deficit",v:"1.5% of GDP",src:["S15"],vs:"S"},{k:"Outstanding liabilities",v:"55.6% of GDP",src:["S15","S20"],vs:"X"},{k:"Nominal GDP growth assumed",v:"10%",src:["S15"],vs:"S"},{k:"Public capex",v:"Rs 12.2 lakh crore",src:["S37"],vs:"P"},{k:"First supplementary demands, 2026-27",v:"Rs 1,57,702.19 crore gross; Rs 1,10,426.60 crore net cash outgo; approved by Parliament on 23 Dec 2026 (budget figures above are the original estimates)",src:["S535","S534"],vs:"X"}],
 receipts:[["Gross tax revenue",4077772,4404086],["Corporation tax",1109000,1231000],["Taxes on income",1312000,1466000],["Union excise duties",336550,388910],["Customs",258290,271200]],
 receiptsNote:"GST line omitted: the source gives the same figure for total GST and CGST in BE 2026-27, which is inconsistent.",
 netTax:{v:2866000,src:["S20"],vs:"S"},
 interest:{v:1404000,src:["S19"],vs:"S"},
 transfers:[["Tax devolution to states",1392971,1526255],["Centrally Sponsored Schemes",420078,548798],["Finance Commission grants",152953,129397],["Capex loans to states",144000,185000]],
 subsidies:[["Food",228154,227629],["Fertiliser",186460,170799],["Interest",24666,27441],["LPG",15121,12085],["Other",15105,16820]],
 ministries:[["Finance",1972509.48],["Defence",784678.28],["Road Transport and Highways",309875.30],["Railways",281377.32],["Home Affairs",255233.53],["Consumer Affairs, Food and Public Distribution",239521.37],["Rural Development",197023.14],["Chemicals and Fertilisers",177061.47],["Agriculture and Farmers Welfare",140528.78],["Education",139289.48],["Health and Family Welfare",106530.42],["Communications",102267.02],["Jal Shakti",94807.84],["Housing and Urban Affairs",85522.39],["Science and Technology",38260.94],["New and Renewable Energy",32914.67],["Labour and Employment",32666.31],["Petroleum and Natural Gas",30443.22],["Power",29996.85],["Women and Child Development",28183.06],["Micro, Small and Medium Enterprises",24566.27],["Atomic Energy",24123.92],["External Affairs",22118.97],["Electronics and Information Technology",21632.96],["Commerce and Industry",17843.90],["Tribal Affairs",15421.97],["Social Justice and Empowerment",15357.31],["Space",13705.63],["Skill Development and Entrepreneurship",9885.80],["Fisheries, Animal Husbandry and Dairying",8915.26],["Heavy Industries",7939.90],["Development of North Eastern Region",6812.30],["Corporate Affairs",5561.86],["Law and Justice",5513.39],["Statistics and Programme Implementation",5502.89],["Textiles",5279.01],["Ports, Shipping and Waterways",5164.80],["Information and Broadcasting",4551.94],["Youth Affairs and Sports",4479.88],["AYUSH",4408.93],["Food Processing Industries",4064.16],["Mines",3806.45],["Earth Sciences",3789.23],["Environment, Forests and Climate Change",3759.46],["Coal",3635.32],["Culture",3416.63],["Minority Affairs",3400],["Personnel, Public Grievances and Pensions",2662.01],["Tourism",2438.40],["Civil Aviation",2102.87],["Cooperation",1744.74],["Planning",1232.16],["Panchayati Raj",1190.16],["Steel",443.18],["Parliamentary Affairs",68.45]],
 ministriesNote:"BE 2026-27 from S16. The Finance Ministry figure includes tax devolution, interest and transfers to states; it is not money any official controls at discretion. Ministry figures exclude several smaller demands.",
 ministriesSrc:["S16","S15"],
 expSeries:{years:["2017-18","2018-19","2019-20","2020-21","2021-22","2022-23","2023-24","2024-25","2025-26 RE","2026-27 BE"],lakhCr:[21.42,23.15,26.86,35.10,37.94,41.93,44.43,46.53,49.65,53.47],src:["S17"],vs:"S"},
 fdSeries:{years:["2019-20","2020-21","2021-22","2022-23","2023-24","2024-25","2025-26 RE","2026-27 BE"],pct:[4.65,9.16,6.71,6.46,5.49,4.76,4.36,4.31],src:["S18"],vs:"P"}
},

state_finance: [
 {id:"MH",fy:"2026-27 BE",netExp:769467,capOutlay:97498,fd:150491,fdPct:2.8,rd:-40552,debtPct:20.4,gsdp:5408594,committedPctRR:55,src:["S21","S47","S528"],vs:"X",
  top:[["Education, sports, arts and culture",108467],["Transport",53928],["Social welfare and nutrition",53430],["Rural development",39294],["Agriculture and allied",39160],["Health and family welfare",37456]],
  notes:["Presented 6 Mar 2026 by CM Devendra Fadnavis (Finance portfolio after Ajit Pawar's death).","Farm loan waiver up to Rs 2 lakh; incentive up to Rs 50,000 for regular repayers.","Mukhyamantri Mazi Ladki Bahin Yojana: Rs 26,500 crore, down 31% from RE 2025-26.","MMR waterways network planned to expand from 125 km to 340 km.","State cyber security policy and an advanced state data centre in Nagpur.","Supplementary demands of Rs 91,118.18 crore tabled on 7 Dec 2026, after Rs 97,706.40 crore in the monsoon session; budget figures above are the original estimates."]},
 {id:"GJ",fy:"2026-27 BE",netExp:360122,capOutlay:107160,fd:65520,fdPct:2.0,rd:25587,debtPct:14.7,gsdp:3324676,src:["S22"],vs:"S",
  top:[["Education, sports, arts and culture",51796],["Transport",29929],["Urban development",28646],["Health and family welfare",24920],["Irrigation and flood control",19589]],
  notes:["Presented 18 Feb 2026 by Finance Minister Kanubhai Desai.","Regional economic plan for six regions: Rs 6,600 crore.","Metro rail in Ahmedabad and Surat: Rs 2,217 crore."]},
 {id:"KA",fy:"2026-27 BE",netExp:412688,capOutlay:71924,fd:97448,fdPct:2.9,rd:-22957,debtPct:25,gsdp:3305500,src:["S23"],vs:"S",top:[["Education",44054]],
  notes:["Presented 6 Mar 2026 by then CM Siddaramaiah; government led by D. K. Shivakumar from 3 Jun 2026.","Recruitment drive for 56,432 posts including 15,000 teachers."]},
 {id:"TG",fy:"2026-27 BE",netExp:301209,capOutlay:47267,fd:58459,fdPct:3.0,rd:6858,debtPct:28.7,gsdp:1961701,src:["S24"],vs:"S",top:[["Six guarantees (transfers)",50713]],
  notes:["Presented 20 Mar 2026 by Deputy CM Mallu Bhatti Vikramarka.","CM Overseas Employment Programme: skilling, language and visa guidance for youth seeking jobs abroad."]},
 {id:"TN",fy:"2026-27 BE",netExp:472585,capOutlay:56985,fd:121819,fdPct:3.0,rd:-55775,debtPct:27,gsdp:4067312,src:["S25"],vs:"S",top:[["Vetri Laptop Scheme",2000]],
  notes:["Presented 5 Aug 2026 by Finance Minister N. Marie Wilson (first TVK-led budget).","AI Industry Development Program aims to skill five lakh youth by 2031.","AI and innovation city 'Arivagam' announced."]},
 {id:"UP",fy:"2026-27 BE",netExp:850901,capOutlay:177744,fd:118481,fdPct:3.0,rd:64458,debtPct:23.1,gsdp:3975500,src:["S73"],vs:"S",
  top:[["Education, sports, arts and culture",108154],["Energy",56621],["Health and family welfare",53326],["Transport",50391],["Rural development",49044]],
  notes:["Presented 11 Feb 2026 by Finance Minister Suresh Kumar Khanna.","Sardar Vallabh Bhai Patel Employment and Industrial Zone scheme: Rs 575 crore.","More capacity at skill development centres and new centres, including women-only centres.","Missions for emerging technologies and AI; data centre clusters; digital entrepreneurship programme."]},
 {id:"AP",fy:"2026-27 BE",netExp:310058,capOutlay:48698,fd:75868,fdPct:3.8,rd:-22003,debtPct:36,gsdp:1975073,src:["S72"],vs:"S",
  top:[["Welfare of SC, ST, OBC and minorities",52855],["Education, sports, arts and culture",35673],["Rural development",20610],["Health and family welfare",19630],["Irrigation and flood control",16734]],
  notes:["Presented 14 Feb 2026 by Finance Minister Payyavula Keshav.","Andhra Pradesh Wealth Fund (sovereign wealth fund) announced.","Free electricity for weavers; police modernisation."]},
 {id:"RJ",fy:"2026-27 BE",netExp:405632,capOutlay:53978,fd:79493,fdPct:3.7,rd:-24314,debtPct:36.8,gsdp:2152100,src:["S74"],vs:"S",
  top:[["Education, sports, arts and culture",68989],["Energy",42752],["Rural development",32948],["Health and family welfare",32526],["Social welfare and nutrition",26495]],
  notes:["Presented 11 Feb 2026 by Deputy CM Diya Kumari.","Mukhyamantri Yuva Swarojgar: self-employment for about one lakh youths, full interest subsidy on loans up to Rs 10 lakh, Rs 1,000 crore."]},
 {id:"OD",fy:"2026-27 BE",netExp:288000,capOutlay:72100,fd:38800,fdPct:3.5,rd:33000,debtPct:14.1,gsdp:1107391,src:["S75"],vs:"S",
  top:[["Education, sports, arts and culture",38397],["Social welfare and nutrition",32605],["Rural development",24353],["Health and family welfare",22505],["Agriculture and allied",22039]],
  notes:["Presented 20 Feb 2026 by CM Mohan Charan Majhi.","Chief Minister Smart City Mission; profession tax abolished.","Union Budget names NW-5 in Odisha (Talcher-Angul to Paradeep and Dhamra) as the first of 20 new National Waterways."]},
 {id:"HR",fy:"2026-27 BE",netExp:187556,capOutlay:21757,fd:40293,fdPct:2.7,rd:-13188,debtPct:25.8,gsdp:1518223,src:["S76"],vs:"S",
  top:[["Education, sports, arts and culture",22736],["Social welfare and nutrition",20110],["Health and family welfare",12840],["Agriculture and allied",9790],["Rural development",8785]],
  notes:["Presented 2 Mar 2026 by CM Nayab Singh Saini.","SAKSHAM Fund Rs 500 crore for city infrastructure; Empowerment Fund Rs 500 crore for old industrial areas.","Employment subsidy for industries hiring local youth raised to Rs 1 lakh per employee per year."]},
 {id:"KL",fy:"2026-27 BE",netExp:227567,capOutlay:19718,fd:56405,fdPct:3.5,rd:-35355,debtPct:34,gsdp:1629073,src:["S77"],vs:"S",
  top:[["Education, sports, arts and culture",30525],["Social welfare and nutrition",19605],["Health and family welfare",12078],["Rural development",9446],["Agriculture and allied",8772]],
  notes:["Presented 19 Jun 2026 by CM V. D. Satheesan (new UDF government).","Mission Samudra: integrated road, sea, rail and inland-waterway logistics with manufacturing zones, Rs 400 crore; a Maritime Policy to be formulated.","Kerala MSME Growth Scheme: Rs 100 crore.","Guarantees Rs 73,344 crore (about 6% of GSDP) outside debt."]},
 {id:"WB",fy:"2026-27 BE",netExp:384169,capOutlay:40930,fd:62421,fdPct:2.9,rd:-21984,debtPct:38,gsdp:2148244,src:["S78"],vs:"S",
  top:[["Social welfare and nutrition",63894],["Education, sports, arts and culture",54798],["Health and family welfare",25530],["Rural development",24555],["Agriculture and allied",19900]],
  notes:["Presented 22 Jun 2026 by Finance Minister Swapan Dasgupta (new BJP government).","Capital outlay up 55% over RE 2025-26.","New startup policy: Rs 40 crore incubation fund and Rs 60 crore venture capital fund."]}
],
allStates:{fy:"2026-27 BE",totalExp:6878780,fdPctGDP:3.23,src:["S50"],vs:"S"},

/* ---------- Maharashtra deep dive ---------- */
mh_cabinet: [
 ["Devendra Fadnavis","BJP","CM","General Administration, Home, Law and Judiciary, Information and Public Relations, Energy, Finance, Planning"],
 ["Eknath Shinde","Shiv Sena","DyCM","Urban Development, Housing, Public Works (public undertakings)"],
 ["Sunetra Pawar","NCP","DyCM","State Excise, Sports and Youth Welfare, Minority Development and Aukaf"],
 ["Chandrashekhar Bawankule","BJP","Cabinet","Revenue"],["Radhakrishna Vikhe Patil","BJP","Cabinet","Water Resources (Godavari and Krishna Valley)"],
 ["Hasan Mushrif","NCP","Cabinet","Medical Education"],["Chandrakant Patil","BJP","Cabinet","Higher and Technical Education, Parliamentary Affairs"],
 ["Girish Mahajan","BJP","Cabinet","Water Resources (Vidarbha, Tapi, Konkan), Disaster Management"],["Gulab Patil","Shiv Sena","Cabinet","Water Supply and Sanitation"],
 ["Ganesh Naik","BJP","Cabinet","Forest"],["Dadaji Bhuse","Shiv Sena","Cabinet","School Education"],["Sanjay Rathod","Shiv Sena","Cabinet","Soil and Water Conservation"],
 ["Chhagan Bhujbal","NCP","Cabinet","Food and Civil Supplies, Consumer Affairs"],["Mangal Prabhat Lodha","BJP","Cabinet","Skill Development and Entrepreneurship"],
 ["Uday Samant","Shiv Sena","Cabinet","Industries, Marathi Language"],["Jaykumar Rawal","BJP","Cabinet","Marketing, Protocol"],
 ["Pankaja Munde","BJP","Cabinet","Environment and Climate Change, Animal Husbandry"],["Atul Save","BJP","Cabinet","OBC Welfare, Dairy Development, New and Renewable Energy"],
 ["Ashok Uike","BJP","Cabinet","Tribal Development"],["Shambhuraj Desai","Shiv Sena","Cabinet","Tourism, Mining, Ex-Servicemen Welfare"],
 ["Ashish Shelar","BJP","Cabinet","Information Technology, Cultural Affairs"],["Aditi Tatkare","NCP","Cabinet","Women and Child Development"],
 ["Shivendra Raje Bhosale","BJP","Cabinet","Public Works (excluding public undertakings)"],["Dattatray Bharne","NCP","Cabinet","Agriculture"],
 ["Jaykumar Gore","BJP","Cabinet","Rural Development, Panchayat Raj"],["Narhari Zirwal","NCP","Cabinet","Food and Drug Administration, Special Assistance"],
 ["Sanjay Savkare","BJP","Cabinet","Textiles"],["Sanjay Shirsat","Shiv Sena","Cabinet","Social Justice"],["Pratap Sarnaik","Shiv Sena","Cabinet","Transport"],
 ["Bharatshet Gogawale","Shiv Sena","Cabinet","Horticulture, Employment Guarantee, Khar Land Development"],["Makrand Jadhav-Patil","NCP","Cabinet","Relief and Rehabilitation"],
 ["Nitesh Rane","BJP","Cabinet","Fisheries, Ports Development; Chairman, Maharashtra Maritime Board"],["Akash Fundkar","BJP","Cabinet","Labour"],
 ["Babasaheb Patil","NCP","Cabinet","Co-operation"],["Prakash Abitkar","Shiv Sena","Cabinet","Public Health and Family Welfare"],
 ["Madhuri Misal","BJP","MoS","Urban Development, Transport, Social Justice, Medical Education, Minority Development"],
 ["Ashish Jaiswal","Shiv Sena","MoS","Finance, Planning, Agriculture, Relief and Rehabilitation, Law and Judiciary, Labour"],
 ["Pankaj Bhoyar","BJP","MoS","Home (Rural), Housing, School Education, Co-operation, Mining"],
 ["Meghana Bordikar","BJP","MoS","Water Supply, Public Health, Energy, Women and Child Development, Public Works"],
 ["Indranil Naik","NCP","MoS","Industries, Public Works, Higher and Technical Education, Tribal Development, Tourism"],
 ["Yogesh Kadam","Shiv Sena","MoS","Home (Urban), Revenue, Rural Development, Food and Civil Supplies, FDA"]
],
mh_cabinet_meta:{src:["S31","S32"],vs:"S",note:"Portfolio table from a secondary wiki (update 31 Jan 2026) cross-checked for the CM and Deputy CM lines only. Verify the rest against the General Administration Department notification before external use. Nitesh Rane's MMB chairmanship confirmed by S28."},

officials: [
 {id:"O1",name:"Manisha Patankar-Mhaiskar",svc:"IAS",batch:1992,cadre:"Maharashtra",post:"Chief Secretary, Government of Maharashtra",since:"2026-11-30",prev:[["Additional Chief Secretary, Home","2026-02","2026-11-30"]],retire:"March 2029 (reported superannuation)",gov:"MH",src:["S26"],vs:"S"},
 {id:"O2",name:"Deependra Singh Kushwah",svc:"IAS",batch:2006,cadre:"Maharashtra",post:"CEO, Maharashtra Industrial Development Corporation (MIDC)",since:"2026-06-16",prev:[["Development Commissioner (Industries)",null,"2026-06-16"]],gov:"MH",src:["S27"],vs:"S"},
 {id:"O3",name:"Sanjay Sethi",svc:"IAS",cadre:"Maharashtra",post:"Additional Chief Secretary, Transport and Ports Department",asOf:"2026-08-12",gov:"MH",src:["S28"],vs:"S"},
 {id:"O4",name:"Pradeep P.",svc:"IAS",cadre:"Maharashtra",post:"CEO, Maharashtra Maritime Board",asOf:"2026-08-12",gov:"MH",src:["S28","S40"],vs:"X"},
 {id:"O5",name:"P. Velrasu",svc:"IAS",batch:2002,cadre:"Maharashtra",post:"Secretary (Forest), Revenue and Forest Department",since:"2026-06-16",prev:[["CEO, MIDC",null,"2026-06-16"]],gov:"MH",src:["S27"],vs:"S"},
 {id:"O6",name:"Rajesh Agarwal",svc:"IAS",batch:1989,cadre:"Maharashtra",post:"Retired (former Chief Secretary, Maharashtra)",since:"2026-11-30",prev:[["Chief Secretary, Maharashtra","2025-11","2026-11-30"]],gov:"MH",src:["S26"],vs:"S"},
 {id:"O7",name:"Manoj Kumar Das",svc:"IAS",batch:1990,cadre:"Gujarat",post:"Chief Secretary, Government of Gujarat",since:"2025-10-31",retire:"31 Dec 2026 (reports of 19 and 20 Dec 2026; an earlier report said 20 Dec); extension or successor not announced",gov:"GJ",src:["S61","S521","S522"],vs:"S"},
 {id:"O8",name:"Sanjay Jaju",svc:"IAS",batch:1992,cadre:"Telangana",post:"Chief Secretary, Government of Telangana",since:"2026-06-30",prev:[["Secretary, Government of India (central deputation)",null,"2026-06"]],retire:"February 2029 (reported)",gov:"TG",src:["S62"],vs:"S"},
 {id:"O9",name:"G. Sai Prasad",svc:"IAS",batch:1991,cadre:"Andhra Pradesh",post:"Chief Secretary, Government of Andhra Pradesh",since:"2026-03-01",prev:[["Special Chief Secretary, Water Resources",null,"2026-02-28"]],retire:"Extended to 31 May 2027",gov:"AP",src:["S63"],vs:"S"},
 {id:"O10",name:"M. Sai Kumar",svc:"IAS",batch:1990,cadre:"Tamil Nadu",post:"Chief Secretary, Government of Tamil Nadu",since:"2026-04-08",retire:"Extended to 28 Feb 2027; M.A. Siddique named to take charge on 1 Mar 2027",gov:"TN",src:["S64","S523"],vs:"S"},
 {id:"O11",name:"Shalini Rajneesh",svc:"IAS",batch:1989,cadre:"Karnataka",post:"Chief Secretary, Government of Karnataka",since:"2024-07-31",asOf:"2026-11-24",gov:"KA",src:["S65"],vs:"S"},
 {id:"O12",name:"Bishwanath Sinha",svc:"IAS",batch:1992,cadre:"Keralam",post:"Chief Secretary, Government of Keralam",since:"2026-06-30",prev:[["Additional Chief Secretary, Home and Vigilance","2023","2026-06-30"]],gov:"KL",src:["S66"],vs:"S"},
 {id:"O13",name:"Shashi Prakash Goyal",svc:"IAS",batch:1989,cadre:"Uttar Pradesh",post:"Chief Secretary, Government of Uttar Pradesh",since:"2025-07-31",retire:"January 2027 (reported)",gov:"UP",src:["S67"],vs:"S"},
 {id:"O14",name:"Anurag Rastogi",svc:"IAS",batch:1990,cadre:"Haryana",post:"Chief Secretary, Government of Haryana",since:"2024-10-31",retire:"Extension ends 31 Dec 2026",gov:"HR",src:["S68"],vs:"S"},
 {id:"O15",name:"V. Srinivas",svc:"IAS",batch:1989,cadre:"Rajasthan",post:"Chief Secretary, Government of Rajasthan",since:"2025-11-17",retire:"Extended to 28 Feb 2027",gov:"RJ",src:["S69"],vs:"S"},
 {id:"O16",name:"Anu Garg",svc:"IAS",cadre:"Odisha",post:"Chief Secretary, Government of Odisha",since:"2025-12-31",gov:"OD",src:["S70"],vs:"P"},
 {id:"O17",name:"Manoj Kumar Agarwal",svc:"IAS",batch:1990,cadre:"West Bengal",post:"Chief Secretary, Government of West Bengal",since:"2026-05-11",prev:[["Chief Electoral Officer, West Bengal",null,"2026-05-11"]],gov:"WB",src:["S71"],vs:"S"}
],

/* ---------- Schemes, policies, regulatory ---------- */
schemes: [
 {id:"P1",n:"Maharashtra Logistics Policy 2024",gov:"MH",kind:"State policy",owner:"Industries, Energy and Labour Department",status:"Notified (GR dated 26 Aug 2024)",sector:"Logistics",fact:"Targets more than 200 logistics parks, complexes and truck terminals and about 5 lakh jobs; five regional hubs of 300 acres each with a Rs 1,500 crore budget; incentives for the first 100 parks.",src:["S29","S30"],vs:"X"},
 {id:"P2",n:"Ministry of Skill Development and Entrepreneurship allocation",gov:"IN",kind:"Budget line",owner:"MSDE",status:"Appropriated (BE 2026-27)",sector:"Skilling",fact:"Rs 9,885.80 crore in BE 2026-27 against Rs 2,703.54 crore RE 2025-26; most of it for Centrally Sponsored Schemes.",src:["S35","S16"],vs:"X"},
 {id:"P3",n:"Sagarmala Programme",gov:"IN",kind:"Central scheme",owner:"Ministry of Ports, Shipping and Waterways",status:"Active; allocation reduced",sector:"Ports and maritime",fact:"Rs 616.88 crore in 2026-27, plus Rs 1,000 crore for a Maritime Development Fund.",src:["S36"],vs:"S"},
 {id:"P4",n:"SME Growth Fund",gov:"IN",kind:"Budget announcement",owner:"Ministry of MSME (expected)",status:"Announced (Budget 2026-27)",sector:"MSME",fact:"Rs 10,000 crore fund proposed to build champion MSMEs.",src:["S37"],vs:"P"},
 {id:"P5",n:"20 new National Waterways and Regional Centres of Excellence",gov:"IN",kind:"Budget announcement",owner:"Ministry of Ports, Shipping and Waterways",status:"Announced (Budget 2026-27)",sector:"Inland waterways",fact:"Operationalise 20 new National Waterways over five years starting with NW-5 in Odisha; training institutes as Regional Centres of Excellence for manpower.",src:["S37","S38"],vs:"X"},
 {id:"P6",n:"Coastal Cargo Promotion Scheme",gov:"IN",kind:"Budget announcement",owner:"Ministry of Ports, Shipping and Waterways",status:"Announced (Budget 2026-27)",sector:"Ports and maritime",fact:"Incentive for modal shift from rail and road to waterways and coastal shipping.",src:["S38"],vs:"S"},
 {id:"P7",n:"Geriatric and allied caregiver training",gov:"IN",kind:"Budget announcement",owner:"To be confirmed",status:"Announced (Budget 2026-27)",sector:"Social welfare",fact:"Train 1.5 lakh geriatric and allied caregivers over five years.",src:["S39"],vs:"S"},
 {id:"P8",n:"Tamil Nadu AI Industry Development Program",gov:"TN",kind:"State programme",owner:"Government of Tamil Nadu",status:"Announced (Budget 2026-27)",sector:"AI and skilling",fact:"Specialised higher-education curriculum; aims to skill five lakh youth by 2031; AI city 'Arivagam'.",src:["S25"],vs:"S"},
 {id:"P9",n:"Telangana CM Overseas Employment Programme",gov:"TG",kind:"State programme",owner:"Government of Telangana",status:"Announced (Budget 2026-27)",sector:"Skilling",fact:"Skilling, language training and visa guidance for youth seeking jobs abroad.",src:["S49"],vs:"S"},
 {id:"P10",n:"Maharashtra farm loan waiver (Punyashlok Ahilyadevi Holkar Shetkari Karjmafi)",gov:"MH",kind:"State scheme",owner:"Co-operation / Finance",status:"Announced (Budget 2026-27)",sector:"Agriculture",fact:"Waiver up to Rs 2 lakh; incentive up to Rs 50,000 for regular repayers.",src:["S21"],vs:"S"},
 {id:"L1",n:"Kerala (Alteration of Name) Act, 2026",gov:"KL",kind:"Act",owner:"Ministry of Home Affairs",status:"In force from 25 Aug 2026",sector:"Constitutional",fact:"State renamed Keralam; First Schedule amended.",src:["S14"],vs:"S"},
 {id:"L2",n:"Constitution (107th Amendment) Act, 2026 (introduced as the 132nd Amendment Bill), Delimitation Act, 2026 and UT Laws (Amendment) Act, 2026",gov:"IN",kind:"Act",owner:"Ministry of Law and Justice",status:"Presidential assent to the Constitution (107th Amendment) Act on 12 Dec 2026 (Gazette), after ratification by more than half the states",sector:"Constitutional",fact:"Raises maximum Lok Sabha strength to 850 and state assembly ceiling to 650; 33% reservation for women from the first delimitation after commencement. A Delimitation Commission will redraw constituencies, which will change every constituency map in this app.",src:["S58","S33","S505","S508","S519","S520"],vs:"X"},
 {id:"P11",n:"Mission Samudra and a new Maritime Policy (Keralam)",gov:"KL",kind:"State programme",owner:"Government of Keralam",status:"Announced (Budget 2026-27)",sector:"Logistics",fact:"Integrates road, sea, rail and inland waterway networks with manufacturing zones and greenfield cities; Rs 400 crore allocated; a Maritime Policy is to be formulated. Kerala MSME Growth Scheme: Rs 100 crore.",src:["S77"],vs:"S"},
 {id:"P13",n:"Sagarmala 2.0",gov:"IN",kind:"Central scheme",owner:"Ministry of Ports, Shipping and Waterways",status:"Approved by Cabinet (9 Dec 2026)",sector:"Ports and maritime",fact:"Rs 8,872.85 crore over ten years; five pillars covering port-led development, island development, coastal community development, coastal shipping, port modernisation and port connectivity.",src:["S510","S511"],vs:"X"},
 {id:"P14",n:"Gumani to Malda Town rail multitracking (third and fourth lines)",gov:"IN",kind:"Sanctioned project",owner:"Ministry of Railways",status:"Approved by Cabinet (CCEA, 9 Dec 2026)",sector:"Railways",fact:"About Rs 5,451 crore; adds about 59 km across three districts in West Bengal and Jharkhand; completion planned by 2029-30.",src:["S512"],vs:"S"},
 {id:"P15",n:"Telangana Logistics Policy",gov:"TG",kind:"State policy",owner:"Industries and Commerce Department",status:"Released 7 Dec 2026 at the Invest Telangana Global Summit; in force from a date to be notified in the Gazette",sector:"Logistics",fact:"Replaces the 2021-26 policy for five years from notification (reported as 2026-31 and as 2027-31). Mega projects (Rs 200 crore or 1,000 jobs): 25% capital subsidy up to Rs 50 crore over ten years; logistics recognised as an industry.",src:["S513","S514"],vs:"S"},
 {id:"P16",n:"Semicon 2.0 (India Semiconductor Mission)",gov:"IN",kind:"Central scheme",owner:"Ministry of Electronics and Information Technology",status:"Approved by Cabinet (15 Jul 2026); applications open for Pillars 1 to 4",sector:"Electronics and IT",fact:"Outlay Rs 1,27,500 crore; six pillars covering design, machines and materials, fabs, ATMP and OSAT, research and development, and talent development. Pillar 1 (Design) guidelines launched, reported 19 Dec 2026.",src:["S526","S527"],vs:"X"},
 {id:"P12",n:"UP skill centre expansion and AI mission",gov:"UP",kind:"State programme",owner:"Government of Uttar Pradesh",status:"Announced (Budget 2026-27)",sector:"Skilling",fact:"More capacity at existing skill development centres and new centres including separate centres for women; missions for emerging technologies and AI; Sardar Vallabh Bhai Patel Employment and Industrial Zone scheme Rs 575 crore.",src:["S73"],vs:"S"}
],

/* ---------- Events (chronology) ---------- */
events: [
 ["2026-01-28","MH","Maharashtra Deputy CM Ajit Pawar dies in a plane crash near Baramati","S46"],
 ["2026-01-31","MH","Sunetra Pawar sworn in as Maharashtra's first woman Deputy CM; Finance and Planning move to CM","S32"],
 ["2026-02-01","IN","Union Budget 2026-27 presented: fiscal deficit target 4.3% of GDP, capex Rs 12.2 lakh crore","S37"],
 ["2026-03-05","IN","Nine Governor and LG appointments; R. N. Ravi to West Bengal, Jishnu Dev Varma to Maharashtra","S05"],
 ["2026-03-06","MH","Maharashtra Budget 2026-27 presented: net expenditure Rs 7,69,467 crore","S21"],
 ["2026-04-10","BR","Nitish Kumar takes Rajya Sabha oath","S41"],
 ["2026-04-15","BR","Samrat Choudhary sworn in as Bihar's first BJP Chief Minister","S12"],
 ["2026-05-04","IN","Results for Assam, Keralam, Tamil Nadu, West Bengal, Puducherry","S44"],
 ["2026-05-10","TN","C. Joseph Vijay sworn in; wins confidence vote with 144 votes on 13 May","S11"],
 ["2026-06-03","KA","D. K. Shivakumar sworn in as Karnataka Chief Minister","S13"],
 ["2026-06-16","MH","IAS transfers: D. S. Kushwah named MIDC CEO; P. Velrasu to Secretary (Forest)","S27"],
 ["2026-07-25","IN","Dharmendra Pradhan resigns; Pralhad Joshi gets Education as additional charge","S02"],
 ["2026-08-25","KL","Kerala officially renamed Keralam","S14"],
 ["2026-10-12","IN","Six Governor appointments incl. Karnataka, Keralam, Tamil Nadu, Odisha, Uttarakhand, Sikkim","S07"],
 ["2026-10-13","IN","MoS L. Murugan resigns from Council of Ministers and Rajya Sabha","S04"],
 ["2026-11-30","MH","Manisha Patankar-Mhaiskar takes charge as Maharashtra Chief Secretary","S26"],
 ["2026-03-01","AP","G. Sai Prasad takes charge as Andhra Pradesh Chief Secretary","S63"],
 ["2026-05-11","WB","Manoj Kumar Agarwal appointed West Bengal Chief Secretary","S71"],
 ["2026-06-30","TG","Sanjay Jaju takes charge as Telangana Chief Secretary","S62"],
 ["2026-06-30","KL","Bishwanath Sinha assumes office as Keralam Chief Secretary","S66"],
 ["2026-12-01","IN","Lok Sabha passes Constitution (132nd Amendment) Bill, 363 to 166","S58"],
 ["2026-12-03","IN","Rajya Sabha passes the delimitation and women's reservation package, 177 to 65","S58"],
 ["2026-12-07","IN","Bihar, Assam, Madhya Pradesh, Manipur and Andhra Pradesh assemblies ratify the 132nd Amendment","S505"],
 ["2026-12-08","MH","Maharashtra legislature ratifies the 132nd Amendment","S505"],
 ["2026-12-09","IN","Meghalaya, Arunachal Pradesh, Mizoram and Chhattisgarh assemblies ratify the 132nd Amendment","S505"],
 ["2026-12-10","IN","West Bengal, Odisha, Gujarat and Uttarakhand assemblies ratify the 132nd Amendment, taking the count to 14 of 28 states","S505"],
 ["2026-12-10","KL","Keralam Legislative Assembly rejects ratification of the 132nd Amendment, the first state to do so","S506"],
 ["2026-12-12","UP","Uttar Pradesh Assembly ratifies the 132nd Amendment","S507"],
 ["2026-12-12","IN","President gives assent to the Constitution (One Hundred and Seventh Amendment) Act, 2026, published in the Gazette the same day","S519"],
 ["2026-12-12","IN","All India Radio reports Presidential assent to the Delimitation Act and UT Laws (Amendment) Act, 2026","S508"],
 ["2026-12-09","IN","Union Cabinet approves Sagarmala 2.0 (Rs 8,872.85 crore over ten years) and the Rs 5,451 crore Gumani to Malda Town rail multitracking project","S510"],
 ["2026-11-30","IN","MoS B. L. Verma resigns from the Council of Ministers; President accepts with immediate effect","S518"],
 ["2026-12-16","IN","India and the European Union sign their Free Trade Agreement in Brussels; entry into force expected in 2027","S539"],
 ["2026-12-17","RJ","Rajasthan transfers 32 IAS officers; T. Ravikant takes Industries and Praveen Gupta takes Home","S336"],
 ["2026-12-19","TN","M.A. Siddique appointed Officer on Special Duty in the Chief Secretary's office, to take charge as Chief Secretary on 1 Mar 2027","S523"],
 ["2026-12-21","IN","Winter Session of Parliament begins (21 to 30 Dec)","S509"],
 ["2026-12-21","DL","MHA order (as reported) posts Sharat Chauhan as Delhi Chief Secretary from 1 Jan 2027 and Ashish Chandra Verma as Puducherry Chief Secretary","S536"],
 ["2026-12-23","IN","Parliament approves the first batch of Supplementary Demands for Grants for 2026-27: Rs 1,57,702.19 crore gross, Rs 1,10,426.60 crore net cash outgo","S535"],
 ["2026-12-23","IN","Rajya Sabha passes the National Anti-Doping (Amendment) Bill, 2026","S533"],
 ["2026-12-24","IN","Lok Sabha passes the Central, Integrated and Union Territory GST (Amendment) Bills, 2026","S532"]
],
upcoming: [
 ["2026-12-30","IN","Winter Session of Parliament ends","S509"],
 ["2026-12-31","GJ","Gujarat Chief Secretary Manoj Kumar Das's tenure ends (reported); extension or successor not announced","S521"],
 ["2026-12-31","HR","Haryana Chief Secretary Anurag Rastogi's extension ends","S68"],
 ["2027-01-01","DL","Sharat Chauhan to take charge as Delhi Chief Secretary from 1 Jan 2027 or on assuming charge, whichever is later (MHA order as reported)","S536"],
 ["2027-01-01","PY","Ashish Chandra Verma to take charge as Puducherry Chief Secretary when Sharat Chauhan is relieved (MHA order as reported)","S537"],
 ["2027-01-01","IN","New CBIC customs warehousing regulations (licensing; custody, handling and removal of goods) come into force","S540"],
 ["2027-01","UP","UP Chief Secretary Shashi Prakash Goyal's reported retirement","S67"],
 ["2027-02-28","TN","Tamil Nadu Chief Secretary M. Sai Kumar's extension ends; M.A. Siddique named to take charge on 1 Mar 2027","S523"],
 ["2027-02-28","RJ","Rajasthan Chief Secretary V. Srinivas's extension ends","S69"]
],

/* ---------- Opportunities (PROPOSALS, not government initiatives) ---------- */
/* sc order: capability, need, impact, budget, policy, timing, feasibility, revenue, replicability (0-10, analyst estimate) */
opportunities: [
 {id:"OP1",t:"Logistics park monitoring and incentive-claims platform for Maharashtra",unit:"Softlink Global",gov:"MH",ev:["P1"],src:["S29","S30"],
  problem:"The state targets 200+ logistics parks with incentives for the first 100; tracking eligibility, disbursal and park performance needs a system of record.",
  route:"Industries Department (policy owner) with MIDC (O2) as likely implementing agency; procurement through state e-tender or GeM.",
  sc:[9,7,7,6,9,7,6,8,8],conf:"Medium",risk:"Medium",riskNote:"No tender or DPR found yet; the state may build in-house through MAITRI."},
 {id:"OP2",t:"Single-window digital approvals for Maharashtra Maritime Board projects",unit:"Softlink Global",gov:"MH",ev:["S40"],src:["S40","S28"],
  problem:"The Ports Minister directed a single-window system to speed MMB project permissions, modelled on the Industries Department's MAITRI.",
  route:"Ports Development Department (Minister and MMB Chairman Nitesh Rane), ACS Transport and Ports (O3), CEO MMB (O4). Board approval, then tender.",
  sc:[8,8,6,5,8,8,6,7,7],conf:"Medium",risk:"Medium",riskNote:"Budget line not yet identified; MAITRI extension could absorb the need."},
 {id:"OP3",t:"Logistics ERP practical training inside MSDE-funded skilling schemes",unit:"Softlink Academy",gov:"IN",ev:["P2"],src:["S35"],
  problem:"MSDE's allocation rose to Rs 9,885.80 crore, mostly for Centrally Sponsored Schemes, with limited industry-grade logistics software content in curricula.",
  route:"MSDE (MoS IC Jayant Chaudhary), scheme mission directorates, Logistics Sector Skill Council for certification; state skill missions for delivery.",
  sc:[9,7,8,8,9,8,7,7,9],conf:"High",risk:"Low",riskNote:"Depends on scheme guidelines permitting paid industry content."},
 {id:"OP4",t:"Training partner for waterways Regional Centres of Excellence",unit:"Softlink Academy",gov:"IN",ev:["P5"],src:["S37","S38"],
  problem:"Budget plans training institutes as Regional Centres of Excellence for manpower along 20 new National Waterways.",
  route:"Ministry of Ports, Shipping and Waterways; Inland Waterways Authority of India; state maritime boards.",
  sc:[7,6,7,5,8,6,5,6,8],conf:"Medium",risk:"Medium",riskNote:"Design of the centres not yet published."},
 {id:"OP5",t:"Modal-shift analytics for the Coastal Cargo Promotion Scheme",unit:"Softlink Global",gov:"IN",ev:["P6","P13"],src:["S38","S510"],
  problem:"An incentive for shifting cargo to waterways needs verifiable shipment-level evidence for claims.",
  route:"Ministry of Ports, Shipping and Waterways (Directorate General of Shipping likely administrator).",
  sc:[9,6,6,5,8,6,5,7,8],conf:"Low",risk:"High",riskNote:"Scheme guidelines not yet seen; administrator unconfirmed."},
 {id:"OP6",t:"AI and logistics curriculum module within Tamil Nadu's AI Industry Development Program",unit:"Softlink Academy",gov:"TN",ev:["P8"],src:["S25"],
  problem:"Tamil Nadu aims to skill five lakh youth in AI by 2031; applied AI in trade and logistics is a natural vertical.",
  route:"Tamil Nadu IT and Digital Services / Higher Education departments; state skill development corporation.",
  sc:[7,6,7,6,8,7,6,6,7],conf:"Medium",risk:"Medium",riskNote:"New government; programme owners not yet mapped."},
 {id:"OP7",t:"Overseas logistics-careers pathway for Telangana youth",unit:"Softlink Academy",gov:"TG",ev:["P9"],src:["S49"],
  problem:"Telangana funds skilling and visa guidance for jobs abroad; certified freight and customs skills are portable.",
  route:"Telangana labour/overseas employment administration; TOMCOM if confirmed as implementer.",
  sc:[7,6,7,5,7,7,6,6,6],conf:"Low",risk:"Medium",riskNote:"Implementing agency not verified."},
 {id:"OP8",t:"Caregiver training and placement programme for elderly care",unit:"Karuna Vriksha Foundation",gov:"IN",ev:["P7"],src:["S39"],
  problem:"The Union Budget plans 1.5 lakh trained geriatric caregivers over five years.",
  route:"Owner ministry to be confirmed (likely MSDE with Social Justice / Health); CSR co-funding.",
  sc:[5,7,9,6,8,7,5,4,8],conf:"Medium",risk:"Medium",riskNote:"Scheme owner and guidelines not yet published."},
 {id:"OP9",t:"Export-readiness platform for MSMEs aligned to the SME Growth Fund",unit:"New venture",gov:"IN",ev:["P4"],src:["S37","S525","S539"],
  problem:"A Rs 10,000 crore fund for champion MSMEs will need pipelines of investable, export-ready firms. The India-EU Free Trade Agreement signed on 16 Dec 2026 adds a new export market case.",
  route:"Ministry of MSME; SIDBI (likely fund manager, unconfirmed).",
  sc:[7,5,7,6,7,6,5,7,9],conf:"Low",risk:"High",riskNote:"Fund structure unknown; a speculative fit."},
 {id:"OP10",t:"Integrated multimodal logistics visibility platform for Keralam's Mission Samudra",unit:"Softlink Global",gov:"KL",ev:["P11"],src:["S77"],
  problem:"Mission Samudra aims to integrate road, sea, rail and inland waterways with manufacturing zones, and a Maritime Policy is being drafted; integration needs shared shipment data across agencies.",
  route:"Government of Keralam (Ports and Industries departments; Chief Secretary Bishwanath Sinha coordinates); Kerala Maritime Board likely implementer (unverified). Engage during Maritime Policy consultation.",
  sc:[9,7,7,6,9,8,6,7,8],conf:"Medium",risk:"Medium",riskNote:"Mission design and implementing agency not yet published; Rs 400 crore is mostly infrastructure."},
 {id:"OP11",t:"Logistics and ERP practical courses for UP's expanded skill development centres",unit:"Softlink Academy",gov:"UP",ev:["P12"],src:["S73"],
  problem:"Uttar Pradesh is adding capacity and new centres (including women-only centres) while building logistics-heavy industrial zones; centres need employable, industry-certified courses.",
  route:"UP Skill Development Mission under the state skill department; Logistics Sector Skill Council for certification; link to the Rs 575 crore industrial zone scheme.",
  sc:[9,7,8,7,8,8,7,7,8],conf:"Medium",risk:"Low",riskNote:"Course empanelment rules of the state mission not yet checked."}
],
weightsDefault:[["Alignment with capabilities",15],["Verified government need",15],["Public benefit and impact",10],["Budget and funding visibility",15],["Policy alignment",10],["Opportunity timing",10],["Procurement and implementation feasibility",10],["Revenue and sustainability",10],["Replicability across India",5]],

/* ---------- Coverage targets for the Data Quality Centre ---------- */
coverage: [
 {k:"States and UTs (leadership)",target:36,cat:"states"},
 {k:"Union Council of Ministers",target:null,cat:"union"},
 {k:"Lok Sabha members",target:543,have:0,why:"Not collected in Phase 1. Ingest from Lok Sabha member list (scripts/ingest_members.py)."},
 {k:"Rajya Sabha members",target:245,have:0,why:"Not collected in Phase 1."},
 {k:"MLAs (all assemblies)",target:"seats",have:0,why:"Not collected in Phase 1. Target is the sum of house strengths of 28 states and 3 UTs with legislatures, computed from the state records."},
 {k:"Chief Secretaries (12 priority states)",target:12,cat:"cs"},
 {k:"Senior officials (all)",target:null,cat:"officials"},
 {k:"Union ministry budgets (BE 2026-27)",target:null,cat:"ministries"},
 {k:"State budget profiles (2026-27)",target:36,cat:"state_finance"},
 {k:"Tenders and contracts",target:null,have:0,why:"Not collected. GeM and CPPP ingestion is designed but not run."},
 {k:"Projects",target:null,have:0,why:"Not collected in Phase 1."}
]
};

/* ===================== Phase 3 additions (6 Dec 2026) =====================
   State budget profiles for 19 more legislatures, Chief Secretaries for 35 of
   36 States/UTs, and election-time tallies for every legislature.
   Nulls mean "not published in the source", never zero. */
(function (B) {
  B.meta.version = "0.3.2-phase3c";
  const prs = (id, slug, name) => ({id, t: name + " Budget Analysis 2026-27", pub: "PRS Legislative Research", url: "https://prsindia.org/budgets/states/" + slug + "-budget-analysis-2026-27", typ: "research"});
  const S = (id, t, pub, url, typ) => ({id, t, pub, url, typ});
  B.sources.push(
    prs("S79", "bihar", "Bihar"), prs("S80", "madhya-pradesh", "Madhya Pradesh"), prs("S81", "chhattisgarh", "Chhattisgarh"),
    prs("S82", "punjab", "Punjab"), prs("S83", "uttarakhand", "Uttarakhand"), prs("S84", "jharkhand", "Jharkhand"),
    prs("S85", "goa", "Goa"), prs("S86", "himachal-pradesh", "Himachal Pradesh"), prs("S87", "assam", "Assam"),
    prs("S88", "tripura", "Tripura"), prs("S89", "meghalaya", "Meghalaya"), prs("S90", "mizoram", "Mizoram"),
    prs("S91", "nagaland", "Nagaland"), prs("S92", "sikkim", "Sikkim"), prs("S93", "arunachal-pradesh", "Arunachal Pradesh"),
    prs("S94", "manipur", "Manipur"), prs("S95", "delhi", "Delhi"), prs("S96", "jammu-and-kashmir", "Jammu and Kashmir"),
    prs("S97", "puducherry", "Puducherry"),
    S("S98", "Civil list of IAS officers, Bihar (Jan 2026)", "Government of Bihar, GAD", "https://betastate.bihar.gov.in/file_2/FileUpload/2026/Jan/09-Jan-2026/11/DyPage/4c0213d3-eaf5-4207-9582-830dfa2334f1.pdf", "official"),
    S("S99", "Ashok Barnwal assumes charge as 36th Chief Secretary of MP", "The Hitavada", "https://www.thehitavada.com//Encyc/2026/7/24/senior-ias-officer-ashok-barnwal-assumes-charge-as-36th-chief-secy-of-mp.html", "news"),
    S("S100", "K.K. Pant given additional charge of Himachal Chief Secretary", "The Chenab Times", "https://thechenabtimes.com/2026/06/01/kk-pant-appointed-himachal-pradesh-chief-secretary-with-additional-charge/?amp=1", "news"),
    S("S101", "Avinash Kumar appointed new Chief Secretary of Jharkhand", "Lokmat Times (IANS)", "https://www.lokmattimes.com/national/avinash-kumar-appointed-new-chief-secretary-of-jharkhand", "news"),
    S("S102", "Assam Chief Secretary Ravi Kota gets extension till April 2027", "eGov (Elets)", "https://egov.eletsonline.com/2026/08/assam-chief-secretary-ravi-kota-gets-extension-till-april-2027/", "news"),
    S("S103", "Sampath Kumar takes charge as Meghalaya Chief Secretary", "UNI", "https://www.uniindia.com/east-india/admin-meghalaya-new-cs-30ca60/262559", "news"),
    S("S104", "Shailendra Kumar given charge as J&K Chief Secretary", "NewKerala (IANS)", "https://www.newkerala.com/news/a/jk-administrative-reshuffle-shailendra-kumar-given-charge-as-946.htm", "news"),
    S("S105", "Ashish Kundra assumes charge as Chief Secretary of UT Ladakh", "UT Ladakh Administration", "https://ladakh.gov.in/?p=52128", "official"),
    S("S106", "Rajeev Verma appointed as new Delhi chief secretary", "The Pioneer", "https://www.dailypioneer.com/2025/state-editions/rajeev-verma-appointed-as-new-chief-secretary--set-to-take-charge-on-october-1.html", "news"),
    S("S107", "Profile of Chief Secretary, Nagaland", "Government of Nagaland", "https://chiefsecretary.nagaland.gov.in/cs-profile", "official"),
    S("S108", "Puneet Kumar Goel appointed new Manipur Chief Secretary", "Lokmat Times (IANS)", "https://www.lokmattimes.com/national/puneet-kumar-goel-appointed-new-manipur-chief-secretary/amp", "news"),
    S("S109", "Ravindra Telang appointed new Chief Secretary of Sikkim", "Northeast News", "https://nenews.in/politics/ravindra-telang-appointed-new-chief-secretary-of-sikkim/17614", "news"),
    S("S110", "Chief Secretaries and Advisers of AGMUT States/UTs (15 Jan 2025)", "Ministry of Home Affairs", "https://xn--i1b5bzbybhfo5c8b4bxh.xn--11b7cb3a6a.xn--h2brj9c/sites/default/files/2025-01/UTcheifsecretary_17012025.pdf", "official"),
    S("S111", "Chief secretary (India), list as of Mar 2026", "Wikipedia (mirror)", "https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Chief_Secretary_(India)", "reference"),
    S("S112", "Vikas Sheel to be appointed next Chief Secretary of Chhattisgarh", "eGov (Elets)", "https://egov.eletsonline.com/2025/09/vikas-sheel-to-be-appointed-as-next-chief-secretary-of-chhattisgarh/", "news"),
    S("S113", "KAP Sinha appointed new Chief Secretary of Punjab", "eGov (Elets)", "https://egov.eletsonline.com/2024/10/kap-sinha-appointed-new-chief-secretary-of-punjab/", "news"),
    S("S114", "IAS/PCS gradation list as on 1 Apr 2026", "Government of Punjab", "https://punjab.gov.in/wp-content/uploads/2026/04/IASPCS_Gradation-dt-01-04-2026.pdf", "official"),
    S("S115", "Chief Secretaries list (Dec 2024)", "DoPT", "https://documents.doptcirculars.nic.in/D2/D02eod/chief%20secretary%20list%20December%20english3nzbb.pdf", "official"),
    S("S116", "Gujarat partywise result, Dec 2022", "ECI", "https://results.eci.gov.in/ResultAcGenDec2022/partywiseresult-S06.htm", "official"),
    S("S117", "Karnataka partywise result, May 2023", "ECI", "https://results.eci.gov.in/ResultAcGenMay2023/partywiseresult-S10.htm", "official"),
    S("S118", "Telangana partywise result, Dec 2023", "ECI", "https://results.eci.gov.in/AcResultGenDecNew2023/partywiseresult-S29.htm", "official"),
    S("S119", "Madhya Pradesh partywise result, Dec 2023", "ECI", "https://results.eci.gov.in/AcResultGenDecNew2023/partywiseresult-S12.htm", "official"),
    S("S120", "Rajasthan partywise result, Dec 2023", "ECI", "https://results.eci.gov.in/AcResultGenDecNew2023/partywiseresult-S20.htm", "official"),
    S("S121", "Mizoram partywise result, Dec 2023", "ECI", "https://results.eci.gov.in/AcResultGenDecNew2023/partywiseresult-S16.htm", "official"),
    S("S122", "Chhattisgarh partywise result, Dec 2023", "ECI", "https://results.eci.gov.in/AcResultGenDecNew2023/partywiseresult-S26.htm", "official"),
    S("S123", "Andhra Pradesh partywise result, Jun 2024", "ECI", "https://results.eci.gov.in/AcResultGenJune2024/partywiseresult-S01.htm", "official"),
    S("S124", "Odisha partywise result, Jun 2024", "ECI", "https://results.eci.gov.in/AcResultGenJune2024/partywiseresult-S18.htm", "official"),
    S("S125", "Arunachal Pradesh partywise result, Jun 2024", "ECI", "https://results.eci.gov.in/AcResultGen2ndJune2024/partywiseresult-S02.htm", "official"),
    S("S126", "Assembly elections: BJP wins Arunachal, SKM sweeps Sikkim", "Scroll", "https://scroll.in/latest/1068663/scroll_in", "news"),
    S("S127", "Uttar Pradesh partywise result, Mar 2022", "ECI", "https://results.eci.gov.in/ResultAcGenMar2022/partywiseresult-S24.htm", "official"),
    S("S128", "Goa partywise result, Mar 2022", "ECI", "https://results.eci.gov.in/ResultAcGenMar2022/partywiseresult-S05.htm", "official"),
    S("S129", "Uttarakhand partywise result, Mar 2022", "ECI", "https://results.eci.gov.in/ResultAcGenMar2022/partywiseresult-S28.htm", "official"),
    S("S130", "Punjab partywise result, Mar 2022", "ECI", "https://results.eci.gov.in/ResultAcGenMar2022/partywiseresult-S19.htm", "official"),
    S("S131", "Haryana partywise result, Oct 2024", "ECI", "https://results.eci.gov.in/AcResultGenOct2024/partywiseresult-S07.htm", "official"),
    S("S132", "Jammu & Kashmir partywise result, Oct 2024", "ECI", "https://results.eci.gov.in/AcResultGenOct2024/partywiseresult-U08.htm", "official"),
    S("S133", "Jharkhand partywise result, Nov 2024", "ECI", "https://results.eci.gov.in/ResultAcGenNov2024/partywiseresult-S27.htm", "official"),
    S("S134", "Tripura partywise result, Mar 2023", "ECI", "https://results.eci.gov.in/ResultAcGenMar2023/partywiseresult-S23.htm", "official"),
    S("S135", "BJP, allies win northeast state polls", "Gulf News", "https://gulfnews.com/world/asia/india/bjp-allies-win-northeast-state-polls-1.94194754", "news"),
    S("S136", "N-E states assembly election results 2023 (tables from ECI)", "Adda247", "https://www.adda247.com/upsc-exam/editorial-analysis-n-e-states-election-results-2023/amp/", "secondary"),
    S("S137", "NCT of Delhi partywise result, Feb 2025", "ECI", "https://results.eci.gov.in/ResultAcGenFeb2025", "official"),
    S("S138", "Himachal Pradesh partywise result, Dec 2022", "ECI", "https://results.eci.gov.in/ResultAcGenDec2022/partywiseresult-S08.htm", "official"),
    S("S139", "Assembly polls 2022: final result and vote share in 5 states", "The Quint", "https://www.thequint.com/elections/assembly-polls-2022-final-result-parties-vote-share-in-5-states-up-goa-manipur-uttarakhand-punjab", "news"),
    S("S500", "Women's Reservation: 7 NDA-ruled states call special assembly sessions to ratify the 132nd Amendment (6 Dec 2026)", "Outlook", "https://www.outlookindia.com/national/seven-nda-ruled-states-call-special-assembly-sessions-to-ratify-womens-reservation-bill", "news"),
    S("S501", "Dhal Singh Bisen takes oath as Uttarakhand Governor (19 Oct 2026)", "GKToday", "https://www.gktoday.in/dhal-singh-bisen-takes-oath-as-uttarakhand-governor/", "news"),
    S("S502", "Anand Bardhan takes charge as chief secretary of Uttarakhand (31 Mar 2025)", "ThePrint (PTI)", "https://theprint.in/india/anand-bardhan-takes-charge-as-chief-secretary-of-uttarakhand/2573055", "news"),
    S("S503", "Sajjan Singh Yadav takes over as J&K's 34th Chief Secretary (19 Nov 2026)", "Greater Kashmir", "https://www.greaterkashmir.com/governance/sajjan-singh-yadav-takes-over-as-jks-34th-cs-12821862", "news"),
    S("S504", "MHA appoints 1995-batch IAS officer Sajjan Singh Yadav as J&K Chief Secretary (24 Oct 2026)", "All India Radio News", "https://newsonair.gov.in/mha-appoints-1995-batch-ias-officer-sajjan-singh-yadav-as-jk-chief-secretary/", "official-media"),
    S("S505", "Delimitation Bill clears another hurdle as 14 states complete ratification (11 Dec 2026)", "Outlook", "https://www.outlookindia.com/national/delimitation-bill-ratification-state-assembly-14-states-president-droupadi-murmu-assent", "news"),
    S("S506", "Keralam becomes first state to reject Centre's delimitation amendment (10 Dec 2026)", "ETV Bharat", "https://www.etvbharat.com/en/bharat/keralam-becomes-first-state-to-reject-centres-delimitation-amendment-udf-and-ldf-unite-enn26121005376", "news"),
    S("S507", "Uttar Pradesh Assembly ratifies delimitation bill (12 Dec 2026)", "Deccan Herald", "https://www.deccanherald.com/india/uttar-pradesh/sp-mla-votes-in-favour-as-uttar-pradesh-assembly-ratifies-delimitation-bill-amid-opposition-protests-4251864", "news"),
    S("S508", "President Murmu gives assent to Delimitation Bills linked to women's reservation (12 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/president-murmu-gives-assent-to-delimitation-bills-linked-to-womens-reservation/", "official-media"),
    S("S509", "Parliament's Winter Session to be held from December 21 to 30 (5 Dec 2026)", "DD News", "https://ddnews.gov.in/en/parliaments-winter-session-to-be-held-from-december-21-to-30/", "official-media"),
    S("S510", "Union Cabinet approves Sagarmala 2.0 with outlay of Rs 8,872 crore for 10 years (9 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/union-cabinet-approves-sagarmala-2-0-with-outlay-of-rs-8872-crore-for-10-years/", "official-media"),
    S("S511", "Union Cabinet approves Sagarmala 2.0 scheme with Rs 8,872.85 crore for 10 years (9 Dec 2026)", "Deccan Herald", "https://www.deccanherald.com/business/union-cabinet-approves-sagarmala-20-scheme-with-rs-887285-crore-for-10-years-4247844", "news"),
    S("S512", "CCEA approves multitracking project covering 3 districts across West Bengal and Jharkhand (9 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/cabinet-committee-on-economic-affairs-approves-one-multitracking-project-covering-3-districts-across-west-bengal-jharkhand/", "official-media"),
    S("S513", "Telangana unveils new Logistics Policy at Global Summit (8 Dec 2026)", "Logistics Insider", "https://www.logisticsinsider.in/telangana-new-logistics-policy/", "news"),
    S("S514", "Telangana unveils Logistics Policy 2026-31 at Invest Telangana Global Summit (7 Dec 2026)", "NewsBytes", "https://www.newsbytesapp.com/news/business/telangana-unveils-logistics-policy-2026-31-at-invest-telangana-global-summit/tldr", "news"),
    S("S515", "Sunetra Pawar wins Baramati bypoll (4 May 2026)", "ThePrint", "https://theprint.in/elections/sunetra-pawar-wins-baramati-bypoll-urges-restraint-celebrations-in-memory-of-ajit-pawar/2921674/", "news"),
    S("S516", "Chief Secretary: list of Advisers and Chief Secretaries, Chandigarh Administration (page updated 14 Dec 2026)", "Chandigarh Administration", "https://chandigarh.gov.in/chief-secretary", "official"),
    S("S517", "1995-batch IAS officer H Rajesh Prasad is new Chandigarh Chief Secretary (4 Oct 2025)", "The Tribune", "https://www.tribuneindia.com/news/chandigarh/1995-batch-ias-officer-h-rajesh-prasad-is-new-chandigarh-chief-secretary", "news"),
    S("S518", "Press Communique: resignation of B. L. Verma accepted (30 Nov 2026)", "President's Secretariat", "https://presidentofindia.nic.in/press_releases/press-communique-40", "primary"),
    S("S519", "The Constitution (One Hundred and Seventh Amendment) Act, 2026, Gazette of India Extraordinary, Part II, Section 1, No. 53 (12 Dec 2026)", "Ministry of Law and Justice", "https://egazette.gov.in/WriteReadData/2026/278682.pdf", "primary"),
    S("S520", "Law Minister welcomes Presidential assent to the 107th Amendment Act (13 Dec 2026)", "PIB", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349050&reg=3&lang=1", "primary"),
    S("S521", "Who will be Gujarat's next Chief Secretary? M.K. Das may get extension (19 Dec 2026)", "Gujarat Samachar", "https://english.gujaratsamachar.com/news/gujarat/who-will-be-gujarats-next-chief-secretary-mk-das-may-get-extension-jayanti-ravi-among-contenders-26256815115", "news"),
    S("S522", "Gujarat Chief Secretary Manoj Kumar Das may get tenure extension (page dated 20 Dec 2026)", "Indian Masterminds", "https://indianmasterminds.com/news/gujarat-chief-secretary-manoj-kumar-das-tenure-extension-succession-race-252810/", "news"),
    S("S523", "M A Siddique appointed Officer on Special Duty; to become next Tamil Nadu Chief Secretary in March 2027 (19 Dec 2026)", "ETV Bharat", "https://www.etvbharat.com/en/state/m-a-siddique-appointed-osd-to-become-next-tamil-nadu-chief-secretary-in-march-2027-enn26121903133", "news"),
    S("S524", "Government lists six new bills for the Winter Session beginning 21 Dec (18 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/govt-lists-6-new-bills-including-stricter-anti-doping-law-for-winter-session-of-parliament-beginning-dec-21/", "official-media"),
    S("S525", "India-EU trade pact may draw fresh investment, boost exports to Europe (20 Dec 2026)", "Business Standard", "https://business-standard.com/amp/economy/news/india-eu-trade-pact-may-draw-fresh-investment-boost-exports-to-europe-126122000308_1.html", "news"),
    S("S526", "Semicon 2.0 backgrounder (17 Sep 2026)", "PIB", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311220&reg=48&lang=2", "primary"),
    S("S527", "Government launches design guidelines under Semicon India 2.0 (19 Dec 2026)", "Telangana Today (IANS)", "https://telanganatoday.com/government-launches-design-guidelines-under-semicon-india-2-0", "news"),
    S("S528", "Maharashtra tables Rs 91,118.18 crore supplementary demands (7 Dec 2026)", "NationPress", "https://www.nationpress.com/national/maha-tables-indian-rupee9111818-cr-supplementary-demands", "news"),
    S("S529", "Assam tables Rs 16,955 crore supplementary budget for 2026-27 (15 Dec 2026)", "The Sentinel", "https://www.sentinelassam.com/north-east-india-news/assam-news/assam-tables-16955-crore-supplementary-budget-for-202627", "news"),
    S("S530", "MP tables Rs 10,792 crore second supplementary budget in Assembly (8 Dec 2026)", "Punjab Kesari", "https://english.punjabkesari.com/india/winter-session-mp-tables-rs-10792-cr-second-supplementary-budget-in-assembly", "news"),
    S("S531", "Jharkhand: Rs 7,741 crore supplementary budget tabled on second day of winter session (18 Dec 2026)", "The Hawk", "https://www.thehawk.in/news/states-and-uts/jharkhand/jkhand-assembly-winter-sessions-2nd-day-marred-by-uproar-rs-7741-cr-supplementary-budget-tabled", "news"),
    S("S532", "Lok Sabha passes the Central GST (Amendment) Bill, 2026, with the Integrated and Union Territory GST (Amendment) Bills (24 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/gst-system-fulfilled-vision-of-one-nation-and-one-market-says-fm-sitharaman-in-ls/", "official-media"),
    S("S533", "Rajya Sabha passes the National Anti-Doping (Amendment) Bill, 2026 (23 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/rs-passes-bill-to-align-penal-provisions-for-doping-with-revised-world-anti-doping-code/", "official-media"),
    S("S534", "Lok Sabha passes first batch of Supplementary Demands for Grants for 2026-27 (23 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/lok-sabha-passes-first-batch-of-supplementary-demands-for-grants-for-2026-27/", "official-media"),
    S("S535", "Parliament passes first batch of supplementary demands for grants; Rs 1.10 lakh crore net additional spending (23 Dec 2026)", "Devdiscourse (PTI)", "https://www.devdiscourse.com/article/business/4025160-parliament-passes-first-batch-of-supplementary-demands-for-grants-approves-rs-110-lakh-crore-in-additional-spending-for-fy", "news"),
    S("S536", "MHA appoints Dr Sharat Chauhan Delhi Chief Secretary from 1 January 2027 (22 Dec 2026)", "Elets eGov", "https://egov.eletsonline.com/2026/12/sharat-chauhan-delhi-chief-secretary/", "news"),
    S("S537", "Ashish Chandra Verma appointed Puducherry Chief Secretary (22 Dec 2026)", "Indian Masterminds", "https://indianmasterminds.com/news/ashish-chandra-verma-puducherry-chief-secretary-260232/", "news"),
    S("S538", "Senior IAS officer Sharat Chauhan named Delhi chief secretary (21 Dec 2026)", "ThePrint (PTI)", "https://theprint.in/india/senior-ias-officer-sharat-chauhan-named-delhi-chief-secretary/3132950/", "news"),
    S("S539", "India and European Union sign landmark Free Trade Agreement in Brussels (16 Dec 2026)", "All India Radio News", "https://newsonair.gov.in/india-and-european-union-sign-landmark-free-trade-agreement-in-brussels/", "official-media"),
    S("S540", "CBIC customs warehousing reforms from 1 January 2027: Circular 53/2026-Customs and Notifications 102 and 103/2026-Customs (N.T.) of 4 Dec 2026 (9 Dec 2026)", "A2Z Taxcorp", "https://a2ztaxcorp.net/cbic-ushers-in-major-customs-warehousing-reforms-from-january-1-2027-to-boost-ease-of-doing-business-and-trade-facilitation/", "news")
  );

  /* ---- state budget profiles, 2026-27 BE, Rs crore ---- */
  const F = (id, src, netExp, capOutlay, fd, fdPct, rd, debtPct, gsdp, top, notes) => ({id, fy: "2026-27 BE", netExp, capOutlay, fd, fdPct, rd, debtPct, gsdp, src: [src], vs: "S", top, notes});
  B.state_finance.push(
    F("BR", "S79", 324925, 39377, 39112, 3.0, 1143, 34, 1309155, [["Education", 70141], ["Rural development", 30387], ["Social welfare", 24710], ["Health", 20230], ["Energy", 18649]], ["Presented by Finance Minister Bijendra Prasad Yadav on 3 Feb 2026.", "Announces five expressways, a manufacturing cluster at Gaya, a defence corridor, a pharma park and a fintech city."]),
    F("MP", "S80", 388923, 78920, 71458, 3.9, 44, 32.5, 1848274, [["Education", 52917], ["Social welfare", 40400], ["Energy", 31843], ["Health", 24001], ["Rural development", 23579]], ["Presented by Deputy CM Jagdish Devda on 18 Feb 2026.", "Indore-Pithampur Economic Corridor allotted Rs 2,360 crore; telecom manufacturing zone in Gwalior; Space Tech Policy 2026."]),
    F("CG", "S81", 172000, 26500, 28900, 4.1, -2000, 21.4, 709553, [["Agriculture", 30708], ["Education", 27068], ["Social welfare", 13323], ["Health", 11153], ["Rural development", 9586]], ["Presented by Finance Minister O.P. Choudhary on 24 Feb 2026."]),
    F("PB", "S82", 166711, 18381, 39971, 4.1, -21955, 45.1, 980635, [["Education", 21503], ["Social welfare", 18775], ["Agriculture", 15281], ["Police", 9214], ["Health", 7787]], ["Presented by Finance Minister Harpal Singh Cheema on 8 Mar 2026.", "Highest liabilities ratio among the states profiled here."]),
    F("UK", "S83", 83543, 18153, 15989, 3.7, 2536, 28.5, 427716, [["Education", 13201], ["Agriculture", 6078], ["Rural development", 5533], ["Health", 4916], ["Social welfare", 4556]], ["Presented by CM Pushkar Singh Dhami on 9 Mar 2026.", "CM Hub and a Single Point of Contact skilling model linking polytechnics and ITIs."]),
    F("JH", "S84", 150106, 24791, 13596, 2.2, 15358, 25.8, 624868, [["Social welfare", 24900], ["Rural development", 19687], ["Education", 19320], ["Police", 8291], ["Health", 7997]], ["Presented by Finance Minister Radha Krishna Kishore on 24 Feb 2026.", "23 polytechnics to be upgraded as Jharkhand Institutes of Technology."]),
    F("GA", "S85", 28061, 6083, 4422, 3.4, 1667, 29.3, 131000, [["Energy", 5068], ["Education", 3868], ["Health", 2210], ["Transport", 1892], ["Water supply", 1215]], ["Presented by CM Pramod Sawant on 6 Mar 2026.", "Mukhyamantri Export Incentive Scheme: up to Rs 4 lakh a year for 50 MSMEs.", "Skill Enhancement Scheme under the Startup Policy 2025."]),
    F("HP", "S86", 50088, 3090, 9698, 3.5, -6577, 40.5, 277497, [["Education", 9806], ["Transport", 3297], ["Health", 3203], ["Agriculture", 2407], ["Social welfare", 2185]], ["Presented by CM Sukhvinder Singh Sukhu on 21 Mar 2026.", "Capital outlay is about 6% of spending, the lowest share among states profiled here."]),
    F("AS", "S87", 148029, 29451, 26186, 3.0, 0, 24, 871451, [["Education", 25873], ["Social welfare", 11934], ["Transport", 11504], ["Health", 8998], ["Police", 7140]], ["Presented by Finance Minister Jayanta Mallabaruah on 10 Jul 2026, after the April 2026 election.", "Roads capital spending Rs 10,042 crore; Guwahati growth centre Rs 2,100 crore."]),
    F("TR", "S88", 33668, 8394, 6752, null, 1616, null, null, [["Education", 4318], ["Rural development", 3163], ["Police", 2693], ["Agriculture", 2071], ["Social welfare", 2033]], ["Presented by Finance Minister Pranajit Singha Roy on 16 Mar 2026.", "Agartala AI City; overseas placement scheme for nursing, ITI and diploma students.", "GSDP and ratios not stated in the PRS analysis."]),
    F("ML", "S89", 29292, 7439, 2672, 3.5, 4771, 42, 76320, [["Education", 4267], ["Transport", 3020], ["Health", 2467], ["Rural development", 2005], ["Agriculture", 1710]], ["Presented by CM Conrad Sangma on 23 Feb 2026.", "CM ELEVATE schemes for young entrepreneurs."]),
    F("MZ", "S90", 16684, 2588, 1669, 3.8, 900, 43.5, 43817, [["Education", 2283], ["Rural development", 1322], ["Energy", 1003], ["Agriculture", 940], ["Health", 909]], ["Presented by CM Lalduhoma on 26 Feb 2026."]),
    F("NL", "S91", 20952, 2978, 1455, 3.0, 1522, 41.03, 48500, [["Education", 2881], ["Police", 2138], ["Agriculture", 1336], ["Transport", 1099], ["Rural development", 1094]], ["Presented by CM Neiphiu Rio on 26 Mar 2026.", "Agro-based Produce Logistic Support Scheme, Rs 5 crore; Apprenticeship and Placement Exchange."]),
    F("SK", "S92", 17630, 5895, 5251, 8.3, 645, 30, 62962, [["Education", 2236], ["Agriculture", 1278], ["Energy", 1145], ["Health", 996], ["Transport", 975]], ["Presented by CM Prem Singh Tamang on 20 Jul 2026.", "Source inconsistency: the PRS text gives GSDP Rs 62,962 crore, its table Rs 62,973 crore. The text figure is used."]),
    F("AR", "S93", 35295, 8231, 4551, 11, 3672, 35.1, 41341, [["Transport", 3334], ["Education", 3295], ["Agriculture", 2161], ["Energy", 2143], ["Police", 2011]], ["Presented by Deputy CM Chowna Mein on 10 Mar 2026.", "ARUN MSME Mission."]),
    F("MN", "S94", 24528, 4716, 1421, 2.1, 3295, 29, 68823, [["Education", 3232], ["Police", 2739], ["Social welfare", 1806], ["Rural development", 1511], ["Health", 1423]], ["Presented by CM Khemchand on 9 Mar 2026.", "PRS reports 44% of sanctioned government posts vacant."]),
    F("DL", "S95", 99446, 17624, 16966, null, 9092, null, null, [["Education", 19066], ["Health", 13034], ["Transport", 10303], ["Social welfare", 10200], ["Energy", 3938]], ["Presented by CM Rekha Gupta on 24 Mar 2026.", "New Warehousing Policy; Startup, Semiconductor and Drone policies.", "GSDP and ratios not stated in the PRS analysis."]),
    F("JK", "S96", 105958, 25236, 14685, 4.6, 9378, 48, 315822, [], ["Presented by CM Omar Abdullah on 6 Feb 2026.", "Liabilities figure is the end of 2024-25, not 2026-27.", "No sector ranking published in the PRS analysis."]),
    F("PY", "S97", 13249, null, 1284, 2.1, -150, null, 61460, [], ["Presented by CM N. Rangasamy on 24 Aug 2026, after the April 2026 election.", "Capital outlay, liabilities and sector allocations not stated in the PRS analysis."])
  );
  /* Supplementary demands tabled after the budget; the profile figures stay at the original estimates. */
  const SUP = (id, src, note) => { const f = B.state_finance.find(x => x.id === id); f.src.push(src); f.notes.push(note); };
  SUP("AS", "S529", "Supplementary demands of Rs 16,955.04 crore tabled on 14 Dec 2026; figures above are the original estimates.");
  SUP("MP", "S530", "Second supplementary budget of about Rs 10,792.89 crore tabled on 8 Dec 2026; figures above are the original estimates.");
  SUP("JH", "S531", "Second supplementary budget of Rs 7,741 crore tabled in the winter session (reported 18 Dec 2026); figures above are the original estimates.");
  const FIN = new Set(B.state_finance.map(f => f.id));
  B.states.forEach(s => { if (FIN.has(s.id) && s.depth === "foundation") s.depth = "finance"; });

  /* ---- Chief Secretaries / Advisers ---- */
  let n = 18;
  const O = (gov, name, batch, cadre, post, since, retire, src, vs, note) => ({id: "O" + (n++), name, svc: "IAS", batch, cadre, post, since, prev: [], retire, gov, src, vs, ...(note ? {note} : {})});
  B.officials.push(
    O("BR", "Pratyaya Amrit", 1991, "Bihar", "Chief Secretary, Government of Bihar", "2025-09-01", "Superannuation 31 Jul 2027 (civil list)", ["S98"], "P"),
    O("MP", "Ashok Barnwal", 1991, "Madhya Pradesh", "Chief Secretary, Government of Madhya Pradesh", "2026-07-23", null, ["S99"], "S", "Succeeded Anurag Jain, who moved to NITI Aayog as CEO."),
    O("CG", "Vikas Sheel", 1994, "Chhattisgarh", "Chief Secretary, Government of Chhattisgarh", "2025-09", null, ["S112"], "S", "Appointment cleared Sep 2025; formal notification not seen. Confirm current holder."),
    O("PB", "K.A.P. Sinha", 1992, "Punjab", "Chief Secretary, Government of Punjab", "2024-10-09", null, ["S113", "S114"], "X"),
    O("HP", "K.K. Pant", 1993, "Himachal Pradesh", "Chief Secretary (additional charge), Government of Himachal Pradesh", "2026-06-01", null, ["S100"], "S", "Additional charge after Sanjay Gupta retired on 31 May 2026; regular appointment not seen."),
    O("UK", "Anand Bardhan", 1992, "Uttarakhand", "Chief Secretary, Government of Uttarakhand", "2025-03-31", null, ["S111", "S502"], "S", "Took charge on 31 Mar 2025 (PTI report)."),
    O("JH", "Avinash Kumar", null, "Jharkhand", "Chief Secretary, Government of Jharkhand", "2025-09-30", null, ["S101"], "S"),
    O("GA", "V. Candavelou", 1997, "AGMUT", "Chief Secretary, Government of Goa", "2024-11-07", null, ["S110"], "X", "Confirmed by the Goa government secretaries page, 2026."),
    O("AS", "Ravi Kota", 1993, "Assam-Meghalaya", "Chief Secretary, Government of Assam", "2024-04-01", "Second extension to 30 Apr 2027", ["S102"], "S"),
    O("ML", "Sampath Kumar", 1997, "Assam-Meghalaya", "Chief Secretary, Government of Meghalaya", "2026-11-30", null, ["S103"], "S", "Succeeded Shakil P. Ahammed on his retirement."),
    O("NL", "Sentiyanger Imchen", 1991, "Nagaland", "Chief Secretary, Government of Nagaland", "2025-08-01", null, ["S107"], "P"),
    O("MN", "Puneet Kumar Goel", 1991, "AGMUT", "Chief Secretary, Government of Manipur", "2025-07", null, ["S108"], "S"),
    O("SK", "Ravindra Telang", null, "Sikkim", "Chief Secretary, Government of Sikkim", "2025-01", null, ["S109"], "X", "Confirmed as Chief Secretary on the Sikkim government who's who page, Dec 2026."),
    O("MZ", "Khilli Ram Meena", 1993, "AGMUT", "Chief Secretary, Government of Mizoram", "2024-11-21", null, ["S110"], "O"),
    O("AR", "Manish Kumar Gupta", 1991, "AGMUT", "Chief Secretary, Government of Arunachal Pradesh", "2024-09-16", null, ["S110"], "O"),
    O("TR", "Jitendra Kumar Sinha", 1996, "Tripura", "Chief Secretary, Government of Tripura", null, null, ["S115"], "X", "Also listed as Chief Secretary on the Tripura government senior officers page (undated, read Dec 2026)."),
    O("DL", "Rajeev Verma", 1992, "AGMUT", "Chief Secretary, Government of NCT of Delhi", "2025-10-01", null, ["S106"], "S"),
    O("JK", "Sajjan Singh Yadav", 1995, "AGMUT", "Chief Secretary, UT of Jammu and Kashmir", "2026-11-18", null, ["S504", "S503"], "X", "Appointment reported by All India Radio from the MHA order of 24 Oct 2026; taking charge on 18 Nov 2026 reported by Greater Kashmir. Shailendra Kumar held additional charge from 2 Nov 2026. Published on the owner's approval, 7 Dec 2026."),
    O("PY", "Sharat Chauhan", 1994, "AGMUT", "Chief Secretary, Government of Puducherry", "2024-02-14", null, ["S110"], "X", "Confirmed by the Puducherry government secretaries page and 2026 government orders."),
    O("LA", "Ashish Kundra", 1996, "AGMUT", "Chief Secretary, UT of Ladakh", "2026-01-01", null, ["S105"], "P"),
    O("CH", "Hiriadka Rajesh Prasad", 1995, "AGMUT", "Chief Secretary, UT of Chandigarh", "2025-10-07", null, ["S516", "S517"], "P", "In charge from 7 Oct 2025 (afternoon) per the Chandigarh Administration list, read 14 Dec 2026; MHA appointment of 4 Oct 2025 reported by The Tribune. Succeeded Mandip Singh Brar (interim, 1 to 7 Oct 2025)."),
    O("AN", "Chandra Bhushan Kumar", 1995, "AGMUT", "Chief Secretary, UT of Andaman and Nicobar Islands", "2024-11-25", null, ["S110"], "O"),
    O("LD", "Sandeep Kumar", 1997, "AGMUT", "Adviser to the Administrator, UT of Lakshadweep", "2023-07-17", null, ["S110"], "O"),
    O("DD", "Amit Singla", 2003, "AGMUT", "Adviser to the Administrator, UT of Dadra and Nagar Haveli and Daman and Diu", "2023-03-27", null, ["S110"], "O")
  );

  /* ---- election-time tallies ---- */
  const T = (id, tally, note, src, vs) => { const s = B.states.find(x => x.id === id); s.tally = tally; s.tallyNote = note; s.src = [...new Set([...(s.src || []), ...src])]; s.tallyVs = vs; };
  const ECI = "Election-time result (ECI), all seats.";
  T("GJ", [["BJP", 156], ["INC", 17], ["AAP", 5], ["IND", 3], ["SP", 1]], ECI, ["S116"], "P");
  T("KA", [["INC", 135], ["BJP", 66], ["JD(S)", 19], ["IND", 2], ["KRPP", 1], ["SKP", 1]], ECI, ["S117"], "P");
  T("TG", [["INC", 64], ["BRS", 39], ["BJP", 8], ["AIMIM", 7], ["CPI", 1]], ECI, ["S118"], "P");
  T("MP", [["BJP", 163], ["INC", 66], ["BAP", 1]], ECI, ["S119"], "P");
  T("RJ", [["BJP", 115], ["INC", 69], ["BAP", 3], ["BSP", 2], ["RLD", 1], ["IND", 8]], "Election-time result (ECI). 199 of 200 seats polled in Nov 2023; the parties listed account for 198. One seat not itemised here.", ["S120"], "P");
  T("MZ", [["ZPM", 27], ["MNF", 10], ["BJP", 2], ["INC", 1]], ECI, ["S121"], "P");
  T("CG", [["BJP", 54], ["INC", 35], ["GGP", 1]], ECI, ["S122"], "P");
  T("AP", [["TDP", 135], ["JSP", 21], ["YSRCP", 11], ["BJP", 8]], ECI + " NDA (TDP, JSP, BJP) 164.", ["S123"], "P");
  T("OD", [["BJP", 78], ["BJD", 51], ["INC", 14], ["IND", 3], ["CPI(M)", 1]], ECI, ["S124"], "P");
  T("AR", [["BJP", 46], ["NPP", 5], ["NCP", 3], ["IND", 3], ["PPA", 2], ["INC", 1]], ECI, ["S125"], "P");
  T("SK", [["SKM", 31], ["SDF", 1]], "Election-time result, Jun 2024 (news report of ECI figures).", ["S126"], "S");
  T("UP", [["BJP", 255], ["SP", 111], ["AD(S)", 12], ["RLD", 8], ["NISHAD", 6], ["SBSP", 6], ["INC", 2], ["JSD(L)", 2], ["BSP", 1]], ECI, ["S127"], "P");
  T("GA", [["BJP", 20], ["INC", 11], ["IND", 3], ["AAP", 2], ["MGP", 2], ["GFP", 1], ["RGP", 1]], ECI, ["S128"], "P");
  T("UK", [["BJP", 47], ["INC", 19], ["BSP", 2], ["IND", 2]], ECI, ["S129"], "P");
  T("PB", [["AAP", 92], ["INC", 18], ["SAD", 3], ["BJP", 2], ["BSP", 1], ["IND", 1]], ECI, ["S130"], "P");
  T("HR", [["BJP", 48], ["INC", 37], ["IND", 3], ["INLD", 2]], ECI, ["S131"], "P");
  T("JK", [["JKNC", 42], ["BJP", 29], ["INC", 6], ["JKPDP", 3], ["JPC", 1], ["IND", 7]], "Election-time result (ECI). Parties listed account for 88 of 90; two single-seat winners not itemised here.", ["S132"], "P");
  T("JH", [["JMM", 34], ["BJP", 21], ["INC", 16], ["RJD", 4], ["CPI(ML)L", 2], ["AJSU", 1], ["LJP(RV)", 1], ["JLKM", 1]], "Election-time result (ECI). Parties listed account for 80 of 81; one seat not itemised here.", ["S133"], "P");
  T("TR", [["BJP", 32], ["TMP", 13], ["CPI(M)", 11], ["INC", 3], ["IPFT", 1]], ECI, ["S134"], "P");
  T("ML", [["NPP", 26], ["UDP", 11], ["INC", 5], ["AITC", 5], ["VPP", 4], ["BJP", 2], ["HSPDP", 2], ["PDF", 2], ["IND", 2]], "Election-time result, Mar 2023, 59 of 60 seats (poll in one seat was held later). Secondary reports of ECI figures.", ["S135", "S136"], "S");
  T("NL", [["NDPP", 25], ["BJP", 12], ["NCP", 7], ["NPP", 5], ["IND", 4], ["LJP(RV)", 2], ["NPF", 2], ["RPI(A)", 2], ["JD(U)", 1]], "Election-time result, Mar 2023 (secondary table of ECI figures).", ["S136", "S135"], "S");
  T("DL", [["BJP", 48], ["AAP", 22]], ECI + " INC won no seat.", ["S137"], "P");
  T("HP", [["INC", 40], ["BJP", 25], ["IND", 3]], ECI, ["S138"], "P");
  T("MN", [["BJP", 32]], "Election-time result, Mar 2022: BJP 32 of 60 (news report). Other parties not itemised yet.", ["S139"], "S");

  /* ---- coverage ---- */
  const cs = B.coverage.find(c => c.cat === "cs");
  if (cs) { cs.k = "Chief Secretaries or Advisers (36 States/UTs)"; cs.target = 36; }
  const sf = B.coverage.find(c => c.cat === "state_finance");
  if (sf) { sf.k = "State budget profiles 2026-27 (28 states + 3 UTs with legislatures)"; sf.target = 31; }
  B.coverage.push({k: "States/UTs with senior secretariat officials beyond the Chief Secretary", target: 36, cat: "secretariat"});
  B.coverage.push({k: "State councils of ministers (31 legislatures)", target: 31, cat: "cabinets"});
  B.coverage.push({k: "Election-time seat tallies (31 legislatures)", target: 31, cat: "tally"});
})(window.BGI);
