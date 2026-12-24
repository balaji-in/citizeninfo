// Dedicated Single-Topic Guides: Fire Safety, Food Safety, Drug Control, Clinics,
// Community/Caste/Income/EWS, Birth & Death, Death & Legal Heir (Virasath),
// e-Gazette Name Change, Passport/PCC/Lost Docs, Police FIR & Free Legal Aid.

export const SAFETY_CERT_GUIDES = [
  {
    id: 'fire-safety-noc',
    category: 'justice-police',
    subcategoryId: 'fire-safety',
    subcategory: { en: 'Fire Services & Building Fire NOC', te: 'అగ్నిమాపక సేవలు & భవన ఫైర్ NOC' },
    deptId: 'home',
    officeType: 'praja-palana',
    checklistId: 'fire-noc',
    lastEdited: '23 December 2026',
    title: { en: 'Fire Safety, Building Fire NOC & Firecracker Licences', te: 'అగ్నిమాపక భద్రత, భవన ఫైర్ NOC & బాణసంచా లైసెన్సులు' },
    summary: {
      en: 'When a building in Telangana legally needs a Fire Services NOC (Provisional & Final Occupancy NOC), annual renewal rules, fire safety inspections for schools/hospitals/apartments, and 101 fire emergency response.',
      te: 'తెలంగాణలో ఏ భవనాలకు ఫైర్ NOC తప్పనిసరి (ప్రొవిజనల్ & ఫైనల్ ఆక్యుపెన్సీ NOC), రెన్యువల్ నియమాలు, స్కూళ్లు/ఆసుపత్రులు/అపార్ట్‌మెంట్ల భద్రత మరియు 101 అత్యవసర సేవలు.'
    },
    facts: {
      en: [
        { label: 'Fire Emergency', value: '101 / 112 (24×7 Statewide)' },
        { label: 'Residential Height', value: 'Mandatory ≥ 18 metres' },
        { label: 'Commercial / Public', value: 'Mandatory > 15m (or >500 sq.m halls)' },
        { label: 'Official Portal', value: 'fire.telangana.gov.in / TG-bPASS' }
      ],
      te: [
        { label: 'ఫైర్ అత్యవసరం', value: '101 / 112 (24×7)' },
        { label: 'నివాస భవనాలు', value: '18 మీటర్లు & పైబడిన వాటికి తప్పనిసరి' },
        { label: 'వాణిజ్య / స్కూళ్లు', value: '15మీ దాటిన లేదా >500 చ.మీ భవనాలకు' },
        { label: 'అధికారిక పోర్టల్', value: 'fire.telangana.gov.in / TG-bPASS' }
      ]
    },
    ratesTable: {
      headers: { en: ['Building / Category', 'Fire NOC Threshold (TG Fire Service Act 1999)', 'Validity / Renewal'], te: ['భవన విభాగం', 'ఫైర్ NOC తప్పనిసరి పరిమితి', 'కాలపరిమితి / రెన్యువల్'] },
      rows: {
        en: [
          ['Residential High-Rise Apartments', 'Height ≥ 18 metres', 'Renewal every 5 years (self-audit annual)'],
          ['Commercial / Business / Hotels', 'Height > 15 metres', 'Renewal every 1–3 years per occupancy'],
          ['Schools, Colleges, Hospitals, Function Halls', 'Height ≥ 6m OR built-up area > 500 sq.m', 'Mandatory before school/hospital recognition'],
          ['Temporary Firecracker Stalls / Pandals', 'All temporary public enclosures / stalls', 'Event-specific temporary Fire NOC']
        ],
        te: [
          ['నివాస బహుళ అంతస్తుల అపార్ట్‌మెంట్లు', 'ఎత్తు ≥ 18 మీటర్లు', 'ప్రతి 5 ఏళ్లకు రెన్యువల్'],
          ['వాణిజ్య భవనాలు / హోటళ్లు', 'ఎత్తు > 15 మీటర్లు', 'ప్రతి 1–3 ఏళ్లకు రెన్యువల్'],
          ['పాఠశాలలు, ఆసుపత్రులు, ఫంక్షన్ హాళ్లు', 'ఎత్తు ≥ 6మీ లేదా > 500 చ.మీ', 'గుర్తింపు/అనుమతికి ముందు తప్పనిసరి'],
          ['తాత్కాలిక బాణసంచా దుకాణాలు / పండల్స్', 'అన్ని తాత్కాలిక స్టాళ్లకు', 'ఉత్సవ కాలానికి తాత్కాలిక NOC']
        ]
      }
    },
    eligibility: {
      en: [
        'Two-Stage Fire NOC: Builders and institutions must obtain (1) a Provisional Fire NOC before construction (integrated with TG-bPASS / TG-iPASS), and (2) a Final Occupancy Fire NOC after installing hydrants, sprinklers, smoke detectors, refuge areas, and staircases.',
        'RWA & Apartment Safety Right: Apartment RWAs should insist on the builder’s valid Final Occupancy Fire NOC before accepting society handover and must keep fire pumps, terrace water tanks, and hose reels working year-round.',
        'Reporting Unsafe Buildings: Citizens can report blocked fire exits, locked staircases, or unapproved commercial basements in schools, hostels, or apartments to Telangana Disaster Response & Fire Services or GHMC Enforcement.'
      ],
      te: [
        'రెండు దశల ఫైర్ NOC: నిర్మాణానికి ముందు ప్రొవిజనల్ ఫైర్ NOC (TG-bPASS / TG-iPASS ద్వారా) మరియు నిర్మాణం తర్వాత ఫైనల్ ఆక్యుపెన్సీ ఫైర్ NOC తప్పనిసరి.',
        'RWA & అపార్ట్‌మెంట్ భద్రత: బిల్డర్ నుండి అసోసియేషన్ స్వాధీనం చేసుకునేటప్పుడు ఫైనల్ ఫైర్ NOC తప్పక తనిఖీ చేయాలి మరియు అగ్నిమాపక పరికరాలు పనిచేసేలా చూడాలి.',
        'సురక్షితం కాని భవనాలపై ఫిర్యాదు: స్కూళ్లు, హాస్టళ్లు లేదా అపార్ట్‌మెంట్లలో ఫైర్ ఎగ్జిట్లు మూసివేసినా 101 / ఫైర్ శాఖ లేదా GHMC కు ఫిర్యాదు చేయవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For new buildings or industrial units: Submit your architectural fire-safety drawings through TG-bPASS (tgbpass.telangana.gov.in) or TG-iPASS (ipass.telangana.gov.in), which routes directly to Telangana Fire Services.',
        'For standalone renewals, school/hospital Fire NOCs, or temporary firecracker stall permits: Log in at fire.telangana.gov.in, upload sanctioned drawings, equipment invoices, and inspection photos, and pay the statutory fee online.',
        'A District Fire Officer (DFO) / Regional Fire Officer conducts physical equipment testing (hydrant pressure, alarms, open setbacks) before issuing the digitally signed Fire NOC.',
        'In any fire, LPG leak, or building collapse emergency, dial 101 or 112 immediately.'
      ],
      te: [
        'కొత్త భవనాలు లేదా పరిశ్రమల కోసం TG-bPASS లేదా TG-iPASS ద్వారా ఫైర్ డ్రాయింగ్లు సమర్పించండి.',
        'రెన్యువల్, స్కూల్/ఆసుపత్రి NOC లేదా తాత్కాలిక బాణసంచా స్టాల్ కోసం fire.telangana.gov.in లో ఆన్‌లైన్‌లో దరఖాస్తు చేసి ఫీజు చెల్లించండి.',
        'జిల్లా ఫైర్ ఆఫీసర్ (DFO) భౌతిక తనిఖీ చేసి డిజిటల్ ఫైర్ NOC జారీ చేస్తారు.',
        'అగ్ని ప్రమాదం లేదా గ్యాస్ లీక్ జరిగితే వెంటనే 101 లేదా 112కు కాల్ చేయండి.'
      ]
    },
    tips: {
      en: 'Every high-rise apartment RWA must keep at least 6–7 metres of unobstructed driveway around the building so Fire Department turntable ladders can reach upper floors in an emergency.',
      te: 'అత్యవసర పరిస్థితుల్లో ఫైర్ ఇంజిన్ తిరగడానికి అపార్ట్‌మెంట్ చుట్టూ డ్రైవ్‌వేలో పార్కింగ్ లేదా అడ్డంకులు లేకుండా చూడాలి.'
    },
    officialLinks: [
      { label: 'Telangana Fire Services (Online NOC Portal)', url: 'https://fire.telangana.gov.in' },
      { label: 'TG-bPASS Integrated Building Approvals', url: 'https://tgbpass.telangana.gov.in' },
      { label: 'TG-iPASS Industrial Clearances', url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx' }
    ],
    related: ['rwa-resident-welfare', 'property-tax-ghmc', 'business-registration']
  },
  {
    id: 'food-safety-fssai',
    category: 'health',
    subcategoryId: 'food-medicine-safety',
    subcategory: { en: 'Food Safety (FSSAI) & Medicine Quality (DCA)', te: 'ఆహార భద్రత (FSSAI) & మందుల నాణ్యత (DCA)' },
    deptId: 'health',
    officeType: 'consumer',
    checklistId: 'food-safety-fssai',
    lastEdited: '23 December 2026',
    title: { en: 'Food Safety (FSSAI): Adulteration Complaints & Food Business Registration', te: 'ఆహార భద్రత (FSSAI): కల్తీ ఆహార ఫిర్యాదులు & ఆహార వ్యాపార లైసెన్స్' },
    summary: {
      en: 'How Telangana citizens can report unhygienic restaurants, stale cloud-kitchen food, expired groceries, or milk/oil adulteration to FSSAI & Telangana Food Safety Task Force—plus FSSAI licence tiers for food businesses.',
      te: 'అపరిశుభ్ర హోటళ్లు, కల్తీ పాలు/నూనెలు, గడువు ముగిసిన ఆహారం లేదా క్లౌడ్ కిచెన్లపై FSSAI & తెలంగాణ ఫుడ్ సేఫ్టీకి ఫిర్యాదు చేయడం మరియు ఆహార వ్యాపారుల లైసెన్స్ విధానం.'
    },
    facts: {
      en: [
        { label: 'Food Safety Helpline', value: '1800-11-2100 (Toll-Free)' },
        { label: 'Consumer Grievance', value: 'foscos.fssai.gov.in/consumergrievance' },
        { label: 'Basic Registration', value: '₹100/yr (Turnover ≤ ₹12 Lakh)' },
        { label: 'State Licence', value: '₹2,000–₹5,000/yr (₹12L – ₹20Cr)' }
      ],
      te: [
        { label: 'ఫుడ్ సేఫ్టీ హెల్ప్‌లైన్', value: '1800-11-2100 (టోల్-ఫ్రీ)' },
        { label: 'ఆన్‌లైన్ ఫిర్యాదు', value: 'foscos.fssai.gov.in/consumergrievance' },
        { label: 'బేసిక్ రిజిస్ట్రేషన్', value: '₹100/సం (టర్నోవర్ ≤ ₹12 లక్షలు)' },
        { label: 'స్టేట్ లైసెన్స్', value: '₹2,000–₹5,000/సం (₹12L–₹20Cr)' }
      ]
    },
    ratesTable: {
      headers: { en: ['FSSAI Tier', 'Annual Turnover', 'Official Statutory Fee'], te: ['FSSAI రకం', 'వార్షిక టర్నోవర్', 'అధికారిక ఫీజు'] },
      rows: {
        en: [
          ['Basic Registration (Form A)', 'Up to ₹12 Lakh (home bakers, small stalls, tiffin centres)', '₹100 / year'],
          ['State Licence (Form B)', '₹12 Lakh to ₹20 Crore (restaurants, hostels, bakeries, caterers)', '₹2,000 – ₹5,000 / year'],
          ['Central Licence (Form B)', 'Above ₹20 Crore / Importers / Multi-state chains', '₹7,500 / year']
        ],
        te: [
          ['బేసిక్ రిజిస్ట్రేషన్ (ఫారమ్ A)', '₹12 లక్షల లోపు (టిఫిన్ సెంటర్లు, హోమ్ బేకర్లు)', '₹100 / సంవత్సరం'],
          ['స్టేట్ లైసెన్స్ (ఫారమ్ B)', '₹12 లక్షలు – ₹20 కోట్లు (రెస్టారెంట్లు, హాస్టళ్లు)', '₹2,000 – ₹5,000 / సంవత్సరం'],
          ['సెంట్రల్ లైసెన్స్ (ఫారమ్ B)', '₹20 కోట్ల పైబడి / ఇతర రాష్ట్రాల చైన్లు', '₹7,500 / సంవత్సరం']
        ]
      }
    },
    eligibility: {
      en: [
        'Every Consumer Can Complain: Any citizen can report cockroaches/insects in food, synthetic milk/paneer, expired packaged snacks, missing FSSAI numbers on Swiggy/Zomato cloud kitchens, or unhygienic college/PG hostel messes.',
        'Mandatory Display Rule: Every restaurant, bakery, sweet shop, and food delivery outlet in Telangana must display its 14-digit FSSAI Licence/Registration number on its premises and printed customer bills.',
        'Verify Any Outlet First: Anyone can verify whether a restaurant or packaged brand’s 14-digit FSSAI number is genuine and active directly on the FoSCoS portal.'
      ],
      te: [
        'ప్రతి పౌరుడూ ఫిర్యాదు చేయవచ్చు: ఆహారంలో పురుగులు, కల్తీ పాలు/పనీర్, గడువు ముగిసిన ప్యాకెట్లు లేదా అపరిశుభ్ర హాస్టల్ మెస్సులపై ఎవరైనా ఫిర్యాదు చేయవచ్చు.',
        '14 అంకెల FSSAI నంబర్ తప్పనిసరి: ప్రతి హోటల్, బేకరీ, స్వీట్ షాప్ & క్లౌడ్ కిచెన్ తమ బిల్లులపై మరియు దుకాణంలో 14 అంకెల FSSAI నంబర్ ప్రదర్శించాలి.',
        'లైసెన్స్ తనిఖీ: ఏ ఆహార వ్యాపారం 14 అంకెల నంబర్ అసలైనదో కాదో FoSCoS పోర్టల్‌లో ఎవరైనా తనిఖీ చేయవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For a Food Safety Complaint: Take clear photos/video of the contaminated food, packaging batch/expiry date, and purchase bill (or delivery app invoice).',
        'Submit your complaint directly on FSSAI Food Safety Connect (foscos.fssai.gov.in/consumergrievance), call 1800-11-2100, or message the Commissioner of Food Safety, Telangana / GHMC Food Safety Wing (040-2111 1111 in Hyderabad).',
        'For Food Business Owners applying for FSSAI: Apply directly on foscos.fssai.gov.in (avoid middlemen charging ₹3,000+ for a ₹100 registration) with Aadhaar, premises proof, and kitchen hygiene layout.'
      ],
      te: [
        'ఫిర్యాదు కోసం: కల్తీ ఆహారం, ప్యాకెట్ ఎక్స్‌పైరీ తేదీ మరియు బిల్లు/ఆర్డర్ స్క్రీన్‌షాట్ ఫోటోలు తీయండి.',
        'foscos.fssai.gov.in/consumergrievance లో ఫిర్యాదు నమోదు చేయండి లేదా 1800-11-2100కు కాల్ చేయండి (హైదరాబాద్‌లో GHMC 040-2111 1111).',
        'ఆహార వ్యాపారులు మధ్యవర్తులు లేకుండా నేరుగా foscos.fssai.gov.in లో ₹100/₹2,000 అధికారిక ఫీజుతో దరఖాస్తు చేసుకోవచ్చు.'
      ]
    },
    tips: {
      en: 'Check the 14-digit FSSAI number on food delivery apps before ordering from unfamiliar cloud kitchens—unlicensed kitchens can be reported immediately with an order screenshot.',
      te: 'ఆన్‌లైన్ ఫుడ్ ఆర్డర్ చేసే ముందు ఆ కిచెన్ 14 అంకెల FSSAI నంబర్ ఉందో లేదో తనిఖీ చేయండి.'
    },
    officialLinks: [
      { label: 'FSSAI Online Consumer Grievance Portal', url: 'https://foscos.fssai.gov.in/consumergrievance' },
      { label: 'FoSCoS FSSAI Registration & Licence Verification', url: 'https://foscos.fssai.gov.in/' },
      { label: 'Telangana Health & Food Safety Dept', url: 'https://health.telangana.gov.in' }
    ],
    related: ['drug-quality-dca', 'consumer-rights-telangana', 'business-registration']
  },
  {
    id: 'drug-quality-dca',
    category: 'health',
    subcategoryId: 'food-medicine-safety',
    subcategory: { en: 'Food Safety (FSSAI) & Medicine Quality (DCA)', te: 'ఆహార భద్రత (FSSAI) & మందుల నాణ్యత (DCA)' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Medicine Quality, Overpricing & Drug Control Complaints (TG DCA)', te: 'మందుల నాణ్యత, అధిక ధరలు & డ్రగ్ కంట్రోల్ ఫిర్యాదులు (TG DCA)' },
    summary: {
      en: 'How to report counterfeit/spurious medicines, pharmacy overpricing above DPCO ceiling prices, unlicensed quack clinics, or misleading miracle-cure ads to the Telangana Drugs Control Administration (DCA).',
      te: 'నకిలీ మందులు, DPCO పరిమితికి మించి అధిక ధర వసూలు చేసే మెడికల్ షాపులు, అనుమతి లేని క్లినిక్లు లేదా నకిలీ ప్రకటనలపై తెలంగాణ డ్రగ్స్ కంట్రోల్ (DCA) కు ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'TG DCA Toll-Free', value: '1800-599-6969 (10:30 AM – 5 PM)' },
        { label: 'Official Portal', value: 'dca.telangana.gov.in' },
        { label: 'Price Cap Check', value: 'NPPA Pharma Sahi Daam App' },
        { label: 'Key Evidence', value: 'Printed pharmacy bill + strip batch no.' }
      ],
      te: [
        { label: 'TG DCA టోల్-ఫ్రీ', value: '1800-599-6969' },
        { label: 'అధికారిక పోర్టల్', value: 'dca.telangana.gov.in' },
        { label: 'ధరల తనిఖీ', value: 'Pharma Sahi Daam యాప్' },
        { label: 'ముఖ్య ఆధారం', value: 'మెడికల్ షాప్ బిల్లు + బ్యాచ్ నంబర్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Complaint / Service Type', 'Reporting Channel', 'Key Proof / Requirement'], te: ['ఫిర్యాదు / సేవ రకం', 'ఫిర్యాదు మార్గం', 'అవసరమైన ఆధారం / నిబంధన'] },
      rows: {
        en: [
          ['Counterfeit or Substandard Medicines', 'TG DCA 1800-599-6969 / dca.telangana.gov.in', 'Printed bill + intact strip showing batch & expiry date'],
          ['Medicine Overpricing (Above MRP / DPCO Cap)', 'NPPA Pharma Sahi Daam + TG DCA / 1915', 'Verify NPPA ceiling price and attach pharmacy invoice'],
          ['Unlicensed Quack Clinics / Illegal Drug Stocks', 'TG DCA Toll-Free 1800-599-6969 (₹0 fee)', 'Clinic address & prescription/injection wrapper photos'],
          ['Retail / Wholesale Pharmacy Drug Licence', 'dca.telangana.gov.in (Online Portal)', 'Registered Telangana Pharmacy Council pharmacist required']
        ],
        te: [
          ['నకిలీ లేదా నాణ్యత లేని మందులు', 'TG DCA 1800-599-6969 / dca.telangana.gov.in', 'ప్రింటెడ్ బిల్లు + బ్యాచ్ నంబర్ & ఎక్స్‌పైరీ ఉన్న స్ట్రిప్'],
          ['అధిక ధర (MRP / DPCO పరిమితి కంటే ఎక్కువ)', 'Pharma Sahi Daam + TG DCA / 1915', 'NPPA గరిష్ట ధర తనిఖీ చేసి బిల్లు జత చేయండి'],
          ['అనుమతి లేని నకిలీ క్లినిక్‌లు / అక్రమ నిల్వలు', 'TG DCA 1800-599-6969 (₹0 ఫీజు)', 'క్లినిక్ చిరునామా & మందుల ఫోటోలు'],
          ['మెడికల్ షాప్ లైసెన్స్ (రిటైల్ / హోల్‌సేల్)', 'dca.telangana.gov.in (ఆన్‌లైన్ పోర్టల్)', 'రిజిస్టర్డ్ తెలంగాణ ఫార్మసిస్ట్ తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'Medicine Quality & Pricing Violations: Any citizen can report suspected fake/chalky tablets, medicines sold above MRP or NPPA DPCO ceiling prices, or misleading miracle-cure ads.',
        'Illegal Dispensing & Quack Clinics: Report pharmacies selling Schedule H/H1 antibiotics without a prescription or pharmacist, and unqualified clinics stocking prescription injections illegally.',
        'Pharmacy Licensing: Retail medical shops and wholesale distributors apply for and renew drug licences online at dca.telangana.gov.in with a registered Telangana State Pharmacy Council pharmacist.'
      ],
      te: [
        'నాణ్యత & ధరల ఉల్లంఘనలు: నకిలీ లేదా నాణ్యత లేని మందులు, MRP/DPCO ధర కంటే ఎక్కువ వసూలు మరియు తప్పుదారి పట్టించే ప్రకటనలపై ఎవరైనా ఫిర్యాదు చేయవచ్చు.',
        'అక్రమ అమ్మకాలు & నకిలీ వైద్యులు: ప్రిస్క్రిప్షన్ లేదా ఫార్మసిస్ట్ లేకుండా మందుల అమ్మకం మరియు నకిలీ వైద్యుల అక్రమ ఇంజెక్షన్ల నిల్వపై ఫిర్యాదు చేయవచ్చు.',
        'మెడికల్ షాప్ లైసెన్సులు: రిటైల్ & హోల్‌సేల్ ఫార్మసీ లైసెన్సులను రిజిస్టర్డ్ ఫార్మసిస్ట్‌తో dca.telangana.gov.in లో ఆన్‌లైన్‌లో పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Always take a printed bill showing the exact medicine name, batch number, expiry date, and amount charged.',
        'Scan the QR code printed on top-300 essential medicine strips or verify ceiling prices in the official NPPA “Pharma Sahi Daam” app.',
        'Call the Telangana Drugs Control Administration toll-free helpline 1800-599-6969 or lodge a written complaint with batch photos at dca.telangana.gov.in—DCA Drug Inspectors raid and lab-test samples across all 33 districts.'
      ],
      te: [
        'మెడికల్ షాపులో మందు పేరు, బ్యాచ్ నంబర్ & ఎక్స్‌పైరీ తేదీ ఉన్న ప్రింటెడ్ బిల్లు తప్పక తీసుకోండి.',
        'NPPA “Pharma Sahi Daam” యాప్‌లో గరిష్ట ధరను సరిచూసుకోండి.',
        'నకిలీ మందులు లేదా అధిక ధరపై 1800-599-6969కు కాల్ చేయండి లేదా dca.telangana.gov.in లో ఫోటోలతో ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Check Jan Aushadhi Kendras across Telangana for government quality-tested generic medicines at 50%–80% lower prices than branded equivalents.',
      te: 'తక్కువ ధరకే నాణ్యమైన జెనరిక్ మందుల కోసం సమీప జన ఔషధి కేంద్రాలను ఉపయోగించుకోవచ్చు.'
    },
    officialLinks: [
      { label: 'Telangana Drugs Control Administration (DCA)', url: 'https://dca.telangana.gov.in' },
      { label: 'Telangana Health & Family Welfare Dept', url: 'https://health.telangana.gov.in' },
      { label: 'National Consumer Helpline (1915)', url: 'https://consumerhelpline.gov.in/user/' }
    ],
    related: ['food-safety-fssai', 'rajiv-aarogyasri', 'basti-dawakhanas-ambulances']
  },
  {
    id: 'basti-dawakhanas-ambulances',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, Clinics & Emergency Ambulances', te: 'నగదు రహిత వైద్యం, దవాఖానాలు & అంబులెన్స్' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: 'aarogyasri',
    lastEdited: '23 December 2026',
    title: { en: 'Basti & Palle Dawakhanas, T-Diagnostics & 108 / 104 / 102 Ambulances', te: 'బస్తీ & పల్లె దవాఖానాలు, T-డయాగ్నస్టిక్స్ & 108 / 104 / 102 సేవలు' },
    summary: {
      en: '100% free outpatient doctor visits, medicines, and 130+ lab tests at Basti/Palle Dawakhanas (no ration card required), plus 108 trauma ambulances, 102 Amma Vodi maternal vehicles, and live e-RaktKosh blood bank stock.',
      te: 'రేషన్ కార్డుతో సంబంధం లేకుండా అందరికీ ఉచిత డాక్టర్ సంప్రదింపు, మందులు & 130+ ల్యాబ్ పరీక్షలు (బస్తీ/పల్లె దవాఖానాలు), 108 అంబులెన్స్, 102 అమ్మ ఒడి & బ్లడ్ బ్యాంక్ సేవలు.'
    },
    facts: {
      en: [
        { label: 'Emergency Ambulance', value: '108 (24×7 Free Trauma & ICU)' },
        { label: 'Maternal / Infant Van', value: '102 Amma Vodi (Free Pickup & Drop)' },
        { label: '24×7 Medical Advice', value: '104 Health Helpline' },
        { label: 'Clinic Eligibility', value: 'Open to EVERY resident (₹0 fee)' }
      ],
      te: [
        { label: 'అత్యవసర అంబులెన్స్', value: '108 (24×7 ఉచితం)' },
        { label: 'గర్భిణీల రవాణా', value: '102 అమ్మ ఒడి (ఉచిత పికప్ & డ్రాప్)' },
        { label: 'వైద్య సలహా', value: '104 ఆరోగ్య హెల్ప్‌లైన్' },
        { label: 'దవాఖానా అర్హత', value: 'అందరికీ ఉచితం (రేషన్ కార్డు అక్కర్లేదు)' }
      ]
    },
    eligibility: {
      en: [
        'Basti Dawakhanas (Urban) & Palle Dawakhanas (Rural): Completely free MBBS doctor consultation, essential medicines, BP/diabetes screening, immunization, and telemedicine specialist referrals—NO income limit and NO ration card required.',
        'T-Diagnostics Hubs: Over 130 free blood, thyroid, lipid, ECG, ultrasound, and X-ray tests via samples collected at your neighbourhood Dawakhana or Government Area Hospital, with reports sent by SMS/WhatsApp.',
        '102 Amma Vodi: Free scheduled pickup and drop-home transport for pregnant women visiting government hospitals for antenatal checkups, delivery, and postnatal care.'
      ],
      te: [
        'బస్తీ & పల్లె దవాఖానాలు: ఆదాయ పరిమితి లేదా రేషన్ కార్డుతో సంబంధం లేకుండా ప్రతి పౌరుడికీ ఉచిత డాక్టర్ పరీక్ష, మందులు, BP/షుగర్ పరీక్షలు & టీకాలు.',
        'T-డయాగ్నస్టిక్స్: దవాఖానాల ద్వారా 130+ రకాల రక్త, థైరాయిడ్, ECG, స్కానింగ్ పరీక్షలు పూర్తిగా ఉచితం (రిపోర్టులు SMS లో వస్తాయి).',
        '102 అమ్మ ఒడి: గర్భిణీలకు ప్రభుత్వ ఆసుపత్రులకు ఉచిత ప్రయాణ సౌకర్యం.'
      ]
    },
    steps: {
      en: [
        'Walk into your nearest Basti Dawakhana (open typically 9 AM – 4 PM, Mon–Sat) or Government Area/District Hospital with any photo ID/phone number.',
        'For blood/imaging tests prescribed at the clinic, submit your sample at the clinic’s T-Diagnostics collection point and receive digital reports within 24–48 hours.',
        'In any accident, chest pain, stroke, or pregnancy emergency, dial 108 immediately; for scheduled maternal checkups, dial 102.',
        'To locate live available blood/platelet units across Telangana blood banks, search eraktkosh.mohfw.gov.in.'
      ],
      te: [
        'మీ సమీప బస్తీ/పల్లె దవాఖానాకు (ఉదయం 9 – సాయంత్రం 4) ఫోన్ నంబర్/గుర్తింపుతో వెళ్లండి.',
        'వైద్యులు సూచించిన ల్యాబ్ పరీక్షలకు అక్కడే T-డయాగ్నస్టిక్స్ నమూనా ఇచ్చి 24–48 గంటల్లో రిపోర్టు పొందండి.',
        'ప్రమాదాలు లేదా అత్యవసర పరిస్థితుల్లో 108కు, గర్భిణీల తనిఖీలకు 102కు కాల్ చేయండి.',
        'రక్త నిల్వల కోసం eraktkosh.mohfw.gov.in లో తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'Keep ABHA (Ayushman Bharat Health Account) linked with your phone number so your T-Diagnostics lab reports and prescriptions stay accessible digitally across hospitals.',
      te: 'మీ ఫోన్ నంబర్‌తో ABHA ఐడీ లింక్ చేసుకుంటే మీ ల్యాబ్ రిపోర్టులు అన్ని ఆసుపత్రుల్లో సులభంగా అందుబాటులో ఉంటాయి.'
    },
    officialLinks: [
      { label: 'Telangana Health, Medical & Family Welfare', url: 'https://health.telangana.gov.in' },
      { label: 'e-RaktKosh Live Blood Bank Stock', url: 'https://eraktkosh.mohfw.gov.in' },
      { label: 'Rajiv Aarogyasri ASRI 2.0 Hospital Search', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' }
    ],
    related: ['rajiv-aarogyasri', 'drug-quality-dca', 'food-safety-fssai']
  },
  {
    id: 'community-caste-income-ews',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community (Caste), Income, EWS & MeeSeva', te: 'కుల, ఆదాయ, EWS & మీసేవ సేవలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Community (Caste), Income, EWS, OBC & Residence Certificates', te: 'కుల (కమ్యూనిటీ), ఆదాయ, EWS, OBC & నివాస ధృవపత్రాలు' },
    summary: {
      en: 'How to obtain Telangana’s Integrated Community/Nativity/DOB Certificate (SC/ST/BC), Annual Income Certificate, 10% EWS Certificate, Central OBC Non-Creamy Layer, and Residence Certificate via MeeSeva.',
      te: 'తెలంగాణలో ఇంటిగ్రేటెడ్ కుల/నివాస/పుట్టిన తేదీ ధృవపత్రం (SC/ST/BC), ఆదాయ ధృవపత్రం, 10% EWS, సెంట్రల్ OBC నాన్-క్రీమీ లేయర్ & రెసిడెన్స్ సర్టిఫికెట్ పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Issuing Officer', value: 'Tahsildar / MRO (Digital Signature)' },
        { label: 'Official Fee Cap', value: '₹62 (Re-issue) · ₹80 (New Verification)' },
        { label: 'SLA Timeline', value: '7 days (Income) · 15–30 days (Caste/EWS)' },
        { label: 'MeeSeva Helpline', value: '1100 / 1800-425-1110' }
      ],
      te: [
        { label: 'జారీ అధికారి', value: 'తహసీల్దార్ / MRO (డిజిటల్ సంతకం)' },
        { label: 'అధికారిక ఫీజు', value: '₹62 (రీ-ఇష్యూ) · ₹80 (కొత్త దరఖాస్తు)' },
        { label: 'గడువు (SLA)', value: '7 రోజులు (ఆదాయం) · 15–30 రోజులు (కులం/EWS)' },
        { label: 'మీసేవ హెల్ప్‌లైన్', value: '1100 / 1800-425-1110' }
      ]
    },
    ratesTable: {
      headers: { en: ['Certificate Type', 'Validity / Scope', 'Key Eligibility / Proof'], te: ['ధృవపత్రం రకం', 'కాలపరిమితి', 'ముఖ్య ఆధారం'] },
      rows: {
        en: [
          ['Integrated Certificate (Community, Nativity & DOB)', 'Permanent (lifetime valid)', 'SC/ST/BC proof: School TC, parent caste cert, or local enquiry'],
          ['Income Certificate (Revenue)', 'Valid for current Financial Year (ends Mar 31)', 'Ration card / salary slip / IT return / Tahsildar enquiry'],
          ['EWS Certificate (10% Economically Weaker Section)', '1 Financial Year', 'General category; family income < ₹8L & within asset limits'],
          ['OBC Non-Creamy Layer (Central Govt Format)', '1 Financial Year', 'BC-A/B/C/D/E on Central OBC list; non-agri/salary < ₹8L']
        ],
        te: [
          ['ఇంటిగ్రేటెడ్ సర్టిఫికెట్ (కులం, నివాసం & DOB)', 'శాశ్వతం (జీవితకాలం చెల్లుతుంది)', 'స్కూల్ TC, తల్లిదండ్రుల కుల పత్రం / MRO విచారణ'],
          ['ఆదాయ ధృవపత్రం (Income)', 'ప్రస్తుత ఆర్థిక సంవత్సరం (మార్చి 31 వరకు)', 'రేషన్ కార్డు / జీతం స్లిప్ / తహసీల్దార్ విచారణ'],
          ['EWS సర్టిఫికెట్ (10% రిజర్వేషన్)', '1 ఆర్థిక సంవత్సరం', 'OC విభాగం; కుటుంబ ఆదాయం ₹8 లక్షల లోపు'],
          ['OBC నాన్-క్రీమీ లేయర్ (కేంద్ర ఉద్యోగాలు)', '1 ఆర్థిక సంవత్సరం', 'కేంద్ర OBC జాబితాలోని BCలు; ఆదాయం ₹8 లక్షల లోపు']
        ]
      }
    },
    eligibility: {
      en: [
        'Integrated Community Certificate (Caste): Once issued post-2014 in Telangana MeeSeva with a digital barcode, it is permanently valid—you only need a ₹62 Category-A re-print if lost, NOT a fresh enquiry.',
        'Income & EWS Certificates Expire Every March 31: Always apply for a fresh Income, EWS, or OBC-NCL certificate at the start of each financial year (April) ahead of ePASS, EAPCET, DOST, or UPSC/SSC deadlines.',
        'Residence Certificate: Issued to prove 4–7 years of continuous local residence in Telangana when a student did not attend regular schooling (private study / open school).'
      ],
      te: [
        'ఇంటిగ్రేటెడ్ కుల ధృవపత్రం: తెలంగాణ మీసేవలో ఒకసారి జారీ అయ్యాక అది జీవితకాలం చెల్లుతుంది—పోయినా ₹62తో మళ్లీ ప్రింట్ తీసుకోవచ్చు.',
        'ఆదాయ & EWS పత్రాలు ప్రతి మార్చి 31తో ముగుస్తాయి: ePASS, EAPCET, DOST లేదా కేంద్ర ఉద్యోగాలకు ఏప్రిల్‌లో కొత్తవి తీసుకోండి.',
        'నివాస (రెసిడెన్స్) ధృవపత్రం: ప్రైవేట్/ఓపెన్ స్కూల్ విద్యార్థులు స్థానికత నిర్ధారణకు పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Download the official application form from MeeSeva Application Forms (ts.meeseva.telangana.gov.in/meeseva/home.htm) or collect it at your nearest MeeSeva centre.',
        'Attach Aadhaar, Ration Card/Electricity Bill, School TC/Bonafide (showing caste & study years), and Parent’s Caste Certificate (if available).',
        'Submit at MeeSeva (or T-App Folio for eligible renewals), pay strictly the official ₹62 / ₹80 fee, and collect your printed Application Number.',
        'Track status online on ts.meeseva.telangana.gov.in/meeseva/home.htm — once approved by the Tahsildar (MRO), collect the signed print or pull it digitally into DigiLocker.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి ఫారమ్ డౌన్‌లోడ్ చేయండి లేదా సమీప మీసేవ కేంద్రంలో తీసుకోండి.',
        'ఆధార్, రేషన్ కార్డు/విద్యుత్ బిల్లు, స్కూల్ TC/బోనఫైడ్ & తల్లిదండ్రుల కుల ధృవపత్రం జత చేయండి.',
        'మీసేవలో సమర్పించి అధికారిక ₹62 / ₹80 ఫీజు చెల్లించి అప్లికేషన్ ID రసీదు తీసుకోండి.',
        'తహసీల్దార్ ఆమోదం తర్వాత మీసేవ లేదా డిజీలాకర్ నుండి డిజిటల్ సంతకం గల పత్రం పొందండి.'
      ]
    },
    tips: {
      en: 'Applying for UPSC, SSC, JEE, or NEET? Ask specifically for the “OBC (Central Government format)” or “EWS (Central format)” at MeeSeva—State BC certificates are not accepted by central exam boards.',
      te: 'UPSC, SSC, JEE లేదా NEET కోసం దరఖాస్తు చేస్తుంటే మీసేవలో తప్పనిసరిగా “సెంట్రల్ OBC / సెంట్రల్ EWS ఫార్మాట్” అడిగి తీసుకోండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Status & Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' }
    ],
    related: ['meeseva-certificates', 'telangana-epass', 'kalyana-lakshmi']
  },
  {
    id: 'birth-death-certificates',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Birth & Death Registration Certificates (Normal & Late Registration)', te: 'జనన & మరణ ధృవపత్రాలు (21 రోజుల్లో & ఆలస్య నమోదు)' },
    summary: {
      en: 'How to register a birth or death in GHMC, Telangana Municipalities (CDMA), or Gram Panchayats—free registration within 21 days, child name addition, corrections, and RDO orders for late registration beyond 1 year.',
      te: 'GHMC, తెలంగాణ మున్సిపాలిటీలు లేదా గ్రామ పంచాయతీల్లో జనన & మరణ నమోదు—21 రోజుల్లో ఉచిత నమోదు, బిడ్డ పేరు చేర్పు, సవరణలు మరియు ఏడాది దాటిన తర్వాత RDO అనుమతి విధానం.'
    },
    facts: {
      en: [
        { label: 'Within 21 Days', value: '₹0 (100% Free Statutory Registration)' },
        { label: 'GHMC Portal', value: 'bnd.ghmc.gov.in' },
        { label: 'Statewide UBD', value: 'ubd.telangana.gov.in' },
        { label: 'Late (>1 Year)', value: 'RDO / First Class Magistrate Order' }
      ],
      te: [
        { label: '21 రోజుల్లోపు', value: '₹0 (పూర్తిగా ఉచిత నమోదు)' },
        { label: 'GHMC పోర్టల్', value: 'bnd.ghmc.gov.in' },
        { label: 'రాష్ట్ర పోర్టల్ (UBD)', value: 'ubd.telangana.gov.in' },
        { label: 'ఏడాది దాటితే', value: 'RDO / మెజిస్ట్రేట్ ఉత్తర్వు అవసరం' }
      ]
    },
    ratesTable: {
      headers: { en: ['Registration Window', 'Approving Authority', 'Procedure'], te: ['నమోదు గడువు', 'ఆమోదించే అధికారి', 'విధానం'] },
      rows: {
        en: [
          ['0 – 21 days', 'Local Registrar (Hospital auto-reports to GHMC/ULB/GP)', 'Free; collect digital certificate via MeeSeva / UBD / bnd.ghmc.gov.in'],
          ['22 – 30 days', 'Local Registrar', 'Nominal late fee + hospital discharge / medical cause of death'],
          ['31 days – 1 year', 'District Registrar / Municipal Commissioner', 'Written permission + notarized affidavit + late fee'],
          ['Beyond 1 year (Late Registration)', 'Revenue Divisional Officer (RDO)', 'Apply via MeeSeva “Late Registration of Birth/Death” with NAC & affidavit']
        ],
        te: [
          ['0 – 21 రోజులు', 'స్థానిక రిజిస్ట్రార్ (ఆసుపత్రి ఆన్‌లైన్ నివేదిక)', 'ఉచితం; మీసేవ / UBD / bnd.ghmc.gov.in లో డౌన్‌లోడ్'],
          ['22 – 30 రోజులు', 'స్థానిక రిజిస్ట్రార్', 'స్వల్ప ఆలస్య రుసుము + ఆసుపత్రి నివేదిక'],
          ['31 రోజులు – 1 ఏడాది', 'జిల్లా రిజిస్ట్రార్ / మున్సిపల్ కమిషనర్', 'అనుమతి + అఫిడవిట్ + ఆలస్య రుసుము'],
          ['ఏడాది దాటిన తర్వాత', 'రెవెన్యూ డివిజనల్ ఆఫీసర్ (RDO)', 'మీసేవలో NAC & అఫిడవిట్‌తో “Late Registration” దరఖాస్తు']
        ]
      }
    },
    eligibility: {
      en: [
        'Hospital Births/Deaths: All licensed hospitals in Telangana directly upload Form 1 (Birth) / Form 2 & Form 4 Medical Certification of Cause of Death (MCCD) onto GHMC B&D or UBD Telangana within days—parents just add the baby’s name.',
        'Adding Child’s Name: If a birth was registered without a name, parents can add the child’s name via MeeSeva / bnd.ghmc.gov.in with both parents’ Aadhaar and a declaration.',
        'Non-Availability Certificate (NAC): For unregistered older births (>1 year), first obtain an NAC from the local Municipality/GHMC/GP before applying for RDO Late Registration via MeeSeva.'
      ],
      te: [
        'ఆసుపత్రి జననాలు/మరణాలు: తెలంగాణలోని ఆసుపత్రులు నేరుగా GHMC B&D లేదా UBD పోర్టల్‌లో వివరాలు నమోదు చేస్తాయి.',
        'బిడ్డ పేరు చేర్పు: పేరు లేకుండా నమోదైన జనన పత్రంలో మీసేవ లేదా bnd.ghmc.gov.in ద్వారా తల్లిదండ్రుల ఆధార్‌తో పేరు చేర్చవచ్చు.',
        'ఏడాది దాటిన నమోదు: ముందుగా స్థానిక మున్సిపాలిటీ/GP నుండి NAC తీసుకుని మీసేవ ద్వారా RDO కు దరఖాస్తు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'In Greater Hyderabad (GHMC limits): Check hospital registration and download certificates or request name addition on bnd.ghmc.gov.in or at any GHMC Circle / MeeSeva centre.',
        'In other Telangana Municipalities & Gram Panchayats: Search and track on Telangana Unified Birth & Death (ubd.telangana.gov.in) or apply via MeeSeva.',
        'For late registrations (>1 year): Apply for “Late Registration of Birth/Death” at MeeSeva with NAC, school/hospital proof, and notarized affidavit for RDO verification.'
      ],
      te: [
        'హైదరాబాద్ GHMC పరిధిలో: bnd.ghmc.gov.in లో లేదా సమీప మీసేవ/GHMC సర్కిల్‌లో సర్టిఫికెట్ డౌన్‌లోడ్ లేదా పేరు చేర్పు చేయించుకోండి.',
        'ఇతర మున్సిపాలిటీలు & గ్రామ పంచాయతీల్లో: ubd.telangana.gov.in లేదా మీసేవ ద్వారా పొందండి.',
        'ఏడాది దాటినట్లయితే మీసేవలో NAC & అఫిడవిట్‌తో RDO ఆలస్య నమోదు దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Verify exact parent name spellings (matching Aadhaar/Passport) before the hospital submits the birth record—fixing spelling errors later takes extra paperwork and affidavits.',
      te: 'ఆసుపత్రి వారు జనన వివరాలు నమోదు చేసే ముందే తల్లిదండ్రుల పేర్ల స్పెల్లింగ్ ఆధార్/పాస్‌పోర్ట్ ప్రకారం సరిగ్గా ఉందో లేదో చూసుకోండి.'
    },
    officialLinks: [
      { label: 'GHMC Birth & Death Registration Portal', url: 'https://bnd.ghmc.gov.in' },
      { label: 'Telangana Unified Birth & Death (UBD)', url: 'https://ubd.telangana.gov.in' },
      { label: 'TG MeeSeva Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['death-legal-heir-virasath', 'community-caste-income-ews', 'egazette-name-change']
  },
  {
    id: 'death-legal-heir-virasath',
    category: 'certificates-identity',
    subcategoryId: 'birth-death-bereavement',
    subcategory: { en: 'Birth, Death & Bereavement Succession', te: 'జననం, మరణం & వారసత్వ (విరాసత్) ప్రక్రియ' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'death-legal-heir',
    lastEdited: '23 December 2026',
    title: { en: 'After a Death: Family Member Certificate, Legal Heir & Land Virasath', te: 'మరణానంతర ప్రక్రియ: ఫ్యామిలీ మెంబర్ సర్టిఫికెట్, లీగల్ హెయిర్ & భూమి విరాసత్' },
    summary: {
      en: 'Step-by-step roadmap after a family bereavement in Telangana: Death Certificate, Family Member Certificate via MeeSeva, Civil Court Succession Certificate, Bhu Bharati Land Virasath, and bank/utility transfers.',
      te: 'కుటుంబంలో మరణం సంభవించిన తర్వాత చేయాల్సిన ముఖ్య పనులు: మరణ ధృవపత్రం, మీసేవ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్, కోర్టు వారసత్వ పత్రం, భూ భారతి విరాసత్ & బ్యాంకు/మీటర్ బదిలీ.'
    },
    facts: {
      en: [
        { label: 'Step 1 (Mandatory)', value: 'Official Death Certificate (5–10 copies)' },
        { label: 'Revenue Certificate', value: 'Family Member Cert (MeeSeva / Tahsildar)' },
        { label: 'Agri Land Transfer', value: 'Bhu Bharati Succession (Virasath)' },
        { label: 'Farmer Cover Check', value: 'Rythu Bima ₹5L (claim via AEO)' }
      ],
      te: [
        { label: 'మొదటి దశ', value: 'అధికారిక మరణ ధృవపత్రం (5–10 కాపీలు)' },
        { label: 'రెవెన్యూ పత్రం', value: 'ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ (మీసేవ / MRO)' },
        { label: 'వ్యవసాయ భూమి', value: 'భూ భారతి వారసత్వ బదిలీ (విరాసత్)' },
        { label: 'రైతు బీమా తనిఖీ', value: 'రైతు బీమా ₹5 లక్షలు (AEO ద్వారా)' }
      ]
    },
    eligibility: {
      en: [
        'Family Member Certificate (Revenue Dept / MeeSeva): Issued by the Tahsildar after local enquiry for routine non-disputed purposes (government employee terminal benefits, pension transfer, utility transfers, small bank claims).',
        'Legal Heir / Succession Certificate (Civil Court): Required when there is NO nominee on large bank FDs, shares, demat accounts, or when legal heirs have a dispute over assets—issued by a competent Civil Court under the Indian Succession Act.',
        'Agricultural Land Virasath (Bhu Bharati): Legal heirs (spouse, children, mother) apply jointly with a notarized Family Settlement / Consent affidavit on Bhu Bharati so the deceased pattadar’s passbook transfers cleanly.',
        'Don’t Miss Welfare Claims: Check whether the deceased was covered by Rythu Bima (₹5L, farmer 18–59), TBOCWWB Construction Workers Board (₹1.3L–₹6L), Nethanna Bima (₹5L weaver), or PMJJBY/PMSBY bank insurance (₹2L).'
      ],
      te: [
        'ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ (మీసేవ): వివాదం లేని సాధారణ అవసరాలకు (పెన్షన్ బదిలీ, ప్రభుత్వ ఉద్యోగ ప్రయోజనాలు, మీటర్ పేరు మార్పు) తహసీల్దార్ జారీ చేస్తారు.',
        'సక్సెషన్ / లీగల్ హెయిర్ సర్టిఫికెట్ (సివిల్ కోర్టు): పెద్ద బ్యాంకు డిపాజిట్లు, షేర్లకు నామినీ లేకపోయినా లేదా వారసుల్లో వివాదం ఉన్నా సివిల్ కోర్టు నుండి పొందాలి.',
        'వ్యవసాయ భూమి విరాసత్ (భూ భారతి): వారసులందరి అంగీకార అఫిడవిట్‌తో భూ భారతి పోర్టల్‌లో పట్టాదార్ పాస్‌బుక్ బదిలీ చేసుకోవచ్చు.',
        'బీమా క్లెయిమ్లు మర్చిపోవద్దు: రైతు బీమా (₹5L), నిర్మాణ కార్మిక బోర్డు, నేతన్న బీమా లేదా బ్యాంకు PMJJBY/PMSBY (₹2L) ఉందో తనిఖీ చేయండి.'
      ]
    },
    steps: {
      en: [
        'Obtain the official Death Certificate first (from GHMC bnd.ghmc.gov.in, UBD ubd.telangana.gov.in, or MeeSeva) and keep 5–10 clean printouts.',
        'Apply for a Family Member Certificate at your nearest MeeSeva centre with Death Certificate, Ration Card, and Aadhaar cards of all surviving family members (spouse, children, parents) + a notarized family-tree affidavit.',
        'For Agricultural Land (Virasath): Submit Succession/Virasath application on bhubharati.telangana.gov.in/homePage?lang=en with Death Certificate, Pattadar Passbook, and joint consent of legal heirs.',
        'For Urban Property, Electricity & Water: Update GHMC/Municipal PTIN mutation, TGSPDCL/TGNPDCL electricity title transfer, HMWSSB water CAN, and notify banks/EPFO/LIC with the Death Certificate.'
      ],
      te: [
        'ముందుగా అధికారిక మరణ ధృవపత్రం (GHMC / UBD / మీసేవ) పొంది 5–10 కాపీలు ఉంచుకోండి.',
        'మరణ పత్రం, రేషన్ కార్డు, కుటుంబ సభ్యుల ఆధార్ & అఫిడవిట్‌తో మీసేవలో ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ దరఖాస్తు చేయండి.',
        'వ్యవసాయ భూమి కోసం భూ భారతి పోర్టల్‌లో విరాసత్ దరఖాస్తు చేయండి.',
        'పట్టణ ఆస్తి పన్ను (PTIN), విద్యుత్ మీటర్, నీటి కనెక్షన్ & బ్యాంకు ఖాతాల బదిలీ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Eligible families (women, senior citizens, or annual income ≤₹3L) needing help with a Civil Court Succession Certificate can request a free lawyer via TSLSA (dial 15100).',
      te: 'సివిల్ కోర్టు సక్సెషన్ సర్టిఫికెట్ కోసం అర్హులైన కుటుంబాలు (మహిళలు / ఆదాయం ≤₹3L) TSLSA (15100) ద్వారా ఉచిత న్యాయవాదిని పొందవచ్చు.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Portal (Land Virasath / Succession)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'TG MeeSeva Application Forms (Family Member Cert)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'GHMC Birth & Death Certificates', url: 'https://bnd.ghmc.gov.in' },
      { label: 'NALSA / TSLSA Free Legal Aid Application', url: 'https://nalsa.gov.in' }
    ],
    related: ['birth-death-certificates', 'bhu-bharati-land-records', 'rythu-bima-insurance']
  },
  {
    id: 'egazette-name-change',
    category: 'certificates-identity',
    subcategoryId: 'name-passport-lost',
    subcategory: { en: 'Name Change (e-Gazette), Passport & Lost Docs', te: 'పేరు మార్పు (గెజిట్), పాస్‌పోర్ట్ & పోయిన పత్రాలు' },
    deptId: 'gad',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Legal Name, Surname & Religion Change via Telangana e-Gazette', te: 'తెలంగాణ ఇ-గెజిట్ ద్వారా చట్టబద్ధ పేరు, ఇంటిపేరు & మత మార్పు' },
    summary: {
      en: 'Official 3-step procedure (Affidavit → Newspaper Notice → Telangana e-Gazette Part-II Publication) to legally change your name, spelling, or surname after marriage so Aadhaar, PAN, and Passports update smoothly.',
      te: 'ఆధార్, పాన్ & పాస్‌పోర్ట్‌లో పేరు లేదా వివాహానంతర ఇంటిపేరు మార్పు కోసం అధికారిక 3 దశల విధానం: అఫిడవిట్ → వార్తాపత్రిక ప్రకటన → తెలంగాణ ఇ-గెజిట్ ప్రచురణ.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'goir.telangana.gov.in' },
        { label: 'Issuing Office', value: 'Commissioner of Printing, Chanchalguda' },
        { label: 'Standard Steps', value: 'Affidavit + Newspaper + Gazette' },
        { label: 'Valid For', value: 'Passport, Aadhaar, PAN, Bank & Govt Jobs' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'goir.telangana.gov.in' },
        { label: 'జారీ కార్యాలయం', value: 'కమిషనర్ ఆఫ్ ప్రింటింగ్, చంచల్‌గూడ' },
        { label: 'దశలు', value: 'అఫిడవిట్ + పత్రిక ప్రకటన + గెజిట్' },
        { label: 'చెల్లుబాటు', value: 'పాస్‌పోర్ట్, ఆధార్, పాన్ & ప్రభుత్వ ఉద్యోగాలు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Name-Change Stage', 'Requirement / Typical Cost', 'Indicative Timeline'], te: ['పేరు మార్పు దశ', 'అవసరం / అంచనా ఖర్చు', 'అంచనా సమయం'] },
      rows: {
        en: [
          ['1. Notarized Name-Change Affidavit', '₹20 / ₹100 Non-Judicial Stamp Paper + Notary fee', 'Same day'],
          ['2. Newspaper Classified Ads (2 Dailies)', '1 English + 1 Telugu newspaper (~₹500–₹1,500 total)', '1–3 days (keep full pages)'],
          ['3. Telangana e-Gazette Part-II Filing', 'Prescribed Govt Press fee (goir.telangana.gov.in)', '~15–30 days for published PDF'],
          ['4. Aadhaar / PAN / Passport Update', 'Standard agency fee + Gazette PDF + newspaper pages', '7–15 days per ID agency']
        ],
        te: [
          ['1. నోటరీ పేరు మార్పు అఫిడవిట్', '₹20 / ₹100 స్టాంప్ పేపర్ + నోటరీ ఫీజు', 'అదే రోజు'],
          ['2. వార్తాపత్రిక ప్రకటనలు (2 పత్రికలు)', '1 ఇంగ్లీష్ + 1 తెలుగు దినపత్రిక (~₹500–₹1,500)', '1–3 రోజులు (పూర్తి పేజీలు ఉంచండి)'],
          ['3. తెలంగాణ ఇ-గెజిట్ పార్ట్-II నమోదు', 'నిర్ణీత ప్రభుత్వ ప్రెస్ ఫీజు (goir.telangana.gov.in)', 'PDF ప్రచురణకు ~15–30 రోజులు'],
          ['4. ఆధార్ / పాన్ / పాస్‌పోర్ట్ అప్‌డేట్', 'సంబంధిత శాఖ సాధారణ ఫీజు + గెజిట్ PDF', 'శాఖను బట్టి 7–15 రోజులు']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Can Apply: Any adult resident of Telangana (or a parent/guardian for a minor) can legally notify a change of first name, surname after marriage or divorce, initials expansion, or religion.',
        'Passport & Central Govt Acceptance: A Telangana State or Central Gazette Part-II notification plus two original newspaper pages (one English, one Telugu) is the gold-standard proof accepted by Passport Seva, UIDAI, PAN, and banks.'
      ],
      te: [
        'ఎవరు దరఖాస్తు చేయవచ్చు: తెలంగాణ నివాసి ఎవరైనా (మైనర్లకు తల్లిదండ్రులు) పేరు, వివాహానంతర ఇంటిపేరు, స్పెల్లింగ్ లేదా మత మార్పును చట్టబద్ధంగా ప్రచురించుకోవచ్చు.',
        'పాస్‌పోర్ట్ & ప్రభుత్వ ఆమోదం: తెలంగాణ ఇ-గెజిట్ పార్ట్-II ప్రచురణ మరియు రెండు దినపత్రికల ప్రకటనలు పాస్‌పోర్ట్, ఆధార్, పాన్ & బ్యాంకుల్లో అత్యుత్తమ చట్టబద్ధ ఆధారంగా చెల్లుతాయి.'
      ]
    },
    steps: {
      en: [
        'Step 1 — Affidavit: Execute a Name Change Affidavit on ₹20/₹100 Non-Judicial Stamp Paper before a Notary Public or First Class Magistrate stating your old name, new name, father’s/spouse’s name, and reason.',
        'Step 2 — Newspaper Publication: Publish a short classified notice announcing the change in two local newspapers (one English daily + one Telugu daily) and keep the full original pages.',
        'Step 3 — Telangana e-Gazette Application: Apply via goir.telangana.gov.in (or Government Central Press, Chanchalguda, Hyderabad) uploading the affidavit, original newspaper ads, Aadhaar/ID proof, 2 passport photos, and prescribed fee.',
        'Download the digitally published Telangana e-Gazette Part-II PDF once issued and use it to update Aadhaar, PAN, Passport, and Bank accounts.'
      ],
      te: [
        'దశ 1 — అఫిడవిట్: పాత పేరు, కొత్త పేరు & కారణం తెలియజేస్తూ స్టాంప్ పేపర్‌పై నోటరీ/మెజిస్ట్రేట్ అఫిడవిట్ చేయించండి.',
        'దశ 2 — పత్రిక ప్రకటన: ఒక తెలుగు & ఒక ఇంగ్లీష్ దినపత్రికలో పేరు మార్పు ప్రకటన ఇచ్చి పూర్తి పేజీలను భద్రపరచండి.',
        'దశ 3 — ఇ-గెజిట్ దరఖాస్తు: goir.telangana.gov.in లో అఫిడవిట్, పత్రిక కాపీలు, ఆధార్ & ఫీజుతో దరఖాస్తు చేయండి.',
        'ప్రచురణ అయిన తర్వాత ఇ-గెజిట్ PDF డౌన్‌లోడ్ చేసుకుని ఆధార్, పాన్ & పాస్‌పోర్ట్ అప్‌డేట్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Keep at least 2 original printed copies of the newspaper pages (not just cut-out clippings)—Passport Seva Kendras inspect the full date and masthead on the newspaper page.',
      te: 'వార్తాపత్రిక నుండి కేవలం ప్రకటన ముక్క కాకుండా, తేదీ & పత్రిక పేరు కనిపించే పూర్తి పేజీని భద్రంగా ఉంచుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Official e-Gazette Portal', url: 'https://goir.telangana.gov.in' },
      { label: 'Passport Seva (Ministry of External Affairs)', url: 'https://www.passportindia.gov.in' }
    ],
    related: ['birth-death-certificates', 'passport-pcc-lost-docs', 'marriage-registration']
  },
  {
    id: 'passport-pcc-lost-docs',
    category: 'certificates-identity',
    subcategoryId: 'name-passport-lost',
    subcategory: { en: 'Name Change (e-Gazette), Passport & Lost Docs', te: 'పేరు మార్పు (గెజిట్), పాస్‌పోర్ట్ & పోయిన పత్రాలు' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Passport Police Verification, Police Clearance (PCC) & Lost Document Reports', te: 'పాస్‌పోర్ట్ పోలీస్ వెరిఫికేషన్, PCC & పోయిన పత్రాల నివేదిక' },
    summary: {
      en: 'How Telangana Police mPassport verification works, obtaining a Police Clearance Certificate (PCC) for overseas work/visas, and getting an instant digital Lost Document Report via MeeSeva without station queues.',
      te: 'తెలంగాణ పోలీస్ mPassport వెరిఫికేషన్, విదేశీ ఉద్యోగాలకు PCC మరియు మీసేవ ద్వారా స్టేషన్‌కు వెళ్లకుండానే పోయిన పత్రాల డిజిటల్ నివేదిక పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Passport Portal', value: 'passportindia.gov.in (PSK / POPSK)' },
        { label: 'Lost Document Report', value: 'MeeSeva / TG Police Citizen Portal' },
        { label: 'Police Verification', value: 'Digital mPassport Tablet (3–7 days)' },
        { label: 'Stolen Phone IMEI', value: 'CEIR (ceir.gov.in)' }
      ],
      te: [
        { label: 'పాస్‌పోర్ట్ పోర్టల్', value: 'passportindia.gov.in (PSK / POPSK)' },
        { label: 'పోయిన పత్రాల నివేదిక', value: 'మీసేవ / TG పోలీస్ సిటిజన్ పోర్టల్' },
        { label: 'పోలీస్ వెరిఫికేషన్', value: 'డిజిటల్ mPassport (3–7 రోజులు)' },
        { label: 'పోయిన ఫోన్ బ్లాక్', value: 'CEIR (ceir.gov.in)' }
      ]
    },
    eligibility: {
      en: [
        'Passport Police Verification: Telangana Police uses the digital mPassport Police App—officers visit your stated residential address to verify original Aadhaar/address proof and two neighbourhood witnesses. You do NOT need to pay any cash fee to verifying staff.',
        'Police Clearance Certificate (PCC): For overseas employment or immigration visas, apply on Passport Seva (passportindia.gov.in); for domestic employment/character verification inside Telangana, apply via MeeSeva / Telangana Police Citizen Portal.',
        'Digital Lost Document Report: If you lose your SSC Memo, Degree Certificate, RC, Driving Licence, Passport, or Mobile Phone, file a Lost Document Report online via MeeSeva or Telangana Police Citizen Login to get a QR-verified digital certificate required for re-issue or CEIR phone blocking.'
      ],
      te: [
        'పాస్‌పోర్ట్ వెరిఫికేషన్: తెలంగాణ పోలీస్ mPassport యాప్ ద్వారా మీ చిరునామాకు వచ్చి ఒరిజినల్ ఆధార్ & ఇద్దరు పొరుగు సాక్షులతో పరిశీలిస్తారు—దీనికి ఎటువంటి నగదు చెల్లించనక్కర్లేదు.',
        'PCC: విదేశీ వీసాలకు Passport Seva లో, రాష్ట్ర ఉద్యోగ/క్యారెక్టర్ వెరిఫికేషన్‌కు మీసేవ / తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్‌లో దరఖాస్తు చేయండి.',
        'పోయిన పత్రాల నివేదిక: SSC మెమో, RC, DL, పాస్‌పోర్ట్ లేదా మొబైల్ పోతే మీసేవ ద్వారా డిజిటల్ లాస్ట్ రిపోర్ట్ పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For Passport / PCC: Apply online at passportindia.gov.in, book a PSK (Begumpet, Ameerpet, Tolichowki, Karimnagar, Nizamabad) or district Post Office PSK (POPSK) slot, and keep originals ready for the mPassport home visit.',
        'For a Lost Document / Mobile Phone: Log into Telangana Police Citizen Portal (www.tspolice.gov.in) or visit MeeSeva for a digitally signed Lost Report.',
        'If your mobile phone was lost or stolen: Immediately block its IMEI nationwide on CEIR (ceir.gov.in/Request/CeirUserBlockRequest.jsp) using your Police Lost Report number.'
      ],
      te: [
        'పాస్‌పోర్ట్ / PCC కోసం passportindia.gov.in లో దరఖాస్తు చేసి సమీప PSK లేదా POPSK స్లాట్ బుక్ చేసుకోండి.',
        'పత్రాలు లేదా ఫోన్ పోతే తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ లేదా మీసేవ ద్వారా డిజిటల్ లాస్ట్ రిపోర్ట్ తీసుకోండి.',
        'మొబైల్ పోయినట్లయితే ఆ రిపోర్ట్ నంబర్‌తో వెంటనే CEIR పోర్టల్‌లో IMEI బ్లాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'If your passport police verification is delayed due to address mismatch (e.g., recent shift to a rented flat in Hyderabad), keep your registered Rental Agreement or bank passbook with current address ready.',
      te: 'కొత్తగా అద్దె ఇంటికి మారినవారు పాస్‌పోర్ట్ వెరిఫికేషన్ కోసం అద్దె ఒప్పందం లేదా తాజా బ్యాంకు పాస్‌బుక్ సిద్ధంగా ఉంచుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Citizen Login Portal', url: 'https://www.tspolice.gov.in' },
      { label: 'CEIR Direct Stolen Phone Block Form', url: 'https://www.ceir.gov.in/Request/CeirUserBlockRequest.jsp' },
      { label: 'TG MeeSeva Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['police-fir-zero-fir', 'cyber-fraud-1930', 'egazette-name-change']
  },
  {
    id: 'police-fir-zero-fir',
    category: 'justice-police',
    subcategoryId: 'police-fir-verification',
    subcategory: { en: 'Police FIR, Zero FIR & Citizen Services', te: 'పోలీస్ FIR, జీరో FIR & పౌర సేవలు' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Filing a Police FIR, Zero FIR & Tenant / Domestic Help Verification', te: 'పోలీస్ FIR, జీరో FIR & అద్దెదారు / ఇంటి సహాయకుల వెరిఫికేషన్' },
    summary: {
      en: 'Your statutory right under BNSS Section 173 to file a Zero FIR at ANY police station in Telangana, obtaining a free FIR copy, remedies if a station refuses registration, and Hawk Eye citizen verification.',
      te: 'BNSS సెక్షన్ 173 ప్రకారం తెలంగాణలోని ఏ పోలీస్ స్టేషన్‌లోనైనా జీరో FIR దాఖలు చేసే హక్కు, ఉచిత FIR కాపీ, స్టేషన్ నిరాకరిస్తే చేయాల్సినవి మరియు Hawk Eye వెరిఫికేషన్.'
    },
    facts: {
      en: [
        { label: 'Emergency', value: '112 / 100 (24×7 Police Dispatch)' },
        { label: 'Zero FIR Law', value: 'BNSS Section 173 (Any Station)' },
        { label: 'FIR Copy Right', value: '100% Free to Informant Immediately' },
        { label: 'Citizen Services', value: 'Hawk Eye / TG Police Citizen Portal' }
      ],
      te: [
        { label: 'అత్యవసరం', value: '112 / 100 (24×7 పోలీస్)' },
        { label: 'జీరో FIR చట్టం', value: 'BNSS సెక్షన్ 173 (ఏ స్టేషన్‌లోనైనా)' },
        { label: 'FIR కాపీ హక్కు', value: 'ఫిర్యాదుదారుకు వెంటనే ఉచితం' },
        { label: 'పౌర సేవలు', value: 'Hawk Eye / TG పోలీస్ పోర్టల్' }
      ]
    },
    eligibility: {
      en: [
        'Mandatory Zero FIR (BNSS Sec 173): No police station in Telangana can turn you away claiming “the incident happened in another station’s jurisdiction”. They MUST record a Zero FIR immediately and transfer it internally to the jurisdictional station.',
        'Free Copy & e-FIR: The informant has a legal right to read the recorded FIR, verify accuracy before signing, and receive one signed copy completely free of cost.',
        'If an Officer Refuses to Register Your FIR: Send the written complaint by Registered Post to the Superintendent of Police (SP) / Deputy Commissioner of Police (DCP) under BNSS Sec 173(4), or file a petition before the Jurisdictional Magistrate.'
      ],
      te: [
        'తప్పనిసరి జీరో FIR (BNSS సెక్షన్ 173): “ఇది మా స్టేషన్ పరిధి కాదు” అని ఏ పోలీస్ స్టేషన్ మిమ్మల్ని వెనక్కి పంపకూడదు—జీరో FIR నమోదు చేసి సంబంధిత స్టేషన్‌కు వారే బదిలీ చేయాలి.',
        'ఉచిత FIR కాపీ: నమోదైన FIR చదివి సంతకం చేసిన తర్వాత మీకు ఒక కాపీ ఉచితంగా ఇవ్వాలి.',
        'FIR నమోదు చేయడానికి నిరాకరిస్తే: మీ ఫిర్యాదును రిజిస్టర్డ్ పోస్ట్ ద్వారా జిల్లా SP / DCP కు పంపవచ్చు లేదా మెజిస్ట్రేట్ కోర్టును ఆశ్రయించవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For urgent crime or physical danger, dial 112 or 100 immediately so a patrol vehicle reaches you.',
        'Write down key facts clearly (date, time, location, persons/vehicle numbers, exact events) in English or Telugu and submit at the nearest police station (or via Telangana Police Citizen Login for non-emergency complaints).',
        'For Tenant or Domestic Help Verification: Use Hyderabad Police Hawk Eye (hyderabadpolice.gov.in/HawkEye.html) or Cyberabad Police Verification Forms (cyberabadpolice.gov.in/information/forms.html) and submit with photo ID.',
        'Note your FIR / Petition Receipt Number to track investigation status online on the Telangana Police Citizen Portal.'
      ],
      te: [
        'తక్షణ ప్రమాదంలో ఉంటే వెంటనే 112 లేదా 100కు కాల్ చేయండి.',
        'తేదీ, సమయం, స్థలం & ఘటన వివరాలను స్పష్టంగా రాసి సమీప పోలీస్ స్టేషన్‌లో సమర్పించండి.',
        'అద్దెదారు లేదా ఇంటి సహాయకుల వెరిఫికేషన్ కోసం Hawk Eye యాప్ లేదా సైబరాబాద్ పోలీస్ ఫారాలను ఉపయోగించండి.',
        'మీ FIR లేదా పిటిషన్ రసీదు నంబర్‌తో తెలంగాణ పోలీస్ పోర్టల్‌లో దర్యాప్తు స్థితిని చూడవచ్చు.'
      ]
    },
    tips: {
      en: 'For online UPI/bank fraud, call 1930 BEFORE visiting a police station—speed in the first 60 minutes is what freezes the scammer’s account.',
      te: 'ఆన్‌లైన్ UPI/బ్యాంకు మోసం జరిగితే స్టేషన్‌కు వెళ్లే ముందే గంటలోపు 1930కు కాల్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Citizen Login & Complaint Tracking', url: 'https://www.tspolice.gov.in' },
      { label: 'Hyderabad Police Hawk Eye Citizen App', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'Cyberabad Police Citizen & Tenant Forms', url: 'https://www.cyberabadpolice.gov.in/information/forms.html' }
    ],
    related: ['passport-pcc-lost-docs', 'free-legal-aid-lok-adalat', 'she-teams-women-safety']
  },
  {
    id: 'free-legal-aid-lok-adalat',
    category: 'justice-police',
    subcategoryId: 'legal-aid-rti',
    subcategory: { en: 'Free Legal Aid, Lok Adalat & RTI Online', te: 'ఉచిత న్యాయ సహాయం, లోక్ అదాలత్ & RTI' },
    deptId: 'law',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Free Legal Aid (TSLSA 15100), Lok Adalat, Lokayukta & Human Rights', te: 'ఉచిత న్యాయ సహాయం (TSLSA 15100), లోక్ అదాలత్, లోకాయుక్త & మానవ హక్కులు' },
    summary: {
      en: 'Who qualifies for a 100% free panel lawyer and zero court fees through TSLSA, settling disputes amicably at Lok Adalat / Permanent Lok Adalat, and filing anti-corruption (Lokayukta) or TSHRC human rights complaints.',
      te: 'TSLSA ద్వారా ఉచిత న్యాయవాదికి ఎవరు అర్హులు, లోక్ అదాలత్ / పర్మనెంట్ లోక్ అదాలత్‌లో ఉచిత రాజీ పరిష్కారం మరియు లోకాయుక్త / మానవ హక్కుల ఫిర్యాదుల పూర్తి వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Legal Aid Helpline', value: '15100 (TSLSA / NALSA Toll-Free)' },
        { label: 'Income Ceiling', value: '₹3,00,000/yr (No limit: Women/SC-ST/Child)' },
        { label: 'Lok Adalat Fee', value: '₹0 (Court fee refunded on settlement)' },
        { label: 'Lokayukta Fee', value: '₹150 (Form I + Form II Affidavit)' }
      ],
      te: [
        { label: 'న్యాయ సహాయ హెల్ప్‌లైన్', value: '15100 (TSLSA టోల్-ఫ్రీ)' },
        { label: 'ఆదాయ పరిమితి', value: '₹3,00,000/సం (మహిళలు/SC-ST/పిల్లలకు పరిమితి లేదు)' },
        { label: 'లోక్ అదాలత్ ఫీజు', value: '₹0 (రాజీ అయితే కోర్టు ఫీజు వాపసు)' },
        { label: 'లోకాయుక్త ఫీజు', value: '₹150 (ఫారమ్ I + II)' }
      ]
    },
    eligibility: {
      en: [
        'Free Legal Aid (Legal Services Authorities Act Sec 12): Guaranteed free lawyer, drafting, and court-fee waivers for (a) ALL women, children, SC/ST, persons with disability, industrial workmen, victims of violence/disaster, and persons in custody (NO income limit), and (b) ANY Telangana citizen with annual income ≤ ₹3,00,000.',
        'Lok Adalat: Zero-fee amicable settlement for civil, family, motor accident, cheque bounce, bank, and traffic cases—award is final and binding like a civil court decree, with full court-fee refund.',
        'Permanent Lok Adalat (Public Utility Services): Handles disputes up to ₹1 Crore involving electricity, water, transport, telecom, hospitals, insurance, and real estate services without requiring a lawyer.'
      ],
      te: [
        'ఉచిత న్యాయ సహాయం (సెక్షన్ 12): మహిళలు, పిల్లలు, SC/ST, దివ్యాంగులు, కార్మికులకు ఆదాయ పరిమితి లేకుండా; ఇతరులకు వార్షిక ఆదాయం ₹3 లక్షల లోపు ఉంటే ఉచిత న్యాయవాది & కోర్టు ఫీజు మినహాయింపు లభిస్తుంది.',
        'లోక్ అదాలత్: సివిల్, కుటుంబ, ప్రమాద, బ్యాంకు & చలాన్ కేసులకు ఫీజు లేకుండా శాశ్వత రాజీ తీర్పు.',
        'పర్మనెంట్ లోక్ అదాలత్: విద్యుత్, నీరు, ఆసుపత్రి, బీమా & రియల్ ఎస్టేట్ సేవల వివాదాలను న్యాయవాది లేకుండానే పరిష్కరిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Apply online directly on the NALSA / TSLSA Legal Aid Application Portal (nalsa.gov.in), dial 15100, or walk into the District Legal Services Authority (DLSA) inside your District Court complex.',
        'For Lok Adalat / Permanent Lok Adalat: Submit a simple written application with copies of dispute records at your DLSA counter.',
        'For Anti-Corruption Complaints against Telangana public servants: File Form I + Form II affidavit (₹150) at Telangana Lokayukta (Basheerbagh, Hyderabad) or report bribery traps to ACB on 1064.',
        'For Human Rights Violations (custodial abuse, police excess): File free online on HRCNet (nhrc.nic.in) addressed to Telangana State Human Rights Commission (TSHRC).'
      ],
      te: [
        'nalsa.gov.in లో ఆన్‌లైన్‌లో దరఖాస్తు చేయండి లేదా 15100కు కాల్ చేసి జిల్లా కోర్టులోని DLSA ను సంప్రదించండి.',
        'లోక్ అదాలత్ కోసం DLSA లో సాధారణ దరఖాస్తు సమర్పించండి.',
        'ప్రభుత్వ ఉద్యోగుల అవినీతిపై తెలంగాణ లోకాయుక్తకు (లేదా ACB 1064), మానవ హక్కుల ఉల్లంఘనపై nhrc.nic.in లో ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'If you already have a pending civil case and both sides want a faster, cheaper resolution, ask your judge or DLSA to refer the matter to the next National Lok Adalat—any court fee you already paid is refunded upon settlement.',
      te: 'ఇప్పటికే కోర్టులో ఉన్న కేసును లోక్ అదాలత్ ద్వారా రాజీ చేసుకుంటే మీరు చెల్లించిన కోర్టు ఫీజు పూర్తిగా వాపసు వస్తుంది.'
    },
    officialLinks: [
      { label: 'NALSA / TSLSA Online Legal Aid Application', url: 'https://nalsa.gov.in' },
      { label: 'Telangana State Legal Services Authority (TSLSA)', url: 'https://tslsa.telangana.gov.in' },
      { label: 'Telangana Lokayukta Portal', url: 'https://lokayukta.telangana.gov.in' },
      { label: 'HRCNet Human Rights Complaints (TSHRC)', url: 'https://nhrc.nic.in' }
    ],
    related: ['rti-telangana', 'police-fir-zero-fir', 'tenant-rights-renting']
  }
];
