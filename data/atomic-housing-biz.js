// Atomic Single-Requirement Guides: Housing & Property + Business & Licensing (10 Pages)
// Dedicated single-purpose guides for TGHB/Rajiv Swagruha, HYDRAA FTL/Buffer checks, Proprietorship, Partnership,
// LLP/Pvt Ltd (MCA), MSME Udyam & Startups, GST, Professional Tax (PTRC/PTEC), FSSAI Licensing & Food Adulteration Complaints.

export const ATOMIC_HOUSING_BIZ_GUIDES = [
  // ---- Housing & Property (2 Atomic Guides) ----
  {
    id: 'tghb-rajiv-swagruha-housing',
    category: 'housing-property',
    subcategoryId: 'apartments-rwa-housing',
    subcategory: { en: 'RWAs, TG RERA & Indiramma Housing', te: 'RWA, TG RERA & ఇందిరమ్మ ఇళ్లు' },
    deptId: 'housing',
    officeType: 'praja-palana',
    checklistId: 'indiramma-indlu',
    lastEdited: '23 December 2026',
    title: {
      en: 'TGHB & Rajiv Swagruha: Government Plots, LIG/MIG Flats & Auctions',
      te: 'TGHB & రాజీవ్ స్వగృహ: ప్రభుత్వ ప్లాట్లు, LIG/MIG ఫ్లాట్లు & ఈ-వేలం'
    },
    summary: {
      en: 'How Telangana Housing Board (TGHB) and Rajiv Swagruha allot urban LIG/MIG/HIG flats and open residential plots via lottery or public e-auctions, eligibility rules, and how to verify genuine notifications.',
      te: 'తెలంగాణ హౌసింగ్ బోర్డు (TGHB) & రాజీవ్ స్వగృహ ద్వారా పట్టణ LIG/MIG/HIG ఫ్లాట్లు & ఓపెన్ ప్లాట్ల కేటాయింపు, ఈ-వేలం నిబంధనలు & అధికారిక ప్రకటనల తనిఖీ.'
    },
    facts: {
      en: [
        { label: 'Implementing Bodies', value: 'TGHB & Telangana Rajiv Swagruha Corp' },
        { label: 'Allotment Modes', value: 'Lottery (LIG/MIG) · Public E-Auction (Plots/Flats)' },
        { label: 'Major Hubs', value: 'Bandlaguda, Pocharam, Gajularamaram & Districts' },
        { label: 'Official Portal', value: 'tghb.telangana.gov.in' }
      ],
      te: [
        { label: 'అమలు సంస్థలు', value: 'TGHB & తెలంగాణ రాజీవ్ స్వగృహ కార్పొరేషన్' },
        { label: 'కేటాయింపు విధానం', value: 'లాటరీ (LIG/MIG) · పబ్లిక్ ఈ-వేలం (ప్లాట్లు/ఫ్లాట్లు)' },
        { label: 'ప్రధాన కేంద్రాలు', value: 'బండ్లగూడ, పోచారం, గాజులరామారం & జిల్లాలు' },
        { label: 'అధికారిక పోర్టల్', value: 'tghb.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Housing Category', 'Property Type & Location', 'Allotment & Payment Terms'],
        te: ['గృహ విభాగం', 'ఆస్తి రకం & ప్రాంతాలు', 'కేటాయింపు & చెల్లింపు నిబంధనలు']
      },
      rows: {
        en: [
          ['LIG / EWS Urban Flats', '1-BHK / compact 2-BHK TGHB urban towers', 'Income-verified lottery; subsidized fixed cost'],
          ['Rajiv Swagruha Flats (MIG / HIG)', '2-BHK & 3-BHK (Bandlaguda, Pocharam, Khammam)', 'Lottery / open auction; EMD + staged instalments'],
          ['TGHB Open Residential Plots', 'Developed HMDA/DTCP plots in Hyderabad & districts', 'Transparent online e-auction; 100% clear title'],
          ['Commercial / Stray Plots', 'Corner commercial plots & leftover colony bits', 'Highest-bidder e-auction; upset price notified']
        ],
        te: [
          ['LIG / EWS పట్టణ ఫ్లాట్లు', '1-BHK / చిన్న 2-BHK TGHB టవర్లు', 'ఆదాయ ధృవీకరణ లాటరీ; రాయితీ స్థిర ధర'],
          ['రాజీవ్ స్వగృహ ఫ్లాట్లు (MIG/HIG)', '2-BHK & 3-BHK (బండ్లగూడ, పోచారం, ఖమ్మం)', 'లాటరీ / ఓపెన్ వేలం; EMD + వాయిదాల చెల్లింపు'],
          ['TGHB ఓపెన్ నివాస ప్లాట్లు', 'హైదరాబాద్ & జిల్లాల్లో అభివృద్ధి చేసిన ప్లాట్లు', 'పారదర్శక ఆన్‌లైన్ ఈ-వేలం; స్పష్టమైన ప్రభుత్వ టైటిల్'],
          ['వాణిజ్య / మిగులు ప్లాట్లు', 'కార్నర్ వాణిజ్య ప్లాట్లు & కాలనీ మిగులు బిట్లు', 'అత్యధిక బిడ్ ఈ-వేలం; కనీస ధర ముందే ప్రకటన']
        ]
      }
    },
    eligibility: {
      en: [
        'Lottery vs E-Auction Eligibility: Subsidized LIG/MIG schemes require Telangana residency, income within notified limits, and no prior government house in the family. Open e-auctions are open to any eligible Indian citizen or NRI.',
        'Clear Government Title: Plots and flats directly allotted by TGHB carry vetted layouts and conveyance deeds executed directly by the Housing Board, eliminating title-chain disputes common in private ventures.',
        'Beware of “Quota” Brokers: Neither TGHB nor Rajiv Swagruha appoints private agents or sells off-market “discretionary quota” flats. Every genuine sale is published first on tghb.telangana.gov.in and leading Telugu/English dailies.'
      ],
      te: [
        'లాటరీ vs ఈ-వేలం అర్హత: రాయితీ LIG/MIG పథకాలకు తెలంగాణ నివాసం, నిర్దిష్ట ఆదాయ పరిమితి & కుటుంబంలో మునుపు ప్రభుత్వ ఇల్లు లేకపోవడం అవసరం. ఓపెన్ ఈ-వేలంలో ఎవరైనా అర్హులైన పౌరులు పాల్గొనవచ్చు.',
        'స్పష్టమైన ప్రభుత్వ టైటిల్: TGHB నేరుగా కేటాయించే ప్లాట్లు & ఫ్లాట్లకు పూర్తి చట్టబద్ధ కన్వేయన్స్ డీడ్ లభిస్తుంది, ప్రైవేట్ వివాదాల భయం ఉండదు.',
        'నకిలీ ఏజెంట్ల పట్ల జాగ్రత్త: TGHB లేదా రాజీవ్ స్వగృహ “కోటా” పేరుతో ప్రైవేట్ బ్రోకర్లకు డబ్బు ఇవ్వవద్దు. ప్రతి అధికారిక ప్రకటన tghb.telangana.gov.in లోనే వెలువడుతుంది.'
      ]
    },
    steps: {
      en: [
        'Check active plot/flat notifications, site maps, upset prices, and brochure PDFs directly on the Telangana Housing Board portal (tghb.telangana.gov.in).',
        'Visit the physical project site (e.g., Bandlaguda, Pocharam, or district layout) before bidding—Rajiv Swagruha ready/semi-finished flats are usually sold on an “as-is-where-is” basis.',
        'Register on the notified e-auction or lottery portal, pay the refundable Earnest Money Deposit (EMD) + non-refundable application fee via online banking/DD within the cutoff date.',
        'Upon receiving the Allotment Letter, remit the initial 25% deposit and balance instalments on schedule, then execute the registered Sale/Conveyance Deed at the local Sub-Registrar Office.'
      ],
      te: [
        'తెలంగాణ హౌసింగ్ బోర్డు పోర్టల్ (tghb.telangana.gov.in) లో ప్రస్తుత ప్లాట్/ఫ్లాట్ ప్రకటనలు, సైట్ మ్యాప్ & బ్రోచర్ PDF తనిఖీ చేయండి.',
        'బిడ్ వేసే ముందు బండ్లగూడ, పోచారం లేదా జిల్లా సైట్‌ను నేరుగా సందర్శించండి — రాజీవ్ స్వగృహ ఫ్లాట్లు సాధారణంగా “ఉన్నది ఉన్నట్లుగా” (as-is-where-is) విక్రయిస్తారు.',
        'అధికారిక ఈ-వేలం లేదా లాటరీ పోర్టల్‌లో నమోదు చేసుకుని, గడువులోపు రిఫండబుల్ EMD & దరఖాస్తు ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
        'అలాట్‌మెంట్ లెటర్ వచ్చిన తర్వాత 25% ప్రారంభ మొత్తం & మిగతా వాయిదాలు గడువులోపు చెల్లించి, SRO లో కన్వేయన్స్ డీడ్ రిజిస్ట్రేషన్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'If buying an older TGHB or Rajiv Swagruha flat in resale, always verify the seller’s registered Conveyance Deed from TGHB, check for zero pending board instalments, and run a quick Section 22A Prohibited List search on IGRS.',
      te: 'పాత TGHB లేదా రాజీవ్ స్వగృహ ఫ్లాట్‌ను రీసేల్‌లో కొనుగోలు చేస్తుంటే, విక్రేత వద్ద TGHB కన్వేయన్స్ డీడ్ ఉందో లేదో, బోర్డు బకాయిలు సున్నా ఉన్నాయో మరియు IGRS సెక్షన్ 22A జాబితాలో లేదో తప్పక తనిఖీ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Housing Board (TGHB) — Official Notifications & Auctions', url: 'https://tghb.telangana.gov.in' },
      { label: 'IGRS Telangana — Check Section 22A Prohibited Properties', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' }
    ],
    related: ['indiramma-indlu', 'tg-rera-builder-complaints', 'hydraa-lake-ftl-buffer-check']
  },
  {
    id: 'hydraa-lake-ftl-buffer-check',
    category: 'housing-property',
    subcategoryId: 'property-tax-permits-lrs',
    subcategory: { en: 'Property Tax, TG-bPASS Permits & LRS', te: 'ఆస్తి పన్ను, TG-bPASS అనుమతులు & LRS' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'HYDRAA Lake FTL / Buffer Zone & HMDA Zoning Check Before Buying Land',
      te: 'భూమి కొనే ముందు HYDRAA చెరువు FTL / బఫర్ జోన్ & HMDA జోనింగ్ తనిఖీ'
    },
    summary: {
      en: 'Check whether a plot or villa lies inside a lake Full Tank Level (FTL), 30m buffer zone, HMDA Conservation Zone (GO 111), or Sec 22A Prohibited List before paying any advance—and learn how to report encroachments to HYDRAA.',
      te: 'ప్లాట్ లేదా విల్లా కొనే ముందు అది చెరువు FTL, 30 మీ. బఫర్ జోన్, నాలా పరిధి, HMDA కన్జర్వేషన్ జోన్ (GO 111) లేదా సెక్షన్ 22A నిషేధిత జాబితాలో ఉందో లేదో తనిఖీ చేసి, ఆక్రమణలపై HYDRAA కు ఫిర్యాదు చేయండి.'
    },
    facts: {
      en: [
        { label: 'Enforcement Agency', value: 'HYDRAA (Hyderabad Disaster Response & Asset Protection)' },
        { label: 'Lake Buffer Rule', value: '30m (lakes ≥10 Ha) · 9m (kuntas <10 Ha)' },
        { label: 'LRS / Permit Bar', value: 'Zero LRS or TG-bPASS approval inside FTL/Buffer' },
        { label: 'Official Portal', value: 'hydraa.telangana.gov.in' }
      ],
      te: [
        { label: 'అమలు సంస్థ', value: 'HYDRAA (హైదరాబాద్ విపత్తు నిర్వహణ & ఆస్తుల పరిరక్షణ)' },
        { label: 'చెరువు బఫర్ పరిధి', value: '30 మీ. (≥10 హెక్టార్లు) · 9 మీ. (చిన్న కుంటలు)' },
        { label: 'LRS / అనుమతి నిషేధం', value: 'FTL/బఫర్ జోన్‌లో LRS లేదా భవన అనుమతి రాదు' },
        { label: 'అధికారిక పోర్టల్', value: 'hydraa.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Protected Zone / Classification', 'Statutory Buffer / Restriction (GO 168)', 'Can You Build or Regularise?'],
        te: ['రక్షిత జోన్ / వర్గీకరణ', 'చట్టబద్ధ బఫర్ / నిబంధన (GO 168)', 'నిర్మాణం లేదా LRS సాధ్యమా?']
      },
      rows: {
        en: [
          ['Full Tank Level (FTL) / Shikham', 'Inside notified water-body boundary (HMDA Lake Map)', 'Strictly illegal; liable for HYDRAA demolition'],
          ['Lake Buffer Zone', '30m (≥10 Ha lake) / 9m (<10 Ha kunta) from FTL', 'No permanent structures; only parks/greenbelt'],
          ['Nala / Stormwater Drain Buffer', '9m (nala >10m wide) · 2m (smaller drains)', 'No building over/within buffer; blocks TG-bPASS'],
          ['HMDA Bio-Conservation / Sec 22A', 'GO 111 catchment / Govt / Endowment / Waqf land', 'Registration blocked on IGRS; no LRS allowed']
        ],
        te: [
          ['ఫుల్ ట్యాంక్ లెవల్ (FTL) / శిఖం', 'అధికారిక చెరువు సరిహద్దు లోపల (HMDA లేక్ మ్యాప్)', 'పూర్తిగా చట్టవిరుద్ధం; HYDRAA కూల్చివేత ముప్పు'],
          ['చెరువు బఫర్ జోన్', 'FTL నుండి 30 మీ. (≥10 హె.) / 9 మీ. (<10 హె.)', 'శాశ్వత నిర్మాణాలు నిషేధం; పార్కులు మాత్రమే'],
          ['నాలా / వరద కాలువ బఫర్', '9 మీ. (>10 మీ. నాలా) · 2 మీ. (చిన్న కాలువలు)', 'నాలాపై నిర్మాణం నిషేధం; TG-bPASS తిరస్కరణ'],
          ['HMDA బయో-కన్జర్వేషన్ / సెక్షన్ 22A', 'GO 111 పరిధి / ప్రభుత్వ / దేవాదాయ / వక్ఫ్ భూమి', 'IGRS లో రిజిస్ట్రేషన్ నిషేధం; LRS వర్తించదు']
        ]
      }
    },
    eligibility: {
      en: [
        'Registration Alone Does Not Prove Safety: A Sale Deed or old Gram Panchayat permit does NOT legalise plots inside a lake FTL, shikham, or 30m buffer—HYDRAA demolishes illegal structures regardless of old tax receipts.',
        'Mandatory Water-Body & Sec 22A Checks: Before paying a token advance, verify (1) HMDA/Irrigation Lake FTL & Buffer maps and (2) the IGRS Section 22A Prohibited List by village and survey number.',
        'Master Plan & Layout Verification: Confirm HMDA Master Plan land use (Residential, not Conservation or Water Body) and insist on an approved HMDA/DTCP Layout LP number or final LRS proceedings.',
        'Citizen Encroachment Reporting: Any resident or RWA can report lake debris dumping, encroached colony parks, blocked nalas, or illegal sheds on government land directly to HYDRAA.'
      ],
      te: [
        'రిజిస్ట్రేషన్ ఒక్కటే భద్రత కాదు: చెరువు FTL, శిఖం లేదా 30 మీ. బఫర్ జోన్‌లో ఉన్న ప్లాట్‌కు సేల్ డీడ్ లేదా పాత పంచాయతీ అనుమతి ఉన్నా అది చట్టబద్ధం కాదు—HYDRAA వాటిని కూల్చివేయగలదు.',
        'చెరువు FTL & సెక్షన్ 22A తనిఖీ: అడ్వాన్స్ ఇచ్చే ముందు (1) HMDA/ఇరిగేషన్ చెరువు FTL & బఫర్ మ్యాప్ మరియు (2) IGRS సెక్షన్ 22A నిషేధిత జాబితాను సర్వే నంబర్ ద్వారా తప్పక తనిఖీ చేయండి.',
        'మాస్టర్ ప్లాన్ & లేఅవుట్ నిర్ధారణ: HMDA మాస్టర్ ప్లాన్‌లో నివాస జోన్ ఉందో లేదో చూసి, ఆమోదిత HMDA/DTCP లేఅవుట్ LP నంబర్ లేదా తుది LRS ఉత్తర్వులు అడగండి.',
        'ఆక్రమణలపై పౌర ఫిర్యాదు: చెరువుల్లో మట్టి పోయడం, కాలనీ పార్కులు/ఓపెన్ స్పేస్ ఆక్రమణలు లేదా నాలా మూసివేతపై ఎవరైనా నేరుగా HYDRAA కు ఫిర్యాదు చేయవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Step 1 — Check Section 22A Prohibited List: Search District, Mandal, Village, and Survey Number on registration.telangana.gov.in/openProhibitedProperties.htm to rule out Govt, Shikham, Waqf, or Endowment land.',
        'Step 2 — Check Lake FTL & Buffer Zone: Inspect HMDA/Irrigation FTL cadastral maps and hydraa.telangana.gov.in by survey number; visit the site to check if any lake, kunta, or nala lies within 200m.',
        'Step 3 — Verify Layout & Building Permit Status: Confirm genuine HMDA/DTCP layout approval or LRS eligibility on lrs.telangana.gov.in and check sanctioned building plan status on tgbpass.telangana.gov.in.',
        'Step 4 — Report Illegal Lake / Park Encroachment: File a grievance with GPS location, survey/colony details, and photos via HYDRAA’s official portal (hydraa.telangana.gov.in) or attend HYDRAA Praja Vani on Mondays.'
      ],
      te: [
        'దశ 1 — సెక్షన్ 22A నిషేధిత జాబితా తనిఖీ: registration.telangana.gov.in/openProhibitedProperties.htm లో జిల్లా, మండలం, గ్రామం & సర్వే నంబర్ నమోదు చేసి ప్రభుత్వ/శిఖం భూమి కాదని నిర్ధారించుకోండి.',
        'దశ 2 — చెరువు FTL & బఫర్ తనిఖీ: hydraa.telangana.gov.in & HMDA లేక్ మ్యాప్స్‌లో సర్వే నంబర్ సరిపోల్చండి; ప్లాట్ నుండి 200 మీటర్లలోపు చెరువు లేదా నాలా ఉందో లేదో ప్రత్యక్షంగా పరిశీలించండి.',
        'దశ 3 — లేఅవుట్ & అనుమతి తనిఖీ: lrs.telangana.gov.in లో LRS అర్హత మరియు tgbpass.telangana.gov.in లో భవన అనుమతి స్థితి తనిఖీ చేయండి.',
        'దశ 4 — ఆక్రమణ ఫిర్యాదు: అక్రమ చెరువు/పార్కు ఆక్రమణలపై ఫోటోలు & లొకేషన్‌తో hydraa.telangana.gov.in లో లేదా సోమవారం HYDRAA ప్రజా వాణిలో ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Never rely solely on a seller’s “LRS Applied” receipt—thousands of LRS applications inside lake FTL/buffer zones are automatically rejected during Irrigation & Revenue scrutiny. Insist on final LRS Proceedings or HMDA Final Layout LP number.',
      te: 'విక్రేత చూపించే “LRS దరఖాస్తు రసీదు” ను మాత్రమే నమ్మవద్దు—చెరువు FTL/బఫర్ జోన్‌లోని LRS దరఖాస్తులు తనిఖీలో తిరస్కరించబడతాయి. తుది LRS ఉత్తర్వులు లేదా HMDA ఫైనల్ LP నంబర్ తప్పక అడగండి.'
    },
    officialLinks: [
      { label: 'HYDRAA Telangana — Lake Protection & Encroachment Reporting', url: 'https://hydraa.telangana.gov.in' },
      { label: 'IGRS Telangana — Section 22A Prohibited Properties Search', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' },
      { label: 'Telangana LRS Portal — Layout Regularisation Rules', url: 'https://lrs.telangana.gov.in/' },
      { label: 'TG-bPASS — Official Building Permission Verification', url: 'https://tgbpass.telangana.gov.in/' }
    ],
    related: ['lrs-layout-regularisation', 'tgbpass-building-permits', 'tg-rera-builder-complaints']
  },

  // ---- Business, Startups & Licensing (8 Atomic Guides) ----
  {
    id: 'sole-proprietorship-setup',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'industries',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: {
      en: 'Starting a Sole Proprietorship in Telangana',
      te: 'తెలంగాణలో సోల్ ప్రొప్రైటర్‌షిప్ (వ్యక్తిగత వ్యాపారం) ప్రారంభించడం'
    },
    summary: {
      en: 'There is no separate central “Proprietorship Registration” in India—learn the exact 3 Telangana licences (Shops & Establishments, Trade Licence, and Free Udyam/GST) that legally establish your firm and open a Current Bank Account.',
      te: 'భారత్‌లో ప్రత్యేక “ప్రొప్రైటర్‌షిప్ రిజిస్ట్రేషన్” లేదు—తెలంగాణలో మీ వ్యాపారాన్ని చట్టబద్ధం చేసి కరెంట్ బ్యాంక్ ఖాతా తెరవడానికి అవసరమైన 3 ఖచ్చితమైన లైసెన్సులు (షాప్స్ యాక్ట్, ట్రేడ్ లైసెన్స్ & ఉచిత ఉద్యమ్/GST).'
    },
    facts: {
      en: [
        { label: 'Central Entity Reg', value: 'None required (uses Proprietor’s personal PAN)' },
        { label: 'Bank Current A/c Rule', value: 'Any 2 govt proofs in firm name (RBI KYC)' },
        { label: 'Fastest Legal Stack', value: 'Udyam (Free) + Shops Act + Trade Licence' },
        { label: 'Liability Nature', value: 'Unlimited personal liability of owner' }
      ],
      te: [
        { label: 'కేంద్ర సంస్థ నమోదు', value: 'అవసరం లేదు (యజమాని వ్యక్తిగత PAN చెల్లుతుంది)' },
        { label: 'కరెంట్ ఖాతా నిబంధన', value: 'వ్యాపారం పేరుతో ఏవైనా 2 ప్రభుత్వ ఆధారాలు (RBI KYC)' },
        { label: 'వేగవంతమైన 3 లైసెన్సులు', value: 'ఉద్యమ్ (ఉచితం) + షాప్స్ యాక్ట్ + ట్రేడ్ లైసెన్స్' },
        { label: 'రుణ బాధ్యత', value: 'యజమానికి వ్యక్తిగత అపరిమిత బాధ్యత' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Registration / Licence', 'Issuing Authority', 'Fee & Core Purpose'],
        te: ['నమోదు / లైసెన్స్', 'జారీ చేసే శాఖ', 'ఫీజు & ప్రధాన ఉపయోగం']
      },
      rows: {
        en: [
          ['MSME Udyam Certificate', 'Ministry of MSME (udyamregistration.gov.in)', '₹0 (100% Free); instant business proof for banks'],
          ['Shops & Establishments Cert', 'Telangana Labour Dept (within 30 days)', '₹500 – ₹2,500+ (by staff); mandatory for shops/offices'],
          ['Municipal Trade Licence', 'GHMC / CDMA Municipality', 'Based on sq.ft road width; legal premises permit'],
          ['GST Registration (Optional/Mandatory)', 'GST Portal (gst.gov.in)', '₹0 govt fee; mandatory >₹40L/₹20L or interstate']
        ],
        te: [
          ['MSME ఉద్యమ్ సర్టిఫికెట్', 'కేంద్ర MSME శాఖ (udyamregistration.gov.in)', '₹0 (పూర్తిగా ఉచితం); బ్యాంకులకు తక్షణ ఆధారం'],
          ['షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్', 'తెలంగాణ కార్మిక శాఖ (30 రోజుల్లోపు)', '₹500 – ₹2,500+ (సిబ్బంది బట్టి); దుకాణాలు/ఆఫీసులకు తప్పనిసరి'],
          ['మున్సిపల్ ట్రేడ్ లైసెన్స్', 'GHMC / CDMA మున్సిపాలిటీ', 'చదరపు అడుగులు & రోడ్డు వెడల్పు బట్టి; ప్రాంగణ అనుమతి'],
          ['GST నమోదు (అవసరమైతే)', 'GST పోర్టల్ (gst.gov.in)', '₹0 ప్రభుత్వ ఫీజు; >₹40L/₹20L లేదా ఇతర రాష్ట్ర అమ్మకాలకు']
        ]
      }
    },
    eligibility: {
      en: [
        'One Owner, Personal PAN: Any Indian citizen aged 18+ with a valid PAN and Aadhaar can start a Sole Proprietorship immediately—business income is reported in the owner’s own ITR (ITR-3 or ITR-4 Presumptive Tax under Sec 44AD/44ADA).',
        'RBI Two-Document Rule for Current Accounts: To open a Current Account in your brand name, RBI KYC requires TWO government proofs showing the trade name and address—such as Udyam + Shops Act (or GST + Trade Licence).',
        'When NOT to Choose Proprietorship: It has no separate legal identity and carries unlimited personal liability—choose an LLP or Pvt Ltd if you have co-founders, seek investors, or face high contract risk.'
      ],
      te: [
        'ఒకే యజమాని, వ్యక్తిగత PAN: 18 ఏళ్లు నిండిన ఏ భారతీయ పౌరుడైనా తన వ్యక్తిగత PAN & ఆధార్‌తో తక్షణమే వ్యాపారం ప్రారంభించవచ్చు; ఆదాయాన్ని స్వంత ITR (ITR-3/ITR-4) లో చూపాలి.',
        'బ్యాంక్ కరెంట్ ఖాతాకు 2 పత్రాల నిబంధన: మీ దుకాణం/సంస్థ పేరుతో కరెంట్ ఖాతా తెరవడానికి RBI KYC ప్రకారం సంస్థ పేరుతో ఉన్న 2 ప్రభుత్వ పత్రాలు (ఉదా: ఉద్యమ్ + షాప్స్ యాక్ట్ లేదా GST + ట్రేడ్ లైసెన్స్) అవసరం.',
        'ఎప్పుడు ఎంచుకోకూడదు: భాగస్వాములు ఉన్నా, ఇన్వెస్టర్ నిధులు కోరినా లేదా వ్యక్తిగత ఆస్తులకు రక్షణ కావాలంటే LLP లేదా ప్రైవేట్ లిమిటెడ్ ఎంచుకోవాలి.'
      ]
    },
    steps: {
      en: [
        'Step 1 — Get Free MSME Udyam Certificate: Register with your personal Aadhaar & PAN on udyamregistration.gov.in (₹0 fee) under your chosen trade name to receive an instant QR-coded certificate.',
        'Step 2 — Apply for Telangana Shops & Establishments Registration: Check documents on labour.telangana.gov.in/Checklist.do and register within 30 days of opening your shop, clinic, or office (needed even with 0 employees).',
        'Step 3 — Obtain Municipal Trade Licence (and GST if required): Pay provisional Trade Licence fee on onlinepayments.ghmc.gov.in/TLTax/TLPayment (or local ULB), and apply on gst.gov.in if crossing turnover/interstate thresholds.',
        'Step 4 — Open a Business Current Account: Carry any 2 of the above certificates + PAN + Aadhaar + rental agreement/electricity bill + rubber stamp of your firm name to any bank.'
      ],
      te: [
        'దశ 1 — ఉచిత MSME ఉద్యమ్ పొందండి: udyamregistration.gov.in లో మీ వ్యక్తిగత ఆధార్ & PAN తో మీ వ్యాపారం పేరును ఉచితంగా (₹0) నమోదు చేసి తక్షణ సర్టిఫికెట్ డౌన్‌లోడ్ చేసుకోండి.',
        'దశ 2 — తెలంగాణ షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ నమోదు: labour.telangana.gov.in/Checklist.do లో పత్రాలు చూసి, వ్యాపారం ప్రారంభించిన 30 రోజుల్లోపు (సిబ్బంది లేకపోయినా) నమోదు చేయండి.',
        'దశ 3 — మున్సిపల్ ట్రేడ్ లైసెన్స్ (& అవసరమైతే GST): onlinepayments.ghmc.gov.in/TLTax/TLPayment లో ట్రేడ్ లైసెన్స్ పొందండి; టర్నోవర్ లేదా ఇతర రాష్ట్ర అమ్మకాలు ఉంటే gst.gov.in లో నమోదు చేయండి.',
        'దశ 4 — కరెంట్ బ్యాంక్ ఖాతా: పైన పొందిన ఏవైనా 2 సర్టిఫికెట్లు + PAN + ఆధార్ + అద్దె ఒప్పందం/కరెంట్ బిల్లు + సంస్థ రబ్బర్ స్టాంప్‌తో బ్యాంకులో కరెంట్ ఖాతా తెరవండి.'
      ]
    },
    tips: {
      en: 'Never pay private online portals ₹3,000–₹8,000 for a “Proprietorship Incorporation Certificate”—no such central certificate exists; they simply file your free Udyam Certificate and basic state licences.',
      te: '“ప్రొప్రైటర్‌షిప్ ఇన్‌కార్పొరేషన్ సర్టిఫికెట్” పేరుతో ప్రైవేట్ వెబ్‌సైట్లకు ₹3,000–₹8,000 చెల్లించకండి—అలాంటి కేంద్ర సర్టిఫికెట్ ఏదీ లేదు; మీరు స్వయంగా ఉచిత ఉద్యమ్ & రాష్ట్ర లైసెన్సులు పొందవచ్చు.'
    },
    officialLinks: [
      { label: 'MSME Udyam Registration — Official 100% Free Portal', url: 'https://udyamregistration.gov.in' },
      { label: 'Telangana Labour Dept — Shops & Establishments Checklist', url: 'https://labour.telangana.gov.in/Checklist.do' },
      { label: 'GHMC — Municipal Trade Licence Online Payment', url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment' },
      { label: 'National GST Official Portal', url: 'https://www.gst.gov.in' }
    ],
    related: ['shops-establishments-licence', 'municipal-trade-licence', 'msme-udyam-registration', 'gst-registration-telangana']
  },
  {
    id: 'partnership-firm-igrs',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: {
      en: 'Registering a Partnership Firm (IGRS Registrar of Firms)',
      te: 'పార్ట్‌నర్‌షిప్ సంస్థ (Partnership Firm) నమోదు — IGRS రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్'
    },
    summary: {
      en: 'How 2 or more partners register a Partnership Firm in Telangana under the Indian Partnership Act, 1932 via stamped Partnership Deed and Form-1 filing with IGRS Registrar of Firms—plus why Section 69 makes registration essential.',
      te: 'భారత పార్ట్‌నర్‌షిప్ చట్టం 1932 ప్రకారం స్టాంప్ చేసిన పార్ట్‌నర్‌షిప్ డీడ్ & Form-1 ద్వారా IGRS రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్ వద్ద సంస్థ నమోదు, ఫర్మ్ PAN & సెక్షన్ 69 చట్టపరమైన రక్షణ.'
    },
    facts: {
      en: [
        { label: 'Governing Law', value: 'Indian Partnership Act, 1932 (2–50 Partners)' },
        { label: 'Filing Authority', value: 'District Registrar of Firms (IGRS / MeeSeva)' },
        { label: 'Key Forms', value: 'Form-1 (New Reg) · Form-V (Partner Changes)' },
        { label: 'Section 69 Rule', value: 'Unregistered firms CANNOT sue third parties' }
      ],
      te: [
        { label: 'వర్తించే చట్టం', value: 'ఇండియన్ పార్ట్‌నర్‌షిప్ చట్టం, 1932 (2–50 భాగస్వాములు)' },
        { label: 'నమోదు అధికారి', value: 'జిల్లా రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్ (IGRS / మీసేవ)' },
        { label: 'ముఖ్య ఫారాలు', value: 'Form-1 (కొత్త నమోదు) · Form-V (భాగస్వాముల మార్పు)' },
        { label: 'సెక్షన్ 69 నిబంధన', value: 'నమోదు కాని సంస్థ కోర్టులో దావా వేయలేదు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Statutory Step / Filing', 'Applicable Form / Stamp Rule', 'Cost & Legal Effect'],
        te: ['చట్టబద్ధ దశ / ఫైలింగ్', 'ఫారమ్ / స్టాంప్ నిబంధన', 'ఖర్చు & చట్టపరమైన ప్రభావం']
      },
      rows: {
        en: [
          ['Partnership Deed Stamp Duty', 'Telangana Stamp Act (Article 41)', '₹500 (≤₹5,000 capital) or ₹1,000 (>₹5,000 capital)'],
          ['Firm Registration (Form-1)', 'IGRS / MeeSeva Registrar of Firms', 'Statutory filing fee + MeeSeva user charge; gets Form-A'],
          ['Reconstitution / Partner Exit', 'Form-V (Change in Constitution) / Form-II', 'Must be filed within 15 days of partner addition/exit'],
          ['Unregistered Partnership Deed', 'Notarized deed without RoF Form-1', 'Barred under Sec 69 from filing recovery suits in court']
        ],
        te: [
          ['పార్ట్‌నర్‌షిప్ డీడ్ స్టాంప్ డ్యూటీ', 'తెలంగాణ స్టాంప్ చట్టం (ఆర్టికల్ 41)', '₹500 (≤₹5,000 మూలధనం) లేదా ₹1,000 (>₹5,000)'],
          ['సంస్థ నమోదు (Form-1)', 'IGRS / మీసేవ రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్', 'ప్రభుత్వ ఫీజు + మీసేవ ఛార్జీ; Form-A సర్టిఫికెట్'],
          ['భాగస్వాముల మార్పు / చేరిక', 'Form-V (రీకాన్‌స్టిట్యూషన్) / Form-II', 'మార్పు జరిగిన 15 రోజుల్లోపు RoF వద్ద దాఖలు తప్పనిసరి'],
          ['నమోదు కాని డీడ్ (అన్‌రిజిస్టర్డ్)', 'RoF Form-1 లేని నోటరీ డీడ్', 'సెక్షన్ 69 ప్రకారం బకాయిల కోసం కోర్టులో కేసు వేయలేరు']
        ]
      }
    },
    eligibility: {
      en: [
        'Why Section 69 Registration Is Crucial: A stamped deed starts a firm, but Section 69 bars an unregistered firm from suing customers, vendors, or co-partners in civil court for claims above ₹100.',
        'Essential Partnership Deed Clauses: Include firm name (no govt-patronage words), Telangana address, partner capital, profit/loss ratio, Sec 40(b) remuneration/interest, bank signing rights, and exit/arbitration terms.',
        'Separate Firm PAN & Taxation: Unlike a sole proprietorship, a Partnership Firm gets its own separate PAN card, files ITR-5 annually, and pays flat 30% income tax (+ cess) on net profit after allowable partner salary/interest.'
      ],
      te: [
        'సెక్షన్ 69 ప్రకారం నమోదు ఎందుకు తప్పనిసరి: స్టాంప్ పేపర్‌పై డీడ్ రాస్తే వ్యాపారం మొదలవుతుంది కానీ, RoF వద్ద నమోదు చేయకపోతే బకాయిపడిన కస్టమర్లు లేదా భాగస్వాములపై సివిల్ కోర్టులో దావా వేసే హక్కు ఉండదు.',
        'డీడ్‌లో ఉండాల్సిన ముఖ్య అంశాలు: సంస్థ పేరు, తెలంగాణ ప్రధాన చిరునామా, ప్రతి భాగస్వామి పెట్టుబడి, లాభనష్టాల వాటా, జీతం/వడ్డీ నిబంధనలు, బ్యాంక్ సంతకాల అధికారం & వైదొలిగే విధానం.',
        'ప్రత్యేక ఫర్మ్ PAN & పన్ను: పార్ట్‌నర్‌షిప్ సంస్థకు ప్రత్యేక PAN కార్డు తీసుకోవాలి, ఏటా ITR-5 దాఖలు చేసి నికర లాభంపై 30% ఆదాయపు పన్ను చెల్లించాలి.'
      ]
    },
    steps: {
      en: [
        'Draft the Partnership Deed covering capital, profit share, and bank operations; execute it on proper Telangana e-Stamp paper (₹1,000 for capital >₹5,000) signed by all partners and 2 witnesses.',
        'Download the official Registrar of Firms Form-1 application from MeeSeva (ts.meeseva.telangana.gov.in/meeseva/home.htm) or log into IGRS Telangana (registration.telangana.gov.in/auth_login.htm).',
        'Submit Form-1 along with the stamped Partnership Deed, self-attested PAN/Aadhaar of all partners, and commercial premises rental agreement/NOC via MeeSeva or the District Registrar of Firms office.',
        'Receive the Certificate of Registration (Form-A / Entry in Register of Firms), then apply for the Firm PAN, open the Firm Current Bank Account, and obtain free Udyam Registration on udyamregistration.gov.in.'
      ],
      te: [
        'మూలధనం, లాభాల వాటా & బ్యాంక్ నిబంధనలతో పార్ట్‌నర్‌షిప్ డీడ్ రూపొందించి, తగిన తెలంగాణ ఇ-స్టాంప్ (₹1,000) పై భాగస్వాములందరూ & ఇద్దరు సాక్షులు సంతకం చేయండి.',
        'మీసేవ పోర్టల్ (ts.meeseva.telangana.gov.in/meeseva/home.htm) నుండి Form-1 పొందండి లేదా IGRS తెలంగాణ (registration.telangana.gov.in/auth_login.htm) లో లాగిన్ అవ్వండి.',
        'స్టాంప్ చేసిన డీడ్, భాగస్వాముల PAN/ఆధార్ కాపీలు & వ్యాపార స్థల అద్దె ఒప్పందం/NOC తో మీసేవ లేదా జిల్లా రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్ కార్యాలయంలో Form-1 సమర్పించండి.',
        'రిజిస్ట్రేషన్ సర్టిఫికెట్ (Form-A) పొందిన తర్వాత ఫర్మ్ PAN, కరెంట్ బ్యాంక్ ఖాతా & udyamregistration.gov.in లో ఉచిత ఉద్యమ్ నమోదు పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Whenever a partner joins, retires, or the firm changes its address, you MUST file Form-V (or Form-II for address change) with the Registrar of Firms along with a stamped Reconstitution Deed—otherwise retiring partners remain liable to third parties.',
      te: 'కొత్త భాగస్వామి చేరినా, ఎవరైనా వైదొలిగినా లేదా చిరునామా మారినా తప్పనిసరిగా రీకాన్‌స్టిట్యూషన్ డీడ్‌తో Form-V / Form-II ను రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్ వద్ద దాఖలు చేయాలి—లేకుంటే వైదొలిగిన భాగస్వామికి కూడా బాధ్యత కొనసాగుతుంది.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Citizen Login (Registrar of Firms & Stamp Duty)', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'MeeSeva Telangana — Official Firm Registration Forms (Form-1 / Form-V)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'MSME Udyam Registration — Free Registration for Partnership Firms', url: 'https://udyamregistration.gov.in' }
    ],
    related: ['sole-proprietorship-setup', 'llp-private-limited-mca', 'gst-registration-telangana']
  },
  {
    id: 'llp-private-limited-mca',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'industries',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: {
      en: 'Incorporating an LLP or Private Limited Company (MCA RoC Hyderabad)',
      te: 'LLP లేదా ప్రైవేట్ లిమిటెడ్ కంపెనీ నమోదు (MCA RoC హైదరాబాద్)'
    },
    summary: {
      en: 'End-to-end MCA V3 incorporation guide for Telangana founders under Registrar of Companies (RoC) Hyderabad: DSC, DIN, RUN-LLP/FiLLiP vs SPICe+, automatic PAN/TAN/EPFO/ESIC allotment, and mandatory annual RoC filings.',
      te: 'RoC హైదరాబాద్ పరిధిలో MCA V3 పోర్టల్ ద్వారా LLP (FiLLiP) లేదా ప్రైవేట్ లిమిటెడ్ కంపెనీ (SPICe+) నమోదు, DSC/DIN, ఆటోమేటిక్ PAN/TAN/EPFO/ESIC & వార్షిక RoC ఫైలింగ్ నిబంధనలు.'
    },
    facts: {
      en: [
        { label: 'Jurisdiction', value: 'RoC Hyderabad (All 33 Telangana Districts)' },
        { label: 'Incorporation Forms', value: 'FiLLiP (LLP) · SPICe+ & AGILE-PRO-S (Pvt Ltd)' },
        { label: 'Auto-Allotted IDs', value: 'COI, PAN, TAN, DIN, EPFO, ESIC (in one filing)' },
        { label: 'Official Portal', value: 'mca.gov.in (MCA V3 Portal)' }
      ],
      te: [
        { label: 'అధికార పరిధి', value: 'RoC హైదరాబాద్ (తెలంగాణ 33 జిల్లాలకు)' },
        { label: 'నమోదు ఫారాలు', value: 'FiLLiP (LLP) · SPICe+ & AGILE-PRO-S (Pvt Ltd)' },
        { label: 'ఒకేసారి వచ్చే IDలు', value: 'COI, PAN, TAN, DIN, EPFO, ESIC' },
        { label: 'అధికారిక పోర్టల్', value: 'mca.gov.in (MCA V3 పోర్టల్)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Key Comparison Factor', 'Limited Liability Partnership (LLP)', 'Private Limited Company (Pvt Ltd)'],
        te: ['పోలిక అంశం', 'లిమిటెడ్ లయబిలిటీ పార్ట్‌నర్‌షిప్ (LLP)', 'ప్రైవేట్ లిమిటెడ్ కంపెనీ (Pvt Ltd)']
      },
      rows: {
        en: [
          ['MCA V3 Filing & Time', 'RUN-LLP + FiLLiP + Form 3 (7–12 days)', 'SPICe+ (Part A & B) + e-MOA/AOA (7–10 days)'],
          ['Minimum Members & Liability', '2 Designated Partners; limited liability', '2 Directors & 2 Shareholders (or 1 for OPC); limited'],
          ['VC / Angel Equity & ESOPs', 'Not suitable for equity investors/ESOPs', 'Preferred structure for angel/VC funding & ESOPs'],
          ['Statutory Audit & Annual RoC', 'Audit only if turnover >₹40L or cap >₹25L; Form 8 & 11', 'Mandatory CA audit every year; AOC-4, MGT-7A & INC-20A']
        ],
        te: [
          ['MCA V3 ఫైలింగ్ & సమయం', 'RUN-LLP + FiLLiP + Form 3 (7–12 రోజులు)', 'SPICe+ (Part A & B) + e-MOA/AOA (7–10 రోజులు)'],
          ['కనీస సభ్యులు & బాధ్యత', 'కనీసం 2 భాగస్వాములు; పరిమిత బాధ్యత', '2 డైరెక్టర్లు & 2 షేర్‌హోల్డర్లు (OPC కి 1); పరిమిత బాధ్యత'],
          ['ఇన్వెస్టర్ నిధులు & ESOPలు', 'ఈక్విటీ పెట్టుబడులు/ESOPలకు అనుకూలం కాదు', 'ఏంజెల్/VC నిధులు & ESOPలకు అత్యుత్తమ విధానం'],
          ['ఆడిట్ & వార్షిక RoC ఫైలింగ్', 'టర్నోవర్ >₹40L / మూలధనం >₹25L అయితేనే ఆడిట్; Form 8 & 11', 'ప్రతి ఏటా CA ఆడిట్ తప్పనిసరి; AOC-4, MGT-7A & INC-20A']
        ]
      }
    },
    eligibility: {
      en: [
        'Digital Signature & DIN: Every proposed Director/Designated Partner needs a Class-3 Digital Signature Certificate (DSC); up to 3 new DINs/DPINs are allotted automatically inside SPICe+ or FiLLiP without filing a separate DIR-3.',
        'Registered Office in Telangana: You need a physical Telangana address (commercial or residential with utility bill ≤2 months old + owner NOC/rental agreement) to register under RoC Hyderabad.',
        'Pvt Ltd Post-Incorporation Deadlines: Appoint the first auditor within 30 days (ADT-1) and file INC-20A (Commencement of Business) within 180 days before starting operations.',
        'LLP Post-Incorporation Deadline: File your stamped LLP Agreement in Form 3 within 30 days of incorporation—delays attract a ₹100/day penalty with no upper cap.'
      ],
      te: [
        'డిజిటల్ సంతకం (DSC) & DIN: ప్రతి డైరెక్టర్/భాగస్వామికి Class-3 DSC అవసరం; SPICe+ లేదా FiLLiP లోనే గరిష్టంగా 3 కొత్త DIN/DPIN లు ఆటోమేటిక్‌గా జారీ అవుతాయి.',
        'తెలంగాణ రిజిస్టర్డ్ ఆఫీస్: RoC హైదరాబాద్ పరిధిలో నమోదుకు తెలంగాణ చిరునామా ఆధారం (2 నెలల లోపు విద్యుత్/నీటి బిల్లు + యజమాని NOC/అద్దె ఒప్పందం) తప్పనిసరి.',
        'Pvt Ltd నమోదు తర్వాత గడువులు: 30 రోజుల్లో ఆడిటర్ (ADT-1) నియామకం & వ్యాపారం ప్రారంభించే ముందు 180 రోజుల్లో INC-20A దాఖలు తప్పనిసరి.',
        'LLP నమోదు తర్వాత గడువు: నమోదైన 30 రోజుల్లోపు స్టాంప్ చేసిన LLP అగ్రిమెంట్‌ను Form 3 లో దాఖలు చేయాలి—ఆలస్యానికి రోజుకు ₹100 అపరిమిత జరిమానా పడుతుంది.'
      ]
    },
    steps: {
      en: [
        'Step 1 — Obtain Class-3 DSCs & Reserve Name: Procure Class-3 DSCs for all founders, then log into MCA V3 (mca.gov.in) to check trademark/company name conflicts and reserve a unique name via SPICe+ Part A (Company) or RUN-LLP (LLP).',
        'Step 2 — File Integrated Incorporation Form: Submit SPICe+ Part B + e-MOA/e-AOA + AGILE-PRO-S (for Pvt Ltd) or FiLLiP (for LLP) digitally certified by a practising CA/CS/CMA along with Telangana stamp duty & MCA fees.',
        'Step 3 — Receive COI, PAN & TAN: Once CRC/RoC Hyderabad approves, download the Certificate of Incorporation (COI) with CIN/LLPIN plus auto-generated PAN, TAN, EPFO, and ESIC numbers.',
        'Step 4 — Complete Telangana Enrolments: Open the Current Account, file INC-20A (Pvt Ltd) or Form 3 (LLP), enrol for Professional Tax (tgct.gov.in/tgportal/DLRServices), and register for GST/Udyam.'
      ],
      te: [
        'దశ 1 — Class-3 DSC & పేరు రిజర్వేషన్: వ్యవస్థాపకులందరికీ Class-3 DSC పొంది, MCA V3 (mca.gov.in) లో SPICe+ Part A (కంపెనీ) లేదా RUN-LLP ద్వారా ప్రత్యేక పేరును రిజర్వ్ చేయండి.',
        'దశ 2 — ఇన్‌కార్పొరేషన్ ఫారమ్ దాఖలు: ప్రాక్టీసింగ్ CA/CS/CMA డిజిటల్ ధృవీకరణతో SPICe+ Part B + e-MOA/AOA + AGILE-PRO-S (Pvt Ltd) లేదా FiLLiP (LLP) ను తెలంగాణ స్టాంప్ డ్యూటీతో సమర్పించండి.',
        'దశ 3 — COI, PAN & TAN పొందండి: RoC హైదరాబాద్ ఆమోదించిన తర్వాత CIN/LLPIN ఉన్న సర్టిఫికెట్ ఆఫ్ ఇన్‌కార్పొరేషన్ (COI) తో పాటు PAN, TAN, EPFO & ESIC డౌన్‌లోడ్ చేసుకోండి.',
        'దశ 4 — రాష్ట్ర నమోదులు: కంపెనీ కరెంట్ ఖాతా తెరిచి వాటా మూలధనం జమ చేసి (Pvt Ltd కు INC-20A / LLP కు Form 3), tgct.gov.in/tgportal/DLRServices లో ప్రొఫెషనల్ ట్యాక్స్ (PTRC/PTEC) & ఉచిత ఉద్యమ్ నమోదు చేయండి.'
      ]
    },
    tips: {
      en: 'Even if your Pvt Ltd or LLP has ₹0 revenue in a financial year, annual RoC filings (AOC-4 & MGT-7A for companies; Form 8 & Form 11 for LLPs) and Director DIR-3 KYC are mandatory—skipping them triggers ₹100/day per form in steep statutory penalties.',
      te: 'మీ Pvt Ltd లేదా LLP కు ఒక ఆర్థిక సంవత్సరంలో ₹0 ఆదాయం ఉన్నా వార్షిక RoC ఫైలింగ్‌లు (AOC-4, MGT-7A / Form 8, Form 11) & డైరెక్టర్ DIR-3 KYC తప్పనిసరి—లేకపోతే ప్రతి ఫారమ్‌కు రోజుకు ₹100 జరిమానా పడుతుంది.'
    },
    officialLinks: [
      { label: 'Ministry of Corporate Affairs (MCA V3) — RoC Hyderabad Portal', url: 'https://www.mca.gov.in' },
      { label: 'Telangana Commercial Taxes — Company PTRC / PTEC Enrolment', url: 'https://www.tgct.gov.in/tgportal/DLRServices' },
      { label: 'National GST Official Portal', url: 'https://www.gst.gov.in' },
      { label: 'MSME Udyam Registration — Free Startup MSME Certificate', url: 'https://udyamregistration.gov.in' }
    ],
    related: ['partnership-firm-igrs', 'msme-udyam-registration', 'professional-tax-ptrc-ptec', 'gst-registration-telangana']
  },
  {
    id: 'msme-udyam-registration',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'industries',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: {
      en: 'Free MSME Udyam Registration & Telangana Startup Support (T-Hub / WE Hub)',
      te: 'ఉచిత MSME ఉద్యమ్ నమోదు & తెలంగాణ స్టార్టప్ మద్దతు (T-Hub / WE Hub)'
    },
    summary: {
      en: 'How to get your 100% free Aadhaar-based MSME Udyam Certificate on udyamregistration.gov.in, Micro/Small/Medium limits, collateral-free CGTMSE loans, 45-day delayed-payment protection, and Telangana T-Hub / WE Hub / T-IDEA incentives.',
      te: 'udyamregistration.gov.in లో 100% ఉచిత ఆధార్ ఆధారిత MSME ఉద్యమ్ సర్టిఫికెట్, మైక్రో/స్మాల్/మీడియం పరిమితులు, CGTMSE పూచీకత్తు లేని రుణాలు, 45 రోజుల చెల్లింపు రక్షణ & తెలంగాణ T-Hub / WE Hub / T-IDEA రాయితీలు.'
    },
    facts: {
      en: [
        { label: 'Official Govt Fee', value: '₹0 (100% Free — Paperless Self-Declaration)' },
        { label: 'Payment Protection', value: 'Mandatory 45-day buyer payment (MSEFC Samadhaan)' },
        { label: 'Collateral-Free Loans', value: 'CGTMSE credit guarantee cover for MSEs' },
        { label: 'Official Portal', value: 'udyamregistration.gov.in' }
      ],
      te: [
        { label: 'ప్రభుత్వ ఫీజు', value: '₹0 (100% ఉచితం — పత్రాలు లేని ఆన్‌లైన్ నమోదు)' },
        { label: 'చెల్లింపు రక్షణ', value: 'కొనుగోలుదారు 45 రోజుల్లో చెల్లించాలి (MSEFC సమాధాన్)' },
        { label: 'పూచీకత్తు లేని రుణాలు', value: 'MSE లకు CGTMSE క్రెడిట్ గ్యారెంటీ రక్షణ' },
        { label: 'అధికారిక పోర్టల్', value: 'udyamregistration.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['MSME Classification', 'Plant & Machinery Investment', 'Annual Turnover Limit (Excl. Exports)'],
        te: ['MSME వర్గీకరణ', 'యంత్రాలు & పరికరాల పెట్టుబడి', 'వార్షిక టర్నోవర్ పరిమితి (ఎగుమతులు కాకుండా)']
      },
      rows: {
        en: [
          ['Micro Enterprise', 'Up to ₹1 Crore', 'Up to ₹5 Crore'],
          ['Small Enterprise', 'Up to ₹10 Crore', 'Up to ₹50 Crore'],
          ['Medium Enterprise', 'Up to ₹50 Crore', 'Up to ₹250 Crore'],
          ['Telangana T-IDEA / T-PRIDE Incentives', 'Eligible MSME manufacturing/service units', 'Capital, power, stamp duty & SGST reimbursements']
        ],
        te: [
          ['మైక్రో (సూక్ష్మ) పరిశ్రమ', '₹1 కోటి లోపు', '₹5 కోట్ల లోపు'],
          ['స్మాల్ (చిన్న) పరిశ్రమ', '₹10 కోట్ల లోపు', '₹50 కోట్ల లోపు'],
          ['మీడియం (మధ్యతరహా) పరిశ్రమ', '₹50 కోట్ల లోపు', '₹250 కోట్ల లోపు'],
          ['తెలంగాణ T-IDEA / T-PRIDE రాయితీలు', 'అర్హత గల MSME తయారీ/సేవా యూనిట్లు', 'పెట్టుబడి, విద్యుత్, స్టాంప్ డ్యూటీ & SGST రీయింబర్స్‌మెంట్']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Can Register: Proprietorships, Partnership Firms, LLPs, Private Limited Companies, Cooperatives, and Retail/Wholesale Traders (for Priority Sector Lending) across manufacturing and services can get a lifetime Udyam Registration Number (URN).',
        'Financial & Legal Benefits: Access collateral-free CGTMSE loans, claim 3× RBI interest on invoices unpaid past 45 days (MSEFC Samadhaan), get 50% trademark/patent fee subsidy, and enjoy tender EMD waivers.',
        'Telangana Startup Ecosystem: Tech founders can apply to T-Hub, women entrepreneurs get zero-equity support at WE Hub, hardware teams use T-Works, and manufacturing MSMEs claim T-IDEA/T-PRIDE subsidies via TG-iPASS.'
      ],
      te: [
        'ఎవరు నమోదు చేసుకోవచ్చు: ప్రొప్రైటర్‌షిప్, పార్ట్‌నర్‌షిప్, LLP, Pvt Ltd కంపెనీలు, తయారీ, సేవలు & రిటైల్/హోల్‌సేల్ వ్యాపారులు జీవితకాల చెల్లుబాటు ఉన్న ఉద్యమ్ నంబర్ (URN) పొందవచ్చు.',
        'ఆర్థిక & చట్టపరమైన ప్రయోజనాలు: CGTMSE పూచీకత్తు లేని బ్యాంక్ రుణాలు, 45 రోజులు దాటిన బకాయిలపై తెలంగాణ MSEFC / సమాధాన్ ద్వారా 3 రెట్లు వడ్డీ వసూలు హక్కు, ట్రేడ్‌మార్క్/పేటెంట్ ఫీజులో 50% రాయితీ & ప్రభుత్వ టెండర్లలో EMD మినహాయింపు.',
        'తెలంగాణ స్టార్టప్ మద్దతు: టెక్ స్టార్టప్‌లకు T-Hub, మహిళా పారిశ్రామికవేత్తలకు WE Hub, హార్డ్‌వేర్ స్టార్టప్‌లకు T-Works ఇంక్యుబేషన్ మద్దతుతో పాటు తయారీ MSME లకు TG-iPASS ద్వారా T-IDEA / T-PRIDE రాష్ట్ర సబ్సిడీలు లభిస్తాయి.'
      ]
    },
    steps: {
      en: [
        'Open ONLY the official Government of India portal: udyamregistration.gov.in (verify the “.gov.in” domain—never use paid “.org” or “.in” lookalike sites).',
        'Click “For New Entrepreneurs who are not Registered yet as MSME”, enter your 12-digit Aadhaar Number & Name, and validate via Aadhaar OTP.',
        'Enter your PAN (auto-verified with Income Tax/GST databases), choose organisation type, bank IFSC/account number, exact 5-digit NIC business activity code, and employee count, then submit with final OTP.',
        'Download your QR-coded Udyam Registration Certificate immediately; if you run an eligible Telangana industrial/MSME unit, also log into ipass.telangana.gov.in to claim T-IDEA / T-PRIDE state incentives.'
      ],
      te: [
        'కేవలం అధికారిక కేంద్ర ప్రభుత్వ పోర్టల్ udyamregistration.gov.in మాత్రమే తెరవండి (“.gov.in” డొమైన్ నిర్ధారించుకోండి—డబ్బులు అడిగే నకిలీ వెబ్‌సైట్లను వాడకండి).',
        '“For New Entrepreneurs” పై క్లిక్ చేసి మీ 12 అంకెల ఆధార్ నంబర్ & పేరు నమోదు చేసి ఆధార్ OTP తో ధృవీకరించండి.',
        'మీ PAN నంబర్, సంస్థ రకం, బ్యాంక్ IFSC/ఖాతా నంబర్, వ్యాపార NIC కోడ్ & సిబ్బంది సంఖ్య నమోదు చేసి తుది OTP తో సబ్మిట్ చేయండి.',
        'QR కోడ్ ఉన్న ఉద్యమ్ సర్టిఫికెట్‌ను వెంటనే డౌన్‌లోడ్ చేసుకోండి; అర్హత గల తెలంగాణ తయారీ/MSME యూనిట్లు T-IDEA / T-PRIDE రాయితీల కోసం ipass.telangana.gov.in లో దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Udyam Registration is 100% FREE forever and never requires renewal—your investment and turnover data auto-updates every year from your Income Tax and GST returns.',
      te: 'ఉద్యమ్ రిజిస్ట్రేషన్ జీవితాంతం 100% ఉచితం మరియు రెన్యువల్ అవసరం లేదు—మీ పెట్టుబడి & టర్నోవర్ వివరాలు ప్రతి ఏటా మీ ITR & GST రిటర్న్‌ల నుండి ఆటోమేటిక్‌గా అప్‌డేట్ అవుతాయి.'
    },
    officialLinks: [
      { label: 'MSME Udyam Registration — Official 100% Free Govt Portal', url: 'https://udyamregistration.gov.in' },
      { label: 'TG-iPASS Telangana — T-IDEA & T-PRIDE MSME Incentives', url: 'https://ipass.telangana.gov.in' }
    ],
    related: ['sole-proprietorship-setup', 'llp-private-limited-mca', 'tg-ipass-industrial-clearances']
  },
  {
    id: 'gst-registration-telangana',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'finance',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: {
      en: 'GST Registration & Threshold Rules in Telangana',
      te: 'తెలంగాణలో GST నమోదు & టర్నోవర్ పరిమితి నిబంధనలు'
    },
    summary: {
      en: 'Exact Telangana GST registration thresholds (₹40L goods / ₹20L services / ₹0 interstate or e-commerce), Composition Scheme up to ₹1.5 Crore, step-by-step free TRN/ARN online registration on gst.gov.in, and TG Commercial Taxes verification.',
      te: 'తెలంగాణలో తప్పనిసరి GST టర్నోవర్ పరిమితులు (వస్తువులు ₹40L / సేవలు ₹20L / ఇతర రాష్ట్రాలు ₹0), ₹1.5 కోట్ల వరకు కంపోజిషన్ స్కీమ్, gst.gov.in లో ఉచిత TRN/ARN నమోదు & TGCT సేవలు.'
    },
    facts: {
      en: [
        { label: 'Telangana State Code', value: '36 (Every Telangana GSTIN starts with 36)' },
        { label: 'Mandatory Threshold', value: '₹40L (Goods) · ₹20L (Services/Mixed)' },
        { label: 'Zero-Threshold Rules', value: '₹0 for Interstate Supply & E-Commerce Sellers' },
        { label: 'Commercial Tax Help', value: '1800-425-3787 (TGCT)' }
      ],
      te: [
        { label: 'తెలంగాణ స్టేట్ కోడ్', value: '36 (తెలంగాణ GSTIN 36 తో మొదలవుతుంది)' },
        { label: 'తప్పనిసరి పరిమితి', value: '₹40 లక్షలు (వస్తువులు) · ₹20 లక్షలు (సేవలు)' },
        { label: '₹0 పరిమితి వర్తింపు', value: 'ఇతర రాష్ట్రాల అమ్మకాలు & ఇ-కామర్స్ విక్రేతలు' },
        { label: 'TGCT హెల్ప్‌లైన్', value: '1800-425-3787' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Business Category (Telangana)', 'Mandatory Threshold', 'Tax Scheme & Return Filing'],
        te: ['వ్యాపార విభాగం (తెలంగాణ)', 'తప్పనిసరి టర్నోవర్ పరిమితి', 'పన్ను విధానం & రిటర్న్ ఫైలింగ్']
      },
      rows: {
        en: [
          ['Exclusive Intra-State Goods', 'Above ₹40 Lakh / year', 'Regular GST (GSTR-1 & 3B; monthly or QRMP)'],
          ['Services or Mixed Goods + Services', 'Above ₹20 Lakh / year', 'Regular GST with full Input Tax Credit (ITC)'],
          ['Interstate / E-Commerce / RCM', 'From ₹1 (Zero threshold)', 'Compulsory Regular GSTIN before starting'],
          ['Composition Scheme (Small Firms)', '≤ ₹1.5 Cr (Goods) · ≤ ₹50L (Services)', 'Flat 1% / 5% / 6% quarterly CMP-08 (No ITC)']
        ],
        te: [
          ['రాష్ట్రంలోపల వస్తువుల అమ్మకం', 'ఏటా ₹40 లక్షలు దాటితే', 'రెగ్యులర్ GST (GSTR-1 & 3B; నెలవారీ లేదా QRMP)'],
          ['సేవలు లేదా వస్తువులు + సేవలు', 'ఏటా ₹20 లక్షలు దాటితే', 'పూర్తి ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ (ITC) తో రెగ్యులర్ GST'],
          ['ఇతర రాష్ట్రాలు / ఇ-కామర్స్ / RCM', '₹1 నుండే తప్పనిసరి', 'వ్యాపారం ప్రారంభించే ముందే రెగ్యులర్ GSTIN'],
          ['కంపోజిషన్ స్కీమ్ (చిన్న వ్యాపారులు)', '≤ ₹1.5 కోట్లు (వస్తువులు) · ≤ ₹50L (సేవలు)', 'స్థిర 1% / 5% / 6% త్రైమాసిక CMP-08 (ITC లేదు)']
        ]
      }
    },
    eligibility: {
      en: [
        'Turnover Thresholds: Mandatory once annual PAN-based turnover exceeds ₹40 Lakh for exclusive intra-state goods (excluding ice cream, pan masala, tobacco, bricks) or ₹20 Lakh for services or mixed supply.',
        'Zero-Threshold Compulsory Cases: Required from ₹1 for interstate sales, e-commerce sellers (Amazon/Flipkart), casual taxable persons, or Reverse Charge (RCM) liabilities.',
        'Composition Scheme Option: Small intra-state traders/manufacturers (≤₹1.5 Cr, 1%), non-alcohol restaurants (5%), and service firms (≤₹50L, 6%) can pay low flat quarterly tax without ITC.',
        'Documents Required: PAN, Aadhaar, photo, premises proof (electricity bill/property tax + rental agreement or owner NOC), and bank proof (addable within 30 days of approval).'
      ],
      te: [
        'టర్నోవర్ పరిమితులు: ఒకే PAN పై వార్షిక టర్నోవర్ ₹40 లక్షలు (కేవలం రాష్ట్రంలోపల వస్తువులు) లేదా ₹20 లక్షలు (సేవలు/మిశ్రమ వ్యాపారం) దాటితే GST తప్పనిసరి.',
        '₹0 పరిమితి తప్పనిసరి కేసులు: ఇతర రాష్ట్రాల విక్రయాలు, Amazon/Flipkart ఇ-కామర్స్ అమ్మకాలు, క్యాజువల్ ట్యాక్సబుల్ వ్యక్తులు & RCM బాధ్యతలకు ₹1 నుండే GSTIN తప్పనిసరి.',
        'కంపోజిషన్ స్కీమ్: ₹1.5 కోట్ల లోపు చిన్న వ్యాపారులు/తయారీదారులు (1%), రెస్టారెంట్లు (5%), ₹50L లోపు సేవా సంస్థలు (6%) కంపోజిషన్ ఎంచుకుని తక్కువ పన్ను & సులభ త్రైమాసిక ఫైలింగ్ చేయవచ్చు (ITC లేదు).',
        'అవసరమైన పత్రాలు: PAN, ఆధార్, ఫోటో, వ్యాపార స్థల ఆధారం (కరెంట్ బిల్లు/ఆస్తి పన్ను + అద్దె ఒప్పందం లేదా యజమాని NOC) & బ్యాంక్ ఖాతా ఆధారం (ఆమోదం తర్వాత 30 రోజుల్లోపు జత చేయవచ్చు).'
      ]
    },
    steps: {
      en: [
        'Step 1 — Generate TRN: Visit gst.gov.in → Services → Registration → New Registration, select State “Telangana”, enter Legal Name (as on PAN), PAN, email, and mobile OTP to get your 15-digit Temporary Reference Number (TRN).',
        'Step 2 — Complete Part-B Form REG-01: Log in with your TRN within 15 days, fill promoter details, Telangana principal place of business (with exact Jurisdiction Ward/Circle), top 5 HSN/SAC codes, and upload premises proof.',
        'Step 3 — Complete Aadhaar Authentication: Click the Aadhaar authentication link sent to your email/SMS to receive your ARN immediately—verified Aadhaar applications are typically approved within 7 working days without physical officer visits.',
        'Step 4 — Download GSTIN & Verify State Services: Download Form GST REG-06 (starting with “36”) from gst.gov.in, add your Current Bank Account within 30 days, and use tgct.gov.in/tgportal/DLRServices for Telangana Commercial Taxes queries.'
      ],
      te: [
        'దశ 1 — TRN సృష్టించండి: gst.gov.in → Services → Registration → New Registration లో రాష్ట్రం “Telangana”, PAN పేరు, ఇమెయిల్ & మొబైల్ OTP తో 15 అంకెల TRN పొందండి.',
        'దశ 2 — Part-B (REG-01) పూర్తి చేయండి: 15 రోజుల్లోపు TRN తో లాగిన్ అయి భాగస్వాముల వివరాలు, తెలంగాణ వ్యాపార చిరునామా (సర్కిల్/వార్డు), HSN/SAC కోడ్‌లు & అద్దె/కరెంట్ బిల్లు అప్‌లోడ్ చేయండి.',
        'దశ 3 — ఆధార్ ధృవీకరణ: ఇమెయిల్/SMS కు వచ్చిన ఆధార్ e-KYC లింక్ పూర్తి చేసి ARN పొందండి—ఆధార్ ధృవీకరణ ఉన్న దరఖాస్తులు సాధారణంగా 7 పనిదినాల్లో ఆమోదం పొందుతాయి.',
        'దశ 4 — GSTIN డౌన్‌లోడ్: “36” తో మొదలయ్యే Form GST REG-06 డౌన్‌లోడ్ చేసి, 30 రోజుల్లోపు కరెంట్ బ్యాంక్ ఖాతా జత చేయండి; రాష్ట్ర పన్ను సేవలకు tgct.gov.in/tgportal/DLRServices ఉపయోగించండి.'
      ]
    },
    tips: {
      en: 'Once registered for GST, you MUST file Nil returns (GSTR-1 and GSTR-3B) even in months with zero sales—otherwise late fees accrue daily and the department can suo-motu cancel your GSTIN.',
      te: 'GST నంబర్ తీసుకున్న తర్వాత ఏ నెలలోనైనా అమ్మకాలు సున్నా ఉన్నా Nil రిటర్న్‌లు (GSTR-1 & GSTR-3B) తప్పక దాఖలు చేయాలి—లేకుంటే రోజువారీ ఆలస్య రుసుము పడి GSTIN రద్దయ్యే ప్రమాదం ఉంది.'
    },
    officialLinks: [
      { label: 'National GST Official Portal — Free New Registration (TRN/ARN)', url: 'https://www.gst.gov.in' },
      { label: 'Telangana Commercial Taxes (TGCT) — Dealer Services & Verification', url: 'https://www.tgct.gov.in/tgportal/DLRServices' },
      { label: 'MSME Udyam Registration — Link Your GSTIN Free', url: 'https://udyamregistration.gov.in' }
    ],
    related: ['professional-tax-ptrc-ptec', 'sole-proprietorship-setup', 'fssai-food-business-licence']
  },
  {
    id: 'professional-tax-ptrc-ptec',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'finance',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: {
      en: 'Telangana Professional Tax (PTRC Employer & PTEC Self-Employed — ₹2,500/Yr)',
      te: 'తెలంగాణ ప్రొఫెషనల్ ట్యాక్స్ (PTRC యజమానులు & PTEC స్వయం ఉపాధి — ఏటా ₹2,500)'
    },
    summary: {
      en: 'Clear guide to Telangana’s two distinct Professional Tax registrations: PTRC (monthly ₹150/₹200 deduction from staff salaries >₹15,000) vs PTEC (annual ₹2,500 tax for business owners, directors, doctors & CAs) on the TGCT portal.',
      te: 'తెలంగాణ ప్రొఫెషనల్ ట్యాక్స్ రెండు విధానాల స్పష్టమైన వివరణ: ఉద్యోగుల జీతాలపై నెలవారీ PTRC (₹150/₹200) మరియు వ్యాపార యజమానులు, డైరెక్టర్లు, డాక్టర్లు & CAలకు వార్షిక PTEC (₹2,500) నమోదు & TGCT చెల్లింపు.'
    },
    facts: {
      en: [
        { label: 'PTRC (Employer)', value: '₹150 (₹15k–₹20k) · ₹200 (>₹20k salary/mo)' },
        { label: 'PTEC (Owner / Firm)', value: '₹2,500 / year flat (5-yr holiday for new units)' },
        { label: 'Due Dates', value: '10th of next month (PTRC) · June 30 (PTEC)' },
        { label: 'TGCT Helpline', value: '1800-425-3787 (tgct.gov.in)' }
      ],
      te: [
        { label: 'PTRC (యజమానులు)', value: '₹150 (₹15k–₹20k) · ₹200 (>₹20k నెల జీతం)' },
        { label: 'PTEC (సంస్థ / నిపుణులు)', value: 'ఏటా ₹2,500 (కొత్త సంస్థలకు 5 ఏళ్ల మినహాయింపు)' },
        { label: 'చెల్లింపు గడువులు', value: 'తదుపరి నెల 10 (PTRC) · జూన్ 30 (PTEC)' },
        { label: 'TGCT హెల్ప్‌లైన్', value: '1800-425-3787 (tgct.gov.in)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Taxpayer / Monthly Salary Slab', 'Telangana Tax Rate', 'Who Pays & Statutory Due Date'],
        te: ['పన్ను చెల్లింపుదారు / నెలవారీ జీతం', 'తెలంగాణ పన్ను రేటు', 'బాధ్యత & చెల్లింపు గడువు']
      },
      rows: {
        en: [
          ['Salaried Employee — Up to ₹15,000 / mo', '₹0 (Exempt)', 'No deduction required'],
          ['Salaried Employee — ₹15,001 to ₹20,000 / mo', '₹150 / month', 'Deducted & paid by employer (PTRC) by 10th next mo'],
          ['Salaried Employee — Above ₹20,000 / mo', '₹200 / month (₹2,400/yr)', 'Deducted & paid by employer (PTRC) by 10th next mo'],
          ['Business Entity / Directors / Doctors / CAs (PTEC)', '₹2,500 / year (after 5-yr exemption)', 'Paid annually by business/professional by June 30']
        ],
        te: [
          ['ఉద్యోగి నెల జీతం — ₹15,000 లోపు', '₹0 (మినహాయింపు)', 'ఎలాంటి కోత లేదు'],
          ['ఉద్యోగి నెల జీతం — ₹15,001 నుండి ₹20,000', 'నెలకు ₹150', 'యజమాని (PTRC) తదుపరి నెల 10 లోపు జమ చేయాలి'],
          ['ఉద్యోగి నెల జీతం — ₹20,000 పైబడి', 'నెలకు ₹200 (₹2,400/సం)', 'యజమాని (PTRC) తదుపరి నెల 10 లోపు జమ చేయాలి'],
          ['వ్యాపార సంస్థలు / డైరెక్టర్లు / డాక్టర్లు / CAలు (PTEC)', 'ఏటా ₹2,500 (5 ఏళ్ల మినహాయింపు తర్వాత)', 'సంస్థ/నిపుణులు ఏటా జూన్ 30 లోపు చెల్లించాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'PTRC (For Employers): Certificate of Registration required for employers to deduct ₹150/₹200 monthly from staff salaries above ₹15,000 and remit it to Telangana Government.',
        'PTEC (For Owners & Entities): Certificate of Enrolment required for companies, LLPs, firms, GST dealers, and professionals (doctors, CAs, advocates, directors) to pay their own annual ₹2,500 tax.',
        '5-Year PTEC Holiday: New businesses enjoy a 5-year PTEC payment holiday from commencement. However, PTRC staff salary deduction applies immediately from Month 1.',
        'Income Tax Deduction Benefit: Professional Tax paid by salaried staff or self-employed owners is 100% deductible under Section 16(iii) / business expenses under the Old Income Tax Regime.'
      ],
      te: [
        'PTRC (యజమానుల కోసం): ₹15,000 పైబడి జీతం పొందే ఉద్యోగుల నుండి ప్రతి నెలా ₹150/₹200 పన్ను కోసి తెలంగాణ ప్రభుత్వానికి చెల్లించే నమోదు.',
        'PTEC (సంస్థలు & నిపుణుల కోసం): కంపెనీలు, LLPలు, ఫర్మ్‌లు, GST డీలర్లు మరియు డాక్టర్లు, CAలు, న్యాయవాదులు, డైరెక్టర్లు స్వయంగా ఏటా ₹2,500 చెల్లించే నమోదు.',
        'కొత్త సంస్థలకు 5 ఏళ్ల PTEC మినహాయింపు: కొత్తగా ప్రారంభించిన వ్యాపారాలకు మొదటి 5 ఏళ్ల పాటు వార్షిక PTEC చెల్లింపు నుండి మినహాయింపు ఉంది—కానీ ₹15,000 పైబడి జీతం పొందే ఉద్యోగులు ఉంటే మొదటి నెల నుండే PTRC తప్పనిసరి.',
        'ఆదాయపు పన్ను మినహాయింపు: చెల్లించిన ప్రొఫెషనల్ ట్యాక్స్ మొత్తానికి పాత పన్ను విధానంలో సెక్షన్ 16(iii) కింద 100% మినహాయింపు లభిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Visit the Telangana Commercial Taxes Dealer Services portal (tgct.gov.in/tgportal/DLRServices) and choose “New Registration / Enrolment under Profession Tax”.',
        'Select PTRC (if you employ staff earning >₹15,000/month), PTEC (for entity/self-employed owner), or BOTH, and enter your PAN, GSTIN/COI/Shops Act details, and Telangana Circle.',
        'Upload identity, incorporation/trade proof, and premises utility bill to receive your digital PT TIN / Enrolment Number.',
        'For PTRC: File monthly Form-V return and remit staff deductions by the 10th of the next month via Cyber Treasury e-Payment. For PTEC: Pay the annual ₹2,500 challan by June 30 each financial year.'
      ],
      te: [
        'తెలంగాణ వాణిజ్య పన్నుల పోర్టల్ (tgct.gov.in/tgportal/DLRServices) తెరిచి “Profession Tax New Registration / Enrolment” ఎంచుకోండి.',
        'సిబ్బంది ఉంటే PTRC, సంస్థ/స్వయం ఉపాధికి PTEC (లేదా రెండూ) ఎంచుకుని మీ PAN, GSTIN/COI/షాప్స్ యాక్ట్ & తెలంగాణ సర్కిల్ వివరాలు నమోదు చేయండి.',
        'గుర్తింపు & వ్యాపార చిరునామా పత్రాలు అప్‌లోడ్ చేసి మీ డిజిటల్ PT TIN / ఎన్‌రోల్‌మెంట్ నంబర్ పొందండి.',
        'PTRC కోసం ప్రతి నెల 10వ తేదీ లోపు Form-V రిటర్న్ & సైబర్ ట్రెజరీ చెల్లింపు; PTEC కోసం ఏటా జూన్ 30 లోపు ₹2,500 చలాన్ ఆన్‌లైన్‌లో చెల్లించండి.'
      ]
    },
    tips: {
      en: 'If your Private Limited Company or LLP has 2 directors AND 5 salaried staff earning >₹20,000/month, you need BOTH PTRC (for the 5 employees every month) and PTEC (for the company/directors after the 5-year new-entity exemption ends).',
      te: 'మీ Pvt Ltd లేదా LLP లో 2 డైరెక్టర్లు & ₹20,000 పైబడి జీతం పొందే 5 మంది ఉద్యోగులు ఉంటే, ఉద్యోగుల కోసం నెలవారీ PTRC మరియు సంస్థ/డైరెక్టర్ల కోసం (5 ఏళ్ల మినహాయింపు తర్వాత) వార్షిక PTEC రెండూ అవసరం.'
    },
    officialLinks: [
      { label: 'Telangana Commercial Taxes (TGCT) — PTRC & PTEC Registration & Payment', url: 'https://www.tgct.gov.in/tgportal/DLRServices' },
      { label: 'National GST Official Portal', url: 'https://www.gst.gov.in' }
    ],
    related: ['gst-registration-telangana', 'llp-private-limited-mca', 'shops-establishments-licence']
  },
  {
    id: 'fssai-food-business-licence',
    category: 'business-commerce',
    subcategoryId: 'sector-licences',
    subcategory: { en: 'Trade, Food (FSSAI) & Building Fire Licences', te: 'ట్రేడ్, ఆహార (FSSAI) & ఫైర్ లైసెన్సులు' },
    deptId: 'health',
    officeType: 'labour-business',
    checklistId: 'food-safety-fssai',
    lastEdited: '23 December 2026',
    title: {
      en: 'FSSAI Food Business Registration & State Licence (FoSCoS)',
      te: 'FSSAI ఆహార వ్యాపార నమోదు & స్టేట్ లైసెన్స్ (FoSCoS)'
    },
    summary: {
      en: 'Mandatory FSSAI licensing guide for Telangana restaurants, cloud kitchens, bakeries, Swiggy/Zomato sellers, grocery stores, and caterers: exact fees for Basic Registration (₹100/yr), State Licence (₹2,000–₹5,000/yr), and Central Licence on FoSCoS.',
      te: 'తెలంగాణలోని రెస్టారెంట్లు, క్లౌడ్ కిచెన్లు, బేకరీలు, స్విగ్గీ/జొమాటో విక్రేతలు, కిరాణా దుకాణాలు & క్యాటరర్లకు తప్పనిసరి FSSAI బేసిక్ (₹100/సం), స్టేట్ లైసెన్స్ (₹2,000–₹5,000/సం) & సెంట్రల్ లైసెన్స్ విధానం.'
    },
    facts: {
      en: [
        { label: 'Basic Registration', value: '₹100 / year (Turnover ≤ ₹12 Lakh)' },
        { label: 'State Licence', value: '₹2,000 – ₹5,000 / year (₹12L – ₹20 Cr)' },
        { label: 'Central Licence', value: '₹7,500 / year (>₹20 Cr / Import-Export)' },
        { label: 'Official Portal', value: 'foscos.fssai.gov.in' }
      ],
      te: [
        { label: 'బేసిక్ రిజిస్ట్రేషన్', value: 'ఏటా ₹100 (టర్నోవర్ ≤ ₹12 లక్షలు)' },
        { label: 'స్టేట్ లైసెన్స్', value: 'ఏటా ₹2,000 – ₹5,000 (₹12L – ₹20 కోట్లు)' },
        { label: 'సెంట్రల్ లైసెన్స్', value: 'ఏటా ₹7,500 (>₹20 కోట్లు / ఎగుమతి-దిగుమతి)' },
        { label: 'అధికారిక పోర్టల్', value: 'foscos.fssai.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['FSSAI Licence Tier', 'Annual Turnover / Business Scope', 'Official Govt Fee (Per Year)'],
        te: ['FSSAI లైసెన్స్ రకం', 'వార్షిక టర్నోవర్ / వ్యాపార పరిధి', 'అధికారిక ప్రభుత్వ ఫీజు (ఏటా)']
      },
      rows: {
        en: [
          ['Basic Registration (Form-A)', 'Petty FBOs, home bakers, small cloud kitchens ≤₹12L', '₹100 / year (1 to 5 years selectable)'],
          ['State Licence — Food Service / Retail', 'Restaurants, cloud kitchens, groceries ₹12L – ₹20 Cr', '₹2,000 / year (3-star+ hotels: ₹5,000/yr)'],
          ['State Licence — Manufacturers / Dairy', 'Medium manufacturers, relabellers, dairies (Telangana)', '₹3,000 – ₹5,000 / year (by capacity)'],
          ['Central Licence (Form-B)', '>₹20 Cr turnover, importers/exporters, multi-state HQ', '₹7,500 / year (mandatory annual returns)']
        ],
        te: [
          ['బేసిక్ రిజిస్ట్రేషన్ (Form-A)', 'చిన్న దుకాణాలు, హోమ్ బేకర్స్, క్లౌడ్ కిచెన్ ≤₹12L', 'ఏటా ₹100 (1 నుండి 5 ఏళ్లకు ఎంపిక)'],
          ['స్టేట్ లైసెన్స్ — హోటళ్లు / రిటైల్', 'రెస్టారెంట్లు, క్లౌడ్ కిచెన్లు, కిరాణా ₹12L – ₹20 కోట్లు', 'ఏటా ₹2,000 (3-స్టార్+ హోటళ్లు: ₹5,000/సం)'],
          ['స్టేట్ లైసెన్స్ — తయారీ / డెయిరీ', 'మధ్యతరహా ఆహార తయారీ, ప్యాకింగ్ & డెయిరీలు', 'ఏటా ₹3,000 – ₹5,000 (సామర్థ్యాన్ని బట్టి)'],
          ['సెంట్రల్ లైసెన్స్ (Form-B)', '>₹20 కోట్ల టర్నోవర్, ఎగుమతి/దిగుమతి, బహుళ రాష్ట్రాలు', 'ఏటా ₹7,500 (వార్షిక రిటర్న్ తప్పనిసరి)']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Before First Sale: Under Sec 31 of the Food Safety Act, 2006, running any food business (home/cloud kitchens, Swiggy/Zomato, bakeries, groceries) without a 14-digit FSSAI number risks ₹5 Lakh fines and closure.',
        'Display & Hygiene Rules: Display the FSSAI Certificate and Food Safety Display Board, print the 14-digit number on bills/packs, keep pest/water logs, and appoint a FoSTaC supervisor (State/Central Licences).',
        'Avoid Middleman Scams: Private ads posing as “FSSAI Registration India” often charge ₹3,500–₹6,000 for a ₹100 Basic Registration. Apply directly on foscos.fssai.gov.in.'
      ],
      te: [
        'మొదటి అమ్మకం ముందే తప్పనిసరి: ఆహార భద్రతా చట్టం 2006 సెక్షన్ 31 ప్రకారం హోమ్ కిచెన్, స్విగ్గీ/జొమాటో క్లౌడ్ కిచెన్, బేకరీ, మాంసం దుకాణం లేదా కిరాణా స్టోర్ ఏదైనా 14 అంకెల FSSAI నంబర్ లేకుండా నడిపితే ₹5 లక్షల వరకు జరిమానా & సీజ్ అవుతుంది.',
        'ప్రదర్శన & శుభ్రతా నిబంధనలు: దుకాణంలో FSSAI సర్టిఫికెట్ & ఫుడ్ సేఫ్టీ డిస్‌ప్లే బోర్డ్ (FSDB) ప్రదర్శించాలి, ప్రతి బిల్లు/ప్యాకెట్‌పై 14 అంకెల నంబర్ ముద్రించాలి & స్టేట్/సెంట్రల్ లైసెన్స్ ఉన్నవారు FoSTaC శిక్షణ పొందిన సూపర్‌వైజర్‌ను నియమించాలి.',
        'నకిలీ వెబ్‌సైట్ల పట్ల జాగ్రత్త: ₹100 బేసిక్ రిజిస్ట్రేషన్‌కు ₹3,500–₹6,000 వసూలు చేసే ప్రైవేట్ సైట్లను నమ్మవద్దు; నేరుగా foscos.fssai.gov.in లోనే దరఖాస్తు చేయండి.'
      ]
    },
    steps: {
      en: [
        'Open the official FoSCoS portal (foscos.fssai.gov.in), click “Apply for License / Registration”, select State “Telangana”, and pick your exact Kind of Business (Food Services, Trade/Retail, or Manufacturer).',
        'Select turnover bracket (<₹12L for Basic Form-A; ₹12L–₹20 Cr for State Form-B) and fill premises address, food category codes, and proprietor/partner details.',
        'Upload required documents: Photo & Aadhaar/PAN, rental agreement/electricity bill, Municipal Trade Licence / Shops Act proof (plus kitchen layout, water test report & FSMS plan for State Licence).',
        'Pay the exact government fee online (1–5 years validity) and track approval on FoSCoS—Basic Registration issues in ~7 days; State Licence issues in 30–60 days after Food Safety Officer scrutiny.'
      ],
      te: [
        'అధికారిక FoSCoS పోర్టల్ (foscos.fssai.gov.in) లో “Apply for License / Registration” క్లిక్ చేసి రాష్ట్రం “Telangana” & మీ వ్యాపార రకం (హోటల్/రిటైల్/తయారీ) ఎంచుకోండి.',
        'టర్నోవర్ పరిధి (<₹12L బేసిక్ Form-A; ₹12L–₹20 కోట్లు స్టేట్ Form-B) ఎంచుకుని చిరునామా, ఆహార కేటగిరీ కోడ్‌లు & యజమాని వివరాలు నమోదు చేయండి.',
        'ఫోటో, ఆధార్/PAN, అద్దె ఒప్పందం/కరెంట్ బిల్లు & ట్రేడ్ లైసెన్స్/షాప్స్ యాక్ట్ పత్రాలు (స్టేట్ లైసెన్స్‌కు కిచెన్ ప్లాన్ & వాటర్ టెస్ట్ రిపోర్ట్) అప్‌లోడ్ చేయండి.',
        'ప్రభుత్వ ఫీజు ఆన్‌లైన్‌లో (1–5 ఏళ్లు) చెల్లించి దరఖాస్తు స్థితిని ట్రాక్ చేయండి—బేసిక్ నమోదు ~7 రోజుల్లో, స్టేట్ లైసెన్స్ తనిఖీ అనంతరం 30–60 రోజుల్లో జారీ అవుతుంది.'
      ]
    },
    tips: {
      en: 'Always file your FSSAI renewal at least 30 days BEFORE expiry on foscos.fssai.gov.in—late renewal of a State or Central Licence incurs a ₹100/day penalty, and expired licences cannot be renewed after the grace period.',
      te: 'మీ FSSAI గడువు ముగియడానికి కనీసం 30 రోజుల ముందే foscos.fssai.gov.in లో రెన్యువల్ చేయండి—స్టేట్/సెంట్రల్ లైసెన్స్ ఆలస్యానికి రోజుకు ₹100 జరిమానా పడుతుంది.'
    },
    officialLinks: [
      { label: 'FSSAI FoSCoS Portal — Official Registration, State Licence & Renewal', url: 'https://foscos.fssai.gov.in/' },
      { label: 'GHMC — Municipal Trade Licence Online Payment', url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment' },
      { label: 'Telangana Labour Dept — Shops & Establishments Checklist', url: 'https://labour.telangana.gov.in/Checklist.do' }
    ],
    related: ['food-adulteration-complaints', 'municipal-trade-licence', 'shops-establishments-licence', 'gst-registration-telangana']
  },
  {
    id: 'food-adulteration-complaints',
    category: 'business-commerce',
    subcategoryId: 'sector-licences',
    subcategory: { en: 'Trade, Food (FSSAI) & Building Fire Licences', te: 'ట్రేడ్, ఆహార (FSSAI) & ఫైర్ లైసెన్సులు' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: 'food-safety-fssai',
    lastEdited: '23 December 2026',
    title: {
      en: 'Reporting Food Adulteration & Unhygienic Restaurants (FSSAI / GHMC)',
      te: 'కల్తీ ఆహారం & అపరిశుభ్ర హోటళ్లపై ఫిర్యాదు (FSSAI / GHMC)'
    },
    summary: {
      en: 'How Telangana citizens report stale or insect-contaminated restaurant meals, synthetic milk/paneer/spices, expired groceries, or unhygienic cloud kitchens via FSSAI Food Safety Connect, toll-free 1800-11-2100, and GHMC Food Safety Wing.',
      te: 'రెస్టారెంట్లు & క్లౌడ్ కిచెన్లలో కల్తీ/పాచిపోయిన ఆహారం, బొద్దింకలు, గడువు ముగిసిన సరుకులు లేదా కల్తీ పాలు/పనీర్/మసాలాలపై FSSAI ఫుడ్ సేఫ్టీ కనెక్ట్, 1800-11-2100 & GHMC ఫుడ్ సేఫ్టీ విభాగానికి ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'FSSAI Toll-Free', value: '1800-11-2100 (Food Safety Connect)' },
        { label: 'GHMC Food Wing', value: '040-2111 1111 (Hyderabad Inspections)' },
        { label: 'Enforcement Squad', value: 'Telangana Food Safety Task Force Raids' },
        { label: 'Online Filing', value: 'foscos.fssai.gov.in/consumergrievance' }
      ],
      te: [
        { label: 'FSSAI టోల్-ఫ్రీ', value: '1800-11-2100 (ఫుడ్ సేఫ్టీ కనెక్ట్)' },
        { label: 'GHMC ఫుడ్ సేఫ్టీ', value: '040-2111 1111 (హైదరాబాద్ తనిఖీలు)' },
        { label: 'తనిఖీ బృందం', value: 'తెలంగాణ ఫుడ్ సేఫ్టీ టాస్క్ ఫోర్స్ దాడులు' },
        { label: 'ఆన్‌లైన్ ఫిర్యాదు', value: 'foscos.fssai.gov.in/consumergrievance' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Food Safety Violation', 'Fastest Reporting Channel', 'Statutory Action / Penalty (FSSA 2006)'],
        te: ['ఆహార భద్రతా ఉల్లంఘన', 'వేగవంతమైన ఫిర్యాదు మార్గం', 'చట్టపరమైన చర్య / జరిమానా (FSSA 2006)']
      },
      rows: {
        en: [
          ['Unhygienic Kitchen / Insects / Stale Food', 'foscos.fssai.gov.in/consumergrievance + 040-2111 1111', 'Surprise Task Force raid, improvement notice / closure'],
          ['Adulterated Milk, Oil, Paneer or Spices', 'Food Safety Connect + District FSO Lab Sample', 'Up to ₹5 Lakh–₹10 Lakh fine + criminal prosecution'],
          ['Expired / Misbranded Packaged Food', 'FoSCoS Consumer Grievance + 1800-11-2100', 'Stock seizure + up to ₹3 Lakh misbranding penalty'],
          ['Operating Without Valid FSSAI Number', 'Verify on foscos.fssai.gov.in → Lodge Complaint', 'Up to ₹5 Lakh fine + immediate business suspension']
        ],
        te: [
          ['అపరిశుభ్ర వంటగది / పురుగులు / పాచిపోయిన భోజనం', 'foscos.fssai.gov.in/consumergrievance + 040-2111 1111', 'టాస్క్ ఫోర్స్ ఆకస్మిక దాడి, నోటీసు లేదా సీజ్'],
          ['కల్తీ పాలు, నూనె, పనీర్ లేదా మసాలాలు', 'ఫుడ్ సేఫ్టీ కనెక్ట్ + జిల్లా FSO ల్యాబ్ పరీక్ష', '₹5–₹10 లక్షల వరకు జరిమానా + క్రిమినల్ కేసు'],
          ['గడువు ముగిసిన / నకిలీ ప్యాకెట్ ఆహారం', 'FoSCoS ఫిర్యాదు + 1800-11-2100', 'సరుకు జప్తు + ₹3 లక్షల వరకు జరిమానా'],
          ['చెల్లుబాటు FSSAI నంబర్ లేని వ్యాపారం', 'foscos.fssai.gov.in లో తనిఖీ → ఫిర్యాదు', '₹5 లక్షల వరకు జరిమానా + వ్యాపారం నిలిపివేత']
        ]
      }
    },
    eligibility: {
      en: [
        'What You Can Report: Insects or foreign objects in restaurant/Swiggy/Zomato meals, stale meat, banned food colours, adulterated milk/paneer/oil, expired groceries, or hostel/canteen food poisoning.',
        'Evidence for Fast Raids: Save the printed bill or delivery-app screenshot (outlet name, address, 14-digit FSSAI number), date-stamped photos/videos, and an unopened pack if reporting packaged adulteration.',
        'Telangana Task Force Action: FoSCoS complaints route directly to your GHMC circle or District Food Safety Officer (FSO), who conducts surprise raids, seizes stock, and tests samples at Nacharam State Food Lab.'
      ],
      te: [
        'వేటిపై ఫిర్యాదు చేయవచ్చు: హోటల్ లేదా స్విగ్గీ/జొమాటో ఆర్డర్లలో పురుగులు/పాచిపోయిన ఆహారం, నిషేధిత కృత్రిమ రంగులు, కల్తీ పాలు/నెయ్యి/పనీర్/నూనె, గడువు ముగిసిన సూపర్‌మార్కెట్ సరుకులు లేదా హాస్టల్/క్యాంటీన్ ఫుడ్ పాయిజనింగ్.',
        'వేగవంతమైన చర్యకు కావాల్సిన ఆధారాలు: బిల్లు లేదా డెలివరీ యాప్ ఆర్డర్ స్క్రీన్‌షాట్ (హోటల్ పేరు, చిరునామా & 14 అంకెల FSSAI నంబర్), కల్తీ/గడువు తేదీ స్పష్టమైన ఫోటోలు/వీడియోలు & వీలైతే తెరవని ప్యాకెట్ నమూనా భద్రపరచండి.',
        'తెలంగాణ టాస్క్ ఫోర్స్ చర్యలు: FoSCoS లో దాఖలైన ఫిర్యాదు నేరుగా మీ GHMC సర్కిల్ లేదా జిల్లా ఫుడ్ సేఫ్టీ ఆఫీసర్ (FSO) కు వెళ్తుంది; వారు ఆకస్మిక దాడి చేసి నాచారం స్టేట్ ఫుడ్ ల్యాబ్‌కు నమూనాలు పంపి చట్టపరమైన చర్య తీసుకుంటారు.'
      ]
    },
    steps: {
      en: [
        'Step 1 — Verify the Outlet’s FSSAI Licence: Look for the 14-digit FSSAI number on the bill or delivery app listing and verify its active status on foscos.fssai.gov.in (missing or expired FSSAI is itself an immediate offence).',
        'Step 2 — Lodge Online Grievance: Open FSSAI Food Safety Connect (foscos.fssai.gov.in/consumergrievance), select “Telangana” and your district, choose the violation category, and upload your bill + clear photo/video evidence.',
        'Step 3 — Call Immediate Helplines for Urgent Cases: For active food poisoning, mass catering contamination, or urgent Hyderabad restaurant hygiene complaints, also call FSSAI Toll-Free 1800-11-2100 or GHMC Helpline 040-2111 1111 (Food Safety Wing).',
        'Step 4 — Track Inspection Action: Save your FoSCoS Grievance Tracking ID to view the Food Safety Officer’s inspection findings, sample test status, and enforcement action taken against the outlet.'
      ],
      te: [
        'దశ 1 — హోటల్ FSSAI నంబర్ తనిఖీ: బిల్లు లేదా యాప్‌లో ఉన్న 14 అంకెల FSSAI నంబర్ చెల్లుబాటులో ఉందో లేదో foscos.fssai.gov.in లో తనిఖీ చేయండి (నంబర్ లేకపోవడం కూడా నేరమే).',
        'దశ 2 — ఆన్‌లైన్ ఫిర్యాదు దాఖలు: foscos.fssai.gov.in/consumergrievance తెరిచి “Telangana” & మీ జిల్లా ఎంచుకుని, బిల్లు + స్పష్టమైన ఫోటో/వీడియో ఆధారాలు అప్‌లోడ్ చేయండి.',
        'దశ 3 — అత్యవసర హెల్ప్‌లైన్లు: ఫుడ్ పాయిజనింగ్ లేదా తక్షణ హైదరాబాద్ హోటల్ తనిఖీ కోసం FSSAI టోల్-ఫ్రీ 1800-11-2100 లేదా GHMC హెల్ప్‌లైన్ 040-2111 1111 (ఫుడ్ సేఫ్టీ విభాగం) కు కాల్ చేయండి.',
        'దశ 4 — చర్య స్థితిని ట్రాక్ చేయండి: మీ FoSCoS ఫిర్యాదు ట్రాకింగ్ ID ద్వారా ఫుడ్ సేఫ్టీ ఆఫీసర్ తనిఖీ నివేదిక & తీసుకున్న చర్యలను ఆన్‌లైన్‌లో చూడండి.'
      ]
    },
    tips: {
      en: 'If a restaurant or food brand caused medical illness/hospitalization, preserve hospital prescriptions and lab reports alongside your FoSCoS complaint—you can also claim monetary compensation in the District Consumer Commission.',
      te: 'కల్తీ ఆహారం వల్ల అనారోగ్యం లేదా ఆసుపత్రి ఖర్చులు వస్తే, FoSCoS ఫిర్యాదుతో పాటు ఆసుపత్రి బిల్లులు భద్రపరిచి జిల్లా వినియోగదారుల కమిషన్‌లో నష్టపరిహారం కూడా కోరవచ్చు.'
    },
    officialLinks: [
      { label: 'FSSAI Food Safety Connect — Lodge Consumer Food Complaint Online', url: 'https://foscos.fssai.gov.in/consumergrievance' },
      { label: 'FSSAI FoSCoS Portal — Verify Any Restaurant’s 14-Digit FSSAI Licence', url: 'https://foscos.fssai.gov.in/' }
    ],
    related: ['fssai-food-business-licence', 'municipal-trade-licence', 'consumer-rights-telangana']
  }
];

// Primary Official Source Grounding Registry for All 10 Atomic Housing & Business Guides
export const ATOMIC_HOUSING_BIZ_SOURCES = {
  'tghb-rajiv-swagruha-housing': [
    {
      type: 'act',
      title: {
        en: 'Telangana Housing Board Act, 1956 (Statutory Housing & Allotment Law)',
        te: 'తెలంగాణ హౌసింగ్ బోర్డు చట్టం, 1956 (చట్టబద్ధ గృహ నిర్మాణ & కేటాయింపు చట్టం)'
      },
      citation: {
        en: 'Telangana Act No. 46 of 1956 · Housing Board Plot/Flat Schemes & Conveyance',
        te: 'తెలంగాణ చట్టం నం. 46/1956 · హౌసింగ్ బోర్డు ప్లాట్/ఫ్లాట్ పథకాలు & కన్వేయన్స్'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Housing+Board+Act+1956',
      verify: {
        en: 'Verify TGHB statutory housing schemes, plot/flat allotment powers, and direct conveyance rules under the Act.',
        te: 'TGHB చట్టబద్ధ గృహ పథకాలు, ప్లాట్/ఫ్లాట్ కేటాయింపు అధికారాలు & కన్వేయన్స్ నిబంధనలు చదవండి.'
      }
    },
    {
      type: 'act',
      title: {
        en: 'Telangana Housing Dept. G.O.s — TGHB & Rajiv Swagruha Allotment Orders',
        te: 'తెలంగాణ గృహ నిర్మాణ శాఖ G.O.లు — TGHB & రాజీవ్ స్వగృహ కేటాయింపు ఉత్తర్వులు'
      },
      citation: {
        en: 'Telangana Housing Dept. G.O.s on GOIR · LIG/MIG Lottery & E-Auction Rules',
        te: 'GOIR లో తెలంగాణ గృహ నిర్మాణ శాఖ G.O.లు · LIG/MIG లాటరీ & ఈ-వేలం నిబంధనలు'
      },
      url: 'https://goir.telangana.gov.in',
      verify: {
        en: 'Verify official Housing Department G.O.s governing Rajiv Swagruha flat sales, TGHB plot e-auctions, and income eligibility.',
        te: 'రాజీవ్ స్వగృహ ఫ్లాట్ల విక్రయం, TGHB ప్లాట్ల ఈ-వేలం & ఆదాయ అర్హతపై గృహ నిర్మాణ శాఖ G.O.లను తనిఖీ చేయండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana Housing Board (TGHB) — Official Plot/Flat Notifications & E-Auctions',
        te: 'తెలంగాణ హౌసింగ్ బోర్డు (TGHB) — అధికారిక ప్లాట్లు/ఫ్లాట్లు & ఈ-వేలం ప్రకటనలు'
      },
      url: 'https://tghb.telangana.gov.in',
      verify: {
        en: 'Verify genuine TGHB & Rajiv Swagruha flat/plot lottery brochures, upset prices, and e-auction schedules.',
        te: 'అసలైన TGHB & రాజీవ్ స్వగృహ ఫ్లాట్లు/ప్లాట్ల ప్రకటనలు, ధరలు & ఈ-వేలం తేదీలను తనిఖీ చేయండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'IGRS Telangana — Section 22A Prohibited Properties Search',
        te: 'IGRS తెలంగాణ — సెక్షన్ 22A నిషేధిత ఆస్తుల జాబితా తనిఖీ'
      },
      url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm',
      verify: {
        en: 'Cross-check resale plots or flats by survey number to ensure clear, non-prohibited title before buying.',
        te: 'రీసేల్ ప్లాట్లు లేదా ఫ్లాట్లు కొనే ముందు సర్వే నంబర్ ద్వారా నిషేధిత జాబితాలో లేవని నిర్ధారించుకోండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'TG-bPASS — Telangana Building Permission & Occupancy Verification',
        te: 'TG-bPASS — తెలంగాణ భవన అనుమతి & ఆక్యుపెన్సీ తనిఖీ'
      },
      url: 'https://tgbpass.telangana.gov.in/',
      verify: {
        en: 'Check sanctioned building plan and Occupancy Certificate compliance when building on allotted urban plots.',
        te: 'కేటాయించిన పట్టణ ప్లాట్లలో నిర్మాణానికి భవన అనుమతి & OC నిబంధనలు చూడండి.'
      }
    }
  ],
  'hydraa-lake-ftl-buffer-check': [
    {
      type: 'act',
      title: {
        en: 'Telangana MA&UD HYDRAA G.O.s & Building Rules (Lake FTL & Buffer Norms)',
        te: 'తెలంగాణ MA&UD HYDRAA G.O.లు & భవన నిబంధనలు (చెరువు FTL & బఫర్ నియమాలు)'
      },
      citation: {
        en: 'Telangana MA&UD HYDRAA G.O.s & G.O. Ms. No. 168 (30m/9m Water-Body Buffer) · GOIR',
        te: 'తెలంగాణ MA&UD HYDRAA G.O.లు & G.O. Ms. No. 168 (30 మీ./9 మీ. చెరువు బఫర్) · GOIR'
      },
      url: 'https://goir.telangana.gov.in',
      verify: {
        en: 'Verify MA&UD HYDRAA enforcement G.O.s, G.O. Ms. No. 168 lake/nala buffer setbacks, and water-body protection orders on GOIR.',
        te: 'GOIR లో MA&UD HYDRAA ఉత్తర్వులు, G.O. Ms. No. 168 చెరువు/నాలా బఫర్ నిబంధనలు & జలాశయ రక్షణ ఆదేశాలు చూడండి.'
      }
    },
    {
      type: 'act',
      title: {
        en: 'Telangana Water, Land and Trees Act (WALTA), 2002',
        te: 'తెలంగాణ నీరు, భూమి & చెట్ల పరిరక్షణ చట్టం (WALTA), 2002'
      },
      citation: {
        en: 'Telangana Act No. 10 of 2002 · Sec. 23–25 (Protection of Lakes, Tanks & Water Bodies)',
        te: 'తెలంగాణ చట్టం నం. 10/2002 · సెక్షన్ 23–25 (చెరువులు & జలాశయాల పరిరక్షణ)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Water+Land+and+Trees+Act+2002',
      verify: {
        en: 'Verify statutory prohibitions against encroaching, filling, or building inside notified tanks, kuntas, and water-body catchments.',
        te: 'చెరువులు, కుంటలు & జలాశయాల ఆక్రమణ, మట్టి పోయడం & అక్రమ నిర్మాణాలపై చట్టబద్ధ నిషేధాలను చదవండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'HYDRAA Telangana — Lake FTL / Buffer Protection & Citizen Grievances',
        te: 'HYDRAA తెలంగాణ — చెరువు FTL / బఫర్ పరిరక్షణ & పౌర ఫిర్యాదులు'
      },
      url: 'https://hydraa.telangana.gov.in',
      verify: {
        en: 'Review HYDRAA lake protection advisories and report illegal lake dumping, nala blockages, or park encroachments.',
        te: 'HYDRAA చెరువు పరిరక్షణ సూచనలు చూడండి మరియు అక్రమ ఆక్రమణలపై ఫిర్యాదు చేయండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'IGRS Telangana — Open Prohibited Properties Search (Section 22A)',
        te: 'IGRS తెలంగాణ — సెక్షన్ 22A నిషేధిత భూముల శోధన'
      },
      url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm',
      verify: {
        en: 'Search District, Mandal, Village & Survey Number before buying to ensure land is not Govt/Shikham/FTL/Prohibited.',
        te: 'భూమి కొనే ముందు జిల్లా, మండలం, గ్రామం & సర్వే నంబర్ ద్వారా ప్రభుత్వ/శిఖం/నిషేధిత భూమి కాదని తనిఖీ చేయండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana LRS Portal — Layout Regularisation Eligibility & Lake Exclusions',
        te: 'తెలంగాణ LRS పోర్టల్ — లేఅవుట్ క్రమబద్ధీకరణ & చెరువు మినహాయింపులు'
      },
      url: 'https://lrs.telangana.gov.in/',
      verify: {
        en: 'Confirm official LRS rules barring regularisation of plots inside lake FTL, 30m buffer zones, or open-space areas.',
        te: 'చెరువు FTL, 30 మీ. బఫర్ జోన్ & పార్కు స్థలాల్లో LRS వర్తించదనే అధికారిక నిబంధనలు పరిశీలించండి.'
      }
    }
  ],
  'sole-proprietorship-setup': [
    {
      type: 'act',
      title: {
        en: 'Telangana Shops and Establishments Act, 1988',
        te: 'తెలంగాణ షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ చట్టం, 1988'
      },
      citation: {
        en: 'Telangana Act No. 20 of 1988 · Sec. 3 (Mandatory 30-Day Shop & Office Registration)',
        te: 'తెలంగాణ చట్టం నం. 20/1988 · సెక్షన్ 3 (30 రోజుల్లో తప్పనిసరి దుకాణ/ఆఫీసు నమోదు)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Shops+and+Establishments+Act+1988',
      verify: {
        en: 'Verify Section 3 registration within 30 days of opening any commercial shop or office, renewal rules, and certificate display norms.',
        te: 'వ్యాపారం ప్రారంభించిన 30 రోజుల్లోపు సెక్షన్ 3 తప్పనిసరి నమోదు, రెన్యువల్ & ప్రదర్శన నిబంధనలు పరిశీలించండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'Ministry of MSME — Official 100% Free Udyam Registration Portal',
        te: 'కేంద్ర MSME శాఖ — 100% ఉచిత అధికారిక ఉద్యమ్ రిజిస్ట్రేషన్ పోర్టల్'
      },
      url: 'https://udyamregistration.gov.in',
      verify: {
        en: 'Generate an instant, zero-fee QR Udyam Certificate in your trade name accepted by banks for Current Account KYC.',
        te: 'బ్యాంక్ కరెంట్ ఖాతా KYC కు చెల్లుబాటయ్యే ఉచిత QR ఉద్యమ్ సర్టిఫికెట్‌ను తక్షణమే పొందండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana Labour Department — Shops & Establishments Registration Checklist',
        te: 'తెలంగాణ కార్మిక శాఖ — షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ నమోదు చెక్‌లిస్ట్'
      },
      url: 'https://labour.telangana.gov.in/Checklist.do',
      verify: {
        en: 'Check required documents and statutory timelines for mandatory Shops & Establishments registration.',
        te: 'తప్పనిసరి షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ నమోదుకు కావాల్సిన పత్రాలు & గడువులు చూడండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'GHMC — Municipal Trade Licence Online Payment & Certificate',
        te: 'GHMC — మున్సిపల్ ట్రేడ్ లైసెన్స్ ఆన్‌లైన్ చెల్లింపు & సర్టిఫికెట్'
      },
      url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment',
      verify: {
        en: 'Pay commercial Trade Licence fees online and download your premises licence for GHMC jurisdictions.',
        te: 'GHMC పరిధిలో వాణిజ్య ట్రేడ్ లైసెన్స్ ఫీజు ఆన్‌లైన్‌లో చెల్లించి సర్టిఫికెట్ డౌన్‌లోడ్ చేసుకోండి.'
      }
    }
  ],
  'partnership-firm-igrs': [
    {
      type: 'act',
      title: {
        en: 'Indian Partnership Act, 1932',
        te: 'భారత పార్ట్‌నర్‌షిప్ చట్టం, 1932'
      },
      citation: {
        en: 'Central Act No. 9 of 1932 · Sec. 58 (Form-1 Reg), Sec. 63 (Form-V) & Sec. 69',
        te: 'కేంద్ర చట్టం నం. 9/1932 · సెక్షన్ 58 (Form-1), సెక్షన్ 63 (Form-V) & సెక్షన్ 69'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Indian+Partnership+Act+1932',
      verify: {
        en: 'Verify Section 58 firm registration, Section 63 partner change filings, and Section 69 bar on unregistered firms filing civil suits.',
        te: 'సెక్షన్ 58 సంస్థ నమోదు, సెక్షన్ 63 భాగస్వాముల మార్పు ఫైలింగ్ & సెక్షన్ 69 నమోదు కాని సంస్థలపై కోర్టు దావా నిషేధం చదవండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'IGRS Telangana — Citizen Login (Registrar of Firms & Stamp Duty)',
        te: 'IGRS తెలంగాణ — సిటిజన్ లాగిన్ (రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్ & స్టాంప్ డ్యూటీ)'
      },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: {
        en: 'Access Telangana Registration & Stamps online services for Partnership Firm filings and e-Challan payments.',
        te: 'పార్ట్‌నర్‌షిప్ సంస్థ నమోదు & స్టాంప్ డ్యూటీ చెల్లింపు కోసం IGRS సిటిజన్ లాగిన్ ఉపయోగించండి.'
      }
    },
    {
      type: 'meeseva',
      title: {
        en: 'MeeSeva Telangana — Official Application Forms (Form-1 & Form-V)',
        te: 'మీసేవ తెలంగాణ — అధికారిక దరఖాస్తు ఫారాలు (Form-1 & Form-V)'
      },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: {
        en: 'Download official Registration of Firms Form-1 (new partnership) and Form-V (partner reconstitution) forms.',
        te: 'కొత్త పార్ట్‌నర్‌షిప్ నమోదు (Form-1) & భాగస్వాముల మార్పు (Form-V) అధికారిక ఫారాలు డౌన్‌లోడ్ చేసుకోండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'MSME Udyam Registration — Free Registration for Registered Firms',
        te: 'MSME ఉద్యమ్ రిజిస్ట్రేషన్ — పార్ట్‌నర్‌షిప్ సంస్థలకు ఉచిత నమోదు'
      },
      url: 'https://udyamregistration.gov.in',
      verify: {
        en: 'Register your Partnership Firm PAN for free MSME Udyam classification and CGTMSE loan eligibility.',
        te: 'మీ పార్ట్‌నర్‌షిప్ ఫర్మ్ PAN తో ఉచిత MSME ఉద్యమ్ & CGTMSE రుణ అర్హత పొందండి.'
      }
    }
  ],
  'llp-private-limited-mca': [
    {
      type: 'act',
      title: {
        en: 'Companies Act, 2013 & Limited Liability Partnership (LLP) Act, 2008',
        te: 'కంపెనీల చట్టం, 2013 & లిమిటెడ్ లయబిలిటీ పార్ట్‌నర్‌షిప్ (LLP) చట్టం, 2008'
      },
      citation: {
        en: 'Act No. 18 of 2013 (Sec. 7, 10A, 92, 137) & LLP Act, 2008 (Form 3, 8 & 11)',
        te: 'చట్టం నం. 18/2013 (సెక్షన్ 7, 10A, 92, 137) & LLP చట్టం, 2008 (Form 3, 8 & 11)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Companies+Act+2013',
      verify: {
        en: 'Verify company incorporation (Sec. 7), INC-20A commencement filing (Sec. 10A), annual RoC filings (AOC-4/MGT-7A), and late fees.',
        te: 'కంపెనీ నమోదు (సెక్షన్ 7), INC-20A వ్యాపార ప్రారంభం (సెక్షన్ 10A), వార్షిక RoC ఫైలింగ్ & ఆలస్య జరిమానాలు పరిశీలించండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'Ministry of Corporate Affairs (MCA V3) — SPICe+, FiLLiP & RoC Hyderabad',
        te: 'కేంద్ర కార్పొరేట్ వ్యవహారాల శాఖ (MCA V3) — SPICe+, FiLLiP & RoC హైదరాబాద్'
      },
      url: 'https://www.mca.gov.in',
      verify: {
        en: 'Official portal for RUN-LLP, FiLLiP, SPICe+ company incorporation, master data lookup, and annual RoC filings.',
        te: 'LLP & Pvt Ltd కంపెనీ నమోదు, పేరు శోధన & వార్షిక RoC ఫైలింగ్ కోసం అధికారిక MCA V3 పోర్టల్.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana Commercial Taxes — Company PTRC / PTEC Professional Tax',
        te: 'తెలంగాణ వాణిజ్య పన్నుల శాఖ — కంపెనీ PTRC / PTEC ప్రొఫెషనల్ ట్యాక్స్'
      },
      url: 'https://www.tgct.gov.in/tgportal/DLRServices',
      verify: {
        en: 'Enrol newly incorporated Telangana companies and LLPs for employer PTRC and annual entity PTEC.',
        te: 'కొత్తగా నమోదైన తెలంగాణ కంపెనీలు & LLP లకు PTRC మరియు PTEC నమోదు చేయండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'National GST Official Portal — Corporate GSTIN Registration',
        te: 'జాతీయ GST అధికారిక పోర్టల్ — కంపెనీ GSTIN నమోదు'
      },
      url: 'https://www.gst.gov.in',
      verify: {
        en: 'Complete GSTIN bank updates and monthly/quarterly return filings after MCA incorporation.',
        te: 'MCA నమోదు అనంతరం GSTIN బ్యాంక్ అప్‌డేట్ & రిటర్న్ ఫైలింగ్ పూర్తి చేయండి.'
      }
    }
  ],
  'msme-udyam-registration': [
    {
      type: 'act',
      title: {
        en: 'Micro, Small and Medium Enterprises Development (MSMED) Act, 2006',
        te: 'సూక్ష్మ, చిన్న & మధ్యతరహా పరిశ్రమల అభివృద్ధి (MSMED) చట్టం, 2006'
      },
      citation: {
        en: 'Central Act No. 27 of 2006 · Sec. 7–8 (Udyam Reg) & Sec. 15–18 (45-Day Payment Protection)',
        te: 'కేంద్ర చట్టం నం. 27/2006 · సెక్షన్ 7–8 (ఉద్యమ్ నమోదు) & సెక్షన్ 15–18 (45 రోజుల చెల్లింపు రక్షణ)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Micro+Small+and+Medium+Enterprises+Development+Act+2006',
      verify: {
        en: 'Verify MSME classification (Sec. 7), Udyam filing (Sec. 8), and 45-day buyer payment mandate with 3× RBI interest via MSEFC (Sec. 15–18).',
        te: 'MSME వర్గీకరణ (సెక్షన్ 7), ఉద్యమ్ నమోదు (సెక్షన్ 8) & MSEFC ద్వారా 45 రోజుల చెల్లింపు రక్షణ (సెక్షన్ 15–18) చదవండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'Ministry of MSME — Official 100% Free Udyam Registration Portal',
        te: 'కేంద్ర MSME శాఖ — 100% ఉచిత అధికారిక ఉద్యమ్ రిజిస్ట్రేషన్ పోర్టల్'
      },
      url: 'https://udyamregistration.gov.in',
      verify: {
        en: 'Register free using Aadhaar & PAN, verify an existing URN, and check official Micro/Small/Medium thresholds.',
        te: 'ఆధార్ & PAN తో ఉచితంగా నమోదు చేసుకోండి మరియు అధికారిక మైక్రో/స్మాల్/మీడియం పరిమితులు చూడండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'TG-iPASS Telangana — T-IDEA & T-PRIDE Industrial & MSME Incentives',
        te: 'TG-iPASS తెలంగాణ — T-IDEA & T-PRIDE పారిశ్రామిక & MSME రాయితీలు'
      },
      url: 'https://ipass.telangana.gov.in',
      verify: {
        en: 'Apply online for Telangana state capital subsidy, power cost reimbursement, stamp duty refund, and SGST incentives.',
        te: 'తెలంగాణ ప్రభుత్వ పెట్టుబడి, విద్యుత్, స్టాంప్ డ్యూటీ & SGST రాయితీల కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.'
      }
    }
  ],
  'gst-registration-telangana': [
    {
      type: 'act',
      title: {
        en: 'Central & Telangana Goods and Services Tax (CGST / TGST) Act, 2017',
        te: 'కేంద్ర & తెలంగాణ వస్తు సేవల పన్ను (CGST / TGST) చట్టం, 2017'
      },
      citation: {
        en: 'Act No. 12 of 2017 · Sec. 10 (Composition), Sec. 22 (Thresholds) & Sec. 24 (Compulsory Reg)',
        te: 'చట్టం నం. 12/2017 · సెక్షన్ 10 (కంపోజిషన్), సెక్షన్ 22 (పరిమితులు) & సెక్షన్ 24 (తప్పనిసరి నమోదు)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Central+Goods+and+Services+Tax+Act+2017',
      verify: {
        en: 'Verify Sec. 22 turnover thresholds (₹40L/₹20L), Sec. 24 compulsory interstate/e-commerce registration, and Sec. 10 Composition rules.',
        te: 'సెక్షన్ 22 టర్నోవర్ పరిమితులు (₹40L/₹20L), సెక్షన్ 24 తప్పనిసరి నమోదు & సెక్షన్ 10 కంపోజిషన్ నిబంధనలు చూడండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'National GST Official Portal — Free New Registration (TRN / ARN)',
        te: 'జాతీయ GST అధికారిక పోర్టల్ — ఉచిత కొత్త నమోదు (TRN / ARN)'
      },
      url: 'https://www.gst.gov.in',
      verify: {
        en: 'Apply free for Telangana (State Code 36) GSTIN, opt into Composition Scheme, and verify any GST number.',
        te: 'తెలంగాణ (కోడ్ 36) GSTIN ఉచిత నమోదు, కంపోజిషన్ స్కీమ్ ఎంపిక & GST నంబర్ తనిఖీ చేయండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana Commercial Taxes (TGCT) — State GST & Dealer Services',
        te: 'తెలంగాణ వాణిజ్య పన్నుల శాఖ (TGCT) — స్టేట్ GST & డీలర్ సేవలు'
      },
      url: 'https://www.tgct.gov.in/tgportal/DLRServices',
      verify: {
        en: 'Access Telangana State GST circle services, taxpayer notifications, and helpline 1800-425-3787.',
        te: 'తెలంగాణ స్టేట్ GST సర్కిల్ సేవలు & హెల్ప్‌లైన్ 1800-425-3787 వివరాలు చూడండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'MSME Udyam Registration — Auto-Synced GST Turnover Classification',
        te: 'MSME ఉద్యమ్ రిజిస్ట్రేషన్ — GST టర్నోవర్ ఆటో-సింక్ నమోదు'
      },
      url: 'https://udyamregistration.gov.in',
      verify: {
        en: 'Link your Telangana GSTIN with free Udyam Registration for MSME credit and delayed-payment protection.',
        te: 'MSME రుణాలు & 45 రోజుల చెల్లింపు రక్షణ కోసం మీ GSTIN ను ఉచిత ఉద్యమ్‌తో అనుసంధానించండి.'
      }
    }
  ],
  'professional-tax-ptrc-ptec': [
    {
      type: 'act',
      title: {
        en: 'Telangana Tax on Professions, Trades, Callings and Employments Act, 1987',
        te: 'తెలంగాణ వృత్తి, వ్యాపార & ఉద్యోగ పన్ను చట్టం, 1987'
      },
      citation: {
        en: 'Telangana Act No. 22 of 1987 · Sec. 4 (Rate Schedule), Sec. 6 (PTRC/PTEC) & Sec. 7 (Returns)',
        te: 'తెలంగాణ చట్టం నం. 22/1987 · సెక్షన్ 4 (పన్ను రేట్లు), సెక్షన్ 6 (PTRC/PTEC) & సెక్షన్ 7 (రిటర్న్‌లు)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Tax+on+Professions+Trades+Callings+and+Employments+Act+1987',
      verify: {
        en: 'Verify First Schedule salary slabs (₹150/₹200), ₹2,500 annual PTEC rate, employer PTRC deduction duties, and return due dates.',
        te: 'మొదటి షెడ్యూల్ జీతాల పన్ను శ్లాబులు (₹150/₹200), ఏటా ₹2,500 PTEC, PTRC కోత & రిటర్న్ గడువులు పరిశీలించండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana Commercial Taxes (TGCT) — PTRC & PTEC Online Portal',
        te: 'తెలంగాణ వాణిజ్య పన్నుల శాఖ (TGCT) — PTRC & PTEC ఆన్‌లైన్ పోర్టల్'
      },
      url: 'https://www.tgct.gov.in/tgportal/DLRServices',
      verify: {
        en: 'Register for Employer PTRC and Entity/Self-Employed PTEC, file monthly Form-V returns, and pay ₹2,500 annual tax online.',
        te: 'యజమానుల PTRC & సంస్థల PTEC నమోదు, నెలవారీ Form-V రిటర్న్ & ఏటా ₹2,500 ఆన్‌లైన్ చెల్లింపు చేయండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'National GST Official Portal — Registered Dealer Cross-Compliance',
        te: 'జాతీయ GST అధికారిక పోర్టల్ — రిజిస్టర్డ్ డీలర్ల అనుసంధానం'
      },
      url: 'https://www.gst.gov.in',
      verify: {
        en: 'Verify GST registration date used to determine Telangana PTEC enrolment and 5-year new-entity exemption eligibility.',
        te: 'తెలంగాణ PTEC నమోదు & 5 ఏళ్ల కొత్త సంస్థ మినహాయింపు గడువు కోసం GST నమోదు తేదీని పరిశీలించండి.'
      }
    }
  ],
  'fssai-food-business-licence': [
    {
      type: 'act',
      title: {
        en: 'Food Safety and Standards Act, 2006 (Mandatory FBO Licensing)',
        te: 'ఆహార భద్రత & ప్రమాణాల చట్టం, 2006 (తప్పనిసరి FBO లైసెన్సింగ్)'
      },
      citation: {
        en: 'Central Act No. 34 of 2006 · Sec. 31 (Basic/State/Central Licence) & Sec. 63 (Penalties)',
        te: 'కేంద్ర చట్టం నం. 34/2006 · సెక్షన్ 31 (బేసిక్/స్టేట్/సెంట్రల్ లైసెన్స్) & సెక్షన్ 63 (జరిమానాలు)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Food+Safety+and+Standards+Act+2006',
      verify: {
        en: 'Verify Section 31 mandatory registration/licensing before selling food and Section 63 penalties (up to ₹5 Lakh) for unlicensed FBOs.',
        te: 'సెక్షన్ 31 తప్పనిసరి ఆహార లైసెన్స్ నిబంధనలు & లైసెన్స్ లేని వ్యాపారాలపై సెక్షన్ 63 ₹5 లక్షల వరకు జరిమానాలు చదవండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'FSSAI FoSCoS — Official Food Business Registration & State Licence Portal',
        te: 'FSSAI FoSCoS — అధికారిక ఆహార వ్యాపార నమోదు & స్టేట్ లైసెన్స్ పోర్టల్'
      },
      url: 'https://foscos.fssai.gov.in/',
      verify: {
        en: 'Apply directly for ₹100 Basic Registration, ₹2,000–₹5,000 State Licence, Central Licence, and timely renewals.',
        te: '₹100 బేసిక్ రిజిస్ట్రేషన్, ₹2,000–₹5,000 స్టేట్ లైసెన్స్ & రెన్యువల్ కోసం నేరుగా దరఖాస్తు చేయండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'GHMC — Municipal Trade Licence Online Payment',
        te: 'GHMC — మున్సిపల్ ట్రేడ్ లైసెన్స్ ఆన్‌లైన్ చెల్లింపు'
      },
      url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment',
      verify: {
        en: 'Obtain the mandatory municipal premises Trade Licence required alongside FSSAI for Hyderabad eateries & stores.',
        te: 'హైదరాబాద్ హోటళ్లు & ఆహార దుకాణాలకు FSSAI తో పాటు తప్పనిసరి GHMC ట్రేడ్ లైసెన్స్ పొందండి.'
      }
    },
    {
      type: 'portal',
      title: {
        en: 'Telangana Labour Dept — Shops & Establishments Checklist',
        te: 'తెలంగాణ కార్మిక శాఖ — షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ చెక్‌లిస్ట్'
      },
      url: 'https://labour.telangana.gov.in/Checklist.do',
      verify: {
        en: 'Prepare business establishment registration documents commonly submitted with FSSAI State Licence filings.',
        te: 'FSSAI స్టేట్ లైసెన్స్ దరఖాస్తుకు అవసరమైన షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ పత్రాలు సిద్ధం చేసుకోండి.'
      }
    }
  ],
  'food-adulteration-complaints': [
    {
      type: 'act',
      title: {
        en: 'Food Safety and Standards Act, 2006 (Adulteration & Unsafe Food Penalties)',
        te: 'ఆహార భద్రత & ప్రమాణాల చట్టం, 2006 (కల్తీ & అసురక్షిత ఆహార శిక్షలు)'
      },
      citation: {
        en: 'Central Act No. 34 of 2006 · Sec. 40 (Consumer Sample), Sec. 50–59 & Sec. 65 (Compensation)',
        te: 'కేంద్ర చట్టం నం. 34/2006 · సెక్షన్ 40 (నమూనా పరీక్ష), సెక్షన్ 50–59 & సెక్షన్ 65 (నష్టపరిహారం)'
      },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Food+Safety+and+Standards+Act+2006',
      verify: {
        en: 'Verify consumer lab-testing rights (Sec. 40), fines/prosecution for adulterated or misbranded food (Sec. 50–59), and injury compensation (Sec. 65).',
        te: 'వినియోగదారు ల్యాబ్ పరీక్ష హక్కు (సెక్షన్ 40), కల్తీ/నకిలీ ఆహార జరిమానాలు (సెక్షన్ 50–59) & నష్టపరిహారం (సెక్షన్ 65) చదవండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'FSSAI Food Safety Connect — Official Consumer Grievance Portal',
        te: 'FSSAI ఫుడ్ సేఫ్టీ కనెక్ట్ — అధికారిక వినియోగదారుల ఫిర్యాదుల పోర్టల్'
      },
      url: 'https://foscos.fssai.gov.in/consumergrievance',
      verify: {
        en: 'Submit adulterated food or unhygienic restaurant complaints with bills/photos and track Telangana FSO inspection status.',
        te: 'బిల్లులు & ఫోటోలతో కల్తీ ఆహారం లేదా అపరిశుభ్ర హోటల్‌పై ఫిర్యాదు చేసి తెలంగాణ FSO తనిఖీ స్థితిని ట్రాక్ చేయండి.'
      }
    },
    {
      type: 'national',
      title: {
        en: 'FSSAI FoSCoS Portal — FBO Licence Verification Search',
        te: 'FSSAI FoSCoS పోర్టల్ — హోటల్/బ్రాండ్ FSSAI లైసెన్స్ తనిఖీ'
      },
      url: 'https://foscos.fssai.gov.in/',
      verify: {
        en: 'Verify whether any restaurant, cloud kitchen, or packaged food brand holds a valid 14-digit FSSAI licence.',
        te: 'ఏదైనా రెస్టారెంట్, క్లౌడ్ కిచెన్ లేదా ఆహార బ్రాండ్‌కు చెల్లుబాటు అయ్యే 14 అంకెల FSSAI లైసెన్స్ ఉందో లేదో తనిఖీ చేయండి.'
      }
    }
  ]
};
