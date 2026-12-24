// Dedicated Single-Topic Guides: Housing & Property Splits + Business & Licensing Splits (8 Pages)
// Cleanly separates Property Tax, TG-bPASS, LRS, Rental Stamp Duty, TG RERA, Shops Act, Trade Licence, GST/PT & TG-iPASS.

export const HOUSING_BIZ_GUIDES = [
  {
    id: 'rental-agreements-stamp-duty',
    category: 'housing-property',
    subcategoryId: 'renting-a-home',
    subcategory: { en: 'Renting & Tenant Rights', te: 'అద్దెదారుల హక్కులు & అద్దె ఒప్పందం' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'tenant-checklist',
    lastEdited: '23 December 2026',
    title: { en: 'Rental Agreements & Lease Stamp Duty in Telangana', te: 'తెలంగాణలో అద్దె ఒప్పందం & లీజు స్టాంప్ డ్యూటీ నిబంధనలు' },
    summary: {
      en: 'Exact Telangana stamp duty and registration rules for 11-month vs 12+ month residential and commercial leases (Article 31), essential clauses to include, and Section 194-IB TDS rules.',
      te: '11 నెలల vs 12+ నెలల అద్దె ఒప్పందాలకు తెలంగాణ స్టాంప్ డ్యూటీ (0.4% / 0.5%), తప్పనిసరి SRO రిజిస్ట్రేషన్ నిబంధనలు & ఒప్పందంలో ఉండాల్సిన ముఖ్య అంశాలు.'
    },
    facts: {
      en: [
        { label: 'Up to 11 Months', value: '0.4% Stamp Duty (Notarized / e-Stamp)' },
        { label: '1 – 5 Year Lease', value: '0.5% Stamp + 0.2% Reg Fee (Mandatory SRO)' },
        { label: 'TDS Threshold', value: '2% TDS if monthly rent > ₹50,000' },
        { label: 'Official Portal', value: 'IGRS Telangana Citizen Login' }
      ],
      te: [
        { label: '11 నెలల వరకు', value: '0.4% స్టాంప్ డ్యూటీ (ఇ-స్టాంప్)' },
        { label: '1 – 5 ఏళ్ల లీజు', value: '0.5% స్టాంప్ + 0.2% రిజిస్ట్రేషన్ (SRO తప్పనిసరి)' },
        { label: 'TDS పరిమితి', value: 'నెల అద్దె ₹50,000 దాటితే 2% TDS' },
        { label: 'అధికారిక పోర్టల్', value: 'IGRS తెలంగాణ సిటిజన్ లాగిన్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Lease Tenure', 'Stamp Duty (Article 31)', 'Registration Requirement'], te: ['లీజు కాలం', 'స్టాంప్ డ్యూటీ', 'రిజిస్ట్రేషన్ నిబంధన'] },
      rows: {
        en: [
          ['Less than 12 months (e.g., 11 months)', '0.4% of total rent + deposit', 'Optional registration (valid on proper e-Stamp)'],
          ['1 to 5 years (Residential)', '0.5% of average annual rent + deposit', 'Mandatory SRO Registration (0.2% reg fee)'],
          ['5 to 10 years', '1% of average annual rent', 'Mandatory SRO Registration'],
          ['Commercial / Office Leases (≥12 months)', '0.5% – 1%+ based on term', 'Mandatory SRO Registration (needed for GST & Trade Licence)']
        ],
        te: [
          ['12 నెలల లోపు (ఉదా: 11 నెలలు)', 'మొత్తం అద్దె + డిపాజిట్‌పై 0.4%', 'సరైన ఇ-స్టాంప్‌పై చెల్లుతుంది'],
          ['1 – 5 సంవత్సరాలు (నివాస)', 'సగటు వార్షిక అద్దెపై 0.5%', 'సబ్-రిజిస్ట్రార్ (SRO) రిజిస్ట్రేషన్ తప్పనిసరి (0.2%)'],
          ['5 – 10 సంవత్సరాలు', 'సగటు వార్షిక అద్దెపై 1%', 'SRO రిజిస్ట్రేషన్ తప్పనిసరి'],
          ['వాణిజ్య / ఆఫీసు లీజులు (12+ నెలలు)', 'కాలాన్ని బట్టి 0.5% – 1%+', 'GST & ట్రేడ్ లైసెన్స్ కోసం SRO రిజిస్ట్రేషన్ అవసరం']
        ]
      }
    },
    eligibility: {
      en: [
        'Proper Stamp Duty Rule: Under the Indian Stamp Act, an under-stamped ₹20/₹100 rental agreement cannot be admitted as primary court evidence without paying up to 10× stamp penalty.',
        'Mandatory SRO Registration (12+ Months): Under Section 17 of the Registration Act, 1908, any lease of 12 months or longer must be registered at the Sub-Registrar Office (SRO).',
        'Must-Have Protective Clauses: Clearly write monthly rent, security deposit refund deadline (e.g., 15 days after handover), painting/wear-and-tear limits, society maintenance, lock-in, notice period, and annual hike cap.'
      ],
      te: [
        'సరైన స్టాంప్ డ్యూటీ నియమం: తక్కువ విలువ స్టాంప్ పేపర్‌పై రాసిన ఒప్పందాన్ని కోర్టులో సాక్ష్యంగా చూపాలంటే 10 రెట్లు జరిమానా చెల్లించాలి.',
        '12+ నెలల లీజుకు SRO రిజిస్ట్రేషన్: రిజిస్ట్రేషన్ చట్టం 1908 సెక్షన్ 17 ప్రకారం 12 నెలలు లేదా అంతకంటే ఎక్కువ కాలం లీజుకు సబ్-రిజిస్ట్రార్ ఆఫీసులో రిజిస్ట్రేషన్ తప్పనిసరి.',
        'ముఖ్యమైన నిబంధనలు: నెల అద్దె, డిపాజిట్ వాపసు గడువు, పెయింటింగ్ కోతలు, మెయింటెనెన్స్ బాధ్యత, నోటీసు పీరియడ్ & వార్షిక పెంపును స్పష్టంగా రాయించుకోండి.'
      ]
    },
    steps: {
      en: [
        'Draft the rental agreement in English or Telugu listing all fixtures/appliances and security deposit refund terms.',
        'For 11-month agreements: Buy Telangana e-Stamp paper worth 0.4% of (11-month rent + refundable deposit) at authorized SHCIL / MeeSeva counters and sign with 2 witnesses.',
        'For 12+ month leases: Log into IGRS Telangana (registration.telangana.gov.in/auth_login.htm), pay stamp duty + 0.2% registration fee via IFMIS e-Challan, and complete biometric SRO registration.'
      ],
      te: [
        'డిపాజిట్ వాపసు, పెయింటింగ్ & మెయింటెనెన్స్ నిబంధనలతో స్పష్టమైన అద్దె ఒప్పందం సిద్ధం చేయండి.',
        '11 నెలల ఒప్పందానికి (మొత్తం అద్దె + డిపాజిట్)పై 0.4% విలువ గల తెలంగాణ ఇ-స్టాంప్ కొనుగోలు చేసి ఇద్దరు సాక్షులతో సంతకం చేయండి.',
        '12+ నెలల లీజుకు IGRS సిటిజన్ లాగిన్‌లో స్టాంప్ & 0.2% రిజిస్ట్రేషన్ ఫీజు చెల్లించి SRO బయోమెట్రిక్ రిజిస్ట్రేషన్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Salaried tenants claiming HRA exemption above ₹1,00,000/year must collect the landlord’s PAN card copy and pay rent via UPI or bank transfer.',
      te: 'ఏడాదికి ₹1 లక్ష పైగా HRA మినహాయింపు కోరే ఉద్యోగులు యజమాని పాన్ కాపీ తీసుకొని UPI/బ్యాంకు ద్వారానే అద్దె చెల్లించాలి.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Citizen Login (Lease Stamp & SRO Slot)', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'Telangana Rent Control Act, 1960 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/8607' }
    ],
    related: ['tenant-rights-renting', 'igrs-sale-deed-registration', 'gruha-jyothi']
  },
  {
    id: 'tg-rera-builder-complaints',
    category: 'housing-property',
    subcategoryId: 'apartments-rwa-housing',
    subcategory: { en: 'RWAs, TG RERA & Indiramma Housing', te: 'RWA, TG RERA & ఇందిరమ్మ ఇళ్లు' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'rwa-reg',
    lastEdited: '23 December 2026',
    title: { en: 'TG RERA: Checking Registered Projects & Filing Builder Complaints', te: 'TG RERA: ప్రాజెక్టుల తనిఖీ & బిల్డర్లపై ఆన్‌లైన్ ఫిర్యాదులు' },
    summary: {
      en: 'How homebuyers and RWAs verify a builder’s TG RERA registration before paying an advance, and how to file Form-M or Form-N complaints online for possession delays, structural defects, or missing amenities.',
      te: 'ఫ్లాట్ లేదా ప్లాట్ కొనే ముందు బిల్డర్ TG RERA రిజిస్ట్రేషన్ తనిఖీ చేయడం మరియు ఆలస్యం, హామీ ఇచ్చిన సౌకర్యాలు లేదా కార్పస్ ఫండ్ కోసం Form-M/N ఆన్‌లైన్ ఫిర్యాదు దాఖలు.'
    },
    facts: {
      en: [
        { label: 'Mandatory Scope', value: 'Projects ≥ 500 sq.m land OR ≥ 8 units' },
        { label: 'Complaint Fee', value: '₹1,000 statutory fee (Form-M / Form-N)' },
        { label: 'Defect Liability', value: '5 years structural warranty by builder' },
        { label: 'Direct Filing', value: 'complaints-rera.telangana.gov.in' }
      ],
      te: [
        { label: 'వర్తించే ప్రాజెక్టులు', value: '≥ 500 చ.మీ స్థలం లేదా ≥ 8 ఫ్లాట్లు' },
        { label: 'ఫిర్యాదు ఫీజు', value: '₹1,000 అధికారిక ఫీజు (Form-M / Form-N)' },
        { label: 'నిర్మాణ వారంటీ', value: 'బిల్డర్‌కు 5 ఏళ్ల నిర్మాణ బాధ్యత' },
        { label: 'ఆన్‌లైన్ ఫిర్యాదు', value: 'complaints-rera.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: { en: ['TG RERA Remedy / Rule', 'Fee / Statutory Limit', 'Applies To'], te: ['TG RERA ఫిర్యాదు / నియమం', 'ఫీజు / చట్టపరమైన పరిమితి', 'ఎప్పుడు వర్తిస్తుంది'] },
      rows: {
        en: [
          ['Form-M Complaint (TG RERA Authority)', '₹1,000 online fee', 'Possession delay interest, refund, missing amenities, corpus fund'],
          ['Form-N Complaint (Adjudicating Officer)', '₹1,000 online fee', 'Monetary compensation for loss / false advertising'],
          ['Appellate Tribunal (REAT) Appeal', '60 days from TG RERA order', 'Appeals against Authority orders'],
          ['Builder Structural Defect Warranty', '5 years from possession (₹0 repair)', 'Builder must fix seepage/structural defects within 30 days']
        ],
        te: [
          ['Form-M ఫిర్యాదు (TG RERA అథారిటీ)', '₹1,000 ఆన్‌లైన్ ఫీజు', 'ఆలస్యం వడ్డీ, రీఫండ్, హామీ సౌకర్యాలు & కార్పస్ ఫండ్'],
          ['Form-N ఫిర్యాదు (అడ్జుడికేటింగ్ ఆఫీసర్)', '₹1,000 ఆన్‌లైన్ ఫీజు', 'నష్టపరిహారం & తప్పుడు ప్రకటనలపై క్లెయిమ్'],
          ['అప్పిలేట్ ట్రిబ్యునల్ (REAT) అప్పీల్', 'TG RERA ఉత్తర్వు నుండి 60 రోజులు', 'అథారిటీ ఉత్తర్వులపై అప్పీల్'],
          ['బిల్డర్ నిర్మాణ లోపాల వారంటీ', 'హ్యాండోవర్ నుండి 5 ఏళ్లు (₹0 మరమ్మతు)', 'లీకేజీలు/నిర్మాణ లోపాలను బిల్డర్ 30 రోజుల్లో ఉచితంగా బాగుచేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory RERA Registration: No builder or agent in Telangana can advertise or collect pre-launch booking advances for a project ≥500 sq.m or ≥8 units without a live TG RERA Registration Number.',
        'Form-M vs Form-N Choice: File Form-M before the TG RERA Authority for delay interest, refund, promised amenities, corpus fund, or illegal pre-launch sales; file Form-N for monetary compensation.',
        '5-Year Structural Defect Shield: Under Section 14(3) of RERA 2016, builders must fix structural defects or seepage reported within 5 years of possession free of cost within 30 days.'
      ],
      te: [
        'తప్పనిసరి RERA నమోదు: TG RERA నంబర్ లేకుండా ≥500 చ.మీ లేదా ≥8 యూనిట్ల ప్రాజెక్టుకు ప్రకటనలు ఇవ్వడం లేదా ప్రీ-లాంచ్ అడ్వాన్స్ తీసుకోవడం చట్టవిరుద్ధం.',
        'Form-M vs Form-N: ఆలస్యం వడ్డీ, రీఫండ్, హామీ సౌకర్యాలు & కార్పస్ ఫండ్ కోసం Form-M; నష్టపరిహారం కోసం Form-N దాఖలు చేయాలి.',
        '5 ఏళ్ల నిర్మాణ వారంటీ: RERA సెక్షన్ 14(3) ప్రకారం హ్యాండోవర్ తర్వాత 5 ఏళ్లలోపు నిర్మాణ లోపాలు వస్తే బిల్డర్ 30 రోజుల్లో ఉచితంగా మరమ్మతు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Before paying any token advance, search the project name on TG RERA (rerait.telangana.gov.in/SearchList/Search) to verify sanctioned floors, completion date, and quarterly progress.',
        'Gather your Agreement of Sale, payment receipts, marketing brochure, and written emails/notices sent to the builder.',
        'Register on complaints-rera.telangana.gov.in, choose Form-M or Form-N, upload PDFs, and pay the ₹1,000 online fee.',
        'Track hearing dates and download enforceable TG RERA orders directly from your online dashboard.'
      ],
      te: [
        'అడ్వాన్స్ ఇచ్చే ముందే rerait.telangana.gov.in/SearchList/Search లో ప్రాజెక్ట్ పేరు, ఆమోదించిన అంతస్తులు & పూర్తి తేదీని తనిఖీ చేయండి.',
        'అగ్రిమెంట్ ఆఫ్ సేల్, చెల్లింపు రసీదులు, బ్రోచర్ & బిల్డర్‌కు పంపిన ఇమెయిల్స్/నోటీసులు సిద్ధం చేసుకోండి.',
        'complaints-rera.telangana.gov.in లో Form-M లేదా Form-N ఎంచుకుని పత్రాలు అప్‌లోడ్ చేసి ₹1,000 ఫీజు చెల్లించండి.',
        'విచారణ తేదీలు & తుది ఉత్తర్వులను మీ ఆన్‌లైన్ డాష్‌బోర్డ్‌లోనే ట్రాక్ చేసి డౌన్‌లోడ్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Never pay cash into “UDS / Pre-Launch” schemes lacking an approved HMDA/DTCP permit AND a live TG RERA number—buyers in unregistered pre-launch schemes face steep recovery risks.',
      te: 'HMDA/DTCP అనుమతి మరియు TG RERA నంబర్ లేని “ప్రీ-లాంచ్ / UDS” ఆఫర్లలో ఎప్పుడూ డబ్బు పెట్టవద్దు.'
    },
    officialLinks: [
      { label: 'TG RERA — Search Registered Projects', url: 'https://rerait.telangana.gov.in/SearchList/Search' },
      { label: 'TG RERA — File Online Complaint (Form-M / Form-N)', url: 'https://complaints-rera.telangana.gov.in/' }
    ],
    related: ['rwa-resident-welfare', 'tgbpass-building-permits', 'lrs-layout-regularisation']
  },
  {
    id: 'tgbpass-building-permits',
    category: 'housing-property',
    subcategoryId: 'property-tax-permits-lrs',
    subcategory: { en: 'Property Tax, TG-bPASS Permits & LRS', te: 'ఆస్తి పన్ను, TG-bPASS అనుమతులు & LRS' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'TG-bPASS: Building Construction Permissions & Occupancy Certificate', te: 'TG-bPASS: భవన నిర్మాణ అనుమతులు & ఆక్యుపెన్సీ సర్టిఫికెట్ (OC)' },
    summary: {
      en: 'How Telangana’s single-window TG-bPASS issues ₹1 instant building registration for small plots (≤75 sq.yds), instant self-certified approval up to 500 sq.m, 21-day single-window permits, and Occupancy Certificates.',
      te: 'తెలంగాణ TG-bPASS ద్వారా ≤75 చ.గజాల ప్లాట్లకు ₹1కే తక్షణ నమోదు, ≤500 చ.మీ వరకు స్వీయ ధృవీకరణ అనుమతి, 21 రోజుల ఏకగవాక్ష అనుమతి & ఆక్యుపెన్సీ సర్టిఫికెట్ (OC).'
    },
    facts: {
      en: [
        { label: 'Plots ≤ 75 sq. yds', value: '₹1 Instant Registration (G+1)' },
        { label: 'Plots ≤ 500 sq. m', value: 'Instant Self-Certification (≤10m ht)' },
        { label: 'Large / Commercial', value: '21-Day Single-Window Deemed SLA' },
        { label: 'TG-bPASS Helpline', value: '1800-599-2266' }
      ],
      te: [
        { label: '≤ 75 చ.గజాల ప్లాట్లు', value: '₹1 తక్షణ రిజిస్ట్రేషన్ (G+1)' },
        { label: '≤ 500 చ.మీ (≤10మీ ఎత్తు)', value: 'తక్షణ స్వీయ ధృవీకరణ అనుమతి' },
        { label: 'పెద్ద / వాణిజ్య భవనాలు', value: '21 రోజుల ఏకగవాక్ష గడువు' },
        { label: 'TG-bPASS హెల్ప్‌లైన్', value: '1800-599-2266' }
      ]
    },
    ratesTable: {
      headers: { en: ['Plot Size / Building Type', 'TG-bPASS Approval Track', 'Key Rule'], te: ['ప్లాట్ విస్తీర్ణం / రకం', 'TG-bPASS అనుమతి విధానం', 'ముఖ్య నిబంధన'] },
      rows: {
        en: [
          ['Residential up to 75 sq. yds (G+1, ≤7m)', 'Instant Registration (₹1 fee)', 'No separate building permission needed; follow setbacks'],
          ['Residential 76 sq. yds – 500 sq. m (≤10m)', 'Instant Online Self-Certification', '10% plot area mortgage + post-verification within 21 days'],
          ['Plots > 500 sq. m / Height > 10m / Commercial', 'Single Window (21-day statutory SLA)', 'Bundles Fire, Airport (AAI), Irrigation & Traffic NOCs'],
          ['Occupancy Certificate (OC)', 'Online TG-bPASS Post-Completion', 'Required before electricity/water permanent connection & mortgage release']
        ],
        te: [
          ['75 చ.గజాల లోపు నివాసం (G+1)', 'తక్షణ రిజిస్ట్రేషన్ (₹1 ఫీజు)', 'ప్రత్యేక అనుమతి అక్కర్లేదు; సెట్‌బ్యాక్ పాటించాలి'],
          ['76 చ.గ. – 500 చ.మీ (≤10మీ ఎత్తు)', 'తక్షణ ఆన్‌లైన్ స్వీయ ధృవీకరణ', '10% తనఖా + 21 రోజుల్లో అధికారుల తనిఖీ'],
          ['500 చ.మీ పైబడి / వాణిజ్య భవనాలు', 'ఏకగవాక్ష విధానం (21 రోజుల గడువు)', 'ఫైర్, ఎయిర్‌పోర్ట్ & ఇరిగేషన్ NOCలు ఒకే చోట'],
          ['ఆక్యుపెన్సీ సర్టిఫికెట్ (OC)', 'నిర్మాణం తర్వాత ఆన్‌లైన్ దరఖాస్తు', 'తనఖా విడుదల & శాశ్వత కనెక్షన్లకు అవసరం']
        ]
      }
    },
    eligibility: {
      en: [
        'Valid Approved Plot Prerequisite: TG-bPASS building permission requires the plot to sit inside an HMDA/DTCP/Municipal approved layout, Gram Kantam, or have an LRS regularisation proceeding.',
        'Post-Verification Accountability: Under instant self-certification, Town Planning officers verify setbacks, road width, and FTL/buffer compliance within 21 days—false declarations invite revocation and demolition.',
        'High-Rise Fire & Lift NOCs: Residential buildings ≥18m and commercial buildings >15m automatically route through Telangana Fire Services inside TG-bPASS.'
      ],
      te: [
        'అనుమతి గల ప్లాట్ తప్పనిసరి: HMDA/DTCP ఆమోదించిన లేఅవుట్ లేదా LRS రెగ్యులరైజేషన్ ఉన్న ప్లాట్లకు మాత్రమే TG-bPASS అనుమతి వస్తుంది.',
        'తనిఖీ నిబంధన: స్వీయ ధృవీకరణలో తప్పుడు వివరాలు ఇస్తే అనుమతి రద్దు & కూల్చివేత చర్యలు ఉంటాయి.',
        'ఫైర్ NOC ఏకీకరణ: 18మీ+ నివాస & 15మీ+ వాణిజ్య భవనాలకు ఫైర్ NOC ఇక్కడే అనుసంధానమవుతుంది.'
      ]
    },
    steps: {
      en: [
        'Register on tgbpass.telangana.gov.in and select Instant Registration (≤75 sy), Instant Approval (≤500 sq.m), or Single Window.',
        'Upload your registered Sale Deed, Link Documents, latest Encumbrance Certificate (EC), LRS/Layout copy, site photos, and AutoCAD architect drawings.',
        'Pay the calculated permit fee & development charges online (plus execute 10% built-up area mortgage deed where applicable).',
        'After construction finishes cleanly per sanctioned plan, apply for Occupancy Certificate (OC) on TG-bPASS to release the 10% mortgage.'
      ],
      te: [
        'tgbpass.telangana.gov.in లో నమోదు చేసి మీ ప్లాట్ పరిమాణానికి సరిపోయే ట్రాక్ ఎంచుకోండి.',
        'సేల్ డీడ్, లింక్ డాక్యుమెంట్లు, తాజా EC, లేఅవుట్/LRS కాపీ & ఆర్కిటెక్ట్ ప్లాన్ అప్‌లోడ్ చేయండి.',
        'ఆన్‌లైన్‌లో అనుమతి ఫీజు చెల్లించి (వర్తిస్తే 10% మార్ట్‌గేజ్ చేసి) బిల్డింగ్ పర్మిట్ డౌన్‌లోడ్ చేసుకోండి.',
        'నిర్మాణం పూర్తయ్యాక TG-bPASS లో OC పొంది 10% తనఖా విడుదల చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Never build unauthorized penthouse/stilt rooms—even minor deviations above 10% block your Occupancy Certificate and attract 25%–100% penalty on GHMC Property Tax.',
      te: 'అనుమతి లేని అదనపు అంతస్తులు కట్టవద్దు—అవి OC ను అడ్డుకోవడమే కాకుండా ఆస్తి పన్నుపై భారీ జరిమానాకు దారితీస్తాయి.'
    },
    officialLinks: [
      { label: 'TG-bPASS Official Building Permissions Portal', url: 'https://tgbpass.telangana.gov.in/' },
      { label: 'LRS Telangana Layout Regularisation Portal', url: 'https://lrs.telangana.gov.in/' },
      { label: 'Telangana Fire Services NOC Portal', url: 'https://fire.telangana.gov.in' }
    ],
    related: ['property-tax-ghmc', 'lrs-layout-regularisation', 'building-fire-noc']
  },
  {
    id: 'lrs-layout-regularisation',
    category: 'housing-property',
    subcategoryId: 'property-tax-permits-lrs',
    subcategory: { en: 'Property Tax, TG-bPASS Permits & LRS', te: 'ఆస్తి పన్ను, TG-bPASS అనుమతులు & LRS' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'LRS 2020: Plot Regularisation & HMDA / DTCP Layout Scrutiny', te: 'LRS 2020: ప్లాట్ రెగ్యులరైజేషన్ & HMDA / DTCP లేఅవుట్ తనిఖీ' },
    summary: {
      en: 'How Telangana’s Layout Regularisation Scheme (LRS 2020) legalizes eligible unapproved plots through L1/L2/L3 multi-department scrutiny so you can obtain TG-bPASS building permits and bank loans.',
      te: 'అనుమతి లేని ప్లాట్లను L1/L2/L3 శాఖల తనిఖీల ద్వారా చట్టబద్ధం చేసి TG-bPASS భవన అనుమతి & బ్యాంకు రుణాలకు అర్హత కల్పించే తెలంగాణ LRS 2020 ప్రక్రియ.'
    },
    facts: {
      en: [
        { label: 'Official LRS Portal', value: 'lrs.telangana.gov.in' },
        { label: 'Cutoff Requirement', value: 'Registered plot per LRS 2020 G.O.' },
        { label: 'Open-Space Charge', value: '14% pro-rata (if layout lacks 10% OS)' },
        { label: 'Strict Exclusions', value: 'Sec 22A, Lake FTL/Buffer, Govt/Waqf' }
      ],
      te: [
        { label: 'అధికారిక LRS పోర్టల్', value: 'lrs.telangana.gov.in' },
        { label: 'కటాఫ్ నియమం', value: 'LRS 2020 G.O. ప్రకారం రిజిస్టర్ అయిన ప్లాట్' },
        { label: 'ఓపెన్ స్పేస్ ఛార్జీ', value: '14% ప్రో-రేటా (10% OS లేకుంటే)' },
        { label: 'నిషేధిత భూములు', value: '22-A, చెరువు FTL/బఫర్, ప్రభుత్వ/వక్ఫ్' }
      ]
    },
    ratesTable: {
      headers: { en: ['LRS Stage / Charge Component', 'Who Verifies / Basis', 'Citizen Action / Rule'], te: ['LRS దశ / ఫీజు అంశం', 'తనిఖీ శాఖ / ఆధారం', 'పౌరుడి చర్య / నియమం'] },
      rows: {
        en: [
          ['L1 Scrutiny (Initial Check)', 'Revenue, Irrigation & Town Planning', 'Verifies Sec 22A, lake FTL/buffer & Master Plan zoning'],
          ['L2 Scrutiny & Fee Intimation', 'ULB / HMDA / DTCP Town Planning', 'Calculates regularisation fee + 14% pro-rata open-space charge'],
          ['L3 Final Proceeding', 'Competent Municipal / HMDA Authority', 'Download digitally signed LRS Proceeding after online payment'],
          ['Shortfall Notice Response', 'Applicant (Online OTP Login)', 'Upload Sale Deed, Link Doc, EC & Market Value within deadline']
        ],
        te: [
          ['L1 తనిఖీ (ప్రాథమిక పరిశీలన)', 'రెవెన్యూ, ఇరిగేషన్ & టౌన్ ప్లానింగ్', 'సెక్షన్ 22-A, చెరువు FTL/బఫర్ & మాస్టర్ ప్లాన్ జోనింగ్ తనిఖీ'],
          ['L2 తనిఖీ & ఫీజు నోటీసు', 'మున్సిపల్ / HMDA / DTCP టౌన్ ప్లానింగ్', 'రెగ్యులరైజేషన్ ఫీజు + 14% ఓపెన్-స్పేస్ ఛార్జీ లెక్కింపు'],
          ['L3 తుది ప్రొసీడింగ్', 'మున్సిపల్ / HMDA / DTCP అధికారి', 'ఆన్‌లైన్ చెల్లింపు తర్వాత డిజిటల్ LRS ప్రొసీడింగ్ డౌన్‌లోడ్'],
          ['షార్ట్‌ఫాల్ నోటీసు జవాబు', 'దరఖాస్తుదారు (ఆన్‌లైన్ OTP లాగిన్)', 'సేల్ డీడ్, లింక్ డాక్యుమెంట్, EC & మార్కెట్ విలువ అప్‌లోడ్']
        ]
      }
    },
    eligibility: {
      en: [
        'Why LRS Is Essential: Without an HMDA/DTCP approved LP number OR an LRS Regularisation Proceeding, an open plot cannot receive TG-bPASS building permission or a bank home-construction loan.',
        'Three-Department Scrutiny (L1/L2/L3): Every application is jointly cleared by Revenue (Sec 22A / Govt land), Irrigation (waterbody distance), and Town Planning (Master Plan zoning & open-space fee).',
        'Non-Regularisable Exclusions: Plots inside lake FTL/Buffer zones, Section 22A prohibited lands (Endowment, Waqf, Assigned/POT), or master-plan road/park alignments are strictly rejected—even with a registered sale deed.'
      ],
      te: [
        'LRS ఎందుకు తప్పనిసరి: HMDA/DTCP లేఅవుట్ LP నంబర్ లేదా LRS ప్రొసీడింగ్ లేకపోతే ఓపెన్ ప్లాట్‌కు TG-bPASS భవన అనుమతి లేదా బ్యాంకు నిర్మాణ రుణం లభించదు.',
        'మూడు శాఖల తనిఖీ (L1/L2/L3): రెవెన్యూ (22-A), ఇరిగేషన్ (చెరువు దూరం) & టౌన్ ప్లానింగ్ (మాస్టర్ ప్లాన్ జోనింగ్) అధికారులు సంయుక్తంగా ఆమోదిస్తారు.',
        'అనర్హమైన భూములు: చెరువు FTL/బఫర్ జోన్, సెక్షన్ 22-A నిషేధిత భూములు లేదా మాస్టర్ ప్లాన్ రోడ్డు/పార్క్ స్థలాల్లోని ప్లాట్లకు LRS ఎట్టి పరిస్థితుల్లోనూ రాదు.'
      ]
    },
    steps: {
      en: [
        'Log into lrs.telangana.gov.in using your registered mobile number (OTP) and check your LRS Application ID status (L1 scrutiny, shortfall notice, or fee intimation).',
        'If a shortfall is flagged, upload crisp PDFs of your Registered Sale Deed, Link Document, latest EC, and site photos directly on the portal.',
        'Review the calculated regularisation fee + 14% open-space pro-rata charges (check any active state rebate window) and pay strictly online.',
        'Download your digitally signed LRS Proceeding (L3) — use this proceeding number when applying for TG-bPASS building permission.'
      ],
      te: [
        'lrs.telangana.gov.in లో రిజిస్టర్డ్ మొబైల్ OTP తో లాగిన్ అయి మీ LRS అప్లికేషన్ స్థితి (L1/L2/ఫీజు నోటీసు) తనిఖీ చేయండి.',
        'షార్ట్‌ఫాల్ నోటీసు ఉంటే సేల్ డీడ్, లింక్ డాక్యుమెంట్, తాజా EC & స్థలం ఫోటోలను ఆన్‌లైన్‌లో అప్‌లోడ్ చేయండి.',
        'లెక్కించిన రెగ్యులరైజేషన్ ఫీజు & 14% ఓపెన్ స్పేస్ ఛార్జీలను (ప్రభుత్వ రాయితీ ఉంటే సరిచూసి) ఆన్‌లైన్‌లోనే చెల్లించండి.',
        'డిజిటల్ LRS ప్రొసీడింగ్ (L3) డౌన్‌లోడ్ చేసుకుని భవిష్యత్తు TG-bPASS భవన అనుమతికి ఉపయోగించండి.'
      ]
    },
    tips: {
      en: 'A mere “Gram Panchayat (GP) Layout” in peri-urban mandals is NOT an approved layout—verify the HMDA or DTCP LP number and check lake FTL/Buffer zones before paying any plot advance.',
      te: 'నగర శివారు గ్రామాల్లోని కేవలం “గ్రామ పంచాయతీ (GP) లేఅవుట్” కు భవన అనుమతి రాదు—అడ్వాన్స్ ఇచ్చే ముందే HMDA/DTCP LP నంబర్ & చెరువు FTL తనిఖీ చేయండి.'
    },
    officialLinks: [
      { label: 'LRS Telangana Official Portal', url: 'https://lrs.telangana.gov.in/' },
      { label: 'IGRS — Section 22A Prohibited Properties Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' },
      { label: 'TG-bPASS Official Building Permissions Portal', url: 'https://tgbpass.telangana.gov.in/' }
    ],
    related: ['hydraa-lake-ftl-buffer-check', 'tgbpass-building-permits', 'property-tax-ghmc', 'bhu-bharati-land-records']
  },
  {
    id: 'shops-establishments-licence',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'labour',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: { en: 'Telangana Shops & Establishments Registration & Annual Renewal', te: 'తెలంగాణ షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ రిజిస్ట్రేషన్ & వార్షిక రెన్యువల్' },
    summary: {
      en: 'Mandatory labour registration within 30 days of opening any shop, office, clinic, IT firm, or café in Telangana—exact employee-slab fees (₹100–₹10,000+), Nov 1–Dec 1 renewal window, and avoiding 25%–50% late penalties.',
      te: 'తెలంగాణలో ఏ దుకాణం, ఆఫీసు, క్లినిక్ లేదా IT సంస్థ అయినా ప్రారంభించిన 30 రోజుల్లో తీసుకోవాల్సిన షాప్స్ యాక్ట్ రిజిస్ట్రేషన్—అధికారిక ఫీజులు & నవంబర్ 1–డిసెంబర్ 1 రెన్యువల్ గడువు.'
    },
    facts: {
      en: [
        { label: 'Apply Deadline', value: 'Within 30 days of starting business' },
        { label: '0-Employee Fee', value: '₹100/year (1–5 staff: ₹500/year)' },
        { label: 'Renewal Window', value: 'Nov 1 – Dec 1 every year (strict!)' },
        { label: 'Late Penalty', value: '25% (Dec) · 50% (Jan onwards)' }
      ],
      te: [
        { label: 'దరఖాస్తు గడువు', value: 'వ్యాపారం ప్రారంభించిన 30 రోజుల్లోపు' },
        { label: '0 సిబ్బంది ఫీజు', value: '₹100/సం (1–5 సిబ్బంది: ₹500/సం)' },
        { label: 'రెన్యువల్ గడువు', value: 'ప్రతి ఏటా నవంబర్ 1 – డిసెంబర్ 1' },
        { label: 'ఆలస్య జరిమానా', value: '25% (డిసెంబర్) · 50% (జనవరి నుండి)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Number of Employees', 'Annual Registration / Renewal Fee', 'Late Renewal Penalty'], te: ['సిబ్బంది సంఖ్య', 'వార్షిక రిజిస్ట్రేషన్ / రెన్యువల్ ఫీజు', 'ఆలస్య జరిమానా'] },
      rows: {
        en: [
          ['0 Employees (Owner only)', '₹100 / year', '25% (Dec 2–31) · 50% (Jan 1 onwards)'],
          ['1 – 5 Employees', '₹500 / year', '25% (Dec 2–31) · 50% (Jan 1 onwards)'],
          ['6 – 10 Employees', '₹1,000 / year', '25% (Dec 2–31) · 50% (Jan 1 onwards)'],
          ['11 – 20 Employees', '₹2,000 / year', '25% (Dec 2–31) · 50% (Jan 1 onwards)'],
          ['21 – 50 / 51+ Employees', '₹5,000 (21–50) · ₹10,000+ (51+)', 'Renew Nov 1 – Dec 1 every year']
        ],
        te: [
          ['0 సిబ్బంది (యజమాని మాత్రమే)', 'ఏటా ₹100', '25% (డిసె 2–31) · 50% (జనవరి 1 నుండి)'],
          ['1 – 5 సిబ్బంది', 'ఏటా ₹500', '25% (డిసె 2–31) · 50% (జనవరి 1 నుండి)'],
          ['6 – 10 సిబ్బంది', 'ఏటా ₹1,000', '25% (డిసె 2–31) · 50% (జనవరి 1 నుండి)'],
          ['11 – 20 సిబ్బంది', 'ఏటా ₹2,000', '25% (డిసె 2–31) · 50% (జనవరి 1 నుండి)'],
          ['21 – 50 / 51+ సిబ్బంది', '₹5,000 (21–50) · ₹10,000+ (51+)', 'ప్రతి ఏటా నవంబర్ 1 – డిసెంబర్ 1 లోపు రెన్యువల్']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory for Commercial Premises: Applies to every retail shop, office, IT/ITES firm, clinic, coaching centre, restaurant, and warehouse in Telangana—even solo owners with zero employees.',
        'Primary Business Proof: Your Form-II Registration Certificate is accepted as official state proof for opening a Current Account, GST verification, and legal hiring.',
        'Strict Nov 1 – Dec 1 Renewal Window: Pay next calendar year’s fee on labour.telangana.gov.in by December 1 every year to avoid automatic 25%–50% late penalties.'
      ],
      te: [
        'ప్రతి వ్యాపారానికి తప్పనిసరి: దుకాణాలు, ఆఫీసులు, IT సంస్థలు, క్లినిక్లు, రెస్టారెంట్లు & గోదాములు—సిబ్బంది లేకపోయినా నమోదు తప్పనిసరి.',
        'ప్రధాన వ్యాపార ఆధారం: బ్యాంకు కరెంట్ ఖాతా, GST తనిఖీ & సిబ్బంది నియామకాలకు ఈ Form-II సర్టిఫికెట్ అధికారిక ఆధారంగా పనిచేస్తుంది.',
        'నవంబర్ 1 – డిసెంబర్ 1 గడువు: ప్రతి ఏటా డిసెంబర్ 1 లోపు రెన్యువల్ ఫీజు చెల్లిస్తే 25%–50% ఆలస్య జరిమానా ఉండదు.'
      ]
    },
    steps: {
      en: [
        'Check required documents on labour.telangana.gov.in/Checklist.do: Employer PAN/Aadhaar, rental agreement/sale deed, shop signboard photo, and employee list.',
        'Register online on labour.telangana.gov.in (or via MeeSeva), fill Form-I details, and pay the employee-slab fee online.',
        'Download your digitally signed Form-II Registration Certificate immediately and display it visibly at your premises.'
      ],
      te: [
        'labour.telangana.gov.in/Checklist.do లో అవసరమైన పత్రాలు (పాన్/ఆధార్, అద్దె ఒప్పందం, బోర్డు ఫోటో) పరిశీలించండి.',
        'labour.telangana.gov.in లో ఆన్‌లైన్‌లో ఫారమ్-I నింపి సిబ్బంది సంఖ్య ప్రకారం ఫీజు చెల్లించండి.',
        'డిజిటల్ ఫారమ్-II సర్టిఫికెట్ డౌన్‌లోడ్ చేసి వ్యాపార స్థలంలో స్పష్టంగా ప్రదర్శించండి.'
      ]
    },
    tips: {
      en: 'If you close your shop or change your address, submit an online Closure/Amendment request on the Labour Portal promptly so annual renewal dues don’t keep piling up.',
      te: 'వ్యాపారం మూసివేసినా లేదా చిరునామా మారినా వెంటనే లేబర్ పోర్టల్‌లో ఆన్‌లైన్ అప్‌డేట్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Labour Dept — Shops Act Checklist', url: 'https://labour.telangana.gov.in/Checklist.do' },
      { label: 'Telangana Labour Portal — Online Registration', url: 'https://labour.telangana.gov.in/' }
    ],
    related: ['sole-proprietorship-setup', 'municipal-trade-licence', 'gst-registration-telangana', 'professional-tax-ptrc-ptec']
  },
  {
    id: 'municipal-trade-licence',
    category: 'business-commerce',
    subcategoryId: 'sector-licences',
    subcategory: { en: 'Trade, Food (FSSAI) & Building Fire Licences', te: 'ట్రేడ్, ఆహార (FSSAI) & ఫైర్ లైసెన్సులు' },
    deptId: 'maud',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: { en: 'GHMC & Telangana Municipal Trade Licence', te: 'GHMC & తెలంగాణ మున్సిపల్ ట్రేడ్ లైసెన్స్' },
    summary: {
      en: 'How to apply for or renew a GHMC Trade Licence in Hyderabad (TIN) or a CDMA Municipal Trade Licence across other Telangana towns—road-width fee slabs, online payment, and avoiding sealing penalties.',
      te: 'హైదరాబాద్ GHMC (TIN) లేదా ఇతర తెలంగాణ మున్సిపాలిటీల్లో (CDMA) ట్రేడ్ లైసెన్స్ పొందడం, రోడ్డు వెడల్పు ఆధారిత ఫీజులు & ఆన్‌లైన్ చెల్లింపు విధానం.'
    },
    facts: {
      en: [
        { label: 'GHMC Direct Pay', value: 'onlinepayments.ghmc.gov.in/TLTax/TLPayment' },
        { label: 'Other Towns (ULBs)', value: 'emunicipal.telangana.gov.in' },
        { label: 'Fee Basis', value: 'Plinth area × Road width × Trade type' },
        { label: 'Validity', value: 'Annual Financial Year (Apr 1 – Mar 31)' }
      ],
      te: [
        { label: 'GHMC నేరుగా చెల్లింపు', value: 'onlinepayments.ghmc.gov.in/TLTax/TLPayment' },
        { label: 'ఇతర మున్సిపాలిటీలు', value: 'emunicipal.telangana.gov.in' },
        { label: 'ఫీజు ఆధారం', value: 'విస్తీర్ణం × రోడ్డు వెడల్పు × వ్యాపార రకం' },
        { label: 'కాలపరిమితి', value: 'వార్షిక ఆర్థిక సంవత్సరం (ఏప్రిల్–మార్చి)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Jurisdiction / Rule', 'Portal & Fee Basis', 'Renewal / Penalty Rule'], te: ['ప్రాంతం / నియమం', 'పోర్టల్ & ఫీజు ఆధారం', 'రెన్యువల్ / జరిమానా నియమం'] },
      rows: {
        en: [
          ['Greater Hyderabad (GHMC)', 'onlinepayments.ghmc.gov.in (Plinth × Road Width)', 'Instant provisional TIN; AMOH post-verification'],
          ['Other Municipalities / ULBs (CDMA)', 'emunicipal.telangana.gov.in (Trade & Area slab)', 'Annual renewal before March 31'],
          ['Rural Villages (Gram Panchayats)', 'epanchayat.telangana.gov.in / GP Secretary', 'Gram Panchayat annual trade fee'],
          ['Late Renewal Penalty', '25% (first slab) – 50% (overdue)', 'Unlicensed trades risk sealing & seizure notices']
        ],
        te: [
          ['గ్రేటర్ హైదరాబాద్ (GHMC)', 'onlinepayments.ghmc.gov.in (విస్తీర్ణం × రోడ్డు వెడల్పు)', 'తక్షణ ప్రొవిజనల్ TIN; ఆపై AMOH తనిఖీ'],
          ['ఇతర మున్సిపాలిటీలు (CDMA)', 'emunicipal.telangana.gov.in (వ్యాపార శ్లాబ్)', 'ప్రతి ఏటా మార్చి 31 లోపు రెన్యువల్'],
          ['గ్రామీణ ప్రాంతాలు (గ్రామ పంచాయతీ)', 'epanchayat.telangana.gov.in / పంచాయతీ కార్యదర్శి', 'గ్రామ పంచాయతీ వార్షిక ట్రేడ్ ఫీజు'],
          ['ఆలస్యపు రెన్యువల్ జరిమానా', '25% – 50% అదనపు జరిమానా', 'లైసెన్స్ లేకుంటే సీలింగ్ & నోటీసుల ప్రమాదం']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Municipal Licence: Every physical shop, hotel, bakery, salon, clinic, gym, warehouse, or showroom inside GHMC or a Telangana Municipality must hold an active Trade Licence.',
        'Instant Provisional Issue: GHMC issues an instant provisional Trade Licence upon online self-assessment payment, followed by AMOH field verification of plinth area and road width.',
        'Rural Gram Panchayats: Businesses located in Gram Panchayats obtain a GP Trade Licence through their Panchayat Secretary or ePanchayat.'
      ],
      te: [
        'తప్పనిసరి మున్సిపల్ అనుమతి: GHMC లేదా మున్సిపాలిటీ పరిధిలోని ప్రతి దుకాణం, హోటల్, సెలూన్, క్లినిక్, జిమ్ & గోదాముకు ట్రేడ్ లైసెన్స్ తప్పనిసరి.',
        'తక్షణ ప్రొవిజనల్ సర్టిఫికెట్: GHMC ఆన్‌లైన్‌లో ఫీజు చెల్లించిన వెంటనే ప్రొవిజనల్ లైసెన్స్ ఇస్తుంది; ఆ తర్వాత AMOH విస్తీర్ణం & రోడ్డు వెడల్పు తనిఖీ చేస్తారు.',
        'గ్రామీణ ప్రాంతాలు: గ్రామ పంచాయతీల్లోని దుకాణాలు పంచాయతీ కార్యదర్శి లేదా ఇ-పంచాయతీ ద్వారా ట్రేడ్ లైసెన్స్ పొందాలి.'
      ]
    },
    steps: {
      en: [
        'Keep your commercial Property Tax PTIN, rental agreement or sale deed, owner ID, and exact plinth sq. ft. + abutting road width ready.',
        'In Greater Hyderabad: Apply or renew at onlinepayments.ghmc.gov.in/TLTax/TLPayment and download your provisional TIN certificate.',
        'In other Telangana Municipalities: Apply online at emunicipal.telangana.gov.in using mobile OTP.',
        'Renew annually before March 31 every year to avoid 25%–50% municipal late penalties.'
      ],
      te: [
        'ఆస్తి పన్ను PTIN, అద్దె ఒప్పందం/సేల్ డీడ్, యజమాని ID & దుకాణ విస్తీర్ణం + రోడ్డు వెడల్పు వివరాలు సిద్ధం చేసుకోండి.',
        'హైదరాబాద్‌లో onlinepayments.ghmc.gov.in/TLTax/TLPayment లో దరఖాస్తు/రెన్యువల్ చేసి ప్రొవిజనల్ TIN డౌన్‌లోడ్ చేయండి.',
        'ఇతర మున్సిపాలిటీల్లో emunicipal.telangana.gov.in లో మొబైల్ OTP తో దరఖాస్తు చేయండి.',
        '25%–50% జరిమానాలు లేకుండా ప్రతి ఏటా మార్చి 31 లోపు రెన్యువల్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Keep your GHMC Trade Identification Number (TIN) saved—if you vacate a rented shop, file a formal online Trade Licence closure so future annual demands stop.',
      te: 'అద్దె దుకాణం ఖాళీ చేసినట్లయితే ఆన్‌లైన్‌లో ట్రేడ్ లైసెన్స్ క్లోజర్ సమర్పించండి—లేకపోతే వార్షిక ఫీజు బకాయిలు పెరుగుతాయి.'
    },
    officialLinks: [
      { label: 'GHMC Online Trade Licence Payment', url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment' },
      { label: 'CDMA / eMunicipal Telangana (Other ULBs)', url: 'https://emunicipal.telangana.gov.in' }
    ],
    related: ['shops-establishments-licence', 'fssai-food-business-licence', 'building-fire-noc']
  },
  {
    id: 'tg-ipass-industrial-clearances',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'industries',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: { en: 'TG-iPASS Single-Window Industrial Clearances & T-IDEA / T-PRIDE Incentives', te: 'TG-iPASS ఏకగవాక్ష పారిశ్రామిక అనుమతులు & T-IDEA / T-PRIDE రాయితీలు' },
    summary: {
      en: 'How factories, warehouses, and enterprises in Telangana get 30+ state approvals (Pollution, Fire, Power, Factories, Building) in 15–30 days with statutory Deemed Approval, plus capital & power incentives.',
      te: 'తెలంగాణలో ఫ్యాక్టరీలు & పరిశ్రమలకు 15–30 రోజుల్లో 30+ శాఖల అనుమతులు (కాలుష్యం, ఫైర్, విద్యుత్, ఫ్యాక్టరీ) మరియు T-IDEA / T-PRIDE సబ్సిడీల పూర్తి విధానం.'
    },
    facts: {
      en: [
        { label: 'Statutory SLA', value: '15 days (Mega) · 30 days (General)' },
        { label: 'Right to Clearance', value: 'Deemed Approval + officer penalty' },
        { label: 'Incentive Schemes', value: 'T-IDEA (General) · T-PRIDE (SC/ST/Women)' },
        { label: 'TG-iPASS Helpdesk', value: '040-23441636 / 23441666' }
      ],
      te: [
        { label: 'అధికారిక గడువు (SLA)', value: '15 రోజులు (మెగా) · 30 రోజులు (సాధారణ)' },
        { label: 'డీమ్డ్ అప్రూవల్ హక్కు', value: 'ఆలస్యమైతే ఆటోమేటిక్ అనుమతి + జరిమానా' },
        { label: 'రాయితీ పథకాలు', value: 'T-IDEA (సాధారణ) · T-PRIDE (SC/ST/మహిళలు)' },
        { label: 'హెల్ప్‌లైన్', value: '040-23441636 / 23441666' }
      ]
    },
    ratesTable: {
      headers: { en: ['TG-iPASS Track / Incentive', 'Statutory Timeline / Benefit', 'Governing Provision'], te: ['TG-iPASS విభాగం / రాయితీ', 'అధికారిక గడువు / ప్రయోజనం', 'చట్టపరమైన నిబంధన'] },
      rows: {
        en: [
          ['Mega Projects (>₹200 Cr or >1,000 jobs)', '15 Days Statutory Clearance SLA', 'Chasing Cell + Deemed Approval Guarantee'],
          ['General / MSME Units (CFE & CFO)', '30 Days Statutory Clearance SLA', 'Single CAF bundles 30+ state approvals'],
          ['Unjustified Officer Delay Penalty', '₹1,000 / day penal fine on officer', 'TG-iPASS Act, 2014 Right to Clearance'],
          ['T-IDEA / T-PRIDE Capital Subsidies', '15% General · 35% SC/ST · +10% Women/PwD', 'Plus Stamp Duty, Power & SGST reimbursements']
        ],
        te: [
          ['మెగా ప్రాజెక్టులు (>₹200 కోట్లు / >1,000 ఉద్యోగాలు)', '15 రోజుల అధికారిక అనుమతి గడువు', 'చేజింగ్ సెల్ + డీమ్డ్ అప్రూవల్ గ్యారెంటీ'],
          ['సాధారణ / MSME యూనిట్లు (CFE & CFO)', '30 రోజుల అధికారిక అనుమతి గడువు', 'ఒకే CAF లో 30+ శాఖల అనుమతులు'],
          ['అధికారి ఆలస్య జరిమానా', 'అధికారిపై రోజుకు ₹1,000 జరిమానా', 'TG-iPASS చట్టం 2014 రైట్ టు క్లియరెన్స్'],
          ['T-IDEA / T-PRIDE పెట్టుబడి సబ్సిడీలు', '15% సాధారణ · 35% SC/ST · +10% మహిళా/PwD', 'స్టాంప్ డ్యూటీ, విద్యుత్ & SGST రీయింబర్స్‌మెంట్']
        ]
      }
    },
    eligibility: {
      en: [
        'Single Common Application (CFE & CFO): Submit one combined Common Application Form for CFE (pre-construction) and CFO (pre-launch) covering TGPCB, Fire, Factories, DISCOMs, NALA, and HMDA/DTCP.',
        'Statutory Deemed Approval: Under the TG-iPASS Act, 2014, if an officer fails to act within 15/30 days without a valid query, the clearance is deemed granted and the officer faces ₹1,000/day penalty.',
        'T-IDEA & T-PRIDE Subsidies: Eligible manufacturing and MSME units can claim stamp duty, power cost, SGST, and capital investment subsidies—with higher slabs for SC/ST, Women, and PwD founders.'
      ],
      te: [
        'ఒకే దరఖాస్తు (CFE & CFO): TGPCB, ఫైర్, ఫ్యాక్టరీస్, విద్యుత్, NALA & భవన అనుమతులన్నింటికీ TG-iPASS లో ఒకే CAF సరిపోతుంది.',
        'డీమ్డ్ అప్రూవల్ హక్కు: TG-iPASS చట్టం 2014 ప్రకారం సరైన కారణం లేకుండా 15/30 రోజులు ఆలస్యమైతే అనుమతి వచ్చినట్లే పరిగణించి అధికారిపై ₹1,000/రోజు జరిమానా విధిస్తారు.',
        'T-IDEA & T-PRIDE రాయితీలు: స్టాంప్ డ్యూటీ, విద్యుత్, SGST & పెట్టుబడి సబ్సిడీలు (SC/ST, మహిళలు & PwD పారిశ్రామికవేత్తలకు అదనపు ప్రోత్సాహం).'
      ]
    },
    steps: {
      en: [
        'Create an account on ipass.telangana.gov.in and run the Approvals Questionnaire to see the exact list of required clearances and combined fee.',
        'Submit your CFE Common Application Form with self-certification, project report, and land/lease deeds.',
        'Track combined department scrutiny on your dashboard and download all clearances from one screen within 15–30 days.',
        'After setting up and starting production, file for CFO and submit your T-IDEA / T-PRIDE incentive claim at ipass.telangana.gov.in.'
      ],
      te: [
        'ipass.telangana.gov.in లో ఖాతా తెరిచి మీ పరిశ్రమకు అవసరమైన అనుమతులు & ఫీజు జాబితాను తనిఖీ చేయండి.',
        'స్వీయ ధృవీకరణ, ప్రాజెక్ట్ రిపోర్ట్ & స్థలం పత్రాలతో CFE కామన్ అప్లికేషన్ ఫారమ్ ఆన్‌లైన్‌లో సమర్పించండి.',
        '15–30 రోజుల్లో అన్ని శాఖల ఆమోదాలను ఒకే డాష్‌బోర్డ్ నుండి ట్రాక్ చేసి డౌన్‌లోడ్ చేసుకోండి.',
        'ఉత్పత్తి ప్రారంభించిన తర్వాత CFO మరియు T-IDEA / T-PRIDE రాయితీల కోసం ipass.telangana.gov.in లో దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Women founders (manufacturing, food, retail, or tech) can also get free incubation, seed funding support, and TG-iPASS handholding via WE Hub (wehub.telangana.gov.in).',
      te: 'మహిళా వ్యాపారవేత్తలు ఉచిత మార్గదర్శకత్వం & ఇంక్యుబేషన్ కోసం WE Hub (wehub.telangana.gov.in) ను సంప్రదించవచ్చు.'
    },
    officialLinks: [
      { label: 'TG-iPASS — CFE Clearances Process', url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx' },
      { label: 'TG-iPASS — New Enterprise Registration', url: 'https://ipass.telangana.gov.in' },
      { label: 'TG-iPASS — T-IDEA / T-PRIDE Incentives', url: 'https://ipass.telangana.gov.in' },
      { label: 'Telangana Department of Factories', url: 'https://tgfactories.cgg.gov.in' }
    ],
    related: ['msme-udyam-registration', 'building-fire-noc', 'gst-registration-telangana', 'nala-land-conversion']
  },
  {
    id: 'gst-professional-tax',
    category: 'business-commerce',
    subcategoryId: 'starting-a-business',
    subcategory: { en: 'Business Setup, Shops Act, GST & TG-iPASS', te: 'వ్యాపార నమోదు, షాప్స్ యాక్ట్, GST & TG-iPASS' },
    deptId: 'finance',
    officeType: 'labour-business',
    checklistId: 'business-reg',
    lastEdited: '23 December 2026',
    title: { en: 'GST & Telangana Professional Tax (PTRC / PTEC)', te: 'GST & తెలంగాణ ప్రొఫెషనల్ ట్యాక్స్ (PTRC / PTEC)' },
    summary: {
      en: 'When GST registration becomes mandatory in Telangana, exact monthly Professional Tax salary slabs (₹150 / ₹200 under PTRC), and the 5-year PTEC tax holiday for new firms and self-employed professionals.',
      te: 'తెలంగాణలో GST ఎప్పుడు తప్పనిసరి, ఉద్యోగుల జీతాలపై నెలవారీ ప్రొఫెషనల్ ట్యాక్స్ శ్లాబ్‌లు (₹150 / ₹200 — PTRC) మరియు కొత్త వ్యాపారాలకు 5 ఏళ్ల PTEC మినహాయింపు.'
    },
    facts: {
      en: [
        { label: 'GST Threshold', value: '₹40L (Goods) · ₹20L (Services)' },
        { label: 'PTRC Salary Slabs', value: '₹150 (₹15k–₹20k) · ₹200 (>₹20k)' },
        { label: 'New Firm PTEC', value: '₹0 for first 5 years (₹2,500/yr after)' },
        { label: 'Commercial Tax Help', value: '1800-425-3787' }
      ],
      te: [
        { label: 'GST పరిమితి', value: '₹40 లక్షలు (వస్తువులు) · ₹20 లక్షలు (సేవలు)' },
        { label: 'PTRC జీతం శ్లాబ్‌లు', value: '₹150 (₹15k–₹20k) · ₹200 (>₹20k)' },
        { label: 'కొత్త సంస్థల PTEC', value: 'మొదటి 5 ఏళ్లు ₹0 (తర్వాత ₹2,500/సం)' },
        { label: 'హెల్ప్‌లైన్', value: '1800-425-3787' }
      ]
    },
    ratesTable: {
      headers: { en: ['Monthly Gross Salary (Telangana)', 'Monthly Professional Tax (PTRC)', 'Responsibility'], te: ['నెలవారీ జీతం', 'నెలవారీ ప్రొఫెషనల్ ట్యాక్స్', 'బాధ్యత'] },
      rows: {
        en: [
          ['Up to ₹15,000', '₹0 (Exempt)', 'No deduction'],
          ['₹15,001 to ₹20,000', '₹150 / month', 'Deducted & remitted monthly by employer'],
          ['Above ₹20,000', '₹200 / month (₹2,400/yr)', 'Deducted & remitted monthly by employer'],
          ['Self-Employed / Business Entity (PTEC)', '₹2,500 / year (after 5-yr exemption)', 'Paid annually by June 30 on tgct.gov.in']
        ],
        te: [
          ['₹15,000 లోపు', '₹0 (మినహాయింపు)', 'కోత లేదు'],
          ['₹15,001 నుండి ₹20,000', 'నెలకు ₹150', 'యజమాని నెలవారీగా జమ చేయాలి'],
          ['₹20,000 పైబడి', 'నెలకు ₹200 (₹2,400/సం)', 'యజమాని నెలవారీగా జమ చేయాలి'],
          ['స్వయం ఉపాధి / సంస్థ (PTEC)', 'ఏటా ₹2,500 (5 ఏళ్ల మినహాయింపు తర్వాత)', 'జూన్ 30 లోపు tgct.gov.in లో చెల్లింపు']
        ]
      }
    },
    eligibility: {
      en: [
        'GST Registration: Mandatory at ₹40 Lakh aggregate turnover (exclusive intra-state supply of goods), ₹20 Lakh (services/mixed), or from ₹1 for interstate supply or selling on e-commerce marketplaces.',
        'PTRC (Employer Registration): Mandatory for every employer in Telangana paying even one employee above ₹15,000/month—monthly returns & payment are due by the 10th of the next month.',
        'PTEC (Entity / Professional Enrolment): Required for businesses, directors, doctors, lawyers, and CAs; Telangana grants new entities a 5-year exemption from PTEC payment from their date of inception.'
      ],
      te: [
        'GST నమోదు: వస్తువులకు ₹40L, సేవలకు ₹20L టర్నోవర్ దాటితే (లేదా ఇతర రాష్ట్రాల/ఆన్‌లైన్ అమ్మకాలకు ₹1 నుండి) తప్పనిసరి.',
        'PTRC: ₹15,000 దాటి జీతం పొందే ఒక్క ఉద్యోగి ఉన్నా యజమాని PTRC నమోదు చేసి ప్రతి నెల 10వ తేదీ లోపు పన్ను చెల్లించాలి.',
        'PTEC: కొత్త వ్యాపారాలు & నిపుణులకు ప్రారంభమైన మొదటి 5 ఏళ్లు PTEC చెల్లింపు నుండి మినహాయింపు ఉంది.'
      ]
    },
    steps: {
      en: [
        'For GST: Register completely free on gst.gov.in with PAN, Aadhaar e-KYC, commercial premises proof (electricity bill + rental agreement/NOC), and bank proof.',
        'For Telangana Professional Tax (PTRC / PTEC): Open Telangana Commercial Taxes Dealer Services (tgct.gov.in/tgportal/DLRServices), submit online enrolment, and file/pay directly via Cyber Treasury.'
      ],
      te: [
        'GST కోసం gst.gov.in లో పాన్, ఆధార్ eKYC & వ్యాపార స్థల ఆధారంతో ఉచితంగా నమోదు చేయండి.',
        'ప్రొఫెషనల్ ట్యాక్స్ కోసం tgct.gov.in/tgportal/DLRServices లో ఆన్‌లైన్‌లో నమోదు & చెల్లింపు పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Small businesses under ₹1.5 Crore turnover can opt for the GST Composition Scheme (1%–6% flat quarterly tax with simpler filings), provided they do not sell interstate.',
      te: '₹1.5 కోట్ల లోపు టర్నోవర్ ఉన్న చిన్న వ్యాపారులు సులభమైన ఫైలింగ్ కోసం GST కంపోజిషన్ స్కీమ్ ఎంచుకోవచ్చు.'
    },
    officialLinks: [
      { label: 'Telangana Commercial Taxes — PT / GST Dealer Services', url: 'https://www.tgct.gov.in/tgportal/DLRServices' },
      { label: 'National GST Official Portal', url: 'https://www.gst.gov.in' }
    ],
    related: ['business-registration', 'shops-establishments-licence', 'tg-ipass-industrial-clearances']
  }
];
