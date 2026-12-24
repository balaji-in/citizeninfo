// Built-in bilingual Ask TCI Q&A Helper covering all 30 departments, RWAs, Schools, Tenants, Business, Schemes & Locations
import { GUIDES, GUIDE_ALIASES } from '../data/guides.js';
import { DEPARTMENTS } from '../data/departments.js';
import { DISTRICTS, GHMC_CIRCLES, HELPLINES } from '../data/locations.js';
import { CHECKLISTS } from '../data/checklists.js';
import { GUIDE_SOURCES } from '../data/sources.js';
import { pick } from './i18n.js';

const INTENT_RULES = [
  {
    keywords: ['bee', 'beekeeping', 'apiculture', 'honey', 'nbhm', 'madhukranti', 'తేనెటీగ', 'తేనె'],
    guideId: 'beekeeping-apiculture-nbhm-madhukranti',
    checklistId: null,
    answer: {
      en: 'Under the National Beekeeping & Honey Mission (NBHM) and Telangana Horticulture Department, farmers, rural youth, and SHGs can get subsidized bee boxes, honey extractors, free training, and Madhukranti portal registration (madhukranti.in) through the District Horticulture & Sericulture Officer (DHSO).',
      te: 'నేషనల్ బీకీపింగ్ & హనీ మిషన్ (NBHM) మరియు తెలంగాణ ఉద్యాన శాఖ కింద రైతులు, గ్రామీణ యువత & SHGలకు తేనెటీగల పెట్టెలు, తేనె సేకరణ పరికరాలు & శిక్షణపై సబ్సిడీ లభిస్తుంది. madhukranti.in మరియు జిల్లా ఉద్యాన అధికారి (DHSO) ద్వారా దరఖాస్తు చేయండి.'
    }
  },
  {
    keywords: ['pearl', 'mussel', 'ornamental fish', 'pmmsy', 'biofloc', 'aquaculture', 'ముత్యాల', 'ముత్యం', 'చేపల పెంపకం'],
    guideId: 'pmmsy-freshwater-pearl-ornamental',
    checklistId: null,
    answer: {
      en: 'Under Pradhan Mantri Matsya Sampada Yojana (PMMSY), Telangana citizens can get 40% (General) and 60% (SC/ST/Women) capital subsidy for Freshwater Pearl Farming units, Ornamental Fish breeding, Biofloc, RAS, and fish ponds. Register on nfdp.dof.gov.in and submit a DPR to your District Fisheries Officer (DFO).',
      te: 'ప్రధానమంత్రి మత్స్య సంపద యోజన (PMMSY) కింద మంచినీటి ముత్యాల సాగు, అలంకరణ చేపలు, బయోఫ్లాక్ & RAS యూనిట్లకు జనరల్ వారికి 40%, SC/ST/మహిళలకు 60% మూలధన సబ్సిడీ లభిస్తుంది. nfdp.dof.gov.in లో నమోదు చేసి జిల్లా మత్స్య అధికారి (DFO) కు DPR సమర్పించండి.'
    }
  },
  {
    keywords: ['pmegp', 'pmfme', 't-idea', 't-pride', 'small industry', 'msme funding', 'subsidy loan', 'vishwakarma', 'mudra', 'చిన్న పరిశ్రమ', 'సబ్సిడీ రుణం'],
    guideId: 'pmegp-telangana-enterprise-loan',
    checklistId: 'business-reg',
    answer: {
      en: 'Small industries and entrepreneurs in Telangana can access multiple verified funding schemes: PMEGP (15%–35% subsidy on up to ₹50L manufacturing / ₹20L service via kviconline.gov.in), PMFME (35% food-processing subsidy up to ₹10L), T-IDEA & T-PRIDE (15%–45% state investment subsidies via ipass.telangana.gov.in), and PM Vishwakarma (₹15,000 toolkit + ₹1L–₹2L loans at 5%).',
      te: 'తెలంగాణలో చిన్న పరిశ్రమలకు PMEGP (₹50L వరకు 15%–35% సబ్సిడీ), PMFME ఆహార శుద్ధి (₹10L వరకు 35% సబ్సిడీ), T-IDEA & T-PRIDE రాష్ట్ర రాయితీలు (ipass.telangana.gov.in) మరియు PM విశ్వకర్మ (₹15,000 టూల్‌కిట్ + 5% వడ్డీతో ₹3L రుణాలు) అందుబాటులో ఉన్నాయి.'
    }
  },
  {
    keywords: ['sheep', 'goat', 'poultry', 'livestock', 'nlm', 'dairy farm', 'గొర్రెలు', 'మేకలు', 'కోళ్లు'],
    guideId: 'nlm-livestock-entrepreneurship-subsidy',
    checklistId: null,
    answer: {
      en: 'Under the National Livestock Mission (NLM), individuals, FPOs, SHGs, and entrepreneurs can receive a 50% back-ended capital subsidy (up to ₹50 Lakh) for sheep/goat breeding farms, rural poultry hatcheries, piggery, and fodder/silage units by applying on nlm.udyamimitra.in.',
      te: 'నేషనల్ లైవ్‌స్టాక్ మిషన్ (NLM) కింద గొర్రెలు/మేకల పెంపకం, గ్రామీణ కోళ్ల ఫారాలు & పశుగ్రాస యూనిట్లకు ₹50 లక్షల వరకు 50% మూలధన సబ్సిడీ లభిస్తుంది. nlm.udyamimitra.in లో ఆన్‌లైన్ దరఖాస్తు చేయండి.'
    }
  },
  {
    keywords: ['hypothecation', 'form 35', 'loan closure', 'hp termination', 'bank noc', 'హైపోతికేషన్', 'లోన్ తొలగింపు'],
    guideId: 'vehicle-hypothecation-removal',
    checklistId: 'hypothecation-removal',
    answer: {
      en: 'To remove bank loan hypothecation from your Telangana vehicle RC: collect your Bank Loan Closure NOC (valid 90 days) + 2 signed copies of Form 35 from your lender, apply under “Hypothecation Termination” on vahan.parivahan.gov.in, pay the statutory fee, and receive your clean updated RC smart card.',
      te: 'వాహన RC నుండి బ్యాంకు హైపోతికేషన్ తొలగించడానికి బ్యాంకు లోన్ క్లోజర్ NOC (90 రోజుల గడువు) & ఫారమ్ 35 (2 కాపీలు) తో vahan.parivahan.gov.in లో దరఖాస్తు చేయండి.'
    }
  },
  {
    keywords: ['ownership transfer', 'form 29', 'form 30', 'used car', 'second hand', 'rc transfer', 'వాహన బదిలీ', 'RC బదిలీ'],
    guideId: 'vehicle-rc-transfer',
    checklistId: 'rc-ownership-transfer',
    answer: {
      en: 'To transfer ownership of a used vehicle in Telangana: clear all pending e-challans and bank hypothecation first, sign Form 29 (2 copies) & Form 30, apply on vahan.parivahan.gov.in within 14 days (45 days inter-state), and complete verification at the buyer’s RTA office.',
      te: 'పాత వాహన యాజమాన్య బదిలీకి ముందుగా పెండింగ్ ఈ-చలాన్లు & హైపోతికేషన్ క్లియర్ చేసి, ఫారమ్ 29 & 30 తో 14 రోజుల్లోపు vahan.parivahan.gov.in లో దరఖాస్తు చేయండి.'
    }
  },
  {
    keywords: ['zero fir', 'any police station', 'jurisdiction', 'జీరో FIR', 'జీరో ఎఫ్ఐఆర్'],
    guideId: 'zero-fir-rights',
    checklistId: null,
    answer: {
      en: 'Under BNSS Section 173(1), you can file a Zero FIR at ANY police station in Telangana or India regardless of where the crime occurred. The station MUST register it immediately, give you a free signed copy, preserve medical/forensic evidence, and officially transfer it to the jurisdictional police station.',
      te: 'BNSS సెక్షన్ 173(1) ప్రకారం నేరం ఎక్కడ జరిగినా ఏ పోలీస్ స్టేషన్‌లోనైనా జీరో FIR దాఖలు చేయవచ్చు—పోలీసులు తప్పనిసరిగా నమోదు చేసి ఉచిత కాపీ ఇచ్చి సంబంధిత స్టేషన్‌కు బదిలీ చేయాలి.'
    }
  },
  {
    keywords: ['tenant verification', 'domestic help', 'maid verification', 'hawk eye', 'అద్దెదారు వెరిఫికేషన్', 'పనిమనిషి వెరిఫికేషన్'],
    guideId: 'tenant-domestic-help-police-verification',
    checklistId: 'tenant-checklist',
    answer: {
      en: 'Landlords in Hyderabad, Cyberabad, and Rachakonda should submit Tenant and Domestic Help Police Verification via Hyderabad Police Hawk Eye (hyderabadpolice.gov.in/HawkEye.html), Cyberabad Police forms (cyberabadpolice.gov.in/information/forms.html), or the Telangana Police Citizen Portal.',
      te: 'హైదరాబాద్, సైబరాబాద్ & రాచకొండ పరిధిలోని ఇంటి యజమానులు Hawk Eye యాప్, సైబరాబాద్ పోలీస్ ఫారమ్ లేదా తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ ద్వారా అద్దెదారు/పనివారి వెరిఫికేషన్ నమోదు చేయవచ్చు.'
    }
  },
  {
    keywords: ['business', 'company', 'startup', 'shop', 'trade licence', 'udyam', 'msme', 'gst', 'ipass', 'professional tax', 'we hub', 'వ్యాపారం', 'దుకాణం', 'లైసెన్స్'],
    guideId: 'sole-proprietorship-setup',
    checklistId: 'business-reg',
    answer: {
      en: 'To register a business in Telangana: (1) Get a 100% free MSME Udyam certificate on udyamregistration.gov.in, (2) Register within 30 days under Telangana Shops & Establishments (labour.telangana.gov.in; ₹100–₹500+ slab, renew Nov 1–Dec 1), (3) Take a GHMC/Municipal Trade Licence & GST if above threshold, and (4) Use TG-iPASS (ipass.telangana.gov.in) for 15–30 day deemed industrial clearances. New firms get a 5-year PTEC Professional Tax exemption.',
      te: 'తెలంగాణలో వ్యాపారం ప్రారంభించడానికి: (1) udyamregistration.gov.in లో ఉచిత MSME ఉద్యమ్ పొందండి, (2) 30 రోజుల్లో labour.telangana.gov.in లో షాప్స్ యాక్ట్ నమోదు చేయండి, (3) మున్సిపల్ ట్రేడ్ లైసెన్స్ & GST పొందండి, (4) పరిశ్రమలకు TG-iPASS లో 15–30 రోజుల్లో అనుమతులు లభిస్తాయి.'
    }
  },
  {
    keywords: ['rwa', 'resident welfare', 'apartment', 'society', 'gated', 'maintenance', 'rera', 'builder', 'corpus', 'అపార్ట్‌మెంట్', 'సొసైటీ', 'బిల్డర్'],
    guideId: 'rwa-resident-welfare',
    checklistId: 'rwa-reg',
    answer: {
      en: 'Resident Welfare Associations in Telangana register via IGRS (registration.telangana.gov.in) under the Telangana Societies Registration Act, 2001 (min 7 members, 3 committee members, ₹2,000 fee) or under the Apartments Act 1987 / MACS Act 1995. Monthly maintenance up to ₹7,500/flat is GST-exempt. For builder delays or missing amenities in projects ≥500 sq.m / ≥8 flats, file Form-M/N on rera.telangana.gov.in (₹1,000 fee).',
      te: 'తెలంగాణలో RWA ను కనీసం 7 సభ్యులు & 3 కమిటీ సభ్యులతో IGRS ద్వారా (₹2,000 ఫీజు) రిజిస్టర్ చేయవచ్చు. నెలకు ₹7,500 వరకు మెయింటెనెన్స్‌కు GST లేదు. బిల్డర్ ఆలస్యం లేదా లోపాలపై rera.telangana.gov.in లో ₹1,000 ఫీజుతో ఫిర్యాదు చేయవచ్చు.'
    }
  },
  {
    keywords: ['school', 'private school', 'fee', 'rte', 'pscms', 'deo', 'gurukul', 'kgbv', 'ssc', 'books', 'uniform', 'పాఠశాల', 'స్కూల్', 'ఫీజు', 'గురుకులం'],
    guideId: 'public-private-schools',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'All private schools in Telangana must publish class-wise fees on schooledu.telangana.gov.in. Charging donations/capitation or holding admission tests for young kids is banned under RTE Section 13. Report excess fee hikes or forced uniform/book sales online via PSCMS (schooledu.telangana.gov.in) or to your DEO (Helpline: 1800-425-7462). Free quality alternatives include Model Schools, KGBVs, and Gurukuls (Class 5 TG-CET).',
      te: 'తెలంగాణలోని ప్రైవేట్ స్కూళ్లన్నీ schooledu.telangana.gov.in లో ఫీజులు ప్రకటించాలి. డొనేషన్లు లేదా ప్రవేశ పరీక్షలు RTE కింద నిషేధం. అధిక ఫీజులపై PSCMS పోర్టల్‌లో లేదా DEO కు ఫిర్యాదు చేయవచ్చు (హెల్ప్‌లైన్: 1800-425-7462).'
    }
  },
  {
    keywords: ['tenant', 'rent', 'landlord', 'deposit', 'eviction', 'lease', 'agreement', 'stamp duty', 'lockout', 'అద్దె', 'అద్దెదారు', 'యజమాని', 'డిపాజిట్'],
    guideId: 'tenant-rights-renting',
    checklistId: 'tenant-checklist',
    answer: {
      en: 'Most modern rentals in Hyderabad/Telangana (>₹3,500 rent or <15 yrs old) are exempt from the 1960 Rent Control Act, so your written Rental Agreement governs everything. Stamp duty on an 11-month agreement is 0.4% of (total rent + deposit); leases of 12+ months MUST be registered at the SRO. Landlords cannot legally lock you out or cut utilities without due process, and White Ration Card tenants can claim Gruha Jyothi.',
      te: 'ఆధునిక అద్దె ఇళ్లన్నీ మీ రాతపూర్వక అద్దె ఒప్పందం పైనే ఆధారపడి ఉంటాయి. 11 నెలల ఒప్పందానికి (మొత్తం అద్దె + డిపాజిట్)పై 0.4% స్టాంప్ డ్యూటీ; 12+ నెలల లీజుకు SRO రిజిస్ట్రేషన్ తప్పనిసరి. యజమాని అక్రమంగా తాళం వేయడం లేదా కరెంటు కట్ చేయడం నేరం.'
    }
  },
  {
    keywords: ['consumer', 'mrp', 'weight', 'defective', 'refund', 'metrology', 'jagriti', 'daakhil', '1915', 'వినియోగదారు', 'తూకం'],
    guideId: 'consumer-rights-telangana',
    checklistId: null,
    answer: {
      en: 'No shop or theatre may charge above printed MRP. Start with a free pre-litigation complaint on 1915 (consumerhelpline.gov.in), report weight/MRP violations to Legal Metrology (tglm.cgg.gov.in), or file online on e-jagriti.gov.in (₹0 court fee for paid claims up to ₹5 Lakh; District Commission covers up to ₹50 Lakh).',
      te: 'ఏ దుకాణం MRP కంటే ఎక్కువ వసూలు చేయకూడదు. ముందుగా 1915 లో ఉచిత ఫిర్యాదు చేయండి లేదా e-jagriti.gov.in లో ఆన్‌లైన్ కేసు దాఖలు చేయండి (₹5 లక్షల వరకు కోర్టు ఫీజు ₹0).'
    }
  },
  {
    keywords: ['labour', 'minimum wage', 'salary', 'bocw', 'construction', 'worker', 'deet', 'iti', 'factory', 'కార్మిక', 'వేతనం', 'నిర్మాణ'],
    guideId: 'labour-employment-rights',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Telangana enforces Zone I/II/III minimum wages (₹14,000–₹20,000/month bands + 2× overtime). Registered construction workers (TBOCWWB) receive ₹6 Lakh accidental death cover and ₹30,000 marriage/maternity grants. Job seekers can use DEET (deet.telangana.gov.in) free of cost. Labour helpdesk: 8333923734.',
      te: 'తెలంగాణలో కనీస వేతనాలు (₹14,000–₹20,000 శ్రేణి) మరియు ఓవర్‌టైమ్‌కు రెట్టింపు వేతనం అమలులో ఉంది. భవన నిర్మాణ కార్మికులకు ₹6 లక్షల ప్రమాద బీమా & ₹30 వేల వివాహ/ప్రసూతి సహాయం అందుతుంది.'
    }
  },
  {
    keywords: ['borewell', 'groundwater', 'walta', 'బోర్‌వెల్', 'భూగర్భ జలం'],
    guideId: 'walta-borewell-permission',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Under the Telangana WALTA Act, 2002, drilling a new borewell requires prior online permission via MeeSeva (Form 2 → Form 3 permit in ~14–15 days, minimum 250m spacing from public drinking water sources).',
      te: 'WALTA చట్టం 2002 ప్రకారం కొత్త బోర్‌వెల్ వేయడానికి మీసేవ ద్వారా ఫారమ్-2 ముందస్తు అనుమతి తప్పనిసరి (తాగునీటి బోరుకు 250 మీ. దూరం).'
    }
  },
  {
    keywords: ['tree', 'felling', 'sapling', 'forest', 'snake', 'wildlife', '1926', 'చెట్లు', 'వన్యప్రాణి', 'పాము'],
    guideId: 'tree-felling-wildlife-1926',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Cutting non-exempt trees on private plots or apartments requires Form-13 permission via MeeSeva/Forest Dept (G.O. 61). For wildlife or snake rescue, call 1926 / 1800-425-5364 (Hyderabad snake rescue: 98660-59903).',
      te: 'చెట్ల నరికివేతకు మీసేవ/అటవీ శాఖ ఫారమ్-13 అనుమతి తప్పనిసరి. పాములు & వన్యప్రాణి రక్షణకు 1926కు కాల్ చేయండి.'
    }
  },
  {
    keywords: ['pollution', 'noise', 'smoke', 'tgpcb', 'janavani', '10741', 'కాలుష్యం'],
    guideId: 'tgpcb-pollution-complaints',
    checklistId: null,
    answer: {
      en: 'Report industrial smoke, chemical smells, lake effluent dumping, or high-decibel noise to TGPCB on 10741 or upload geo-tagged photos directly on Janavani (telangana-ccr.glensserver.com).',
      te: 'పరిశ్రమల పొగ, రసాయన వాసన లేదా కాలుష్యంపై TGPCB 10741 లేదా జనవాణి పోర్టల్‌లో ఫోటోతో ఫిర్యాదు చేయండి.'
    }
  },
  {
    keywords: ['lrs', 'layout', 'hydraa', 'ftl', 'unapproved plot', 'లేఅవుట్', 'చెరువు'],
    guideId: 'lrs-layout-regularisation',
    checklistId: 'bhu-bharati',
    answer: {
      en: 'Check LRS plot regularisation status and pay fees on lrs.telangana.gov.in. Plots inside lake FTL/Buffer zones (HYDRAA) or IGRS Section 22A Prohibited List are strictly ineligible for LRS or building permits.',
      te: 'LRS స్థితి & ఫీజు చెల్లింపు కోసం lrs.telangana.gov.in చూడండి. చెరువు FTL/బఫర్ లేదా 22-A నిషేధిత భూములకు LRS వర్తించదు.'
    }
  },
  {
    keywords: ['bpass', 'tg-bpass', 'ts-bpass', 'building permission', 'occupancy certificate', 'భవన అనుమతి'],
    guideId: 'tgbpass-building-permits',
    checklistId: 'bhu-bharati',
    answer: {
      en: 'Apply for Telangana building permits on tgbpass.telangana.gov.in: plots ≤75 sq.yds get ₹1 instant registration; plots ≤500 sq.m (≤10m) get instant self-certified approval; larger/commercial projects follow a 21-day single-window SLA (Helpline 1800-599-2266).',
      te: 'tgbpass.telangana.gov.in లో ≤75 చ.గజాలకు ₹1 తక్షణ నమోదు, ≤500 చ.మీ వరకు స్వీయ ధృవీకరణ & పెద్ద భవనాలకు 21 రోజుల ఏకగవాక్ష అనుమతి లభిస్తుంది.'
    }
  },
  {
    keywords: ['sand', 'ssmms', 'tgmdc', '155242', 'isuka', 'ఇసుక'],
    guideId: 'ssmms-online-sand-booking',
    checklistId: null,
    answer: {
      en: 'Book government-priced sand directly via TGMDC SSMMS (onlinebooking.sand.telangana.gov.in) with live GPS lorry tracking. Report loading delays or overcharging on toll-free 155242.',
      te: 'TGMDC SSMMS పోర్టల్ (onlinebooking.sand.telangana.gov.in) లో ప్రభుత్వ ధరకే ఆన్‌లైన్ ఇసుక బుక్ చేసుకోవచ్చు. హెల్ప్‌లైన్: 155242.'
    }
  },
  {
    keywords: ['temple', 'yadadri', 'bhadrachalam', 'vemulawada', 'basara', 'darshan', 'seva', 'endowments', 'ఆలయం', 'యాదాద్రి', 'భద్రాచలం', 'దర్శనం'],
    guideId: 'endowments-temple-sevas',
    checklistId: null,
    answer: {
      en: 'Book official Special Entry Darshan, Arjitha Sevas, and temple cottages directly on yadadritemple.telangana.gov.in, bhadradritemple.telangana.gov.in, vemulawadatemple.org, or T-App Folio—avoid fake Google Ad sites.',
      te: 'యాదాద్రి, భద్రాచలం, వేములవాడ & బాసర ఆలయాల దర్శనం & సేవలను అధికారిక ఆలయ పోర్టళ్లు లేదా T-App ఫోలియోలో మాత్రమే బుక్ చేయండి.'
    }
  },
  {
    keywords: ['bribe', 'acb', '1064', 'corruption', 'లంచం', 'అవినీతి'],
    guideId: 'anti-corruption-acb-1064',
    checklistId: null,
    answer: {
      en: 'If any Telangana government officer or middleman demands a bribe, report confidentially to the Anti-Corruption Bureau (ACB) on toll-free 1064 or WhatsApp +91 94404 46106—your identity is strictly protected.',
      te: 'ఏ ప్రభుత్వ ఉద్యోగి లేదా దళారి లంచం అడిగినా ACB టోల్-ఫ్రీ 1064 లేదా వాట్సాప్ +91 94404 46106 లో గోప్యంగా ఫిర్యాదు చేయండి.'
    }
  },
  {
    keywords: ['excise', 'liquor', 'party permit', 'ep-1', 'drugs', 'ganja', 'narcotics', 'tganb', '1908', 'మద్యం', 'డ్రగ్స్'],
    guideId: 'excise-event-permit-tganb',
    checklistId: null,
    answer: {
      en: 'Serving more than 6 bottles at a private party/wedding requires an Excise Form EP-1 One-Day Permit on excise.telangana.gov.in (~₹12k GHMC / ~₹9k other). Report drug peddling confidentially on TGANB 1908 or WhatsApp 87126 71111.',
      te: 'పార్టీ/వేడుకల్లో 6 బాటిళ్లకు మించి మద్యం వడ్డించడానికి excise.telangana.gov.in లో EP-1 పర్మిట్ తప్పనిసరి. డ్రగ్స్ సమాచారానికి 1908 (TGANB).'
    }
  },
  {
    keywords: ['ev', 'electric vehicle', 'road tax', 'go 41', 'ఎలక్ట్రిక్'],
    guideId: 'ev-road-tax-exemption',
    checklistId: 'driving-licence',
    answer: {
      en: 'Under G.O. Ms. No. 41, all pure Battery Electric Vehicles (2-wheelers, cars, e-autos, cabs, buses) purchased and registered in Telangana receive 100% lifetime road tax and registration fee exemption with zero vehicle cap.',
      te: 'G.O. Ms. No. 41 ప్రకారం తెలంగాణలో కొనే అన్ని పూర్తి ఎలక్ట్రిక్ వాహనాలకు 100% రోడ్ ట్యాక్స్ & రిజిస్ట్రేషన్ ఫీజు మినహాయింపు ఉంది.'
    }
  },
  {
    keywords: ['cmrf', 'cm relief', 'chief minister relief', 'ముఖ్యమంత్రి సహాయనిధి'],
    guideId: 'cm-relief-fund-cmrf',
    checklistId: 'aarogyasri',
    answer: {
      en: 'BPL families with major hospital expenses not covered by Aarogyasri can apply free for Chief Minister’s Relief Fund (CMRF) reimbursement or hospital LOC and track status on cmrf.telangana.gov.in.',
      te: 'ఆరోగ్యశ్రీలో కవర్ కాని పెద్ద ఆసుపత్రి ఖర్చులకు ముఖ్యమంత్రి సహాయనిధి (cmrf.telangana.gov.in) ద్వారా ఉచితంగా ఆర్థిక సహాయం పొందవచ్చు.'
    }
  },
  {
    keywords: ['handloom', 'weaver', 'nethanna', 'చేనేత', 'నేతన్న'],
    guideId: 'handlooms-nethanna-bima',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Telangana handloom & powerloom weavers (18–59) get ₹5 Lakh free LIC cover (Nethanna Bima) plus ₹18,000/yr Nethanna Bharosa (₹6,000 for allied workers) via handtex.telangana.gov.in.',
      te: 'చేనేత కార్మికులకు ₹5 లక్షల ఉచిత నేతన్న బీమా & ఏటా ₹18,000 నేతన్న భరోసా అందుతాయి.'
    }
  },
  {
    keywords: ['paddy', 'msp', '500 bonus', 'fine rice', 'drip', 'micro irrigation', 'tgmip', 'వడ్లు', 'బోనస్', 'డ్రిప్'],
    guideId: 'msp-paddy-micro-irrigation',
    checklistId: 'bhu-bharati',
    answer: {
      en: 'Farmers selling notified fine paddy varieties at PPCs get MSP + ₹500/quintal state bonus (pps.telangana.gov.in). Micro-irrigation drip/sprinkler subsidies (TGMIP) offer 90% (SC/ST), 80% (BC/Small), and 70% (Others).',
      te: 'సన్న వడ్లకు కొనుగోలు కేంద్రాల్లో MSP తో పాటు క్వింటాలుకు ₹500 బోనస్ మరియు డ్రిప్ ఇరిగేషన్‌కు 70%–90% సబ్సిడీ లభిస్తాయి.'
    }
  },
  {
    keywords: ['flood', 'lightning', 'snakebite', 'crop damage', 'sdrf', 'disaster', 'వరద', 'పిడుగు', 'పంట నష్టం'],
    guideId: 'disaster-relief-sdrf-exgratia',
    checklistId: 'death-legal-heir',
    answer: {
      en: 'Telangana provides ₹5 Lakh state ex-gratia to legal heirs for human loss in floods, lightning, or notified snakebite (FIR + Govt PME required), plus ₹10,000/acre crop damage subsidy via MRO/District Collector (Control room: 1070 / 1077).',
      te: 'వరదలు, పిడుగుపాటు లేదా పాముకాటు మరణాలకు ₹5 లక్షల పరిహారం మరియు పంట నష్టానికి ఎకరానికి ₹10,000 సబ్సిడీ తహసీల్దార్/కలెక్టర్ ద్వారా అందుతుంది.'
    }
  },
  {
    keywords: ['anganwadi', 'arogya lakshmi', 'adoption', 'cara', '1098', 'childline', 'అంగన్‌వాడీ', 'ఆరోగ్య లక్ష్మి', 'దత్తత'],
    guideId: 'anganwadi-arogya-lakshmi-adoption',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Every pregnant & lactating woman in Telangana (no income limit) receives a daily hot meal + egg + 200ml milk under Arogya Lakshmi at Anganwadis. For child protection dial 1098; legal adoption is strictly via cara.wcd.gov.in.',
      te: 'ఆదాయ పరిమితి లేకుండా గర్భిణీలు & బాలింతలకు అంగన్‌వాడీల్లో ఆరోగ్య లక్ష్మి భోజనం, గుడ్డు & పాలు ఉచితం. పిల్లల రక్షణకు 1098; చట్టబద్ధ దత్తత cara.wcd.gov.in ద్వారానే.'
    }
  },
  {
    keywords: ['ehs', 'nehs', 'jhs', 'journalist health', 'life certificate', 'jeevan pramaan', 'లైఫ్ సర్టిఫికెట్'],
    guideId: 'govt-employee-ehs-pensioner-dlc',
    checklistId: 'aarogyasri',
    answer: {
      en: 'State employees & pensioners access cashless care via NEHS (nehs.telangana.gov.in; journalists: jhs.telangana.gov.in) and can submit annual Digital Life Certificates from home via Jeevan Pramaan / T-App Folio face authentication.',
      te: 'ప్రభుత్వ ఉద్యోగులకు NEHS, జర్నలిస్టులకు JHS మరియు పెన్షనర్లకు ఇంట్లో నుండే జీవన్ ప్రమాణ్ / T-App ఫోలియో డిజిటల్ లైఫ్ సర్టిఫికెట్ అందుబాటులో ఉన్నాయి.'
    }
  },
  {
    keywords: ['tourism', 'haritha', 'tgtdc', 'artist', 'పర్యాటకం', 'హరిత', 'కళాకారులు'],
    guideId: 'tourism-tgtdc-artist-welfare',
    checklistId: null,
    answer: {
      en: 'Book official TGTDC Haritha Hotels, temple/heritage bus packages, and boating on tgtdc.in (Helpline 1800-425-46464). Traditional artists can apply for Artist ID cards & pension on tgdtculture.com.',
      te: 'TGTDC హరిత హోటళ్లు & టూర్ల కోసం tgtdc.in (1800-425-46464), కళాకారుల ID & పెన్షన్ కోసం tgdtculture.com చూడండి.'
    }
  },
  {
    keywords: ['panchayat', 'village', 'rural', 'mgnrega', 'nrega', 'bhagiratha', 'shg', 'stree nidhi', 'గ్రామ పంచాయతీ', 'ఉపాధి హామీ', 'మిషన్ భగీరథ'],
    guideId: 'rural-gram-panchayat',
    checklistId: 'ration-card',
    answer: {
      en: 'Rural Telangana households are entitled to 100 days/year of MGNREGS work (~₹307/day), 24×7 Mission Bhagiratha piped drinking water (helpline 1800-599-4007), Gram Panchayat birth/death/house tax services, and SERP/Stree Nidhi women SHG loans. Rural Development helpline: 1800-200-1001.',
      te: 'గ్రామీణ కుటుంబాలకు ఏటా 100 రోజుల MGNREGS పని, మిషన్ భగీరథ తాగునీరు (1800-599-4007) మరియు స్త్రీ నిధి SHG రుణాలు అందుబాటులో ఉన్నాయి. హెల్ప్‌లైన్: 1800-200-1001.'
    }
  },
  {
    keywords: ['gruha', 'jyothi', '200', 'electricity', 'power', 'solar', 'surya ghar', 'tgspdcl', 'tgnpdcl', 'water', 'hmwssb', 'కరెంటు', 'విద్యుత్', 'గృహ జ్యోతి', 'సోలార్'],
    guideId: 'gruha-jyothi',
    checklistId: 'gruha-jyothi-lpg',
    answer: {
      en: 'Gruha Jyothi gives ₹0 bills up to 200 units/month for White Ration Card holders (link USC No. at your nearest MPDO or GHMC Circle Praja Palana Seva Kendra). Homeowners installing rooftop solar can claim up to ₹78,000 subsidy via PM Surya Ghar. Power helpline: 1912; Hyderabad water (20,000L free): 155313.',
      te: 'గృహ జ్యోతి కింద తెల్ల రేషన్ కార్డుదారులకు నెలకు 200 యూనిట్ల వరకు ₹0 బిల్లు. ఇంటిపై సోలార్‌కు ₹78,000 వరకు సబ్సిడీ. విద్యుత్ హెల్ప్‌లైన్: 1912; HMWSSB నీరు: 155313.'
    }
  },
  {
    keywords: ['mahalakshmi', 'bus', 'tgsrtc', 'bus pass', 'మహాలక్ష్మి', 'బస్సు'],
    guideId: 'tgsrtc-free-bus',
    checklistId: null,
    answer: {
      en: 'Under Mahalakshmi, all women, girls, and transgender Telangana residents travel 100% free on Palle Velugu, Express, City Ordinary, and Metro Express TGSRTC buses (show Telangana Aadhaar for a zero-ticket). Student & monthly passes are online at online.tgsrtcpass.com.',
      te: 'మహాలక్ష్మి కింద తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లకు పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ & మెట్రో ఎక్స్‌ప్రెస్ TGSRTC బస్సుల్లో ఉచిత ప్రయాణం లభిస్తుంది.'
    }
  },
  {
    keywords: ['lpg', 'gas', 'cylinder', '500', 'గ్యాస్', 'సిలిండర్'],
    guideId: 'mahalakshmi-lpg',
    checklistId: 'gruha-jyothi-lpg',
    answer: {
      en: 'Under Mahalakshmi ₹500 LPG, White Ration Card households with an active domestic gas connection receive DBT bank subsidy for the amount above ₹500. Verify linkage on prajapalana.telangana.gov.in/Applicationstatus.',
      te: 'మహాలక్ష్మి ₹500 గ్యాస్ కింద తెల్ల రేషన్ కార్డుదారులకు ₹500 పైబడిన సబ్సిడీ నేరుగా బ్యాంకు ఖాతాలో DBT ద్వారా జమ అవుతుంది.'
    }
  },
  {
    keywords: ['ration', 'fsc', 'rice', 'white card', '1967', 'రేషన్', 'తెల్ల కార్డు'],
    guideId: 'white-ration-card',
    checklistId: 'ration-card',
    answer: {
      en: 'Apply for a White Ration Card (FSC) or add family members via MeeSeva or your nearest MPDO / GHMC Circle Praja Palana Seva Kendra. Members get 6 kg/person free fine rice anywhere via ONORC. Track on epds.telangana.gov.in; report dealer issues on 1967.',
      te: 'కొత్త తెల్ల రేషన్ కార్డు లేదా సభ్యుల చేర్పు కోసం మీసేవ లేదా సమీప ప్రజా పాలన కేంద్రంలో దరఖాస్తు చేయండి. నెలకు 6 కిలోల ఉచిత సన్న బియ్యం లభిస్తుంది. ఫిర్యాదులకు 1967.'
    }
  },
  {
    keywords: ['aarogyasri', 'health', 'hospital', '10 lakh', 'basti', '104', '108', '102', 'ఆరోగ్యశ్రీ', 'ఆసుపత్రి', 'వైద్యం'],
    guideId: 'rajiv-aarogyasri',
    checklistId: 'aarogyasri',
    answer: {
      en: 'Rajiv Aarogyasri covers White Ration Card families up to ₹10 Lakh/year cashless at network hospitals (visit the Aarogyamitra desk with FSC + Aadhaar; call 104). Free OPD & T-Diagnostics labs are open to all at Basti/Palle Dawakhanas. Ambulances: 108 (trauma) & 102 (Amma Vodi maternal pickup).',
      te: 'రాజీవ్ ఆరోగ్యశ్రీ కింద తెల్ల రేషన్ కార్డు కుటుంబాలకు ఏటా ₹10 లక్షల వరకు నగదు రహిత వైద్యం (104). బస్తీ దవాఖానాల్లో అందరికీ ఉచిత OPD & పరీక్షలు. అంబులెన్స్: 108 / 102.'
    }
  },
  {
    keywords: ['bhu bharati', 'dharani', 'land', 'pahani', 'ror', 'igrs', 'registration', 'stamp', 'sethwar', 'భూ భారతి', 'ధరణి', 'భూమి', 'రిజిస్ట్రేషన్'],
    guideId: 'bhu-bharati-land-records',
    checklistId: 'bhu-bharati',
    answer: {
      en: 'Search agricultural ROR-1B, Pahani, Bhudhar, and Section 22A prohibited lists on bhubharati.telangana.gov.in (Helpline 1800-599-4788). Standard IGRS property registration charges total 7.5% across urban and rural Telangana. Old pre-1950s Sethwar/Khasra Pahani records are held at Telangana State Archives (Tarnaka).',
      te: 'భూ భారతి (bhubharati.telangana.gov.in) లో ROR-1B, పహాణీ & 22-A జాబితా చూడవచ్చు. IGRS ఆస్తి రిజిస్ట్రేషన్ ఛార్జీలు మొత్తం 7.5%. పాత ఖాస్రా పహాణీ రికార్డులు స్టేట్ ఆర్కైవ్స్ (తార్నాక) లో లభిస్తాయి.'
    }
  },
  {
    keywords: ['rythu bharosa', 'farmer', 'bharosa', 'atma bharosa', 'రైతు భరోసా', 'రైతు'],
    guideId: 'rythu-bharosa',
    checklistId: 'bhu-bharati',
    answer: {
      en: 'Telangana farmers receive ₹12,000/acre/year under Rythu Bharosa for cultivable land on Bhu Bharati, and landless agricultural worker households receive ₹12,000/year under Indiramma Atma Bharosa.',
      te: 'రైతు భరోసా కింద సాగు భూమికి ఎకరానికి ఏటా ₹12,000, భూమి లేని వ్యవసాయ కూలీలకు ఇందిరమ్మ ఆత్మీయ భరోసా కింద ఏటా ₹12,000 అందుతుంది.'
    }
  },
  {
    keywords: ['rythu bima', 'farmer insurance', '5 lakh farmer', 'రైతు బీమా'],
    guideId: 'rythu-bima-insurance',
    checklistId: 'death-legal-heir',
    answer: {
      en: 'Rythu Bima gives pattadar farmers aged 18–59 free ₹5 Lakh LIC life cover (natural or accidental death) with ~10-day nominee payout via the village AEO.',
      te: 'రైతు బీమా కింద 18–59 ఏళ్ల పట్టాదారు రైతులకు ₹5 లక్షల ఉచిత LIC జీవిత బీమా అందుతుంది.'
    }
  },
  {
    keywords: ['vet', '1962', 'dairy', 'vijaya', 'fisheries', 'livestock', 'cattle', 'పశువైద్యం', 'పాడి', 'మత్స్య'],
    guideId: 'livestock-vet-dairy-fisheries',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Dial 1962 for a free doorstep Mobile Veterinary Clinic anywhere in Telangana. Vijaya Dairy cooperative farmers get ₹4/litre incentive and registered fishers receive ₹5 Lakh accidental death cover.',
      te: 'పశువుల అత్యవసర చికిత్సకు 1962 మొబైల్ వెటర్నరీ క్లినిక్ ఉచితంగా వస్తుంది. విజయ డెయిరీకి లీటరుకు ₹4 ప్రోత్సాహకం & మత్స్యకారులకు ₹5L బీమా.'
    }
  },
  {
    keywords: ['fire', 'fire noc', 'firecracker', '101', 'అగ్నిమాపక', 'ఫైర్'],
    guideId: 'fire-safety-noc',
    checklistId: 'fire-noc',
    answer: {
      en: 'Under the Telangana Fire Service Act, Building Fire NOC is mandatory for residential buildings ≥18m, commercial >15m, and schools/halls ≥6m or >500 sq.m via fire.telangana.gov.in / TG-bPASS. Fire emergency: 101.',
      te: '18మీ+ నివాస భవనాలు, 15మీ+ వాణిజ్య భవనాలు & స్కూళ్లకు fire.telangana.gov.in / TG-bPASS ద్వారా ఫైర్ NOC తప్పనిసరి. అత్యవసరం: 101.'
    }
  },
  {
    keywords: ['food safety', 'fssai', 'adulteration', 'restaurant', 'cloud kitchen', 'ఆహార భద్రత', 'కల్తీ'],
    guideId: 'food-safety-fssai',
    checklistId: 'food-safety-fssai',
    answer: {
      en: 'Report stale/adulterated food or unhygienic restaurants directly on foscos.fssai.gov.in/consumergrievance or dial 1800-11-2100. Food businesses up to ₹12L turnover register directly on FoSCoS for ₹100/year.',
      te: 'కల్తీ ఆహారం లేదా అపరిశుభ్ర హోటళ్లపై foscos.fssai.gov.in/consumergrievance లేదా 1800-11-2100 లో ఫిర్యాదు చేయండి.'
    }
  },
  {
    keywords: ['medicine', 'drug', 'pharmacy', 'dca', 'spurious', 'మందులు', 'నకిలీ మందులు'],
    guideId: 'drug-quality-dca',
    checklistId: null,
    answer: {
      en: 'Report counterfeit/substandard medicines or pharmacy overpricing to Telangana Drugs Control Administration (TG DCA) on 1800-599-6969 or dca.telangana.gov.in with your printed bill and batch number.',
      te: 'నకిలీ మందులు లేదా అధిక ధరలపై తెలంగాణ డ్రగ్స్ కంట్రోల్ (TG DCA) 1800-599-6969 లో బిల్లు & బ్యాచ్ నంబర్‌తో ఫిర్యాదు చేయండి.'
    }
  },
  {
    keywords: ['community certificate', 'caste', 'income', 'ews', 'obc', 'residence', 'కుల', 'ఆదాయ', 'కమ్యూనిటీ'],
    guideId: 'community-caste-income-ews',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Apply for Telangana Integrated Community (Caste), Income, 10% EWS, Central OBC-NCL, and Residence certificates via MeeSeva (official fee cap ₹62 Cat A / ₹80 Cat B; report overcharging on 1100).',
      te: 'కుల, ఆదాయ, EWS, సెంట్రల్ OBC & నివాస ధృవపత్రాలను మీసేవ ద్వారా పొందండి (అధికారిక ఫీజు ₹62/₹80; హెల్ప్‌లైన్ 1100).'
    }
  },
  {
    keywords: ['death', 'legal heir', 'family member', 'virasath', 'succession', 'bereavement', 'మరణం', 'వారసత్వ', 'విరాసత్'],
    guideId: 'death-legal-heir-virasath',
    checklistId: 'death-legal-heir',
    answer: {
      en: 'After a death in Telangana: (1) Get the Death Certificate (bnd.ghmc.gov.in / ubd.telangana.gov.in), (2) Apply for a MeeSeva Family Member Certificate (or Civil Court Succession Cert if no nominee on large FDs), (3) File Bhu Bharati Land Virasath, and (4) Check Rythu Bima / bank insurance claims.',
      te: 'మరణానంతరం ముందుగా మరణ ధృవపత్రం, మీసేవ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్, భూ భారతి విరాసత్ & రైతు బీమా / బ్యాంకు బీమా క్లెయిమ్లు పూర్తి చేయండి.'
    }
  },
  {
    keywords: ['rc', 'ownership transfer', 'hypothecation', 'used car', 'used bike', 'vahan', 'వాహన బదిలీ'],
    guideId: 'vehicle-rc-transfer',
    checklistId: 'driving-licence',
    answer: {
      en: 'Transfer vehicle ownership (Form 29 & 30), remove a paid-off bank loan hypothecation (Form 35 + Bank NOC), or get an inter-state NOC (Form 28) directly on Vahan Parivahan after clearing all pending e-challans.',
      te: 'వాహన RC బదిలీ (ఫారమ్ 29 & 30), హైపోథికేషన్ తొలగింపు (ఫారమ్ 35) కోసం వాహన్ పరివాహన్ పోర్టల్ ఉపయోగించండి.'
    }
  },
  {
    keywords: ['hsrp', 'number plate', 'sticker', 'నంబర్ ప్లేట్'],
    guideId: 'hsrp-number-plates',
    checklistId: 'driving-licence',
    answer: {
      en: 'Order authentic tamper-proof HSRP plates and colour-coded fuel stickers online via bookmyhsrp.com using your RC, Engine, and last 5 Chassis digits.',
      te: 'అసలైన HSRP నంబర్ ప్లేట్లు & ఫ్యూయల్ స్టిక్కర్లను bookmyhsrp.com లో RC, ఇంజిన్ & ఛాసిస్ వివరాలతో బుక్ చేయండి.'
    }
  },
  {
    keywords: ['challan', 'e-challan', 'traffic fine', 'ఈ-చలాన్', 'చలాన్'],
    guideId: 'traffic-e-challan',
    checklistId: null,
    answer: {
      en: 'Check photo-verified Telangana traffic fines and pay securely ONLY at echallan.tspolice.gov.in/publicview/ (never click fake WhatsApp APK discount links).',
      te: 'ఫోటో ఆధారాలతో ట్రాఫిక్ చలాన్లను echallan.tspolice.gov.in/publicview/ లో మాత్రమే తనిఖీ చేసి చెల్లించండి.'
    }
  },
  {
    keywords: ['pothole', 'road damage', 'tracsha', 'highway', 'గుంతలు', 'రోడ్డు'],
    guideId: 'road-damage-tracsha',
    checklistId: null,
    answer: {
      en: 'Report State Highway/MDR potholes on R&B’s T-RACSHA app, Hyderabad city roads on MyGHMC (040-2111 1111), and National Highways on NHAI 1033.',
      te: 'రాష్ట్ర రహదారుల గుంతలపై T-RACSHA యాప్, హైదరాబాద్ రోడ్లకు MyGHMC (040-2111 1111) మరియు జాతీయ రహదారులకు 1033 లో ఫిర్యాదు చేయండి.'
    }
  },
  {
    keywords: ['metro', 'hmrl', 'tsavaari', 'మెట్రో'],
    guideId: 'hyderabad-metro',
    checklistId: null,
    answer: {
      en: 'Book queue-free Hyderabad Metro QR tickets instantly by messaging “Hi” to +91 83411 46468 on WhatsApp (or TSavaari app). Metro helpline: 040-2333 2555.',
      te: 'హైదరాబాద్ మెట్రో QR టికెట్ కోసం వాట్సాప్ +91 83411 46468 కు “Hi” పంపండి. హెల్ప్‌లైన్: 040-2333 2555.'
    }
  },
  {
    keywords: ['indiramma', 'house', 'housing', 'indlu', 'tghb', 'ఇందిరమ్మ', 'ఇళ్లు'],
    guideId: 'indiramma-indlu',
    checklistId: 'indiramma-indlu',
    answer: {
      en: 'Indiramma Indlu provides ₹5 Lakh DBT (up to ₹6 Lakh for SC/ST) in 4 geo-tagged construction stages for homeless BPL families verified by Gram Sabha / Ward Indiramma Committees. Check status on indirammaindlu.telangana.gov.in or call 1800-599-5991.',
      te: 'ఇందిరమ్మ ఇళ్ల కింద నిరుపేద కుటుంబాలకు 4 దశల్లో ₹5 లక్షలు (SC/ST ₹6 లక్షలు) అందుతుంది. స్థితి కోసం indirammaindlu.telangana.gov.in లేదా 1800-599-5991.'
    }
  },
  {
    keywords: ['pension', 'cheyutha', 'sadarem', 'disability', 'udid', 'senior', 'elderline', 'పెన్షన్', 'చేయూత', 'సదరం', 'వృద్ధులు'],
    guideId: 'cheyutha-pension',
    checklistId: 'cheyutha-pension',
    answer: {
      en: 'Cheyutha pays ₹2,016/month (old age 57+, widows, single women, artisans) and ₹4,016/month for Persons with Disabilities (SADAREM ≥40%). Neglected senior citizens can petition the RDO Maintenance Tribunal without a lawyer (Elderline: 14567).',
      te: 'చేయూత కింద నెలకు ₹2,016 (వృద్ధులు 57+, వితంతువులు) మరియు దివ్యాంగులకు (సదరం ≥40%) ₹4,016 పెన్షన్. వృద్ధుల సహాయం కోసం 14567.'
    }
  },
  {
    keywords: ['caste', 'income', 'residence', 'birth', 'death', 'meeseva', 't-app', 'gazette', 'name change', 'మీసేవ', 'ధృవపత్రం', 'పేరు మార్పు'],
    guideId: 'meeseva-certificates',
    checklistId: 'meeseva-certs',
    answer: {
      en: 'Apply for Caste, Income, Residence, or Birth/Death certificates via MeeSeva or T-App Folio (official fee caps: ₹62 Cat A / ₹80 Cat B; report overcharging on 1100). For legal Name Change, publish via Telangana e-Gazette (gazette.telangana.gov.in).',
      te: 'కుల, ఆదాయ, నివాస, జనన/మరణ పత్రాలను మీసేవ లేదా T-App ఫోలియోలో పొందండి (అధికారిక ఫీజు ₹62/₹80; హెల్ప్‌లైన్ 1100). పేరు మార్పుకు gazette.telangana.gov.in.'
    }
  },
  {
    keywords: ['scholarship', 'epass', 'dost', 'overseas', 'vidya nidhi', 'study circle', 'స్కాలర్‌షిప్', 'విదేశీ'],
    guideId: 'telangana-epass',
    checklistId: 'epass-scholarship',
    answer: {
      en: 'Apply for Post-Matric scholarships & fee reimbursement on telanganaepass.cgg.gov.in (75% attendance required), UG degrees via DOST (dost.cgg.gov.in), ₹20 Lakh Overseas Vidya Nidhi (income ≤₹5L), and free UPSC/TGPSC coaching at BC/Minority Study Circles.',
      te: 'ePASS స్కాలర్‌షిప్‌లకు telanganaepass.cgg.gov.in, డిగ్రీ అడ్మిషన్లకు DOST, ₹20 లక్షల విదేశీ విద్యా నిధి మరియు BC స్టడీ సర్కిల్ ఉచిత కోచింగ్ అందుబాటులో ఉన్నాయి.'
    }
  },
  {
    keywords: ['llr', 'learner', 'learners licence', 'learning licence', 'లెర్నర్'],
    guideId: 'learners-licence-llr',
    checklistId: 'learners-licence',
    answer: {
      en: 'Apply for a Telangana Learner’s Licence (LLR) on Sarathi Parivahan (₹150/class + ₹50 test fee) via Aadhaar eKYC, pass the 20-question traffic-sign test (12/20), and hold the LLR for 30–180 days displaying a red “L” plate before taking your Permanent DL track test.',
      te: 'సారథి పరివాహన్‌లో ఆధార్ eKYC ద్వారా ₹150 + ₹50 ఫీజుతో LLR దరఖాస్తు చేసి 20 ప్రశ్నల ట్రాఫిక్ పరీక్ష పాస్ అవ్వండి (30–180 రోజుల తర్వాత పర్మనెంట్ DL టెస్ట్ రాయవచ్చు).'
    }
  },
  {
    keywords: ['driving', 'licence', 'license', 'rta', 'dl', 'idp', 'track test', 'డ్రైవింగ్', 'లైసెన్స్'],
    guideId: 'rta-driving-licence',
    checklistId: 'driving-licence',
    answer: {
      en: 'After holding a valid LLR for 30–180 days, apply for your Permanent Driving Licence (DL) on Sarathi Parivahan, book an automated track test slot at your nearest Telangana RTA, and download your digital DL in RTA m-Wallet. DL renewals and ₹1,000 IDPs are also online on Sarathi.',
      te: 'LLR తీసుకున్న 30–180 రోజుల్లో సారథి పరివాహన్‌లో పర్మనెంట్ DL ట్రాక్ టెస్ట్ స్లాట్ బుక్ చేసుకోండి. DL రెన్యువల్ & ₹1,000 IDP కూడా ఆన్‌లైన్‌లోనే చేసుకోవచ్చు.'
    }
  },
  {
    keywords: ['cyber', 'fraud', 'upi', '1930', 'stolen phone', 'ceir', 'chit', 'సైబర్', 'మోసం', 'ఫోన్'],
    guideId: 'cyber-fraud-1930',
    checklistId: null,
    answer: {
      en: 'Call 1930 within the first hour of any UPI/online scam and file on cybercrime.gov.in to freeze the fraudster’s bank account. Block lost/stolen phones on sancharsaathi.gov.in (CEIR) and verify chit funds on chitfunds.telangana.gov.in.',
      te: 'UPI/ఆన్‌లైన్ మోసం జరిగిన గంటలోపు 1930కు కాల్ చేసి cybercrime.gov.in లో ఫిర్యాదు చేయండి. పోయిన ఫోన్ బ్లాక్ చేయడానికి sancharsaathi.gov.in (CEIR) వాడండి.'
    }
  },
  {
    keywords: ['rti', 'legal aid', 'lawyer', '15100', 'lok adalat', 'lokayukta', 'fire', 'noc', 'fir', 'zero fir', 'సమాచార హక్కు', 'న్యాయ సహాయం', 'ఫైర్'],
    guideId: 'rti-telangana',
    checklistId: null,
    answer: {
      en: 'File an RTI online on rti.telangana.gov.in for ₹10 (free for BPL; 30-day reply). Get a free lawyer through TSLSA (dial 15100 — women, SC/ST, children, or income ≤₹3L). Any police station must register a Zero FIR (BNSS Sec 173). Fire NOCs: fire.telangana.gov.in.',
      te: 'rti.telangana.gov.in లో ₹10తో RTI దాఖలు చేయండి. TSLSA ఉచిత న్యాయవాది కోసం 15100కు కాల్ చేయండి. ఏ పోలీస్ స్టేషన్‌లోనైనా జీరో FIR నమోదు చేయించుకోవచ్చు.'
    }
  },
  {
    keywords: ['department', 'secretariat', 'ministry', '30', 'శాఖలు', 'ప్రభుత్వ శాఖ'],
    guideId: null,
    checklistId: null,
    specialLink: { label: { en: 'Open All 30 Telangana Departments Catalog', te: 'అన్ని 30 ప్రభుత్వ శాఖల జాబితా చూడండి' }, href: '#/departments' },
    answer: {
      en: 'We have cataloged all 30 official Government of Telangana Secretariat departments—complete with every department’s citizen services, official portals, helplines, and step-by-step guides.',
      te: 'తెలంగాణ ప్రభుత్వంలోని అన్ని 30 అధికారిక శాఖల సేవలు, హెల్ప్‌లైన్లు & పోర్టళ్లను ఒకే చోట సమగ్రంగా అందించాము.'
    }
  },
  {
    keywords: ['nearest', 'office', 'ghmc', 'mpdo', 'location', 'collectorate', 'praja palana', 'సమీప', 'కార్యాలయం', 'కలెక్టరేట్'],
    guideId: null,
    checklistId: null,
    specialLink: { label: { en: 'Open Nearest Office & 33 Districts Finder', te: 'సమీప కార్యాలయం & 33 జిల్లాలు చూడండి' }, href: '#/centres' },
    answer: {
      en: 'Click “Use my location” on any guide or on our Districts & Nearest Office page to immediately see your closest GHMC Circle Praja Palana Seva Kendra, District Collectorate (IDOC), RTA office, or MeeSeva centre with Google Maps directions.',
      te: 'ఏ మార్గదర్శిలోనైనా లేదా “కార్యాలయాలు” పేజీలో “నా లొకేషన్ వాడండి” నొక్కి మీకు సమీప GHMC సర్కిల్, కలెక్టరేట్, RTA లేదా మీసేవ కేంద్రాన్ని Google Maps దారితో చూడండి.'
    }
  }
];

