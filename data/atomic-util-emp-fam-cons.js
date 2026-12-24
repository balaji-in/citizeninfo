// Atomic Single-Requirement Guides: Utilities & Civic, Employment, Family/Women/Children, and Consumer/Cyber Safety
// Exports ATOMIC_UEFC_GUIDES (19 guides) and ATOMIC_UEFC_SOURCES (verified official deep links for all 19 guides).

export const ATOMIC_UEFC_GUIDES = [
  // =========================================================================
  // UTILITIES & CIVIC (8 guides)
  // =========================================================================
  {
    id: 'new-electricity-connection',
    category: 'utilities-civic',
    subcategoryId: 'electricity-solar',
    subcategory: { en: 'Electricity Connections & Rooftop Solar', te: 'విద్యుత్ కనెక్షన్లు & రూఫ్‌టాప్ సోలార్' },
    deptId: 'energy',
    officeType: 'praja-palana',
    checklistId: 'gruha-jyothi-lpg',
    lastEdited: '23 December 2026',
    title: {
      en: 'New Electricity Connection (TGSPDCL / TGNPDCL Fixed Charges & Load Rules)',
      te: 'కొత్త విద్యుత్ కనెక్షన్ (TGSPDCL / TGNPDCL స్థిర ఛార్జీలు & లోడ్ నిబంధనలు)'
    },
    summary: {
      en: 'Apply online for a new TGSPDCL or TGNPDCL domestic (LT-I) or commercial (LT-II) electricity meter under fixed development and deposit slabs. Single-phase applies up to 5 kW (3-phase above 5 kW), with release in 7 days (urban) or 15 days (rural).',
      te: 'TGSPDCL లేదా TGNPDCL ద్వారా కొత్త గృహ (LT-I) లేదా వాణిజ్య (LT-II) విద్యుత్ మీటర్ కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి. 5 kW వరకు సింగిల్-ఫేజ్ (పైబడితే 3-ఫేజ్) వర్తిస్తుంది; పట్టణాల్లో 7 రోజులు, గ్రామాల్లో 15 రోజుల్లో మీటర్ మంజూరవుతుంది.'
    },
    facts: {
      en: [
        { label: 'South / Hyderabad DISCOM', value: 'TGSPDCL (Online CSC / MeeSeva)' },
        { label: 'North / East TG DISCOM', value: 'TGNPDCL (tgnpdcl.com / MeeSeva)' },
        { label: 'Phase Rule', value: 'Single-Phase ≤5 kW · 3-Phase >5 kW' },
        { label: 'Release SLA (No Line Ext.)', value: '7 Days Urban · 15 Days Rural' }
      ],
      te: [
        { label: 'దక్షిణ / హైదరాబాద్ సంస్థ', value: 'TGSPDCL (ఆన్‌లైన్ CSC / మీసేవ)' },
        { label: 'ఉత్తర / తూర్పు సంస్థ', value: 'TGNPDCL (tgnpdcl.com / మీసేవ)' },
        { label: 'ఫేజ్ నిబంధన', value: 'సింగిల్-ఫేజ్ ≤5 kW · 3-ఫేజ్ >5 kW' },
        { label: 'మీటర్ మంజూరు గడువు', value: 'పట్టణం 7 రోజులు · గ్రామం 15 రోజులు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Connection Load / Category', 'Typical Fixed Slab Charges', 'Phase & Release SLA'],
        te: ['కనెక్షన్ లోడ్ / కేటగిరీ', 'సాధారణ స్థిర ఛార్జీలు', 'ఫేజ్ & మంజూరు గడువు']
      },
      rows: {
        en: [
          ['LT-I Domestic (Up to 1 kW)', '~₹500–₹1,200 (App + Dev + Security Deposit)', 'Single-Phase · 7d Urban / 15d Rural'],
          ['LT-I Domestic (2 kW – 5 kW)', '₹1,200/kW Dev + ₹200/kW Deposit + App Fee', 'Single-Phase (or optional 3-Phase ≥3 kW)'],
          ['LT-I Domestic (>5 kW – 15 kW)', 'Fixed per-kW Dev + Security + 3-Phase Meter', 'Mandatory 3-Phase · 7–15d (30d if pole needed)'],
          ['LT-II Commercial (Shops / Offices)', '₹1,200/kW Dev + ₹500–₹800/kW Deposit', 'Single-Phase ≤5 kW · 3-Phase >5 kW']
        ],
        te: [
          ['LT-I గృహ (1 kW వరకు)', '~₹500–₹1,200 (అప్లికేషన్ + డెవ్ + డిపాజిట్)', 'సింగిల్-ఫేజ్ · పట్టణం 7రో / గ్రామం 15రో'],
          ['LT-I గృహ (2 kW – 5 kW)', 'kWకు ₹1,200 డెవ్ + ₹200 డిపాజిట్ + ఫీజు', 'సింగిల్-ఫేజ్ (3 kW పైబడి ఐచ్ఛిక 3-ఫేజ్)'],
          ['LT-I గృహ (>5 kW – 15 kW)', 'kWకు స్థిర డెవ్ + డిపాజిట్ + 3-ఫేజ్ మీటర్', 'తప్పనిసరి 3-ఫేజ్ · 7–15రో (స్తంభం ఉంటే 30రో)'],
          ['LT-II వాణిజ్య (దుకాణాలు/ఆఫీసులు)', 'kWకు ₹1,200 డెవ్ + ₹500–₹800 డిపాజిట్', '≤5 kW సింగిల్-ఫేజ్ · >5 kW 3-ఫేజ్']
        ]
      }
    },
    eligibility: {
      en: [
        'Property Ownership or Legal Occupancy: Registered Sale Deed, Gift/Partition Deed, Municipal Property Tax (PTIN) receipt, or Occupancy Certificate (for apartments). Tenants may apply with owner NOC + ₹100 Indemnity Bond + 3× security deposit.',
        'DISCOM Jurisdiction: Hyderabad, Rangareddy, Medchal, Sangareddy, Nalgonda, Suryapet, Mahabubnagar, Siddipet, Yadadri, Vikarabad & Medak fall under TGSPDCL; Warangal, Karimnagar, Khammam, Nizamabad, Adilabad & northern districts fall under TGNPDCL.',
        'Multi-Storey & Transformer Rule: Apartments with >15m height or total contracted load >15–20 kW (or commercial loads requiring a dedicated DTR) need an Occupancy Certificate (OC) / TG-bPASS clearance and CEIG electrical safety inspection.'
      ],
      te: [
        'యాజమాన్య / నివాస ధృవీకరణ: రిజిస్టర్డ్ సేల్ డీడ్, గిఫ్ట్ డీడ్, మున్సిపల్ ఇంటి పన్ను (PTIN) లేదా OC ఉండాలి. అద్దెదారులు యజమాని NOC + ₹100 ఇండెమ్నిటీ బాండ్ + 3× డిపాజిట్‌తో దరఖాస్తు చేయవచ్చు.',
        'విద్యుత్ సంస్థ పరిధి: హైదరాబాద్, రంగారెడ్డి, మేడ్చల్, సంగారెడ్డి, నల్గొండ, మహబూబ్‌నగర్ & దక్షిణ జిల్లాలకు TGSPDCL; వరంగల్, కరీంనగర్, ఖమ్మం, నిజామాబాద్, ఆదిలాబాద్ & ఉత్తర జిల్లాలకు TGNPDCL.',
        'అపార్ట్‌మెంట్ & ట్రాన్స్‌ఫార్మర్ నిబంధన: 15 మీటర్ల పైబడిన భవనాలు లేదా అధిక లోడ్ ఉన్న అపార్ట్‌మెంట్లకు TG-bPASS OC మరియు CEIG విద్యుత్ భద్రతా అనుమతి తప్పనిసరి.'
      ]
    },
    steps: {
      en: [
        'Open TGSPDCL Online CSC (webportal.tgsouthernpower.org/onlinecsc/) or visit your nearest MeeSeva / TGNPDCL Consumer Service Centre and choose “New Service Connection (LT)”.',
        'Select Category (LT-I Domestic or LT-II Commercial), enter connected load in kW (choose 3-phase if running 2+ ACs or >5 kW load), and upload your Aadhaar, Sale Deed/PTIN, and site photo showing the nearest electric pole.',
        'Pay the transparent fixed Application Fee, Development Charges, and Security Deposit online and save your NR (New Registration) Number.',
        'The Assistant Engineer (AE) conducts field feasibility inspection; if an LT pole is within 30m, your meter is fixed and energized within 7 days (urban) or 15 days (rural) with a 9-digit USC Number.'
      ],
      te: [
        'TGSPDCL Online CSC పోర్టల్ (webportal.tgsouthernpower.org/onlinecsc/) లేదా సమీప మీసేవ / TGNPDCL కేంద్రంలో “New Service Connection (LT)” ఎంచుకోండి.',
        'కేటగిరీ (LT-I గృహ లేదా LT-II వాణిజ్య), అవసరమైన లోడ్ (kW) నమోదు చేసి ఆధార్, సేల్ డీడ్/PTIN మరియు సమీప విద్యుత్ స్తంభం ఫోటో అప్‌లోడ్ చేయండి.',
        'నిర్ణీత అప్లికేషన్ ఫీజు, డెవలప్‌మెంట్ ఛార్జీలు & సెక్యూరిటీ డిపాజిట్ ఆన్‌లైన్‌లో చెల్లించి NR (రిజిస్ట్రేషన్) నంబర్ భద్రపరుచుకోండి.',
        'AE ఫీల్డ్ తనిఖీ తర్వాత సమీప స్తంభం అందుబాటులో ఉంటే పట్టణాల్లో 7 రోజుల్లో, గ్రామాల్లో 15 రోజుల్లో మీటర్ బిగించి 9 అంకెల USC నంబర్ ఇస్తారు.'
      ]
    },
    tips: {
      en: 'Never pay cash to linemen or middlemen for “pole charges”—all TGERC fixed charges and any genuine line-extension estimates must be paid strictly via an official online CSC / MeeSeva DD or receipt.',
      te: '“స్తంభం ఖర్చులు” పేరుతో లైన్‌మెన్ లేదా దళారులకు నగదు ఇవ్వకండి—అన్ని TGERC స్థిర ఛార్జీలు & అంచనాలు అధికారిక ఆన్‌లైన్ CSC / మీసేవ రసీదు ద్వారా మాత్రమే చెల్లించండి.'
    },
    officialLinks: [
      { label: 'TGSPDCL Online CSC (New Connection & Load)', url: 'https://webportal.tgsouthernpower.org/onlinecsc/' },
      { label: 'TGNPDCL Consumer LT Services (North TG)', url: 'https://tgnpdcl.com/Menu/KnowYourBillLT' },
      { label: 'Telangana MeeSeva Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['electricity-meter-title-transfer', 'electricity-bill-outage-1912', 'pm-surya-ghar-solar']
  },
  {
    id: 'electricity-meter-title-transfer',
    category: 'utilities-civic',
    subcategoryId: 'electricity-solar',
    subcategory: { en: 'Electricity Connections & Rooftop Solar', te: 'విద్యుత్ కనెక్షన్లు & రూఫ్‌టాప్ సోలార్' },
    deptId: 'energy',
    officeType: 'meeseva',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Electricity Meter Name / Title Transfer After Buying a Home',
      te: 'ఇల్లు కొన్న తర్వాత విద్యుత్ మీటర్ పేరు మార్పు (Title Transfer)'
    },
    summary: {
      en: 'Step-by-step process to transfer a TGSPDCL or TGNPDCL USC electricity meter into the new homeowner’s name (or legal heir after death) online or via MeeSeva for ₹25–₹50 with zero forfeiture of existing security deposit.',
      te: 'ఇల్లు/ఫ్లాట్ కొనుగోలు చేసిన తర్వాత లేదా యజమాని మరణానంతరం వారసుల పేరుపై TGSPDCL / TGNPDCL విద్యుత్ మీటర్ పేరు మార్చుకునే (Title Transfer) పూర్తి ఆన్‌లైన్ & మీసేవ విధానం.'
    },
    facts: {
      en: [
        { label: 'Application Fee', value: '₹25 – ₹50 (Nominal CSC / MeeSeva Fee)' },
        { label: 'Security Deposit Rule', value: 'Zero forfeiture — transfers to new owner' },
        { label: 'Processing SLA', value: '7 – 15 Working Days (Next Billing Cycle)' },
        { label: 'Key Prerequisite', value: 'Zero pending electricity bill arrears' }
      ],
      te: [
        { label: 'దరఖాస్తు రుసుము', value: '₹25 – ₹50 (నామమాత్రపు ఫీజు)' },
        { label: 'సెక్యూరిటీ డిపాజిట్', value: 'నష్టం లేదు — కొత్త యజమానికి బదిలీ' },
        { label: 'గడువు సమయం', value: '7 – 15 పని దినాలు (తదుపరి బిల్లులో)' },
        { label: 'తప్పనిసరి షరతు', value: 'పాత విద్యుత్ బకాయిలు ₹0 ఉండాలి' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Transfer Reason', 'Mandatory Proof Documents', 'Fee & Deposit Treatment'],
        te: ['పేరు మార్పు కారణం', 'తప్పనిసరి పత్రాలు', 'ఫీజు & డిపాజిట్ నిబంధన']
      },
      rows: {
        en: [
          ['Property Purchase (Resale / Builder Flat)', 'Registered Sale Deed + Latest Paid Bill + ₹100 Indemnity Bond', '₹25–₹50 fee · Old deposit carried forward'],
          ['Legal Heir (After Owner’s Death)', 'Death Certificate + Family Member Cert + Co-heir NOCs', '₹25–₹50 fee · Zero deposit loss'],
          ['Family Gift / Partition / Will', 'Registered Gift / Partition Deed or Probated Will + Paid Bill', '₹25–₹50 fee · Existing USC No. unchanged'],
          ['Spelling / Minor Name Correction', 'Aadhaar + Sale Deed / PTIN + Latest Bill Copy', '₹25–₹50 fee · Updated in next cycle']
        ],
        te: [
          ['ఆస్తి కొనుగోలు (ఇల్లు / ఫ్లాట్)', 'రిజిస్టర్డ్ సేల్ డీడ్ + తాజా చెల్లించిన బిల్లు + ₹100 బాండ్', '₹25–₹50 ఫీజు · పాత డిపాజిట్ కొనసాగుతుంది'],
          ['వారసత్వ బదిలీ (యజమాని మరణం)', 'మరణ ధృవీకరణ + ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ + వారసుల NOC', '₹25–₹50 ఫీజు · డిపాజిట్ కోల్పోరు'],
          ['కుటుంబ గిఫ్ట్ / పంపకాలు / వీలునామా', 'రిజిస్టర్డ్ గిఫ్ట్/పార్టిషన్ డీడ్ + తాజా బిల్లు', '₹25–₹50 ఫీజు · పాత USC నంబర్ మారదు'],
          ['పేరు అక్షర దోషం సవరణ', 'ఆధార్ + సేల్ డీడ్/PTIN + తాజా బిల్లు', '₹25–₹50 ఫీజు · తదుపరి బిల్లులో మార్పు']
        ]
      }
    },
    eligibility: {
      en: [
        'Why Title Transfer Matters: Your bill must match the actual owner or resident to claim Gruha Jyothi 200-unit free power cleanly, pass PM Surya Ghar ₹78,000 solar subsidy bank checks, and serve as valid address KYC.',
        'Seller Signature Optional: If the seller is unavailable, you can still transfer the meter unilaterally using your Registered Sale Deed plus a notarized ₹100 Non-Judicial Stamp Paper Indemnity Bond.',
        'Zero Arrears Check: Clear the latest monthly electricity bill completely before applying; any unpaid arrears or pending vigilance dues automatically halt title transfer approval.'
      ],
      te: [
        'పేరు మార్పు ఎందుకు ముఖ్యం: గృహ జ్యోతి 200 యూనిట్ల ఉచిత విద్యుత్, PM సూర్య ఘర్ ₹78,000 సోలార్ సబ్సిడీ (మీటర్ యజమాని పేరు & బ్యాంకు ఖాతా సరిపోలాలి) మరియు అడ్రస్ ప్రూఫ్ కోసం మీటర్ మీ పేరుపై ఉండటం తప్పనిసరి.',
        'పాత యజమాని సంతకం లేకున్నా అవకాశం: పాత యజమాని అందుబాటులో లేకపోయినా రిజిస్టర్డ్ సేల్ డీడ్ + ₹100 నాన్-జుడీషియల్ స్టాంప్ పేపర్‌పై నోటరీ ఇండెమ్నిటీ బాండ్‌తో పేరు మార్చుకోవచ్చు.',
        'బకాయిలు ఉండకూడదు: దరఖాస్తుకు ముందు తాజా విద్యుత్ బిల్లు పూర్తిగా చెల్లించి ఉండాలి; బకాయిలు ఉంటే దరఖాస్తు ఆగిపోతుంది.'
      ]
    },
    steps: {
      en: [
        'Pay the latest bill on your 9-digit USC Number and download the ₹0-due payment receipt.',
        'Prepare PDFs (<2 MB) of: (1) Registered Sale Deed (or Death Cert + Family Member Cert for heirs), (2) New owner’s Aadhaar & photo, (3) ₹100 Indemnity Bond (format available on the CSC portal), and (4) Latest Electricity Bill.',
        'Log in to TGSPDCL Online CSC (webportal.tgsouthernpower.org/onlinecsc/) or visit MeeSeva / TGNPDCL CSC, select “Title Transfer / Name Change”, enter your USC Number, upload documents, and pay ₹25–₹50.',
        'Track your Registration Number online; once the Assistant Accounts Officer (AAO) verifies the deed, your new name prints automatically from the very next monthly bill while your old USC Number and security deposit stay intact.'
      ],
      te: [
        'మీ 9 అంకెల USC నంబర్‌పై తాజా బిల్లు పూర్తిగా చెల్లించి రసీదు డౌన్‌లోడ్ చేయండి.',
        'ఈ పత్రాలను PDFగా సిద్ధం చేయండి: (1) రిజిస్టర్డ్ సేల్ డీడ్ (లేదా మరణ + ఫ్యామిలీ మెంబర్ సర్టిఫికెట్), (2) కొత్త యజమాని ఆధార్ & ఫోటో, (3) ₹100 ఇండెమ్నిటీ బాండ్, (4) తాజా బిల్లు.',
        'TGSPDCL Online CSC పోర్టల్ లేదా మీసేవ / TGNPDCL కేంద్రంలో “Title Transfer / Name Change” ఎంచుకుని పత్రాలు అప్‌లోడ్ చేసి ₹25–₹50 చెల్లించండి.',
        'AAO పత్రాలను ధృవీకరించిన తర్వాత మీ పాత USC నంబర్ & డిపాజిట్ మారకుండానే తదుపరి నెల బిల్లులో మీ కొత్త పేరు ముద్రించబడుతుంది.'
      ]
    },
    tips: {
      en: 'Wait until your updated name appears on the monthly bill before submitting a PM Surya Ghar solar subsidy application—otherwise MNRE/DISCOM portal name-mismatch checks will delay your ₹78,000 subsidy.',
      te: 'PM సూర్య ఘర్ సోలార్ సబ్సిడీకి దరఖాస్తు చేసే ముందు విద్యుత్ బిల్లులో మీ పేరు మారే వరకు వేచి ఉండండి—లేకపోతే పేరు తేడా వల్ల ₹78,000 సబ్సిడీ ఆలస్యమవుతుంది.'
    },
    officialLinks: [
      { label: 'TGSPDCL Online CSC — Title Transfer', url: 'https://webportal.tgsouthernpower.org/onlinecsc/' },
      { label: 'TGNPDCL Consumer Portal (Know Your LT Bill)', url: 'https://tgnpdcl.com/Menu/KnowYourBillLT' },
      { label: 'Telangana MeeSeva Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['new-electricity-connection', 'pm-surya-ghar-solar', 'electricity-bill-outage-1912']
  },
  {
    id: 'electricity-bill-outage-1912',
    category: 'utilities-civic',
    subcategoryId: 'electricity-solar',
    subcategory: { en: 'Electricity Connections & Rooftop Solar', te: 'విద్యుత్ కనెక్షన్లు & రూఫ్‌టాప్ సోలార్' },
    deptId: 'energy',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Paying Electricity Bills Online, High-Bill Disputes & 1912 Outage Reporting',
      te: 'ఆన్‌లైన్ విద్యుత్ బిల్లు చెల్లింపు, అధిక బిల్లు ఫిర్యాదు & 1912 కరెంటు అంతరాయాలు'
    },
    summary: {
      en: 'Pay TGSPDCL & TGNPDCL bills directly online with zero convenience surcharge, inspect USC consumption history, request official meter accuracy testing for sudden high bills, escalate to CGRF, and report power cuts or sparks on 1912.',
      te: 'TGSPDCL & TGNPDCL బిల్లులను నేరుగా ఆన్‌లైన్‌లో చెల్లించడం, USC బిల్లు చరిత్ర చూడటం, అనుమానాస్పద అధిక బిల్లుపై మీటర్ టెస్టింగ్ & CGRF అప్పీల్ మరియు 24×7 1912 కరెంటు ఫిర్యాదుల పూర్తి గైడ్.'
    },
    facts: {
      en: [
        { label: '24×7 Power Helpline', value: '1912 (Outages, Fuse, Sparks, Billing)' },
        { label: 'TGSPDCL Pay Portal', value: 'tgsouthernpower.org/pay-your-bill' },
        { label: 'TGNPDCL Pay Portal', value: 'tgnpdcl.com/Menu/OnlinePayBIll' },
        { label: 'Meter Testing Fee', value: '₹100 (1-Ph) · ₹300 (3-Ph) — refunded if faulty' }
      ],
      te: [
        { label: '24×7 విద్యుత్ హెల్ప్‌లైన్', value: '1912 (ఫ్యూజ్, ట్రాన్స్‌ఫార్మర్, బిల్లు)' },
        { label: 'TGSPDCL బిల్లు పోర్టల్', value: 'tgsouthernpower.org/pay-your-bill' },
        { label: 'TGNPDCL బిల్లు పోర్టల్', value: 'tgnpdcl.com/Menu/OnlinePayBIll' },
        { label: 'మీటర్ పరీక్ష ఫీజు', value: '₹100 (1-Ph) · ₹300 (3-Ph) — లోపముంటే రీఫండ్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Issue / Complaint Type', 'Official Channel', 'Guaranteed Resolution SLA'],
        te: ['సమస్య / ఫిర్యాదు రకం', 'అధికారిక వేదిక', 'నిర్ణీత పరిష్కార గడువు']
      },
      rows: {
        en: [
          ['Normal Fuse-Off / Local Outage', 'Dial 1912 (give 9-digit USC No.)', '4 Hours Urban · 8–12 Hours Rural'],
          ['Distribution Transformer (DTR) Failure', 'Dial 1912 / Section AE', '24 Hours Urban · 48 Hours Rural'],
          ['Faulty / Fast-Running Meter Challenge', 'Online CSC / ERO (₹100–₹300 test fee)', 'Testing within 7–15 days; excess credited'],
          ['Unresolved Billing / Arrears Dispute', 'CGRF (Consumer Grievance Redressal Forum)', 'Free filing; binding order within 45 days']
        ],
        te: [
          ['ఫ్యూజ్-ఆఫ్ / స్థానిక కరెంటు కోత', '1912కు కాల్ చేయండి (USC నంబర్ ఇవ్వండి)', 'పట్టణం 4 గంటలు · గ్రామం 8–12 గంటలు'],
          ['ట్రాన్స్‌ఫార్మర్ (DTR) వైఫల్యం', '1912 / సెక్షన్ AE', 'పట్టణం 24 గంటలు · గ్రామం 48 గంటలు'],
          ['వేగంగా తిరిగే / లోపభూయిష్ట మీటర్', 'ఆన్‌లైన్ CSC / ERO (₹100–₹300 ఫీజు)', '7–15 రోజుల్లో పరీక్ష; అదనపు బిల్లు సర్దుబాటు'],
          ['పరిష్కారం కాని బిల్లు వివాదం', 'CGRF (వినియోగదారుల ఫిర్యాదుల ఫోరమ్)', 'ఉచిత దాఖలు; 45 రోజుల్లో ఆదేశాలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Use Only Authentic DISCOM Domains: TGSPDCL is tgsouthernpower.org and TGNPDCL is tgnpdcl.com (always .com—never click SMS/WhatsApp “power disconnection tonight” links or pay to personal UPI IDs).',
        'Disputing a Sudden High Bill: Compare the printed “Present Reading” on your bill with the actual kWh shown on your physical meter. For misread digits, request a free Spot Bill Revision at your local ERO.',
        'CGRF & Electricity Ombudsman: If your ERO or ADE fails to fix a billing error, wrong tariff category, or burnt-meter estimate, file a free petition with the DISCOM CGRF and then the Telangana Vidyut Ombudsman.'
      ],
      te: [
        'అధికారిక వెబ్‌సైట్లే వాడండి: TGSPDCL (tgsouthernpower.org) మరియు TGNPDCL (tgnpdcl.com మాత్రమే)—“ఈ రాత్రి కరెంటు కట్ అవుతుంది” అనే నకిలీ SMS/WhatsApp లింకులను ఎప్పుడూ క్లిక్ చేయకండి.',
        'అకస్మాత్తుగా అధిక బిల్లు వస్తే: ముందుగా బిల్లుపై ఉన్న “ప్రస్తుత రీడింగ్” ను మీ మీటర్‌పై ఉన్న kWh రీడింగ్‌తో సరిపోల్చండి. రీడింగ్ తప్పుగా ఉంటే మీ స్థానిక ERO కార్యాలయంలో ఉచితంగా బిల్లు సవరించుకోవచ్చు.',
        'CGRF & విద్యుత్ అంబుడ్స్‌మన్: ERO/ADE వద్ద సమస్య పరిష్కారం కాకపోతే DISCOM CGRF ఫోరమ్‌లో ఉచితంగా ఫిర్యాదు చేయవచ్చు; అక్కడా న్యాయం జరగకపోతే తెలంగాణ విద్యుత్ అంబుడ్స్‌మన్‌ను ఆశ్రయించవచ్చు.'
      ]
    },
    steps: {
      en: [
        'To pay bills or inspect history: Visit tgsouthernpower.org/pay-your-bill (South TG/Hyderabad) or tgnpdcl.com/Menu/OnlinePayBIll & tgnpdcl.com/Menu/KnowYourBillLT (North TG) and enter your 9-digit USC Number.',
        'For power cuts, low voltage, or sparking wires: Call 1912 (24×7), state your USC Number and landmark, and note the SMS Complaint Docket Number.',
        'To challenge a defective or fast meter: Submit a “Meter Testing / Billing Complaint” on TGSPDCL Online CSC (or your local ERO) with the ₹100/₹300 test fee; the DISCOM must install a check meter or test in its MRT lab in your presence.',
        'If the meter fails accuracy limits (±2.5%), the test fee is refunded and the DISCOM must revise your past 3–6 months of excess bills automatically.'
      ],
      te: [
        'బిల్లు చెల్లింపు / చరిత్ర కోసం tgsouthernpower.org/pay-your-bill (దక్షిణ TG) లేదా tgnpdcl.com/Menu/OnlinePayBIll (ఉత్తర TG) లో మీ 9 అంకెల USC నంబర్ నమోదు చేయండి.',
        'కరెంటు పోయినా, లో-వోల్టేజ్ లేదా తీగలు మంటలు వచ్చినా 24×7 హెల్ప్‌లైన్ 1912కు కాల్ చేసి SMS ఫిర్యాదు నంబర్ భద్రపరుచుకోండి.',
        'మీటర్ లోపంపై TGSPDCL Online CSC లేదా ERO లో ₹100/₹300 ఫీజుతో “Meter Testing” కు దరఖాస్తు చేయండి; మీ సమక్షంలోనే MRT ల్యాబ్‌లో పరీక్షిస్తారు.',
        'మీటర్ లోపం నిర్ధారణ అయితే పరీక్ష ఫీజు తిరిగి ఇచ్చి గత 3–6 నెలల అదనపు బిల్లును సవరిస్తారు.'
      ]
    },
    tips: {
      en: 'Ignore “Bill unpaid — power disconnects at 9:30 PM” scam SMS or calls. DISCOMs never ask you to install AnyDesk/TeamViewer or call a personal mobile—verify only via your USC Number on the official portal or 1912.',
      te: '“బిల్లు కట్టలేదు, రాత్రి 9:30కు కరెంటు కట్” అనే మోసపూరిత SMS/కాల్స్ నమ్మకండి. విద్యుత్ సంస్థలు ఎప్పుడూ AnyDesk వంటి యాప్స్ ఇన్‌స్టాల్ చేయమని అడగవు; అధికారిక పోర్టల్ లేదా 1912లోనే తనిఖీ చేయండి.'
    },
    officialLinks: [
      { label: 'TGSPDCL Online Bill Payment', url: 'https://tgsouthernpower.org/pay-your-bill' },
      { label: 'TGNPDCL Online Bill Payment (North TG)', url: 'https://tgnpdcl.com/Menu/OnlinePayBIll' },
      { label: 'TGNPDCL Know Your LT Bill History', url: 'https://tgnpdcl.com/Menu/KnowYourBillLT' },
      { label: 'TGSPDCL Online CSC (Meter Testing / Complaints)', url: 'https://webportal.tgsouthernpower.org/onlinecsc/' }
    ],
    related: ['new-electricity-connection', 'electricity-meter-title-transfer', 'cyber-fraud-1930']
  },
  {
    id: 'hmwssb-20kl-free-water',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'HMWSSB 20,000 Litres Free Drinking Water (Aadhaar / CAN Linking)',
      te: 'HMWSSB నెలకు 20,000 లీటర్ల ఉచిత తాగునీరు (ఆధార్ / CAN లింకింగ్)'
    },
    summary: {
      en: 'How Greater Hyderabad and ORR domestic households activate the first 20,000 litres/month free drinking water benefit by linking their Aadhaar to their 9-digit HMWSSB CAN with a functional water meter.',
      te: 'గ్రేటర్ హైదరాబాద్ & ORR పరిధిలోని గృహ వినియోగదారులు పనిచేసే వాటర్ మీటర్‌తో తమ 9 అంకెల CAN నంబర్‌కు ఆధార్ లింక్ చేసి నెలకు 20,000 లీటర్ల ఉచిత తాగునీరు పొందే పూర్తి విధానం.'
    },
    facts: {
      en: [
        { label: 'Free Quota', value: 'First 20,000 Litres (20 KL) / Month Free' },
        { label: 'Coverage Area', value: 'GHMC & ORR Municipalities (HMWSSB)' },
        { label: 'Mandatory Step', value: '9-Digit CAN + Aadhaar OTP + Working Meter' },
        { label: 'Water Helpline', value: '155313 (24×7 Metro Customer Care)' }
      ],
      te: [
        { label: 'ఉచిత నీటి పరిమితి', value: 'నెలకు మొదటి 20,000 లీటర్లు (20 KL) ఉచితం' },
        { label: 'వర్తించే ప్రాంతం', value: 'GHMC & ORR మున్సిపాలిటీలు (HMWSSB)' },
        { label: 'తప్పనిసరి షరతు', value: '9 అంకెల CAN + ఆధార్ OTP + పనిచేసే మీటర్' },
        { label: 'నీటి హెల్ప్‌లైన్', value: '155313 (24×7 మెట్రో కస్టమర్ కేర్)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Domestic Connection Type', 'Meter Requirement', 'Monthly Free Water Entitlement'],
        te: ['గృహ కనెక్షన్ రకం', 'మీటర్ నిబంధన', 'నెలవారీ ఉచిత నీటి పరిమితి']
      },
      rows: {
        en: [
          ['Independent House (Domestic CAN)', 'Functional AMR / Mechanical Meter required', 'First 20,000 L free; pay only for >20 KL'],
          ['Apartment Bulk CAN (Multi-Flat)', 'Functional bulk meter + each flat Aadhaar linked', '20,000 L × number of Aadhaar-linked flats'],
          ['Notified Slum Domestic Connection', 'Exempt from meter installation', '20,000 L/month free automatically'],
          ['Commercial / Construction CAN', 'Not eligible for free scheme', 'Billed at standard commercial HMWSSB tariff']
        ],
        te: [
          ['స్వతంత్ర ఇల్లు (డొమెస్టిక్ CAN)', 'పనిచేసే AMR / మెకానికల్ మీటర్ తప్పనిసరి', 'మొదటి 20,000L ఉచితం; అదనపు వినియోగానికే బిల్లు'],
          ['అపార్ట్‌మెంట్ బల్క్ CAN (ఫ్లాట్లు)', 'బల్క్ మీటర్ + ప్రతి ఫ్లాట్ ఆధార్ లింక్', 'ఆధార్ లింక్ చేసిన ప్రతి ఫ్లాట్‌కు 20,000L చొప్పున'],
          ['బస్తీ (Slum) గృహ కనెక్షన్', 'మీటర్ నిబంధన నుండి మినహాయింపు', 'నెలకు 20,000L స్వయంచాలకంగా ఉచితం'],
          ['వాణిజ్య / నిర్మాణ CAN', 'ఉచిత పథకానికి అర్హత లేదు', 'సాధారణ వాణిజ్య HMWSSB టారిఫ్ వర్తిస్తుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Domestic Connections Only: Applies to residential (Domestic) HMWSSB CAN holders across GHMC and ORR municipalities. Commercial, industrial, and institutional connections do not qualify.',
        'Working Water Meter Rule: Except for notified slums, non-slum houses and apartments must have a functioning HMWSSB-approved water meter; if your meter is stuck or missing, HMWSSB bills on a flat average and suspends the 20 KL waiver.',
        'Tenant & Apartment Inclusion: Tenants living in an independent house or apartment flat can link their own Aadhaar against the building/flat CAN (1 Aadhaar = 1 household benefit; cannot link the same Aadhaar to two CANs).'
      ],
      te: [
        'గృహ కనెక్షన్లకు మాత్రమే: GHMC మరియు ORR మున్సిపాలిటీలలోని HMWSSB డొమెస్టిక్ CAN వినియోగదారులకు మాత్రమే వర్తిస్తుంది; వాణిజ్య కనెక్షన్లకు వర్తించదు.',
        'పనిచేసే వాటర్ మీటర్ తప్పనిసరి: బస్తీలు మినహా ఇతర ఇళ్లు & అపార్ట్‌మెంట్లలో పనిచేసే వాటర్ మీటర్ ఉండాలి; మీటర్ ఆగిపోతే ఉచిత మినహాయింపు నిలిచిపోయి సగటు బిల్లు వస్తుంది.',
        'అద్దెదారులు & ఫ్లాట్లకు అవకాశం: అద్దెదారులు కూడా తమ నివాస CAN పై తమ ఆధార్ లింక్ చేసుకోవచ్చు (ఒక ఆధార్ ఒక్క CAN కు మాత్రమే లింక్ అవుతుంది).'
      ]
    },
    steps: {
      en: [
        'Locate your 9-digit HMWSSB CAN (Customer Account Number) from an old water bill or call 155313.',
        'Open the official HMWSSB 20KL Aadhaar Verification portal (bms.hyderabadwater.gov.in/20kl/AadharVerification) and enter your 9-digit CAN.',
        'Enter the resident/owner’s 12-digit Aadhaar Number, verify via UIDAI mobile OTP (or visit any MeeSeva / HMWSSB Customer Care Centre for biometric eKYC if mobile is not linked).',
        'For apartments with a single bulk CAN, have your RWA Secretary collect and link one Aadhaar per occupied flat on the same portal so the entire building receives 20 KL × linked flats free every month.'
      ],
      te: [
        'పాత నీటి బిల్లుపై ఉన్న మీ 9 అంకెల HMWSSB CAN నంబర్ తెలుసుకోండి లేదా 155313కు కాల్ చేయండి.',
        'అధికారిక HMWSSB 20KL పోర్టల్ (bms.hyderabadwater.gov.in/20kl/AadharVerification) తెరిచి మీ 9 అంకెల CAN నమోదు చేయండి.',
        '12 అంకెల ఆధార్ నంబర్ నమోదు చేసి OTP ద్వారా ధృవీకరించండి (మొబైల్ లింక్ లేకపోతే మీసేవ లేదా HMWSSB కేంద్రంలో బయోమెట్రిక్ eKYC చేయించండి).',
        'ఒకే బల్క్ CAN ఉన్న అపార్ట్‌మెంట్లు ప్రతి ఫ్లాట్‌కు ఒక ఆధార్ చొప్పున లింక్ చేస్తే మొత్తం ఫ్లాట్ల సంఖ్య ప్రకారం నెలకు 20 KL × ఫ్లాట్లు ఉచితంగా లభిస్తాయి.'
      ]
    },
    tips: {
      en: 'Even if your monthly consumption stays below 20,000 litres and your current bill shows ₹0, check your HMWSSB bill periodically for any past pre-scheme arrears—old arrears still accrue late-payment interest until cleared.',
      te: 'మీ నెలవారీ బిల్లు ₹0 వస్తున్నప్పటికీ, పథకానికి ముందు ఉన్న పాత బకాయిలు ఏవైనా ఉన్నాయేమో బిల్లులో తనిఖీ చేసి చెల్లించండి—పాత బకాయిలపై వడ్డీ పడుతూనే ఉంటుంది.'
    },
    officialLinks: [
      { label: 'HMWSSB 20,000L Free Water Aadhaar Verification', url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification' },
      { label: 'HMWSSB Online Water Bill Check & Payment', url: 'https://www.hyderabadwater.gov.in/en/index.php/services/customers-services/pay-bill-billdesk' }
    ],
    related: ['hmwssb-new-connection-tankers', 'cdma-municipal-water-tap', 'ghmc-civic-grievances']
  },
  {
    id: 'hmwssb-new-connection-tankers',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'HMWSSB New Water & Sewerage Connection, Bill Pay & 155313 Tankers',
      te: 'HMWSSB కొత్త నల్లా & డ్రైనేజీ కనెక్షన్, బిల్లు చెల్లింపు & 155313 ట్యాంకర్లు'
    },
    summary: {
      en: 'Apply online through the HMWSSB Single-Window Cell for a new domestic or apartment water & sewerage connection, pay water bills online, book fixed-tariff 5,000L / 10,000L Metro Water tankers on 155313, and report sewage overflows.',
      te: 'HMWSSB సింగిల్-విండో సెల్ ద్వారా కొత్త గృహ/అపార్ట్‌మెంట్ నల్లా & డ్రైనేజీ కనెక్షన్ దరఖాస్తు, ఆన్‌లైన్ బిల్లు చెల్లింపు, 155313 ద్వారా ప్రభుత్వ ధరకే 5,000L/10,000L ట్యాంకర్ బుకింగ్ మరియు డ్రైనేజీ ఫిర్యాదులు.'
    },
    facts: {
      en: [
        { label: '24×7 Tanker & Sewage', value: '155313 (Metro Customer Care)' },
        { label: '5,000 L Domestic Tanker', value: '₹500 Official Fixed Tariff (within GHMC)' },
        { label: '10,000 L Domestic Tanker', value: '₹850 Official Fixed Tariff (approx.)' },
        { label: 'New Connection Portal', value: 'HMWSSB Single-Window Cell (Online)' }
      ],
      te: [
        { label: '24×7 ట్యాంకర్ & డ్రైనేజీ', value: '155313 (మెట్రో కస్టమర్ కేర్)' },
        { label: '5,000 L గృహ ట్యాంకర్', value: '₹500 అధికారిక స్థిర ధర (GHMC లో)' },
        { label: '10,000 L గృహ ట్యాంకర్', value: '~₹850 అధికారిక స్థిర ధర' },
        { label: 'కొత్త కనెక్షన్ పోర్టల్', value: 'HMWSSB సింగిల్-విండో సెల్ (ఆన్‌లైన్)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['HMWSSB Service', 'Official Fixed Fee / Tariff', 'Delivery / Processing SLA'],
        te: ['HMWSSB సేవ', 'అధికారిక స్థిర ఫీజు / ధర', 'గడువు సమయం']
      },
      rows: {
        en: [
          ['5,000 L Domestic Water Tanker (155313)', '₹500 (vs ₹1,200–₹1,800 private tankers)', '24–48 hours (OTP delivery confirmation)'],
          ['10,000 L Domestic Water Tanker (155313)', '₹850 (vs ₹2,200+ private tankers)', '24–48 hours (track via SMS token)'],
          ['New 15 mm Domestic Water + Sewerage', 'Connection + Road-Cutting + Meter Fee per slab', '15–30 days via Single-Window Cell'],
          ['Sewage Overflow / Air-Valve / Pipeline Leak', '₹0 (Free civic maintenance)', '24–48 hours via 155313 docket']
        ],
        te: [
          ['5,000 L గృహ వాటర్ ట్యాంకర్ (155313)', '₹500 (ప్రైవేట్ ట్యాంకర్ ₹1,200–₹1,800)', '24–48 గంటలు (OTP డెలివరీ ధృవీకరణ)'],
          ['10,000 L గృహ వాటర్ ట్యాంకర్ (155313)', '₹850 (ప్రైవేట్ ట్యాంకర్ ₹2,200+)', '24–48 గంటలు (SMS టోకెన్ ట్రాకింగ్)'],
          ['కొత్త 15 mm గృహ నల్లా + డ్రైనేజీ', 'కనెక్షన్ + రోడ్-కటింగ్ + మీటర్ ఫీజు శ్లాబ్', 'సింగిల్-విండో సెల్ ద్వారా 15–30 రోజులు'],
          ['డ్రైనేజీ పొంగిపొర్లడం / పైప్ లీకేజ్', '₹0 (ఉచిత మరమ్మతు)', '155313 ఫిర్యాదుపై 24–48 గంటలు']
        ]
      }
    },
    eligibility: {
      en: [
        'New Connection Documents: Registered Sale Deed / Ownership proof, GHMC/Municipal Property Tax (PTIN) receipt, TG-bPASS Building Permission / OC (for apartments >200 sq. m), and Aadhaar.',
        'Fixed Tanker Booking Rights: Any Greater Hyderabad / ORR resident (with or without an active CAN) can book official Metro Water tankers via 155313 or the HMWSSB mobile app at regulated tariffs—avoiding summer private-tanker overcharging.',
        'Mandatory Rainwater Harvesting Pit: Plots ≥300 sq. m must maintain a functional Rainwater Harvesting (RWH) pit to avoid HMWSSB water-connection penalties or tanker priority delays.'
      ],
      te: [
        'కొత్త కనెక్షన్ పత్రాలు: రిజిస్టర్డ్ సేల్ డీడ్, ఇంటి పన్ను (PTIN) రసీదు, TG-bPASS అనుమతి/OC (200 చ.మీ పైబడిన అపార్ట్‌మెంట్లకు) మరియు ఆధార్.',
        'అధికారిక ట్యాంకర్ బుకింగ్: హైదరాబాద్/ORR నివాసితులు (CAN ఉన్నా లేకున్నా) వేసవిలో ప్రైవేట్ ట్యాంకర్ల అధిక ధరలు తప్పించుకుని 155313 ద్వారా ప్రభుత్వ ధరకే మెట్రో ట్యాంకర్ బుక్ చేసుకోవచ్చు.',
        'ఇంకుడు గుంత నిబంధన: 300 చ.మీ పైబడిన ప్లాట్లలో ఇంకుడు గుంత (Rainwater Harvesting Pit) ఉండటం తప్పనిసరి.'
      ]
    },
    steps: {
      en: [
        'For a New Water & Sewerage Connection: Visit HMWSSB Single-Window Cell online (hyderabadwater.gov.in), upload Sale Deed, PTIN, building plan & Aadhaar, and pay the inspection/connection estimate online after field verification.',
        'For Online Bill Payment: Open the HMWSSB BillDesk payment link, enter your 9-digit CAN, verify the due amount, and pay via UPI/NetBanking with instant digital receipt.',
        'To Book a 5,000L / 10,000L Tanker: Call 155313 (or use the HMWSSB Citizen App), provide your CAN or address pin, pay online or upon delivery, and share the Delivery OTP with the driver ONLY after the full tanker is emptied into your sump.',
        'For Sewage Overflow, Contaminated Water, or Broken Manhole Covers: Call 155313 immediately and record the 10-digit Docket Number for escalation to the Area Manager.'
      ],
      te: [
        'కొత్త నల్లా & డ్రైనేజీ కనెక్షన్ కోసం HMWSSB సింగిల్-విండో సెల్‌లో సేల్ డీడ్, PTIN, ప్లాన్ & ఆధార్ అప్‌లోడ్ చేసి ఫీల్డ్ తనిఖీ తర్వాత ఆన్‌లైన్‌లో ఫీజు చెల్లించండి.',
        'ఆన్‌లైన్ బిల్లు చెల్లింపు కోసం HMWSSB బిల్లు పోర్టల్‌లో మీ 9 అంకెల CAN నమోదు చేసి UPI/నెట్‌బ్యాంకింగ్ ద్వారా చెల్లించండి.',
        '5,000L / 10,000L ట్యాంకర్ బుకింగ్ కోసం 155313కు కాల్ చేయండి; ట్యాంకర్ నీరు పూర్తిగా సంప్‌లో పోసిన తర్వాతే డ్రైవర్‌కు డెలివరీ OTP చెప్పండి.',
        'డ్రైనేజీ పొంగిపొర్లడం, కలుషిత నీరు లేదా తెరిచిన మ్యాన్‌హోల్స్‌పై వెంటనే 155313కు కాల్ చేసి 10 అంకెల డాకెట్ నంబర్ తీసుకోండి.'
      ]
    },
    tips: {
      en: 'Never share your Tanker Delivery OTP over the phone before the tanker arrives at your gate—drivers are paid and tracked by HMWSSB strictly upon OTP closure.',
      te: 'ట్యాంకర్ మీ ఇంటికి వచ్చి నీరు పోయకముందే ఫోన్‌లో డెలివరీ OTP ఎప్పుడూ చెప్పకండి—OTP ఆధారంగానే HMWSSB డెలివరీ నిర్ధారిస్తుంది.'
    },
    officialLinks: [
      { label: 'HMWSSB Apply for New Water & Sewerage Connection', url: 'https://www.hyderabadwater.gov.in/en/' },
      { label: 'HMWSSB Online Bill Payment (BillDesk)', url: 'https://www.hyderabadwater.gov.in/en/index.php/services/customers-services/pay-bill-billdesk' },
      { label: 'HMWSSB 20,000L Free Water Aadhaar Verification', url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification' }
    ],
    related: ['hmwssb-20kl-free-water', 'ghmc-civic-grievances', 'cdma-municipal-water-tap']
  },
  {
    id: 'ghmc-civic-grievances',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'GHMC Civic Grievances: Streetlights, Garbage, Fogging & Tree Pruning (MyGHMC)',
      te: 'GHMC పౌర ఫిర్యాదులు: వీధి దీపాలు, చెత్త, ఫాగింగ్ & చెట్ల కొమ్మల తొలగింపు (MyGHMC)'
    },
    summary: {
      en: 'How Hyderabad residents file GPS geo-tagged complaints via the MyGHMC app or 040-2111 1111 for non-working LED streetlights, missed Swachh auto garbage collection, mosquito fogging, open stormwater manholes, and hazardous roadside tree branches.',
      te: 'హైదరాబాద్ నివాసితులు MyGHMC యాప్ లేదా 040-2111 1111 ద్వారా పనిచేయని LED వీధి దీపాలు, స్వచ్ఛ ఆటో చెత్త సేకరణ, దోమల ఫాగింగ్, తెరిచిన మ్యాన్‌హోల్స్ & ప్రమాదకర చెట్ల కొమ్మలపై జియో-ట్యాగ్డ్ ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'GHMC Call Centre', value: '040-2111 1111 (24×7 Toll-Mapped)' },
        { label: 'Official Mobile App', value: 'MyGHMC (Android / iOS — Geo-Tagged)' },
        { label: 'Monsoon / Waterlogging', value: '040-2111 1111 · DRF / HYDRAA Control' },
        { label: 'Complaint Fee', value: '₹0 (100% Free Citizen Service)' }
      ],
      te: [
        { label: 'GHMC కాల్ సెంటర్', value: '040-2111 1111 (24×7 హెల్ప్‌లైన్)' },
        { label: 'అధికారిక మొబైల్ యాప్', value: 'MyGHMC (జియో-ట్యాగ్డ్ ఫోటో ఫిర్యాదు)' },
        { label: 'వర్షాకాల అత్యవసరం', value: '040-2111 1111 · DRF / HYDRAA కంట్రోల్' },
        { label: 'ఫిర్యాదు రుసుము', value: '₹0 (పూర్తిగా ఉచిత పౌర సేవ)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Civic Issue Category', 'GHMC Wing Responsible', 'Target Resolution SLA'],
        te: ['పౌర సమస్య రకం', 'సంబంధిత GHMC విభాగం', 'పరిష్కార గడువు']
      },
      rows: {
        en: [
          ['Non-working LED Streetlight / Pole Fault', 'Electrical Wing / EESL CCMS', '48 – 72 Hours (quote Pole ID if visible)'],
          ['Missed Swachh Auto / Garbage Dump', 'Sanitation Wing (Circle AMOH)', '24 – 48 Hours'],
          ['Mosquito Fogging / Anti-Larval Spraying', 'Entomology Wing (Ward Supervisor)', '48 – 72 Hours'],
          ['Open Stormwater Catchpit / Fallen Tree', 'Engineering / Urban Biodiversity / DRF', '4 – 24 Hours (Emergency Priority)']
        ],
        te: [
          ['వెలగని LED వీధి దీపం / స్తంభం లోపం', 'ఎలక్ట్రికల్ విభాగం / EESL CCMS', '48 – 72 గంటలు (పోల్ నంబర్ ఇవ్వండి)'],
          ['స్వచ్ఛ ఆటో రాకపోవడం / చెత్త కుప్ప', 'పారిశుధ్య విభాగం (సర్కిల్ AMOH)', '24 – 48 గంటలు'],
          ['దోమల ఫాగింగ్ / లార్వా నివారణ స్ప్రే', 'ఎంటమాలజీ విభాగం', '48 – 72 గంటలు'],
          ['తెరిచిన క్యాచ్‌పిట్ / కూలిన చెట్టు కొమ్మలు', 'ఇంజనీరింగ్ / అర్బన్ బయోడైవర్సిటీ / DRF', '4 – 24 గంటలు (అత్యవసర ప్రాధాన్యత)']
        ]
      }
    },
    eligibility: {
      en: [
        'Any Resident or Commuter in GHMC Limits: You do not need to be a property owner or hold a PTIN to lodge a public streetlight, garbage, fogging, pothole, or dangerous tree complaint.',
        'Photo-Verified Closure: Officers must upload an “after-work” geo-tagged photo to close your MyGHMC ticket. If a ticket is closed falsely without work being done, you can Re-Open it directly inside the app.',
        'Bulk Construction Debris (C&D Waste): Do not dump renovation rubble on footpaths (attracts GHMC fines); book official GHMC C&D collection pickup via 040-2111 1111 at nominal per-tonne charges.'
      ],
      te: [
        'GHMC పరిధిలోని ఎవరైనా ఫిర్యాదు చేయవచ్చు: వీధి దీపాలు, చెత్త, ఫాగింగ్, గుంతలు లేదా కూలిన చెట్లపై ఫిర్యాదు చేయడానికి ఆస్తి యజమాని కానవసరం లేదు.',
        'ఫోటోతో కూడిన పరిష్కారం: అధికారులు పని పూర్తయిన తర్వాత జియో-ట్యాగ్డ్ ఫోటో అప్‌లోడ్ చేస్తేనే టికెట్ మూసివేయబడుతుంది. పని చేయకుండానే క్లోజ్ చేస్తే యాప్‌లోనే “Re-Open” చేయవచ్చు.',
        'నిర్మాణ వ్యర్థాలు (C&D Waste): ఇంటి మరమ్మతుల వ్యర్థాలను రోడ్లపై వేయకండి (జరిమానా పడుతుంది); 040-2111 1111 ద్వారా GHMC C&D పికప్ బుక్ చేసుకోండి.'
      ]
    },
    steps: {
      en: [
        'Install the official “MyGHMC” mobile app (or call 040-2111 1111) and verify your mobile number via OTP.',
        'Tap “Grievances → Register Grievance”, select the exact category (Streetlight, Sanitation, Entomology Fogging, Engineering, or Urban Biodiversity Tree Pruning), and capture a live geo-tagged photo on site.',
        'Include the nearest house number, Streetlight Pole ID (painted on the pole), or landmark and submit to receive your Grievance ID.',
        'Track live officer assignment in the app; if unresolved beyond SLA or falsely closed, tap “Re-Open” or attend the weekly Monday Prajavani at your GHMC Circle / Head Office.'
      ],
      te: [
        'అధికారిక “MyGHMC” మొబైల్ యాప్ ఇన్‌స్టాల్ చేసుకోండి (లేదా 040-2111 1111కు కాల్ చేయండి) మరియు OTP తో లాగిన్ అవ్వండి.',
        '“Grievances → Register Grievance” లో సంబంధిత విభాగం (వీధి దీపం, పారిశుధ్యం, ఫాగింగ్, చెట్ల కొమ్మలు) ఎంచుకుని అక్కడికక్కడే జియో-ట్యాగ్డ్ ఫోటో తీయండి.',
        'సమీప ఇంటి నంబర్, పోల్ ఐడీ లేదా ల్యాండ్‌మార్క్ నమోదు చేసి సబ్మిట్ చేస్తే Grievance ID వస్తుంది.',
        'అధికారి స్థితిని యాప్‌లో ట్రాక్ చేయండి; పని కాకుండానే క్లోజ్ చేస్తే “Re-Open” చేయండి లేదా సోమవారం GHMC ప్రజావాణిలో సమర్పించండి.'
      ]
    },
    tips: {
      en: 'For stormwater drains (rainwater) vs sewage drains: rainwater catchpits belong to GHMC (040-2111 1111), whereas sewage manholes and foul-water overflows belong to HMWSSB (155313)—reporting to the right agency cuts response time in half.',
      te: 'వర్షపు నీటి కాలువలు/క్యాచ్‌పిట్లు GHMC (040-2111 1111) పరిధిలోకి, మురుగునీటి మ్యాన్‌హోల్స్ HMWSSB (155313) పరిధిలోకి వస్తాయి—సరైన సంస్థకు ఫిర్యాదు చేస్తే వెంటనే పరిష్కారమవుతుంది.'
    },
    officialLinks: [
      { label: 'GHMC Citizen Property & Receipts Portal', url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main' },
      { label: 'Telangana MeeSeva Civic Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['ghmc-pet-dog-licence', 'hmwssb-new-connection-tankers', 'cdma-municipal-water-tap']
  },
  {
    id: 'ghmc-pet-dog-licence',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'GHMC Mandatory Pet Dog Registration & Annual Licence',
      te: 'GHMC తప్పనిసరి పెంపుడు కుక్క రిజిస్ట్రేషన్ & వార్షిక లైసెన్స్'
    },
    summary: {
      en: 'How Hyderabad pet parents register their pet dogs annually under the GHMC Act (₹50/year via MyGHMC app) using a valid Anti-Rabies Vaccination (ARV) certificate, plus requesting free ABC stray sterilization and anti-rabies control.',
      te: 'GHMC చట్టం ప్రకారం హైదరాబాద్ పెంపుడు కుక్కల యజమానులు యాంటీ-రేబీస్ టీకా (ARV) పత్రంతో MyGHMC యాప్ ద్వారా ఏటా ₹50కు తప్పనిసరి పెట్ లైసెన్స్ పొందడం మరియు ఉచిత ABC వీధి కుక్కల నియంత్రణ విధానం.'
    },
    facts: {
      en: [
        { label: 'Annual Licence Fee', value: '₹50 / Year per Pet Dog' },
        { label: 'Mandatory Proof', value: 'Valid Anti-Rabies Vaccination (ARV) Cert' },
        { label: 'Statutory Authority', value: 'GHMC Act (Veterinary Wing)' },
        { label: 'Stray ABC / Bite Helpline', value: '040-2111 1111 (MyGHMC Veterinary)' }
      ],
      te: [
        { label: 'వార్షిక లైసెన్స్ ఫీజు', value: 'పెంపుడు కుక్కకు ఏటా ₹50 మాత్రమే' },
        { label: 'తప్పనిసరి పత్రం', value: 'చెల్లుబాటు అయ్యే యాంటీ-రేబీస్ (ARV) పత్రం' },
        { label: 'అధికారిక విభాగం', value: 'GHMC చట్టం (వెటర్నరీ విభాగం)' },
        { label: 'వీధి కుక్కల ABC / కంట్రోల్', value: '040-2111 1111 (MyGHMC వెటర్నరీ)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['GHMC Veterinary Service', 'Official Fee', 'Key Requirement / Rule'],
        te: ['GHMC వెటర్నరీ సేవ', 'అధికారిక ఫీజు', 'ముఖ్య నిబంధన']
      },
      rows: {
        en: [
          ['New Pet Dog Registration / Annual Renewal', '₹50 / year', 'Vet-signed ARV certificate + pet & owner photo'],
          ['Stray Dog ABC Sterilization & ARV Drive', '₹0 (100% Free)', 'Request via MyGHMC; dogs returned to same area per ABC Rules'],
          ['Unlicensed Pet / Public Nuisance Penalty', 'Statutory fine / impounding notice', 'Leash + poop-scoop mandatory in public parks & streets']
        ],
        te: [
          ['కొత్త పెంపుడు కుక్క రిజిస్ట్రేషన్ / రెన్యూవల్', 'ఏటా ₹50', 'వెటర్నరీ డాక్టర్ ARV పత్రం + కుక్క & యజమాని ఫోటో'],
          ['వీధి కుక్కల ABC శస్త్రచికిత్స & టీకా', '₹0 (పూర్తిగా ఉచితం)', 'MyGHMC ద్వారా అభ్యర్థన; ABC నిబంధనల ప్రకారం తిరిగి వదులుతారు'],
          ['లైసెన్స్ లేని కుక్క / బహిరంగ అసౌకర్యం', 'చట్టపరమైన జరిమానా / నోటీసు', 'బయట నడిపేటప్పుడు లీష్ & శుభ్రత తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Under GHMC Act: Every household keeping a pet dog within Greater Hyderabad limits must obtain and renew a GHMC Pet Dog Licence every year, along with up-to-date Anti-Rabies Vaccination (ARV).',
        'RWA & Apartment Compliance: Holding an official GHMC Pet Licence and current ARV certificate legally protects responsible pet owners during RWA/society disputes while confirming the pet is vaccinated and registered.',
        'Humane ABC Rules for Strays: Under the Central Animal Birth Control (ABC) Rules 2023, relocating or harming community/stray dogs is illegal—residents should instead request free GHMC ABC sterilization and mass anti-rabies vaccination.'
      ],
      te: [
        'GHMC చట్టం ప్రకారం తప్పనిసరి: గ్రేటర్ హైదరాబాద్ పరిధిలో పెంపుడు కుక్క ఉన్న ప్రతి కుటుంబం ఏటా GHMC పెట్ లైసెన్స్ మరియు యాంటీ-రేబీస్ టీకా (ARV) పొందాలి.',
        'అపార్ట్‌మెంట్ & RWA భద్రత: అధికారిక GHMC పెట్ లైసెన్స్ & ARV సర్టిఫికెట్ ఉండటం వల్ల అపార్ట్‌మెంట్ సొసైటీ వివాదాల్లో బాధ్యతాయుత పెట్ యజమానులకు చట్టపరమైన రక్షణ లభిస్తుంది.',
        'వీధి కుక్కల నియంత్రణ నిబంధన: ABC నిబంధనలు 2023 ప్రకారం వీధి కుక్కలను హాని చేయడం లేదా ఇతర ప్రాంతాల్లో వదలడం నేరం—GHMC ద్వారా ఉచిత ABC శస్త్రచికిత్స & టీకాల కోసం అభ్యర్థించాలి.'
      ]
    },
    steps: {
      en: [
        'Get your pet dog vaccinated against rabies by a registered Veterinarian (or Govt Veterinary Hospital) and collect the stamped ARV Vaccination Certificate showing vaccine batch date and next due date.',
        'Open the MyGHMC mobile app → “Pet Dog Registration” (or visit your Zonal GHMC Veterinary Office).',
        'Enter owner name, address, pet breed, age, gender, and upload the clear pet photo, owner ID/address proof, and ARV certificate.',
        'Pay the ₹50 annual fee online; once the Zonal Veterinary Officer verifies the ARV record (typically 3–7 days), download your official Digital GHMC Pet Licence Certificate.'
      ],
      te: [
        'రిజిస్టర్డ్ వెటర్నరీ డాక్టర్ (లేదా ప్రభుత్వ పశువైద్యశాల) వద్ద మీ పెంపుడు కుక్కకు యాంటీ-రేబీస్ టీకా వేయించి సంతకం ఉన్న ARV సర్టిఫికెట్ తీసుకోండి.',
        'MyGHMC మొబైల్ యాప్‌లో “Pet Dog Registration” విభాగాన్ని తెరవండి (లేదా జోనల్ GHMC వెటర్నరీ కార్యాలయానికి వెళ్లండి).',
        'యజమాని వివరాలు, కుక్క జాతి, వయసు నమోదు చేసి కుక్క ఫోటో, యజమాని గుర్తింపు పత్రం మరియు ARV సర్టిఫికెట్ అప్‌లోడ్ చేయండి.',
        'ఆన్‌లైన్‌లో ₹50 వార్షిక ఫీజు చెల్లించండి; వెటర్నరీ అధికారి ఆమోదం (3–7 రోజులు) తర్వాత డిజిటల్ GHMC పెట్ లైసెన్స్ డౌన్‌లోడ్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'If bitten by any stray or unvaccinated dog, wash the wound with soap and running water for 15 minutes immediately. Visit the nearest Govt Area Hospital or IPM Narayanguda for free Anti-Rabies Vaccine (ARV) and Immunoglobulin.',
      te: 'వీధి కుక్క లేదా టీకా లేని కుక్క కరిస్తే వెంటనే గాయాన్ని సబ్బు & పారే నీటితో 15 నిమిషాలు శుభ్రంగా కడిగి, సమీప ప్రభుత్వ ఆసుపత్రి లేదా IPM నారాయణగూడలో ఉచిత యాంటీ-రేబీస్ టీకా వేయించుకోండి.'
    },
    officialLinks: [
      { label: 'GHMC Citizen Property & Municipal Portal', url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main' },
      { label: 'Telangana MeeSeva Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['ghmc-civic-grievances', 'hmwssb-20kl-free-water', 'cdma-municipal-water-tap']
  },
  {
    id: 'cdma-municipal-water-tap',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Non-GHMC Municipal Water Tap Connection & Mutation (CDMA eMunicipal)',
      te: 'GHMC వెలుపలి మున్సిపాలిటీల నల్లా కనెక్షన్ & పేరు మార్పు (CDMA eMunicipal)'
    },
    summary: {
      en: 'Apply for a new domestic water tap, pay monthly water bills, and transfer tap ownership across all 140+ Telangana Municipalities outside GHMC via the CDMA eMunicipal portal.',
      te: 'GHMC వెలుపల ఉన్న 140+ తెలంగాణ మున్సిపాలిటీలు & కార్పొరేషన్లలో కొత్త నల్లా కనెక్షన్, నెలవారీ నీటి బిల్లు చెల్లింపు & నల్లా పేరు మార్పును CDMA eMunicipal ద్వారా ఆన్‌లైన్‌లో పూర్తి చేయండి.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'emunicipal.telangana.gov.in (CDMA)' },
        { label: 'ULBs Covered', value: '140+ Telangana Municipalities & Corporations' },
        { label: 'Rural Piped Water', value: 'Mission Bhagiratha (1800-599-4007)' },
        { label: 'Prerequisite ID', value: 'Property Tax Assessment Number (PTIN)' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'emunicipal.telangana.gov.in (CDMA)' },
        { label: 'వర్తించే పట్టణాలు', value: '140+ తెలంగాణ మున్సిపాలిటీలు & కార్పొరేషన్లు' },
        { label: 'గ్రామీణ తాగునీరు', value: 'మిషన్ భగీరథ (1800-599-4007)' },
        { label: 'తప్పనిసరి సంఖ్య', value: 'ఇంటి పన్ను అసెస్‌మెంట్ నంబర్ (PTIN)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['CDMA eMunicipal Tap Service', 'Typical Fee / Charge', 'Statutory SLA'],
        te: ['CDMA eMunicipal నల్లా సేవ', 'సాధారణ ఫీజు / ఛార్జీ', 'నిర్ణీత గడువు']
      },
      rows: {
        en: [
          ['New Domestic Water Tap Connection', 'Donation + Connection Fee per ULB grade (low BPL slab)', '15 Working Days'],
          ['Monthly Domestic Water User Charge', '₹100 – ₹150 / month (varies by ULB grade)', 'Instant Online Receipt'],
          ['Water Tap Name Transfer / Mutation', 'Nominal mutation fee (auto-linked to Property Tax mutation)', '7 – 15 Working Days'],
          ['Tap Disconnection / Reconnection', 'Pending arrears + nominal reconnection fee', '7 Working Days']
        ],
        te: [
          ['కొత్త గృహ నల్లా కనెక్షన్', 'మున్సిపాలిటీ గ్రేడ్ ప్రకారం డొనేషన్ ఫీజు (BPLకు రాయితీ)', '15 పని దినాలు'],
          ['నెలవారీ గృహ నీటి ఛార్జీ', 'నెలకు ₹100 – ₹150 (ULB గ్రేడ్ ఆధారంగా)', 'తక్షణ ఆన్‌లైన్ రసీదు'],
          ['నల్లా పేరు మార్పు / మ్యూటేషన్', 'నామమాత్రపు ఫీజు (ఇంటి పన్ను మ్యూటేషన్‌తో లింక్)', '7 – 15 పని దినాలు'],
          ['నల్లా నిలిపివేత / పునరుద్ధరణ', 'బకాయిలు + నామమాత్రపు రీకనెక్షన్ ఫీజు', '7 పని దినాలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Active Property Tax PTIN Required: Your house must have a valid Municipal Property Tax Assessment Number (PTIN) with up-to-date tax payment before applying for a new CDMA water tap or ownership transfer.',
        'Applies Outside GHMC/HMWSSB: Covers Greater Warangal (GWMC), Karimnagar, Khammam, Nizamabad, Ramagundam, Mahabubnagar, Nalgonda, Suryapet, Siddipet, Adilabad, Mancherial, Miryalaguda, and all other Telangana ULBs.',
        'BPL / Mission Bhagiratha Urban Concessions: White Ration Card / BPL households qualify for concessional tap donation fees under Telangana urban drinking-water guidelines.'
      ],
      te: [
        'యాక్టివ్ ఇంటి పన్ను PTIN తప్పనిసరి: కొత్త నల్లా కనెక్షన్ లేదా పేరు మార్పుకు మీ ఇంటికి చెల్లుబాటు అయ్యే మున్సిపల్ PTIN మరియు పన్ను బకాయిలు లేకపోవడం అవసరం.',
        'GHMC వెలుపలి పట్టణాలకు: వరంగల్ (GWMC), కరీంనగర్, ఖమ్మం, నిజామాబాద్, రామగుండం, మహబూబ్‌నగర్, నల్గొండ, సూర్యాపేట, సిద్దిపేట, ఆదిలాబాద్ సహా అన్ని 140+ పట్టణాలకు ఇది వర్తిస్తుంది.',
        'BPL / తెల్ల రేషన్ కార్డు రాయితీ: అర్హులైన BPL కుటుంబాలకు నల్లా డొనేషన్ ఫీజులో ప్రభుత్వ రాయితీ వర్తిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Open the CDMA Telangana eMunicipal portal (emunicipal.telangana.gov.in) and select “Online Services → Water Charges / New Tap Connection”.',
        'Choose your District and Municipality/Corporation, enter your Property Tax Assessment Number (PTIN), and verify owner details via mobile OTP.',
        'Upload your Property Tax receipt, Sale Deed / Ownership proof (for new tap or mutation), and Aadhaar, then pay the online donation/application fee via UPI or card.',
        'Track your Application Number on eMunicipal—once the Municipal Assistant Engineer completes site verification, your Tap Consumer Number (HSC) is generated and the plumber completes the connection.'
      ],
      te: [
        'CDMA తెలంగాణ eMunicipal పోర్టల్ (emunicipal.telangana.gov.in) తెరిచి “Online Services → Water Charges / New Tap Connection” ఎంచుకోండి.',
        'మీ జిల్లా మరియు మున్సిపాలిటీ/కార్పొరేషన్ ఎంచుకుని ఇంటి పన్ను నంబర్ (PTIN) నమోదు చేసి OTP తో ధృవీకరించండి.',
        'ఇంటి పన్ను రసీదు, సేల్ డీడ్ మరియు ఆధార్ అప్‌లోడ్ చేసి ఆన్‌లైన్‌లో డొనేషన్/అప్లికేషన్ ఫీజు చెల్లించండి.',
        'మున్సిపల్ ఇంజనీర్ స్థల తనిఖీ పూర్తి చేశాక మీ నల్లా కన్జ్యూమర్ నంబర్ (HSC) జారీ అయ్యి కనెక్షన్ ఇస్తారు.'
      ]
    },
    tips: {
      en: 'When you buy a house in a non-GHMC municipality, apply for Property Tax Mutation and Water Tap Name Transfer together on eMunicipal or MeeSeva so water bills do not keep generating in the previous owner’s name.',
      te: 'మున్సిపాలిటీలో ఇల్లు కొన్నప్పుడు ఇంటి పన్ను మ్యూటేషన్‌తో పాటే నల్లా పేరు మార్పు (Tap Mutation) కూడా వెంటనే చేసుకోండి.'
    },
    officialLinks: [
      { label: 'CDMA Telangana eMunicipal Portal (Water Tap & Bills)', url: 'https://emunicipal.telangana.gov.in' },
      { label: 'Telangana MeeSeva Municipal Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['hmwssb-new-connection-tankers', 'hmwssb-20kl-free-water', 'ghmc-civic-grievances']
  },

  // =========================================================================
  // EMPLOYMENT (4 guides)
  // =========================================================================
  {
    id: 'deet-free-job-exchange',
    category: 'employment-labour',
    subcategoryId: 'youth-self-employment',
    subcategory: { en: 'Rajiv Yuva Vikasam, Jobs, ITIs & Sports Quota', te: 'రాజీవ్ యువ వికాసం, ఉద్యోగాలు & స్పోర్ట్స్ కోటా' },
    deptId: 'labour',
    officeType: 'labour-business',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'DEET (Digital Employment Exchange of Telangana) Free Job Portal',
      te: 'DEET (డిజిటల్ ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్ ఆఫ్ తెలంగాణ) ఉచిత ఉద్యోగ పోర్టల్'
    },
    summary: {
      en: 'How Telangana job seekers use the official government-backed Digital Employment Exchange of Telangana (DEET) at tsdeet.com for 100% free private-sector job matching, verified employer alerts, and district walk-in job melas with zero placement fees.',
      te: 'తెలంగాణ నిరుద్యోగ యువత tsdeet.com (DEET) ప్రభుత్వ పోర్టల్ ద్వారా ఎలాంటి ఫీజు లేకుండా ధృవీకరించబడిన ప్రైవేట్ ఉద్యోగాలు, జాబ్ అలర్ట్స్ & జిల్లా జాబ్ మేళాల ద్వారా ఉపాధి పొందే పూర్తి విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'tsdeet.com (Telangana Govt Initiative)' },
        { label: 'Registration & Job Fee', value: '₹0 (100% Free for Job Seekers)' },
        { label: 'Job Categories', value: 'IT, Pharma, Banking, Retail, Factory, ITI' },
        { label: 'Key Feature', value: 'Govt-verified employers + Walk-in Job Melas' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'tsdeet.com (తెలంగాణ ప్రభుత్వ వేదిక)' },
        { label: 'రిజిస్ట్రేషన్ & జాబ్ ఫీజు', value: '₹0 (ఉద్యోగార్థులకు పూర్తిగా ఉచితం)' },
        { label: 'ఉద్యోగ రంగాలు', value: 'IT, ఫార్మా, బ్యాంకింగ్, రిటైల్, ఫ్యాక్టరీ, ITI' },
        { label: 'ప్రత్యేకత', value: 'ధృవీకరించబడిన కంపెనీలు + జిల్లా జాబ్ మేళాలు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['DEET Feature / Track', 'Who Can Use It', 'Cost to Job Seeker'],
        te: ['DEET సేవ / విభాగం', 'అర్హులు', 'ఉద్యోగార్థికి ఫీజు']
      },
      rows: {
        en: [
          ['Instant Digital Profile & Resume Builder', '10th Pass, Inter, ITI, Diploma, Graduates & PGs', '₹0 (Free)'],
          ['Direct Employer Job Matching & Alerts', 'Freshers & Experienced across all 33 districts', '₹0 (Free)'],
          ['District Employment Office Job Melas', 'Registered DEET candidates (walk-in interviews)', '₹0 (Free)']
        ],
        te: [
          ['డిజిటల్ ప్రొఫైల్ & రెజ్యూమ్ బిల్డర్', '10వ తరగతి, ఇంటర్, ITI, డిప్లొమా, డిగ్రీ & PG', '₹0 (ఉచితం)'],
          ['డైరెక్ట్ కంపెనీ జాబ్ మ్యాచింగ్ & అలర్ట్స్', '33 జిల్లాల్లోని ఫ్రెషర్లు & అనుభవజ్ఞులు', '₹0 (ఉచితం)'],
          ['జిల్లా ఉపాధి కార్యాలయ జాబ్ మేళాలు', 'DEET లో రిజిస్టర్ అయిన అభ్యర్థులు (వాక్-ఇన్)', '₹0 (ఉచితం)']
        ]
      }
    },
    eligibility: {
      en: [
        'Open to All Education Levels: From 10th/SSC pass, ITI & Polytechnic trades to Degree, B.Tech, Pharmacy, Nursing, and MBA graduates across all 33 Telangana districts.',
        'Zero Placement / Security Deposit Rule: DEET strictly prohibits listed employers from demanding “registration charges”, “uniform deposits”, or “offer-letter fees” from candidates.',
        'Replaces Paper Employment Cards: DEET modernizes the traditional District Employment Exchange—providing instant SMS/app alerts for both private-sector vacancies and government-organized mega job drives.'
      ],
      te: [
        'అన్ని విద్యార్హతలకు అవకాశం: 10వ తరగతి, ITI, పాలిటెక్నిక్ నుండి డిగ్రీ, B.Tech, ఫార్మసీ, నర్సింగ్ & MBA వరకు 33 జిల్లాల యువత రిజిస్టర్ చేసుకోవచ్చు.',
        'జీరో ప్లేస్‌మెంట్ ఫీజు: DEET లోని కంపెనీలు అభ్యర్థుల నుండి “రిజిస్ట్రేషన్ ఫీజు” లేదా “ఆఫర్ లెటర్ డబ్బులు” అడగటం పూర్తిగా నిషేధం.',
        'ఆధునిక ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్: పాత కాగితపు ఎంప్లాయ్‌మెంట్ కార్డుకు బదులుగా ప్రైవేట్ ఉద్యోగాలు & ప్రభుత్వ జాబ్ మేళాల SMS అలర్ట్స్ నేరుగా అందుతాయి.'
      ]
    },
    steps: {
      en: [
        'Visit the official DEET portal (tsdeet.com) or install the official “DEET” mobile app and sign up with your mobile number.',
        'Complete your 100% profile: education marks, ITI/skill certificates, preferred Telangana districts, expected salary band, and languages.',
        'Browse verified private-sector openings and tap “Apply” directly—or check the “Job Melas / Drives” tab for upcoming district walk-in interviews.',
        'Carry 3 copies of your DEET profile/resume, Aadhaar, and education certificates when attending a District Employment Office walk-in drive.'
      ],
      te: [
        'అధికారిక DEET పోర్టల్ (tsdeet.com) లేదా “DEET” యాప్‌లో మీ మొబైల్ నంబర్‌తో రిజిస్టర్ చేసుకోండి.',
        'మీ విద్యార్హతలు, ITI/నైపుణ్య సర్టిఫికెట్లు, కోరుకున్న జిల్లా & జీతం అంచనాతో ప్రొఫైల్ 100% పూర్తి చేయండి.',
        'ధృవీకరించబడిన కంపెనీల ఉద్యోగాలకు నేరుగా “Apply” చేయండి లేదా “Job Melas” విభాగంలో రాబోయే జిల్లా జాబ్ మేళాల తేదీలు చూడండి.',
        'జాబ్ మేళాకు వెళ్లేటప్పుడు DEET రెజ్యూమ్, ఆధార్ మరియు విద్యా పత్రాల 3 సెట్లు తీసుకెళ్లండి.'
      ]
    },
    tips: {
      en: 'If any recruiter claiming to be from a job portal asks you to transfer money via UPI for “interview slot confirmation” or “laptop security deposit”, it is a scam—never pay; report immediately on 1930.',
      te: '“ఇంటర్వ్యూ స్లాట్” లేదా “ల్యాప్‌టాప్ డిపాజిట్” పేరుతో ఎవరైనా UPI ద్వారా డబ్బు అడిగితే అది మోసం—ఎప్పుడూ చెల్లించకండి; వెంటనే 1930కు ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'DEET — Digital Employment Exchange of Telangana', url: 'https://www.tsdeet.com/' },
      { label: 'Telangana MeeSeva (Caste / Residence Certs)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['govt-iti-setwin-skilling', 'tgpsc-govt-jobs-otr', 'rajiv-yuva-vikasam']
  },
  {
    id: 'govt-iti-setwin-skilling',
    category: 'employment-labour',
    subcategoryId: 'youth-self-employment',
    subcategory: { en: 'Rajiv Yuva Vikasam, Jobs, ITIs & Sports Quota', te: 'రాజీవ్ యువ వికాసం, ఉద్యోగాలు & స్పోర్ట్స్ కోటా' },
    deptId: 'labour',
    officeType: 'labour-business',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Government ITIs, Advanced Technology Centres (ATCs) & SETWIN Skill Courses',
      te: 'ప్రభుత్వ ITIలు, అడ్వాన్స్‌డ్ టెక్నాలజీ సెంటర్లు (ATC) & SETWIN నైపుణ్య కోర్సులు'
    },
    summary: {
      en: 'Apply online via iti.telangana.gov.in for NCVT-certified trades (Electrician, Fitter, EV Mechanic, Robotics/CNC at upgraded Telangana ATCs) with nominal/zero tuition, plus low-cost Hyderabad SETWIN vocational and computer courses.',
      te: 'iti.telangana.gov.in ద్వారా ప్రభుత్వ ITIలు & అప్‌గ్రేడ్ చేసిన అడ్వాన్స్‌డ్ టెక్నాలజీ సెంటర్లలో (ATC) ఎలక్ట్రీషియన్, ఫిట్టర్, EV మెకానిక్, రోబోటిక్స్/CNC వంటి NCVT కోర్సులు మరియు హైదరాబాద్ SETWIN తక్కువ ఫీజు కోర్సుల పూర్తి వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Official ITI Portal', value: 'iti.telangana.gov.in (Online Counselling)' },
        { label: 'Upgraded ATCs', value: '65+ Govt ITIs upgraded with Tata Tech labs' },
        { label: 'Govt ITI Tuition', value: '₹0 Tuition (Nominal refundable caution fee)' },
        { label: 'Certification', value: 'NCVT National Trade Certificate (NTC)' }
      ],
      te: [
        { label: 'అధికారిక ITI పోర్టల్', value: 'iti.telangana.gov.in (ఆన్‌లైన్ కౌన్సెలింగ్)' },
        { label: 'ఆధునిక ATC కేంద్రాలు', value: 'టాటా టెక్ ల్యాబ్స్‌తో 65+ ప్రభుత్వ ITIల అప్‌గ్రేడ్' },
        { label: 'ప్రభుత్వ ITI ట్యూషన్ ఫీజు', value: '₹0 ట్యూషన్ (నామమాత్రపు కాషన్ డిపాజిట్)' },
        { label: 'సర్టిఫికెట్ గుర్తింపు', value: 'NCVT జాతీయ ట్రేడ్ సర్టిఫికెట్ (NTC)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Skill Track / Institution', 'Popular Trades & Duration', 'Typical Fee & Outcome'],
        te: ['నైపుణ్య విభాగం / సంస్థ', 'ప్రధాన కోర్సులు & కాలపరిమితి', 'ఫీజు & ఉపాధి అవకాశం']
      },
      rows: {
        en: [
          ['Govt ITI Core Trades (NCVT)', 'Electrician, Fitter, Welder, COPA, Diesel Mech (1–2 yrs)', '₹0 Tuition · Eligible for Railways, DISCOMs & PSU jobs'],
          ['Telangana ATC (Advanced Tech Centres)', 'EV Mechanic, Industrial Robotics, CNC, 3D Printing (1–2 yrs)', 'Govt subsidized · High-demand manufacturing & auto jobs'],
          ['SETWIN Centres (Hyderabad / Twin Cities)', 'Tally/GST, Hardware, Tailoring, Beautician, Driving (3–6 mos)', 'Very low fee (₹500–₹3,000) · Self-employment & local jobs']
        ],
        te: [
          ['ప్రభుత్వ ITI కోర్ ట్రేడ్స్ (NCVT)', 'ఎలక్ట్రీషియన్, ఫిట్టర్, వెల్డర్, COPA, డీజిల్ మెకానిక్ (1–2 ఏళ్లు)', '₹0 ట్యూషన్ · రైల్వే, విద్యుత్ సంస్థలు & PSU ఉద్యోగాలకు అర్హత'],
          ['తెలంగాణ ATC (అడ్వాన్స్‌డ్ టెక్ సెంటర్లు)', 'EV మెకానిక్, ఇండస్ట్రియల్ రోబోటిక్స్, CNC, 3D ప్రింటింగ్ (1–2 ఏళ్లు)', 'ప్రభుత్వ రాయితీ · ఆటోమొబైల్ & ఫ్యాక్టరీ ఉద్యోగాలు'],
          ['SETWIN కేంద్రాలు (హైదరాబాద్)', 'టాలీ/GST, హార్డ్‌వేర్, టైలరింగ్, బ్యూటీషియన్, డ్రైవింగ్ (3–6 నెలలు)', 'అతి తక్కువ ఫీజు (₹500–₹3,000) · స్వయం ఉపాధి']
        ]
      }
    },
    eligibility: {
      en: [
        'Govt ITI & ATC Eligibility: Passed 10th Class / SSC (8th pass for select trades like Welder/Wireman) and minimum age 14 years as of August 1 of the admission year. Admissions are strictly merit-based on 10th GPA/marks.',
        '2-Year ITI = Intermediate Equivalence: Completing a 2-year NCVT ITI trade + passing the language paper allows lateral entry into 2nd-year Polytechnic Diploma and qualifies for Group-4 / Railway Technician recruitments.',
        'SETWIN Short-Term Courses: Open to youth and homemakers (including school dropouts and graduates) across 20+ SETWIN centres in Hyderabad & Secunderabad with quarterly batches.'
      ],
      te: [
        'ప్రభుత్వ ITI & ATC అర్హత: 10వ తరగతి పాస్ (వెల్డర్/వైర్‌మ్యాన్ వంటి కొన్ని కోర్సులకు 8వ తరగతి) మరియు కనీస వయసు 14 ఏళ్లు. 10వ తరగతి మార్కుల మెరిట్ ఆధారంగా సీట్లు ఇస్తారు.',
        '2 ఏళ్ల ITI ప్రయోజనం: 2 ఏళ్ల NCVT ITI పూర్తి చేస్తే పాలిటెక్నిక్ 2వ సంవత్సరంలో నేరుగా ప్రవేశం మరియు రైల్వే, DISCOM సాంకేతిక ఉద్యోగాలకు అర్హత లభిస్తుంది.',
        'SETWIN స్వల్పకాలిక కోర్సులు: హైదరాబాద్ & సికింద్రాబాద్‌లోని 20+ SETWIN కేంద్రాల్లో యువత & మహిళలకు తక్కువ ఫీజుతో త్రైమాసిక బ్యాచ్‌లు ఉంటాయి.'
      ]
    },
    steps: {
      en: [
        'During May–August admission season, visit iti.telangana.gov.in and complete online student registration with your 10th Hall Ticket / Marks Memo, Aadhaar, and Caste/EWS certificate.',
        'Exercise web options selecting preferred Government ITIs and upgraded Advanced Technology Centres (ATCs) in your district and trade priority order.',
        'Download your Phase-1 / Phase-2 Seat Allotment Letter and report to the allotted Govt ITI Principal with original certificates for verification and free admission.',
        'For SETWIN Hyderabad courses, visit your nearest SETWIN Training Centre (Motigalli HQ, Tarnaka, Mehdipatnam, Secunderabad, etc.) with 2 photos and Aadhaar to join the next monthly/quarterly batch; after completion, register on tsdeet.com for placement.'
      ],
      te: [
        'మే–ఆగస్టు అడ్మిషన్ల సమయంలో iti.telangana.gov.in లో 10వ తరగతి మార్కుల మెమో, ఆధార్ & కుల/EWS పత్రాలతో ఆన్‌లైన్ దరఖాస్తు చేయండి.',
        'మీ జిల్లాలోని ప్రభుత్వ ITIలు & ఆధునిక ATC కేంద్రాల ట్రేడ్లను ప్రాధాన్యత క్రమంలో వెబ్ ఆప్షన్స్ ఇవ్వండి.',
        'సీటు అలాట్‌మెంట్ లెటర్ డౌన్‌లోడ్ చేసుకుని ఒరిజినల్ పత్రాలతో సంబంధిత ప్రభుత్వ ITI ప్రిన్సిపాల్ వద్ద రిపోర్ట్ చేయండి.',
        'SETWIN కోర్సుల కోసం సమీప హైదరాబాద్ SETWIN కేంద్రంలో (మోతీగల్లీ, తార్నాక, మెహదీపట్నం మొదలైనవి) ఆధార్ & 2 ఫోటోలతో చేరండి; కోర్సు తర్వాత ఉద్యోగాల కోసం tsdeet.com లో నమోదు చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Always verify that any private ITI you consider holds active NCVT (not just local) affiliation on iti.telangana.gov.in—only NCVT certificates are valid for Indian Railways, TGSPDCL/TGNPDCL JLM, and central PSU recruitments.',
      te: 'ప్రైవేట్ ITIలో చేరే ముందు దానికి iti.telangana.gov.in లో NCVT గుర్తింపు ఉందో లేదో తప్పక చూసుకోండి—రైల్వేలు, TGSPDCL/TGNPDCL JLM ఉద్యోగాలకు NCVT సర్టిఫికెట్ మాత్రమే చెల్లుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana ITI & ATC Official Admissions Portal', url: 'https://iti.telangana.gov.in/' },
      { label: 'DEET Telangana — Post-ITI Placement Portal', url: 'https://www.tsdeet.com/' }
    ],
    related: ['deet-free-job-exchange', 'rajiv-yuva-vikasam', 'tgpsc-govt-jobs-otr']
  },
  {
    id: 'tgpsc-govt-jobs-otr',
    category: 'employment-labour',
    subcategoryId: 'youth-self-employment',
    subcategory: { en: 'Rajiv Yuva Vikasam, Jobs, ITIs & Sports Quota', te: 'రాజీవ్ యువ వికాసం, ఉద్యోగాలు & స్పోర్ట్స్ కోటా' },
    deptId: 'gad',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'TGPSC Government Jobs: One-Time Registration (OTR) & Recruitment Alerts',
      te: 'TGPSC ప్రభుత్వ ఉద్యోగాలు: వన్-టైమ్ రిజిస్ట్రేషన్ (OTR) & నోటిఫికేషన్లు'
    },
    summary: {
      en: 'Create or update your permanent TGPSC One-Time Registration (OTR) ID on tgpsc.gov.in before applying for Group-1 to Group-4 or AEE posts. Learn how your 95% Local District and Zone (Zones I–VII) are calculated.',
      te: 'గ్రూప్-1, 2, 3, 4 లేదా AEE ప్రభుత్వ ఉద్యోగాలకు దరఖాస్తు చేసే ముందు tgpsc.gov.in లో శాశ్వత వన్-టైమ్ రిజిస్ట్రేషన్ (OTR) పూర్తి చేయండి. మీ 95% స్థానిక జిల్లా & జోన్ (జోన్ I–VII) నిర్ధారణ విధానం తెలుసుకోండి.'
    },
    facts: {
      en: [
        { label: 'Official Commission Portal', value: 'tgpsc.gov.in (TGPSC)' },
        { label: 'OTR Creation Fee', value: '₹0 (Permanent Reusable TGPSC ID)' },
        { label: 'Local Quota Rule', value: '95% Local Reservation (Presidential Order 2018)' },
        { label: 'Territorial Structure', value: '33 Districts · 7 Zones · 2 Multi-Zones' }
      ],
      te: [
        { label: 'అధికారిక కమిషన్ పోర్టల్', value: 'tgpsc.gov.in (TGPSC)' },
        { label: 'OTR రిజిస్ట్రేషన్ ఫీజు', value: '₹0 (శాశ్వత TGPSC ఐడీ)' },
        { label: 'స్థానిక కోటా నిబంధన', value: '95% లోకల్ రిజర్వేషన్ (ప్రెసిడెన్షియల్ ఆర్డర్ 2018)' },
        { label: 'జోనల్ విభజన', value: '33 జిల్లాలు · 7 జోన్లు · 2 మల్టీ-జోన్లు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Cadre Level (Presidential Order 2018)', 'Local Reservation Coverage', 'Example Posts'],
        te: ['ఉద్యోగ కేడర్ స్థాయి', 'స్థానిక రిజర్వేషన్ పరిధి', 'ఉదాహరణ ఉద్యోగాలు']
      },
      rows: {
        en: [
          ['District Cadre (95% Local)', 'Candidate’s Local District (Class 1–7 study)', 'Group-4 Junior Asst, Panchayat Secretary, Constable'],
          ['Zonal Cadre — Zones I to VII (95% Local)', 'Candidate’s Local Zone (3–6 grouped districts)', 'Group-2/3 Senior Asst, Sub-Inspector, AEE'],
          ['Multi-Zonal Cadre — MZ I & MZ II (95% Local)', 'Multi-Zone I (Zones I–IV) or MZ II (Zones V–VII)', 'Group-1 Deputy Collector, DSP, Gazetted Officers'],
          ['Open Competition (5% Unreserved)', 'Merit open to all Telangana & non-local candidates', 'Top 5% merit slots across cadres']
        ],
        te: [
          ['జిల్లా కేడర్ (95% లోకల్)', 'అభ్యర్థి స్థానిక జిల్లా (1–7 తరగతుల చదువు)', 'గ్రూప్-4 జూనియర్ అసిస్టెంట్, పంచాయతీ సెక్రటరీ'],
          ['జోనల్ కేడర్ — జోన్ I నుండి VII (95% లోకల్)', 'అభ్యర్థి స్థానిక జోన్ (3–6 జిల్లాల సమూహం)', 'గ్రూప్-2/3, సీనియర్ అసిస్టెంట్, SI, AEE'],
          ['మల్టీ-జోనల్ కేడర్ — MZ I & MZ II (95%)', 'మల్టీ-జోన్ I (జోన్ I–IV) లేదా MZ II (జోన్ V–VII)', 'గ్రూప్-1 డిప్యూటీ కలెక్టర్, DSP, గెజిటెడ్ పోస్టులు'],
          ['ఓపెన్ కాంపిటీషన్ (5% అన్‌రిజర్వ్‌డ్)', 'అందరికీ మెరిట్ ఆధారంగా అవకాశం', 'ప్రతి కేడర్‌లో టాప్ 5% మెరిట్ పోస్టులు']
        ]
      }
    },
    eligibility: {
      en: [
        'Local District & Zone Rule: Under the 2018 Presidential Order, your Local Status depends on where you studied at least 4 of 7 consecutive years in Classes 1–7—not your current home or Aadhaar address.',
        'Keep OTR Updated Before Notifications Drop: You must create or edit your TGPSC OTR (adding new degrees, latest Non-Creamy Layer BC certificate, EWS certificate, or updated photo/signature) BEFORE submitting a specific recruitment notification.',
        'Fee Exemption for Unemployed / Reserved Categories: Telangana SC/ST/BC/EWS/PH/Ex-Servicemen and unemployed youth (18–44 years with declaration) are exempt from examination fees (only nominal processing fee applies where notified).'
      ],
      te: [
        'స్థానిక జిల్లా & జోన్ నిర్ధారణ: ప్రెసిడెన్షియల్ ఆర్డర్ 2018 ప్రకారం మీరు 1 నుండి 7వ తరగతి వరకు వరుసగా కనీసం 4 ఏళ్లు ఏ జిల్లాలో చదివారో అదే మీ స్థానిక జిల్లా అవుతుంది—ప్రస్తుత ఆధార్ చిరునామా కాదు.',
        'నోటిఫికేషన్ ముందే OTR అప్‌డేట్ చేయండి: కొత్త డిగ్రీ, తాజా BC నాన్-క్రీమీలేయర్ లేదా EWS సర్టిఫికెట్ వివరాలను ఉద్యోగ దరఖాస్తుకు ముందే “Edit OTR” ద్వారా నవీకరించాలి.',
        'పరీక్షా ఫీజు మినహాయింపు: తెలంగాణ SC/ST/BC/EWS/PH/మాజీ సైనికులు & నిరుద్యోగ యువతకు పరీక్షా ఫీజు మినహాయింపు వర్తిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Collect Class 1 to Class 7 Bonafide / Study Certificates from your schools (or 7-year Residence Certificate from Tahsildar via MeeSeva if privately studied), SSC Memo, Degree certificates, and valid Caste / Non-Creamy Layer / EWS certificates.',
        'Go to tgpsc.gov.in → click “New Registration (OTR)” and enter your Aadhaar, SSC Hall Ticket, exact school districts for Classes 1–7 (which auto-calculates your Local District, Zone I–VII, and Multi-Zone I/II).',
        'Upload your clear passport photo + signature, preview every field carefully, and submit to generate your permanent TGPSC OTR ID.',
        'Whenever a Group-1/2/3/4 or Departmental Notification opens on tgpsc.gov.in, log in with your TGPSC OTR ID + DOB OTP, verify pre-filled data, pay any applicable fee, and download your Application PDF.'
      ],
      te: [
        '1 నుండి 7వ తరగతి వరకు స్కూల్ బోనఫైడ్ / స్టడీ సర్టిఫికెట్లు (లేదా మీసేవ రెసిడెన్స్ సర్టిఫికెట్), 10వ తరగతి మెమో, డిగ్రీ & కుల/నాన్-క్రీమీలేయర్/EWS పత్రాలు సిద్ధం చేయండి.',
        'tgpsc.gov.in లో “New Registration (OTR)” పై క్లిక్ చేసి ఆధార్, SSC వివరాలతో పాటు 1–7 తరగతుల చదువు జిల్లాలను నమోదు చేయండి (దీనివల్ల మీ లోకల్ జిల్లా & జోన్ I–VII ఆటోమేటిక్‌గా నిర్ధారణ అవుతాయి).',
        'ఫోటో & సంతకం అప్‌లోడ్ చేసి అన్ని వివరాలు సరిచూసుకుని సబ్మిట్ చేస్తే శాశ్వత TGPSC OTR ID వస్తుంది.',
        'గ్రూప్-1/2/3/4 లేదా ఇతర నోటిఫికేషన్లు విడుదలైనప్పుడు మీ OTR ID తో లాగిన్ అయి దరఖాస్తు పూర్తి చేసి PDF భద్రపరుచుకోండి.'
      ]
    },
    tips: {
      en: 'A single wrong Class 1–7 district entry in OTR can misclassify your Zone and cause disqualification during certificate verification—double-check every school Bonafide certificate’s new reorganized 33-district mapping before saving OTR.',
      te: 'OTR లో 1–7 తరగతుల జిల్లా తప్పుగా నమోదు చేస్తే మీ జోన్ మారిపోయి సర్టిఫికెట్ వెరిఫికేషన్‌లో అనర్హతకు దారితీయవచ్చు—పాత జిల్లాల స్కూళ్లను కొత్త 33 జిల్లాల ప్రకారం సరిచూసి నమోదు చేయండి.'
    },
    officialLinks: [
      { label: 'TGPSC Official Portal (OTR & Notifications)', url: 'https://tgpsc.gov.in/' },
      { label: 'Telangana MeeSeva (Caste / EWS / Residence Certs)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['sports-quota-2-percent', 'deet-free-job-exchange', 'govt-iti-setwin-skilling']
  },
  {
    id: 'sports-quota-2-percent',
    category: 'employment-labour',
    subcategoryId: 'youth-self-employment',
    subcategory: { en: 'Rajiv Yuva Vikasam, Jobs, ITIs & Sports Quota', te: 'రాజీవ్ యువ వికాసం, ఉద్యోగాలు & స్పోర్ట్స్ కోటా' },
    deptId: 'yatc',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: '2% Telangana Sports Quota Certificates & Incentives (SATG)',
      te: '2% తెలంగాణ స్పోర్ట్స్ కోటా సర్టిఫికెట్లు & నగదు ప్రోత్సాహకాలు (SATG)'
    },
    summary: {
      en: 'Get your Form-I to Form-IV sports merit certificates verified by the Sports Authority of Telangana (SATG) on satg.telangana.gov.in. Verified athletes qualify for 2% direct government jobs, 0.5% college seats, and state cash awards.',
      te: 'Sports Authority of Telangana (satg.telangana.gov.in) ద్వారా ఫామ్-I నుండి IV క్రీడా సర్టిఫికెట్ల ధృవీకరణ పొందండి. దీని ద్వారా 2% ప్రభుత్వ ఉద్యోగాలు, 0.5% కాలేజీ సీట్లు & రాష్ట్ర నగదు ప్రోత్సాహకాలు లభిస్తాయి.'
    },
    facts: {
      en: [
        { label: 'Govt Job Reservation', value: '2% Direct Recruitment (G.O.Ms.No.74 / 5)' },
        { label: 'College Seat Quota', value: '0.5% in EAPCET, NEET, PGECET & ICET' },
        { label: 'Verifying Authority', value: 'Sports Authority of Telangana (SATG)' },
        { label: 'Official Portal', value: 'satg.telangana.gov.in' }
      ],
      te: [
        { label: 'ప్రభుత్వ ఉద్యోగ కోటా', value: '2% ప్రత్యక్ష నియామక రిజర్వేషన్' },
        { label: 'విద్యా సంస్థల కోటా', value: 'EAPCET, NEET, PGECET లో 0.5% సీట్లు' },
        { label: 'ధృవీకరణ సంస్థ', value: 'స్పోర్ట్స్ అథారిటీ ఆఫ్ తెలంగాణ (SATG)' },
        { label: 'అధికారిక పోర్టల్', value: 'satg.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Merit Certificate Form', 'Competition Level', 'Attesting Authority & Priority'],
        te: ['మెరిట్ సర్టిఫికెట్ ఫామ్', 'పోటీ స్థాయి', 'ధృవీకరణ అధికారి & ప్రాధాన్యత']
      },
      rows: {
        en: [
          ['Form-I (Highest Priority)', 'International (Olympics, Asian, CWG, World Champs)', 'National Sports Federation Secretary + SATG'],
          ['Form-II', 'Senior / Junior National Championships', 'State Sports Association + SATG Verification'],
          ['Form-III', 'All-India Inter-University Tournaments', 'University Sports Dean / Registrar + SATG'],
          ['Form-IV', 'National School Games (SGFI) / State Meets', 'Director of School Education / SGFI + SATG']
        ],
        te: [
          ['ఫామ్-I (అత్యధిక ప్రాధాన్యత)', 'అంతర్జాతీయ (ఒలింపిక్స్, ఆసియన్, కామన్వెల్త్)', 'నేషనల్ ఫెడరేషన్ సెక్రటరీ + SATG'],
          ['ఫామ్-II', 'సీనియర్ / జూనియర్ నేషనల్ ఛాంపియన్‌షిప్స్', 'రాష్ట్ర క్రీడా సంఘం + SATG ధృవీకరణ'],
          ['ఫామ్-III', 'ఆల్-ఇండియా ఇంటర్-యూనివర్సిటీ పోటీలు', 'యూనివర్సిటీ స్పోర్ట్స్ డీన్ / రిజిస్ట్రార్ + SATG'],
          ['ఫామ్-IV', 'నేషనల్ స్కూల్ గేమ్స్ (SGFI) / రాష్ట్ర పోటీలు', 'పాఠశాల విద్యాశాఖ డైరెక్టర్ / SGFI + SATG']
        ]
      }
    },
    eligibility: {
      en: [
        'Only Recognized Disciplines Count: Your sport must be in Telangana’s notified G.O.Ms.No.74 list and run by an IOA, MYAS, SGFI, or AIU recognized federation—private commercial tournaments are rejected.',
        '2% Direct Govt Jobs: Applies to notified TGPSC, Police (SI/Constable), Forest, Excise, and State PSU recruitments, ranked strictly by SATG Priority List (Medalists before Participation, International down to State).',
        'Cash Incentives & Olympic Support: Telangana athletes winning medals at Olympics, Paralympics, Asian Games, CWG, and National Games qualify for state cash awards (from lakhs up to ₹6 Crore for Olympic Gold) via SATG.'
      ],
      te: [
        'గుర్తింపు పొందిన క్రీడలకే వర్తింపు: తెలంగాణ ప్రభుత్వ నోటిఫైడ్ జాబితాలో (G.O.Ms.No.74) ఉండి IOA / SGFI / AIU గుర్తింపు పొందిన సంఘాలు నిర్వహించిన పోటీల సర్టిఫికెట్లు మాత్రమే చెల్లుతాయి.',
        '2% ప్రభుత్వ ఉద్యోగాలు: TGPSC, పోలీస్ (SI/కానిస్టేబుల్), ఫారెస్ట్, ఎక్సైజ్ నియామకాల్లో SATG ప్రాధాన్యత క్రమం ప్రకారం 2% రిజర్వేషన్ వర్తిస్తుంది.',
        'నగదు ప్రోత్సాహకాలు: అంతర్జాతీయ & జాతీయ క్రీడల్లో పతకాలు సాధించిన తెలంగాణ క్రీడాకారులకు SATG ద్వారా భారీ నగదు పురస్కారాలు అందిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Download the exact Form-I / II / III / IV proforma from satg.telangana.gov.in and get it signed and stamped by the respective Federation / Association / University / SGFI authority immediately after the tournament.',
        'Before applying for TGPSC or EAPCET/NEET counselling, check the SATG verification schedule on satg.telangana.gov.in (or visit the District Youth & Sports Officer — DYSO — at your district stadium).',
        'Appear with original Merit/Participation Certificates, Form-I–IV, Aadhaar, and Local Study proof at the SATG Sports Scrutiny Committee (L.B. Stadium, Hyderabad or notified verification centre) to obtain your verified Sports Priority Rank.',
        'Enter your verified Sports Quota claim in TGPSC OTR / EAPCET / NEET counselling—your verified SATG priority directly decides seat/post allotment.'
      ],
      te: [
        'satg.telangana.gov.in నుండి ఫామ్-I / II / III / IV ప్రొఫార్మా డౌన్‌లోడ్ చేసుకుని పోటీ ముగిసిన వెంటనే సంబంధిత ఫెడరేషన్ / యూనివర్సిటీ / SGFI అధికారి సంతకం & స్టాంప్ తీసుకోండి.',
        'TGPSC లేదా EAPCET/NEET కౌన్సెలింగ్‌కు ముందే satg.telangana.gov.in లో లేదా మీ జిల్లా స్పోర్ట్స్ ఆఫీసర్ (DYSO) వద్ద ధృవీకరణ తేదీలు చూసుకోండి.',
        'ఒరిజినల్ క్రీడా సర్టిఫికెట్లు, ఫామ్-I–IV, ఆధార్ & లోకల్ స్టడీ పత్రాలతో L.B. స్టేడియం (హైదరాబాద్) లోని SATG స్క్రూటినీ కమిటీ వద్ద ప్రాధాన్యత ర్యాంకు పొందండి.',
        'TGPSC OTR లేదా EAPCET/NEET కౌన్సెలింగ్‌లో మీ ధృవీకరించబడిన స్పోర్ట్స్ కోటా వివరాలు నమోదు చేయండి.'
      ]
    },
    tips: {
      en: 'Keep tournament press clippings, team travel tickets, and federation entry lists alongside your medal certificate—SATG scrutiny committees routinely ask for supporting proof to filter out fake federation certificates.',
      te: 'మీ క్రీడా సర్టిఫికెట్‌తో పాటు పోటీ వార్తా కటింగ్స్, టీమ్ జాబితా & ప్రయాణ రసీదులను భద్రపరుచుకోండి—నకిలీ సర్టిఫికెట్లను గుర్తించేందుకు SATG కమిటీ వీటిని అడుగుతుంది.'
    },
    officialLinks: [
      { label: 'Sports Authority of Telangana (SATG Official Portal)', url: 'https://satg.telangana.gov.in' },
      { label: 'TGPSC — 2% Sports Quota Recruitment Notifications', url: 'https://tgpsc.gov.in/' }
    ],
    related: ['tgpsc-govt-jobs-otr', 'deet-free-job-exchange', 'govt-iti-setwin-skilling']
  },

  // =========================================================================
  // FAMILY, WOMEN & CHILDREN (5 guides)
  // =========================================================================
  {
    id: 'she-teams-harassment',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women Safety, Maternal Nutrition & Adoption', te: 'మహిళా భద్రత, పోషకాహారం & చట్టబద్ధ దత్తత' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'SHE Teams & T-Safe Live Cab/Auto Tracking for Women’s Safety',
      te: 'మహిళా భద్రత కోసం షీ టీమ్స్ (SHE Teams) & T-Safe లైవ్ క్యాబ్/ఆటో ట్రాకింగ్'
    },
    summary: {
      en: 'Report street stalking, bus or metro eve-teasing, workplace harassment, or cyber stalking confidentially to Telangana SHE Teams without revealing your identity. Activate T-Safe live police monitoring during late-night cab or auto rides.',
      te: 'వీధి వేధింపులు, బస్సు/మెట్రో ఈవ్-టీజింగ్ లేదా సైబర్ స్టాకింగ్‌పై మీ పేరు బయటకు రాకుండా షీ టీమ్స్‌కు గోప్యంగా ఫిర్యాదు చేయండి. రాత్రిపూట క్యాబ్/ఆటో ప్రయాణాల్లో T-Safe లైవ్ పోలీస్ ట్రాకింగ్ వాడండి.'
    },
    facts: {
      en: [
        { label: '24×7 Emergency Police', value: 'Dial 100 / 112 (Press 8 for T-Safe)' },
        { label: 'Telangana SHE Teams', value: 'WhatsApp 87126 56856 · Hyd 94906 16555' },
        { label: 'Victim Identity Rule', value: '100% Confidential (Decoy trap catching)' },
        { label: 'T-Safe Live Monitoring', value: 'Police track cab/auto every few minutes' }
      ],
      te: [
        { label: '24×7 అత్యవసర పోలీస్', value: 'డయల్ 100 / 112 (T-Safe కోసం 8 నొక్కండి)' },
        { label: 'తెలంగాణ షీ టీమ్స్', value: 'వాట్సాప్ 87126 56856 · Hyd 94906 16555' },
        { label: 'గోప్యత నిబంధన', value: '100% గోప్యత (మఫ్టీ పోలీసులతో పట్టుకుంటారు)' },
        { label: 'T-Safe లైవ్ ట్రాకింగ్', value: 'క్యాబ్/ఆటో ప్రయాణాన్ని పోలీసులే గమనిస్తారు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Safety Service / Channel', 'How to Trigger', 'Immediate Police Action'],
        te: ['భద్రతా సేవ / మార్గం', 'ఎలా ఉపయోగించాలి', 'తక్షణ పోలీస్ చర్య']
      },
      rows: {
        en: [
          ['T-Safe Live Ride Monitoring (Auto/Cab)', 'Dial 100 → Press 8 (or T-Safe App)', 'Automated safety check calls; Patrol dispatched if no response'],
          ['SHE Teams Street / Bus / College Stalking', 'WhatsApp location + photo/video or Dial 100', 'Plain-clothes SHE Team decoy catches offender red-handed'],
          ['Cyber Stalking / Morphing / Blackmail', 'SHE Teams Cyber Wing + cybercrime.gov.in', 'Urgent content takedown + IPC/BNS & IT Act FIR'],
          ['Hawk Eye SOS Panic Button', 'Hawk Eye App (Hyderabad Police)', 'Instant GPS location streamed to nearest patrol vehicle']
        ],
        te: [
          ['T-Safe లైవ్ ప్రయాణ ట్రాకింగ్ (ఆటో/క్యాబ్)', '100కు కాల్ → 8 నొక్కండి (లేదా T-Safe యాప్)', 'నిమిషాలకోసారి సేఫ్టీ కాల్; స్పందించకపోతే వెంటనే పెట్రోల్ కారు'],
          ['షీ టీమ్స్ (వీధి / బస్సు / కాలేజీ వేధింపులు)', 'వాట్సాప్‌లో లొకేషన్ + ఫోటో/వీడియో లేదా 100', 'మఫ్టీలో ఉన్న షీ టీమ్స్ నిందితుడిని రెడ్-హ్యాండెడ్‌గా పట్టుకుంటాయి'],
          ['సైబర్ వేధింపులు / ఫోటో మార్ఫింగ్', 'షీ టీమ్స్ సైబర్ వింగ్ + cybercrime.gov.in', 'తక్షణ కంటెంట్ తొలగింపు + BNS & IT చట్టం కింద FIR'],
          ['Hawk Eye SOS అత్యవసర బటన్', 'Hawk Eye యాప్ (హైదరాబాద్ పోలీస్)', 'మీ GPS లొకేషన్ వెంటనే సమీప పోలీస్ వాహనానికి చేరుతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Zero Victim Exposure Policy: You do not need to confront the harasser or visit a police station. Plain-clothes SHE Teams film offenders on site with hidden cameras and act without revealing who complained.',
        'T-Safe Works Even Without a Smartphone: Any woman travelling alone in an auto, cab, or bus anywhere in Telangana can simply Dial 100 and press 8 (IVR) from any basic phone—no internet needed—to activate live automated safety monitoring.',
        'Covers Cyber & Workplace Harassment Too: Includes unsolicited obscene messages, ex-partner blackmail, fake Instagram profiles, and guidance on filing formal POSH Act workplace Internal Committee complaints.'
      ],
      te: [
        'బాధితురాలి పేరు గోప్యంగా ఉంచుతారు: షీ టీమ్స్‌కు ఫిర్యాదు చేయడానికి పోలీస్ స్టేషన్‌కు వెళ్లాల్సిన అవసరం లేదు—మఫ్టీ పోలీసులు ఆ ప్రాంతానికి వచ్చి నిందితుడిని సాక్ష్యాలతో పట్టుకుని చర్య తీసుకుంటారు.',
        'స్మార్ట్‌ఫోన్ లేకున్నా T-Safe పనిచేస్తుంది: తెలంగాణలో ఎక్కడైనా ఒంటరిగా ఆటో/క్యాబ్‌లో ప్రయాణించే మహిళలు సాధారణ ఫోన్ నుండి 100కు కాల్ చేసి 8 నొక్కితే చాలు—పోలీసులు సురక్షితంగా చేరే వరకు పర్యవేక్షిస్తారు.',
        'సైబర్ & పని ప్రదేశ వేధింపులు: అసభ్యకర మెసేజ్‌లు, నకిలీ అకౌంట్లు, బ్లాక్‌మెయిల్ & పని ప్రదేశ POSH ఫిర్యాదులకూ షీ టీమ్స్ సహాయం అందిస్తాయి.'
      ]
    },
    steps: {
      en: [
        'In immediate physical danger: Dial 100 / 112 or tap the SOS button in the Hawk Eye / T-Safe app—the nearest patrol car is dispatched immediately.',
        'For late-night cab or auto rides (T-Safe): Dial 100 → Press 8 (or open the T-Safe app) and answer the short automated check-ins; if you fail to respond, Police dispatch a patrol to your GPS location.',
        'For repeated stalking or cyber harassment: WhatsApp the time, location, vehicle number, or screenshot to District SHE Teams, or scan any SHE Teams QR code at Metro stations and colleges.',
        'For formal FIR or counselling, visit the Telangana Police Women Safety Wing (womensafetywing.telangana.gov.in) or nearest Police Bharosa Centre.'
      ],
      te: [
        'తక్షణ ప్రమాదంలో ఉంటే వెంటనే 100 / 112కు కాల్ చేయండి లేదా Hawk Eye / T-Safe యాప్‌లో SOS బటన్ నొక్కండి.',
        'రాత్రిపూట క్యాబ్/ఆటో ప్రయాణాల్లో (T-Safe): 100కు కాల్ చేసి 8 నొక్కండి; ఆటోమేటెడ్ సేఫ్టీ కాల్స్‌కు స్పందించకపోతే వెంటనే పోలీసులు మీ GPS లొకేషన్‌కు వస్తారు.',
        'తరచూ వెంబడించడం లేదా ఆన్‌లైన్ వేధింపులపై సమయం, ప్రాంతం, వాహన నంబర్ లేదా స్క్రీన్‌షాట్‌ను షీ టీమ్స్ వాట్సాప్‌కు పంపండి (లేదా మెట్రో/కాలేజీ QR కోడ్ స్కాన్ చేయండి).',
        'అధికారిక FIR లేదా కౌన్సెలింగ్ కోసం తెలంగాణ ఉమెన్ సేఫ్టీ వింగ్ లేదా సమీప భరోసా కేంద్రాన్ని సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'Save your local commissionerate SHE Teams WhatsApp number (Hyderabad: 94906 16555; Cyberabad: 94906 17444; Rachakonda: 87126 62111; State Women Safety Wing: 87126 56856) on speed-dial before late commutes.',
      te: 'మీ కమిషనరేట్ షీ టీమ్స్ వాట్సాప్ నంబర్ (హైదరాబాద్: 94906 16555; సైబరాబాద్: 94906 17444; రాచకొండ: 87126 62111; రాష్ట్ర కేంద్రం: 87126 56856) ను ముందుగానే ఫోన్‌లో సేవ్ చేసుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Women Safety Wing (SHE Teams & T-Safe)', url: 'https://womensafetywing.telangana.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye Safety App', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['sakhi-bharosa-domestic-violence', 'childline-1098-protection', 'cyber-fraud-1930']
  },
  {
    id: 'sakhi-bharosa-domestic-violence',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women Safety, Maternal Nutrition & Adoption', te: 'మహిళా భద్రత, పోషకాహారం & చట్టబద్ధ దత్తత' },
    deptId: 'wcdsc',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Sakhi One Stop Centres (181) & Bharosa Support for Domestic Violence & Abuse',
      te: 'గృహ హింస & వేధింపులపై సఖి వన్-స్టాప్ సెంటర్లు (181) & భరోసా కేంద్రాల రక్షణ'
    },
    summary: {
      en: 'Women facing domestic violence, dowry harassment, or abuse can dial 181 toll-free for immediate rescue at all 33 Telangana District Sakhi and Bharosa Centres. Shelter (up to 5 days), medical aid, PWDVA 2005 orders, FIR help, and counselling are free.',
      te: 'గృహ హింస, వరకట్న వేధింపులు లేదా దాడి ఎదుర్కొంటున్న మహిళలు 24×7 టోల్-ఫ్రీ 181కు కాల్ చేసి 33 జిల్లా సఖి & భరోసా కేంద్రాల్లో సహాయం పొందవచ్చు. 5 రోజుల ఆశ్రయం, వైద్యం, PWDVA 2005 కోర్టు రక్షణ, FIR & కౌన్సెలింగ్ పూర్తిగా ఉచితం.'
    },
    facts: {
      en: [
        { label: '24×7 Women Helpline', value: '181 (Toll-Free Across Telangana)' },
        { label: 'Emergency Shelter', value: 'Free up to 5 Days (+ Swadhar Greh referral)' },
        { label: 'Centre Coverage', value: 'All 33 Districts (Sakhi OSC + Police Bharosa)' },
        { label: 'Total Cost to Victim', value: '₹0 (Medical, Legal, Shelter & Counselling Free)' }
      ],
      te: [
        { label: '24×7 మహిళా హెల్ప్‌లైన్', value: '181 (తెలంగాణ అంతటా టోల్-ఫ్రీ)' },
        { label: 'అత్యవసర ఆశ్రయం', value: '5 రోజుల వరకు ఉచిత వసతి & భోజనం' },
        { label: 'కేంద్రాల విస్తరణ', value: 'అన్ని 33 జిల్లాల్లో సఖి OSC + పోలీస్ భరోసా' },
        { label: 'బాధితురాలికి ఖర్చు', value: '₹0 (వైద్యం, లాయర్, ఆశ్రయం పూర్తిగా ఉచితం)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Support Service Under One Roof', 'Provided By (Sakhi / Bharosa)', 'Legal / Practical Benefit'],
        te: ['ఒకే చోట అందే సేవ', 'అందించే విభాగం (సఖి / భరోసా)', 'చట్టపరమైన ప్రయోజనం']
      },
      rows: {
        en: [
          ['Emergency Rescue & 5-Day Temporary Shelter', 'Sakhi One Stop Centre (WCD Dept)', 'Safe refuge with children, meals & clothing at ₹0'],
          ['Domestic Incident Report (DIR) & Protection Order', 'District Protection Officer (PWDVA 2005)', 'Court stay on eviction, maintenance & restraining order'],
          ['Zero-Intimidation Police FIR & Forensic Aid', 'Police Bharosa Centre (Women Officers)', 'Private child/woman-friendly statement recording & medical'],
          ['Free Legal Aid Lawyer & Trauma Counselling', 'DLSA Empanelled Advocate + Psychologist', 'Free representation in Family / Magistrate Court']
        ],
        te: [
          ['అత్యవసర రక్షణ & 5 రోజుల తాత్కాలిక ఆశ్రయం', 'సఖి వన్-స్టాప్ సెంటర్ (WCD శాఖ)', 'పిల్లలతో సహా సురక్షిత వసతి & భోజనం ఉచితం'],
          ['డొమెస్టిక్ ఇన్సిడెంట్ రిపోర్ట్ (DIR) & రక్షణ ఉత్తర్వు', 'జిల్లా ప్రొటెక్షన్ ఆఫీసర్ (PWDVA 2005)', 'ఇంట్లో నివాస హక్కు, భరణం & వేధింపుల నిషేధ ఆదేశాలు'],
          ['మహిళా పోలీస్ FIR & వైద్య సహాయం', 'పోలీస్ భరోసా కేంద్రం', 'గోప్యమైన వాంగ్మూలం, వైద్య పరీక్ష & FIR నమోదు'],
          ['ఉచిత లాయర్ & మానసిక కౌన్సెలింగ్', 'DLSA న్యాయవాది + సైకాలజిస్ట్', 'కోర్టులో ఉచిత న్యాయ పోరాటం & కౌన్సెలింగ్']
        ]
      }
    },
    eligibility: {
      en: [
        'Any Woman or Girl in Distress: Wives, daughters, mothers, live-in partners, and elderly women facing physical, verbal, emotional, or economic abuse are protected under PWDVA 2005 regardless of age or income.',
        'Right to Shared Household: Even if the house is solely in the husband’s or in-laws’ name, a woman cannot be forcibly thrown out—a Protection Officer at Sakhi helps file a fast-track Residence Order and Interim Maintenance petition.',
        'Bharosa Centres for Severe Assault & POCSO: Telangana Police Bharosa hubs in Hyderabad and major districts unite police, doctors, prosecutors, and child counsellors inside a private, non-police-station building.'
      ],
      te: [
        'ఎలాంటి వయసు, ఆదాయం లేదా వివాహ స్థితితో సంబంధం లేదు: శారీరక, మానసిక, మాటల లేదా ఆర్థిక గృహ హింస ఎదుర్కొంటున్న భార్యలు, కూతుళ్లు, తల్లులు & వృద్ధ మహిళలందరికీ PWDVA 2005 రక్షణ వర్తిస్తుంది.',
        'నివాస హక్కు (Right to Shared Household): ఇల్లు భర్త లేదా అత్తమామల పేరుపై ఉన్నప్పటికీ మహిళను బలవంతంగా బయటకు పంపకూడదు—సఖి ప్రొటెక్షన్ ఆఫీసర్ ద్వారా కోర్టు రక్షణ & భరణం పొందవచ్చు.',
        'భరోసా కేంద్రాలు: తీవ్ర వేధింపులు & POCSO కేసుల కోసం తెలంగాణ పోలీస్ భరోసా కేంద్రాల్లో పోలీస్ స్టేషన్ భయం లేకుండా వైద్యం, న్యాయ సహాయం & కౌన్సెలింగ్ ఒకే చోట అందిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Call 181 (24×7 Toll-Free Women Helpline) or 100/112 if in immediate physical danger; a trained responder connects you immediately to your nearest District Sakhi One Stop Centre.',
        'Walk into your District Sakhi Centre (located near the District Government Hospital / Collectorate in all 33 districts) or Police Bharosa Centre—a family member or friend may also report on your behalf.',
        'Request the Sakhi Case Worker / Protection Officer to file a Domestic Incident Report (DIR) under PWDVA 2005 (for protection, residence & maintenance) and/or assist in registering a Police FIR (BNS Sec 85 / Dowry Prohibition Act) if you choose criminal action.',
        'Collect copies of all medical MLC reports, DIR acknowledgement, and DLSA free-lawyer referral; use free 5-day shelter or Swadhar Greh long-term shelter if returning home is unsafe.'
      ],
      te: [
        'తక్షణ సహాయం కోసం 24×7 టోల్-ఫ్రీ మహిళా హెల్ప్‌లైన్ 181కు (లేదా అత్యవసరమైతే 100/112కు) కాల్ చేయండి—మిమ్మల్ని సమీప జిల్లా సఖి కేంద్రానికి అనుసంధానిస్తారు.',
        'మీ జిల్లా ప్రభుత్వ ఆసుపత్రి / కలెక్టరేట్ సమీపంలోని సఖి వన్-స్టాప్ సెంటర్ లేదా పోలీస్ భరోసా కేంద్రానికి నేరుగా వెళ్లండి (మీ తరపున బంధువులు/స్నేహితులు కూడా ఫిర్యాదు చేయవచ్చు).',
        'సఖి ప్రొటెక్షన్ ఆఫీసర్ ద్వారా PWDVA 2005 కింద DIR దాఖలు చేయించి కోర్టు రక్షణ & భరణం పొందండి; అవసరమైతే పోలీస్ FIR నమోదుకు సహాయం తీసుకోండి.',
        'వైద్య MLC నివేదిక, DIR రసీదు & ఉచిత DLSA లాయర్ పత్రాలను భద్రపరుచుకోండి; ఇంటికి వెళ్లడం సురక్షితం కాకపోతే ఉచిత 5 రోజుల సఖి ఆశ్రయం ఉపయోగించుకోండి.'
      ]
    },
    tips: {
      en: 'If you are preparing to leave an abusive home safely, photograph your Aadhaar, Marriage Certificate, children’s birth certificates, bank passbook, and any injury/medical records and store them with a trusted friend or cloud email before calling 181.',
      te: 'హింసాత్మక ఇల్లు వదిలి సురక్షితంగా బయటకు వచ్చే ముందు మీ ఆధార్, వివాహ పత్రం, పిల్లల జనన పత్రాలు, బ్యాంకు వివరాలు & గాయాల ఫోటోలను నమ్మకమైన వారి వద్ద లేదా ఈమెయిల్‌లో భద్రపరుచుకుని 181కు కాల్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Women Safety Wing (Bharosa Centres)', url: 'https://womensafetywing.telangana.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye Emergency Support', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['she-teams-harassment', 'childline-1098-protection', 'arogya-lakshmi-anganwadi-mch']
  },
  {
    id: 'arogya-lakshmi-anganwadi-mch',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women Safety, Maternal Nutrition & Adoption', te: 'మహిళా భద్రత, పోషకాహారం & చట్టబద్ధ దత్తత' },
    deptId: 'wcdsc',
    officeType: 'hospital',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Arogya Lakshmi Daily Meals, Balamrutham & MCH Kits at Anganwadis',
      te: 'అంగన్‌వాడీలలో ఆరోగ్య లక్ష్మి భోజనం, బాలామృతం & MCH కిట్లు'
    },
    summary: {
      en: 'Pregnant women, lactating mothers, and children under 6 receive free daily hot meals, 1 boiled egg, and 200ml milk under Arogya Lakshmi at Anganwadis. Infants also get Balamrutham take-home nutrition and free Govt Hospital MCH kits.',
      te: 'తెలంగాణలో గర్భిణులు, బాలింతలు & 6 ఏళ్ల లోపు పిల్లలకు అంగన్‌వాడీలలో ఆరోగ్య లక్ష్మి కింద రోజూ 1 వేడి భోజనం, 1 గుడ్డు & 200ml పాలు ఉచితంగా అందిస్తారు. శిశువులకు బాలామృతం & ప్రభుత్వ ఆసుపత్రులలో ఉచిత MCH కిట్లు లభిస్తాయి.'
    },
    facts: {
      en: [
        { label: 'Arogya Lakshmi Meal', value: '1 Full Hot Meal + 1 Egg + 200ml Milk Daily' },
        { label: 'Child Nutrition (7m–3y)', value: '2.5 kg Balamrutham + 16 Eggs / Month' },
        { label: 'MCH / Nutrition Kits', value: 'Free at Govt Hospitals (ANC & Delivery)' },
        { label: 'Official Portals', value: 'awc.tgwdcw.in · mchkit.telangana.gov.in' }
      ],
      te: [
        { label: 'ఆరోగ్య లక్ష్మి భోజనం', value: 'రోజుకు 1 సంపూర్ణ భోజనం + 1 గుడ్డు + 200ml పాలు' },
        { label: 'పిల్లల పోషకాహారం (7నె–3ఏ)', value: 'నెలకు 2.5 కిలోల బాలామృతం + 16 గుడ్లు' },
        { label: 'MCH / న్యూట్రిషన్ కిట్లు', value: 'ప్రభుత్వ ఆసుపత్రులలో ఉచిత పంపిణీ' },
        { label: 'అధికారిక పోర్టల్స్', value: 'awc.tgwdcw.in · mchkit.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Beneficiary Group', 'Free Monthly / Daily Entitlement', 'Where Delivered'],
        te: ['లబ్ధిదారుల వర్గం', 'ఉచిత రోజువారీ / నెలవారీ పోషకాహారం', 'ఎక్కడ అందుతుంది']
      },
      rows: {
        en: [
          ['Pregnant & Lactating Women (Arogya Lakshmi)', 'Daily 1 full hot meal (rice/dal/veg) + 1 boiled egg + 200ml milk + IFA tablets', 'Nearest Anganwadi Centre (25 days/month)'],
          ['Infants & Toddlers (7 Months – 3 Years)', '2.5 kg Balamrutham weaning mix + 16 eggs/month + growth monitoring', 'Anganwadi Centre (Take-Home Ration)'],
          ['Pre-School Children (3 – 6 Years)', 'Daily hot cooked meal + 1 boiled egg + snacks + free pre-school education', 'Anganwadi Centre (daily attendance)'],
          ['Expectant / Delivered Mothers (MCH Kit)', 'Maternal Nutrition Kit (ghee, dates, iron) + Baby Care MCH Kit (16 items)', 'Govt Hospitals / CHC / PHC upon ANC & Delivery']
        ],
        te: [
          ['గర్భిణులు & బాలింతలు (ఆరోగ్య లక్ష్మి)', 'రోజూ 1 సంపూర్ణ భోజనం + 1 ఉడికించిన గుడ్డు + 200ml పాలు + ఐరన్ మాత్రలు', 'సమీప అంగన్‌వాడీ కేంద్రం (నెలకు 25 రోజులు)'],
          ['చిన్న పిల్లలు (7 నెలలు – 3 ఏళ్లు)', 'నెలకు 2.5 కిలోల బాలామృతం + 16 గుడ్లు + బరువు/ఎత్తు పరీక్షలు', 'అంగన్‌వాడీ కేంద్రం (ఇంటికి తీసుకెళ్లే రేషన్)'],
          ['ప్రీ-స్కూల్ పిల్లలు (3 – 6 ఏళ్లు)', 'రోజూ వేడి భోజనం + 1 గుడ్డు + స్నాక్స్ + ఉచిత పూర్వ ప్రాథమిక విద్య', 'అంగన్‌వాడీ కేంద్రం (రోజువారీ హాజరు)'],
          ['ప్రభుత్వ ఆసుపత్రి ప్రసవం (MCH కిట్)', 'పోషకాహార కిట్ (నెయ్యి, ఖర్జూరం, ఐరన్) + శిశువు MCH కిట్ (16 వస్తువులు)', 'ప్రభుత్వ ఆసుపత్రి / CHC / PHC వద్ద ఉచితం']
        ]
      }
    },
    eligibility: {
      en: [
        'Universal Anganwadi Access: Every pregnant woman, lactating mother (up to 6 months post-delivery), and child aged 6 months to 6 years in the catchment area gets free meals, Balamrutham, and growth checks—no ration card required.',
        'MCH & Nutrition Kits at Govt Hospitals: Mothers completing ANC and delivering at Telangana Govt Hospitals (PHC, CHC, Area/District Hospitals, Niloufer, Gandhi) get free Nutrition Kits and 16-item MCH Baby Kits for up to 2 deliveries.',
        'High-Risk Anaemia Tracking: Anganwadi teachers and ANMs track haemoglobin (Hb) levels, blood pressure, and immunizations digitally via the Mother & Child Protection (MCP) Card.'
      ],
      te: [
        'అందరికీ అంగన్‌వాడీ సేవలు: ఆ ప్రాంతంలో నివసించే ప్రతి గర్భిణి, బాలింత (ప్రసవం తర్వాత 6 నెలల వరకు) మరియు 6 నెలల నుండి 6 ఏళ్ల లోపు పిల్లలు ఆరోగ్య లక్ష్మి భోజనం & బాలామృతానికి అర్హులు.',
        'ప్రభుత్వ ఆసుపత్రులలో MCH కిట్లు: ప్రభుత్వ ఆసుపత్రులలో గర్భధారణ తనిఖీలు (ANC) & ప్రసవం చేయించుకున్న తల్లులకు (గరిష్టంగా 2 ప్రసవాలకు) పోషకాహార కిట్ మరియు 16 వస్తువుల MCH బేబీ కిట్ ఉచితంగా ఇస్తారు.',
        'రక్తహీనత & టీకాల పర్యవేక్షణ: ANM & అంగన్‌వాడీ టీచర్లు MCP కార్డు ద్వారా హిమోగ్లోబిన్, BP మరియు పిల్లల టీకాలను ఉచితంగా నమోదు చేస్తారు.'
      ]
    },
    steps: {
      en: [
        'As soon as pregnancy is confirmed (within the first 12 weeks), visit your village/ward Anganwadi Centre or PHC with your Aadhaar to register and obtain your official MCP (Mother & Child Protection) Card.',
        'Attend your Anganwadi Centre daily (typically 11:30 AM–1:00 PM) to receive the Arogya Lakshmi hot meal, boiled egg, and 200ml milk—plus monthly IFA/Calcium supplements.',
        'Complete all 4 scheduled Antenatal Checkups (ANC) at your nearest Govt PHC / Area Hospital so your name is logged on mchkit.telangana.gov.in for Maternal Nutrition Kits and the post-delivery MCH Baby Kit.',
        'When your baby turns 7 months old, register the child at the Anganwadi Centre to receive monthly Balamrutham packets, eggs, and free routine vaccinations.'
      ],
      te: [
        'గర్భధారణ నిర్ధారణ అయిన వెంటనే (మొదటి 12 వారాల్లోపు) ఆధార్‌తో మీ సమీప అంగన్‌వాడీ కేంద్రం లేదా PHC లో నమోదు చేసుకుని MCP కార్డు పొందండి.',
        'రోజూ అంగన్‌వాడీ కేంద్రంలో ఆరోగ్య లక్ష్మి వేడి భోజనం, ఉడికించిన గుడ్డు & 200 మి.లీ పాలు తీసుకోండి.',
        'సమీప ప్రభుత్వ PHC / ఏరియా ఆసుపత్రిలో 4 ANC తనిఖీలు పూర్తి చేసుకుంటే mchkit.telangana.gov.in లో నమోదై పోషకాహార కిట్ & ప్రసవం తర్వాత MCH బేబీ కిట్ ఉచితంగా అందుతుంది.',
        'శిశువుకు 7 నెలలు నిండిన తర్వాత అంగన్‌వాడీలో నమోదు చేసి నెలవారీ బాలామృతం, గుడ్లు & ఉచిత టీకాలు పొందండి.'
      ]
    },
    tips: {
      en: 'If an Anganwadi centre denies eggs, milk, or Balamrutham or stays closed during working hours, complain directly to the Mandal CDPO (Child Development Project Officer) or District Welfare Officer via the Telangana WCD portal (awc.tgwdcw.in).',
      te: 'అంగన్‌వాడీ కేంద్రంలో గుడ్లు, పాలు లేదా బాలామృతం ఇవ్వకపోయినా, కేంద్రం తెరవకపోయినా మండల CDPO లేదా జిల్లా సంక్షేమ అధికారికి (awc.tgwdcw.in) ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana WCD & Anganwadi Services Portal', url: 'https://awc.tgwdcw.in' },
      { label: 'Telangana MCH Kit Official Portal', url: 'https://mchkit.telangana.gov.in' }
    ],
    related: ['cara-legal-child-adoption', 'childline-1098-protection', 'sakhi-bharosa-domestic-violence']
  },
  {
    id: 'cara-legal-child-adoption',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women Safety, Maternal Nutrition & Adoption', te: 'మహిళా భద్రత, పోషకాహారం & చట్టబద్ధ దత్తత' },
    deptId: 'wcdsc',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Legal Child Adoption in Telangana via CARA (CARINGS)',
      te: 'తెలంగాణలో CARA (CARINGS) ద్వారా చట్టబద్ధ పిల్లల దత్తత విధానం'
    },
    summary: {
      en: 'Adopt a child legally in Telangana solely through CARA (cara.wcd.gov.in) under the Juvenile Justice Act. Telangana SAAs (Shishu Vihar) complete your Home Study Report and the District Magistrate issues the final order.',
      te: 'జువైనల్ జస్టిస్ చట్టం ప్రకారం తెలంగాణలో CARA (cara.wcd.gov.in) ద్వారా మాత్రమే చట్టబద్ధంగా పిల్లలను దత్తత తీసుకోండి. శిశు విహార్ (SAA) హోమ్ స్టడీ నివేదిక తర్వాత జిల్లా కలెక్టర్/DM తుది దత్తత ఉత్తర్వు జారీ చేస్తారు.'
    },
    facts: {
      en: [
        { label: 'Only Legal Portal', value: 'cara.wcd.gov.in (CARINGS — Central Govt)' },
        { label: 'Telangana Nodal Agency', value: 'SARA / Shishu Vihar (WCD Dept, Ameerpet)' },
        { label: 'Final Adoption Order', value: 'District Magistrate (Collector) — Fast-Track' },
        { label: 'Illegal Direct Adoption', value: 'Up to 3 Years Jail + ₹1 Lakh Fine (JJ Act)' }
      ],
      te: [
        { label: 'ఏకైక చట్టబద్ధ పోర్టల్', value: 'cara.wcd.gov.in (CARINGS — కేంద్ర ప్రభుత్వం)' },
        { label: 'తెలంగాణ నోడల్ సంస్థ', value: 'SARA / శిశు విహార్ (WCD శాఖ, అమీర్‌పేట్)' },
        { label: 'తుది దత్తత ఉత్తర్వు', value: 'జిల్లా మేజిస్ట్రేట్ (కలెక్టర్) — వేగవంత ప్రక్రియ' },
        { label: 'అక్రమ నేరుగా దత్తత శిక్ష', value: '3 ఏళ్ల జైలు + ₹1 లక్ష జరిమానా (JJ చట్టం)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Adoption Stage (CARA Regulations 2022)', 'Official Statutory Fee', 'Authority / Timeline'],
        te: ['దత్తత దశ (CARA నిబంధనలు 2022)', 'అధికారిక ప్రభుత్వ ఫీజు', 'అధికారి / కాలపరిమితి']
      },
      rows: {
        en: [
          ['Online CARINGS Registration (PAP)', '₹0 (100% Free Online Registration)', 'cara.wcd.gov.in (instant seniority lock)'],
          ['Home Study Report (HSR) by SAA Social Worker', '₹6,000 (Official capped fee)', 'Telangana SAA / Shishu Vihar within 30–60 days'],
          ['Child Care Corpus & Legal Filing (In-Country)', '₹50,000 (Capped statutory SAA fee)', 'Paid strictly via bank/DD to SAA after referral match'],
          ['Final Adoption Order & New Birth Certificate', 'Included (No middleman / hospital fees)', 'District Magistrate (DM) within ~60 days of placement']
        ],
        te: [
          ['ఆన్‌లైన్ CARINGS రిజిస్ట్రేషన్', '₹0 (పూర్తిగా ఉచిత ఆన్‌లైన్ నమోదు)', 'cara.wcd.gov.in (వెంటనే సీనియారిటీ నమోదు)'],
          ['హోమ్ స్టడీ నివేదిక (HSR)', '₹6,000 (ప్రభుత్వ నిర్ణీత ఫీజు)', 'తెలంగాణ SAA / శిశు విహార్ — 30–60 రోజులు'],
          ['చైల్డ్ కేర్ కార్పస్ & చట్టపరమైన ఫీజు', '₹50,000 (నిర్ణీత గరిష్ట SAA ఫీజు)', 'శిశువు కేటాయింపు తర్వాత బ్యాంకు ద్వారా చెల్లింపు'],
          ['తుది దత్తత ఉత్తర్వు & కొత్త జనన పత్రం', 'అదనపు మధ్యవర్తి ఫీజులు లేవు', 'జిల్లా మేజిస్ట్రేట్ (DM) ద్వారా ~60 రోజుల్లో ఉత్తర్వు']
        ]
      }
    },
    eligibility: {
      en: [
        'Prospective Adoptive Parents (PAPs): Financially and medically stable Indian couples (with ≥2 years of stable marital relationship) OR single women (can adopt a child of any gender) OR single men (can adopt a male child only).',
        'Composite Age Caps (CARA 2022): Max couple composite age is 85 yrs for children up to 4 yrs (single: 40), 100 yrs for 4–8 yrs (single: 50), and 110 yrs for 8–18 yrs (single: 55).',
        'Strict Warning Against Illegal Adoption: Taking a baby directly from a hospital, nurse, broker, or social media—even on stamp paper—is a non-bailable offence under JJ Act Sec. 80; CWC will seize the child.'
      ],
      te: [
        'దత్తత అర్హులు: శారీరకంగా, మానసికంగా & ఆర్థికంగా స్థిరంగా ఉన్న దంపతులు (కనీసం 2 ఏళ్ల వైవాహిక జీవితం), ఒంటరి మహిళలు (బాలుడు/బాలిక ఎవరినైనా) లేదా ఒంటరి పురుషులు (బాలుడిని మాత్రమే) దత్తత తీసుకోవచ్చు.',
        'వయసు పరిమితులు (CARA 2022): 4 ఏళ్ల లోపు శిశువుకు దంపతుల ఉమ్మడి వయసు గరిష్టంగా 85 ఏళ్లు (ఒంటరి తల్లి/తండ్రి 40 ఏళ్లు); 4–8 ఏళ్ల పిల్లలకు 100 ఏళ్లు (ఒంటరి 50 ఏళ్లు).',
        'అక్రమ దత్తతపై కఠిన హెచ్చరిక: ప్రైవేట్ ఆసుపత్రులు, నర్సులు లేదా దళారుల నుండి నేరుగా (₹100 బాండ్‌పై అయినా) శిశువును తీసుకోవడం JJ చట్టం సెక్షన్ 80 కింద తీవ్రమైన నేరం—జైలు శిక్షతో పాటు శిశువును ప్రభుత్వం స్వాధీనం చేసుకుంటుంది.'
      ]
    },
    steps: {
      en: [
        'Register online at CARA (cara.wcd.gov.in) under “In-Country Prospective Adoptive Parents” and upload PAN, Aadhaar, Marriage Certificate, Income proof, and Medical Fitness Certificates within 30 days.',
        'Select your nearest Telangana Specialised Adoption Agency (SAA — such as Shishu Vihar, Ameerpet or District SAAs managed by WCD Telangana) to conduct your Home Study Report (HSR, ₹6,000 official fee).',
        'Once your HSR is uploaded, wait transparently in the CARINGS digital seniority queue; when a legally free child is referred, reserve and inspect the child’s medical/social report within 48 hours and visit the SAA.',
        'Take the child into Pre-Adoption Foster Care after paying the official ₹50,000 SAA fee; the District Magistrate (Collector) issues the final Adoption Order, enabling a legal Birth Certificate naming the adoptive parents.'
      ],
      te: [
        'cara.wcd.gov.in లో “In-Country Prospective Adoptive Parents” కింద రిజిస్టర్ అయి 30 రోజుల్లోగా PAN, ఆధార్, వివాహ పత్రం, ఆదాయ & ఆరోగ్య ధృవీకరణ పత్రాలు అప్‌లోడ్ చేయండి.',
        'మీ సమీప తెలంగాణ స్పెషలైజ్డ్ అడాప్షన్ ఏజెన్సీ (SAA — శిశు విహార్, అమీర్‌పేట్ లేదా జిల్లా SAA) ఎంచుకుని హోమ్ స్టడీ నివేదిక (HSR, ₹6,000) పూర్తి చేయించండి.',
        'CARINGS ఆన్‌లైన్ సీనియారిటీ జాబితా ప్రకారం శిశువు వివరాలు వచ్చిన 48 గంటల్లో రిజర్వ్ చేసి వైద్య నివేదిక పరిశీలించి SAA ను సందర్శించండి.',
        'అధికారిక ₹50,000 SAA ఫీజు చెల్లించి ప్రీ-అడాప్షన్ ఫాస్టర్ కేర్‌లో శిశువును స్వీకరించండి; జిల్లా కలెక్టర్ (DM) తుది దత్తత ఉత్తర్వు జారీ చేశాక మీ పేర్లతో చట్టబద్ధ జనన పత్రం పొందండి.'
      ]
    },
    tips: {
      en: 'Relative adoptions (adopting a sibling’s or cousin’s child) and Step-Parent adoptions also have a dedicated fast-track online module on cara.wcd.gov.in—never rely on unregistered notary papers, which fail during passport and school admissions.',
      te: 'బంధువుల పిల్లలను లేదా స్టెప్-పేరెంట్ దత్తత కోసం కూడా cara.wcd.gov.in లో ప్రత్యేక వేగవంత విధానం ఉంది—పాస్‌పోర్ట్ & స్కూల్ అడ్మిషన్లకు చెల్లని నోటరీ కాగితాలపై ఆధారపడకండి.'
    },
    officialLinks: [
      { label: 'CARA (CARINGS) — Official National Adoption Portal', url: 'https://cara.wcd.gov.in' },
      { label: 'Telangana WCD Dept (SARA / Shishu Vihar Oversight)', url: 'https://awc.tgwdcw.in' }
    ],
    related: ['childline-1098-protection', 'arogya-lakshmi-anganwadi-mch', 'sakhi-bharosa-domestic-violence']
  },
  {
    id: 'childline-1098-protection',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women Safety, Maternal Nutrition & Adoption', te: 'మహిళా భద్రత, పోషకాహారం & చట్టబద్ధ దత్తత' },
    deptId: 'wcdsc',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: '1098 Childline: Reporting Child Labour, Child Marriage & Children in Distress',
      te: '1098 చైల్డ్‌లైన్: బాల కార్మికులు, బాల్య వివాహాలు & ఆపదలో ఉన్న పిల్లల రక్షణ'
    },
    summary: {
      en: 'Dial 1098 (24×7 toll-free) anywhere in Telangana to rescue missing, begging, or abused children and stop illegal child marriages (girls <18, boys <21). Calls stay 100% confidential and trigger rapid DCPU, Police, and CWC care.',
      te: 'తెలంగాణలో ఎవరైనా 24×7 టోల్-ఫ్రీ 1098కు కాల్ చేసి తప్పిపోయిన, వేధింపులకు గురైన పిల్లలను రక్షించవచ్చు మరియు బాల్య వివాహాలు & బాల కార్మిక వ్యవస్థను అడ్డుకోవచ్చు. ఫిర్యాదుదారు పేరు 100% గోప్యంగా ఉంచుతారు.'
    },
    facts: {
      en: [
        { label: '24×7 Child Helpline', value: '1098 (Integrated with 112 ERSS)' },
        { label: 'Legal Marriage Age', value: '18 Years (Girl) · 21 Years (Boy)' },
        { label: 'Telangana Rescue Drives', value: 'Operation Smile & Operation Muskaan' },
        { label: 'Caller Identity', value: '100% Anonymous & Confidential' }
      ],
      te: [
        { label: '24×7 చైల్డ్ హెల్ప్‌లైన్', value: '1098 (112 అత్యవసర సేవతో అనుసంధానం)' },
        { label: 'చట్టబద్ధ వివాహ వయసు', value: 'బాలిక 18 ఏళ్లు · బాలుడు 21 ఏళ్లు' },
        { label: 'తెలంగాణ రెస్క్యూ డ్రైవ్స్', value: 'ఆపరేషన్ స్మైల్ & ఆపరేషన్ ముస్కాన్' },
        { label: 'ఫిర్యాదుదారు గోప్యత', value: '100% గోప్యం (పేరు బయటకు రాదు)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Child Distress Situation', 'Statutory Law & Penalty', 'Telangana Rapid Response Team'],
        te: ['పిల్లల ఆపద పరిస్థితి', 'చట్టం & కఠిన శిక్ష', 'తెలంగాణ తక్షణ స్పందన బృందం']
      },
      rows: {
        en: [
          ['Child Marriage (Girl <18 or Boy <21)', 'PCMA 2006 — up to 2 yrs jail + ₹1L fine (non-bailable)', '1098 + Mandal Tahsildar / CDPO + Local Police'],
          ['Child Labour (<14 yrs any work; <18 hazardous)', 'CLPR Act — up to 2 yrs jail + ₹50,000 fine per child', 'Operation Smile/Muskaan + Labour Dept + DCPU'],
          ['Runaway, Missing, Begging or Abandoned Child', 'JJ Act 2015 — Immediate Shelter & Family Tracing', '1098 + Police Anti-Human Trafficking Unit + CWC'],
          ['Child Sexual Abuse / Physical Torture', 'POCSO Act 2012 — Mandatory Reporting (zero delay)', 'Dial 1098 / 100 → Police Bharosa Centre (Free Care)']
        ],
        te: [
          ['బాల్య వివాహం (బాలిక <18 లేదా బాలుడు <21)', 'PCMA 2006 — 2 ఏళ్ల జైలు + ₹1L జరిమానా (నాన్-బెయిలబుల్)', '1098 + తహసీల్దార్ / CDPO + స్థానిక పోలీసులు'],
          ['బాల కార్మికులు (<14 ఏళ్లు ఏ పని; <18 ప్రమాదకర పని)', 'CLPR చట్టం — 2 ఏళ్ల జైలు + ₹50,000 జరిమానా', 'ఆపరేషన్ స్మైల్/ముస్కాన్ + కార్మిక శాఖ + DCPU'],
          ['తప్పిపోయిన, పారిపోయిన లేదా భిక్షాటన చేసే పిల్లలు', 'JJ చట్టం 2015 — తక్షణ ఆశ్రయం & తల్లిదండ్రుల గుర్తింపు', '1098 + పోలీస్ AHTU + చైల్డ్ వెల్ఫేర్ కమిటీ (CWC)'],
          ['పిల్లలపై లైంగిక లేదా శారీరక వేధింపులు', 'POCSO చట్టం 2012 — తప్పనిసరి ఫిర్యాదు', '1098 / 100 → పోలీస్ భరోసా కేంద్రం (ఉచిత రక్షణ)']
        ]
      }
    },
    eligibility: {
      en: [
        'Anyone Under 18 Years Is Protected: Any child (or any concerned neighbour, teacher, commuter, or relative) can call 1098 completely free from any phone—the caller’s identity is kept strictly confidential.',
        'Mandatory Reporting Under POCSO: Under Section 19 of the POCSO Act, any adult—especially teachers, doctors, or hostel wardens—who knows of child sexual abuse is legally required to report it to Police/1098; failing to report is itself a punishable offence.',
        'Rehabilitation & Education Support: Rescued children are produced before the District Child Welfare Committee (CWC) within 24 hours for safe shelter (Bala Sadan / Children’s Home), medical care, and bridge-school / Gurukul admission.'
      ],
      te: [
        '18 ఏళ్ల లోపు ప్రతి చిన్నారికి రక్షణ: ఆపదలో ఉన్న పిల్లలు లేదా ఏ పౌరుడైనా (పొరుగువారు, టీచర్లు, ప్రయాణికులు) తమ పేరు బయటకు రాకుండా 1098కు ఉచితంగా కాల్ చేయవచ్చు.',
        'POCSO కింద తప్పనిసరి సమాచారం: పిల్లలపై లైంగిక వేధింపులు తెలిసిన ఏ పెద్దవారైనా (ముఖ్యంగా టీచర్లు, డాక్టర్లు, హాస్టల్ వార్డెన్లు) పోలీసులకు/1098కు చెప్పడం చట్టపరమైన బాధ్యత.',
        'పునరావాసం & విద్య: రక్షించిన పిల్లలను 24 గంటల్లో జిల్లా చైల్డ్ వెల్ఫేర్ కమిటీ (CWC) ముందు హాజరుపరిచి బాల సదన్ ఆశ్రయం, వైద్యం & గురుకుల పాఠశాలల్లో చేర్పిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Call 1098 (or 112 / 100 for immediate physical danger) from any landline or mobile phone—available 24×7 in Telugu, Hindi, Urdu, and English.',
        'Share the exact location/landmark (railway station, hotel, brick kiln, wedding hall, or village), approximate child age, and nature of distress—you may decline to share your own name.',
        'The District Child Protection Unit (DCPU) and local Police/Operation Smile team reach the spot immediately to rescue the child or serve a Child Marriage Prohibition injunction.',
        'For follow-up on a missing child or foster/sponsorship aid (Mission Vatsalya ₹4,000/month for vulnerable orphan/single-parent children), contact your District Child Protection Officer (DCPO) at the Collectorate.'
      ],
      te: [
        'ఏ ఫోన్ నుండైనా 24×7 టోల్-ఫ్రీ 1098కు (లేదా తక్షణ ప్రమాదంలో 112/100కు) కాల్ చేయండి—తెలుగు, హిందీ, ఉర్దూ & ఇంగ్లీష్‌లో సేవలు లభిస్తాయి.',
        'ఖచ్చితమైన ప్రాంతం/ల్యాండ్‌మార్క్ (రైల్వే స్టేషన్, హోటల్, ఇటుక బట్టీ, ఫంక్షన్ హాల్ లేదా గ్రామం) మరియు పిల్లల వయసు వివరాలు చెప్పండి—మీ పేరు చెప్పాల్సిన అవసరం లేదు.',
        'జిల్లా బాలల రక్షణ విభాగం (DCPU) & స్థానిక పోలీస్/ఆపరేషన్ స్మైల్ బృందం వెంటనే అక్కడికి చేరుకుని పిల్లలను రక్షిస్తారు లేదా బాల్య వివాహాన్ని నిలిపివేస్తారు.',
        'అనాథ/ఆపదలో ఉన్న పిల్లలకు మిషన్ వాత్సల్య (నెలకు ₹4,000 స్పాన్సర్‌షిప్) కోసం కలెక్టరేట్‌లోని DCPO ను సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'Never give cash to child beggars at traffic signals—organised begging gangs exploit them; instead capture the junction location and call 1098 so Telangana Police Operation Smile/Muskaan teams can rescue and reunite them with families.',
      te: 'ట్రాఫిక్ సిగ్నల్స్ వద్ద భిక్షాటన చేసే పిల్లలకు డబ్బు ఇవ్వకండి—అది ముఠాలను ప్రోత్సహిస్తుంది; వెంటనే 1098కు కాల్ చేస్తే ఆపరేషన్ స్మైల్ బృందం ఆ పిల్లలను రక్షించి చదువు అందిస్తుంది.'
    },
    officialLinks: [
      { label: 'Telangana Police Women Safety Wing (Operation Smile / Child Safety)', url: 'https://womensafetywing.telangana.gov.in' },
      { label: 'Telangana WCD Dept (DCPU & Child Welfare)', url: 'https://awc.tgwdcw.in' },
      { label: 'Hyderabad City Police — Hawk Eye Reporting', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['cara-legal-child-adoption', 'sakhi-bharosa-domestic-violence', 'she-teams-harassment']
  },

  // =========================================================================
  // CONSUMER & CYBER SAFETY (2 guides)
  // =========================================================================
  {
    id: 'cyber-fraud-1930',
    category: 'consumer-money',
    subcategoryId: 'cyber-financial-scams',
    subcategory: { en: 'Cyber Fraud (1930), CEIR & Chit Fund Safety', te: 'సైబర్ మోసాలు (1930), CEIR & చిట్ ఫండ్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: '1930 Cyber Fraud Golden-Hour Bank Freeze & Digital Arrest Scams',
      te: '1930 సైబర్ మోసం గోల్డెన్-అవర్ బ్యాంకు ఫ్రీజ్ & డిజిటల్ అరెస్ట్ మోసాలు'
    },
    summary: {
      en: 'Call 1930 within the first 1–2 “golden hours” with your UTR or UPI details so Telangana Cyber Security Bureau (TGCSB) can freeze stolen funds in mule bank accounts. Upload evidence on cybercrime.gov.in and spot fake “Digital Arrest” scams.',
      te: 'ఆన్‌లైన్/UPI మోసం జరిగిన మొదటి 1–2 “గోల్డెన్ అవర్”లో UTR వివరాలతో 1930కు కాల్ చేసి TGCSB ద్వారా మోసగాళ్ల బ్యాంకు ఖాతాలను ఫ్రీజ్ చేయించండి. cybercrime.gov.in లో సాక్ష్యాలు అప్‌లోడ్ చేసి నకిలీ “డిజిటల్ అరెస్ట్” మోసాలను గుర్తించండి.'
    },
    facts: {
      en: [
        { label: '24×7 Golden-Hour Helpline', value: '1930 (Telangana TGCSB Rapid Freeze)' },
        { label: 'Official National Portal', value: 'cybercrime.gov.in (NCRP)' },
        { label: 'Best Recovery Window', value: 'First 1 – 2 Hours (Before Cash-Out)' },
        { label: 'Digital Arrest Truth', value: 'NO Police/CBI/Court Arrests on Video Call' }
      ],
      te: [
        { label: '24×7 గోల్డెన్-అవర్ హెల్ప్‌లైన్', value: '1930 (తెలంగాణ TGCSB తక్షణ ఫ్రీజ్)' },
        { label: 'అధికారిక జాతీయ పోర్టల్', value: 'cybercrime.gov.in (NCRP)' },
        { label: 'డబ్బు రికవరీ కీలక సమయం', value: 'మొదటి 1 – 2 గంటల్లోపు (విత్‌డ్రా ముందే)' },
        { label: 'డిజిటల్ అరెస్ట్ నిజం', value: 'ఏ పోలీస్/CBI వీడియో కాల్ అరెస్ట్ చేయదు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Common Telangana Cyber Scam', 'Key Red Flag', 'Immediate Defence Action'],
        te: ['తెలంగాణలో ప్రధాన సైబర్ మోసం', 'ప్రమాద సంకేతం (Red Flag)', 'తక్షణ రక్షణ చర్య']
      },
      rows: {
        en: [
          ['Fake “Digital Arrest” (CBI/ED/FedEx/TRAI)', 'Video call claiming parcel drugs/money laundering; asks “verification transfer”', 'Hang up immediately — Indian law has ZERO “digital arrest”'],
          ['Fake Traffic Challan / PM-Kisan / Bank APK', 'WhatsApp sends `.apk` file (e.g., `eChallan.apk`) to install', 'NEVER install `.apk` files from WhatsApp; uninstall & freeze SIM/bank'],
          ['Stock Trading / Part-Time Task Telegram Scam', 'Fake app showing huge paper profits; demands “tax/release fee” to withdraw', 'Stop paying “taxes” immediately; log all UTRs on 1930'],
          ['UPI “Receive Money” QR / Collect Request', 'Buyer sends QR/collect link saying “enter UPI PIN to receive”', 'UPI PIN is ONLY for paying money—NEVER to receive money']
        ],
        te: [
          ['నకిలీ “డిజిటల్ అరెస్ట్” (CBI/ED/TRAI)', 'వీడియో కాల్‌లో పార్సిల్ కేసు పేరుతో “వెరిఫికేషన్ డబ్బు” అడగడం', 'వెంటనే కాల్ కట్ చేయండి — భారతీయ చట్టంలో డిజిటల్ అరెస్ట్ లేదు'],
          ['నకిలీ ట్రాఫిక్ చలాన్ / బ్యాంక్ APK ఫైల్', 'వాట్సాప్‌లో `eChallan.apk` వంటి ఫైల్ ఇన్‌స్టాల్ చేయమనడం', 'వాట్సాప్ APK ఫైల్స్ ఎప్పుడూ ఇన్‌స్టాల్ చేయకండి; వెంటనే 1930కు కాల్'],
          ['స్టాక్ ట్రేడింగ్ / పార్ట్-టైమ్ టాస్క్ మోసం', 'నకిలీ యాప్‌లో భారీ లాభాలు చూపి విత్‌డ్రాకు “టాక్స్” అడగడం', 'ఒక్క రూపాయి అదనంగా కట్టకండి; అన్ని UTRలతో 1930కు ఫిర్యాదు'],
          ['UPI “డబ్బు రావడానికి PIN కొట్టండి” మోసం', 'డబ్బు పంపుతున్నామని QR స్కాన్ చేసి UPI PIN కొట్టమనడం', 'UPI PIN కేవలం డబ్బు పంపడానికే—తీసుకోవడానికి ఎప్పుడూ అవసరం లేదు']
        ]
      }
    },
    eligibility: {
      en: [
        'Golden-Hour Lien Freeze Power: Calling 1930 with your UTR number, amount, timestamp, and bank account lets TGCSB push an instant freeze alert to the recipient bank before scammers withdraw the cash.',
        'Refund of Frozen Money via Lok Adalat / Court: Telangana Cyber Security Bureau (TGCSB) runs streamlined Magistrate Court / Lok Adalat refund orders so victims whose stolen money was successfully put on bank lien receive refunds back into their bank account.',
        'Zero-Tolerance for Fake “Recovery Agents”: Only official Police/Court orders can refund frozen cyber-fraud funds—never pay any online “hacker” or “recovery consultant” promising to retrieve stolen UPI money.'
      ],
      te: [
        'గోల్డెన్-అవర్ ఫ్రీజ్ శక్తి: మోసం జరిగిన వెంటనే UTR నంబర్, తేదీ, సమయం & ఖాతా వివరాలతో 1930కు కాల్ చేస్తే TGCSB వెంటనే మోసగాడి బ్యాంకుకు అలర్ట్ పంపి డబ్బును అక్కడే ఫ్రీజ్ చేస్తుంది.',
        'ఫ్రీజ్ అయిన డబ్బు రీఫండ్: మోసగాళ్ల ఖాతాలో ఫ్రీజ్ అయిన మొత్తాన్ని కోర్టు / లోక్ అదాలత్ ఆదేశాల ద్వారా తెలంగాణ సైబర్ సెక్యూరిటీ బ్యూరో (TGCSB) బాధితుల ఖాతాకు తిరిగి ఇప్పిస్తుంది.',
        'నకిలీ “రికవరీ ఏజెంట్ల” పట్ల జాగ్రత్త: పోయిన డబ్బు తెచ్చిపెడతామంటూ ఆన్‌లైన్‌లో ఫీజు అడిగే “హ్యాకర్లు/ఏజెంట్లను” నమ్మకండి—అది రెండో మోసం.'
      ]
    },
    steps: {
      en: [
        'Within minutes of fraud: Gather the 12-digit UTR / UPI Transaction ID, exact rupee amount, date/time, your bank account, and scammer’s UPI/account number, and immediately call 1930 (do NOT wait until morning).',
        'Log in to the National Cyber Crime Reporting Portal (cybercrime.gov.in/Webform/Accept.aspx) using your mobile OTP to upload full evidence: bank statement PDF, payment screenshots, scammer phone numbers, and WhatsApp/Telegram chat exports.',
        'Save your 14-digit Acknowledgement Number and track real-time lien/freeze status at cybercrime.gov.in/Webform/chkackstatus.aspx.',
        'Visit your local Telangana Police Station / Cyber Crime Police Station with the Acknowledgement Number to convert large frauds into an FIR and file the Magistrate Court refund petition for any frozen amount.'
      ],
      te: [
        'మోసం జరిగిన నిమిషాల్లోనే 12 అంకెల UTR / UPI ట్రాన్సాక్షన్ ఐడీ, మొత్తం, సమయం & మీ బ్యాంకు వివరాలతో వెంటనే 1930కు కాల్ చేయండి (తెల్లారే వరకు ఆగకండి).',
        'జాతీయ సైబర్ క్రైమ్ పోర్టల్ (cybercrime.gov.in/Webform/Accept.aspx) లో లాగిన్ అయి బ్యాంకు స్టేట్‌మెంట్, స్క్రీన్‌షాట్లు & మోసగాడి ఫోన్/చాట్ సాక్ష్యాలు అప్‌లోడ్ చేయండి.',
        '14 అంకెల అక్నాలెడ్జ్‌మెంట్ నంబర్ భద్రపరుచుకుని cybercrime.gov.in/Webform/chkackstatus.aspx లో ఫ్రీజ్ స్థితిని తనిఖీ చేయండి.',
        'ఫ్రీజ్ అయిన డబ్బును తిరిగి పొందడానికి మీ అక్నాలెడ్జ్‌మెంట్ నంబర్‌తో సమీప పోలీస్ / సైబర్ క్రైమ్ స్టేషన్‌లో FIR & కోర్టు రీఫండ్ పిటిషన్ దాఖలు చేయండి.'
      ]
    },
    tips: {
      en: 'If you accidentally installed a fake `.apk` file (eChallan or bank KYC), switch to Airplane Mode immediately. Call your bank from another phone to block UPI/netbanking, then factory-reset the device.',
      te: 'పొరపాటున నకిలీ `.apk` ఫైల్ ఇన్‌స్టాల్ చేస్తే వెంటనే ఫోన్ డేటా/వైఫై ఆపేసి ఎయిర్‌ప్లేన్ మోడ్‌లో పెట్టండి, మరో ఫోన్ నుండి బ్యాంకుకు కాల్ చేసి UPI/నెట్‌బ్యాంకింగ్ బ్లాక్ చేసి ఫోన్‌ను ఫ్యాక్టరీ రీసెట్ చేయండి.'
    },
    officialLinks: [
      { label: 'National Cyber Crime Reporting Portal (File Complaint)', url: 'https://cybercrime.gov.in/Webform/Accept.aspx' },
      { label: 'Cyber Crime Portal — Track Acknowledgement Status', url: 'https://cybercrime.gov.in/Webform/chkackstatus.aspx' },
      { label: 'Hyderabad City Police — Hawk Eye Citizen Safety', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['ceir-stolen-phone-blocking', 'consumer-rights-telangana', 'chit-funds-safety-tchits']
  },
  {
    id: 'ceir-stolen-phone-blocking',
    category: 'consumer-money',
    subcategoryId: 'cyber-financial-scams',
    subcategory: { en: 'Cyber Fraud (1930), CEIR & Chit Fund Safety', te: 'సైబర్ మోసాలు (1930), CEIR & చిట్ ఫండ్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Blocking & Tracing a Lost or Stolen Mobile Phone IMEI (CEIR / Sanchar Saathi)',
      te: 'పోయిన / దొంగిలించబడిన మొబైల్ ఫోన్ IMEI బ్లాక్ & ట్రేసింగ్ (CEIR / సంచార్ సాథీ)'
    },
    summary: {
      en: 'File a digital Police Lost Report first, then block your stolen phone’s 15-digit IMEI across all Indian networks on ceir.gov.in. If a new SIM is inserted, police get an automatic trace alert—and you can unblock it once found.',
      te: 'మొబైల్ పోయినప్పుడు ముందుగా డిజిటల్ పోలీస్ లాస్ట్ రిపోర్ట్ పొంది, ceir.gov.in లో 15 అంకెల IMEI బ్లాక్ చేయండి. కొత్త సిమ్ వేస్తే పోలీసులకు ట్రేస్ అలర్ట్ వస్తుంది; ఫోన్ దొరికాక అక్కడే అన్‌బ్లాక్ చేసుకోవచ్చు.'
    },
    facts: {
      en: [
        { label: 'Official Blocking Portal', value: 'ceir.gov.in (DoT Sanchar Saathi)' },
        { label: 'Network Coverage', value: 'All Indian Networks (Jio, Airtel, Vi, BSNL)' },
        { label: 'Service Fee', value: '₹0 (100% Free Govt Citizen Service)' },
        { label: 'Key Requirement', value: '15-Digit IMEI + Police Lost Report + Duplicate SIM' }
      ],
      te: [
        { label: 'అధికారిక బ్లాకింగ్ పోర్టల్', value: 'ceir.gov.in (కేంద్ర టెలికాం సంచార్ సాథీ)' },
        { label: 'వర్తించే నెట్‌వర్క్‌లు', value: 'భారత్‌లోని అన్ని నెట్‌వర్క్‌లు (Jio, Airtel, Vi, BSNL)' },
        { label: 'సేవా రుసుము', value: '₹0 (పూర్తిగా ఉచిత ప్రభుత్వ సేవ)' },
        { label: 'తప్పనిసరి వివరాలు', value: '15 అంకెల IMEI + పోలీస్ రిపోర్ట్ + డూప్లికేట్ సిమ్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Recovery Step', 'Where to Do It', 'Exact Effect & SLA'],
        te: ['రికవరీ దశ', 'ఎక్కడ చేయాలి', 'ప్రభావం & గడువు']
      },
      rows: {
        en: [
          ['1. Block SIM & Get Duplicate SIM', 'Telecom Store (Jio / Airtel / Vi / BSNL)', 'Stops OTP/UPI theft; needed to receive CEIR OTP'],
          ['2. Digital Police Lost Report / FIR', 'Telangana Police / Hawk Eye / MeeSeva', 'Generates Complaint Number & PDF for CEIR upload'],
          ['3. Block IMEI (IMEI-1 & IMEI-2)', 'ceir.gov.in/Request/CeirUserBlockRequest.jsp', 'Handset dead on all Indian networks within 24 hours'],
          ['4. Trace Alert & Recovery Unblock', 'Automatic alert to Telangana Police → CEIR Unblock', 'Telangana Police lead India in CEIR phone recoveries']
        ],
        te: [
          ['1. సిమ్ బ్లాక్ & డూప్లికేట్ సిమ్ పొందడం', 'టెలికాం స్టోర్ (Jio / Airtel / Vi / BSNL)', 'OTP/UPI దోపిడీని ఆపుతుంది; CEIR OTP కోసం అవసరం'],
          ['2. డిజిటల్ పోలీస్ లాస్ట్ రిపోర్ట్ / FIR', 'తెలంగాణ పోలీస్ / Hawk Eye / మీసేవ', 'CEIR లో అప్‌లోడ్ చేయాల్సిన కంప్లైంట్ నంబర్ & PDF'],
          ['3. IMEI బ్లాక్ (IMEI-1 & IMEI-2)', 'ceir.gov.in/Request/CeirUserBlockRequest.jsp', '24 గంటల్లో భారత్‌లోని అన్ని నెట్‌వర్క్‌లలో ఫోన్ పనిచేయదు'],
          ['4. ట్రేస్ అలర్ట్ & దొరికాక అన్‌బ్లాక్', 'పోలీసులకు ఆటోమేటిక్ అలర్ట్ → CEIR అన్‌బ్లాక్', 'CEIR ద్వారా ఫోన్ల రికవరీలో తెలంగాణ పోలీస్ దేశంలోనే అగ్రగామి']
        ]
      }
    },
    eligibility: {
      en: [
        'Dual-SIM Phones Have TWO IMEIs: Check your phone’s retail box or GST purchase invoice and enter BOTH 15-digit IMEI-1 and IMEI-2 numbers on CEIR so the thief cannot bypass blocking by using Slot-2.',
        'Instant Telangana Police Tracing: Telangana Police are linked directly with DoT’s CEIR portal—the moment any SIM card anywhere in India is inserted into your blocked phone, a trace alert reaches the assigned police station.',
        'Protect Banking Before Anything Else: Before filing CEIR, immediately block your stolen SIM with your telecom operator (and alert your bank / call 1930 if any unauthorized UPI/SMS debit occurs).'
      ],
      te: [
        'డ్యూయల్-సిమ్ ఫోన్లకు రెండు IMEIలు ఉంటాయి: ఫోన్ బాక్స్ లేదా GST బిల్లుపై ఉన్న IMEI-1 మరియు IMEI-2 రెండింటినీ CEIR లో నమోదు చేయండి—అప్పుడే రెండో సిమ్ స్లాట్ కూడా బ్లాక్ అవుతుంది.',
        'తెలంగాణ పోలీస్ తక్షణ ట్రేసింగ్: తెలంగాణ పోలీసులు CEIR పోర్టల్‌తో నేరుగా అనుసంధానమై ఉన్నారు—బ్లాక్ చేసిన ఫోన్‌లో దేశంలో ఎక్కడైనా కొత్త సిమ్ వేసిన వెంటనే సంబంధిత పోలీస్ స్టేషన్‌కు ట్రేస్ అలర్ట్ వెళ్తుంది.',
        'ముందుగా బ్యాంకింగ్ భద్రత: CEIR ఫైల్ చేసే ముందే మీ పాత సిమ్‌ను బ్లాక్ చేయించి డూప్లికేట్ సిమ్ తీసుకోండి; ఏదైనా అనధికార UPI డెబిట్ జరిగితే వెంటనే 1930కు కాల్ చేయండి.'
      ]
    },
    steps: {
      en: [
        'Step 1 — Block SIM & Issue Duplicate SIM: Call your telecom operator immediately to block the stolen SIM and get a duplicate SIM on the same number (note: SMS OTPs stay paused for 24 hours on new duplicate SIMs for banking safety).',
        'Step 2 — Get Police Lost Report: File a digital Lost Mobile Report via Telangana Police / Hawk Eye or your nearest Police Station and download the official Complaint PDF + Complaint Number.',
        'Step 3 — Submit CEIR IMEI Block Request: Visit ceir.gov.in/Request/CeirUserBlockRequest.jsp, enter your Mobile Number, 15-digit IMEI-1 & IMEI-2, brand/model, purchase invoice, Police Complaint Number + PDF, and owner Aadhaar/ID, then verify via OTP.',
        'Step 4 — Save Request ID & Unblock After Recovery: Save your CEIR Request ID; once Telangana Police trace and hand back your recovered phone, use the CEIR “Un-Block Found Mobile” option with your Request ID to restore network connectivity.'
      ],
      te: [
        'దశ 1 — సిమ్ బ్లాక్ & డూప్లికేట్ సిమ్: వెంటనే మీ టెలికాం ఆపరేటర్‌కు కాల్ చేసి పోయిన సిమ్‌ను బ్లాక్ చేయించి అదే నంబర్‌పై డూప్లికేట్ సిమ్ తీసుకోండి.',
        'దశ 2 — పోలీస్ లాస్ట్ రిపోర్ట్: తెలంగాణ పోలీస్ / Hawk Eye లేదా సమీప పోలీస్ స్టేషన్‌లో డిజిటల్ లాస్ట్ రిపోర్ట్ నమోదు చేసి కంప్లైంట్ నంబర్ & PDF తీసుకోండి.',
        'దశ 3 — CEIR లో IMEI బ్లాక్: ceir.gov.in/Request/CeirUserBlockRequest.jsp తెరిచి మొబైల్ నంబర్, 15 అంకెల IMEI-1 & IMEI-2, కొనుగోలు బిల్లు, పోలీస్ రిపోర్ట్ PDF & ఆధార్ అప్‌లోడ్ చేసి OTP తో సబ్మిట్ చేయండి.',
        'దశ 4 — రిక్వెస్ట్ ఐడీ & అన్‌బ్లాక్: CEIR Request ID భద్రపరుచుకోండి; పోలీసులు మీ ఫోన్‌ను ట్రేస్ చేసి అప్పగించిన తర్వాత అదే పోర్టల్‌లో “Un-Block Found Mobile” ద్వారా మళ్లీ నెట్‌వర్క్ ఆన్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Dial *#06# on your phone TODAY, take a screenshot of both 15-digit IMEI numbers along with your phone invoice, and email it to yourself—you cannot look up your IMEI once the phone is gone unless you saved it beforehand.',
      te: 'ఈరోజే మీ ఫోన్‌లో *#06# డయల్ చేసి రెండు 15 అంకెల IMEI నంబర్ల స్క్రీన్‌షాట్ & బిల్లును మీ ఈమెయిల్‌లో భద్రపరుచుకోండి—ఫోన్ పోయిన తర్వాత IMEI లేకపోతే బ్లాక్ చేయడం కష్టం.'
    },
    officialLinks: [
      { label: 'CEIR / Sanchar Saathi — Block Stolen/Lost Mobile IMEI', url: 'https://www.ceir.gov.in/Request/CeirUserBlockRequest.jsp' },
      { label: 'Hyderabad City Police — Hawk Eye Lost Report', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'National Cyber Crime Portal (If UPI/Bank Fraud Occurred)', url: 'https://cybercrime.gov.in/Webform/Accept.aspx' }
    ],
    related: ['cyber-fraud-1930', 'consumer-rights-telangana', 'she-teams-harassment']
  }
];


// =========================================================================
// VERIFIED OFFICIAL SOURCES REGISTRY (2–3 entries for all 19 atomic guides)
// =========================================================================
export const ATOMIC_UEFC_SOURCES = {
  'new-electricity-connection': [
    {
      type: 'act',
      title: { en: 'Electricity Act, 2003 & TGERC Electricity Supply Code', te: 'విద్యుత్ చట్టం, 2003 & TGERC ఎలక్ట్రిసిటీ సప్లై కోడ్' },
      citation: { en: 'Central Act No. 36 of 2003 · Sec. 43 (Duty to Supply) & TGERC Supply Code', te: 'కేంద్ర చట్టం నం. 36 (2003) · సెక్షన్ 43 & TGERC సప్లై కోడ్' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1577',
      verify: { en: 'Verify Section 43 statutory duty of DISCOMs to release new connections within prescribed timelines and collect only regulated fixed charges.', te: 'కొత్త విద్యుత్ కనెక్షన్లను నిర్ణీత గడువులోగా విడుదల చేసే సెక్షన్ 43 నిబంధనలు & స్థిర ఛార్జీలను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSPDCL Online CSC — New LT Domestic & Commercial Connection', te: 'TGSPDCL ఆన్‌లైన్ CSC — కొత్త విద్యుత్ కనెక్షన్' },
      url: 'https://webportal.tgsouthernpower.org/onlinecsc/',
      verify: { en: 'Apply directly for new LT-I/LT-II connections, load enhancement, and fixed-slab charge payment across Southern Telangana & Hyderabad.', te: 'హైదరాబాద్ & దక్షిణ తెలంగాణలో కొత్త గృహ/వాణిజ్య విద్యుత్ కనెక్షన్ & లోడ్ పెంపు దరఖాస్తు.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL Consumer Portal — Northern Telangana LT Services', te: 'TGNPDCL వినియోగదారు పోర్టల్ — ఉత్తర తెలంగాణ LT సేవలు' },
      url: 'https://tgnpdcl.com/Menu/KnowYourBillLT',
      verify: { en: 'Official Northern Power Distribution Company (tgnpdcl.com) portal for Warangal, Karimnagar, Khammam, Nizamabad & northern districts.', te: 'వరంగల్, కరీంనగర్, ఖమ్మం, నిజామాబాద్ & ఉత్తర జిల్లాల అధికారిక TGNPDCL పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — Electricity Utility Services', te: 'తెలంగాణ మీసేవ — విద్యుత్ సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Submit new connection applications and track MeeSeva receipt status across all 33 Telangana districts.', te: 'తెలంగాణ 33 జిల్లాల్లో మీసేవ ద్వారా కొత్త విద్యుత్ కనెక్షన్ దరఖాస్తు & స్థితి తనిఖీ.' }
    }
  ],
  'electricity-meter-title-transfer': [
    {
      type: 'act',
      title: { en: 'Electricity Act, 2003 & TGERC General Terms and Conditions of Supply', te: 'విద్యుత్ చట్టం, 2003 & TGERC సప్లై నిబంధనలు (GTCS)' },
      citation: { en: 'Central Act No. 36 of 2003 · Sec. 43 & 50 · TGERC GTCS Title Transfer Rules', te: 'కేంద్ర చట్టం నం. 36 (2003) · సెక్షన్ 43 & 50 · TGERC GTCS పేరు మార్పు నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1577',
      verify: { en: 'Verify Section 50 Supply Code authority governing consumer title transfer, ₹100 indemnity bond acceptance, and security deposit carry-forward.', te: 'మీటర్ పేరు మార్పు, ₹100 ఇండెమ్నిటీ బాండ్ & సెక్యూరిటీ డిపాజిట్ బదిలీకి సంబంధించిన సెక్షన్ 50 సప్లై కోడ్ నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSPDCL Online CSC — Meter Title Transfer / Name Change', te: 'TGSPDCL ఆన్‌లైన్ CSC — మీటర్ పేరు మార్పు (Title Transfer)' },
      url: 'https://webportal.tgsouthernpower.org/onlinecsc/',
      verify: { en: 'Upload Sale Deed (or Death + Family Member Cert) and ₹100 Indemnity Bond to transfer USC meter ownership online.', te: 'సేల్ డీడ్ (లేదా వారసత్వ పత్రం) & ₹100 బాండ్‌తో ఆన్‌లైన్‌లో మీటర్ పేరు మార్పు.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL LT Bill & Consumer Ownership Verification', te: 'TGNPDCL LT బిల్లు & వినియోగదారు పేరు తనిఖీ' },
      url: 'https://tgnpdcl.com/Menu/KnowYourBillLT',
      verify: { en: 'Verify current registered USC name and zero-arrears status on TGNPDCL before and after title transfer.', te: 'పేరు మార్పు ముందు & తర్వాత TGNPDCL లో మీ USC పేరు మరియు బకాయిలు తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — DISCOM Title Transfer Application', te: 'తెలంగాణ మీసేవ — విద్యుత్ మీటర్ పేరు మార్పు దరఖాస్తు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Apply in person at any MeeSeva centre for TGSPDCL/TGNPDCL meter name change with ₹25–₹50 fee.', te: 'సమీప మీసేవ కేంద్రంలో ₹25–₹50 ఫీజుతో మీటర్ పేరు మార్పు దరఖాస్తు చేయండి.' }
    }
  ],
  'electricity-bill-outage-1912': [
    {
      type: 'act',
      title: { en: 'Electricity Act, 2003 & TGERC CGRF / Standards of Performance Regulations', te: 'విద్యుత్ చట్టం, 2003 & TGERC CGRF / సేవా ప్రమాణాల నిబంధనలు' },
      citation: { en: 'Central Act No. 36 of 2003 · Sec. 42(5)–(7) (CGRF & Ombudsman) & Sec. 55–57', te: 'కేంద్ర చట్టం నం. 36 (2003) · సెక్షన్ 42(5)–(7) (CGRF & అంబుడ్స్‌మన్) & సెక్షన్ 55–57' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1577',
      verify: { en: 'Verify statutory rights to meter accuracy testing (Sec. 55), outage restoration standards (Sec. 57), and free escalation to CGRF & Vidyut Ombudsman (Sec. 42).', te: 'మీటర్ పరీక్ష హక్కు (సెక్షన్ 55), కరెంటు పునరుద్ధరణ ప్రమాణాలు (సెక్షన్ 57) & CGRF/అంబుడ్స్‌మన్ అప్పీల్ (సెక్షన్ 42) తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSPDCL — Official Direct Online Bill Payment', te: 'TGSPDCL — అధికారిక ఆన్‌లైన్ బిల్లు చెల్లింపు' },
      url: 'https://tgsouthernpower.org/pay-your-bill',
      verify: { en: 'Pay TGSPDCL electricity bills directly using your 9-digit USC Number with zero third-party fees.', te: '9 అంకెల USC నంబర్‌తో TGSPDCL విద్యుత్ బిల్లు నేరుగా ఆన్‌లైన్‌లో చెల్లించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL — Official Direct Online Bill Payment (North TG)', te: 'TGNPDCL — అధికారిక ఆన్‌లైన్ బిల్లు చెల్లింపు (ఉత్తర TG)' },
      url: 'https://tgnpdcl.com/Menu/OnlinePayBIll',
      verify: { en: 'Official TGNPDCL (.com) direct online bill payment gateway for Northern & Eastern Telangana districts.', te: 'ఉత్తర & తూర్పు తెలంగాణ జిల్లాలకు అధికారిక TGNPDCL ఆన్‌లైన్ బిల్లు చెల్లింపు.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL — Know Your LT Bill & Consumption History', te: 'TGNPDCL — మీ LT బిల్లు & వినియోగ చరిత్ర' },
      url: 'https://tgnpdcl.com/Menu/KnowYourBillLT',
      verify: { en: 'Inspect past kWh readings, tariff category, and billing history before lodging a high-bill or meter-testing dispute.', te: 'అధిక బిల్లు ఫిర్యాదుకు ముందు గత నెలల రీడింగ్ & బిల్లు చరిత్రను తనిఖీ చేయండి.' }
    }
  ],
  'hmwssb-20kl-free-water': [
    {
      type: 'act',
      title: { en: 'Hyderabad Metropolitan Water Supply and Sewerage Act, 1989', te: 'హైదరాబాద్ మెట్రోపాలిటన్ నీటి సరఫరా & డ్రైనేజీ చట్టం, 1989' },
      citation: { en: 'Telangana Act No. 15 of 1989 · Domestic Water Metering & Tariff Provisions', te: 'తెలంగాణ చట్టం నం. 15 (1989) · గృహ నీటి మీటరింగ్ & టారిఫ్ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Hyderabad+Metropolitan+Water+Supply+and+Sewerage+Act+1989',
      verify: { en: 'Verify HMWSSB statutory authority over domestic metering, billing, and customer CAN obligations across Greater Hyderabad & ORR limits.', te: 'గ్రేటర్ హైదరాబాద్ & ORR పరిధిలో HMWSSB మీటరింగ్, బిల్లింగ్ & గృహ కనెక్షన్ల చట్టపరమైన నిబంధనలు చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Telangana MA&UD Dept. — 20,000 Litres Free Drinking Water G.O.s (GOIR)', te: 'తెలంగాణ MA&UD శాఖ — 20,000 లీటర్ల ఉచిత తాగునీటి G.O.లు (GOIR)' },
      citation: { en: 'Telangana MA&UD Dept. 20 KL Free Water Scheme G.O.s on GOIR', te: 'తెలంగాణ మున్సిపల్ పరిపాలన శాఖ (MA&UD) 20 KL ఉచిత నీటి G.O.లు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search MA&UD Department orders on GOIR for 20 KL/month free domestic drinking water eligibility, Aadhaar/CAN linking, and slum meter exemptions.', te: 'నెలకు 20,000 లీటర్ల ఉచిత నీటి అర్హత, ఆధార్/CAN లింకింగ్ & బస్తీ మినహాయింపుల MA&UD G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB — 20,000 Litres Free Water Aadhaar / CAN Verification', te: 'HMWSSB — 20,000 లీటర్ల ఉచిత నీరు ఆధార్ / CAN లింకింగ్' },
      url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification',
      verify: { en: 'Link your 12-digit Aadhaar to your 9-digit HMWSSB CAN (independent home or apartment bulk CAN) to activate 20 KL/month free water.', te: 'నెలకు 20,000 లీటర్ల ఉచిత తాగునీటి కోసం మీ 9 అంకెల CAN కు ఆధార్ లింక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB — Online Water Bill Check & Payment', te: 'HMWSSB — ఆన్‌లైన్ నీటి బిల్లు తనిఖీ & చెల్లింపు' },
      url: 'https://www.hyderabadwater.gov.in/en/index.php/services/customers-services/pay-bill-billdesk',
      verify: { en: 'Confirm your monthly ₹0 free-water bill status and clear any pre-scheme arrears online.', te: 'మీ నెలవారీ ₹0 ఉచిత బిల్లు స్థితిని మరియు పాత బకాయిలను ఆన్‌లైన్‌లో తనిఖీ చేయండి.' }
    }
  ],
  'hmwssb-new-connection-tankers': [
    {
      type: 'act',
      title: { en: 'Hyderabad Metropolitan Water Supply and Sewerage Act, 1989', te: 'హైదరాబాద్ మెట్రోపాలిటన్ నీటి సరఫరా & డ్రైనేజీ చట్టం, 1989' },
      citation: { en: 'Telangana Act No. 15 of 1989 · Ch. IV–V (Water Connections, Tariffs & Sewerage)', te: 'తెలంగాణ చట్టం నం. 15 (1989) · అధ్యాయం IV–V (నల్లా కనెక్షన్లు, ఛార్జీలు & డ్రైనేజీ)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Hyderabad+Metropolitan+Water+Supply+and+Sewerage+Act+1989',
      verify: { en: 'Verify statutory rules for new domestic/apartment water and sewerage connections, regulated Metro tanker supply, and rainwater harvesting compliance.', te: 'కొత్త నల్లా & డ్రైనేజీ కనెక్షన్లు, ప్రభుత్వ ట్యాంకర్ సరఫరా & ఇంకుడు గుంత నిబంధనలను ఈ చట్టంలో తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB Single-Window Cell — Apply for New Water & Sewerage Connection', te: 'HMWSSB సింగిల్-విండో సెల్ — కొత్త నల్లా & డ్రైనేజీ కనెక్షన్' },
      url: 'https://www.hyderabadwater.gov.in/en/',
      verify: { en: 'Apply online for new domestic or apartment water and sewerage connections across GHMC & ORR limits.', te: 'GHMC & ORR పరిధిలో కొత్త గృహ/అపార్ట్‌మెంట్ నల్లా & డ్రైనేజీ కనెక్షన్ కోసం ఆన్‌లైన్ దరఖాస్తు.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB — Online Water Bill Payment (BillDesk)', te: 'HMWSSB — ఆన్‌లైన్ నీటి బిల్లు చెల్లింపు' },
      url: 'https://www.hyderabadwater.gov.in/en/index.php/services/customers-services/pay-bill-billdesk',
      verify: { en: 'Pay HMWSSB monthly water & sewerage bills online using your 9-digit CAN Number.', te: '9 అంకెల CAN నంబర్‌తో HMWSSB నీటి బిల్లులను ఆన్‌లైన్‌లో చెల్లించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB — 20KL Free Water CAN Verification Portal', te: 'HMWSSB — 20KL ఉచిత నీటి CAN వెరిఫికేషన్' },
      url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification',
      verify: { en: 'Once your new domestic CAN is energized with a working meter, link Aadhaar here for 20,000L/month free water.', te: 'కొత్త గృహ CAN & మీటర్ ఏర్పాటైన తర్వాత ఇక్కడ ఆధార్ లింక్ చేసి 20,000L ఉచిత నీరు పొందండి.' }
    }
  ],
  'ghmc-civic-grievances': [
    {
      type: 'act',
      title: { en: 'Greater Hyderabad Municipal Corporation (GHMC) Act, 1955', te: 'గ్రేటర్ హైదరాబాద్ మున్సిపల్ కార్పొరేషన్ (GHMC) చట్టం, 1955' },
      citation: { en: 'Telangana Act No. II of 1956 (GHMC Act, 1955) · Sec. 112 (Obligatory Civic Duties)', te: 'తెలంగాణ చట్టం నం. II (1956) (GHMC చట్టం 1955) · సెక్షన్ 112 (తప్పనిసరి పౌర విధులు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Greater+Hyderabad+Municipal+Corporation+Act+1955',
      verify: { en: 'Verify GHMC’s obligatory statutory duties covering street lighting, garbage collection, mosquito control, stormwater drainage, and public hazard removal.', te: 'వీధి దీపాలు, చెత్త సేకరణ, దోమల నియంత్రణ & వర్షపు నీటి కాలువలపై GHMC చట్టబద్ధ విధులను సెక్షన్ 112లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC Official Portal — Property Tax & Civic Receipts', te: 'GHMC అధికారిక పోర్టల్ — ఆస్తి పన్ను & పౌర రసీదులు' },
      url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main',
      verify: { en: 'Verify your GHMC PTIN, circle/ward jurisdiction, and municipal receipts alongside MyGHMC / 040-2111 1111 civic complaints.', te: 'MyGHMC / 040-2111 1111 పౌర ఫిర్యాదులకు అవసరమైన మీ GHMC PTIN & వార్డు వివరాలు తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — GHMC & Municipal Citizen Services', te: 'తెలంగాణ మీసేవ — GHMC పౌర సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access offline-assisted GHMC citizen requests and municipal grievance follow-ups via MeeSeva centres.', te: 'మీసేవ కేంద్రాల ద్వారా GHMC పౌర సేవలు & దరఖాస్తులను పొందండి.' }
    }
  ],
  'ghmc-pet-dog-licence': [
    {
      type: 'act',
      title: { en: 'Greater Hyderabad Municipal Corporation (GHMC) Act, 1955 & ABC Rules, 2023', te: 'గ్రేటర్ హైదరాబాద్ మున్సిపల్ కార్పొరేషన్ (GHMC) చట్టం, 1955 & ABC నిబంధనలు' },
      citation: { en: 'GHMC Act, 1955 · Sec. 249 & 521 (Pet Dog Licensing) · Central ABC Rules, 2023', te: 'GHMC చట్టం, 1955 · సెక్షన్ 249 & 521 (పెంపుడు కుక్క లైసెన్స్) · ABC నిబంధనలు, 2023' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Greater+Hyderabad+Municipal+Corporation+Act+1955',
      verify: { en: 'Verify GHMC statutory mandate for annual pet dog registration, valid anti-rabies vaccination compliance, and humane stray dog control.', te: 'వార్షిక పెంపుడు కుక్క రిజిస్ట్రేషన్, యాంటీ-రేబీస్ టీకా & మానవీయ ABC వీధి కుక్కల నియంత్రణ నిబంధనలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC Citizen Portal — Owner & Property Verification', te: 'GHMC పౌర పోర్టల్ — నివాస & యజమాని ధృవీకరణ' },
      url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main',
      verify: { en: 'Verify GHMC Circle/Ward and owner residence details for annual ₹50 Pet Dog Registration under the GHMC Act.', te: 'GHMC చట్టం కింద వార్షిక ₹50 పెట్ లైసెన్స్ కోసం మీ సర్కిల్/వార్డు వివరాలు నిర్ధారించుకోండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — Municipal Civic & Veterinary Services', te: 'తెలంగాణ మీసేవ — పురపాలక పౌర సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Assisted citizen service portal for GHMC civic applications when applying offline alongside the MyGHMC app.', te: 'MyGHMC యాప్‌తో పాటు ఆఫ్‌లైన్ GHMC పౌర సేవల కోసం మీసేవ పోర్టల్.' }
    }
  ],
  'cdma-municipal-water-tap': [
    {
      type: 'act',
      title: { en: 'Telangana Municipalities Act, 2019', te: 'తెలంగాణ పురపాలక చట్టం, 2019' },
      citation: { en: 'Telangana Act No. 11 of 2019 · Ch. IV (Municipal Water Supply & Citizen Charter)', te: 'తెలంగాణ చట్టం నం. 11 (2019) · అధ్యాయం IV (మున్సిపల్ తాగునీరు & సిటిజన్ చార్టర్)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/15234',
      verify: { en: 'Verify statutory rights to municipal water tap connections, regulated user charges, tap mutation, and Citizen Charter service timelines across non-GHMC ULBs.', te: 'GHMC వెలుపలి మున్సిపాలిటీలలో కొత్త నల్లా కనెక్షన్, నీటి ఛార్జీలు, మ్యూటేషన్ & సిటిజన్ చార్టర్ గడువులను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'CDMA Telangana eMunicipal — New Water Tap, Bills & Mutation', te: 'CDMA తెలంగాణ eMunicipal — కొత్త నల్లా, బిల్లులు & పేరు మార్పు' },
      url: 'https://emunicipal.telangana.gov.in',
      verify: { en: 'Official portal for all 140+ non-GHMC Telangana Municipalities & Corporations to apply for new taps, pay water bills, and mutate tap ownership.', te: 'GHMC వెలుపలి 140+ తెలంగాణ మున్సిపాలిటీలలో కొత్త నల్లా, నీటి బిల్లు & మ్యూటేషన్ అధికారిక పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — CDMA Municipal Water Tap Services', te: 'తెలంగాణ మీసేవ — CDMA మున్సిపల్ నల్లా సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Apply for CDMA new water tap connection or tap name transfer at any local MeeSeva centre across Telangana.', te: 'సమీప మీసేవ కేంద్రంలో CDMA కొత్త నల్లా లేదా పేరు మార్పు దరఖాస్తు చేయండి.' }
    }
  ],
  'deet-free-job-exchange': [
    {
      type: 'act',
      title: { en: 'Telangana LET&F Dept. — Digital Employment Exchange (DEET) G.O.s (GOIR)', te: 'తెలంగాణ కార్మిక & ఉపాధి శాఖ (LET&F) — DEET ప్రభుత్వ ఉత్తర్వులు (GOIR)' },
      citation: { en: 'Telangana Labour, Employment, Training & Factories Dept. G.O.s on GOIR', te: 'తెలంగాణ కార్మిక, ఉపాధి & శిక్షణ శాఖ (LET&F) G.O.లు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana GOIR under Labour, Employment, Training & Factories Department for official DEET job exchange orders and zero-fee recruitment rules.', te: 'DEET ఉచిత ఉద్యోగ పోర్టల్ & జిల్లా ఉపాధి మేళాల అధికారిక ఉత్తర్వులను GOIR లో LET&F శాఖ కింద చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'DEET — Digital Employment Exchange of Telangana (Official)', te: 'DEET — డిజిటల్ ఎంప్లాయ్‌మెంట్ ఎక్స్ఛేంజ్ ఆఫ్ తెలంగాణ' },
      url: 'https://www.tsdeet.com/',
      verify: { en: '100% free Telangana Government job-matching portal connecting candidates directly with verified employers and district job melas.', te: 'ధృవీకరించబడిన ప్రైవేట్ ఉద్యోగాలు & జిల్లా జాబ్ మేళాల కోసం 100% ఉచిత తెలంగాణ ప్రభుత్వ పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — Residence, Caste & Income Certificates', te: 'తెలంగాణ మీసేవ — నివాస, కుల & ఆదాయ ధృవీకరణ పత్రాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain digital Residence/Caste certificates required during government-sponsored job melas and skill placements.', te: 'జాబ్ మేళాలు & నైపుణ్య నియామకాలకు అవసరమైన డిజిటల్ సర్టిఫికెట్లు పొందండి.' }
    }
  ],
  'govt-iti-setwin-skilling': [
    {
      type: 'act',
      title: { en: 'Telangana LET&F & Youth Services Dept. — Govt ITI, ATC & SETWIN G.O.s (GOIR)', te: 'తెలంగాణ LET&F & యువజన శాఖ — ప్రభుత్వ ITI, ATC & SETWIN G.O.లు (GOIR)' },
      citation: { en: 'Telangana LET&F Dept. Govt ITI / ATC Policy & Youth Services SETWIN G.O.s on GOIR', te: 'తెలంగాణ LET&F శాఖ ITI / ATC విధానం & యువజన శాఖ SETWIN G.O.లు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana Government Orders on merit-based Govt ITI admissions, Tata Tech Advanced Technology Centre (ATC) upgrades, and SETWIN skill centres.', te: 'ప్రభుత్వ ITI అడ్మిషన్లు, 65+ ఆధునిక ATC కేంద్రాలు & SETWIN శిక్షణ కోర్సుల ప్రభుత్వ ఉత్తర్వులను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Employment & Training — ITI / ATC Admissions', te: 'తెలంగాణ ఉపాధి & శిక్షణ శాఖ — ప్రభుత్వ ITI / ATC అడ్మిషన్లు' },
      url: 'https://iti.telangana.gov.in/',
      verify: { en: 'Official portal for Government ITI & upgraded Advanced Technology Centre (ATC) online admissions, trade lists, and NCVT verification.', te: 'ప్రభుత్వ ITIలు & ఆధునిక ATC కేంద్రాల ఆన్‌లైన్ అడ్మిషన్లు, ట్రేడ్ జాబితా & NCVT తనిఖీ.' }
    },
    {
      type: 'portal',
      title: { en: 'DEET Telangana — ITI & Vocational Job Placement Portal', te: 'DEET తెలంగాణ — ITI & నైపుణ్య ఉద్యోగాల పోర్టల్' },
      url: 'https://www.tsdeet.com/',
      verify: { en: 'Register after ITI/ATC/SETWIN completion for free apprenticeship and industrial technician openings across Telangana.', te: 'ITI/ATC/SETWIN శిక్షణ తర్వాత ఉచిత అప్రెంటిస్‌షిప్ & టెక్నీషియన్ ఉద్యోగాల కోసం నమోదు చేసుకోండి.' }
    }
  ],
  'tgpsc-govt-jobs-otr': [
    {
      type: 'act',
      title: { en: 'Constitution of India (Art. 315 & 320) & Telangana Presidential Order, 2018 (GAD G.O.s)', te: 'భారత రాజ్యాంగం (ఆర్టికల్ 315 & 320) & తెలంగాణ ప్రెసిడెన్షియల్ ఆర్డర్, 2018 (GAD G.O.లు)' },
      citation: { en: 'Constitution Art. 315 & 320 (TGPSC) · Public Employment Presidential Order 2018 · GAD G.O.s on GOIR', te: 'రాజ్యాంగం ఆర్టికల్ 315 & 320 (TGPSC) · ప్రెసిడెన్షియల్ ఆర్డర్ 2018 · GAD G.O.లు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana General Administration Department (GAD) Orders implementing the 2018 Presidential Order 95% local reservation across 33 Districts, 7 Zones, and 2 Multi-Zones.', te: '33 జిల్లాలు, 7 జోన్లు & 2 మల్టీ-జోన్లలో 95% స్థానిక రిజర్వేషన్ అమలు చేసే GAD ప్రెసిడెన్షియల్ ఆర్డర్ G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGPSC — Official One-Time Registration (OTR) & Recruitment Portal', te: 'TGPSC — అధికారిక వన్-టైమ్ రిజిస్ట్రేషన్ (OTR) & నోటిఫికేషన్లు' },
      url: 'https://tgpsc.gov.in/',
      verify: { en: 'Create or edit your permanent TGPSC OTR ID, download hall tickets, and apply for Group-1/2/3/4 and Gazetted recruitments.', te: 'శాశ్వత TGPSC OTR ID సృష్టించుకోండి మరియు గ్రూప్-1/2/3/4 ప్రభుత్వ ఉద్యోగాలకు దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva — Local Residence, Non-Creamy Layer & EWS Certs', te: 'తెలంగాణ మీసేవ — స్థానిక నివాస, నాన్-క్రీమీలేయర్ & EWS పత్రాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain mandatory 7-year Residence (if privately studied), BC Non-Creamy Layer, Caste, or EWS certificates before TGPSC OTR submission.', te: 'TGPSC OTR కోసం అవసరమైన 7 ఏళ్ల నివాస, BC నాన్-క్రీమీలేయర్, కుల లేదా EWS పత్రాలు పొందండి.' }
    }
  ],
  'sports-quota-2-percent': [
    {
      type: 'act',
      title: { en: 'Telangana YAT&C Dept. — 2% Sports Quota & Cash Incentives G.O.s (GOIR)', te: 'తెలంగాణ యువజన & క్రీడా శాఖ (YAT&C) — 2% స్పోర్ట్స్ కోటా G.O.లు (GOIR)' },
      citation: { en: 'Telangana YAT&C Dept. G.O.Ms.No.74 & Sports Quota Priority / Cash Award G.O.s on GOIR', te: 'తెలంగాణ YAT&C శాఖ G.O.Ms.No.74 & స్పోర్ట్స్ కోటా / నగదు ప్రోత్సాహకాల G.O.లు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana Sports Quota Government Orders defining recognized sports disciplines, 2% direct job quota, 0.5% college seat quota, and Form-I–IV priority ranks.', te: 'గుర్తింపు పొందిన క్రీడలు, 2% ప్రభుత్వ ఉద్యోగ కోటా, 0.5% కాలేజీ సీట్లు & ఫామ్-I–IV ప్రాధాన్యత G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Sports Authority of Telangana (SATG) — Official Portal', te: 'స్పోర్ట్స్ అథారిటీ ఆఫ్ తెలంగాణ (SATG) — అధికారిక పోర్టల్' },
      url: 'https://satg.telangana.gov.in',
      verify: { en: 'Check recognized sports disciplines, Form-I/II/III/IV verification guidelines, 2% Sports Quota priority rules, and state cash awards.', te: 'గుర్తింపు పొందిన క్రీడలు, ఫామ్-I/II/III/IV ధృవీకరణ, 2% స్పోర్ట్స్ కోటా & నగదు ప్రోత్సాహకాల వివరాలు.' }
    },
    {
      type: 'portal',
      title: { en: 'TGPSC — 2% Sports Quota Direct Government Recruitments', te: 'TGPSC — 2% స్పోర్ట్స్ కోటా ప్రభుత్వ ఉద్యోగ నియామకాలు' },
      url: 'https://tgpsc.gov.in/',
      verify: { en: 'Apply under the 2% Telangana Sports Quota in direct recruitment notifications once your SATG priority certificate is verified.', te: 'SATG ధృవీకరణ తర్వాత TGPSC ప్రభుత్వ ఉద్యోగాలలో 2% స్పోర్ట్స్ కోటా కింద దరఖాస్తు చేయండి.' }
    }
  ],
  'she-teams-harassment': [
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 & Bharatiya Nyaya Sanhita (BNS), 2023', te: 'భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023 & భారతీయ న్యాయ సంహిత (BNS), 2023' },
      citation: { en: 'Central Act No. 46 of 2023 (BNSS) · BNS Sec. 74–79 (Stalking & Eve-Teasing)', te: 'కేంద్ర చట్టం నం. 46 (2023) (BNSS) · BNS సెక్షన్ 74–79 (వేధింపులు & స్టాకింగ్)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Verify BNSS 2023 protections for Zero-FIR, confidential women’s statement recording, and criminal action against street stalking, eve-teasing, and cyber harassment.', te: 'జీరో-FIR, మహిళల గోప్య వాంగ్మూలం & వీధి/సైబర్ వేధింపులపై కఠిన చర్యల BNSS 2023 నిబంధనలను చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Telangana Home Dept. — SHE Teams & Women Safety Wing G.O.s (GOIR)', te: 'తెలంగాణ హోం శాఖ — షీ టీమ్స్ & ఉమెన్ సేఫ్టీ వింగ్ G.O.లు (GOIR)' },
      citation: { en: 'Telangana Home Dept. SHE Teams & T-Safe Operational G.O.s on GOIR', te: 'తెలంగాణ హోం శాఖ షీ టీమ్స్ & T-Safe ప్రభుత్వ ఉత్తర్వులు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana Home Department orders on GOIR establishing district SHE Teams, plain-clothes decoy enforcement, and the T-Safe ride monitoring initiative.', te: 'జిల్లా షీ టీమ్స్, మఫ్టీ పోలీస్ తనిఖీలు & T-Safe ప్రయాణ భద్రతా ఉత్తర్వులను GOIR లో హోం శాఖ కింద చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police Women Safety Wing — SHE Teams & T-Safe', te: 'తెలంగాణ పోలీస్ ఉమెన్ సేఫ్టీ వింగ్ — షీ టీమ్స్ & T-Safe' },
      url: 'https://womensafetywing.telangana.gov.in',
      verify: { en: 'Official Telangana Police Women Safety Wing portal for SHE Teams reporting channels, T-Safe live ride monitoring, and district contacts.', te: 'షీ టీమ్స్ గోప్య ఫిర్యాదు, T-Safe లైవ్ ప్రయాణ ట్రాకింగ్ & జిల్లా నంబర్ల అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Emergency SOS App', te: 'హైదరాబాద్ సిటీ పోలీస్ — Hawk Eye అత్యవసర SOS యాప్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hawk Eye page for one-tap women’s SOS panic alerts, travel-safe logging, and geo-tagged harassment reporting.', te: 'తక్షణ మహిళా SOS హెచ్చరిక & ప్రయాణ భద్రత కోసం అధికారిక Hawk Eye పేజీ.' }
    }
  ],
  'sakhi-bharosa-domestic-violence': [
    {
      type: 'act',
      title: { en: 'Protection of Women from Domestic Violence Act, 2005 (PWDVA)', te: 'గృహ హింస నుండి మహిళల రక్షణ చట్టం, 2005 (PWDVA)' },
      citation: { en: 'Central Act No. 43 of 2005 · Sec. 12, 17–20 (Residence, Protection & Maintenance Orders)', te: 'కేంద్ర చట్టం నం. 43 (2005) · సెక్షన్ 12, 17–20 (నివాస హక్కు, రక్షణ & భరణం ఉత్తర్వులు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Protection+of+Women+from+Domestic+Violence+Act+2005',
      verify: { en: 'Verify right to a shared household (Sec. 17), fast-track Protection & Residence Orders (Sec. 18–19), interim maintenance (Sec. 20), and Protection Officer DIR filing.', te: 'ఉమ్మడి నివాస హక్కు (సెక్షన్ 17), కోర్టు రక్షణ ఉత్తర్వులు (సెక్షన్ 18–19), భరణం (సెక్షన్ 20) & DIR దాఖలు హక్కులను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police Women Safety Wing — Bharosa Support Centres', te: 'తెలంగాణ పోలీస్ ఉమెన్ సేఫ్టీ వింగ్ — భరోసా సహాయ కేంద్రాలు' },
      url: 'https://womensafetywing.telangana.gov.in',
      verify: { en: 'Locate Telangana Police Bharosa Centres providing integrated police, medical, legal, and psychological care for women & children.', te: 'మహిళలు & పిల్లలకు పోలీస్, వైద్య, న్యాయ & కౌన్సెలింగ్ అందించే భరోసా కేంద్రాల వివరాలు.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Women Protection & SOS', te: 'హైదరాబాద్ సిటీ పోలీస్ — Hawk Eye మహిళా రక్షణ & SOS' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Trigger immediate police response in domestic violence emergencies alongside the 24×7 toll-free 181 Sakhi Helpline.', te: 'గృహ హింస అత్యవసర పరిస్థితుల్లో 181 సఖి హెల్ప్‌లైన్‌తో పాటు తక్షణ పోలీస్ సహాయం పొందండి.' }
    }
  ],
  'arogya-lakshmi-anganwadi-mch': [
    {
      type: 'act',
      title: { en: 'National Food Security Act, 2013 (Sections 4–6 — Maternal & Child Nutrition)', te: 'జాతీయ ఆహార భద్రతా చట్టం, 2013 (సెక్షన్లు 4–6 — మాతా శిశు పోషకాహారం)' },
      citation: { en: 'Central Act No. 20 of 2013 · Sec. 4–6 (Anganwadi Meals) · TG WCD Arogya Lakshmi G.O.s', te: 'కేంద్ర చట్టం నం. 20 (2013) · సెక్షన్ 4–6 (అంగన్‌వాడీ పోషకాహారం) · TG ఆరోగ్య లక్ష్మి G.O.లు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2113',
      verify: { en: 'Verify statutory entitlements under Sections 4–6 for free nutritious meals to pregnant women, lactating mothers, and children aged 6 months to 6 years via Anganwadis.', te: 'గర్భిణులు, బాలింతలు & 6 ఏళ్ల లోపు పిల్లలకు అంగన్‌వాడీలలో ఉచిత పోషకాహార హక్కులను సెక్షన్లు 4–6 లో తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana WCD & Anganwadi Portal (Arogya Lakshmi & Balamrutham)', te: 'తెలంగాణ WCD & అంగన్‌వాడీ పోర్టల్ (ఆరోగ్య లక్ష్మి & బాలామృతం)' },
      url: 'https://awc.tgwdcw.in',
      verify: { en: 'Official Telangana Women Development & Child Welfare portal monitoring Anganwadi Arogya Lakshmi meals, eggs, milk, and Balamrutham.', te: 'అంగన్‌వాడీలలో ఆరోగ్య లక్ష్మి భోజనం, గుడ్లు, పాలు & బాలామృతం పర్యవేక్షణ అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana MCH Kit — Maternal & Child Health Kit Portal', te: 'తెలంగాణ MCH కిట్ — మాతా శిశు సంరక్షణ కిట్ పోర్టల్' },
      url: 'https://mchkit.telangana.gov.in',
      verify: { en: 'Official portal tracking antenatal nutrition kits and 16-item post-delivery MCH Baby Kits at Telangana Government Hospitals.', te: 'ప్రభుత్వ ఆసుపత్రులలో గర్భిణుల పోషకాహార కిట్ & 16 వస్తువుల MCH బేబీ కిట్ అధికారిక పోర్టల్.' }
    }
  ],
  'cara-legal-child-adoption': [
    {
      type: 'act',
      title: { en: 'Juvenile Justice (Care and Protection of Children) Act, 2015 & Adoption Regulations, 2022', te: 'జువైనల్ జస్టిస్ (బాలల సంరక్షణ & రక్షణ) చట్టం, 2015 & దత్తత నిబంధనలు, 2022' },
      citation: { en: 'Central Act No. 2 of 2016 · Ch. VIII (Sec. 56–73, 80) · CARA Adoption Regulations 2022', te: 'కేంద్ర చట్టం నం. 2 (2016) · అధ్యాయం VIII (సెక్షన్ 56–73, 80) · CARA నిబంధనలు 2022' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Juvenile+Justice+Care+and+Protection+of+Children+Act+2015',
      verify: { en: 'Verify mandatory CARA/CARINGS adoption workflow, District Magistrate final order authority (Sec. 61), and 3-year jail penalty for illegal direct adoption (Sec. 80).', te: 'చట్టబద్ధ CARA దత్తత విధానం, జిల్లా మేజిస్ట్రేట్ ఉత్తర్వు అధికారం (సెక్షన్ 61) & అక్రమ దత్తత శిక్ష (సెక్షన్ 80) తనిఖీ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'CARA (CARINGS) — Central Adoption Resource Authority Portal', te: 'CARA (CARINGS) — కేంద్ర దత్తత వనరుల అధికారిక పోర్టల్' },
      url: 'https://cara.wcd.gov.in',
      verify: { en: 'The ONLY legal portal in India for registering as Prospective Adoptive Parents (PAPs), checking SAA lists, and tracking CARINGS seniority.', te: 'భారతదేశంలో చట్టబద్ధంగా పిల్లలను దత్తత తీసుకోవడానికి ఉన్న ఏకైక అధికారిక CARINGS పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana WCD Dept — State Adoption Resource Agency (SARA / Shishu Vihar)', te: 'తెలంగాణ WCD శాఖ — రాష్ట్ర దత్తత సంస్థ (SARA / శిశు విహార్)' },
      url: 'https://awc.tgwdcw.in',
      verify: { en: 'Telangana Women Development & Child Welfare Department overseeing Shishu Vihar and District Specialised Adoption Agencies (SAAs).', te: 'శిశు విహార్ & జిల్లా అడాప్షన్ ఏజెన్సీలను (SAA) పర్యవేక్షించే తెలంగాణ WCD శాఖ పోర్టల్.' }
    }
  ],
  'childline-1098-protection': [
    {
      type: 'act',
      title: { en: 'Juvenile Justice (Care and Protection of Children) Act, 2015', te: 'జువైనల్ జస్టిస్ (బాలల సంరక్షణ & రక్షణ) చట్టం, 2015' },
      citation: { en: 'Central Act No. 2 of 2016 · Ch. V–VI (CWC Rescue & Shelter) · Read with POCSO 2012 & PCMA 2006', te: 'కేంద్ర చట్టం నం. 2 (2016) · అధ్యాయం V–VI (CWC రక్షణ & ఆశ్రయం) · POCSO 2012 & PCMA 2006' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Juvenile+Justice+Care+and+Protection+of+Children+Act+2015',
      verify: { en: 'Verify statutory duties for 24-hour production of rescued children before the Child Welfare Committee (CWC), safe shelter, rehabilitation, and child protection enforcement.', te: 'రక్షించిన పిల్లలను 24 గంటల్లో CWC ముందు హాజరుపరచడం, ఆశ్రయం, పునరావాసం & బాలల రక్షణ నిబంధనలను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police Women Safety Wing — Operation Smile / Muskaan & Child Protection', te: 'తెలంగాణ పోలీస్ ఉమెన్ సేఫ్టీ వింగ్ — ఆపరేషన్ స్మైల్ / ముస్కాన్' },
      url: 'https://womensafetywing.telangana.gov.in',
      verify: { en: 'Official Telangana Police wing coordinating Anti-Human Trafficking Units, Operation Smile/Muskaan child rescues, and POCSO support.', te: 'బాల కార్మిక విముక్తి, ఆపరేషన్ స్మైల్/ముస్కాన్ & POCSO రక్షణను సమన్వయం చేసే అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana WCD Dept — District Child Protection Units (DCPU) & CWC', te: 'తెలంగాణ WCD శాఖ — జిల్లా బాలల రక్షణ విభాగాలు (DCPU) & CWC' },
      url: 'https://awc.tgwdcw.in',
      verify: { en: 'State nodal department overseeing 1098 Childline integration, Child Welfare Committees (CWC), and Child Marriage Prohibition Officers.', te: '1098 చైల్డ్‌లైన్, చైల్డ్ వెల్ఫేర్ కమిటీలు & బాల్య వివాహ నిరోధక అధికారుల రాష్ట్ర నోడల్ పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Geo-Tagged Distress Reporting', te: 'హైదరాబాద్ సిటీ పోలీస్ — Hawk Eye తక్షణ ఫిర్యాదు' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Report children in immediate danger or child-begging rings with live GPS location alongside calling 1098 / 112.', te: '1098 / 112తో పాటు తక్షణ ఆపదలో ఉన్న పిల్లల GPS లొకేషన్‌ను పోలీసులకు పంపండి.' }
    }
  ],
  'cyber-fraud-1930': [
    {
      type: 'act',
      title: { en: 'Information Technology Act, 2000 & BNSS, 2023 (Cyber Fraud & Bank Freeze)', te: 'సమాచార సాంకేతిక చట్టం, 2000 & BNSS, 2023 (సైబర్ మోసం & బ్యాంకు ఫ్రీజ్)' },
      citation: { en: 'Central Act No. 21 of 2000 · Sec. 66C & 66D (Cyber Cheating) · BNSS 2023 Sec. 106', te: 'కేంద్ర చట్టం నం. 21 (2000) · సెక్షన్ 66C & 66D (సైబర్ మోసం) · BNSS 2023 సెక్షన్ 106' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Information+Technology+Act+2000',
      verify: { en: 'Verify statutory offences for identity theft (Sec. 66C) and cheating by personation via computer resources (Sec. 66D) behind 1930 TGCSB action.', te: 'గుర్తింపు చోరీ (సెక్షన్ 66C) & ఆన్‌లైన్ మోసం (సెక్షన్ 66D) నేరాలు మరియు 1930 TGCSB చర్యల చట్టపరమైన ఆధారాన్ని చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Seizure & Account Freeze Powers', te: 'భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023 — బ్యాంకు ఖాతా ఫ్రీజ్ & రీఫండ్ నిబంధనలు' },
      citation: { en: 'Central Act No. 46 of 2023 · Sec. 106 & 497 (Property/Bank Lien & Court Refund)', te: 'కేంద్ర చట్టం నం. 46 (2023) · సెక్షన్ 106 & 497 (ఖాతా ఫ్రీజ్ & కోర్టు రీఫండ్)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Verify police powers to freeze suspected fraudulent mule bank accounts (Sec. 106) and Magistrate court authority to release frozen funds back to victims (Sec. 497).', te: 'మోసగాళ్ల బ్యాంకు ఖాతాలను ఫ్రీజ్ చేసే పోలీస్ అధికారం (సెక్షన్ 106) & కోర్టు రీఫండ్ నిబంధనలు (సెక్షన్ 497) చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Cyber Crime Reporting Portal (NCRP) — File Fraud Complaint', te: 'జాతీయ సైబర్ క్రైమ్ పోర్టల్ (NCRP) — మోసం ఫిర్యాదు దాఖలు' },
      url: 'https://cybercrime.gov.in/Webform/Accept.aspx',
      verify: { en: 'Upload UTR numbers, bank statements, and scam screenshots right after calling 1930 to lock fraudulent mule accounts via TGCSB.', te: '1930కు కాల్ చేసిన వెంటనే UTR, బ్యాంకు స్టేట్‌మెంట్ & స్క్రీన్‌షాట్లు అప్‌లోడ్ చేసి ఖాతాలను ఫ్రీజ్ చేయించండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Cyber Crime Portal — Track Acknowledgement & Lien Status', te: 'జాతీయ సైబర్ క్రైమ్ పోర్టల్ — ఫిర్యాదు & ఫ్రీజ్ స్థితి తనిఖీ' },
      url: 'https://cybercrime.gov.in/Webform/chkackstatus.aspx',
      verify: { en: 'Check real-time police assignment and frozen-amount lien status using your 14-digit Acknowledgement Number.', te: 'మీ 14 అంకెల అక్నాలెడ్జ్‌మెంట్ నంబర్‌తో పోలీస్ చర్య & ఫ్రీజ్ స్థితిని తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Cyber & Citizen Safety', te: 'హైదరాబాద్ సిటీ పోలీస్ — Hawk Eye సైబర్ & పౌర భద్రత' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hyderabad Police citizen safety portal for verifying police contacts and reporting digital arrest impersonators.', te: 'నకిలీ పోలీస్/డిజిటల్ అరెస్ట్ మోసగాళ్లపై ఫిర్యాదు & పోలీస్ వివరాల ధృవీకరణ.' }
    }
  ],
  'ceir-stolen-phone-blocking': [
    {
      type: 'act',
      title: { en: 'Telecommunications Act, 2023 & DoT CEIR IMEI Protection Framework', te: 'టెలికమ్యూనికేషన్స్ చట్టం, 2023 & DoT CEIR IMEI భద్రతా నిబంధనలు' },
      citation: { en: 'Central Act No. 44 of 2023 · Sec. 42(3)(c) (IMEI Tampering Offence) & DoT CEIR Rules', te: 'కేంద్ర చట్టం నం. 44 (2023) · సెక్షన్ 42(3)(c) (IMEI మార్పు నేరం) & DoT CEIR నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Telecommunications+Act+2023',
      verify: { en: 'Verify statutory criminal penalties for tampering with mobile IMEI identifiers and DoT regulatory authority to block stolen handsets across all Indian telecom networks.', te: 'మొబైల్ IMEI నంబర్ మార్చడంపై కఠిన శిక్షలు & దొంగిలించబడిన ఫోన్లను అన్ని నెట్‌వర్క్‌లలో బ్లాక్ చేసే DoT అధికారాన్ని చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'CEIR / Sanchar Saathi — Block Lost or Stolen Mobile IMEI', te: 'CEIR / సంచార్ సాథీ — పోయిన/దొంగిలించబడిన మొబైల్ IMEI బ్లాక్' },
      url: 'https://www.ceir.gov.in/Request/CeirUserBlockRequest.jsp',
      verify: { en: 'Direct DoT CEIR form to block both 15-digit IMEI numbers nationwide across all telecom operators and trigger automatic police trace alerts.', te: 'అన్ని టెలికాం నెట్‌వర్క్‌లలో 15 అంకెల IMEI బ్లాక్ & పోలీస్ ట్రేస్ అలర్ట్ కోసం అధికారిక DoT CEIR ఫారం.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Lost Mobile Report', te: 'హైదరాబాద్ సిటీ పోలీస్ — Hawk Eye మొబైల్ లాస్ట్ రిపోర్ట్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Obtain your digital Police Lost Report / Complaint Number required as mandatory upload on the CEIR IMEI blocking portal.', te: 'CEIR పోర్టల్‌లో అప్‌లోడ్ చేయడానికి తప్పనిసరి అయిన డిజిటల్ పోలీస్ లాస్ట్ రిపోర్ట్ పొందండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Cyber Crime Portal — Report Banking / UPI Theft from Stolen Phone', te: 'జాతీయ సైబర్ క్రైమ్ పోర్టల్ — దొంగిలించబడిన ఫోన్ నుండి UPI మోసం ఫిర్యాదు' },
      url: 'https://cybercrime.gov.in/Webform/Accept.aspx',
      verify: { en: 'If thieves misused your SIM/UPI before blocking, file a financial cyber fraud report here immediately alongside calling 1930.', te: 'ఫోన్ పోయిన తర్వాత అనధికార UPI/బ్యాంకు డెబిట్ జరిగితే 1930తో పాటు ఇక్కడ వెంటనే ఫిర్యాదు చేయండి.' }
    }
  ]
};
