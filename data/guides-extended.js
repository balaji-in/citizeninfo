// Extended Citizen Guides covering Business Registration, RWAs & Apartments,
// Public & Private Schools, Tenant Rights, Consumer Rights, Labour Rights,
// Environment & Groundwater (WALTA), and Rural Gram Panchayat & MGNREGS.

export const EXTENDED_GUIDES = [
  {
    id: 'business-registration',
    category: 'business-commerce',
    subcategory: { en: 'Registering a Business', te: 'వ్యాపార నమోదు' },
    deptId: 'industries',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: { en: 'Starting a Business: Proprietorship, Partnership, LLP & Free MSME Udyam', te: 'వ్యాపారం ప్రారంభం: ప్రొప్రైటర్‌షిప్, పార్ట్‌నర్‌షిప్, LLP & ఉచిత MSME ఉద్యమ్' },
    summary: {
      en: 'Choosing the right business structure in Telangana (Sole Proprietorship, Partnership via IGRS, LLP, or Private Limited via MCA) and registering 100% free for MSME Udyam.',
      te: 'తెలంగాణలో వ్యాపార నిర్మాణం ఎంపిక (సోల్ ప్రొప్రైటర్‌షిప్, IGRS పార్ట్‌నర్‌షిప్, LLP/కంపెనీ) మరియు 100% ఉచిత MSME ఉద్యమ్ రిజిస్ట్రేషన్.'
    },
    facts: {
      en: [
        { label: 'Single Window', value: 'TG-iPASS (15–30 day SLA)' },
        { label: 'Shops Act Fee', value: '₹100 (0 staff) – ₹500 (1–5 staff)' },
        { label: 'MSME Udyam', value: '100% Free (udyamregistration.gov.in)' },
        { label: 'PTEC Relief', value: '₹0 for first 5 years (new firms)' }
      ],
      te: [
        { label: 'ఏకగవాక్షం', value: 'TG-iPASS (15–30 రోజుల గడువు)' },
        { label: 'షాప్స్ యాక్ట్ ఫీజు', value: '₹100 (0 సిబ్బంది) – ₹500 (1–5)' },
        { label: 'MSME ఉద్యమ్', value: '100% ఉచితం' },
        { label: 'PTEC మినహాయింపు', value: 'కొత్త వ్యాపారాలకు 5 ఏళ్లు ₹0' }
      ]
    },
    eligibility: {
      en: [
        'Sole Proprietorship: Fast, low-cost setup—open a current bank account (PAN + Aadhaar), register under the Telangana Shops & Establishments Act within 30 days, and take free MSME Udyam registration.',
        'Partnership Firm: Draft a Partnership Deed on Telangana non-judicial stamp paper (₹500+ based on capital), notarize, and register online with the Registrar of Firms on registration.telangana.gov.in.',
        'LLP / Private Limited Company: Incorporate centrally via MCA (mca.gov.in SPICe+/FiLLiP), which bundles PAN, TAN, EPFO, ESIC, and optional GST, then complete state registrations (Shops Act, PTRC/PTEC, Trade Licence).',
        'GST Registration (gst.gov.in): Mandatory if annual turnover crosses ₹40 Lakh (goods) or ₹20 Lakh (services), or from ₹1 for interstate/e-commerce sales.',
        'Professional Tax (tgct.gov.in): Employers must register for PTRC and deduct ₹150/month (salary ₹15,001–₹20,000) or ₹200/month (>₹20,000). New self-employed/firms get a 5-year PTEC holiday (₹2,500/yr thereafter).'
      ],
      te: [
        'సోల్ ప్రొప్రైటర్‌షిప్: పాన్ & ఆధార్‌తో కరెంట్ ఖాతా తెరిచి, 30 రోజుల్లో తెలంగాణ షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ రిజిస్ట్రేషన్ మరియు ఉచిత MSME ఉద్యమ్ పొందండి.',
        'పార్ట్‌నర్‌షిప్ ఫర్మ్: స్టాంప్ పేపర్‌పై పార్ట్‌నర్‌షిప్ డీడ్ తయారు చేసి registration.telangana.gov.in లో రిజిస్ట్రార్ ఆఫ్ ఫర్మ్స్ వద్ద నమోదు చేయండి.',
        'LLP / ప్రైవేట్ లిమిటెడ్: MCA (mca.gov.in) ద్వారా నమోదు చేసి, ఆ తర్వాత రాష్ట్ర షాప్స్ యాక్ట్, PTRC/PTEC మరియు ట్రేడ్ లైసెన్స్ పొందండి.',
        'GST: వస్తువుల వ్యాపారం ₹40 లక్షలు లేదా సేవలు ₹20 లక్షల టర్నోవర్ దాటితే (లేదా అంతర్రాష్ట్ర అమ్మకాలకు) తప్పనిసరి.',
        'ప్రొఫెషనల్ ట్యాక్స్: ₹15,001–₹20,000 జీతానికి ₹150/నెల, ₹20,000 దాటితే ₹200/నెల (PTRC). కొత్త వ్యాపారాలకు 5 ఏళ్లు PTEC మినహాయింపు.'
      ]
    },
    steps: {
      en: [
        'Register free on udyamregistration.gov.in with Aadhaar & PAN to receive your MSME Udyam Certificate (unlocks priority bank loans, CGTMSE collateral-free credit, and Telangana T-IDEA / T-PRIDE subsidies).',
        'Register your commercial office, shop, clinic, or restaurant on labour.telangana.gov.in under Telangana Shops & Establishments Act (annual fee payment window is Nov 1 – Dec 1; missing Dec 1 adds a 25%–50% late penalty).',
        'Obtain a Municipal Trade Licence on ghmc.gov.in (Hyderabad) or emunicipal.telangana.gov.in (other towns); add FSSAI (foscos.fssai.gov.in) if handling food.',
        'For factories, manufacturing, or multi-department approvals (Pollution, Fire, Power, Water, Building): submit a single combined application on TG-iPASS (ipass.telangana.gov.in)—backed by a 15–30 day statutory Deemed Approval guarantee.',
        'Explore state startup support: WE Hub (wehub.telangana.gov.in) for women founders (traditional or tech), T-Hub for startups, and T-Works for hardware prototyping.'
      ],
      te: [
        'udyamregistration.gov.in లో ఉచితంగా MSME ఉద్యమ్ సర్టిఫికెట్ పొందండి (బ్యాంకు రుణాలు మరియు T-IDEA/T-PRIDE రాయితీలకు అవసరం).',
        'labour.telangana.gov.in లో షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ నమోదు చేయండి (వార్షిక ఫీజు గడువు నవంబర్ 1 – డిసెంబర్ 1; ఆలస్యమైతే 25%–50% జరిమానా).',
        'GHMC లేదా మున్సిపల్ పోర్టల్‌లో ట్రేడ్ లైసెన్స్, ఆహార వ్యాపారానికి FSSAI పొందండి.',
        'పరిశ్రమలు & ఫ్యాక్టరీల కోసం TG-iPASS (ipass.telangana.gov.in) లో ఒకే దరఖాస్తుతో 15–30 రోజుల్లో అన్ని అనుమతులు పొందండి.',
        'మహిళా వ్యాపారవేత్తలు WE Hub, స్టార్టప్‌లు T-Hub మరియు హార్డ్‌వేర్ కోసం T-Works సహాయం పొందవచ్చు.'
      ]
    },
    tips: {
      en: 'Avoid private websites charging ₹2,000–₹5,000 for MSME Udyam or GST—both official government portals are 100% free. Also remember: TG-iPASS legally penalizes officers for unjustified delays beyond 15/30 days.',
      te: 'ఉద్యమ్ MSME మరియు GST ప్రభుత్వ పోర్టళ్లలో పూర్తిగా ఉచితం—డబ్బు వసూలు చేసే నకిలీ సైట్ల పట్ల అప్రమత్తంగా ఉండండి.'
    },
    officialLinks: [
      { label: 'TG-iPASS CFE Clearances Process', url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx' },
      { label: 'Telangana Labour — Checklist & Shops Act', url: 'https://labour.telangana.gov.in/Checklist.do' },
      { label: 'Telangana Commercial Taxes (PT/GST Dealer Services)', url: 'https://www.tgct.gov.in/tgportal/DLRServices' },
      { label: 'Free MSME Udyam Registration Portal', url: 'https://udyamregistration.gov.in' },
      { label: 'GHMC Trade Licence Online Payment', url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment' }
    ],
    related: ['food-safety-fssai', 'fire-safety-noc', 'labour-employment-rights']
  },
  {
    id: 'rwa-resident-welfare',
    category: 'housing-property',
    subcategory: { en: 'RWAs & Apartments (RERA)', te: 'RWA & అపార్ట్‌మెంట్లు' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'rwa-reg',
    lastEdited: '23 December 2026',
    title: { en: 'Resident Welfare Associations (RWA) & Telangana Apartments Act', te: 'రెసిడెంట్ వెల్ఫేర్ అసోసియేషన్ (RWA) & తెలంగాణ అపార్ట్‌మెంట్స్ చట్టం' },
    summary: {
      en: 'How to form and register an RWA under the Telangana Societies Act 2001 or Apartments Act 1987 / MACS Act, annual committee filings, maintenance rules, and the ₹7,500 GST exemption.',
      te: 'తెలంగాణ సొసైటీస్ చట్టం 2001 / అపార్ట్‌మెంట్స్ చట్టం 1987 కింద RWA రిజిస్ట్రేషన్, వార్షిక కమిటీ దాఖలు, మెయింటెనెన్స్ నియమాలు & ₹7,500 GST మినహాయింపు.'
    },
    facts: {
      en: [
        { label: 'Minimum Members', value: '7 General Body · 3 Exec Committee' },
        { label: 'Societies Act Fee', value: '₹2,000 registration · ₹1,000 annual' },
        { label: 'GST Exemption', value: 'Up to ₹7,500/flat/month' },
        { label: 'AGM Filing SLA', value: 'Within 15 days of annual AGM' }
      ],
      te: [
        { label: 'కనీస సభ్యులు', value: '7 జనరల్ బాడీ · 3 కమిటీ సభ్యులు' },
        { label: 'రిజిస్ట్రేషన్ ఫీజు', value: '₹2,000 నమోదు · ₹1,000 వార్షిక' },
        { label: 'GST మినహాయింపు', value: 'నెలకు ₹7,500 వరకు మినహాయింపు' },
        { label: 'AGM దాఖలు గడువు', value: 'వార్షిక AGM జరిగిన 15 రోజుల్లోపు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Compliance / Filing Item', 'Statutory Fee / Threshold', 'Governing Law / Rule'], te: ['నమోదు / నియమం', 'అధికారిక ఫీజు / పరిమితి', 'వర్తించే చట్టం / నియమం'] },
      rows: {
        en: [
          ['Colony RWA Registration (Societies Act)', '₹2,000 statutory fee (IGRS)', 'Telangana Societies Registration Act, 2001 (≥7 members)'],
          ['Annual Committee & Audit Filing', '₹1,000 / year', 'File within 15 days of AGM with District Registrar'],
          ['Apartment Maintenance GST Threshold', '0% GST up to ₹7,500/flat/month', '18% GST applies if monthly fee >₹7,500 & RWA turnover >₹20L'],
          ['Apartment Owners Association (MACS)', 'Co-op Registrar fee (district)', 'Telangana MACS Act 1995 + Apartments Act 1987']
        ],
        te: [
          ['కాలనీ RWA నమోదు (సొసైటీస్ చట్టం)', '₹2,000 అధికారిక ఫీజు (IGRS)', 'తెలంగాణ సొసైటీస్ చట్టం 2001 (కనీసం 7 సభ్యులు)'],
          ['వార్షిక కమిటీ & ఆడిట్ దాఖలు', 'ఏటా ₹1,000', 'AGM జరిగిన 15 రోజుల్లో జిల్లా రిజిస్ట్రార్ వద్ద దాఖలు'],
          ['మెయింటెనెన్స్ GST పరిమితి', 'ఫ్లాట్‌కు నెలకు ₹7,500 వరకు 0% GST', '₹7,500 దాటి & RWA టర్నోవర్ >₹20L అయితే 18% GST'],
          ['అపార్ట్‌మెంట్ ఓనర్స్ అసోసియేషన్ (MACS)', 'జిల్లా కో-ఆప్ రిజిస్ట్రార్ ఫీజు', 'తెలంగాణ MACS చట్టం 1995 + అపార్ట్‌మెంట్స్ చట్టం 1987']
        ]
      }
    },
    eligibility: {
      en: [
        'Colony Welfare Groups (Societies Act 2001): Requires ≥7 adult members and ≥3 Executive Committee members; registered via District Registrar / IGRS for ₹2,000.',
        'Multi-Storey Apartments (1987 Act & MACS): Apartments with Undivided Share (UDS) and a Deed of Declaration are governed by the Telangana Apartments Act, 1987 (many gated communities register under MACS Act, 1995 to align with High Court rulings).',
        'Default & Amenities Power: Under Section 21 of the 1987 Apartments Act, a validly constituted association can—after proper written notice—restrict non-essential common amenities for verified maintenance defaults.',
        'GST Exemption Shield: Monthly maintenance contributions up to ₹7,500 per flat are GST-exempt; above ₹7,500, GST applies only if annual RWA turnover exceeds ₹20 Lakh.'
      ],
      te: [
        'కాలనీ సంఘాలు (సొసైటీస్ చట్టం 2001): కనీసం 7 మంది సభ్యులు & 3 కమిటీ సభ్యులతో IGRS జిల్లా రిజిస్ట్రార్ వద్ద ₹2,000 ఫీజుతో నమోదు చేయవచ్చు.',
        'బహుళ అంతస్తుల అపార్ట్‌మెంట్లు (1987 చట్టం & MACS): UDS & డీడ్ ఆఫ్ డిక్లరేషన్ ఉన్న అపార్ట్‌మెంట్లకు 1987 చట్టం వర్తిస్తుంది (హైకోర్టు తీర్పుల రీత్యా చాలా గేటెడ్ కమ్యూనిటీలు MACS చట్టం 1995 ఎంచుకుంటాయి).',
        'బకాయిదారులపై చర్య: 1987 చట్టం సెక్షన్ 21 ప్రకారం సరైన నోటీసు ఇచ్చిన తర్వాత మెయింటెనెన్స్ బకాయిదారులకు అదనపు కామన్ సౌకర్యాలను నియంత్రించవచ్చు.',
        'GST మినహాయింపు: ఫ్లాట్‌కు నెలకు ₹7,500 వరకు మెయింటెనెన్స్‌కు GST లేదు; వార్షిక టర్నోవర్ ₹20L దాటితేనే ₹7,500 పైబడిన బిల్లులపై GST వర్తిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Convene a founding General Body Meeting of at least 7 owners/residents, approve the Association name, MOA, and Bye-laws (elections, maintenance, sinking fund, move-in rules), and sign the Minutes.',
        'Check name availability and apply online on registration.telangana.gov.in (or via MeeSeva) with MOA, Bye-laws, signed minutes, address proof, and committee Aadhaar/PAN.',
        'Once registered, obtain an Association PAN, open a dedicated RWA bank account, and demand formal builder handover of the corpus fund, Occupancy Certificate (OC), sanctioned drawings, and Fire/Lift NOCs.',
        'File the updated annual Managing Committee list and audited accounts with the Registrar within 15 days of every AGM (₹1,000 fee).'
      ],
      te: [
        'కనీసం 7 మంది సభ్యులతో జనరల్ బాడీ సమావేశం నిర్వహించి, MOA & బై-లాస్ (ఎన్నికలు, మెయింటెనెన్స్, కార్పస్ ఫండ్ నిబంధనలు) ఆమోదించి సంతకాలు చేయండి.',
        'registration.telangana.gov.in లేదా మీసేవ ద్వారా జిల్లా రిజిస్ట్రార్ ఆఫ్ సొసైటీస్‌కు MOA, బై-లాస్, మినిట్స్ & కమిటీ ఆధార్/పాన్‌తో దరఖాస్తు చేయండి.',
        'సర్టిఫికెట్ వచ్చాక RWA పాన్ & బ్యాంకు ఖాతా తెరిచి, బిల్డర్ నుండి కార్పస్ ఫండ్, OC, ప్లాన్లు & ఫైర్/లిఫ్ట్ NOCలను అధికారికంగా స్వాధీనం చేసుకోండి.',
        'ప్రతి ఏటా AGM జరిగిన 15 రోజుల్లో కమిటీ జాబితా & ఆడిట్ నివేదికను రిజిస్ట్రార్ వద్ద దాఖలు చేయండి (₹1,000 ఫీజు).'
      ]
    },
    tips: {
      en: 'The District Registrar of Societies is NOT a civil court and cannot decide internal RWA election disputes—those must be resolved via AGM governance or Civil Court / TG RERA.',
      te: 'రిజిస్ట్రార్ ఆఫ్ సొసైటీస్ అంతర్గత ఎన్నికల వివాదాలను తీర్చలేరు—వాటికి జనరల్ బాడీ లేదా సివిల్ కోర్టు / TG RERA ను ఆశ్రయించాలి.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Societies Registration (RWA)', url: 'https://registration.telangana.gov.in/societyRegistration.htm' },
      { label: 'Telangana Apartments Act, 1987 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/8604' },
      { label: 'TG RERA — File Builder Complaint (Form-M/N)', url: 'https://complaints-rera.telangana.gov.in/' }
    ],
    related: ['tg-rera-builder-complaints', 'cooperative-macs-society-registration', 'tenant-rights-renting', 'building-fire-noc']
  },
  {
    id: 'public-private-schools',
    category: 'education-schools',
    subcategory: { en: 'Public & Private Schools', te: 'ప్రభుత్వ & ప్రైవేట్ స్కూళ్లు' },
    deptId: 'school-education',
    officeType: 'school-deo',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Private School Fee Disclosure, PSCMS Complaints & RTE 25% Rules', te: 'ప్రైవేట్ స్కూళ్ల ఫీజు ప్రకటన, PSCMS ఫిర్యాదులు & RTE 25% నిబంధనలు' },
    summary: {
      en: 'Mandatory private school class-wise fee disclosure on schooledu.telangana.gov.in, filing OTP-tracked PSCMS parent complaints against excess hikes/donations, and RTE Section 13 protections.',
      te: 'ప్రైవేట్ పాఠశాలల తప్పనిసరి ఫీజు ప్రకటన, అధిక ఫీజులు లేదా డొనేషన్లపై PSCMS ఆన్‌లైన్ ఫిర్యాదు మరియు RTE సెక్షన్ 13 రక్షణలు.'
    },
    facts: {
      en: [
        { label: 'Complaint Portal', value: 'PSCMS (schooledu.telangana.gov.in)' },
        { label: 'School Helpline', value: '1800-425-7462' },
        { label: 'RTE Ban', value: 'Zero capitation / screening tests' },
        { label: 'Gurukul Entry', value: 'TG-CET Class 5 (tgcet.cgg.gov.in)' }
      ],
      te: [
        { label: 'ఫిర్యాదు పోర్టల్', value: 'PSCMS (schooledu.telangana.gov.in)' },
        { label: 'పాఠశాల హెల్ప్‌లైన్', value: '1800-425-7462' },
        { label: 'RTE నిషేధం', value: 'డొనేషన్లు / ప్రవేశ పరీక్షలు నిషేధం' },
        { label: 'గురుకుల ప్రవేశం', value: '5వ తరగతి TG-CET' }
      ]
    },
    eligibility: {
      en: [
        'Mandatory Private School Fee Disclosure: Every private unaided school (State, CBSE, ICSE) in Telangana must publicly display class-wise fees on its notice board, school website, and upload governing-body signed fee documents to schooledu.telangana.gov.in.',
        'RTE Act Protections: Under Section 13 of the RTE Act, charging capitation fees/donations or conducting entrance interviews/screening tests for children or parents at entry level is strictly illegal. Section 12(1)(c) mandates 25% free EWS seats (check schooledu.telangana.gov.in / DEO for active local rollout notices).',
        'Unfair Commercial Practices: Private schools cannot force parents to buy textbooks, notebooks, or uniforms exclusively from a single school-designated commercial vendor or demand full annual fees upfront in one lump sum.',
        'Free Quality Public Options: Government Schools (free books, uniforms & mid-day meals), Telangana Model Schools (Class 6–12 free English medium), KGBVs (free residential Classes 6–12 for girls), and Gurukul Residential Schools (TGSWREIS, TGTWREIS, MJPTBCWREIS, TMREIS — Class 5 entry via TG-CET).'
      ],
      te: [
        'తప్పనిసరి ఫీజు ప్రకటన: తెలంగాణలోని ప్రతి ప్రైవేట్ పాఠశాల తరగతి వారీ ఫీజులను నోటీసు బోర్డు, వెబ్‌సైట్ మరియు schooledu.telangana.gov.in లో తప్పనిసరిగా ప్రచురించాలి.',
        'RTE చట్టం రక్షణ: సెక్షన్ 13 ప్రకారం డొనేషన్లు/క్యాపిటేషన్ ఫీజులు వసూలు చేయడం లేదా చిన్న పిల్లలకు/తల్లిదండ్రులకు ప్రవేశ పరీక్షలు నిర్వహించడం చట్టవిరుద్ధం.',
        'బలవంతపు అమ్మకాలపై నిషేధం: పుస్తకాలు, యూనిఫారాలు పాఠశాల సూచించిన దుకాణంలోనే కొనాలని బలవంతం చేయకూడదు.',
        'ఉచిత ప్రభుత్వ పాఠశాలలు: ప్రభుత్వ స్కూళ్లు, తెలంగాణ మోడల్ స్కూళ్లు (6–12 ఇంగ్లీష్ మీడియం), బాలికలకు KGBV మరియు SC/ST/BC/మైనారిటీ గురుకులాలు (5వ తరగతి TG-CET ద్వారా ప్రవేశం).'
      ]
    },
    steps: {
      en: [
        'To check a private school’s official fee structure or recognition: Visit schooledu.telangana.gov.in before admission and ask for itemized written fee receipts.',
        'To complain against excess fee hikes, donations, forced book/uniform sales, or safety violations: Log into PSCMS (Private School Complaint Monitoring System) on schooledu.telangana.gov.in using mobile OTP, upload receipts/photos, and track your Complaint ID—or submit directly to your District Educational Officer (DEO).',
        'For Class 5 Gurukul admissions: Watch for annual TG-CET notifications on tgcet.cgg.gov.in (parental income ≤₹1.5L rural / ₹2L urban).',
        'For SSC (Class 10) duplicate marks memos or Name/DOB corrections: Apply ONLY through MeeSeva (digital routing via Headmaster → MEO → DEO → BSE Telangana; manual direct visits to Nampally are not accepted first).'
      ],
      te: [
        'అడ్మిషన్‌కు ముందు schooledu.telangana.gov.in లో ప్రైవేట్ స్కూల్ గుర్తింపు మరియు అధికారిక ఫీజు వివరాలు పరిశీలించండి.',
        'అధిక ఫీజులు, డొనేషన్లు లేదా భద్రతా లోపాలపై schooledu.telangana.gov.in లోని PSCMS పోర్టల్‌లో మొబైల్ OTP తో ఫిర్యాదు నమోదు చేయండి లేదా మీ జిల్లా DEO కు ఫిర్యాదు చేయండి.',
        'గురుకుల 5వ తరగతి ప్రవేశాల కోసం ప్రతి ఏటా tgcet.cgg.gov.in నోటిఫికేషన్ గమనించండి.',
        'SSC డూప్లికేట్ మెమో లేదా పేరు/పుట్టిన తేదీ సవరణ కోసం మీసేవ ద్వారా మాత్రమే దరఖాస్తు చేయండి (HM → MEO → DEO → BSE ఆన్‌లైన్ విధానం).'
      ]
    },
    tips: {
      en: 'Always keep written fee receipts, WhatsApp fee circulars, or bank payment proofs—DEOs and PSCMS act fastest when documentary evidence is attached. For child safety emergencies in any school, dial 1098 (Childline) immediately.',
      te: 'ఫీజు రసీదులు, స్కూల్ సర్క్యులర్లు లేదా బ్యాంకు చెల్లింపు ఆధారాలను భద్రంగా ఉంచుకోండి—వాటితో DEO/PSCMS వెంటనే చర్యలు తీసుకుంటారు. పిల్లల భద్రతకు అత్యవసరమైతే 1098కు కాల్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana School Education & PSCMS Portal', url: 'https://schooledu.telangana.gov.in/ISMS/' },
      { label: 'Right to Education (RTE) Act, 2009 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/13682' },
      { label: 'BSE Telangana (SSC Board)', url: 'https://bse.telangana.gov.in' },
      { label: 'Gurukulam Class 5 TG-CET Portal', url: 'https://tgcet.cgg.gov.in' }
    ],
    related: ['telangana-epass', 'community-caste-income-ews', 'praja-vani-grievance']
  },
  {
    id: 'tenant-rights-renting',
    category: 'housing-property',
    subcategory: { en: 'Renting & Tenant Rights', te: 'అద్దెదారుల హక్కులు' },
    deptId: 'housing',
    officeType: 'sub-registrar',
    checklistId: 'tenant-checklist',
    lastEdited: '23 December 2026',
    title: { en: 'Tenant Rights, Eviction Protections & Police Verification in Telangana', te: 'తెలంగాణలో అద్దెదారుల హక్కులు, ఖాళీ నియమాలు & పోలీస్ వెరిఫికేషన్' },
    summary: {
      en: 'Your rights when renting in Hyderabad and Telangana: Section 32 exemptions, protection against illegal lockouts or utility cutoffs, deposit return, Hawk Eye police verification, and Gruha Jyothi for tenants.',
      te: 'హైదరాబాద్ & తెలంగాణలో అద్దెదారుల హక్కులు: సెక్షన్ 32 నియమాలు, అక్రమ తాళం/కరెంటు కట్ రక్షణ, డిపాజిట్ వాపసు, పోలీస్ వెరిఫికేషన్ & అద్దెదారులకు గృహ జ్యోతి.'
    },
    facts: {
      en: [
        { label: '11-Month Stamp Duty', value: '0.4% of total rent + deposit' },
        { label: '12+ Month Lease', value: 'Mandatory IGRS Registration' },
        { label: 'Rent Control Scope', value: 'Buildings >15 yrs & rent ≤₹3,500' },
        { label: 'Tenant Gruha Jyothi', value: 'Eligible (link FSC to USC No.)' }
      ],
      te: [
        { label: '11 నెలల స్టాంప్ డ్యూటీ', value: 'మొత్తం అద్దె + డిపాజిట్‌పై 0.4%' },
        { label: '12+ నెలల లీజు', value: 'IGRS రిజిస్ట్రేషన్ తప్పనిసరి' },
        { label: 'అద్దె చట్టం పరిధి', value: '15+ ఏళ్ల భవనాలు & ≤₹3,500 అద్దె' },
        { label: 'అద్దెదారు గృహ జ్యోతి', value: 'అర్హులు (USC నంబర్ లింక్ చేయాలి)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Tenancy Scenario', 'Applicable Law / Rate', 'Citizen Protection'], te: ['అద్దె పరిస్థితి', 'వర్తించే చట్టం / రేటు', 'అద్దెదారు రక్షణ'] },
      rows: {
        en: [
          ['Modern Flat / Rent > ₹3,500/mo', 'Transfer of Property Act + Written Contract', 'Exempt from 1960 Rent Control Act (Sec 32)'],
          ['Old Building (>15 yrs) & Rent ≤ ₹3,500', 'Telangana Rent Control Act, 1960', 'Rent Controller protection against arbitrary eviction'],
          ['Illegal Lockout / Utility Cutoff', 'Police Intervention (100 / 112)', 'Self-help eviction or power/water disconnection is illegal'],
          ['Monthly Rent > ₹50,000', '2% TDS (Sec 194-IB Income Tax Act)', 'Collect landlord PAN for HRA & TDS compliance']
        ],
        te: [
          ['ఆధునిక ఫ్లాట్ / ₹3,500 పైబడిన అద్దె', 'ఆస్తి బదిలీ చట్టం + లిఖిత ఒప్పందం', '1960 అద్దె నియంత్రణ చట్టం (సెక్షన్ 32) నుండి మినహాయింపు'],
          ['పాత భవనం (>15 ఏళ్లు) & ≤ ₹3,500 అద్దె', 'తెలంగాణ అద్దె నియంత్రణ చట్టం 1960', 'అక్రమ తొలగింపుపై రెంట్ కంట్రోలర్ రక్షణ'],
          ['అక్రమ తాళం / విద్యుత్-నీటి కట్', 'పోలీస్ సహాయం (100 / 112)', 'బలవంతంగా ఖాళీ చేయించడం లేదా కరెంటు కట్ చేయడం నేరం'],
          ['నెల అద్దె ₹50,000 దాటితే', '2% TDS (ఆదాయపు పన్ను సెక్షన్ 194-IB)', 'HRA & TDS కోసం యజమాని పాన్ తప్పక తీసుకోండి']
        ]
      }
    },
    eligibility: {
      en: [
        'Section 32 Rent Control Exemption: Telangana has NOT adopted the Model Tenancy Act, 2021. Buildings newer than 15 years OR with rent above ₹3,500/month in corporations are exempt from the 1960 Rent Control Act.',
        'Written Contract Governs Modern Homes: Almost all Hyderabad/Telangana flats are governed by your written Rental Agreement and the Transfer of Property Act, 1882—put deposit refund timelines, painting caps, and notice periods in writing.',
        'No Self-Help Evictions or Utility Cutoffs: Even without Rent Control coverage, landlords cannot forcibly lock you out, remove belongings, or cut water/electricity—call 100/112 immediately if threatened.',
        'Tenant Gruha Jyothi Access: Tenants holding a Telangana White Ration Card can link their FSC and Aadhaar to their rented home’s USC meter for 200 free units/month.'
      ],
      te: [
        'సెక్షన్ 32 మినహాయింపు: తెలంగాణ మోడల్ టెనెన్సీ చట్టం 2021 ను అమలు చేయలేదు. 15 ఏళ్ల లోపు భవనాలు లేదా ₹3,500 పైబడిన అద్దె గల ఇళ్లకు 1960 అద్దె చట్టం వర్తించదు.',
        'లిఖిత ఒప్పందమే ఆధారం: ఆధునిక ఇళ్లన్నీ మీ అద్దె ఒప్పందం & ఆస్తి బదిలీ చట్టం 1882 ప్రకారం నడుస్తాయి—డిపాజిట్ వాపసు, పెయింటింగ్ కోతలు & నోటీసు గడువు స్పష్టంగా రాయించుకోండి.',
        'అక్రమ తొలగింపు నిషేధం: యజమాని బలవంతంగా తాళం వేయడం, సామాన్లు బయట వేయడం లేదా కరెంటు/నీరు కట్ చేయడం నేరం—వెంటనే 100/112కు కాల్ చేయండి.',
        'అద్దెదారులకు గృహ జ్యోతి: తెల్ల రేషన్ కార్డు ఉన్న అద్దెదారులు అద్దె ఇంటి USC మీటర్‌కు లింక్ చేసి నెలకు 200 ఉచిత యూనిట్లు పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Verify landlord ownership using the latest Property Tax or Electricity bill before paying any advance, and pay deposits only via UPI or bank transfer.',
        'Execute a properly stamped written agreement (0.4% e-Stamp for 11 months; mandatory SRO registration for 12+ months) clearly fixing deposit refund timelines (e.g., 15 days), painting rules, and notice period.',
        'Record dated move-in photos/video of fixtures and electricity/water meter readings on handover day.',
        'Complete Police Tenant Verification via the Telangana Police Hawk Eye app or your local police station.'
      ],
      te: [
        'అడ్వాన్స్ ఇచ్చే ముందు ఆస్తి పన్ను లేదా విద్యుత్ బిల్లుతో యజమాని పేరు నిర్ధారించుకుని, UPI లేదా బ్యాంకు ద్వారా మాత్రమే చెల్లించండి.',
        'డిపాజిట్ వాపసు గడువు (ఉదా: 15 రోజులు), పెయింటింగ్ నిబంధనలు & నోటీసు పీరియడ్‌తో సరైన స్టాంప్ పేపర్‌పై ఒప్పందం చేసుకోండి (12+ నెలలైతే SRO రిజిస్ట్రేషన్ తప్పనిసరి).',
        'ఇంట్లో చేరే రోజునే ఫ్లాట్ స్థితి & మీటర్ రీడింగ్ ఫోటోలు/వీడియోలు భద్రపరచండి.',
        'తెలంగాణ పోలీస్ Hawk Eye యాప్ లేదా స్థానిక పోలీస్ స్టేషన్ ద్వారా అద్దెదారు పోలీస్ వెరిఫికేషన్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'If monthly rent exceeds ₹50,000, tenants must deduct 2% TDS under Section 194-IB (always collect landlord’s PAN for HRA claims). For deposit disputes, send a written legal notice or approach Lok Adalat / Civil Court.',
      te: 'నెల అద్దె ₹50,000 దాటితే సెక్షన్ 194-IB ప్రకారం 2% TDS వర్తిస్తుంది (HRA కోసం యజమాని పాన్ తీసుకోండి). డిపాజిట్ వివాదాలకు లోక్ అదాలత్ లేదా సివిల్ కోర్టును ఆశ్రయించవచ్చు.'
    },
    officialLinks: [
      { label: 'Telangana Rent Control Act, 1960 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/8607' },
      { label: 'IGRS Citizen Login (Lease Stamp & Slot)', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'Hyderabad Police — Hawk Eye Tenant Verification', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'Cyberabad Police — Tenant Verification Forms', url: 'https://www.cyberabadpolice.gov.in/information/forms.html' }
    ],
    related: ['rental-agreements-stamp-duty', 'tenant-domestic-help-police-verification', 'rwa-resident-welfare', 'gruha-jyothi']
  },
  {
    id: 'consumer-rights-telangana',
    category: 'consumer-money',
    subcategory: { en: 'Consumer Courts & e-Jagriti', te: 'వినియోగదారుల కోర్టులు' },
    deptId: 'civil-supplies',
    officeType: 'consumer',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Consumer Courts: Online Filing (e-Jagriti) & 1915 Consumer Helpline', te: 'వినియోగదారుల కోర్టులు: ఆన్‌లైన్ దాఖలు (e-Jagriti) & 1915 హెల్ప్‌లైన్' },
    summary: {
      en: 'How to complain against defective goods, e-commerce fraud, medical/builder negligence, or bank/insurance disputes via 1915 and e-Jagriti (₹0 court fee up to ₹5L; District limit ₹50L).',
      te: 'లోపభూయిష్ట వస్తువులు, ఆన్‌లైన్ షాపింగ్ మోసాలు & సేవా లోపాలపై 1915 మరియు e-Jagriti ద్వారా న్యాయవాది లేకుండానే ఆన్‌లైన్ కేసు దాఖలు (₹5L వరకు ఫీజు ₹0).'
    },
    facts: {
      en: [
        { label: 'Pre-Litigation Helpline', value: '1915 (National Consumer Helpline)' },
        { label: 'District Commission', value: 'Claims paid up to ₹50 Lakh' },
        { label: 'State Commission', value: '₹50 Lakh – ₹2 Crore (Khairatabad)' },
        { label: 'Court Fee (≤₹5L)', value: '₹0 (Zero fee on e-Jagriti)' }
      ],
      te: [
        { label: 'హెల్ప్‌లైన్', value: '1915 (జాతీయ వినియోగదారుల హెల్ప్‌లైన్)' },
        { label: 'జిల్లా కమిషన్', value: '₹50 లక్షల వరకు కేసులు' },
        { label: 'రాష్ట్ర కమిషన్', value: '₹50 లక్షలు – ₹2 కోట్లు (హైదరాబాద్)' },
        { label: 'కోర్టు ఫీజు (≤₹5L)', value: '₹0 (ఉచితంగా ఆన్‌లైన్ దాఖలు)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Value of Goods/Services Paid', 'Competent Commission', 'Statutory Filing Fee'], te: ['చెల్లించిన వస్తువు/సేవ విలువ', 'బాధ్యత గల కమిషన్', 'కోర్టు దాఖలు ఫీజు'] },
      rows: {
        en: [
          ['Up to ₹5,00,000', 'District Consumer Commission', '₹0 (Completely Free)'],
          ['₹5,00,001 – ₹10,00,000', 'District Consumer Commission', '₹200'],
          ['₹10,00,001 – ₹20,00,000', 'District Consumer Commission', '₹400'],
          ['₹20,00,001 – ₹50,00,000', 'District Consumer Commission', '₹1,000'],
          ['₹50,00,001 – ₹2,00,00,000', 'Telangana State Commission (Hyd)', '₹2,000 (≤₹1 Cr) · ₹4,000 (≤₹2 Cr)']
        ],
        te: [
          ['₹5,00,000 వరకు', 'జిల్లా వినియోగదారుల కమిషన్', '₹0 (పూర్తిగా ఉచితం)'],
          ['₹5,00,001 – ₹10,00,000', 'జిల్లా వినియోగదారుల కమిషన్', '₹200'],
          ['₹10,00,001 – ₹20,00,000', 'జిల్లా వినియోగదారుల కమిషన్', '₹400'],
          ['₹20,00,001 – ₹50,00,000', 'జిల్లా వినియోగదారుల కమిషన్', '₹1,000'],
          ['₹50,00,001 – ₹2,00,00,000', 'తెలంగాణ రాష్ట్ర కమిషన్ (హైదరాబాద్)', '₹2,000 (≤₹1 కోటి) · ₹4,000 (≤₹2 కోట్లు)']
        ]
      }
    },
    eligibility: {
      en: [
        '2-Year Filing Window: Any buyer of goods or hirer of services (appliances, e-commerce, banks, insurance, hospitals, builders, telecom) can file a complaint within 2 years of the defect or deficiency—from their own city of residence.',
        'Strict MRP & Weight Protection: No shop, mall, theatre, or vendor can charge above printed MRP or sell tampered/short-weight packaged goods (report to Telangana Legal Metrology).',
        'Food & Medicine Regulators: Report adulterated restaurant/packaged food to FSSAI (1800-11-2100) and spurious or overpriced medicines to Telangana Drug Control Administration (DCA).'
      ],
      te: [
        '2 ఏళ్ల దాఖలు గడువు: లోపభూయిష్ట వస్తువులు లేదా సేవలపై (బ్యాంకులు, బీమా, ఆసుపత్రులు, బిల్డర్లు, ఆన్‌లైన్ షాపింగ్) 2 ఏళ్ల లోపు మీ నివాస జిల్లా నుండే ఫిర్యాదు చేయవచ్చు.',
        'MRP & తూకం రక్షణ: ఏ దుకాణం, మాల్ లేదా థియేటర్ ముద్రించిన MRP కంటే ఎక్కువ ధర వసూలు చేయకూడదు (తెలంగాణ లీగల్ మెట్రాలజీకి ఫిర్యాదు చేయవచ్చు).',
        'ఆహార & మందుల నాణ్యత: కల్తీ ఆహారంపై FSSAI (1800-11-2100) కు, నకిలీ మందులపై తెలంగాణ డ్రగ్ కంట్రోల్ (DCA) కు ఫిర్యాదు చేయండి.'
      ]
    },
    steps: {
      en: [
        'Send a written complaint (email or WhatsApp) to the seller/brand first and save invoices, defect photos, and chat logs.',
        'Log a free pre-litigation grievance by calling 1915, WhatsApping 8800001915, or filing on consumerhelpline.gov.in—most brand and e-commerce refunds resolve here quickly.',
        'For MRP overcharging or faulty petrol/weighing scales, file directly on Telangana Legal Metrology (tglm.cgg.gov.in).',
        'If unresolved, file a formal case yourself (no lawyer required) on e-jagriti.gov.in with ₹0 court fee for paid amounts up to ₹5 Lakh.'
      ],
      te: [
        'ముందుగా వ్యాపారి లేదా కంపెనీకి ఇమెయిల్/వాట్సాప్‌లో లిఖిత ఫిర్యాదు చేసి బిల్లులు, ఫోటోలు & చాట్ ఆధారాలు భద్రపరచండి.',
        '1915కు కాల్ చేసి లేదా consumerhelpline.gov.in లో ఉచిత ఫిర్యాదు నమోదు చేయండి—చాలా రీఫండ్ సమస్యలు ఇక్కడే తీరిపోతాయి.',
        'అధిక MRP లేదా తూకం మోసాలపై tglm.cgg.gov.in లో లీగల్ మెట్రాలజీ ఫిర్యాదు చేయండి.',
        'పరిష్కారం కాకపోతే న్యాయవాది లేకుండానే e-jagriti.gov.in లో ఆన్‌లైన్‌లో కేసు దాఖలు చేయండి (₹5 లక్షల వరకు ఫీజు ₹0).'
      ]
    },
    tips: {
      en: 'Always demand a printed GST tax invoice or bill—even for medicines, repairs, and petrol. Without a bill or digital payment trail, proving purchase before a Commission is difficult.',
      te: 'ప్రతి కొనుగోలుకు ప్రింటెడ్ బిల్లు లేదా డిజిటల్ చెల్లింపు రసీదు తప్పక తీసుకోండి—వినియోగదారుల కోర్టులో ఇదే ప్రధాన ఆధారం.'
    },
    officialLinks: [
      { label: 'e-Jagriti Online Consumer Filing', url: 'https://e-jagriti.gov.in' },
      { label: 'National Consumer Helpline (1915) — File Online', url: 'https://consumerhelpline.gov.in/user/' },
      { label: 'Telangana Legal Metrology Portal', url: 'https://tglm.cgg.gov.in' },
      { label: 'FSSAI Food Safety Grievance Portal', url: 'https://foscos.fssai.gov.in/consumergrievance' }
    ],
    related: ['food-adulteration-complaints', 'drug-quality-dca', 'cyber-fraud-1930']
  },
  {
    id: 'labour-employment-rights',
    category: 'employment-labour',
    subcategory: { en: 'Minimum Wages & Worker Rights', te: 'కనీస వేతనాలు' },
    deptId: 'labour',
    officeType: 'labour-business',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Telangana Minimum Wages, Overtime & Unpaid Salary Claims', te: 'తెలంగాణ కనీస వేతనాలు, ఓవర్‌టైమ్ & జీతం బకాయిల ఫిర్యాదులు' },
    summary: {
      en: 'Zone I/II/III Telangana minimum wage bands (revised semi-annually via VDA), mandatory 2× overtime pay, and how to recover unpaid salary or gratuity through the Assistant Commissioner of Labour.',
      te: 'తెలంగాణ జోన్ I/II/III కనీస వేతన శ్రేణులు, ఓవర్‌టైమ్‌కు రెట్టింపు వేతనం & చెల్లించని జీతాల కోసం అసిస్టెంట్ లేబర్ కమిషనర్ వద్ద ఫిర్యాదు విధానం.'
    },
    facts: {
      en: [
        { label: 'Min Wage Bands', value: '₹14,000 – ₹20,000+/mo (Zone & VDA)' },
        { label: 'Overtime Rate', value: '2× Normal Hourly Wage (Mandatory)' },
        { label: 'Wage Revision', value: 'Semi-annual VDA (April 1 & Oct 1)' },
        { label: 'Labour Helpdesk', value: '8333923734 · 1098 (Child Labour)' }
      ],
      te: [
        { label: 'కనీస వేతన శ్రేణి', value: '₹14,000 – ₹20,000+/నెల (జోన్ & VDA)' },
        { label: 'ఓవర్‌టైమ్ రేటు', value: 'సాధారణ వేతనానికి రెట్టింపు (2×)' },
        { label: 'వేతన సవరణ', value: 'ఏటా రెండుసార్లు VDA (ఏప్రిల్ & అక్టో)' },
        { label: 'కార్మిక హెల్ప్‌డెస్క్', value: '8333923734 · 1098 (బాల కార్మికులు)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Worker Right / Category', 'Statutory Standard (Telangana)', 'Enforcement Authority'], te: ['కార్మిక హక్కు / విభాగం', 'అధికారిక ప్రమాణం (తెలంగాణ)', 'ఫిర్యాదు అధికారి'] },
      rows: {
        en: [
          ['Minimum Wages (Unskilled – Skilled)', '₹14,000 – ₹20,000+/mo (Zone I/II/III + VDA)', 'Updated April 1 & Oct 1 on labour.telangana.gov.in'],
          ['Working Hours & Overtime', '8 hrs/day · 48 hrs/week · 2× Overtime pay', 'Telangana Shops & Establishments Act, 1988'],
          ['Unpaid Salary / Illegal Deduction', 'Claim within 6 months (extendable)', 'Assistant Commissioner of Labour (ACL)'],
          ['Statutory Gratuity', '15 days wage/year (after 5 yrs service; ≥10 staff)', 'Controlling Authority (ACL / Labour Dept)']
        ],
        te: [
          ['కనీస వేతనాలు (అన్‌స్కిల్డ్ – స్కిల్డ్)', '₹14,000 – ₹20,000+/నెల (జోన్ I/II/III + VDA)', 'ఏప్రిల్ 1 & అక్టో 1 న labour.telangana.gov.in లో సవరణ'],
          ['పని గంటలు & ఓవర్‌టైమ్', 'రోజుకు 8 గం · వారానికి 48 గం · 2× ఓవర్‌టైమ్', 'తెలంగాణ షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ చట్టం 1988'],
          ['చెల్లించని జీతం / అక్రమ కోతలు', '6 నెలల లోపు క్లెయిమ్ (పొడిగింపు అవకాశం)', 'అసిస్టెంట్ కమిషనర్ ఆఫ్ లేబర్ (ACL)'],
          ['చట్టబద్ధ గ్రాట్యుటీ', '5 ఏళ్ల సర్వీస్ తర్వాత ఏటా 15 రోజుల వేతనం (≥10 సిబ్బంది)', 'కంట్రోలింగ్ అథారిటీ (ACL / కార్మిక శాఖ)']
        ]
      }
    },
    eligibility: {
      en: [
        'All Scheduled Establishments Covered: Every shop, office, hotel, hospital, security agency, housekeeping, factory, or contract worker in Telangana is legally entitled to Zone I/II/III minimum wages plus semi-annual VDA.',
        '2× Overtime & Weekly Off: Work beyond 8 hours/day or 48 hours/week legally requires double (2×) wages, plus one paid weekly rest day.',
        'Salary, Termination & Gratuity Protection: Employers cannot withhold earned salary, force illegal bond deductions, or deny gratuity after 5 years of continuous service in firms with ≥10 employees.'
      ],
      te: [
        'అన్ని సంస్థల కార్మికులకు వర్తింపు: తెలంగాణలోని దుకాణాలు, ఆఫీసులు, హోటళ్లు, సెక్యూరిటీ, హౌస్‌కీపింగ్, ఫ్యాక్టరీ & కాంట్రాక్ట్ కార్మికులందరికీ జోన్ I/II/III కనీస వేతనం + VDA హక్కు ఉంది.',
        '2× ఓవర్‌టైమ్ & వీక్లీ ఆఫ్: రోజుకు 8 గంటలు లేదా వారానికి 48 గంటలు దాటి పని చేస్తే రెట్టింపు వేతనం మరియు వారానికి ఒక వేతన సెలవు తప్పనిసరి.',
        'జీతం & గ్రాట్యుటీ రక్షణ: సంపాదించిన జీతాన్ని ఆపడం లేదా 10+ సిబ్బంది ఉన్న సంస్థలో 5 ఏళ్ల తర్వాత గ్రాట్యుటీ నిరాకరించడం చట్టవిరుద్ధం.'
      ]
    },
    steps: {
      en: [
        'Check your exact current Zone & skill-grade wage order on Telangana Minimum Wages (labour.telangana.gov.in/minimumWages.do).',
        'Collect employment proof—offer letter, ID card, payslips, bank salary credits, attendance screenshots, or coworker witness details.',
        'Submit a written unpaid-wage, overtime, or wrongful-termination claim before your local Assistant Commissioner of Labour (ACL) — no lawyer is required.',
        'For child labour (under 14, or 14–18 in hazardous work), dial 1098 (Childline) or 112 immediately.'
      ],
      te: [
        'labour.telangana.gov.in/minimumWages.do లో మీ జోన్ & నైపుణ్య గ్రేడ్ ప్రకారం తాజా కనీస వేతన ఉత్తర్వును పరిశీలించండి.',
        'ఆఫర్ లెటర్, ID కార్డు, పేస్లిప్లు, బ్యాంకు జీతం జమ వివరాలు లేదా హాజరు ఆధారాలు సేకరించండి.',
        'చెల్లించని జీతం, ఓవర్‌టైమ్ లేదా అక్రమ తొలగింపుపై స్థానిక అసిస్టెంట్ కమిషనర్ ఆఫ్ లేబర్ (ACL) వద్ద లిఖిత ఫిర్యాదు చేయండి (న్యాయవాది అక్కర్లేదు).',
        'బాల కార్మికులను గుర్తిస్తే వెంటనే 1098 (చైల్డ్‌లైన్) లేదా 112కు సమాచారం ఇవ్వండి.'
      ]
    },
    tips: {
      en: 'Always request salary credits into your bank account rather than cash—bank statements serve as decisive proof before the Assistant Commissioner of Labour (ACL) and EPFO.',
      te: 'జీతాన్ని నగదు కంటే బ్యాంకు ఖాతాలోనే జమ చేయించుకోండి—లేబర్ కమిషనర్ (ACL) & EPFO వద్ద బ్యాంకు స్టేట్‌మెంట్ బలమైన ఆధారంగా పనిచేస్తుంది.'
    },
    officialLinks: [
      { label: 'Telangana Minimum Wages Orders (Labour Dept)', url: 'https://labour.telangana.gov.in/minimumWages.do' },
      { label: 'Telangana Labour Portal — Worker Services', url: 'https://labour.telangana.gov.in/' }
    ],
    related: ['construction-workers-tbocwwb', 'shops-establishments-licence', 'deet-free-job-exchange', 'tslsa-free-legal-aid-15100']
  },
  {
    id: 'rural-gram-panchayat',
    category: 'government-rural',
    subcategory: { en: 'Gram Panchayat, MGNREGS & Mission Bhagiratha', te: 'గ్రామ పంచాయతీ, ఉపాధి హామీ & మిషన్ భగీరథ' },
    deptId: 'prrd',
    officeType: 'praja-palana',
    checklistId: 'ration-card',
    lastEdited: '23 December 2026',
    title: { en: 'Gram Panchayat Services: House Tax, Certificates, Layouts & Gram Sabha', te: 'గ్రామ పంచాయతీ సేవలు: ఇంటి పన్ను, ధృవపత్రాలు, లేఅవుట్లు & గ్రామ సభ' },
    summary: {
      en: 'Rural Telangana Gram Panchayat services via ePanchayat & Panchayat Secretary—house tax (Inti Pannu), rural birth/death & trade licences, DTCP vs GP layout rules, and Gram Sabha beneficiary checks.',
      te: 'ఇ-పంచాయతీ & పంచాయతీ కార్యదర్శి ద్వారా గ్రామ ఇంటి పన్ను, జనన/మరణ పత్రాలు, ట్రేడ్ లైసెన్స్, DTCP vs GP లేఅవుట్ నియమాలు & గ్రామ సభ.'
    },
    facts: {
      en: [
        { label: 'Rural e-Portal', value: 'epanchayat.telangana.gov.in' },
        { label: 'Panchayat Officer', value: 'Panchayat Secretary / MPDO' },
        { label: 'PR&RD Helpline', value: '1800-200-1001 (Toll-Free)' },
        { label: 'Gram Sabha Rule', value: 'Mandatory for welfare lists & audits' }
      ],
      te: [
        { label: 'గ్రామీణ పోర్టల్', value: 'epanchayat.telangana.gov.in' },
        { label: 'స్థానిక అధికారి', value: 'పంచాయతీ కార్యదర్శి / MPDO' },
        { label: 'PR&RD హెల్ప్‌లైన్', value: '1800-200-1001 (టోల్-ఫ్రీ)' },
        { label: 'గ్రామ సభ నియమం', value: 'లబ్ధిదారుల జాబితాలకు తప్పనిసరి' }
      ]
    },
    ratesTable: {
      headers: { en: ['Gram Panchayat Service', 'Where to Apply', 'Fee / Statutory Rule'], te: ['గ్రామ పంచాయతీ సేవ', 'ఎక్కడ దరఖాస్తు చేయాలి', 'ఫీజు / నియమం'] },
      rows: {
        en: [
          ['Village House Tax (Inti Pannu) & Mutation', 'Panchayat Secretary / ePanchayat', 'Official computer receipt; assessment per GP slab'],
          ['Rural Birth & Death Certificate', 'ePanchayat / MeeSeva (within 21 days)', '₹0 within 21 days; MeeSeva ₹62/₹80 thereafter'],
          ['GP Trade Licence (Village Shops)', 'Panchayat Secretary / ePanchayat', 'Annual GP fee based on shop category'],
          ['Small Rural House Plan (≤300 sq. yds)', 'Gram Panchayat / TG-bPASS rural rules', 'Requires DTCP layout approval for non-Gram Kantam plots']
        ],
        te: [
          ['గ్రామ ఇంటి పన్ను & పేరు మార్పు (మ్యుటేషన్)', 'పంచాయతీ కార్యదర్శి / ఇ-పంచాయతీ', 'అధికారిక కంప్యూటర్ రసీదు; పంచాయతీ శ్లాబ్ ప్రకారం'],
          ['గ్రామీణ జనన & మరణ ధృవపత్రం', 'ఇ-పంచాయతీ / మీసేవ (21 రోజుల్లోపు)', '21 రోజుల్లో ₹0; ఆ తర్వాత మీసేవ ₹62/₹80'],
          ['GP ట్రేడ్ లైసెన్స్ (గ్రామ దుకాణాలు)', 'పంచాయతీ కార్యదర్శి / ఇ-పంచాయతీ', 'దుకాణ విభాగం ప్రకారం వార్షిక ఫీజు'],
          ['గ్రామీణ ఇంటి నిర్మాణ అనుమతి', 'గ్రామ పంచాయతీ / TG-bPASS నిబంధనలు', 'గ్రామ కంఠం కాని ప్లాట్లకు DTCP ఆమోదం తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'Rural Civic Services: Every resident of Telangana’s 12,769 Gram Panchayats can obtain House Tax receipts, property mutation, rural Birth/Death certificates, and village Trade Licences via the Panchayat Secretary or ePanchayat.',
        'Gram Sabha Participation Right: Every registered village voter has a statutory right under the Telangana Panchayat Raj Act, 2018 to attend Gram Sabhas, inspect beneficiary lists (Indiramma Indlu, pensions), and question village budgets.',
        'Layout Approval Caution: A Gram Panchayat alone cannot approve commercial real-estate layouts outside Gram Kantam—verify DTCP or HMDA technical sanction before buying any village-edge plot.'
      ],
      te: [
        'గ్రామీణ పౌర సేవలు: తెలంగాణలోని 12,769 గ్రామ పంచాయతీల నివాసితులు పంచాయతీ కార్యదర్శి లేదా ఇ-పంచాయతీ ద్వారా ఇంటి పన్ను, మ్యుటేషన్, జనన/మరణ పత్రాలు & ట్రేడ్ లైసెన్స్ పొందవచ్చు.',
        'గ్రామ సభ హక్కు: తెలంగాణ పంచాయతీ రాజ్ చట్టం 2018 ప్రకారం ప్రతి గ్రామ ఓటరుకు గ్రామ సభలో పాల్గొనడం, లబ్ధిదారుల జాబితాలు & బడ్జెట్‌ను పరిశీలించే హక్కు ఉంది.',
        'లేఅవుట్ హెచ్చరిక: గ్రామ కంఠం వెలుపల లేఅవుట్లకు కేవలం పంచాయతీ అనుమతి సరిపోదు—కొనే ముందు DTCP లేదా HMDA అనుమతి తప్పక తనిఖీ చేయండి.'
      ]
    },
    steps: {
      en: [
        'Visit your Gram Panchayat Office or log into epanchayat.telangana.gov.in for House Tax (Inti Pannu), rural Birth/Death registration, or GP Trade Licence.',
        'Pay village taxes only against an official numbered ePanchayat / GP receipt (needed for home loans, electricity connections, and mutation).',
        'Attend scheduled Gram Sabhas to verify Indiramma Indlu housing lists, Cheyutha pensions, and village development audits.',
        'Escalate delayed certificates, sanitation, or street-light grievances to the Mandal Parishad Development Officer (MPDO) or call 1800-200-1001.'
      ],
      te: [
        'ఇంటి పన్ను, గ్రామీణ జనన/మరణ పత్రాలు లేదా ట్రేడ్ లైసెన్స్ కోసం గ్రామ పంచాయతీ కార్యాలయాన్ని లేదా epanchayat.telangana.gov.in ను సంప్రదించండి.',
        'గ్రామ పన్నులు ఎప్పుడూ అధికారిక నంబర్ గల రసీదు తీసుకుని మాత్రమే చెల్లించండి (ఇంటి రుణాలు & కరెంటు కనెక్షన్లకు అవసరం).',
        'ఇందిరమ్మ ఇళ్లు, పెన్షన్లు & గ్రామ పనుల తనిఖీ కోసం గ్రామ సభలకు తప్పక హాజరవ్వండి.',
        'ధృవపత్రాల ఆలస్యం లేదా గ్రామ పారిశుద్ధ్య సమస్యలపై MPDO కు లేదా 1800-200-1001కు ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Buying a house plot in a Gram Panchayat outside city limits? A mere “GP layout” without DTCP/HMDA technical sanction will not qualify for building permits or home loans—verify DTCP approval first.',
      te: 'గ్రామ పంచాయతీ పరిధిలో ప్లాట్ కొనేటప్పుడు DTCP/HMDA ఆమోదం ఉందో లేదో తప్పక పరిశీలించండి—కేవలం పంచాయతీ లేఅవుట్‌కు బ్యాంకు రుణాలు లేదా భవన అనుమతులు రావు.'
    },
    officialLinks: [
      { label: 'Telangana ePanchayat Portal', url: 'https://epanchayat.telangana.gov.in' },
      { label: 'Telangana Panchayat Raj Act, 2018 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/21798' }
    ],
    related: ['mgnregs-100-day-work', 'mission-bhagiratha-rural-water', 'indira-mahila-shakti-shg', 'indiramma-indlu']
  }
];