export const SAMPLE_QUESTIONS = {
  en: [
    'How do I register a business in Telangana?',
    'How to register an RWA or file a RERA complaint?',
    'Private school fee rules & PSCMS complaints?',
    'What are my tenant rights in Hyderabad?',
    'Find my nearest GHMC Circle / Praja Palana office'
  ],
  te: [
    'తెలంగాణలో వ్యాపారం ఎలా రిజిస్టర్ చేయాలి?',
    'RWA రిజిస్ట్రేషన్ & RERA ఫిర్యాదు ఎలా చేయాలి?',
    'ప్రైవేట్ స్కూల్ ఫీజులపై PSCMS ఫిర్యాదు?',
    'హైదరాబాద్‌లో అద్దెదారుల హక్కులు ఏమిటి?',
    'నా సమీప ప్రజా పాలన / కలెక్టరేట్ ఆఫీస్ ఎక్కడ?'
  ]
};

export function answerCitizenQuestion(rawQuery, lang = 'en') {
  const query = (rawQuery || '').trim();
  const q = query.toLowerCase();

  if (!q) {
    return {
      text: lang === 'te'
        ? 'నమస్కారం! తెలంగాణలోని 30 ప్రభుత్వ శాఖలు, వ్యాపార రిజిస్ట్రేషన్, RWA, పాఠశాలలు, అద్దెదారుల హక్కులు, పథకాలు లేదా మీ సమీప కార్యాలయం గురించి అడగండి.'
        : 'Hello. Ask anything about Telangana’s 30 government departments, business registration, RWAs, public & private schools, tenant rights, welfare schemes, or your nearest office.',
      links: [
        { label: lang === 'te' ? '30 ప్రభుత్వ శాఖలు' : 'All 30 Departments', href: '#/departments' },
        { label: lang === 'te' ? 'సమీప కార్యాలయం' : 'Find Nearest Office', href: '#/centres' }
      ]
    };
  }

  // 1. Score topic intent rules first (so "tenant rights in Hyderabad" answers tenant rights!)
  const wantsLocation = /\b(office|collectorate|ghmc|circle|nearest|where|address|location|mpdo|idoc)\b/.test(q) ||
    query.includes('కార్యాలయం') || query.includes('కలెక్టరేట్') || query.includes('సమీప') || query.includes('ఎక్కడ');

  let bestRule = null;
  let bestScore = 0;
  for (const rule of INTENT_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (q.includes(kw.toLowerCase()) || query.includes(kw)) score += kw.length > 4 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  // 2. If user specifically asked for an office/location OR no strong topic intent matched, check GHMC Circle / District
  if (wantsLocation || bestScore < 2) {
    const matchedCircle = GHMC_CIRCLES.find(c =>
      q.includes(c.circle.split('–')[1]?.trim().toLowerCase() || '___') ||
      c.areas.toLowerCase().split(',').some(a => a.trim().length > 3 && q.includes(a.trim()))
    );
    if (matchedCircle) {
      const text = lang === 'te'
        ? `మీ ప్రాంతానికి సమీప GHMC ప్రజా పాలన సేవా కేంద్రం: ${matchedCircle.circle} (${matchedCircle.zone} జోన్) — ${matchedCircle.address}. కవర్ అయ్యే ప్రాంతాలు: ${matchedCircle.areas}. హెల్ప్‌లైన్: 040-2111 1111.`
        : `Nearest GHMC Circle / Praja Palana Seva Kendra: ${matchedCircle.circle} (${matchedCircle.zone} Zone) — ${matchedCircle.address}. Areas covered: ${matchedCircle.areas}. GHMC Helpline: 040-2111 1111.`;
      return {
        text,
        links: [
          { label: lang === 'te' ? 'సమీప కార్యాలయాలు చూడండి' : 'Open Nearest Office Finder', href: '#/centres' },
          { label: lang === 'te' ? 'GHMC అధికారిక పోర్టల్' : 'Official Source: GHMC Portal', href: 'https://www.ghmc.gov.in', external: true }
        ]
      };
    }

    const matchedDistrict = DISTRICTS.find(
      d => q.includes(d.name.toLowerCase()) || q.includes(d.hq.toLowerCase()) || query.includes(d.te)
    );
    if (matchedDistrict) {
      const text = lang === 'te'
        ? `${matchedDistrict.te} జిల్లా కలెక్టరేట్ (IDOC): ${matchedDistrict.address} (${matchedDistrict.pincode}). విద్యుత్ సంస్థ: ${matchedDistrict.discom} (1912). ప్రజా వాణి: ప్రతి సోమవారం 10:30 AM – 1:30 PM.`
        : `${matchedDistrict.name} District Collectorate (IDOC): ${matchedDistrict.address} (${matchedDistrict.pincode}). Electricity utility: ${matchedDistrict.discom} (1912). Praja Vani: Every Monday 10:30 AM – 1:30 PM.`;
      return {
        text,
        links: [
          { label: lang === 'te' ? 'అన్ని 33 జిల్లాలు & మ్యాప్' : 'Open Districts & Nearest Office', href: '#/centres' },
          { label: (lang === 'te' ? 'అధికారిక సైట్: ' : 'Official Portal: ') + matchedDistrict.name, href: matchedDistrict.url, external: true }
        ]
      };
    }
  }

  // 3. Check Helpline request
  if (q.includes('helpline') || q.includes('emergency') || q.includes('number') || q.includes('హెల్ప్‌లైన్')) {
    const summary = HELPLINES.slice(0, 6).map(h => `${h.num} (${pick(h.name, lang)})`).join(' · ');
    return {
      text: lang === 'te' ? `తెలంగాణ ముఖ్య హెల్ప్‌లైన్లు: ${summary}` : `Key Telangana Helplines: ${summary}`,
      links: [{ label: lang === 'te' ? 'అన్ని హెల్ప్‌లైన్లు' : 'View All Helplines', href: '#/centres' }]
    };
  }

  if (bestRule && bestScore > 0) {
    const links = [];
    if (bestRule.guideId) {
      const resolvedId = GUIDE_ALIASES[bestRule.guideId] || bestRule.guideId;
      const g = GUIDES.find(item => item.id === resolvedId);
      if (g) links.push({ label: pick(g.title, lang), href: `#/guide/${g.id}` });
      const primarySrc = (GUIDE_SOURCES[resolvedId] || [])[0];
      if (primarySrc) {
        links.push({
          label: (lang === 'te' ? 'అధికారిక సైట్: ' : 'Official Source: ') + pick(primarySrc.title, lang).split('(')[0].trim(),
          href: primarySrc.url,
          external: true
        });
      }
    }
    if (bestRule.checklistId) {
      const cl = CHECKLISTS.find(c => c.id === bestRule.checklistId);
      const clGuideId = cl ? (GUIDE_ALIASES[cl.guideId] || cl.guideId) : null;
      if (cl && clGuideId && clGuideId !== (GUIDE_ALIASES[bestRule.guideId] || bestRule.guideId)) {
        links.push({ label: (lang === 'te' ? 'చెక్‌లిస్ట్: ' : 'Checklist: ') + pick(cl.title, lang), href: `#/guide/${clGuideId}` });
      }
    }
    if (bestRule.specialLink) {
      links.push({ label: pick(bestRule.specialLink.label, lang), href: bestRule.specialLink.href });
    }
    return { text: pick(bestRule.answer, lang), links };
  }

  // 5. Fallback search across guides and departments
  const matchingGuides = GUIDES.filter(g => `${g.title.en} ${g.title.te} ${g.summary.en}`.toLowerCase().includes(q)).slice(0, 2);
  const matchingDepts = DEPARTMENTS.filter(d => `${d.name.en} ${d.name.te} ${d.mandate.en}`.toLowerCase().includes(q)).slice(0, 2);
  if (matchingGuides.length || matchingDepts.length) {
    const links = [
      ...matchingGuides.map(g => ({ label: pick(g.title, lang), href: `#/guide/${g.id}` })),
      ...matchingDepts.map(d => ({ label: pick(d.name, lang), href: '#/departments' }))
    ];
    return {
      text: lang === 'te' ? 'మీ ప్రశ్నకు సంబంధించిన సమాచారం ఇక్కడ ఉంది:' : 'Here are the closest guides and departments matching your question:',
      links
    };
  }

  return {
    text: lang === 'te'
      ? 'దయచేసి వ్యాపార రిజిస్ట్రేషన్, RWA, ప్రైవేట్ స్కూల్ ఫీజులు, అద్దెదారు హక్కులు, గృహ జ్యోతి, భూ భారతి లేదా మీ జిల్లా/ప్రాంతం పేరుతో అడగండి.'
      : 'Try asking about business registration, RWA/RERA, private school fees, tenant rights, Gruha Jyothi, Bhu Bharati, consumer courts, or any Telangana district or Hyderabad neighbourhood.',
    links: [
      { label: lang === 'te' ? '30 ప్రభుత్వ శాఖలు' : 'All 30 Departments', href: '#/departments' },
      { label: lang === 'te' ? 'అన్ని విభాగాలు' : 'Browse 15 Life Areas', href: '#/categories' }
    ]
  };
}
