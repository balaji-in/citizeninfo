// Atomic Single-Requirement Guides & Sources: Certificates, Birth, Death & Identity
// 16 focused guides covering Revenue/MeeSeva Certificates, Birth/Death/Succession, and Police/Passport Docs.

export const ATOMIC_CERTS_GUIDES = [
  // =========================================================================
  // SUBCATEGORY 1: revenue-certificates (8 atomic guides)
  // =========================================================================
  {
    id: 'community-caste-certificate',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Community / Caste Certificate (SC, ST, BC) via MeeSeva', te: 'కమ్యూనిటీ / కుల ధృవపత్రం (SC, ST, BC) — మీసేవ' },
    summary: {
      en: 'Apply for Telangana’s permanent SC/ST/BC Integrated Community, Nativity & DOB Certificate via MeeSeva. Covers father’s caste lineage rules, 30-day SLA, and the ₹80 fee cap.',
      te: 'మీసేవ ద్వారా తెలంగాణ శాశ్వత SC/ST/BC ఇంటిగ్రేటెడ్ కుల, నివాస & పుట్టిన తేదీ ధృవపత్రం పొందండి. తండ్రి కుల వంశక్రమ నియమాలు, 30 రోజుల గడువు & ₹80 ఫీజు పరిమితి ఇక్కడ ఉన్నాయి.'
    },
    facts: {
      en: [
        { label: 'Validity', value: 'Permanent (Lifetime once issued)' },
        { label: 'Official Fee Cap', value: '₹80 (New Cat-B) · ₹62 (Reprint Cat-A)' },
        { label: 'SLA Timeline', value: '30 days (New) · Instant (Re-issue)' },
        { label: 'Issuing Authority', value: 'Tahsildar / MRO (Digital Barcode)' }
      ],
      te: [
        { label: 'కాలపరిమితి', value: 'శాశ్వతం (జీవితకాలం చెల్లుతుంది)' },
        { label: 'అధికారిక ఫీజు', value: '₹80 (కొత్తది) · ₹62 (రీ-ప్రింట్)' },
        { label: 'గడువు (SLA)', value: '30 రోజులు (కొత్తది) · తక్షణం (రీ-ఇష్యూ)' },
        { label: 'జారీ అధికారి', value: 'తహసీల్దార్ / MRO (డిజిటల్ బార్‌కోడ్)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Service Type', 'Official MeeSeva Fee', 'SLA & Validity'], te: ['సేవ రకం', 'అధికారిక మీసేవ ఫీజు', 'గడువు & కాలపరిమితి'] },
      rows: {
        en: [
          ['New Integrated Caste Certificate (Cat-B)', '₹80 (all-inclusive statutory cap)', 'Up to 30 days · Permanent (lifetime)'],
          ['Re-issue / Reprint of Digitized Cert (Cat-A)', '₹62 (using old CGL / Application ID)', 'Instant / same day · Permanent'],
          ['SC / ST First-Time Enquiry Verification', '₹80 (no separate field-enquiry cash fee)', '30 days (VRO / RI / Tahsildar check)'],
          ['DigiLocker / MeeSeva Duplicate Download', '₹0 online after approval', 'Valid digitally across Telangana & India']
        ],
        te: [
          ['కొత్త ఇంటిగ్రేటెడ్ కుల ధృవపత్రం (Cat-B)', '₹80 (అధికారిక గరిష్ట ఫీజు)', '30 రోజుల వరకు · జీవితకాలం చెల్లుతుంది'],
          ['పాత డిజిటల్ పత్రం రీ-ప్రింట్ (Cat-A)', '₹62 (పాత అప్లికేషన్ ID తో)', 'అదే రోజు / తక్షణం · శాశ్వతం'],
          ['SC / ST మొదటిసారి విచారణ', '₹80 (విచారణకు అదనపు నగదు అక్కర్లేదు)', '30 రోజులు (VRO / RI / MRO తనిఖీ)'],
          ['డిజీలాకర్ / ఆన్‌లైన్ డౌన్‌లోడ్', '₹0 (ఆమోదం తర్వాత ఉచితం)', 'రాష్ట్ర & దేశవ్యాప్తంగా చెల్లుతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Permanent Lifetime Validity: Once digitally signed in MeeSeva (post-2014), your Integrated Caste Certificate NEVER expires. Ask for a ₹62 Category-A re-issue instead of applying afresh.',
        'Father’s Lineage Rule: A child’s caste generally follows the father’s community. Exceptions apply only if raised solely by an SC/ST mother facing social disadvantage, subject to RDO/Tahsildar enquiry.',
        'Eligible Communities: Covers all Scheduled Castes (SC), Scheduled Tribes (ST), and Backward Classes (BC-A, BC-B, BC-C, BC-D, BC-E) notified in the official Telangana State lists.',
        'Marriage Does Not Change Caste: A woman retains her birth community after marriage; she must attach her father’s caste certificate or pre-marriage school TC rather than her husband’s caste record.'
      ],
      te: [
        'జీవితకాలం చెల్లుబాటు: తెలంగాణ మీసేవలో ఒకసారి డిజిటల్ ఇంటిగ్రేటెడ్ కుల ధృవపత్రం జారీ అయ్యాక అది ఎప్పటికీ గడువు ముగియదు. మళ్లీ కావాలంటే ₹62తో రీ-ప్రింట్ (Cat-A) తీసుకోవచ్చు.',
        'తండ్రి కుల వంశక్రమ నియమం: చట్టపరంగా పిల్లల కులం తండ్రి కులాన్ని బట్టి నిర్ధారిస్తారు. SC/ST తల్లి ఒక్కరే పెంచిన ప్రత్యేక పరిస్థితుల్లో మాత్రమే RDO/తహసీల్దార్ విచారణతో మినహాయింపు ఉంటుంది.',
        'అర్హులైన వర్గాలు: తెలంగాణ రాష్ట్ర జాబితాలోని SC, ST మరియు BC-A, B, C, D, E వర్గాల పౌరులందరూ దరఖాస్తు చేసుకోవచ్చు.',
        'వివాహంతో కులం మారదు: వివాహిత మహిళలకు పుట్టుకతో వచ్చిన కులమే కొనసాగుతుంది. భర్త కుల పత్రం కాకుండా తండ్రి కుల పత్రం లేదా స్కూల్ TC జత చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Download the Integrated Certificate form from ts.meeseva.telangana.gov.in/meeseva/home.htm or pick it up at your nearest MeeSeva centre.',
        'Attach applicant Aadhaar, Ration Card/Electricity Bill, School TC or Bonafide Certificate mentioning caste, and father’s/sibling’s existing Caste Certificate (if available).',
        'Submit the application at MeeSeva under “Integrated Certificate (Community, Nativity & DOB)”, pay strictly ₹80 (₹62 if re-printing), and keep the printed Application Number.',
        'The VRO/RI conducts local verification and forwards the file to the Tahsildar (MRO); track approval on ts.meeseva.telangana.gov.in/meeseva/home.htm and collect your digitally signed printout or fetch it in DigiLocker.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి ఇంటిగ్రేటెడ్ ఫారమ్ డౌన్‌లోడ్ చేయండి లేదా సమీప మీసేవ కేంద్రంలో తీసుకోండి.',
        'ఆధార్, రేషన్ కార్డు/విద్యుత్ బిల్లు, కులం నమోదైన స్కూల్ TC/బోనఫైడ్ & తండ్రి/తోబుట్టువుల పాత కుల ధృవపత్రం జత చేయండి.',
        'మీసేవలో సమర్పించి అధికారిక ₹80 ఫీజు (రీ-ప్రింట్ అయితే ₹62) చెల్లించి అప్లికేషన్ ID రసీదు భద్రపరచండి.',
        'VRO/RI విచారణ తర్వాత తహసీల్దార్ డిజిటల్ సంతకం చేస్తారు—మీసేవ పోర్టల్‌లో స్థితి చూసి పత్రం పొందండి.'
      ]
    },
    tips: {
      en: 'BC-A/B/C/D/E candidates applying for Central jobs, NEET, JEE, or UPSC also need a separate Central OBC-NCL Certificate every financial year—this state caste certificate alone is not enough.',
      te: 'మీరు BC వర్గానికి చెందినవారై ఉండి కేంద్ర ఉద్యోగాలు, NEET, JEE లేదా UPSC రాస్తుంటే, ప్రతి ఏటా వేరుగా సెంట్రల్ OBC నాన్-క్రీమీ లేయర్ సర్టిఫికెట్ తీసుకోవాలి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (Integrated Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Citizen Home', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['obc-non-creamy-layer-certificate', 'income-certificate-meeseva', 'meeseva-certificates', 'telangana-epass']
  },

  {
    id: 'income-certificate-meeseva',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Annual Income Certificate (Tahsildar / MeeSeva)', te: 'వార్షిక ఆదాయ ధృవపత్రం (తహసీల్దార్ / మీసేవ)' },
    summary: {
      en: 'Get Telangana’s Annual Income Certificate via MeeSeva in 7 working days for ₹80. Covers financial-year validity, 6-month freshness rules for ePASS and Kalyana Lakshmi, and accepted income proofs.',
      te: 'మీసేవ ద్వారా 7 పని దినాల్లో ₹80 ఫీజుతో తెలంగాణ వార్షిక ఆదాయ ధృవపత్రం పొందండి. ఆర్థిక సంవత్సరం చెల్లుబాటు, ePASS/కళ్యాణ లక్ష్మి 6 నెలల నియమం & ఆధారాలు ఇక్కడ ఉన్నాయి.'
    },
    facts: {
      en: [
        { label: 'Official Fee Cap', value: '₹80 (MeeSeva Category-B)' },
        { label: 'SLA Timeline', value: '7 working days (Tahsildar)' },
        { label: 'Validity Period', value: '1 Financial Year (ends March 31)' },
        { label: 'Key Uses', value: 'ePASS, Kalyana Lakshmi, Ration Card' }
      ],
      te: [
        { label: 'అధికారిక ఫీజు', value: '₹80 (మీసేవ కేటగిరీ-B)' },
        { label: 'గడువు (SLA)', value: '7 పని దినాలు (తహసీల్దార్)' },
        { label: 'కాలపరిమితి', value: '1 ఆర్థిక సంవత్సరం (మార్చి 31 వరకు)' },
        { label: 'ముఖ్య అవసరాలు', value: 'ePASS, కళ్యాణ లక్ష్మి, రేషన్ కార్డు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Scheme / Purpose', 'Income Limit / Rule', 'Certificate Freshness'], te: ['పథకం / అవసరం', 'ఆదాయ పరిమితి', 'పత్రం చెల్లుబాటు నియమం'] },
      rows: {
        en: [
          ['Telangana ePASS Scholarships (Post-Matric)', '₹1.5L (Rural) / ₹2L (Urban) for BC/EBC/Minority; ₹2L SC/ST', 'Issued on/after April 1 of current academic year'],
          ['Kalyana Lakshmi / Shaadi Mubarak', 'Family income ≤ ₹2,00,000 / year', 'Fresh certificate (typically ≤ 6 months old)'],
          ['Food Security (White Ration) Card', '₹1.5L (Rural) / ₹2L (Urban)', 'Current financial year Revenue Income Cert'],
          ['MeeSeva Processing Fee & SLA', '₹80 total statutory cap', '7 days (VRO/RI enquiry + MRO digital sign)']
        ],
        te: [
          ['తెలంగాణ ePASS స్కాలర్‌షిప్‌లు', '₹1.5L (గ్రామీణ) / ₹2L (పట్టణ) BC/EBC; ₹2L SC/ST', 'ప్రస్తుత విద్యా సంవత్సరం ఏప్రిల్ 1 తర్వాత జారీ'],
          ['కళ్యాణ లక్ష్మి / షాదీ ముబారక్', 'కుటుంబ ఆదాయం ≤ ₹2,00,000 / సం', 'తాజా పత్రం (సాధారణంగా 6 నెలల లోపు)'],
          ['తెల్ల రేషన్ కార్డు (FSC)', '₹1.5L (గ్రామీణ) / ₹2L (పట్టణ)', 'ప్రస్తుత ఆర్థిక సంవత్సరం ఆదాయ ధృవపత్రం'],
          ['మీసేవ ఫీజు & గడువు', '₹80 అధికారిక గరిష్ట ఫీజు', '7 రోజులు (VRO/RI విచారణ + MRO సంతకం)']
        ]
      }
    },
    eligibility: {
      en: [
        '1-Year Financial Validity: Every Income Certificate expires on March 31 regardless of issue date. Schemes like ePASS and Kalyana Lakshmi typically require a fresh certificate issued within 6 months.',
        'Household Income Aggregation: The Tahsildar calculates combined annual income of all earning members (salary, business, rent, and farm income) using ration card details, salary slips, ITRs, or VRO enquiry.',
        'Mandatory for Welfare & Admissions: Required for ePASS tuition fee reimbursement, Kalyana Lakshmi / Shaadi Mubarak, TG EAPCET/DOST fee concessions, White Ration Card applications, and free legal aid.'
      ],
      te: [
        '1 ఆర్థిక సంవత్సరం చెల్లుబాటు: మీరు ఏ నెలలో తీసుకున్నా ఆదాయ ధృవపత్రం మార్చి 31తో ముగుస్తుంది. ePASS, కళ్యాణ లక్ష్మి వంటి పథకాలు సాధారణంగా 6 నెలల లోపు జారీ అయిన తాజా పత్రాన్నే అడుగుతాయి.',
        'కుటుంబ మొత్తం ఆదాయం: కుటుంబంలోని సంపాదించే సభ్యులందరి జీతం, వ్యాపారం, అద్దె & వ్యవసాయ ఆదాయాన్ని కలిపి VRO/RI విచారణ ద్వారా తహసీల్దార్ లెక్కిస్తారు.',
        'ముఖ్య అవసరాలు: ePASS ఫీజు రీయింబర్స్‌మెంట్, కళ్యాణ లక్ష్మి, EAPCET/DOST రాయితీలు, తెల్ల రేషన్ కార్డు & ఉచిత న్యాయ సాయానికి ఇది తప్పనిసరి.'
      ]
    },
    steps: {
      en: [
        'Download the Income Certificate application form from ts.meeseva.telangana.gov.in/meeseva/home.htm or collect it at any MeeSeva kiosk.',
        'Attach applicant and parents’ Aadhaar cards, Ration Card (or electricity/gas bill for address), and income proof (salary slip, Form 16/ITR, or self-declaration affidavit for daily-wage/informal workers).',
        'Submit the application at MeeSeva, pay strictly ₹80, and save the Application Number printed on your receipt.',
        'Track progress on ts.meeseva.telangana.gov.in/meeseva/home.htm — once digitally signed by the Tahsildar (within 7 days), collect your barcoded certificate or import it directly into DigiLocker.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి ఆదాయ ధృవపత్రం ఫారమ్ డౌన్‌లోడ్ చేయండి లేదా మీసేవలో తీసుకోండి.',
        'దరఖాస్తుదారు & తల్లిదండ్రుల ఆధార్, రేషన్ కార్డు/కరెంట్ బిల్లు మరియు ఆదాయ ఆధారం (జీతం స్లిప్ / ITR లేదా కూలీ/స్వయం ఉపాధి అఫిడవిట్) జత చేయండి.',
        'మీసేవలో సమర్పించి ₹80 చెల్లించి అప్లికేషన్ ID రసీదు తీసుకోండి.',
        '7 రోజుల్లో తహసీల్దార్ డిజిటల్ సంతకం పూర్తయ్యాక మీసేవలో ప్రింట్ తీసుకోండి లేదా డిజీలాకర్‌లో డౌన్‌లోడ్ చేయండి.'
      ]
    },
    tips: {
      en: 'Apply in the first two weeks of April every year if your family needs Income Certificates for college admissions or ePASS—waiting until August admission rushes causes heavy MeeSeva and Tahsildar queues.',
      te: 'కాలేజీ అడ్మిషన్లు లేదా ePASS కోసం ఆదాయ పత్రం అవసరమైతే ఆగస్టు రద్దీ వరకు ఆగకుండా ప్రతి ఏటా ఏప్రిల్ మొదటి రెండు వారాల్లోనే దరఖాస్తు చేసుకోండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (Income Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['ews-10-percent-certificate', 'agricultural-income-certificate', 'telangana-epass', 'kalyana-lakshmi']
  },

  {
    id: 'ews-10-percent-certificate',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: '10% Economically Weaker Sections (EWS) Certificate', te: '10% ఆర్థికంగా వెనుకబడిన వర్గాల (EWS) ధృవపత్రం' },
    summary: {
      en: 'Apply for the 10% EWS Certificate via MeeSeva if you are an Unreserved/OC family earning under ₹8 Lakh/year. Explains Telangana State EWS (no asset cap per GO Ms 244) vs Central EWS (strict asset limits).',
      te: 'వార్షిక ఆదాయం ₹8 లక్షల లోపు ఉన్న OC కుటుంబాలు మీసేవ ద్వారా 10% EWS ధృవపత్రం పొందండి. తెలంగాణ రాష్ట్ర EWS (GO Ms 244 — ఆస్తి పరిమితి లేదు) vs కేంద్ర EWS (ఆస్తి పరిమితులు వర్తిస్తాయి) తేడాను తెలుసుకోండి.'
    },
    facts: {
      en: [
        { label: 'Income Ceiling', value: 'Gross family income < ₹8,00,000 / yr' },
        { label: 'Eligible Category', value: 'Unreserved (OC) ONLY (Not SC/ST/BC)' },
        { label: 'Official Fee & SLA', value: '₹80 (MeeSeva) · 15 working days' },
        { label: 'Validity', value: '1 Financial Year (April 1 – March 31)' }
      ],
      te: [
        { label: 'ఆదాయ పరిమితి', value: 'కుటుంబ వార్షిక ఆదాయం ₹8 లక్షల లోపు' },
        { label: 'అర్హత వర్గం', value: 'OC (అన్-రిజర్వ్డ్) మాత్రమే (SC/ST/BC కాదు)' },
        { label: 'ఫీజు & గడువు', value: '₹80 (మీసేవ) · 15 పని దినాలు' },
        { label: 'కాలపరిమితి', value: '1 ఆర్థిక సంవత్సరం (ఏప్రిల్ 1 – మార్చి 31)' }
      ]
    },
    ratesTable: {
      headers: { en: ['EWS Certificate Type', 'Income & Asset Criteria', 'Where Accepted'], te: ['EWS ధృవపత్రం రకం', 'ఆదాయం & ఆస్తి నియమాలు', 'ఎక్కడ చెల్లుతుంది'] },
      rows: {
        en: [
          ['Telangana State EWS (GO Ms No. 244)', 'Family income < ₹8L/yr · NO land/flat/plot asset cap', 'TGPSC, State Police/DSC, TG EAPCET, DOST, State colleges'],
          ['Central Govt EWS (DoPT Format)', 'Income < ₹8L + <5 acres agri land, <1000 sq.ft flat, <100/200 sq.yd plot', 'UPSC, SSC, Railways, IBPS, NEET, JEE, IIT/NIT/AIIMS'],
          ['MeeSeva Fee & Turnaround', '₹80 official statutory fee', '15 days SLA · Tahsildar digital signature']
        ],
        te: [
          ['తెలంగాణ రాష్ట్ర EWS (GO Ms 244)', 'కుటుంబ ఆదాయం < ₹8L/సం · భూమి/ఫ్లాట్/ప్లాట్ పరిమితి లేదు', 'TGPSC, పోలీస్/DSC, TG EAPCET, DOST, రాష్ట్ర కాలేజీలు'],
          ['కేంద్ర ప్రభుత్వ EWS (DoPT ఫార్మాట్)', 'ఆదాయం < ₹8L + <5 ఎకరాలు, <1000 చ.అ ఫ్లాట్, <100/200 గజాల ప్లాట్', 'UPSC, SSC, రైల్వేస్, NEET, JEE, IIT/NIT/AIIMS'],
          ['మీసేవ ఫీజు & గడువు', '₹80 అధికారిక ఫీజు', '15 రోజుల గడువు · తహసీల్దార్ డిజిటల్ సంతకం']
        ]
      }
    },
    eligibility: {
      en: [
        'Exclusively for Unreserved / Open Category (OC): Candidates belonging to SC, ST, or BC (A/B/C/D/E) are NOT eligible for EWS even if their income is below ₹8 Lakh.',
        'Telangana State EWS (GO Ms No. 244): Telangana removed central asset caps (5-acre land, 1,000 sq.ft flat, 100/200 sq.yd plot) for State jobs and colleges—only gross family income below ₹8 Lakh applies.',
        'Central Govt EWS (Strict Asset Cap): For UPSC, SSC, JEE, NEET, or Central Universities, you must meet BOTH the ₹8 Lakh income cap AND all four central asset ceilings, and request the Central format.',
        'Family Unit Definition: Includes the candidate, parents, siblings under 18 years, spouse, and children under 18 years—income is counted for the financial year prior to the year of application.'
      ],
      te: [
        'కేవలం OC వర్గానికే: SC, ST లేదా BC (A/B/C/D/E) అభ్యర్థులు ఆదాయం ₹8 లక్షల లోపు ఉన్నా EWS కు అర్హులు కారు.',
        'తెలంగాణ రాష్ట్ర నియమం (GO Ms 244): రాష్ట్ర ఉద్యోగాలు & కాలేజీ అడ్మిషన్లకు తెలంగాణ ఆస్తి పరిమితులను (5 ఎకరాలు, 1000 చ.అ ఫ్లాట్) తొలగించింది. కేవలం ₹8 లక్షల లోపు ఆదాయం ఉంటే చాలు.',
        'కేంద్ర ప్రభుత్వ నియమం: UPSC, SSC, NEET, JEE లేదా సెంట్రల్ యూనివర్సిటీలకు ₹8 లక్షల ఆదాయంతో పాటు నాలుగు కేంద్ర ఆస్తి పరిమితులూ వర్తిస్తాయి. మీసేవలో సెంట్రల్ EWS ఫార్మాట్ అడగాలి.',
        'కుటుంబ నిర్వచనం: అభ్యర్థి, తల్లిదండ్రులు, 18 ఏళ్ల లోపు తోబుట్టువులు, జీవిత భాగస్వామి & 18 ఏళ్ల లోపు పిల్లల గత ఆర్థిక సంవత్సరం మొత్తం ఆదాయాన్ని లెక్కిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Download the EWS Application Form from ts.meeseva.telangana.gov.in/meeseva/home.htm and choose clearly whether you need “State EWS” or “Central EWS (Income & Asset Certificate)”.',
        'Prepare Aadhaar, Ration Card/Address proof, School TC confirming OC/Non-Reserved caste, latest Income Proof (Form 16/ITR/salary slips or affidavit), and land/property details (for Central EWS).',
        'Submit at your nearest MeeSeva centre, pay ₹80, and collect your printed Application Number.',
        'After VRO/RI enquiry and Tahsildar digital approval (within 15 days), download the signed EWS certificate from MeeSeva or DigiLocker before exam/counselling verification.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి EWS ఫారమ్ తీసుకొని “రాష్ట్ర EWS” లేదా “సెంట్రల్ EWS” స్పష్టంగా ఎంచుకోండి.',
        'ఆధార్, రేషన్ కార్డు, OC అని తెలిపే స్కూల్ TC, ఆదాయ ఆధారం (ITR/జీతం స్లిప్/అఫిడవిట్) & ఆస్తి వివరాలు (సెంట్రల్ EWS కు) జత చేయండి.',
        'మీసేవలో సమర్పించి ₹80 చెల్లించి అప్లికేషన్ నంబర్ రసీదు తీసుకోండి.',
        'VRO/RI విచారణ తర్వాత 15 రోజుల్లో తహసీల్దార్ డిజిటల్ సంతకం చేసిన EWS పత్రాన్ని మీసేవ లేదా డిజీలాకర్ నుండి పొందండి.'
      ]
    },
    tips: {
      en: 'Central exam boards (NTA for JEE/NEET, UPSC, SSC) strictly reject State-format EWS certificates that omit the asset clauses—if you are taking national exams, explicitly ask the MeeSeva operator for the Central Govt EWS Annexure-I format.',
      te: 'JEE, NEET, UPSC, SSC బోర్డులు ఆస్తి వివరాలు లేని రాష్ట్ర EWS పత్రాన్ని తిరస్కరిస్తాయి—జాతీయ పరీక్షల కోసం తప్పనిసరిగా సెంట్రల్ EWS ఫార్మాట్ తీసుకోండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (EWS State & Central)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['income-certificate-meeseva', 'obc-non-creamy-layer-certificate', 'meeseva-certificates', 'telangana-epass']
  },

  {
    id: 'obc-non-creamy-layer-certificate',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Central OBC Non-Creamy Layer (NCL) Certificate', te: 'సెంట్రల్ OBC నాన్-క్రీమీ లేయర్ (NCL) ధృవపత్రం' },
    summary: {
      en: 'Apply via MeeSeva for Telangana’s Central OBC Non-Creamy Layer (NCL) Certificate for UPSC, SSC, NEET, JEE & PSUs. Covers the 3-year under-₹8 Lakh non-salary/non-farm income test.',
      te: 'UPSC, SSC, NEET, JEE & కేంద్ర ఉద్యోగాల కోసం మీసేవ ద్వారా సెంట్రల్ OBC నాన్-క్రీమీ లేయర్ (NCL) ధృవపత్రం పొందండి. 3 ఏళ్ల ₹8 లక్షల జీతేతర/వ్యవసాయేతర ఆదాయ నియమం ఇక్కడ ఉంది.'
    },
    facts: {
      en: [
        { label: 'Income Ceiling', value: '< ₹8 Lakh/yr (3 consecutive years)' },
        { label: 'Salary & Agri Rule', value: 'Excluded from ₹8L cap (DoPT rule)' },
        { label: 'Official Fee & SLA', value: '₹80 (MeeSeva) · 7–15 working days' },
        { label: 'Validity', value: '1 Financial Year (Renew every April)' }
      ],
      te: [
        { label: 'ఆదాయ పరిమితి', value: '₹8 లక్షల లోపు (వరుసగా 3 ఏళ్లు)' },
        { label: 'జీతం & వ్యవసాయం', value: '₹8L పరిమితి నుండి మినహాయింపు (DoPT)' },
        { label: 'ఫీజు & గడువు', value: '₹80 (మీసేవ) · 7–15 పని దినాలు' },
        { label: 'కాలపరిమితి', value: '1 ఆర్థిక సంవత్సరం (ప్రతి ఏప్రిల్‌లో రెన్యువల్)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Creamy Layer Test', 'Eligibility Rule (Central DoPT)', 'Applies To'], te: ['క్రీమీ లేయర్ పరీక్ష', 'అర్హత నియమం (కేంద్ర DoPT)', 'ఎవరికి వర్తిస్తుంది'] },
      rows: {
        en: [
          ['Income Test (Other Sources)', 'Parents’ non-salary & non-agricultural income < ₹8L for 3 consecutive FYs', 'Business, rent, interest, professional income'],
          ['Government Service Test', 'Not Group-A / Class-I direct recruit officer (or both parents Class-II)', 'State & Central Govt / PSU employees'],
          ['Community List Check', 'Sub-caste must appear in NCBC Central OBC List for Telangana', 'BC-A, BC-B, BC-C, BC-D, BC-E (verify sub-caste)'],
          ['MeeSeva Fee & Format', '₹80 · Central Govt OBC-NCL Format (with Resolution No.)', '7–15 days SLA · Tahsildar digital signature']
        ],
        te: [
          ['ఆదాయ పరీక్ష (ఇతర వనరులు)', 'తల్లిదండ్రుల జీతేతర & వ్యవసాయేతర ఆదాయం 3 ఏళ్లు < ₹8L', 'వ్యాపారం, అద్దె, వడ్డీ, వృత్తి ఆదాయం'],
          ['ప్రభుత్వ ఉద్యోగ పరీక్ష', 'గ్రూప్-A / క్లాస్-I నేరుగా నియమితులైన అధికారి కాకూడదు', 'రాష్ట్ర & కేంద్ర ప్రభుత్వ / PSU ఉద్యోగులు'],
          ['కేంద్ర OBC జాబితా తనిఖీ', 'ఉపకులం తెలంగాణ కేంద్ర OBC (NCBC) జాబితాలో ఉండాలి', 'BC-A, B, C, D, E (ఉపకులం సరిచూడండి)'],
          ['మీసేవ ఫీజు & ఫార్మాట్', '₹80 · సెంట్రల్ OBC-NCL ఫార్మాట్ (రెజల్యూషన్ నంబర్‌తో)', '7–15 రోజులు · తహసీల్దార్ డిజిటల్ సంతకం']
        ]
      }
    },
    eligibility: {
      en: [
        'Central OBC List Check: A Telangana State BC certificate does not automatically qualify for Central OBC—your specific sub-caste must appear in the NCBC Central List for Telangana.',
        'Salary & Farm Income Excluded: Under Central DoPT rules, parents’ salary and farm income are NOT counted toward the ₹8 Lakh cap. Only other income (business, rent, investments) is checked over 3 prior FYs.',
        'Group-A Officer Bar: Children of direct-recruit Group-A/Class-I government officers (or where both parents are direct Class-II officers) fall under the Creamy Layer regardless of other income.',
        'Candidate’s Income Excluded & Annual Renewal: Only parents’ income/status counts (not the applicant’s or spouse’s salary). Renew every April 1 for UPSC, NEET, JEE, SSC, and IBPS.'
      ],
      te: [
        'కేంద్ర OBC జాబితా తనిఖీ: రాష్ట్ర BC ధృవపత్రం ఉన్నా, మీ ఉపకులం తెలంగాణ NCBC కేంద్ర OBC జాబితాలో ఉన్నప్పుడే సెంట్రల్ OBC-NCL లభిస్తుంది.',
        'జీతం & వ్యవసాయ ఆదాయం మినహాయింపు: కేంద్ర DoPT నియమాల ప్రకారం తల్లిదండ్రుల జీతం, వ్యవసాయ ఆదాయం ₹8 లక్షల పరిమితిలో కలపరు. గత 3 ఏళ్ల వ్యాపారం/అద్దె వంటి ఇతర ఆదాయాన్నే చూస్తారు.',
        'గ్రూప్-A అధికారి నిబంధన: తల్లిదండ్రుల్లో ఎవరైనా నేరుగా గ్రూప్-A/క్లాస్-I ప్రభుత్వ అధికారిగా నియమితులైతే క్రీమీ లేయర్ కిందకు వస్తారు.',
        'అభ్యర్థి ఆదాయం లెక్కించరు & వార్షిక రెన్యువల్: తల్లిదండ్రుల హోదా/ఆదాయాన్నే చూస్తారు. UPSC, NEET, JEE, SSC పరీక్షలకు ప్రతి ఏప్రిల్ 1 తర్వాత తాజా పత్రం తీసుకోవాలి.'
      ]
    },
    steps: {
      en: [
        'Ensure you already hold your Telangana Integrated Community (BC) Certificate (CGL number), as MeeSeva uses it to verify your sub-caste.',
        'Download the “OBC Certificate (Central Govt / Non-Creamy Layer)” form from ts.meeseva.telangana.gov.in/meeseva/home.htm.',
        'Attach your State BC Certificate, Aadhaar, Ration Card, and parents’ last 3 years’ Income Tax Returns / Form 16 / Employment Grade letter (or Tahsildar Income Certificate + affidavit for non-ITR parents), then submit at MeeSeva for ₹80.',
        'Track status on ts.meeseva.telangana.gov.in/meeseva/home.htm and verify that the approved printout explicitly displays the Government of India Resolution Number and “does not belong to the Creamy Layer” clause.'
      ],
      te: [
        'ముందుగా మీ వద్ద తెలంగాణ ఇంటిగ్రేటెడ్ BC కుల ధృవపత్రం (CGL నంబర్) సిద్ధంగా ఉంచుకోండి.',
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి “OBC Certificate (Central Govt)” ఫారమ్ డౌన్‌లోడ్ చేయండి.',
        'రాష్ట్ర BC పత్రం, ఆధార్, రేషన్ కార్డు & తల్లిదండ్రుల గత 3 ఏళ్ల ITR / ఫారమ్ 16 / ఉద్యోగ గ్రేడ్ పత్రం (లేదా ఆదాయ పత్రం + అఫిడవిట్) జత చేసి మీసేవలో ₹80 ఫీజుతో సమర్పించండి.',
        'ఆమోదం పొందిన పత్రంపై భారత ప్రభుత్వ రెజల్యూషన్ నంబర్ & “Non-Creamy Layer” వాక్యం స్పష్టంగా ఉందో లేదో సరిచూసుకోండి.'
      ]
    },
    tips: {
      en: 'If your parent joined as a Group-B/Class-II State employee and was promoted to Group-A after age 40, you STILL qualify for OBC-NCL—attach their first-appointment order showing initial group.',
      te: 'మీ తల్లిదండ్రులు గ్రూప్-B/C ఉద్యోగిగా చేరి 40 ఏళ్ల తర్వాత గ్రూప్-A కు పదోన్నతి పొందినా మీరు OBC-NCL కు అర్హులే—తొలి నియామక ఉత్తర్వు కాపీ జత చేయండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (Central OBC-NCL)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['community-caste-certificate', 'income-certificate-meeseva', 'ews-10-percent-certificate', 'meeseva-certificates']
  },

  {
    id: 'residence-local-candidate-certificate',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Residence / Local Candidate (7-Year Study) Certificate', te: 'నివాస / లోకల్ క్యాండిడేట్ (7 ఏళ్ల స్టడీ) ధృవపత్రం' },
    summary: {
      en: 'Prove Telangana Local Candidate status under the Presidential Order using a MeeSeva Residence Certificate. Covers 4-year (admissions) and 7-year (state jobs) rules for private or open-school students.',
      te: 'రాష్ట్రపతి ఉత్తర్వు ప్రకారం మీసేవ నివాస ధృవపత్రంతో తెలంగాణ స్థానికత నిరూపించుకోండి. ప్రైవేట్/ఓపెన్ స్కూల్ విద్యార్థులకు 4 ఏళ్లు (అడ్మిషన్లు) & 7 ఏళ్ల (ఉద్యోగాలు) నియమాలు ఇక్కడ ఉన్నాయి.'
    },
    facts: {
      en: [
        { label: 'Official Fee Cap', value: '₹80 (MeeSeva Category-B)' },
        { label: 'SLA Timeline', value: '7 working days (Tahsildar)' },
        { label: 'Local Status Rule', value: '4 yrs (College) · 7 yrs (Jobs / Class 1–7)' },
        { label: 'When Needed', value: 'Private / Open School / Missing Bonafides' }
      ],
      te: [
        { label: 'అధికారిక ఫీజు', value: '₹80 (మీసేవ కేటగిరీ-B)' },
        { label: 'గడువు (SLA)', value: '7 పని దినాలు (తహసీల్దార్)' },
        { label: 'స్థానికత నియమం', value: '4 ఏళ్లు (అడ్మిషన్లు) · 7 ఏళ్లు (ఉద్యోగాలు)' },
        { label: 'ఎవరికి అవసరం', value: 'ఓపెన్ స్కూల్ / ప్రైవేట్ స్టడీ / బోనఫైడ్ లేనివారికి' }
      ]
    },
    ratesTable: {
      headers: { en: ['Purpose / Exam', 'Presidential Order Local Rule', 'Proof Accepted'], te: ['అవసరం / పరీక్ష', 'రాష్ట్రపతి ఉత్తర్వు నియమం', 'చెల్లుబాటయ్యే ఆధారం'] },
      rows: {
        en: [
          ['TG EAPCET / DOST / NEET State Quota', '4 consecutive academic years up to qualifying exam (Inter/10th)', 'Regular Bonafide Certs OR 4-yr MeeSeva Residence Cert'],
          ['TGPSC / Police / DSC State Govt Jobs', '7 consecutive years of study (Class 1–7) in District/Zone', 'School Study Certs OR 7-yr MeeSeva Residence Cert (for private study)'],
          ['General Address / Domicile Proof', 'Continuous residence in Telangana Mandal', 'MeeSeva Residence Certificate (₹80 · 7-day SLA)'],
          ['Central / Defence / Out-of-State Parents', '10-year parent residence (non-local exemption clauses)', 'Parent Residence Certificate from Tahsildar']
        ],
        te: [
          ['TG EAPCET / DOST / NEET స్టేట్ కోటా', 'అర్హత పరీక్షకు ముందు వరుసగా 4 విద్యా సంవత్సరాలు', 'స్కూల్/కాలేజీ బోనఫైడ్ లేదా 4 ఏళ్ల మీసేవ రెసిడెన్స్ పత్రం'],
          ['TGPSC / పోలీస్ / DSC రాష్ట్ర ఉద్యోగాలు', 'జిల్లా/జోన్‌లో వరుసగా 7 ఏళ్ల చదువు (1–7 తరగతులు)', 'స్టడీ సర్టిఫికెట్లు లేదా 7 ఏళ్ల మీసేవ రెసిడెన్స్ పత్రం'],
          ['సాధారణ నివాస ధృవీకరణ', 'తెలంగాణ మండలంలో నిరంతర నివాసం', 'మీసేవ రెసిడెన్స్ సర్టిఫికెట్ (₹80 · 7 రోజులు)'],
          ['ఇతర రాష్ట్రాల తల్లిదండ్రులు', 'తల్లిదండ్రుల 10 ఏళ్ల తెలంగాణ నివాసం', 'తహసీల్దార్ నుండి తల్లిదండ్రుల రెసిడెన్స్ పత్రం']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Needs It: Regular students use School/College Bonafides. You need a MeeSeva Residence Certificate if you studied via TOSS/NIOS open school, appeared privately, or your closed school’s records are missing.',
        '4-Year Admission Rule: Under the Presidential Order, higher-education seats (EAPCET, ICET, DOST, NEET State Quota) verify 4 consecutive years of study/residence up to the qualifying exam.',
        '7-Year State Job Rule: For TGPSC, Police, and DSC recruitment (2018 Multi-Zonal Order), local status is determined by 7 consecutive years of study/residence corresponding to Classes 1 to 7.',
        'Exact Year-Range Required: Ensure the Tahsildar certificate prints exact calendar years (e.g., “2018 to 2025”) matching your exam notification—undated address letters are rejected at counselling.'
      ],
      te: [
        'ఎవరికి అవసరం: రెగ్యులర్ విద్యార్థులకు బోనఫైడ్ పత్రాలు సరిపోతాయి. TOSS/NIOS ఓపెన్ స్కూల్, ప్రైవేట్ స్టడీ లేదా మూతపడిన స్కూళ్ల విద్యార్థులకు మీసేవ రెసిడెన్స్ పత్రం తప్పనిసరి.',
        '4 ఏళ్ల అడ్మిషన్ నియమం: EAPCET, ICET, DOST & NEET స్టేట్ కోటా సీట్లకు అర్హత పరీక్షకు ముందు వరుసగా 4 ఏళ్ల చదువు/నివాసాన్ని పరిశీలిస్తారు.',
        '7 ఏళ్ల ఉద్యోగ నియమం: TGPSC, పోలీస్ & DSC రాష్ట్ర ఉద్యోగాలకు (2018 మల్టీ-జోనల్ ఉత్తర్వు) 1–7 తరగతులకు సమానమైన వరుసగా 7 ఏళ్ల నివాసాన్ని లెక్కిస్తారు.',
        'ఖచ్చితమైన సంవత్సరాల నమోదు: పత్రంపై “2018 నుండి 2025 వరకు” అని ఖచ్చితమైన సంవత్సరాలు ఉండేలా చూసుకోండి—తేదీలు లేని పత్రం కౌన్సెలింగ్‌లో చెల్లదు.'
      ]
    },
    steps: {
      en: [
        'Download the Residence Certificate form from ts.meeseva.telangana.gov.in/meeseva/home.htm and tick “Residence for Local Candidate / Specific Years” (4 years or 7 years as required).',
        'Gather documentary proof covering the entire claimed period: Ration Card, Electricity/Water bills, Voter ID, House Tax receipt, Rental Agreement, or available School Study Certificates.',
        'Submit the set with Aadhaar and passport photo at your nearest MeeSeva centre, pay ₹80, and save the printed Application Number.',
        'After VRO/RI neighbourhood verification and Tahsildar digital approval (within 7 days), download the signed Residence Certificate and confirm the exact Mandal/District and year span printed on it.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి రెసిడెన్స్ సర్టిఫికెట్ ఫారమ్ తీసుకొని కావలసిన 4 ఏళ్లు లేదా 7 ఏళ్ల కాలాన్ని స్పష్టంగా పేర్కొనండి.',
        'ఆ కాలానికి సంబంధించిన రేషన్ కార్డు, కరెంట్/నీటి బిల్లులు, ఓటర్ ఐడీ, ఇంటి పన్ను రసీదు లేదా అద్దె ఒప్పందం జత చేయండి.',
        'ఆధార్ & ఫోటోతో మీసేవలో సమర్పించి ₹80 చెల్లించి అప్లికేషన్ ID రసీదు తీసుకోండి.',
        '7 రోజుల్లో VRO/RI విచారణ & తహసీల్దార్ డిజిటల్ సంతకం పూర్తయ్యాక పత్రాన్ని డౌన్‌లోడ్ చేసి మండలం & సంవత్సరాలు సరిచూసుకోండి.'
      ]
    },
    tips: {
      en: 'If you resided in two different Mandals during the 7-year window (e.g., 3 years in Warangal and 4 years in Medchal), you must obtain separate Residence Certificates from each Mandal Tahsildar covering the exact years spent there.',
      te: 'ఆ 7 ఏళ్లలో మీరు రెండు వేర్వేరు మండలాల్లో నివసించి ఉంటే, ఆయా సంవత్సరాలకు సంబంధించి రెండు మండలాల తహసీల్దార్ల నుండి వేర్వేరుగా రెసిడెన్స్ సర్టిఫికెట్లు తీసుకోవాలి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (Residence Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['community-caste-certificate', 'gap-certificate-meeseva', 'meeseva-certificates', 'telangana-epass']
  },

  {
    id: 'no-earning-member-certificate',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'No Earning Member Certificate (Compassionate Appointment & Relief)', te: 'సంపాదించే సభ్యులు లేని ధృవపత్రం (No Earning Member Certificate)' },
    summary: {
      en: 'Obtain a Tahsildar No Earning Member Certificate via MeeSeva after VRO/RI enquiry. Essential for Compassionate Government Appointments after an employee’s death in harness and special relief.',
      te: 'ప్రభుత్వ ఉద్యోగి విధి నిర్వహణలో మరణించినప్పుడు VRO/RI విచారణ తర్వాత మీసేవ ద్వారా తహసీల్దార్ నో-ఎర్నింగ్ మెంబర్ సర్టిఫికెట్ పొందండి. కారుణ్య నియామకం & ప్రత్యేక ఆర్థిక సాయానికి ఇది తప్పనిసరి.'
    },
    facts: {
      en: [
        { label: 'Issuing Officer', value: 'Tahsildar / MRO (after VRO/RI enquiry)' },
        { label: 'Official Fee Cap', value: '₹80 (MeeSeva Category-B)' },
        { label: 'SLA Timeline', value: '15–30 working days' },
        { label: 'Primary Use', value: 'Compassionate Govt Jobs & Ex-Gratia' }
      ],
      te: [
        { label: 'జారీ అధికారి', value: 'తహసీల్దార్ / MRO (VRO/RI విచారణ తర్వాత)' },
        { label: 'అధికారిక ఫీజు', value: '₹80 (మీసేవ కేటగిరీ-B)' },
        { label: 'గడువు (SLA)', value: '15–30 పని దినాలు' },
        { label: 'ముఖ్య అవసరం', value: 'కారుణ్య నియామకాలు & ఎక్స్-గ్రేషియా సాయం' }
      ]
    },
    ratesTable: {
      headers: { en: ['Stage / Purpose', 'Key Requirement', 'Fee & Timeline'], te: ['దశ / అవసరం', 'ముఖ్య నిబంధన', 'ఫీజు & గడువు'] },
      rows: {
        en: [
          ['MeeSeva Application Filing', 'Death Cert + Family Member Cert + Notarized Affidavit', '₹80 statutory fee cap'],
          ['VRO / RI Field Enquiry', 'Physical home check + neighbour statements confirming no salaried earner', '₹0 extra fee · 7–15 days'],
          ['Tahsildar Digital Approval', 'Verified against pension/employment declarations of all heirs', '15–30 days total SLA'],
          ['Compassionate Job Window', 'Submit to deceased employee’s HoD within 1 year of death', 'Attach with Family Member Cert & NOC of other heirs']
        ],
        te: [
          ['మీసేవ దరఖాస్తు దాఖలు', 'మరణ పత్రం + ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ + అఫిడవిట్', '₹80 అధికారిక ఫీజు'],
          ['VRO / RI క్షేత్ర విచారణ', 'ఇంటి తనిఖీ & పొరుగువారి వాంగ్మూలం (జీతగాళ్లు లేరని)', '₹0 అదనపు ఫీజు · 7–15 రోజులు'],
          ['తహసీల్దార్ డిజిటల్ ఆమోదం', 'వారసులందరి ఉద్యోగ/పెన్షన్ వివరాలు సరిచూసి జారీ', 'మొత్తం 15–30 రోజుల గడువు'],
          ['కారుణ్య నియామక గడువు', 'మరణించిన 1 ఏడాదిలోపు శాఖాధిపతికి (HoD) సమర్పించాలి', 'ఇతర వారసుల NOC జత చేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Compassionate Appointment Rule: A dependent (spouse, son, or unmarried/dependent daughter) of a government servant who died in harness qualifies ONLY if no family member holds a regular govt/PSU/salaried job.',
        'Prerequisite Certificates: You must first obtain the official Death Certificate and the Tahsildar’s Family Member Certificate before applying for a No Earning Member Certificate.',
        'Mandatory Field Enquiry: Because this unlocks a government job or relief grant, the VRO and RI conduct a local Panchanama with neighbours to verify all surviving family members’ employment status.'
      ],
      te: [
        'కారుణ్య నియామక నియమం: విధి నిర్వహణలో మరణించిన ప్రభుత్వ ఉద్యోగి కుటుంబంలో మరెవరికీ ప్రభుత్వ/రెగ్యులర్ ఉద్యోగం లేనప్పుడు మాత్రమే జీవిత భాగస్వామి లేదా పిల్లలకు కారుణ్య నియామకం లభిస్తుంది.',
        'ముందస్తు పత్రాలు: నో-ఎర్నింగ్ మెంబర్ సర్టిఫికెట్‌కు దరఖాస్తు చేసే ముందే మరణ ధృవపత్రం మరియు ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ తప్పనిసరిగా ఉండాలి.',
        'తప్పనిసరి క్షేత్ర విచారణ: VRO & RI ఇంటికి వచ్చి పొరుగువారి సమక్షంలో పంచనామా నిర్వహించి, కుటుంబ సభ్యులెవరూ ఉద్యోగంలో లేరని నిర్ధారించిన తర్వాతే తహసీల్దార్ ఆమోదిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Obtain the official Death Certificate and Tahsildar Family Member Certificate first, plus a Service/Death-in-Harness Memo from the deceased employee’s office (if applying for compassionate employment).',
        'Execute a notarized affidavit signed by the applicant and surviving adult family members declaring that no family member is employed in government or regular private salaried service.',
        'Download the “No Earning Member Certificate” form from ts.meeseva.telangana.gov.in/meeseva/home.htm, attach Aadhaar cards of all family members, Ration Card, Death Cert, Family Member Cert, and affidavit, and submit at MeeSeva for ₹80.',
        'Cooperate with the VRO/RI home enquiry (keep two local witnesses informed), track status on ts.meeseva.telangana.gov.in/meeseva/home.htm, and collect the digitally signed certificate within 15–30 days.'
      ],
      te: [
        'ముందుగా మరణ ధృవపత్రం, ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ మరియు (ఉద్యోగి అయితే) ఆ శాఖ జారీ చేసిన సర్వీస్ మెమో సిద్ధం చేసుకోండి.',
        'కుటుంబంలో ఎవరికీ ప్రభుత్వ లేదా రెగ్యులర్ ఉద్యోగం లేదని తెలియజేస్తూ వయోజన కుటుంబ సభ్యుల సంతకాలతో నోటరీ అఫిడవిట్ చేయించండి.',
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి ఫారమ్ తీసుకొని అందరి ఆధార్, రేషన్ కార్డు, మరణ & ఫ్యామిలీ మెంబర్ పత్రాలతో మీసేవలో ₹80 చెల్లించి దరఖాస్తు చేయండి.',
        'VRO/RI విచారణ పూర్తయ్యాక 15–30 రోజుల్లో తహసీల్దార్ డిజిటల్ సంతకం చేసిన పత్రాన్ని మీసేవ నుండి తీసుకోండి.'
      ]
    },
    tips: {
      en: 'Do not wait for revenue certificates to finish—submit an initial written compassionate-job claim to the Head of Department within the 1-year deadline and attach your MeeSeva receipt.',
      te: 'రెవెన్యూ పత్రాలు వచ్చేవరకు ఆగకుండా, మరణించిన ఏడాదిలోపే ఉద్యోగి శాఖాధిపతికి ప్రాథమిక దరఖాస్తు ఇచ్చి మీసేవ రసీదు జత చేయండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (No Earning Member)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['family-member-certificate', 'death-certificate-registration', 'income-certificate-meeseva', 'meeseva-certificates']
  },

  {
    id: 'gap-certificate-meeseva',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Educational Gap Certificate (Admissions & ePASS Scholarships)', te: 'విద్యా గ్యాప్ సర్టిఫికెట్ (అడ్మిషన్లు & ePASS స్కాలర్‌షిప్‌లు)' },
    summary: {
      en: 'Students with a 1+ year academic break can get a Revenue Gap Certificate via MeeSeva using a notarized affidavit. Required for DOST, TG EAPCET, PG admissions, and ePASS scholarships.',
      te: 'చదువుల మధ్య 1+ ఏడాది గ్యాప్ ఉన్న విద్యార్థులు నోటరీ అఫిడవిట్‌తో మీసేవ ద్వారా గ్యాప్ సర్టిఫికెట్ పొందండి. DOST, TG EAPCET, PG అడ్మిషన్లు & ePASS స్కాలర్‌షిప్‌లకు ఇది అవసరం.'
    },
    facts: {
      en: [
        { label: 'Official Fee Cap', value: '₹80 (MeeSeva) + ₹20/₹50 Stamp Paper' },
        { label: 'SLA Timeline', value: '7–15 working days (Tahsildar)' },
        { label: 'Required Proof', value: 'Notarized Gap Affidavit + Last TC' },
        { label: 'Key Uses', value: 'ePASS, DOST, EAPCET, ICET, PGECET' }
      ],
      te: [
        { label: 'అధికారిక ఫీజు', value: '₹80 (మీసేవ) + ₹20/₹50 స్టాంప్ పేపర్' },
        { label: 'గడువు (SLA)', value: '7–15 పని దినాలు (తహసీల్దార్)' },
        { label: 'ముఖ్య ఆధారం', value: 'నోటరీ గ్యాప్ అఫిడవిట్ + చివరి TC' },
        { label: 'ఎక్కడ అవసరం', value: 'ePASS, DOST, EAPCET, ICET, PGECET' }
      ]
    },
    ratesTable: {
      headers: { en: ['Gap Certificate Type', 'Where Accepted', 'Cost & Processing Time'], te: ['గ్యాప్ పత్రం రకం', 'ఎక్కడ చెల్లుతుంది', 'ఖర్చు & సమయం'] },
      rows: {
        en: [
          ['MeeSeva / Tahsildar Gap Certificate', 'Telangana ePASS scholarships, Osmania/JNTU/Kakatiya universities, DOST', '₹80 MeeSeva fee · 7–15 days'],
          ['Notarized Stamp-Paper Gap Affidavit', 'Mandatory attachment for MeeSeva & accepted directly by some private colleges', '₹20–₹50 non-judicial stamp + notary fee · Same day'],
          ['Medical / Coaching Proof (Supporting)', 'Strengthens gap justification for 2+ year breaks (NEET/JEE repeaters)', 'Doctor certificate / coaching ID (if applicable)']
        ],
        te: [
          ['మీసేవ / తహసీల్దార్ గ్యాప్ సర్టిఫికెట్', 'తెలంగాణ ePASS స్కాలర్‌షిప్, OU/JNTU/KU యూనివర్సిటీలు, DOST', '₹80 మీసేవ ఫీజు · 7–15 రోజులు'],
          ['నోటరీ స్టాంప్-పేపర్ గ్యాప్ అఫిడవిట్', 'మీసేవ దరఖాస్తుకు తప్పనిసరి & కొన్ని ప్రైవేట్ కాలేజీల్లో నేరుగా చెల్లుతుంది', '₹20–₹50 స్టాంప్ పేపర్ + నోటరీ · అదే రోజు'],
          ['మెడికల్ / కోచింగ్ ఆధారం', '2+ ఏళ్ల గ్యాప్ (NEET/JEE రిపీటర్లు) కు బలమైన ఆధారం', 'డాక్టర్ పత్రం / కోచింగ్ ఐడీ (ఉంటే)']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Needs It: Any student who had an academic break of one or more academic years between qualifying exams (e.g., passed Intermediate in 2024 and joining B.Tech/Degree in 2026 after NEET/JEE/EAPCET coaching, medical treatment, or financial reasons).',
        'ePASS Scholarship Requirement: Telangana ePASS verification officers routinely flag applications with a year gap between the previous TC and current admission—uploading an official Tahsildar Gap Certificate prevents scholarship rejection.',
        'Clean Conduct Declaration: The Gap Certificate certifies that during the specified gap years, the student was not enrolled in any other regular course claiming scholarship and was not involved in any unlawful activity.'
      ],
      te: [
        'ఎవరికి అవసరం: SSC/ఇంటర్/డిగ్రీ పూర్తి చేసిన తర్వాత NEET/JEE కోచింగ్, ఆరోగ్య సమస్యలు లేదా ఆర్థిక కారణాలతో 1 లేదా అంతకంటే ఎక్కువ విద్యా సంవత్సరాలు విరామం తీసుకున్న విద్యార్థులకు ఇది అవసరం.',
        'ePASS స్కాలర్‌షిప్ నియమం: పాత TC మరియు కొత్త అడ్మిషన్ మధ్య గ్యాప్ ఉంటే ePASS అధికారులు తహసీల్దార్ గ్యాప్ సర్టిఫికెట్ తప్పనిసరిగా అడుగుతారు.',
        'స్వచ్ఛమైన నడవడిక ధృవీకరణ: ఆ గ్యాప్ కాలాల్లో విద్యార్థి మరే ఇతర రెగ్యులర్ కోర్సులో చేరి స్కాలర్‌షిప్ తీసుకోలేదని మరియు చట్టవిరుద్ధ కార్యకలాపాల్లో పాల్గొనలేదని ఈ పత్రం ధృవీకరిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Prepare a Gap Affidavit on ₹20 or ₹50 Non-Judicial Stamp Paper before a Notary Public stating your exact last exam passed, the gap years (e.g., 2024–2026), and the genuine reason (competitive exam preparation, health, or family reason).',
        'Download the Gap Certificate form from ts.meeseva.telangana.gov.in/meeseva/home.htm (or collect at MeeSeva).',
        'Attach the notarized affidavit, Aadhaar, Ration Card/address proof, last Transfer Certificate (TC) & Marks Memo, and any medical/coaching proof, then submit at MeeSeva for ₹80.',
        'Track status on ts.meeseva.telangana.gov.in/meeseva/home.htm — after VRO/RI enquiry and Tahsildar digital signature (7–15 days), upload the certificate during DOST/EAPCET counselling and ePASS registration.'
      ],
      te: [
        '₹20 లేదా ₹50 స్టాంప్ పేపర్‌పై చివరి పరీక్ష, గ్యాప్ సంవత్సరాలు & అసలు కారణం (కోచింగ్/ఆరోగ్యం/కుటుంబ కారణం) పేర్కొంటూ నోటరీ గ్యాప్ అఫిడవిట్ చేయించండి.',
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి గ్యాప్ సర్టిఫికెట్ ఫారమ్ తీసుకోండి.',
        'నోటరీ అఫిడవిట్, ఆధార్, చివరి TC & మార్కుల మెమో జత చేసి మీసేవలో ₹80 చెల్లించి సమర్పించండి.',
        '7–15 రోజుల్లో తహసీల్దార్ డిజిటల్ సంతకం పూర్తయ్యాక DOST/EAPCET కౌన్సెలింగ్ & ePASS పోర్టల్‌లో అప్‌లోడ్ చేయండి.'
      ]
    },
    tips: {
      en: 'Check your university or counselling brochure first—if your counselling date is within 3 days, carry the Notarized Gap Affidavit + your MeeSeva Application Receipt to request provisional verification while the Tahsildar certificate is processing.',
      te: 'మీ కౌన్సెలింగ్ 3 రోజుల్లోనే ఉంటే, తహసీల్దార్ పత్రం వచ్చేలోపు నోటరీ గ్యాప్ అఫిడవిట్ & మీసేవ రసీదు తీసుకెళ్లి తాత్కాలిక వెరిఫికేషన్ కోరవచ్చు.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (Gap Certificate)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['residence-local-candidate-certificate', 'income-certificate-meeseva', 'telangana-epass', 'meeseva-certificates']
  },

  {
    id: 'agricultural-income-certificate',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Agricultural Income Certificate (Bhu Bharati Passbook Based)', te: 'వ్యవసాయ ఆదాయ ధృవపత్రం (భూ భారతి పాస్‌బుక్ ఆధారంగా)' },
    summary: {
      en: 'Farmers in Telangana can obtain an Agricultural Income Certificate via MeeSeva based on their Bhu Bharati Passbook and Pahani. Used for KCC crop loans, agri-university quotas, and bank proofs.',
      te: 'తెలంగాణ రైతులు భూ భారతి పాస్‌బుక్ & పహాణీ ఆధారంగా మీసేవ ద్వారా వ్యవసాయ ఆదాయ ధృవపత్రం పొందండి. KCC పంట రుణాలు, వ్యవసాయ యూనివర్సిటీ సీట్లు & బ్యాంకు ఆధారాలకు ఇది ఉపయోగపడుతుంది.'
    },
    facts: {
      en: [
        { label: 'Primary Land Proof', value: 'Bhu Bharati e-Pattadar Passbook / Pahani' },
        { label: 'Official Fee Cap', value: '₹80 (MeeSeva Category-B)' },
        { label: 'SLA Timeline', value: '7 working days (Tahsildar)' },
        { label: 'Validity', value: '1 Financial Year (April 1 – March 31)' }
      ],
      te: [
        { label: 'ముఖ్య భూమి ఆధారం', value: 'భూ భారతి పట్టాదార్ పాస్‌బుక్ / పహాణీ' },
        { label: 'అధికారిక ఫీజు', value: '₹80 (మీసేవ కేటగిరీ-B)' },
        { label: 'గడువు (SLA)', value: '7 పని దినాలు (తహసీల్దార్)' },
        { label: 'కాలపరిమితి', value: '1 ఆర్థిక సంవత్సరం (మార్చి 31 వరకు)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Use Case', 'Key Requirement', 'Fee & Validity'], te: ['అవసరం', 'ముఖ్య ఆధారం', 'ఫీజు & చెల్లుబాటు'] },
      rows: {
        en: [
          ['Kisan Credit Card (KCC) & Crop Loans', 'Bhu Bharati Passbook + Certified Pahani + Agri Income Cert', '₹80 MeeSeva fee · 1 Financial Year'],
          ['PJTSAU / Agri University & Farmer Quota', 'Landholding proof + Tahsildar Agricultural Income Certificate', '7 days SLA · Mandal Tahsildar sign'],
          ['Income Tax / Bank Source-of-Funds Proof', 'Shows net annual farm yield by wet/dry land extent', 'Valid alongside Bhu Bharati Land Details printout']
        ],
        te: [
          ['కిసాన్ క్రెడిట్ కార్డు (KCC) & పంట రుణాలు', 'భూ భారతి పాస్‌బుక్ + పహాణీ + వ్యవసాయ ఆదాయ పత్రం', '₹80 మీసేవ ఫీజు · 1 ఆర్థిక సంవత్సరం'],
          ['వ్యవసాయ విశ్వవిద్యాలయ (PJTSAU) కోటా', 'భూమి విస్తీర్ణం & తహసీల్దార్ వ్యవసాయ ఆదాయ పత్రం', '7 రోజుల గడువు · తహసీల్దార్ సంతకం'],
          ['బ్యాంకు / ఆదాయపు పన్ను ఆధారం', 'మాగాణి/మెట్ట భూమి ఆధారంగా వార్షిక పంట ఆదాయం', 'భూ భారతి రికార్డుతో కలిపి చెల్లుతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Recorded Pattadar / Cultivating Farmer: Available to farmers holding agricultural land recorded on Telangana’s Bhu Bharati portal (e-Pattadar Passbook & Khata Number) or cultivating tenants with verified crop records.',
        'Land Type & Crop Assessment: The Tahsildar estimates annual agricultural income based on your exact acres/guntas of wet (irrigated) vs dry (rain-fed) land, seasonal crops grown (Vanakalam/Yasangi), and local VRO/RI field report.',
        'Distinct from General Income Certificate: Unlike a general Income Certificate (combining all earnings), this certifies farm income separately for KCC limits, crop loans, education loans, and farmer quotas.'
      ],
      te: [
        'నమోదైన పట్టాదార్ రైతులు: భూ భారతి పోర్టల్‌లో పట్టాదార్ పాస్‌బుక్ & ఖాతా నంబర్ ఉన్న వ్యవసాయ భూమి యజమానులు (లేదా ధృవీకరించిన సాగుదారులు) దరఖాస్తు చేసుకోవచ్చు.',
        'భూమి & పంట అంచనా: మీ మాగాణి (నీటిపారుదల) & మెట్ట భూమి విస్తీర్ణం, వానాకాలం/యాసంగి పంటల ఆధారంగా VRO/RI నివేదిక మేరకు తహసీల్దార్ ఆదాయాన్ని లెక్కిస్తారు.',
        'సాధారణ ఆదాయ పత్రానికి భిన్నం: ఇది ప్రత్యేకంగా వ్యవసాయ ఆదాయాన్ని మాత్రమే ధృవీకరిస్తుంది—బ్యాంకు పంట రుణాలు, KCC పరిమితి & రైతు కోటా సీట్లకు ఉపయోగపడుతుంది.'
      ]
    },
    steps: {
      en: [
        'Verify your latest Khata Number, Survey Numbers, and land extent on bhubharati.telangana.gov.in/homePage?lang=en and print a copy of your Land Details / Pahani.',
        'Download the Agricultural Income Certificate application form from ts.meeseva.telangana.gov.in/meeseva/home.htm.',
        'Attach your Bhu Bharati e-Pattadar Passbook, Land Details/Pahani copy, Aadhaar, Ration Card, and crop declaration, then submit at your Mandal MeeSeva centre for ₹80.',
        'After VRO/RI verification and Tahsildar digital signature (within 7 working days), download the signed certificate from MeeSeva to submit to your bank or university.'
      ],
      te: [
        'ముందుగా bhubharati.telangana.gov.in/homePage?lang=en లో మీ ఖాతా నంబర్, సర్వే నంబర్లు & భూమి విస్తీర్ణం సరిచూసుకొని ప్రింట్ తీసుకోండి.',
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి వ్యవసాయ ఆదాయ ధృవపత్రం ఫారమ్ తీసుకోండి.',
        'భూ భారతి పట్టాదార్ పాస్‌బుక్, పహాణీ కాపీ, ఆధార్ & రేషన్ కార్డు జత చేసి మీసేవలో ₹80 ఫీజుతో దరఖాస్తు చేయండి.',
        '7 పని దినాల్లో తహసీల్దార్ డిజిటల్ సంతకం పూర్తయ్యాక మీసేవ నుండి పత్రం తీసుకుని బ్యాంకు లేదా యూనివర్సిటీకి సమర్పించండి.'
      ]
    },
    tips: {
      en: 'If your family owns agricultural land in more than one village or Mandal, obtain the Bhu Bharati land extract for each survey number first so your true combined farm income is certified accurately for KCC or education-loan limits.',
      te: 'మీ కుటుంబానికి ఒకటి కంటే ఎక్కువ గ్రామాల్లో వ్యవసాయ భూమి ఉంటే, అన్ని సర్వే నంబర్ల భూ భారతి కాపీలు జత చేస్తే KCC/విద్యా రుణానికి సరైన ఆదాయం నమోదవుతుంది.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Telangana (Passbook & Land Details)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'TG MeeSeva Application Forms (Agri Income)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['income-certificate-meeseva', 'land-virasath-succession', 'bhu-bharati-land-records', 'meeseva-certificates']
  },

  // =========================================================================
  // SUBCATEGORY 2: birth-death-bereavement (5 atomic guides)
  // =========================================================================
  {
    id: 'birth-certificate-registration',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'maud',
    officeType: 'meeseva',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Birth Certificate: Hospital Registration, Child Name Addition & Late Birth Order', te: 'జనన ధృవపత్రం: ఆసుపత్రి నమోదు, బిడ్డ పేరు చేర్పు & ఆలస్య నమోదు' },
    summary: {
      en: 'Register a birth free within 21 days via GHMC, UBD Municipalities, or ePanchayat. Also covers adding a child’s name (1–15 years) and obtaining an RDO Late Birth Order after 1 year.',
      te: 'GHMC, మున్సిపాలిటీలు (UBD) లేదా ePanchayat లో 21 రోజుల్లో ఉచితంగా జనన నమోదు చేయండి. 1–15 ఏళ్లలో బిడ్డ పేరు చేర్పు & ఏడాది దాటిన జననాలకు RDO ఆలస్య నమోదు విధానం ఇక్కడ ఉంది.'
    },
    facts: {
      en: [
        { label: 'Within 21 Days', value: '₹0 (Free Statutory Registration)' },
        { label: 'Child Name Addition', value: 'Free ≤1 yr · Permitted up to 15 yrs' },
        { label: 'Delayed (>1 Year)', value: 'NAC + RDO Late Registration Order' },
        { label: 'Portals', value: 'bnd.ghmc.gov.in · ubd.telangana.gov.in' }
      ],
      te: [
        { label: '21 రోజుల్లోపు', value: '₹0 (పూర్తిగా ఉచిత నమోదు)' },
        { label: 'బిడ్డ పేరు చేర్పు', value: 'ఏడాదిలోపు ఉచితం · 15 ఏళ్ల వరకు అవకాశం' },
        { label: 'ఏడాది దాటితే', value: 'NAC + RDO ఆలస్య నమోదు ఉత్తర్వు' },
        { label: 'పోర్టల్స్', value: 'bnd.ghmc.gov.in · ubd.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: { en: ['Registration Window', 'Approving Authority', 'Fee & Key Requirement'], te: ['నమోదు గడువు', 'ఆమోదించే అధికారి', 'ఫీజు & ముఖ్య ఆధారం'] },
      rows: {
        en: [
          ['0 – 21 days (Normal)', 'Local Registrar (Hospital auto-uploads Form 1)', '₹0 statutory registration (MeeSeva print fee if printed at kiosk)'],
          ['22 – 30 days', 'Local Registrar (GHMC / ULB / Panchayat)', 'Nominal late fee + hospital discharge summary'],
          ['31 days – 1 year', 'Municipal Commissioner / District Registrar', 'Written permission + notarized affidavit + late fee'],
          ['Beyond 1 year (Late Birth Order)', 'Revenue Divisional Officer (RDO)', 'Non-Availability Cert (NAC) + affidavit + ₹80 MeeSeva Cat-B']
        ],
        te: [
          ['0 – 21 రోజులు (సాధారణం)', 'స్థానిక రిజిస్ట్రార్ (ఆసుపత్రి ఫారమ్ 1 అప్‌లోడ్)', '₹0 ఉచిత నమోదు (మీసేవ ప్రింట్ ఫీజు మాత్రమే)'],
          ['22 – 30 రోజులు', 'స్థానిక రిజిస్ట్రార్ (GHMC / ULB / పంచాయతీ)', 'స్వల్ప ఆలస్య రుసుము + ఆసుపత్రి డిశ్చార్జ్ సమ్మరీ'],
          ['31 రోజులు – 1 ఏడాది', 'మున్సిపల్ కమిషనర్ / జిల్లా రిజిస్ట్రార్', 'లిఖిత అనుమతి + నోటరీ అఫిడవిట్ + ఆలస్య రుసుము'],
          ['ఏడాది దాటిన తర్వాత', 'రెవెన్యూ డివిజనల్ ఆఫీసర్ (RDO)', 'NAC + అఫిడవిట్ + ₹80 మీసేవ దరఖాస్తు']
        ]
      }
    },
    eligibility: {
      en: [
        'Place-of-Birth Rule: A birth MUST be registered at the local authority where the birth occurred (GHMC if born in Hyderabad hospital, CDMA/UBD for other municipalities, or ePanchayat for rural villages)—NOT where the parents permanently reside.',
        'Hospital Auto-Reporting: Every licensed hospital and maternity home in Telangana uploads Form 1 birth records directly to GHMC B&D or UBD Telangana within days; parents receive an acknowledgement/registration number to download the certificate.',
        'Child Name Addition (1–15 Years): If registered without a baby name (“Baby of …”), add the name free within 12 months—or with a small late fee up to 15 years—via MeeSeva / bnd.ghmc.gov.in.',
        'Late Birth (>1 Year): If a birth was never registered within 1 year, first obtain a Non-Availability Certificate (NAC) from the GHMC Circle/Municipality/Gram Panchayat, then apply for “Late Registration of Birth” via MeeSeva for an RDO statutory order.'
      ],
      te: [
        'జన్మస్థలం నియమం: బిడ్డ ఎక్కడ జన్మించారో ఆ ప్రాంత స్థానిక సంస్థలోనే (హైదరాబాద్ ఆసుపత్రి అయితే GHMC, ఇతర పట్టణాల్లో UBD, గ్రామాల్లో ePanchayat) జనన నమోదు చేయాలి.',
        'ఆసుపత్రి ఆన్‌లైన్ నమోదు: తెలంగాణలోని ఆసుపత్రులు నేరుగా GHMC B&D లేదా UBD పోర్టల్‌లో ఫారమ్ 1 నమోదు చేస్తాయి.',
        'బిడ్డ పేరు చేర్పు (1–15 ఏళ్లు): పేరు లేకుండా నమోదైన పత్రంలో ఏడాదిలోపు ఉచితంగా, 15 ఏళ్ల లోపు స్వల్ప రుసుముతో మీసేవ లేదా bnd.ghmc.gov.in ద్వారా తల్లిదండ్రుల ఆధార్‌తో పేరు చేర్చవచ్చు.',
        'ఏడాది దాటిన నమోదు: ముందుగా స్థానిక సంస్థ నుండి NAC (నమోదు లేదన్న పత్రం) తీసుకుని, మీసేవ ద్వారా RDO ఆలస్య నమోదు ఉత్తర్వుకు దరఖాస్తు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'For Hospital Births (Within 21 Days): Collect the hospital Birth Report / Discharge Summary and search your record online on bnd.ghmc.gov.in (GHMC), ubd.telangana.gov.in (Municipalities/Statewide), or epanchayat.telangana.gov.in (Gram Panchayats).',
        'To Add Child’s Name: Submit “Child Name Inclusion” on bnd.ghmc.gov.in or at MeeSeva with the initial birth certificate, both parents’ Aadhaar cards, and a signed name declaration.',
        'For Delayed Registration (>1 Year): Apply for a Non-Availability Certificate (NAC) at the birth-place ULB/GP/MeeSeva first.',
        'Once NAC is issued, apply for “Late Registration of Birth” at MeeSeva with NAC, hospital/vaccination/SSC proof, parents’ IDs, and notarized affidavit for RDO order, after which the local Registrar issues the final Birth Certificate.'
      ],
      te: [
        'ఆసుపత్రి జననాలు (21 రోజుల్లో): డిశ్చార్జ్ సమ్మరీతో bnd.ghmc.gov.in (GHMC), ubd.telangana.gov.in (మున్సిపాలిటీలు) లేదా epanchayat.telangana.gov.in (గ్రామాలు) లో రికార్డు తనిఖీ చేసి డౌన్‌లోడ్ చేయండి.',
        'బిడ్డ పేరు చేర్పు: పాత జనన పత్రం, తల్లిదండ్రుల ఆధార్ & సంతకం చేసిన డిక్లరేషన్‌తో bnd.ghmc.gov.in లేదా మీసేవలో దరఖాస్తు చేయండి.',
        'ఏడాది దాటిన జననాలకు: ముందుగా జన్మస్థల స్థానిక సంస్థ/మీసేవ నుండి NAC తీసుకోండి.',
        'NAC వచ్చిన తర్వాత ఆసుపత్రి/టీకా/స్కూల్ ఆధారం & నోటరీ అఫిడవిట్‌తో మీసేవలో RDO ఆలస్య నమోదుకు దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Double-check exact spellings of both parents’ names against their Aadhaar and Passports BEFORE the hospital uploads Form 1—correcting a single letter after registration requires gazette/affidavit paperwork and extra visits.',
      te: 'ఆసుపత్రి వారు ఫారమ్ 1 అప్‌లోడ్ చేసే ముందే తల్లిదండ్రుల పేర్ల స్పెల్లింగ్ ఆధార్/పాస్‌పోర్ట్ ప్రకారం సరిగ్గా ఉందో లేదో తప్పక తనిఖీ చేసుకోండి.'
    },
    officialLinks: [
      { label: 'GHMC Birth & Death Registration Portal', url: 'https://bnd.ghmc.gov.in' },
      { label: 'Telangana Unified Birth & Death (UBD)', url: 'https://ubd.telangana.gov.in' },
      { label: 'Telangana ePanchayat (Rural Birth & Death)', url: 'https://epanchayat.telangana.gov.in' },
      { label: 'TG MeeSeva Application Forms (Late Birth / Name)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['death-certificate-registration', 'egazette-name-change', 'community-caste-certificate', 'meeseva-certificates']
  },

  {
    id: 'death-certificate-registration',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'maud',
    officeType: 'meeseva',
    checklistId: 'death-legal-heir',
    lastEdited: '23 December 2026',
    title: { en: 'Death Certificate: 21-Day Registration & Late Death Order (RDO)', te: 'మరణ ధృవపత్రం: 21 రోజుల నమోదు & RDO ఆలస్య నమోదు ఉత్తర్వు' },
    summary: {
      en: 'Register a hospital or home death free within 21 days in Telangana using Form 4/4A and the cremation/burial receipt. Covers GHMC/UBD downloads and RDO Late Death Orders beyond 1 year.',
      te: 'ఫారమ్ 4/4A & శ్మశాన రసీదుతో ఆసుపత్రి లేదా ఇంటి మరణాన్ని 21 రోజుల్లో ఉచితంగా నమోదు చేయండి. GHMC/UBD డౌన్‌లోడ్ & ఏడాది దాటిన తర్వాత RDO ఆలస్య నమోదు విధానం ఇక్కడ ఉంది.'
    },
    facts: {
      en: [
        { label: 'Within 21 Days', value: '₹0 (Free Statutory Registration)' },
        { label: 'Medical Forms', value: 'Form 4 (Hospital) · Form 4A (Home)' },
        { label: 'Delayed (>1 Year)', value: 'NAC + RDO Late Death Order (MeeSeva)' },
        { label: 'Online Check', value: 'bnd.ghmc.gov.in · ubd.telangana.gov.in' }
      ],
      te: [
        { label: '21 రోజుల్లోపు', value: '₹0 (పూర్తిగా ఉచిత నమోదు)' },
        { label: 'వైద్య ఫారాలు', value: 'ఫారమ్ 4 (ఆసుపత్రి) · ఫారమ్ 4A (ఇల్లు)' },
        { label: 'ఏడాది దాటితే', value: 'NAC + RDO ఆలస్య మరణ ఉత్తర్వు' },
        { label: 'ఆన్‌లైన్ తనిఖీ', value: 'bnd.ghmc.gov.in · ubd.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: { en: ['Registration Window', 'Approving Authority', 'Documents & Fee'], te: ['నమోదు గడువు', 'ఆమోదించే అధికారి', 'పత్రాలు & ఫీజు'] },
      rows: {
        en: [
          ['0 – 21 days', 'Local Registrar (GHMC / Municipality / GP)', '₹0 statutory fee · Form 4 / 4A + Cremation/Burial receipt'],
          ['22 – 30 days', 'Local Registrar', 'Nominal late fee + Form 4/4A + Burial/Cremation receipt'],
          ['31 days – 1 year', 'Municipal Commissioner / District Registrar', 'Written permission + notarized affidavit + late fee'],
          ['Beyond 1 year (Late Death)', 'Revenue Divisional Officer (RDO)', 'NAC + Affidavit + 2 witness statements · ₹80 MeeSeva Cat-B']
        ],
        te: [
          ['0 – 21 రోజులు', 'స్థానిక రిజిస్ట్రార్ (GHMC / మున్సిపాలిటీ / GP)', '₹0 ఉచిత నమోదు · ఫారమ్ 4 / 4A + శ్మశాన రసీదు'],
          ['22 – 30 రోజులు', 'స్థానిక రిజిస్ట్రార్', 'స్వల్ప ఆలస్య రుసుము + ఫారమ్ 4/4A + శ్మశాన రసీదు'],
          ['31 రోజులు – 1 ఏడాది', 'మున్సిపల్ కమిషనర్ / జిల్లా రిజిస్ట్రార్', 'అనుమతి + నోటరీ అఫిడవిట్ + ఆలస్య రుసుము'],
          ['ఏడాది దాటిన తర్వాత', 'రెవెన్యూ డివిజనల్ ఆఫీసర్ (RDO)', 'NAC + అఫిడవిట్ + ఇద్దరు సాక్షులు · ₹80 మీసేవ']
        ]
      }
    },
    eligibility: {
      en: [
        'Hospital vs Home Death Proof: Hospitals upload Form 4 (MCCD) directly to GHMC B&D or UBD Telangana. For a natural home death, obtain Form 4A from a registered doctor plus the Burial/Cremation receipt.',
        'Place-of-Death Jurisdiction: Always register at the local body where the death occurred (GHMC Circle, Municipality, or Gram Panchayat)—even if cremation happened in another town.',
        'Unnatural / Accidental Deaths: If the death involved an accident or police inquest, attach the Police FIR / Post-Mortem Report / Panchanama copy along with the burial/cremation receipt.',
        'Late Registration (>1 Year): If a death went unregistered for more than 1 year (common in older rural land succession cases), obtain a Non-Availability Certificate (NAC) first, then apply for “Late Registration of Death” via MeeSeva for an RDO order.'
      ],
      te: [
        'ఆసుపత్రి vs ఇంటి మరణ ఆధారం: ఆసుపత్రిలో మరణిస్తే ఆసుపత్రి ఫారమ్ 4 (MCCD) జారీ చేసి పోర్టల్‌లో నమోదు చేస్తుంది; ఇంట్లో మరణిస్తే రిజిస్టర్డ్ డాక్టర్ ఫారమ్ 4A మరియు శ్మశాన/ఖనన వాటిక రసీదు తీసుకోవాలి.',
        'మరణించిన స్థలం పరిధి: మరణం ఎక్కడ సంభవించిందో ఆ స్థానిక సంస్థలోనే (GHMC / మున్సిపాలిటీ / పంచాయతీ) నమోదు చేయాలి.',
        'ప్రమాద మరణాలు: రోడ్డు ప్రమాదం లేదా పోలీస్ కేసు ఉన్నట్లయితే FIR / పోస్ట్‌మార్టం నివేదిక జత చేయాలి.',
        'ఏడాది దాటితే: ముందుగా స్థానిక సంస్థ నుండి NAC తీసుకుని, మీసేవ ద్వారా RDO ఆలస్య మరణ నమోదుకు దరఖాస్తు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Collect Form 4 (Hospital MCCD) or Form 4A (Home Doctor certificate), the Burial/Cremation Ground receipt, and the deceased’s & informant’s Aadhaar cards.',
        'Within 21 days: Check hospital uploads on bnd.ghmc.gov.in (GHMC), ubd.telangana.gov.in (UBD), or epanchayat.telangana.gov.in (Rural). For home deaths, submit Form 2 + Form 4A + burial receipt at the local Registrar or MeeSeva.',
        'For delayed deaths (>1 year): Obtain a Non-Availability Certificate (NAC) from the place-of-death ULB/GP, then file “Late Registration of Death” at MeeSeva with NAC, affidavit, and two witness IDs for RDO approval.',
        'Once registered, download the QR-barcoded Death Certificate and keep 5–10 clean printouts ready for Family Member Certificate, Rythu Bima, bank closure, and Bhu Bharati Virasath.'
      ],
      te: [
        'ఆసుపత్రి ఫారమ్ 4 (లేదా ఇంటి మరణానికి డాక్టర్ ఫారమ్ 4A), శ్మశాన/ఖనన వాటిక రసీదు, మృతుల & దరఖాస్తుదారు ఆధార్ సిద్ధం చేసుకోండి.',
        '21 రోజుల్లో: bnd.ghmc.gov.in (GHMC), ubd.telangana.gov.in (UBD) లేదా epanchayat.telangana.gov.in లో ఆసుపత్రి నమోదును తనిఖీ చేయండి; ఇంటి మరణమైతే స్థానిక రిజిస్ట్రార్/మీసేవలో సమర్పించండి.',
        'ఏడాది దాటినట్లయితే: ముందుగా NAC తీసుకొని, మీసేవలో అఫిడవిట్ & ఇద్దరు సాక్షుల వివరాలతో RDO ఆలస్య నమోదుకు దరఖాస్తు చేయండి.',
        'మరణ ధృవపత్రం వచ్చిన తర్వాత ఫ్యామిలీ మెంబర్ సర్టిఫికెట్, రైతు బీమా, బ్యాంకు & విరాసత్ పనుల కోసం 5–10 కాపీలు భద్రపరచండి.'
      ]
    },
    tips: {
      en: 'Verify that the deceased’s name on the Death Certificate matches their Pattadar Passbook, Bank Account, and Aadhaar EXACTLY (including surname/initials) before finalizing—mismatching initials often stall insurance and Bhu Bharati Virasath claims.',
      te: 'మరణ ధృవపత్రంపై మృతుల పేరు, ఇంటిపేరు వారి పట్టాదార్ పాస్‌బుక్, బ్యాంకు ఖాతా & ఆధార్‌తో అక్షరాలా సరిపోయేలా నమోదు చేయించండి.'
    },
    officialLinks: [
      { label: 'GHMC Birth & Death Registration Portal', url: 'https://bnd.ghmc.gov.in' },
      { label: 'Telangana Unified Birth & Death (UBD)', url: 'https://ubd.telangana.gov.in' },
      { label: 'Telangana ePanchayat (Rural Death Records)', url: 'https://epanchayat.telangana.gov.in' },
      { label: 'TG MeeSeva Application Forms (Late Death Order)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['family-member-certificate', 'land-virasath-succession', 'civil-court-succession-certificate', 'rythu-bima-insurance']
  },

  {
    id: 'family-member-certificate',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'death-legal-heir',
    lastEdited: '23 December 2026',
    title: { en: 'Family Member Certificate (Tahsildar / MeeSeva)', te: 'ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ (తహసీల్దార్ / మీసేవ)' },
    summary: {
      en: 'Obtain a Tahsildar Family Member Certificate via MeeSeva within 15 days after a death for ₹80. Valid for government benefits, Rythu Bima, family pension, small bank claims, and Bhu Bharati Virasath.',
      te: 'మరణానంతరం 15 రోజుల్లో ₹80తో మీసేవ ద్వారా తహసీల్దార్ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ పొందండి. ప్రభుత్వ ప్రయోజనాలు, రైతు బీమా, ఫ్యామిలీ పెన్షన్ & భూ భారతి విరాసత్‌కు ఇది చెల్లుతుంది.'
    },
    facts: {
      en: [
        { label: 'Issuing Authority', value: 'Tahsildar / MRO (Digital Signature)' },
        { label: 'Official Fee Cap', value: '₹80 (MeeSeva Category-B)' },
        { label: 'SLA Timeline', value: '15 working days (after VRO enquiry)' },
        { label: 'Prerequisite', value: 'Official Death Certificate Mandatory' }
      ],
      te: [
        { label: 'జారీ అధికారి', value: 'తహసీల్దార్ / MRO (డిజిటల్ సంతకం)' },
        { label: 'అధికారిక ఫీజు', value: '₹80 (మీసేవ కేటగిరీ-B)' },
        { label: 'గడువు (SLA)', value: '15 పని దినాలు (VRO విచారణ తర్వాత)' },
        { label: 'ముందస్తు పత్రం', value: 'అధికారిక మరణ ధృవపత్రం తప్పనిసరి' }
      ]
    },
    ratesTable: {
      headers: { en: ['Accepted Purpose', 'Is Family Member Cert Enough?', 'When Civil Court Is Needed'], te: ['అవసరం', 'ఫ్యామిలీ మెంబర్ పత్రం సరిపోతుందా?', 'సివిల్ కోర్టు ఎప్పుడు అవసరం?'] },
      rows: {
        en: [
          ['Govt Employee Pension, Gratuity, GPF, Compassionate Job', 'Yes (Primary statutory revenue proof)', 'Only if rival claimants dispute legal marriage/heirs'],
          ['Rythu Bima (₹5L), Welfare Ex-Gratia, Ration / Utility Transfer', 'Yes (Accepted statewide)', 'Not required for undisputed families'],
          ['Bhu Bharati Agricultural Land Virasath (Succession)', 'Yes (with Joint Agreement of all heirs)', 'Only if heirs refuse consent or land is disputed'],
          ['Large Bank FDs / Shares / Demat (No Nominee)', 'Banks accept only for small threshold claims', 'Civil Court Succession Certificate mandatory']
        ],
        te: [
          ['ప్రభుత్వ పెన్షన్, గ్రాట్యుటీ, GPF, కారుణ్య నియామకం', 'అవును (ప్రధాన రెవెన్యూ ఆధారం)', 'వారసుల మధ్య వివాదం ఉన్నప్పుడు మాత్రమే'],
          ['రైతు బీమా (₹5L), సంక్షేమ సాయం, మీటర్ బదిలీ', 'అవును (రాష్ట్రవ్యాప్తంగా చెల్లుతుంది)', 'వివాదం లేని కుటుంబాలకు కోర్టు అక్కర్లేదు'],
          ['భూ భారతి వ్యవసాయ భూమి విరాసత్', 'అవును (వారసులందరి అంగీకారంతో)', 'వారసుల్లో విభేదాలు/వివాదం ఉన్నప్పుడు మాత్రమే'],
          ['పెద్ద బ్యాంకు FDలు / షేర్లు / డీమ్యాట్ (నామినీ లేనివి)', 'చిన్న మొత్తాలకు మాత్రమే బ్యాంకులు అంగీకరిస్తాయి', 'సివిల్ కోర్టు సక్సెషన్ సర్టిఫికెట్ తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Can Apply: Any Class-I surviving family member of the deceased (spouse, sons, daughters, or surviving parents) residing in the Telangana Mandal where the deceased lived.',
        'All Surviving Members Required: Truthfully list every living spouse, child (married and unmarried daughters included), and surviving parent. Omitting any heir invalidates the certificate and risks cancellation.',
        'Government & Welfare Scope: Under Telangana Revenue GOs, Tahsildars issue Family Member Certificates (not Civil Court Legal Heir decrees) for govt benefits, pensions, Rythu Bima, utilities, and undisputed Virasath.',
        '15-Day Field Enquiry: The VRO/RI verifies the family tree with two local neighbourhood witnesses before the Tahsildar signs the certificate digitally.'
      ],
      te: [
        'ఎవరు దరఖాస్తు చేయవచ్చు: మరణించిన వ్యక్తి జీవిత భాగస్వామి, కుమారులు, కుమార్తెలు లేదా తల్లిదండ్రులలో ఎవరైనా సంబంధిత మండలంలో దరఖాస్తు చేసుకోవచ్చు.',
        'కుటుంబ సభ్యులందరి పేర్లు తప్పనిసరి: జీవిత భాగస్వామి, కుమారులు, వివాహిత/అవివాహిత కుమార్తెలు & జీవించి ఉన్న తల్లిదండ్రులందరి పేర్లు నిజాయితీగా నమోదు చేయాలి—ఎవరి పేరైనా దాచిపెడితే పత్రం రద్దయ్యే ప్రమాదం ఉంది.',
        'చెల్లుబాటు పరిధి: ప్రభుత్వ ఉద్యోగ ప్రయోజనాలు, పెన్షన్, రైతు బీమా, విద్యుత్/నీటి మీటర్ బదిలీ మరియు వివాదం లేని భూ భారతి విరాసత్‌కు ఇది చట్టబద్ధంగా చెల్లుతుంది.',
        '15 రోజుల విచారణ: VRO/RI ఇద్దరు పొరుగు సాక్షుల సమక్షంలో విచారణ పూర్తి చేశాక తహసీల్దార్ డిజిటల్ సంతకం చేస్తారు.'
      ]
    },
    steps: {
      en: [
        'Obtain the official Death Certificate first and collect Aadhaar copies of the deceased and ALL surviving family members.',
        'Execute a notarized Family-Tree Affidavit on ₹20/₹50 stamp paper listing every surviving family member’s full name, age, relationship, and marital status.',
        'Download the “Family Member Certificate” form from ts.meeseva.telangana.gov.in/meeseva/home.htm, attach Death Cert, Ration Card, all Aadhaar cards, and the affidavit, and submit at MeeSeva for ₹80.',
        'Complete the VRO/RI local enquiry with two witnesses, track status on ts.meeseva.telangana.gov.in/meeseva/home.htm, and download the digitally signed certificate within 15 days.'
      ],
      te: [
        'ముందుగా మరణ ధృవపత్రం పొంది, మృతుల & జీవించి ఉన్న కుటుంబ సభ్యులందరి ఆధార్ కాపీలు సిద్ధం చేయండి.',
        '₹20/₹50 స్టాంప్ పేపర్‌పై కుటుంబ సభ్యులందరి పేర్లు, వయసు & బంధుత్వం తెలుపుతూ నోటరీ అఫిడవిట్ చేయించండి.',
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి ఫారమ్ తీసుకొని మరణ పత్రం, రేషన్ కార్డు, ఆధార్ కాపీలు & అఫిడవిట్‌తో మీసేవలో ₹80 చెల్లించి సమర్పించండి.',
        'VRO/RI విచారణ తర్వాత 15 రోజుల్లో తహసీల్దార్ డిజిటల్ సంతకం చేసిన ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ పొందండి.'
      ]
    },
    tips: {
      en: 'If a bank demands a “Legal Heir Certificate” for large FDs or shares with no nominee, do not re-apply at the Tahsildar office—only a Civil Court can issue a Succession Certificate for financial securities.',
      te: 'నామినీ లేని పెద్ద బ్యాంకు FDలు లేదా షేర్ల కోసం బ్యాంకు “లీగల్ హెయిర్ / సక్సెషన్ సర్టిఫికెట్” అడిగితే, తహసీల్దార్ కార్యాలయానికి తిరగకుండా నేరుగా సివిల్ కోర్టులో సక్సెషన్ పిటిషన్ దాఖలు చేయాలి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms (Family Member Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'Bhu Bharati Telangana (Land Virasath)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' }
    ],
    related: ['death-certificate-registration', 'civil-court-succession-certificate', 'land-virasath-succession', 'no-earning-member-certificate']
  },

  {
    id: 'civil-court-succession-certificate',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'law',
    officeType: 'praja-palana',
    checklistId: 'death-legal-heir',
    lastEdited: '23 December 2026',
    title: { en: 'Legal Heir & Civil Court Succession Certificate (Bank / Shares / Property)', te: 'లీగల్ హెయిర్ & సివిల్ కోర్టు సక్సెషన్ సర్టిఫికెట్ (బ్యాంకు / షేర్లు / ఆస్తి)' },
    summary: {
      en: 'Tahsildars do not issue Legal Heir certificates for private bank FDs, shares/demat, or disputed property. Learn how to file a Civil Court Succession Petition under the Indian Succession Act, 1925.',
      te: 'నామినీ లేని బ్యాంకు డిపాజిట్లు, షేర్లు/డీమ్యాట్ లేదా వివాదాస్పద ఆస్తులకు తహసీల్దార్ లీగల్ హెయిర్ పత్రం ఇవ్వరు. భారతీయ వారసత్వ చట్టం 1925 కింద సివిల్ కోర్టులో సక్సెషన్ సర్టిఫికెట్ పొందే విధానం ఇక్కడ ఉంది.'
    },
    facts: {
      en: [
        { label: 'Governing Law', value: 'Indian Succession Act, 1925 (Sec 372)' },
        { label: 'Competent Court', value: 'Principal Junior / Senior Civil Judge' },
        { label: 'Notice Period', value: '30–45 days (Newspaper / Gazette)' },
        { label: 'Free Legal Aid', value: 'TSLSA 15100 (Women / SC-ST / ≤₹3L)' }
      ],
      te: [
        { label: 'వర్తించే చట్టం', value: 'భారతీయ వారసత్వ చట్టం 1925 (సెక్షన్ 372)' },
        { label: 'సమర్థ కోర్టు', value: 'ప్రిన్సిపల్ జూనియర్ / సీనియర్ సివిల్ జడ్జి' },
        { label: 'ప్రకటన గడువు', value: '30–45 రోజులు (పత్రిక / గెజిట్)' },
        { label: 'ఉచిత న్యాయ సాయం', value: 'TSLSA 15100 (మహిళలు / SC-ST / ≤₹3L)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Asset / Dispute Type', 'Required Legal Document', 'Typical Timeline & Fee'], te: ['ఆస్తి / వివాదం రకం', 'అవసరమైన చట్టబద్ధ పత్రం', 'సమయం & ఫీజు'] },
      rows: {
        en: [
          ['Bank FDs, Savings, Shares, Bonds, Mutual Funds (No Nominee)', 'Succession Certificate (Sec 372, Indian Succession Act)', '3–6 months · Ad valorem Court Fee Stamp on asset value'],
          ['Disputed Immovable Property / Houses / Plots', 'Declaration of Legal Heirship / Partition Suit (Civil Court)', 'Civil Court trial · Court fee per Telangana Court Fees Act'],
          ['Undisputed Bank Accounts WITH Registered Nominee', 'Death Certificate + Nominee KYC only (NO Court Cert)', '15 days bank turnaround · ₹0 court fee'],
          ['Low-Income / Women / SC-ST Petitioners', 'Free Panel Advocate via TSLSA / District DLSA', '₹0 lawyer fee · Dial 15100 or apply on tslsa.telangana.gov.in']
        ],
        te: [
          ['నామినీ లేని బ్యాంకు FDలు, షేర్లు, బాండ్లు, మ్యూచువల్ ఫండ్స్', 'సక్సెషన్ సర్టిఫికెట్ (సెక్షన్ 372, ఇండియన్ సక్సెషన్ యాక్ట్)', '3–6 నెలలు · ఆస్తి విలువ ఆధారంగా కోర్టు ఫీజు స్టాంప్'],
          ['వివాదాస్పద ఇళ్లు / ప్లాట్లు / స్థిరాస్తులు', 'లీగల్ హెయిర్ డిక్లరేషన్ / పార్టిషన్ దావా (సివిల్ కోర్టు)', 'సివిల్ కోర్టు విచారణ · తెలంగాణ కోర్టు ఫీజు చట్టం ప్రకారం'],
          ['నామినీ ఉన్న బ్యాంకు ఖాతాలు', 'మరణ ధృవపత్రం + నామినీ KYC చాలు (కోర్టు అక్కర్లేదు)', '15 రోజుల్లో బ్యాంకు సెటిల్‌మెంట్ · ₹0 కోర్టు ఫీజు'],
          ['మహిళలు / SC-ST / ₹3L లోపు ఆదాయం గలవారు', 'TSLSA / DLSA ద్వారా ఉచిత న్యాయవాది', '₹0 లాయర్ ఫీజు · 15100 కాల్ లేదా tslsa.telangana.gov.in']
        ]
      }
    },
    eligibility: {
      en: [
        'Why Tahsildars Refuse Private Assets: Under Telangana Revenue rules, Tahsildars cannot decide inheritance disputes or issue Legal Heir certs for bank FDs, shares, or urban plots—only Family Member Certificates.',
        'Succession Certificate Scope: Granted by the Principal Junior or Senior Civil Judge Court where the deceased resided or assets lie; legally authorizes heirs to claim bank balances, shares, PPF, bonds, and debts.',
        'Immovable Property Disputes: A Section 372 Succession Certificate covers financial securities only. For disputed houses or plots without a will, file a Civil Legal Heir Declaration / Partition Suit.',
        'Free Legal Aid via TSLSA: Women, children, SC/ST citizens, persons with disability, and any Telangana citizen with annual income ≤ ₹3,00,000 can get a free panel advocate through TSLSA (dial 15100) to file the Succession OP.'
      ],
      te: [
        'తహసీల్దార్ ఎందుకు జారీ చేయరు?: తెలంగాణ రెవెన్యూ నియమాల ప్రకారం ప్రైవేట్ బ్యాంకు FDలు, షేర్లు, డీమ్యాట్ లేదా వివాదాస్పద ఆస్తులకు తహసీల్దార్ లీగల్ హెయిర్ సర్టిఫికెట్ ఇవ్వలేరు—అది సివిల్ కోర్టు పరిధి.',
        'సక్సెషన్ సర్టిఫికెట్ పరిధి: మృతులు చివరగా నివసించిన లేదా ఆస్తులు ఉన్న ప్రాంతంలోని ప్రిన్సిపల్ జూనియర్/సీనియర్ సివిల్ జడ్జి కోర్టు బ్యాంకు నిల్వలు, షేర్లు, PPF & బాండ్ల కోసం దీనిని జారీ చేస్తుంది.',
        'స్థిరాస్తుల వివాదాలు: సెక్షన్ 372 సక్సెషన్ పత్రం ఆర్థిక ఆస్తులకు మాత్రమే; ఇళ్లు/ప్లాట్ల వివాదాలకు సివిల్ కోర్టులో డిక్లరేషన్ / పార్టిషన్ దావా వేయాలి.',
        'TSLSA ఉచిత న్యాయ సాయం: మహిళలు, SC/ST, దివ్యాంగులు & ₹3 లక్షల లోపు ఆదాయం గలవారు 15100కు కాల్ చేసి లేదా tslsa.telangana.gov.in ద్వారా ఉచిత న్యాయవాదిని పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'First ask your bank/depository in writing for the exact balance statement as on the date of death and confirm whether a registered Nominee already exists (if a nominee exists, you do NOT need court orders).',
        'Hire a civil advocate (or get a free TSLSA panel advocate via 15100 / tslsa.telangana.gov.in) to draft a Sec. 372 Succession Petition listing the Death Cert, Family Member Cert, all heirs, and itemized balances.',
        'File the SOP in the jurisdictional Principal Junior/Senior Civil Judge Court; once admitted, publish the court-ordered public notice in an approved local newspaper / Official Gazette giving 30–45 days for any objections.',
        'If no objections arise (or after hearing all heirs), pay the prescribed judicial court-fee stamp calculated on the total asset value, receive the sealed Succession Certificate decree, and submit it to the bank/demat company to release funds.'
      ],
      te: [
        'ముందుగా బ్యాంకు/డీమ్యాట్ సంస్థ నుండి మరణించిన తేదీ నాటి ఖచ్చితమైన బ్యాలెన్స్ వివరాలు & నామినీ ఉందో లేదో లిఖితపూర్వకంగా తెలుసుకోండి (నామినీ ఉంటే కోర్టు అవసరం లేదు).',
        'సివిల్ న్యాయవాది (లేదా TSLSA 15100 ద్వారా ఉచిత న్యాయవాది) సహాయంతో మరణ పత్రం, ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ & ఆస్తుల జాబితాతో సెక్షన్ 372 సక్సెషన్ పిటిషన్ (SOP) సిద్ధం చేయండి.',
        'సంబంధిత ప్రిన్సిపల్ జూనియర్/సీనియర్ సివిల్ జడ్జి కోర్టులో దాఖలు చేసి, కోర్టు ఆదేశానుసారం పత్రిక/గెజిట్‌లో 30–45 రోజుల బహిరంగ ప్రకటన ప్రచురించండి.',
        'అభ్యంతరాలు లేకపోతే ఆస్తి విలువపై నిర్ణీత కోర్టు ఫీజు స్టాంప్ చెల్లించి కోర్టు సీల్ గల సక్సెషన్ సర్టిఫికెట్ పొంది బ్యాంకు/షేర్ల సంస్థకు సమర్పించండి.'
      ]
    },
    tips: {
      en: 'Include EVERY bank account, FD, PPF, and share folio of the deceased in a single Succession Petition schedule—adding a forgotten bank account later requires filing a separate extension petition and fresh publication.',
      te: 'మృతుల పేరిట ఉన్న అన్ని బ్యాంకు ఖాతాలు, FDలు, PPF & షేర్లను ఒకే సక్సెషన్ పిటిషన్‌లో చేర్చండి—తర్వాత మరచిపోయిన ఖాతాను కలపాలంటే మళ్లీ కొత్త పిటిషన్ & ప్రకటన చేయాల్సి వస్తుంది.'
    },
    officialLinks: [
      { label: 'Telangana State Legal Services Authority (TSLSA — Free Aid)', url: 'https://tslsa.telangana.gov.in' },
      { label: 'TG MeeSeva Application Forms (Family Member Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'GHMC Birth & Death Certificates', url: 'https://bnd.ghmc.gov.in' }
    ],
    related: ['family-member-certificate', 'death-certificate-registration', 'land-virasath-succession', 'free-legal-aid-lok-adalat']
  },

  {
    id: 'land-virasath-succession',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'death-legal-heir',
    lastEdited: '23 December 2026',
    title: { en: 'Agricultural Land Virasath (Succession / Mutation) on Bhu Bharati', te: 'భూ భారతిలో వ్యవసాయ భూమి విరాసత్ (వారసత్వ బదిలీ / మ్యుటేషన్)' },
    summary: {
      en: 'Transfer a deceased pattadar’s agricultural land onto heirs’ Pattadar Passbooks via Bhu Bharati with ₹0 stamp duty. Requires Death Certificate, Family Member Certificate, and Joint Agreement.',
      te: 'మరణించిన పట్టాదార్ వ్యవసాయ భూమిని ₹0 స్టాంప్ డ్యూటీతో భూ భారతి ద్వారా వారసుల పాస్‌బుక్‌కు మార్చుకోండి. మరణ పత్రం, ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ & వారసుల ఉమ్మడి అంగీకారం అవసరం.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'bhubharati.telangana.gov.in' },
        { label: 'Stamp Duty', value: '₹0 (Exempt for statutory succession)' },
        { label: 'Charges Payable', value: 'Mutation + e-Passbook fee only' },
        { label: 'Key Authority', value: 'Mandal Tahsildar (Joint Sub-Registrar)' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'bhubharati.telangana.gov.in' },
        { label: 'స్టాంప్ డ్యూటీ', value: '₹0 (చట్టబద్ధ వారసత్వానికి మినహాయింపు)' },
        { label: 'చెల్లించాల్సిన ఫీజు', value: 'మ్యుటేషన్ + ఇ-పాస్‌బుక్ ఫీజు మాత్రమే' },
        { label: 'అధికారి', value: 'మండల తహసీల్దార్ (జాయింట్ సబ్-రిజిస్ట్రార్)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Fee / Requirement', 'Statutory Rate / Rule', 'Who Pays / Signs'], te: ['ఫీజు / నిబంధన', 'అధికారిక రుసుము / నియమం', 'ఎవరు చెల్లించాలి / సంతకం చేయాలి'] },
      rows: {
        en: [
          ['Stamp Duty & Registration Duty', '₹0 (Exempt for natural intestate succession / Virasath)', 'Not applicable to statutory heirs'],
          ['Mutation Charges (Per Acre)', '₹2,500 / acre (proportionate for guntas; check live challan on Bhu Bharati)', 'Paid online via e-Challan before slot'],
          ['New e-Pattadar Passbook (PPB) Fee', '₹300 per new passbook issued', 'Paid per heir receiving a new Khata'],
          ['Joint Agreement / Consent', 'All Class-I heirs must sign exact share division + biometric verification', 'Spouse, sons, daughters & surviving mother']
        ],
        te: [
          ['స్టాంప్ డ్యూటీ & రిజిస్ట్రేషన్ ఫీజు', '₹0 (వారసత్వ బదిలీకి స్టాంప్ డ్యూటీ లేదు)', 'చట్టబద్ధ వారసులకు పూర్తి మినహాయింపు'],
          ['మ్యుటేషన్ ఛార్జీలు (ఎకరానికి)', '₹2,500 / ఎకరం (గుంటలకు తగినట్లుగా; పోర్టల్‌లో తనిఖీ చేయండి)', 'స్లాట్ బుకింగ్ ముందు ఆన్‌లైన్ చలాన్'],
          ['కొత్త ఇ-పట్టాదార్ పాస్‌బుక్ ఫీజు', 'కొత్త పాస్‌బుక్‌కు ₹300', 'కొత్త ఖాతా పొందే ప్రతి వారసుడికి'],
          ['ఉమ్మడి అంగీకార పత్రం', 'వారసులందరూ వాటాలపై సంతకం & బయోమెట్రిక్ ఇవ్వాలి', 'జీవిత భాగస్వామి, కుమారులు, కుమార్తెలు & తల్లి']
        ]
      }
    },
    eligibility: {
      en: [
        'Equal Class-I Heir Rights: Under succession laws, the surviving spouse, sons, married/unmarried daughters, and surviving mother hold equal rights—all must sign the Joint Agreement / consent.',
        '₹0 Stamp Duty Benefit: Unlike a Sale Deed or Gift Deed, statutory agricultural succession (Virasath) attracts ZERO stamp duty—heirs only pay the statutory mutation fee and ₹300 new Pattadar Passbook fee.',
        'Required Core Documents: (1) Official Death Certificate of the pattadar, (2) Tahsildar Family Member Certificate, (3) Deceased’s original e-Pattadar Passbook / Khata details, and (4) Signed Joint Agreement showing each heir’s exact survey-wise extent.',
        'Disputed Succession: If any legal heir refuses to sign or objects to the share division, the Tahsildar cannot complete summary online Virasath—parties must resolve shares through the Revenue appellate process under Bhu Bharati or a Civil Court decree.'
      ],
      te: [
        'వారసులందరికీ సమాన హక్కు: చట్టప్రకారం జీవిత భాగస్వామి, కుమారులు, వివాహిత/అవివాహిత కుమార్తెలు & జీవించి ఉన్న తల్లికి సమాన హక్కు ఉంటుంది—అందరూ ఉమ్మడి అంగీకార పత్రంపై సంతకం చేయాలి.',
        '₹0 స్టాంప్ డ్యూటీ: సేల్ డీడ్ లేదా గిఫ్ట్ డీడ్ మాదిరిగా కాకుండా, విరాసత్‌కు స్టాంప్ డ్యూటీ ఉండదు—కేవలం మ్యుటేషన్ & ₹300 కొత్త పాస్‌బుక్ ఫీజు మాత్రమే చెల్లించాలి.',
        'తప్పనిసరి పత్రాలు: మరణ ధృవపత్రం, ఫ్యామిలీ మెంబర్ సర్టిఫికెట్, మృతుల పట్టాదార్ పాస్‌బుక్ & వారసులందరి ఉమ్మడి వాటాల అంగీకార పత్రం.',
        'వివాదం ఉన్నట్లయితే: ఏ వారసుడైనా అంగీకరించకపోతే తహసీల్దార్ నేరుగా విరాసత్ చేయలేరు—భూ భారతి అప్పీల్ లేదా సివిల్ కోర్టు ద్వారా పరిష్కరించుకోవాలి.'
      ]
    },
    steps: {
      en: [
        'First secure the official Death Certificate and Tahsildar Family Member Certificate via MeeSeva, and verify the deceased’s exact Survey Numbers and Khata on bhubharati.telangana.gov.in/homePage?lang=en.',
        'Draft and sign a Joint Agreement (Family Settlement / Consent) among ALL legal heirs specifying exact acres/guntas per survey number (or joint khata) and attach Aadhaar cards of all heirs.',
        'Log into Bhu Bharati (bhubharati.telangana.gov.in/homePage?lang=en), select “Succession (Virasath)”, upload the Death Certificate, Family Member Certificate, Joint Agreement, and pay the online mutation & passbook challan to book a Tahsildar slot.',
        'All legal heirs visit the Mandal Tahsildar office on the slot date with original documents for biometric e-KYC verification—after statutory notice/enquiry and approval, new e-Pattadar Passbooks are issued and delivered via speed post.'
      ],
      te: [
        'ముందుగా మరణ ధృవపత్రం & ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ పొంది, bhubharati.telangana.gov.in/homePage?lang=en లో మృతుల సర్వే నంబర్లు & ఖాతా వివరాలు సరిచూసుకోండి.',
        'వారసులందరి సంతకాలతో సర్వే నంబర్ వారీగా వాటాలు తెలిపే ఉమ్మడి అంగీకార పత్రం & అందరి ఆధార్ కాపీలు సిద్ధం చేయండి.',
        'భూ భారతి పోర్టల్‌లో లాగిన్ అయి “Succession / Virasath” ఎంచుకొని పత్రాలు అప్‌లోడ్ చేసి మ్యుటేషన్ & పాస్‌బుక్ చలాన్ చెల్లించి తహసీల్దార్ స్లాట్ బుక్ చేయండి.',
        'స్లాట్ తేదీన వారసులందరూ ఒరిజినల్ పత్రాలతో తహసీల్దార్ కార్యాలయంలో బయోమెట్రిక్ ధృవీకరణ పూర్తి చేశాక ఆమోదం పొంది కొత్త ఇ-పట్టాదార్ పాస్‌బుక్‌లు పోస్ట్ ద్వారా అందుతాయి.'
      ]
    },
    tips: {
      en: 'If the deceased farmer was aged 18–59 with a Pattadar Passbook, immediately file for Rythu Bima (₹5 Lakh) through your village AEO before or alongside Virasath—the claim links to the deceased’s Khata.',
      te: 'మరణించిన రైతు వయసు 18–59 ఏళ్ల మధ్య ఉండి పట్టాదార్ పాస్‌బుక్ కలిగి ఉంటే, విరాసత్‌తో పాటు వెంటనే మీ గ్రామ AEO ద్వారా ₹5 లక్షల రైతు బీమా క్లెయిమ్ నమోదు చేయండి.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Telangana Portal (Land Virasath)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'TG MeeSeva Application Forms (Family Member Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'Telangana Unified Birth & Death (UBD)', url: 'https://ubd.telangana.gov.in' }
    ],
    related: ['death-certificate-registration', 'family-member-certificate', 'bhu-bharati-land-records', 'rythu-bima-insurance']
  },

  // =========================================================================
  // SUBCATEGORY 3: name-passport-lost (3 atomic guides)
  // =========================================================================
  {
    id: 'passport-police-verification',
    category: 'certificates-identity',
    subcategoryId: 'name-passport-lost',
    subcategory: { en: 'Name Change (e-Gazette), Passport & Lost Docs', te: 'పేరు మార్పు (గెజిట్), పాస్‌పోర్ట్ & పోయిన పత్రాలు' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Passport Police Verification (mPassport Seva Telangana)', te: 'పాస్‌పోర్ట్ పోలీస్ వెరిఫికేషన్ (mPassport సేవ తెలంగాణ)' },
    summary: {
      en: 'Telangana Police clears passport verification in 4–7 days via digital mPassport tablets at ₹0 extra fee. Learn which originals to keep ready at home, Tatkaal rules, and how to escalate delays.',
      te: 'తెలంగాణ పోలీస్ డిజిటల్ mPassport ట్యాబ్లెట్ ద్వారా ₹0 అదనపు ఫీజుతో 4–7 రోజుల్లో పాస్‌పోర్ట్ వెరిఫికేషన్ పూర్తి చేస్తుంది. ఇంట్లో ఉంచుకోవాల్సిన పత్రాలు, తత్కాల్ నియమాలు & ఆలస్యంపై ఫిర్యాదు విధానం ఇక్కడ ఉంది.'
    },
    facts: {
      en: [
        { label: 'Average Turnaround', value: '4 – 7 days (mPassport Digital Tablet)' },
        { label: 'Cash Fee to Police', value: '₹0 (Included in PSK Passport Fee)' },
        { label: 'Tatkaal Rule', value: 'Post-Verification (Passport sent first)' },
        { label: 'Official Tracking', value: 'passportindia.gov.in · TG Police Portal' }
      ],
      te: [
        { label: 'సగటు సమయం', value: '4 – 7 రోజులు (mPassport ట్యాబ్లెట్)' },
        { label: 'పోలీసులకు నగదు ఫీజు', value: '₹0 (PSK ఫీజులోనే కలిసి ఉంటుంది)' },
        { label: 'తత్కాల్ నియమం', value: 'పోస్ట్-వెరిఫికేషన్ (పాస్‌పోర్ట్ ముందే వస్తుంది)' },
        { label: 'స్టేటస్ తనిఖీ', value: 'passportindia.gov.in · TG పోలీస్ పోర్టల్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Passport Mode', 'Police Verification Stage', 'Official Fee & Typical Speed'], te: ['పాస్‌పోర్ట్ విధానం', 'పోలీస్ వెరిఫికేషన్ దశ', 'అధికారిక ఫీజు & సమయం'] },
      rows: {
        en: [
          ['Normal Fresh Passport (36 pages)', 'Pre-Police Verification (before dispatch)', '₹1,500 at PSK · ₹0 at home · 4–7 days police check'],
          ['Tatkaal Passport (36 pages)', 'Post-Police Verification (after dispatch)', '₹3,500 at PSK · Dispatched in 1–3 days; verify after receipt'],
          ['Re-issue (No Address / Detail Change)', 'Often No / Post-Police Verification', '₹1,500 at PSK · Faster clearance if clean record'],
          ['Adverse Report / Address Mismatch', 'RPO Hyderabad Show-Cause / Re-verification', 'Submit current address proof at RPO Secunderabad']
        ],
        te: [
          ['సాధారణ కొత్త పాస్‌పోర్ట్ (36 పేజీలు)', 'ప్రీ-పోలీస్ వెరిఫికేషన్ (పంపే ముందే)', 'PSK లో ₹1,500 · ఇంట్లో ₹0 · 4–7 రోజుల తనిఖీ'],
          ['తత్కాల్ పాస్‌పోర్ట్ (36 పేజీలు)', 'పోస్ట్-పోలీస్ వెరిఫికేషన్ (అందిన తర్వాత)', 'PSK లో ₹3,500 · 1–3 రోజుల్లో డిస్పాచ్; తర్వాత వెరిఫికేషన్'],
          ['రీ-ఇష్యూ (చిరునామా మార్పు లేకపోతే)', 'సాధారణంగా పోస్ట్ లేదా నో-వెరిఫికేషన్', 'PSK లో ₹1,500 · త్వరిత క్లియరెన్స్'],
          ['అడ్వర్స్ రిపోర్ట్ / చిరునామా తేడా', 'RPO హైదరాబాద్ రీ-వెరిఫికేషన్', 'సరైన చిరునామా ఆధారంతో RPO సికింద్రాబాద్‌లో సమర్పించాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Digital mPassport Home Visit: After your PSK/POPSK visit, your file goes to the local Special Branch officer’s mPassport tablet. They visit your home, take a live photo + GPS check, and upload digitally.',
        'Mandatory Originals at Home: Keep original Aadhaar, Address Proof (Registered Rental Agreement for flats/PGs, Electricity/Gas bill, or Bank Passbook), Birth/SSC Certificate, and two local witnesses ready.',
        'Tatkaal Post-Verification Rule: Tatkaal passports dispatch first, followed by police verification. Stay available at your declared address—an adverse report can lead to passport impounding.',
        'Zero Cash Policy: Police verification is 100% covered by your Passport Seva fee—you never owe any cash fee to any verifying officer.'
      ],
      te: [
        'డిజిటల్ mPassport ఇంటి సందర్శన: PSK అపాయింట్‌మెంట్ తర్వాత మీ ఫైల్ ఆన్‌లైన్‌లో స్థానిక పోలీస్ స్టేషన్ mPassport ట్యాబ్లెట్‌కు వస్తుంది—అధికారి మీ ఇంటికి వచ్చి ఫోటో & GPS లొకేషన్ నమోదు చేసి నివేదిక అప్‌లోడ్ చేస్తారు.',
        'సిద్ధంగా ఉంచుకోవాల్సిన ఒరిజినల్స్: ఒరిజినల్ ఆధార్, ప్రస్తుత చిరునామా ఆధారం (అద్దె ఇంటికి రెంటల్ అగ్రిమెంట్ / కరెంట్ బిల్లు / బ్యాంకు పాస్‌బుక్), SSC/జనన పత్రం & ఇద్దరు పొరుగు సాక్షులు.',
        'తత్కాల్ జాగ్రత్త: తత్కాల్‌లో పాస్‌పోర్ట్ ముందుగా వచ్చినా, ఆ తర్వాత జరిగే పోలీస్ వెరిఫికేషన్‌కు మీరు చిరునామాలో అందుబాటులో ఉండాలి—అడ్వర్స్ రిపోర్ట్ వస్తే పాస్‌పోర్ట్ నిలిపివేయబడవచ్చు.',
        'నగదు చెల్లింపు అక్కర్లేదు: వెరిఫికేషన్ ఫీజు మీరు PSK లోనే చెల్లించారు—అధికారికి అదనపు నగదు ఇవ్వాల్సిన అవసరం లేదు.'
      ]
    },
    steps: {
      en: [
        'Track your 15-digit File Number on passportindia.gov.in immediately after your PSK visit until status shows “Police Verification has been initiated”.',
        'Answer calls from your local Police Station Special Branch / Passport Verification Officer and confirm a convenient time at your declared residence.',
        'Present your original Aadhaar, current address proof (including a 1-year stay history if you moved recently), SSC/Birth proof, and two neighbourhood witnesses; never hand over originals permanently—only show them for tablet verification.',
        'If verification stays pending beyond 14 days without a visit, escalate online via the Telangana Police Citizen Portal (tspolice.gov.in), Hyderabad Police Hawk Eye, or visit the station’s Passport Desk with your PSK Acknowledgement.'
      ],
      te: [
        'PSK సందర్శన తర్వాత passportindia.gov.in లో మీ 15 అంకెల ఫైల్ నంబర్‌తో “Police Verification initiated” స్థితిని గమనించండి.',
        'స్థానిక పోలీస్ స్టేషన్ వెరిఫికేషన్ అధికారి కాల్ చేసినప్పుడు మీ చిరునామాలో అందుబాటులో ఉండే సమయం తెలియజేయండి.',
        'ఒరిజినల్ ఆధార్, చిరునామా ఆధారం (ఇటీవల మారితే పాత చిరునామా వివరాలు), SSC పత్రం & ఇద్దరు పొరుగు సాక్షులను చూపించండి.',
        '14 రోజులు దాటినా వెరిఫికేషన్ జరగకపోతే తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ (tspolice.gov.in) లేదా Hawk Eye ద్వారా ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Living in a rented flat or hostel for less than 1 year? Declare BOTH your current and previous addresses honestly on the Passport form—hiding a recent address shift is the #1 cause of Adverse Police Verification reports in Hyderabad.',
      te: 'ప్రస్తుత అద్దె ఇంట్లో ఏడాది కంటే తక్కువ కాలంగా ఉంటుంటే, పాస్‌పోర్ట్ ఫారమ్‌లో ప్రస్తుత & పాత రెండు చిరునామాలనూ నిజాయితీగా రాయండి—చిరునామా దాచిపెడితే అడ్వర్స్ రిపోర్ట్ వస్తుంది.'
    },
    officialLinks: [
      { label: 'Passport Seva (Ministry of External Affairs)', url: 'https://www.passportindia.gov.in' },
      { label: 'Telangana Police Citizen Login Portal', url: 'https://www.tspolice.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['police-clearance-certificate-pcc', 'lost-document-police-report', 'egazette-name-change', 'police-fir-zero-fir']
  },

  {
    id: 'police-clearance-certificate-pcc',
    category: 'certificates-identity',
    subcategoryId: 'name-passport-lost',
    subcategory: { en: 'Name Change (e-Gazette), Passport & Lost Docs', te: 'పేరు మార్పు (గెజిట్), పాస్‌పోర్ట్ & పోయిన పత్రాలు' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Police Clearance Certificate (PCC) for Visa, Jobs & Immigration', te: 'పోలీస్ క్లియరెన్స్ సర్టిఫికెట్ (PCC) — వీసా, ఉద్యోగాలు & ఇమ్మిగ్రేషన్' },
    summary: {
      en: 'Choose the right PCC channel in Telangana: Passport Seva PSK (₹500) for overseas PR, work visas & immigration vs Telangana Police Citizen Portal / MeeSeva for domestic employment verification.',
      te: 'తెలంగాణలో సరైన PCC మార్గాన్ని ఎంచుకోండి: విదేశీ PR, వర్క్ వీసాలు & ఇమ్మిగ్రేషన్ కోసం పాస్‌పోర్ట్ సేవ PSK (₹500) vs దేశీయ ఉద్యోగాలకు తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ / మీసేవ.'
    },
    facts: {
      en: [
        { label: 'Overseas / Visa PCC', value: 'Passport Seva PSK (₹500 · MEA Seal)' },
        { label: 'Domestic / Job PCC', value: 'TG Police Citizen Portal / MeeSeva' },
        { label: 'Turnaround Time', value: '7 – 15 days (after Police check)' },
        { label: 'Typical Validity', value: '6 months (varies by embassy/employer)' }
      ],
      te: [
        { label: 'విదేశీ / వీసా PCC', value: 'పాస్‌పోర్ట్ సేవ PSK (₹500 · MEA సీల్)' },
        { label: 'దేశీయ / ఉద్యోగ PCC', value: 'TG పోలీస్ సిటిజన్ పోర్టల్ / మీసేవ' },
        { label: 'సమయం', value: '7 – 15 రోజులు (పోలీస్ తనిఖీ తర్వాత)' },
        { label: 'చెల్లుబాటు', value: '6 నెలలు (ఎంబసీ/సంస్థ నియమాల బట్టి)' }
      ]
    },
    ratesTable: {
      headers: { en: ['PCC Channel', 'Accepted For', 'Official Fee & Turnaround'], te: ['PCC విధానం', 'ఎక్కడ చెల్లుతుంది', 'అధికారిక ఫీజు & సమయం'] },
      rows: {
        en: [
          ['Passport Seva (PSK / POPSK) PCC', 'Canada/Australia PR, Gulf/EU work visas, US/UK immigration, ECR emigration', '₹500 online · 7–15 days (includes mPassport check)'],
          ['Telangana Police Citizen Portal / MeeSeva', 'Domestic private/PSU jobs, IT background checks, security/school staff', 'State statutory fee (₹500–₹1,000 per category) · 7–15 days'],
          ['Hyderabad Police Commissionerate PCC', 'Local employment / character clearance within Hyd limits', 'Apply via TG Police Citizen Portal / Hawk Eye · 7–10 days']
        ],
        te: [
          ['పాస్‌పోర్ట్ సేవ (PSK / POPSK) PCC', 'కెనడా/ఆస్ట్రేలియా PR, గల్ఫ్/యూరప్ వర్క్ వీసాలు, ఇమ్మిగ్రేషన్', '₹500 ఆన్‌లైన్ · 7–15 రోజులు (mPassport తనిఖీతో)'],
          ['తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ / మీసేవ', 'దేశీయ ఉద్యోగాలు, IT బ్యాక్‌గ్రౌండ్ చెక్, స్కూల్/సెక్యూరిటీ స్టాఫ్', 'రాష్ట్ర నిర్ణీత ఫీజు · 7–15 రోజులు'],
          ['హైదరాబాద్ పోలీస్ కమిషనరేట్ PCC', 'హైదరాబాద్ పరిధిలో స్థానిక ఉద్యోగ/క్యారెక్టర్ క్లియరెన్స్', 'TG పోలీస్ పోర్టల్ / Hawk Eye ద్వారా · 7–10 రోజులు']
        ]
      }
    },
    eligibility: {
      en: [
        'Overseas Visas Require Passport Seva: Foreign embassies (Canada, Australia, UK, Schengen, Gulf) ONLY accept an official MEA RPO PCC via passportindia.gov.in—local police-station letters are rejected.',
        'Domestic Employment Uses State Police Portal: If an Indian employer, school, vendor contract, or state licensing board asks for Police Verification / Character Clearance, apply through the Telangana Police Citizen Portal (tspolice.gov.in) or MeeSeva.',
        'Valid Passport Mandatory for MEA PCC: To apply for a Passport Seva PCC, you must hold an active Indian Passport and carry original address proof (if your current address differs from the passport address, update or show proof).',
        'Pending Criminal Cases: PCC confirms no adverse criminal record or pending court proceedings; if a case was closed/acquitted, carry a certified Court Disposal Order during police verification.'
      ],
      te: [
        'విదేశీ వీసాలకు పాస్‌పోర్ట్ సేవ తప్పనిసరి: కెనడా, ఆస్ట్రేలియా, UK, గల్ఫ్ ఎంబసీలు కేవలం passportindia.gov.in ద్వారా RPO జారీ చేసిన అధికారిక PCC నే అంగీకరిస్తాయి—స్థానిక పోలీస్ స్టేషన్ లెటర్లు చెల్లవు.',
        'దేశీయ ఉద్యోగాలకు రాష్ట్ర పోలీస్ పోర్టల్: భారతీయ కంపెనీలు, పాఠశాలలు లేదా స్థానిక లైసెన్సుల కోసం తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ (tspolice.gov.in) లేదా మీసేవ ద్వారా దరఖాస్తు చేయండి.',
        'MEA PCC కి చెల్లుబాటయ్యే పాస్‌పోర్ట్ అవసరం: పాస్‌పోర్ట్ సేవ PCC కోసం చెల్లుబాటయ్యే పాస్‌పోర్ట్ & ప్రస్తుత చిరునామా ఆధారం తప్పనిసరి.',
        'పాత కేసులు మూసివేసినట్లయితే: ఏదైనా కేసులో కోర్టు విడుదల/మూసివేత ఉత్తర్వు ఉంటే వెరిఫికేషన్ సమయంలో సర్టిఫైడ్ కాపీ చూపించాలి.'
      ]
    },
    steps: {
      en: [
        'Overseas Visa / PR PCC: Log in at passportindia.gov.in, choose “Apply for Police Clearance Certificate”, pay ₹500 online, and book a PSK/POPSK slot (Begumpet, Ameerpet, Tolichowki, or district POPSK).',
        'Attend your PSK appointment with original Passport, Aadhaar/current address proof, and visa/employment letter (if applicable).',
        'Complete the digital Telangana Police mPassport verification at your residential address (usually within 4–7 days); once cleared, your stamped MEA PCC is dispatched by Speed Post (or downloadable as e-PCC where enabled).',
        'Domestic Job / Character PCC: Log in at tspolice.gov.in (or visit MeeSeva), submit the Police Clearance request with Aadhaar, photo, and employer letter, and download the digital certificate after clearance.'
      ],
      te: [
        'విదేశీ వీసా/PR కోసం: passportindia.gov.in లో లాగిన్ అయి “Apply for Police Clearance Certificate” ఎంచుకొని ₹500 చెల్లించి PSK/POPSK స్లాట్ బుక్ చేయండి.',
        'ఒరిజినల్ పాస్‌పోర్ట్, ఆధార్/చిరునామా ఆధారం & వీసా/ఆఫర్ లెటర్‌తో PSK అపాయింట్‌మెంట్‌కు హాజరవ్వండి.',
        '4–7 రోజుల్లో జరిగే తెలంగాణ పోలీస్ mPassport వెరిఫికేషన్ పూర్తయ్యాక MEA స్టాంప్ గల PCC స్పీడ్ పోస్ట్ ద్వారా అందుతుంది.',
        'దేశీయ ఉద్యోగాల కోసం: www.tspolice.gov.in (లేదా మీసేవ) లో ఆధార్, ఫోటో & సంస్థ లెటర్‌తో దరఖాస్తు చేసి డిజిటల్ PCC పొందండి.'
      ]
    },
    tips: {
      en: 'Apply for your Passport Seva PCC at least 4–6 weeks before your embassy submission deadline—most embassies treat a PCC as valid for only 6 months from its date of issue.',
      te: 'ఎంబసీ గడువుకు కనీసం 4–6 వారాల ముందే పాస్‌పోర్ట్ సేవ PCC కి దరఖాస్తు చేసుకోండి—చాలా ఎంబసీలు దీనిని జారీ తేదీ నుండి 6 నెలలు మాత్రమే పరిగణిస్తాయి.'
    },
    officialLinks: [
      { label: 'Passport Seva (Apply for MEA PCC)', url: 'https://www.passportindia.gov.in' },
      { label: 'Telangana Police Citizen Login Portal (State PCC)', url: 'https://www.tspolice.gov.in' },
      { label: 'TG MeeSeva Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['passport-police-verification', 'lost-document-police-report', 'egazette-name-change', 'police-fir-zero-fir']
  },

  {
    id: 'lost-document-police-report',
    category: 'certificates-identity',
    subcategoryId: 'name-passport-lost',
    subcategory: { en: 'Name Change (e-Gazette), Passport & Lost Docs', te: 'పేరు మార్పు (గెజిట్), పాస్‌పోర్ట్ & పోయిన పత్రాలు' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Digital Lost Document Report (Certificates, RC, DL, Passport)', te: 'పోయిన పత్రాల డిజిటల్ పోలీస్ నివేదిక (సర్టిఫికెట్లు, RC, DL, పాస్‌పోర్ట్)' },
    summary: {
      en: 'File a digital Lost Document or Mobile Phone Report online via Telangana Police Citizen Portal (₹0) or MeeSeva (₹62)—no station visit needed. Accepted for Duplicate RC/DL, SSC Memos, Passport, and CEIR.',
      te: 'పోలీస్ స్టేషన్‌కు వెళ్లకుండానే తెలంగాణ పోలీస్ పోర్టల్ (₹0) లేదా మీసేవ (₹62) ద్వారా పోయిన పత్రాల డిజిటల్ నివేదిక పొందండి. డూప్లికేట్ RC/DL, SSC మెమో, పాస్‌పోర్ట్ & CEIR ఫోన్ బ్లాక్‌కు ఇది చెల్లుతుంది.'
    },
    facts: {
      en: [
        { label: 'Online Direct Fee', value: '₹0 (TG Police Citizen Portal / Hawk Eye)' },
        { label: 'MeeSeva Kiosk Fee', value: '₹62 (Digital Lost Document Report)' },
        { label: 'Station Visit Needed?', value: 'NO (QR-verified PDF issued online)' },
        { label: 'Valid For', value: 'Duplicate RC/DL, SSC Memo, Passport, CEIR' }
      ],
      te: [
        { label: 'నేరుగా ఆన్‌లైన్ ఫీజు', value: '₹0 (TG పోలీస్ పోర్టల్ / Hawk Eye)' },
        { label: 'మీసేవ కేంద్రం ఫీజు', value: '₹62 (డిజిటల్ లాస్ట్ డాక్యుమెంట్ రిపోర్ట్)' },
        { label: 'స్టేషన్‌కు వెళ్లాలా?', value: 'అవసరం లేదు (QR-వెరిఫైడ్ PDF ఆన్‌లైన్‌లో)' },
        { label: 'చెల్లుబాటు', value: 'డూప్లికేట్ RC/DL, SSC మెమో, పాస్‌పోర్ట్, CEIR' }
      ]
    },
    ratesTable: {
      headers: { en: ['Filing Channel', 'Official Fee', 'Turnaround & Best Use'], te: ['దాఖలు మార్గం', 'అధికారిక ఫీజు', 'సమయం & ముఖ్య ఉపయోగం'] },
      rows: {
        en: [
          ['Telangana Police Citizen Portal / Hawk Eye', '₹0 (100% Free)', 'Instant / 24 hrs · Lost phone IMEI, IDs, certificates'],
          ['MeeSeva “Lost Document” Service', '₹62 statutory fee', '1–3 days · Digitally signed MeeSeva PDF for RTA/Boards/Passport'],
          ['Stolen / Snatched Property (Crime)', '₹0 (Regular FIR / Zero FIR)', 'Must file cognizable FIR at station (NOT just Lost Report)']
        ],
        te: [
          ['తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ / Hawk Eye', '₹0 (పూర్తిగా ఉచితం)', 'తక్షణం / 24 గం · పోయిన ఫోన్ IMEI, IDలు, పత్రాలు'],
          ['మీసేవ “Lost Document” సేవ', '₹62 అధికారిక ఫీజు', '1–3 రోజులు · RTA/బోర్డు/పాస్‌పోర్ట్ కోసం మీసేవ డిజిటల్ PDF'],
          ['దొంగతనం / లాక్కెళ్లిన వస్తువులు (నేరం)', '₹0 (సాధారణ FIR / జీరో FIR)', 'దొంగతనానికి స్టేషన్‌లో FIR దాఖలు చేయాలి (లాస్ట్ రిపోర్ట్ కాదు)']
        ]
      }
    },
    eligibility: {
      en: [
        'Misplaced Items Only (Not Theft): Online Lost Reports are non-cognizable acknowledgements for misplaced items. If your bag or phone was stolen or snatched, file a regular Police FIR / Zero FIR instead.',
        'Wide Legal Acceptance: The QR-coded Lost Document PDF is accepted by TG RTA (Duplicate RC/DL), SSC/BIE & Universities (Duplicate Memos), Passport Seva (Lost Passport), and CEIR (mobile IMEI blocking).',
        'Zero Police Station Queues: Citizens do not need to visit a police station or ask a constable to stamp a paper letter—the digital acknowledgement carries a verifiable complaint/tracking number.',
        'Exact Document Numbers Help: Enter the exact lost RC number, DL number, SSC Hall Ticket number, Passport number, or 15-digit Mobile IMEI so the re-issuing authority can match it immediately.'
      ],
      te: [
        'కేవలం పోగొట్టుకున్న పత్రాలకు మాత్రమే: ఆన్‌లైన్ లాస్ట్ డాక్యుమెంట్ రిపోర్ట్ పొరపాటున పోగొట్టుకున్న పత్రాలు/ఫోన్లకు మాత్రమే—ఒకవేళ ఎవరైనా దొంగిలించినా లేదా లాక్కెళ్లినా పోలీస్ స్టేషన్‌లో FIR / జీరో FIR దాఖలు చేయాలి.',
        'అన్ని శాఖల్లో చెల్లుబాటు: QR కోడ్ గల ఈ డిజిటల్ నివేదిక TG RTA (డూప్లికేట్ RC/DL), SSC/ఇంటర్ బోర్డు (డూప్లికేట్ మెమో), పాస్‌పోర్ట్ సేవ & CEIR మొబైల్ IMEI బ్లాకింగ్‌కు అధికారికంగా చెల్లుతుంది.',
        'స్టేషన్ క్యూలు అక్కర్లేదు: పోలీస్ స్టేషన్‌కు వెళ్లి స్టాంప్ వేయించుకోవాల్సిన అవసరం లేదు—ఆన్‌లైన్ PDF లోని ట్రాకింగ్ నంబర్‌తో అధికారులు తనిఖీ చేస్తారు.',
        'ఖచ్చితమైన పత్రం నంబర్: పోయిన RC, DL, SSC హాల్ టికెట్, పాస్‌పోర్ట్ నంబర్ లేదా 15 అంకెల ఫోన్ IMEI ఖచ్చితంగా నమోదు చేయండి.'
      ]
    },
    steps: {
      en: [
        'Note down the lost document’s exact number (RC, DL, Passport, SSC Roll No., or Mobile IMEI from your phone box/bill) plus the approximate date and area where it went missing.',
        'Option A (Free Online): Log in at tspolice.gov.in or Hyderabad Police Hawk Eye, select “Lost Article / Lost Document Report”, enter the details, and download the QR-verified PDF report.',
        'Option B (MeeSeva Kiosk — ₹62): Visit any MeeSeva centre with your Aadhaar and lost document photocopy/number, submit the “Police — Lost Document” application, and collect the digitally signed certificate.',
        'Use the generated Lost Report Number immediately to apply for Duplicate RC/DL on Transport portals, Duplicate Memos at your Board/University, Lost Passport re-issue on passportindia.gov.in, or IMEI blocking on CEIR.'
      ],
      te: [
        'పోయిన పత్రం ఖచ్చితమైన నంబర్ (RC, DL, పాస్‌పోర్ట్, SSC రోల్ నంబర్ లేదా ఫోన్ IMEI), పోయిన తేదీ & ప్రాంతం సిద్ధంగా ఉంచుకోండి.',
        'మార్గం A (ఉచిత ఆన్‌లైన్): www.tspolice.gov.in లేదా Hawk Eye యాప్‌లో “Lost Document Report” నమోదు చేసి డిజిటల్ PDF డౌన్‌లోడ్ చేయండి.',
        'మార్గం B (మీసేవ — ₹62): ఆధార్ & పోయిన పత్రం నంబర్‌తో సమీప మీసేవలో “Lost Document” దరఖాస్తు చేసి డిజిటల్ సంతకం గల రిపోర్ట్ పొందండి.',
        'ఆ రిపోర్ట్ నంబర్‌తో డూప్లికేట్ RC/DL, డూప్లికేట్ SSC మెమో, పాస్‌పోర్ట్ రీ-ఇష్యూ లేదా CEIR ఫోన్ IMEI బ్లాకింగ్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Lost your mobile phone? First get a duplicate SIM with the same number for OTP, file the Lost Report on Telangana Police Citizen Portal, and block the phone’s IMEI on CEIR immediately.',
      te: 'మీ మొబైల్ ఫోన్ పోతే, ముందుగా అదే నంబర్‌పై డూప్లికేట్ సిమ్ తీసుకుని, తెలంగాణ పోలీస్ పోర్టల్‌లో లాస్ట్ రిపోర్ట్ నమోదు చేసి వెంటనే CEIR లో IMEI బ్లాక్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Citizen Login Portal (Free Lost Report)', url: 'https://www.tspolice.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'TG MeeSeva Application Forms (Lost Document)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'Passport Seva (Lost Passport Re-issue)', url: 'https://www.passportindia.gov.in' }
    ],
    related: ['passport-police-verification', 'police-clearance-certificate-pcc', 'police-fir-zero-fir', 'cyber-fraud-1930']
  }
];

// ============================================================================
// PRIMARY OFFICIAL SOURCE GROUNDING REGISTRY FOR ALL 16 ATOMIC CERT GUIDES
// ============================================================================
export const ATOMIC_CERTS_SOURCES = {
  'community-caste-certificate': [
    {
      type: 'act',
      title: { en: 'Telangana (SCs, STs & BCs) Regulation of Issue of Community Certificates Act, 1993 & Rules, 1997', te: 'తెలంగాణ (SC, ST & BC) కుల ధృవపత్రాల జారీ నియంత్రణ చట్టం, 1993 & నియమాలు, 1997' },
      citation: { en: 'Act No. 16 of 1993 · Sec. 3–6 & 1997 Rules (Lifetime Validity & Verification)', te: '1993 చట్టం నం. 16 · సెక్షన్ 3–6 & 1997 నియమాలు (శాశ్వత చెల్లుబాటు & విచారణ)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Regulation+of+Issue+of+Community+Certificates+Act+1993',
      verify: { en: 'Verify statutory authority of the Tahsildar/RDO to issue permanent SC/ST/BC Community Certificates, parental lineage enquiry norms, and appeal powers.', te: 'శాశ్వత SC/ST/BC కుల ధృవపత్రాల జారీ అధికారం, వంశక్రమ విచారణ & అప్పీల్ నిబంధనలను ఇక్కడ తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Integrated Community, Nativity & DOB Application Form', te: 'TG మీసేవ — ఇంటిగ్రేటెడ్ కుల, నివాస & పుట్టిన తేదీ దరఖాస్తు ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the official Revenue Integrated Certificate form, checklist of lineage proofs, and ₹62/₹80 statutory MeeSeva fee schedule.', te: 'అధికారిక ఇంటిగ్రేటెడ్ ఫారమ్, అవసరమైన పత్రాలు & ₹62/₹80 మీసేవ ఫీజు వివరాలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Live Application Status & Certificate Verification', te: 'TG మీసేవ — దరఖాస్తు స్థితి & సర్టిఫికెట్ వెరిఫికేషన్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track your 30-day Tahsildar verification SLA and verify digitally signed barcoded Community Certificates online.', te: '30 రోజుల తహసీల్దార్ విచారణ స్థితి & డిజిటల్ కుల ధృవపత్రాన్ని ఆన్‌లైన్‌లో తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Self-Service Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Citizen login for Category-A re-issues and Revenue certificate service requests.', te: 'కేటగిరీ-A రీ-ఇష్యూ & రెవెన్యూ సర్టిఫికెట్ సేవల కోసం సిటిజన్ లాగిన్.' }
    }
  ],

  'income-certificate-meeseva': [
    {
      type: 'act',
      title: { en: 'Telangana Revenue Department — Annual Income Certificate & MeeSeva SLA G.O.s', te: 'తెలంగాణ రెవెన్యూ శాఖ — వార్షిక ఆదాయ ధృవపత్రం & మీసేవ గడువు G.O.లు' },
      citation: { en: 'Telangana Revenue Dept. MeeSeva Certificate G.O.s (GOIR) · 7-Day SLA & ₹80 Fee Cap', te: 'తెలంగాణ రెవెన్యూ శాఖ మీసేవ ధృవపత్ర G.O.లు (GOIR) · 7 రోజుల గడువు & ₹80 ఫీజు పరిమితి' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana GOIR (Revenue & ITE&C Dept.) for official MeeSeva Category-B ₹80 fee caps, 7-day Tahsildar SLA, and financial-year validity rules.', te: 'మీసేవ కేటగిరీ-B ₹80 ఫీజు పరిమితి, 7 రోజుల తహసీల్దార్ గడువు & ఆర్థిక సంవత్సరం చెల్లుబాటు ఉత్తర్వులను GOIR లో పరిశీలించండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Revenue Income Certificate Application Form', te: 'TG మీసేవ — రెవెన్యూ ఆదాయ ధృవపత్రం దరఖాస్తు ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access the official Income Certificate form, required household income proofs, and ₹80 Category-B fee cap.', te: 'ఆదాయ ధృవపత్రం ఫారమ్, అవసరమైన ఆధారాలు & ₹80 అధికారిక ఫీజు వివరాలు పరిశీలించండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Track 7-Day Tahsildar Approval Status', te: 'TG మీసేవ — 7 రోజుల తహసీల్దార్ ఆమోదం స్థితి తనిఖీ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Enter your Application ID to monitor VRO/RI enquiry progress and verify financial-year validity.', te: 'అప్లికేషన్ ID తో VRO/RI విచారణ స్థితి & ఆర్థిక సంవత్సరం చెల్లుబాటు తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Official Telangana citizen portal for Revenue department certificate applications.', te: 'రెవెన్యూ శాఖ ధృవపత్రాల కోసం తెలంగాణ అధికారిక సిటిజన్ పోర్టల్.' }
    }
  ],

  'ews-10-percent-certificate': [
    {
      type: 'act',
      title: { en: 'Constitution (103rd Amendment) Act, 2019 & Telangana EWS Implementation G.O. Ms. No. 244', te: 'భారత రాజ్యాంగ (103వ సవరణ) చట్టం, 2019 & తెలంగాణ EWS అమలు G.O. Ms. No. 244' },
      citation: { en: 'Arts. 15(6) & 16(6) · Telangana GAD G.O. Ms. No. 244 (State EWS — Income-Only Criteria)', te: 'ఆర్టికల్స్ 15(6) & 16(6) · తెలంగాణ GAD G.O. Ms. No. 244 (రాష్ట్ర EWS ఆదాయ నియమం)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana General Administration Dept. G.O. Ms. No. 244 implementing 10% EWS reservation for OC families (<₹8 Lakh income) without state immovable-asset caps.', te: 'ఆస్తి పరిమితులు లేకుండా ₹8 లక్షల లోపు ఆదాయం గల OC కుటుంబాలకు 10% రాష్ట్ర EWS రిజర్వేషన్ అమలు చేసే G.O. Ms. No. 244 ను GOIR లో తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — EWS Certificate Forms (State & Central Formats)', te: 'TG మీసేవ — EWS ధృవపత్రం ఫారాలు (రాష్ట్ర & సెంట్రల్)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official State EWS (GO Ms 244 — no asset cap) and Central EWS (Income & Asset) application forms.', te: 'రాష్ట్ర EWS (GO Ms 244) & సెంట్రల్ EWS దరఖాస్తు ఫారాలు డౌన్‌లోడ్ చేసుకోండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — EWS Application Tracking & Certificate Check', te: 'TG మీసేవ — EWS దరఖాస్తు స్థితి & పత్రం తనిఖీ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Check 15-day Tahsildar EWS approval status and verify digital barcode authenticity.', te: '15 రోజుల తహసీల్దార్ EWS ఆమోదం స్థితి & బార్‌కోడ్ ప్రామాణికత తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Verify active Revenue Department EWS services and official citizen fee rules.', te: 'రెవెన్యూ శాఖ EWS సేవలు & అధికారిక ఫీజు నిబంధనలు చూడండి.' }
    }
  ],

  'obc-non-creamy-layer-certificate': [
    {
      type: 'act',
      title: { en: 'National Commission for Backward Classes (NCBC) Act, 1993 & Central DoPT OBC-NCL Guidelines', te: 'జాతీయ వెనుకబడిన తరగతుల కమిషన్ (NCBC) చట్టం, 1993 & కేంద్ర DoPT OBC-NCL మార్గదర్శకాలు' },
      citation: { en: 'Act No. 27 of 1993 & DoPT Creamy Layer Rules (₹8 Lakh Non-Salary/Non-Agri Limit)', te: '1993 చట్టం నం. 27 & DoPT క్రీమీ లేయర్ నియమాలు (₹8 లక్షల జీతేతర/వ్యవసాయేతర పరిమితి)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=National+Commission+for+Backward+Classes+Act+1993',
      verify: { en: 'Verify the statutory basis for the Central List of OBCs (Telangana sub-caste inclusions) alongside Central DoPT Creamy Layer exclusion rules for salary and agricultural income.', te: 'తెలంగాణ కేంద్ర OBC జాబితా చట్టబద్ధత & జీతం, వ్యవసాయ ఆదాయ మినహాయింపు నియమాలను ఇక్కడ పరిశీలించండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Central OBC Non-Creamy Layer (NCL) Application Form', te: 'TG మీసేవ — సెంట్రల్ OBC నాన్-క్రీమీ లేయర్ దరఖాస్తు ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the official Central Government OBC-NCL application form and parent income declaration format.', te: 'సెంట్రల్ OBC-NCL ఫారమ్ & తల్లిదండ్రుల ఆదాయ డిక్లరేషన్ ఫార్మాట్ డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Track OBC-NCL Verification & Status', te: 'TG మీసేవ — OBC-NCL విచారణ & స్థితి తనిఖీ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track Tahsildar digital approval and verify Central OBC Resolution Number entries.', te: 'తహసీల్దార్ డిజిటల్ ఆమోదం & సెంట్రల్ OBC రెజల్యూషన్ నంబర్ సరిచూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Access Telangana Revenue OBC certificate services online.', te: 'తెలంగాణ రెవెన్యూ OBC ధృవపత్ర సేవలను ఆన్‌లైన్‌లో పొందండి.' }
    }
  ],

  'residence-local-candidate-certificate': [
    {
      type: 'act',
      title: { en: 'Telangana Public Employment (Presidential Order) & Revenue Residence Certificate G.O.s', te: 'తెలంగాణ ప్రభుత్వ ఉద్యోగాల రాష్ట్రపతి ఉత్తర్వు & రెవెన్యూ నివాస ధృవపత్ర G.O.లు' },
      citation: { en: 'Art. 371-D Presidential Order, 1975 & 2018 Multi-Zonal Order · Revenue Dept. G.O.s (GOIR)', te: 'ఆర్టికల్ 371-D రాష్ట్రపతి ఉత్తర్వు, 1975 & 2018 మల్టీ-జోనల్ ఉత్తర్వు · రెవెన్యూ G.O.లు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify 4-year (admissions) and 7-year (state jobs, Classes 1–7) local candidate residence rules and Tahsildar MeeSeva Residence Certificate G.O.s on Telangana GOIR.', te: '4 ఏళ్ల (అడ్మిషన్లు) & 7 ఏళ్ల (ఉద్యోగాలు, 1–7 తరగతులు) స్థానికత నియమాలు & తహసీల్దార్ నివాస ధృవపత్ర G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Residence / Local Candidate Certificate Form', te: 'TG మీసేవ — నివాస / లోకల్ క్యాండిడేట్ ధృవపత్రం ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the official Residence Certificate form for 4-year / 7-year Presidential Order local status.', te: '4 ఏళ్లు / 7 ఏళ్ల స్థానికత ధృవీకరణ కోసం అధికారిక రెసిడెన్స్ ఫారమ్ డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — 7-Day SLA Status & Certificate Verification', te: 'TG మీసేవ — 7 రోజుల గడువు స్థితి & వెరిఫికేషన్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track your Residence Certificate application status and validate digital signature.', te: 'రెసిడెన్స్ సర్టిఫికెట్ దరఖాస్తు స్థితి & డిజిటల్ సంతకం తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Official Revenue citizen portal for Residence Certificate submissions.', te: 'నివాస ధృవపత్ర దరఖాస్తుల కోసం అధికారిక సిటిజన్ పోర్టల్.' }
    }
  ],

  'no-earning-member-certificate': [
    {
      type: 'act',
      title: { en: 'Telangana Revenue & GAD G.O.s — No Earning Member Certificate & Compassionate Appointments', te: 'తెలంగాణ రెవెన్యూ & GAD G.O.లు — నో ఎర్నింగ్ మెంబర్ సర్టిఫికెట్ & కారుణ్య నియామకాలు' },
      citation: { en: 'Telangana Revenue & GAD Compassionate Appointment G.O.s (GOIR) · 1-Year Claim Window', te: 'తెలంగాణ రెవెన్యూ & GAD కారుణ్య నియామక G.O.లు (GOIR) · 1 ఏడాది దరఖాస్తు గడువు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana GOIR for compassionate appointment eligibility rules, mandatory VRO/RI enquiry norms, and MeeSeva No Earning Member Certificate guidelines.', te: 'కారుణ్య నియామక అర్హత నియమాలు, VRO/RI విచారణ & నో ఎర్నింగ్ మెంబర్ ధృవపత్ర G.O.లను GOIR లో తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — No Earning Member Certificate Application Form', te: 'TG మీసేవ — నో ఎర్నింగ్ మెంబర్ సర్టిఫికెట్ దరఖాస్తు ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the official Revenue No Earning Member Certificate form and required bereavement attachments.', te: 'అధికారిక నో ఎర్నింగ్ మెంబర్ ఫారమ్ & అవసరమైన పత్రాల జాబితా డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Track Tahsildar Enquiry & Approval Status', te: 'TG మీసేవ — తహసీల్దార్ విచారణ & ఆమోదం స్థితి' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Monitor VRO/RI enquiry completion and Tahsildar digital approval status online.', te: 'VRO/RI విచారణ & తహసీల్దార్ డిజిటల్ ఆమోదం స్థితిని ఆన్‌లైన్‌లో చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Verify official ₹80 Category-B statutory fee and Revenue service workflow.', te: '₹80 కేటగిరీ-B అధికారిక ఫీజు & రెవెన్యూ సేవా వివరాలు పరిశీలించండి.' }
    }
  ],

  'gap-certificate-meeseva': [
    {
      type: 'act',
      title: { en: 'Telangana Revenue Department — MeeSeva Educational Gap Certificate Guidelines', te: 'తెలంగాణ రెవెన్యూ శాఖ — మీసేవ విద్యా గ్యాప్ సర్టిఫికెట్ మార్గదర్శకాలు' },
      citation: { en: 'Telangana Revenue Dept. MeeSeva Certificate G.O.s (GOIR) · ₹80 Cap & 7–15 Day SLA', te: 'తెలంగాణ రెవెన్యూ శాఖ మీసేవ ధృవపత్ర G.O.లు (GOIR) · ₹80 ఫీజు & 7–15 రోజుల గడువు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Revenue Department MeeSeva fee caps, affidavit verification requirements, and Tahsildar SLA rules for Educational Gap Certificates used in ePASS and state admissions.', te: 'ePASS & రాష్ట్ర అడ్మిషన్లకు అవసరమైన గ్యాప్ సర్టిఫికెట్ మీసేవ ఫీజులు, అఫిడవిట్ నిబంధనలు & గడువులను GOIR లో చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Educational Gap Certificate Application Form', te: 'TG మీసేవ — విద్యా గ్యాప్ సర్టిఫికెట్ దరఖాస్తు ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the Revenue Gap Certificate form and checklist (notarized affidavit + last TC) for DOST/EAPCET/ePASS.', te: 'DOST/EAPCET/ePASS కోసం గ్యాప్ సర్టిఫికెట్ ఫారమ్ & చెక్‌లిస్ట్ డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Live Status & Digital Verification', te: 'TG మీసేవ — దరఖాస్తు స్థితి & డిజిటల్ వెరిఫికేషన్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track Tahsildar approval of your Educational Gap Certificate and download barcoded verification.', te: 'గ్యాప్ సర్టిఫికెట్ తహసీల్దార్ ఆమోదం స్థితిని ట్రాక్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal', te: 'TG మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Official Telangana portal for Revenue educational certificate services.', te: 'రెవెన్యూ విద్యా ధృవపత్ర సేవల కోసం తెలంగాణ అధికారిక పోర్టల్.' }
    }
  ],

  'agricultural-income-certificate': [
    {
      type: 'act',
      title: { en: 'Telangana Revenue Department — Agricultural Income Certificate & Bhu Bharati Record G.O.s', te: 'తెలంగాణ రెవెన్యూ శాఖ — వ్యవసాయ ఆదాయ ధృవపత్రం & భూ భారతి రికార్డు G.O.లు' },
      citation: { en: 'Telangana Revenue Dept. MeeSeva Certificate G.O.s (GOIR) · Bhu Bharati Passbook Basis', te: 'తెలంగాణ రెవెన్యూ శాఖ మీసేవ G.O.లు (GOIR) · భూ భారతి పాస్‌బుక్ ఆధారం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana GOIR (Revenue Dept.) for Agricultural Income Certificate assessment rules, ₹80 MeeSeva Category-B fee cap, and 7-day Tahsildar verification SLA.', te: 'వ్యవసాయ ఆదాయ అంచనా నియమాలు, ₹80 మీసేవ ఫీజు పరిమితి & 7 రోజుల తహసీల్దార్ గడువు G.O.లను GOIR లో పరిశీలించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana — Land Details, Passbook & Pahani Check', te: 'భూ భారతి తెలంగాణ — భూమి వివరాలు, పాస్‌బుక్ & పహాణీ తనిఖీ' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Verify official Survey Numbers, Khata Number, and wet/dry land extent required to certify farm income.', te: 'వ్యవసాయ ఆదాయ ధృవీకరణకు అవసరమైన సర్వే నంబర్లు, ఖాతా & భూమి విస్తీర్ణం తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Agricultural Income Certificate Application Form', te: 'TG మీసేవ — వ్యవసాయ ఆదాయ ధృవపత్రం ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the official Agricultural Income Certificate form and ₹80 fee details for KCC/crop loans.', te: 'KCC/పంట రుణాల కోసం వ్యవసాయ ఆదాయ ధృవపత్రం ఫారమ్ & ₹80 ఫీజు వివరాలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Application Status Tracking', te: 'TG మీసేవ — దరఖాస్తు స్థితి తనిఖీ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track your 7-day Tahsildar Agricultural Income Certificate approval online.', te: '7 రోజుల తహసీల్దార్ వ్యవసాయ ఆదాయ పత్రం స్థితి ట్రాక్ చేయండి.' }
    }
  ],

  'birth-certificate-registration': [
    {
      type: 'act',
      title: { en: 'Registration of Births and Deaths Act, 1969 (as amended in 2023)', te: 'జనన మరియు మరణాల నమోదు చట్టం, 1969 (2023 సవరణ ప్రకారం)' },
      citation: { en: 'Act No. 18 of 1969 · Sec. 8, 12, 13 & 14 (Free 21-Day Reg, Name Addition & Late RDO Order)', te: '1969 చట్టం నం. 18 · సెక్షన్ 8, 12, 13 & 14 (21 రోజుల్లో ఉచిత నమోదు, పేరు చేర్పు & RDO ఆలస్య ఉత్తర్వు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1627',
      verify: { en: 'Verify Sec. 12 (free extract within 21 days), Sec. 13(3) (RDO/Magistrate order for births delayed over 1 year), and Sec. 14 (child name inclusion rules).', te: 'సెక్షన్ 12 (21 రోజుల్లో ఉచిత పత్రం), సెక్షన్ 13(3) (ఏడాది దాటిన నమోదుకు RDO ఉత్తర్వు) & సెక్షన్ 14 (బిడ్డ పేరు చేర్పు) ఇక్కడ చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC — Birth & Death Registration & Child Name Inclusion Portal', te: 'GHMC — జనన & మరణ నమోదు & బిడ్డ పేరు చేర్పు పోర్టల్' },
      url: 'https://bnd.ghmc.gov.in',
      verify: { en: 'Search Greater Hyderabad hospital birth records, download free 21-day certificates, and apply for child name addition.', te: 'GHMC ఆసుపత్రి జనన రికార్డులు శోధించి, ఉచిత పత్రం డౌన్‌లోడ్ & బిడ్డ పేరు చేర్పు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Unified Birth & Death Portal (UBD — All Municipalities)', te: 'తెలంగాణ యూనిఫైడ్ బర్త్ & డెత్ (UBD — అన్ని మున్సిపాలిటీలు)' },
      url: 'https://ubd.telangana.gov.in',
      verify: { en: 'Search and verify statewide municipal birth registrations across Telangana outside GHMC.', te: 'GHMC వెలుపలి తెలంగాణ మున్సిపాలిటీల జనన రికార్డులు తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePanchayat — Rural Birth Registration Portal', te: 'తెలంగాణ ఇ-పంచాయత్ — గ్రామీణ జనన నమోదు పోర్టల్' },
      url: 'https://epanchayat.telangana.gov.in',
      verify: { en: 'Access Gram Panchayat civil birth registration services and rural birth certificates.', te: 'గ్రామ పంచాయతీ జనన నమోదు & సర్టిఫికెట్ సేవలను పొందండి.' }
    }
  ],

  'death-certificate-registration': [
    {
      type: 'act',
      title: { en: 'Registration of Births and Deaths Act, 1969 (as amended in 2023)', te: 'జనన మరియు మరణాల నమోదు చట్టం, 1969 (2023 సవరణ ప్రకారం)' },
      citation: { en: 'Act No. 18 of 1969 · Sec. 8, 10, 12 & 13(3) (MCCD Form 4/4A, Free 21-Day Reg & RDO Order)', te: '1969 చట్టం నం. 18 · సెక్షన్ 8, 10, 12 & 13(3) (ఫారమ్ 4/4A, 21 రోజుల్లో ఉచిత నమోదు & RDO ఉత్తర్వు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1627',
      verify: { en: 'Verify statutory duty to report hospital/home deaths within 21 days (Sec. 8), Medical Certification of Cause of Death (Sec. 10), and delayed registration beyond 1 year (Sec. 13(3)).', te: '21 రోజుల్లో మరణ నమోదు (సెక్షన్ 8), వైద్య మరణ కారణ ధృవీకరణ (సెక్షన్ 10) & ఏడాది దాటిన ఆలస్య నమోదు (సెక్షన్ 13(3)) నిబంధనలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC — Birth & Death Registration Portal (Hyderabad Limits)', te: 'GHMC — మరణ నమోదు & ధృవపత్రం పోర్టల్' },
      url: 'https://bnd.ghmc.gov.in',
      verify: { en: 'Verify hospital Form 4 MCCD death uploads and download digitally signed GHMC Death Certificates.', te: 'ఆసుపత్రి ఫారమ్ 4 నమోదు & డిజిటల్ GHMC మరణ ధృవపత్రం డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Unified Birth & Death (UBD) Portal', te: 'తెలంగాణ యూనిఫైడ్ బర్త్ & డెత్ (UBD) పోర్టల్' },
      url: 'https://ubd.telangana.gov.in',
      verify: { en: 'Search and track municipal death registrations across Telangana districts.', te: 'తెలంగాణ జిల్లాల్లోని మున్సిపల్ మరణ నమోదు వివరాలను తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Late Registration of Death (RDO Order >1 Year)', te: 'TG మీసేవ — ఆలస్య మరణ నమోదు (ఏడాది దాటిన RDO ఉత్తర్వు)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the Late Registration of Death & Non-Availability Certificate (NAC) application forms.', te: 'ఆలస్య మరణ నమోదు & NAC దరఖాస్తు ఫారాలు డౌన్‌లోడ్ చేసుకోండి.' }
    }
  ],

  'family-member-certificate': [
    {
      type: 'act',
      title: { en: 'Telangana Revenue Department — Family Member Certificate G.O.s (Tahsildar Scope)', te: 'తెలంగాణ రెవెన్యూ శాఖ — ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ G.O.లు (తహసీల్దార్ పరిధి)' },
      citation: { en: 'Telangana Revenue Dept. Family Member Certificate G.O.s (GOIR) · 15-Day SLA & ₹80 Cap', te: 'తెలంగాణ రెవెన్యూ శాఖ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ G.O.లు (GOIR) · 15 రోజుల గడువు & ₹80 ఫీజు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Revenue Department G.O.s defining Tahsildar authority to issue Family Member Certificates for government benefits, pensions, and undisputed land succession.', te: 'ప్రభుత్వ ప్రయోజనాలు, పెన్షన్ & వివాదం లేని భూ విరాసత్‌కు ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ జారీ పరిధిని తెలిపే రెవెన్యూ G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Family Member Certificate Application Form', te: 'TG మీసేవ — ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ దరఖాస్తు ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the official Tahsildar Family Member Certificate application form and required family-tree affidavit rules.', te: 'తహసీల్దార్ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ ఫారమ్ & అఫిడవిట్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — 15-Day Approval Tracking & Certificate Verification', te: 'TG మీసేవ — 15 రోజుల ఆమోదం స్థితి & వెరిఫికేషన్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track VRO/RI enquiry progress and verify digitally signed Family Member Certificates.', te: 'VRO/RI విచారణ & డిజిటల్ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ స్థితి తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana — Using Family Member Cert for Land Virasath', te: 'భూ భారతి తెలంగాణ — విరాసత్ కోసం ఫ్యామిలీ మెంబర్ పత్రం' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Check agricultural land succession requirements accepting Tahsildar Family Member Certificates.', te: 'వ్యవసాయ భూమి విరాసత్‌లో ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ వినియోగం చూడండి.' }
    }
  ],

  'civil-court-succession-certificate': [
    {
      type: 'act',
      title: { en: 'Indian Succession Act, 1925 — Part X (Succession Certificates)', te: 'భారతీయ వారసత్వ చట్టం, 1925 — పార్ట్ X (సక్సెషన్ సర్టిఫికెట్లు)' },
      citation: { en: 'Act No. 39 of 1925 · Part X, Sections 370–390 (Civil Court Jurisdiction for Debts & Securities)', te: '1925 చట్టం నం. 39 · పార్ట్ X, సెక్షన్లు 370–390 (బ్యాంకు/షేర్లపై సివిల్ కోర్టు అధికారం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Indian+Succession+Act+1925',
      verify: { en: 'Verify Sec. 371–373 Civil Court jurisdiction, Sec. 372 petition contents, public notice/objection hearing, and court-fee stamp rules for bank deposits and shares.', te: 'బ్యాంకు డిపాజిట్లు & షేర్ల కోసం సెక్షన్ 371–373 సివిల్ కోర్టు అధికారం, సెక్షన్ 372 పిటిషన్ & బహిరంగ ప్రకటన నియమాలను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Legal Services Authority (TSLSA — Free Legal Aid)', te: 'తెలంగాణ రాష్ట్ర న్యాయ సేవాధికార సంస్థ (TSLSA — ఉచిత న్యాయ సాయం)' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Request a free panel advocate via TSLSA (15100) for eligible families filing a Civil Court Succession Petition under Sec 372.', te: 'సెక్షన్ 372 సక్సెషన్ పిటిషన్ కోసం అర్హులైన కుటుంబాలు TSLSA (15100) ద్వారా ఉచిత న్యాయవాదిని పొందండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Family Member Certificate (Supporting Revenue Record)', te: 'TG మీసేవ — ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ (సహాయక రెవెన్యూ ఆధారం)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain supporting Revenue Family Member record to attach alongside your Civil Court Succession OP.', te: 'సివిల్ కోర్టు సక్సెషన్ పిటిషన్‌కు జత చేసే ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ ఫారమ్ పొందండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC Birth & Death Portal — Certified Death Record', te: 'GHMC జనన & మరణ పోర్టల్ — అధికారిక మరణ పత్రం' },
      url: 'https://bnd.ghmc.gov.in',
      verify: { en: 'Download the mandatory statutory Death Certificate required as Exhibit-1 in every Succession Petition.', te: 'సక్సెషన్ పిటిషన్‌లో తప్పనిసరిగా జత చేయాల్సిన అధికారిక మరణ ధృవపత్రం పొందండి.' }
    }
  ],

  'land-virasath-succession': [
    {
      type: 'act',
      title: { en: 'Telangana Bhu Bharati (Record of Rights in Land) Act, 2025 & Succession Laws', te: 'తెలంగాణ భూ భారతి (భూ హక్కుల రికార్డు) చట్టం, 2025 & వారసత్వ చట్టాలు' },
      citation: { en: 'Telangana Bhu Bharati Act, 2025 (Official Gazette) & Hindu/Indian Succession Laws · ₹0 Stamp Duty', te: 'తెలంగాణ భూ భారతి చట్టం, 2025 (అధికారిక గెజిట్) & వారసత్వ చట్టాలు · ₹0 స్టాంప్ డ్యూటీ' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana Official Gazette notifications for Bhu Bharati Act 2025 agricultural succession (Virasath), Tahsildar mutation enquiry, equal Class-I heir consent, and appeal remedies.', te: 'భూ భారతి చట్టం 2025 వ్యవసాయ భూమి విరాసత్, తహసీల్దార్ మ్యుటేషన్ విచారణ & అప్పీల్ హక్కుల గెజిట్ నోటిఫికేషన్లను ఇక్కడ తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana — Succession (Virasath) & Mutation Portal', te: 'భూ భారతి తెలంగాణ — వారసత్వ బదిలీ (విరాసత్) & మ్యుటేషన్ పోర్టల్' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Submit agricultural land Virasath applications, pay mutation/passbook fees (₹0 stamp duty), and book Tahsildar slots.', te: 'వ్యవసాయ భూమి విరాసత్ దరఖాస్తు, మ్యుటేషన్ చలాన్ (₹0 స్టాంప్ డ్యూటీ) & స్లాట్ బుకింగ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Family Member Certificate Form (Virasath Prerequisite)', te: 'TG మీసేవ — ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ (విరాసత్ ముందస్తు పత్రం)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Apply for the Tahsildar Family Member Certificate required before booking a Bhu Bharati Virasath slot.', te: 'భూ భారతి విరాసత్ స్లాట్ ముందు అవసరమైన ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ కోసం దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Unified Birth & Death (UBD) — Official Death Certificate', te: 'తెలంగాణ UBD పోర్టల్ — అధికారిక మరణ ధృవపత్రం' },
      url: 'https://ubd.telangana.gov.in',
      verify: { en: 'Verify and download the deceased pattadar’s Death Certificate required for Bhu Bharati succession.', te: 'విరాసత్‌కు తప్పనిసరి అయిన పట్టాదార్ మరణ ధృవపత్రాన్ని డౌన్‌లోడ్ చేయండి.' }
    }
  ],

  'passport-police-verification': [
    {
      type: 'act',
      title: { en: 'The Passports Act, 1967 & Passports Rules, 1980', te: 'పాస్‌పోర్ట్ చట్టం, 1967 & పాస్‌పోర్ట్ నియమాలు, 1980' },
      citation: { en: 'Act No. 15 of 1967 · Sec. 5, 6 & 10 (Police Verification, Tatkaal Post-Check & Impounding)', te: '1967 చట్టం నం. 15 · సెక్షన్ 5, 6 & 10 (పోలీస్ వెరిఫికేషన్, తత్కాల్ పోస్ట్-చెక్ & జప్తు నియమాలు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Passports+Act+1967',
      verify: { en: 'Verify statutory grounds for passport enquiry (Sec. 5), refusal (Sec. 6), and impounding/revocation on adverse post-verification reports (Sec. 10).', te: 'పాస్‌పోర్ట్ విచారణ (సెక్షన్ 5), తిరస్కరణ (సెక్షన్ 6) & అడ్వర్స్ రిపోర్ట్‌పై పాస్‌పోర్ట్ నిలిపివేత (సెక్షన్ 10) నిబంధనలను తనిఖీ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'Passport Seva (MEA) — Live File & Police Verification Status', te: 'పాస్‌పోర్ట్ సేవ (MEA) — ఫైల్ & పోలీస్ వెరిఫికేషన్ స్థితి' },
      url: 'https://www.passportindia.gov.in',
      verify: { en: 'Track mPassport police verification progress, Tatkaal post-verification status, and RPO Hyderabad instructions.', te: 'mPassport పోలీస్ వెరిఫికేషన్ స్థితి, తత్కాల్ నియమాలు & RPO సూచనలు తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Police — Citizen Login & Verification Tracking', te: 'తెలంగాణ రాష్ట్ర పోలీస్ — సిటిజన్ లాగిన్ & వెరిఫికేషన్ ట్రాకింగ్' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Check local police verification status or escalate delayed passport verification files.', te: 'స్థానిక పోలీస్ వెరిఫికేషన్ స్థితిని చూడండి లేదా ఆలస్యంపై ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Citizen Services', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye పౌర సేవలు' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hyderabad City Police citizen portal for passport verification assistance and citizen feedback.', te: 'పాస్‌పోర్ట్ వెరిఫికేషన్ సహాయం కోసం హైదరాబాద్ పోలీస్ Hawk Eye పోర్టల్.' }
    }
  ],

  'police-clearance-certificate-pcc': [
    {
      type: 'act',
      title: { en: 'The Passports Act, 1967 & Passports Rules, 1980 (MEA Police Clearance Certificate)', te: 'పాస్‌పోర్ట్ చట్టం, 1967 & పాస్‌పోర్ట్ నియమాలు, 1980 (MEA పోలీస్ క్లియరెన్స్ సర్టిఫికెట్)' },
      citation: { en: 'Act No. 15 of 1967 · Schedule III & MEA PCC Rules (₹500 Fee · Overseas Immigration Clearance)', te: '1967 చట్టం నం. 15 · షెడ్యూల్ III & MEA PCC నియమాలు (₹500 ఫీజు · విదేశీ ఇమ్మిగ్రేషన్ క్లియరెన్స్)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Passports+Act+1967',
      verify: { en: 'Verify statutory Passport Rules governing MEA Regional Passport Office Police Clearance Certificates (₹500 fee) required for foreign visas, PR, and emigration.', te: 'విదేశీ వీసాలు, PR & ఇమ్మిగ్రేషన్ కోసం RPO జారీ చేసే ₹500 MEA PCC చట్టబద్ధ నియమాలను ఇక్కడ పరిశీలించండి.' }
    },
    {
      type: 'national',
      title: { en: 'Passport Seva (MEA) — Apply for Overseas Visa / Immigration PCC', te: 'పాస్‌పోర్ట్ సేవ (MEA) — విదేశీ వీసా / ఇమ్మిగ్రేషన్ PCC దరఖాస్తు' },
      url: 'https://www.passportindia.gov.in',
      verify: { en: 'Official portal to apply for MEA Regional Passport Office PCC (₹500) accepted by foreign embassies.', te: 'విదేశీ ఎంబసీలు అంగీకరించే MEA పాస్‌పోర్ట్ ఆఫీస్ PCC (₹500) కోసం అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Police — Citizen Portal (Domestic Employment PCC)', te: 'తెలంగాణ పోలీస్ — సిటిజన్ పోర్టల్ (దేశీయ ఉద్యోగ PCC)' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Apply online for Telangana Police Clearance / Character Verification for domestic jobs and licensing.', te: 'దేశీయ ఉద్యోగాలు & క్యారెక్టర్ వెరిఫికేషన్ కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Police Clearance & Verification Services', te: 'TG మీసేవ — పోలీస్ క్లియరెన్స్ & వెరిఫికేషన్ సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Check MeeSeva kiosk availability and status for state Police Verification certificates.', te: 'రాష్ట్ర పోలీస్ వెరిఫికేషన్ సర్టిఫికెట్ మీసేవ స్థితిని తనిఖీ చేయండి.' }
    }
  ],

  'lost-document-police-report': [
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Non-Cognizable Reports & e-Citizen Services', te: 'భారతీయ నాగరిక్ సురక్ష సంహిత (BNSS), 2023 — నాన్-కాగ్నిజబుల్ నివేదికలు & ఇ-సిటిజన్ సేవలు' },
      citation: { en: 'Act No. 46 of 2023 · Sec. 173 (FIR for Theft) & Sec. 174 (Non-Cognizable Lost Article Reports)', te: '2023 చట్టం నం. 46 · సెక్షన్ 173 (దొంగతనంపై FIR) & సెక్షన్ 174 (పోయిన పత్రాల నాన్-కాగ్నిజబుల్ నివేదిక)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Verify the legal distinction between a non-cognizable Lost Document/Article Report (Sec. 174) for misplaced items and a mandatory cognizable FIR/Zero FIR (Sec. 173) for stolen property.', te: 'పోగొట్టుకున్న పత్రాల నాన్-కాగ్నిజబుల్ నివేదిక (సెక్షన్ 174) మరియు దొంగిలించబడిన వస్తువులపై FIR/జీరో FIR (సెక్షన్ 173) మధ్య చట్టపరమైన తేడాను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Police — Free Online Lost Document Report', te: 'తెలంగాణ పోలీస్ — ఉచిత ఆన్‌లైన్ పోయిన పత్రాల నివేదిక' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'File a free non-cognizable Lost Document / Mobile Phone report online without visiting a police station.', te: 'స్టేషన్‌కు వెళ్లకుండానే ఉచితంగా ఆన్‌లైన్ పోయిన పత్రాలు / మొబైల్ నివేదిక దాఖలు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Lost Article Reporting', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye పోయిన వస్తువుల నివేదిక' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hyderabad City Police Hawk Eye portal for digital lost document and lost mobile reporting.', te: 'డిజిటల్ లాస్ట్ డాక్యుమెంట్ & ఫోన్ రిపోర్ట్ కోసం హైదరాబాద్ పోలీస్ Hawk Eye పేజీ.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Police Lost Document Application Form (₹62)', te: 'TG మీసేవ — పోలీస్ లాస్ట్ డాక్యుమెంట్ దరఖాస్తు ఫారమ్ (₹62)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the MeeSeva Lost Document form for QR-verified PDF certificates accepted by RTA, Boards, and Passport Seva.', te: 'RTA, బోర్డులు & పాస్‌పోర్ట్ సేవ కోసం QR-వెరిఫైడ్ మీసేవ లాస్ట్ డాక్యుమెంట్ ఫారమ్ పొందండి.' }
    }
  ]
};
