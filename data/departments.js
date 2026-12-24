// Complete Catalog of All 30 Official Government of Telangana Secretariat Departments
// Bilingual (English & Telugu) with mandates, citizen services, official portals, helplines, and linked guides

export const DEPT_CLUSTERS = {
  all: { en: 'All 30 Departments', te: 'అన్ని 30 శాఖలు' },
  civic: { en: 'Civic, Land & Housing', te: 'పౌర, భూమి & గృహ' },
  economy: { en: 'Business, Labour & Finance', te: 'వ్యాపారం, కార్మిక & ఆర్థిక' },
  education: { en: 'Education & Welfare', te: 'విద్య & సంక్షేమం' },
  health: { en: 'Health, Family & Food', te: 'ఆరోగ్యం, కుటుంబం & ఆహారం' },
  safety: { en: 'Justice, Transport & Env', te: 'న్యాయం, రవాణా & పర్యావరణం' }
};

export const DEPARTMENTS = [
  {
    num: '01',
    id: 'maud',
    cluster: 'civic',
    name: { en: 'Municipal Administration & Urban Development (MA&UD)', te: 'పురపాలక & పట్టణాభివృద్ధి శాఖ (MA&UD)' },
    mandate: {
      en: 'Urban civic services across GHMC, HMDA, HYDRAA, HMWSSB water supply, CDMA municipalities, TS-bPASS building approvals, and TG RERA.',
      te: 'GHMC, HMDA, HYDRAA, HMWSSB నీటి సరఫరా, మున్సిపాలిటీలు, TS-bPASS భవన అనుమతులు & RERA.'
    },
    services: {
      en: ['Property Tax (PTIN)', 'TG-bPASS Building Permit', 'HMWSSB 20,000L Free Water', 'Urban Birth & Death', 'Trade Licence', 'TG RERA Complaints', 'HYDRAA Lake Protection'],
      te: ['ఆస్తి పన్ను', 'TG-bPASS భవన అనుమతి', '20,000L ఉచిత నీరు', 'జనన & మరణ పత్రం', 'ట్రేడ్ లైసెన్స్', 'TG RERA ఫిర్యాదులు']
    },
    helpline: '040-2111 1111 (GHMC) · 155313 (Water)',
    portal: 'https://emunicipal.telangana.gov.in',
    guides: ['property-tax-ghmc', 'tgbpass-building-permits', 'lrs-layout-regularisation', 'hydraa-lake-ftl-buffer-check', 'ghmc-civic-grievances', 'hmwssb-20kl-free-water']
  },
  {
    num: '02',
    id: 'housing',
    cluster: 'civic',
    name: { en: 'Housing Department', te: 'గృహ నిర్మాణ శాఖ' },
    mandate: {
      en: 'Indiramma Indlu housing grants, Telangana Housing Board (TGHB), Rajiv Swagruha flats, and state rental/tenancy legal framework.',
      te: 'ఇందిరమ్మ ఇళ్లు, తెలంగాణ హౌసింగ్ బోర్డు (TGHB), రాజీవ్ స్వగృహ మరియు అద్దె/నివాస నిబంధనలు.'
    },
    services: {
      en: ['Indiramma Indlu (₹5L Grant)', 'Urban LIG Housing Towers', 'TGHB Plot/Flat E-Auctions', 'Tenant Rights & Leases'],
      te: ['ఇందిరమ్మ ఇళ్లు (₹5 లక్షలు)', 'TGHB ఫ్లాట్లు/ప్లాట్లు', 'అద్దెదారుల హక్కులు']
    },
    helpline: '1800-599-5991 (Indiramma Indlu)',
    portal: 'https://indirammaindlu.telangana.gov.in',
    guides: ['indiramma-indlu', 'tenant-rights-renting']
  },
  {
    num: '03',
    id: 'revenue',
    cluster: 'civic',
    name: { en: 'Revenue Department (CCLA, IGRS, Survey, Endowments & Excise)', te: 'రెవెన్యూ శాఖ (భూ భారతి, IGRS, సర్వే, దేవాదాయ & ఎక్సైజ్)' },
    mandate: {
      en: 'Bhu Bharati agricultural land records, IGRS property/marriage/RWA registration, Mandal certificates, land demarcation, temples, and excise.',
      te: 'భూ భారతి భూ రికార్డులు, IGRS ఆస్తి/వివాహ/RWA రిజిస్ట్రేషన్, మీసేవ సర్టిఫికెట్లు & భూ సర్వే.'
    },
    services: {
      en: ['Bhu Bharati ROR-1B & Bhudhar', 'Property Sale Deed (IGRS)', 'Encumbrance Certificate (EC)', 'RWA / Societies Registration', 'Caste/Income/Residence Certs', 'Marriage Registration', 'F-Line Land Survey'],
      te: ['భూ భారతి & భూధార్', 'ఆస్తి రిజిస్ట్రేషన్ (IGRS)', 'EC & సర్టిఫైడ్ కాపీ', 'RWA రిజిస్ట్రేషన్', 'కుల/ఆదాయ/నివాస పత్రాలు', 'వివాహ రిజిస్ట్రేషన్']
    },
    helpline: '1800-599-4788 (Bhu Bharati / IGRS) · 14500 (Excise)',
    portal: 'https://bhubharati.telangana.gov.in',
    guides: ['bhu-bharati-land-records', 'igrs-sale-deed-registration', 'f-line-land-boundary-survey', 'endowments-temple-sevas', 'excise-one-day-liquor-permit', 'disaster-relief-sdrf-exgratia']
  },
  {
    num: '04',
    id: 'prrd',
    cluster: 'civic',
    name: { en: 'Panchayat Raj & Rural Development (PR&RD)', te: 'పంచాయతీ రాజ్ & గ్రామీణాభివృద్ధి శాఖ' },
    mandate: {
      en: 'Gram Panchayat civic services, MGNREGS rural wage employment, Mission Bhagiratha tap water, SERP women SHGs, and Cheyutha pensions.',
      te: 'గ్రామ పంచాయతీ సేవలు, ఉపాధి హామీ (MGNREGS), మిషన్ భగీరథ నీరు, స్వయం సహాయక సంఘాలు & పెన్షన్లు.'
    },
    services: {
      en: ['Gram Panchayat House Tax & Birth/Death', 'MGNREGS 100-Day Job Card', 'Mission Bhagiratha Tap Water', 'SERP / Stree Nidhi SHG Loans', 'Cheyutha Pensions'],
      te: ['గ్రామ పంచాయతీ సేవలు', 'ఉపాధి హామీ జాబ్ కార్డు', 'మిషన్ భగీరథ నీరు', 'స్త్రీ నిధి రుణాలు', 'చేయూత పెన్షన్లు']
    },
    helpline: '1800-200-1001 (RD/MGNREGS) · 1800-599-4007 (Water)',
    portal: 'https://www.telangana.gov.in/departments/panchayat-raj-and-rural-development/',
    guides: ['rural-gram-panchayat', 'mgnregs-100-day-work', 'mission-bhagiratha-rural-water', 'indira-mahila-shakti-shg', 'cheyutha-pension']
  },
  {
    num: '05',
    id: 'gad',
    cluster: 'civic',
    name: { en: 'General Administration Department (GAD)', te: 'సాధారణ పరిపాలన శాఖ (GAD)' },
    mandate: {
      en: 'Praja Vani citizen grievances, Right to Information (RTI), Voter ID / CEO Telangana, State Archives historical land records, and e-Gazette name change.',
      te: 'ప్రజా వాణి ఫిర్యాదులు, సమాచార హక్కు (RTI), ఓటరు సేవలు, స్టేట్ ఆర్కైవ్స్ & పేరు మార్పు గెజిట్.'
    },
    services: {
      en: ['Praja Vani Grievance Day', 'RTI Online Filing (₹10)', 'Voter ID (Forms 6/7/8)', 'e-Gazette Name Change', 'State Archives (Sethwar/Khasra)'],
      te: ['ప్రజా వాణి ఫిర్యాదులు', 'ఆన్‌లైన్ RTI (₹10)', 'ఓటరు కార్డు సేవలు', 'ఇ-గెజిట్ పేరు మార్పు', 'స్టేట్ ఆర్కైవ్స్ రికార్డులు']
    },
    helpline: '155300 (Citizen Call Centre) · 1950 (Voter)',
    portal: 'https://www.telangana.gov.in',
    guides: ['praja-vani-grievance', 'voter-id-telangana', 'cm-relief-fund-cmrf', 'rti-telangana']
  },
  {
    num: '06',
    id: 'planning',
    cluster: 'civic',
    name: { en: 'Planning Department (DES, TGDPS & Open Data)', te: 'ప్రణాళికా శాఖ (ఓపెన్ డేటా & వాతావరణం)' },
    mandate: {
      en: 'Open Data Telangana public datasets, District SDG dashboards, economic statistics (DES), and hyperlocal rainfall/weather bulletins (TGDPS).',
      te: 'ఓపెన్ డేటా తెలంగాణ, జిల్లా అభివృద్ధి గణాంకాలు మరియు మండల స్థాయి వర్షపాతం & వాతావరణ హెచ్చరికలు.'
    },
    services: {
      en: ['Open Data Telangana APIs', 'Mandal Rainfall & Weather (TGDPS)', 'District SDG Dashboards', 'Socio-Economic Outlook'],
      te: ['ఓపెన్ డేటా పోర్టల్', 'మండల వర్షపాతం వివరాలు', 'జిల్లా గణాంకాలు']
    },
    helpline: '1070 (State Weather/Disaster Alert)',
    portal: 'https://www.telangana.gov.in/departments/planning/',
    guides: ['praja-vani-grievance']
  },
  {
    num: '07',
    id: 'industries',
    cluster: 'economy',
    name: { en: 'Industries & Commerce Department', te: 'పరిశ్రమలు & వాణిజ్య శాఖ' },
    mandate: {
      en: 'TG-iPASS single-window business clearances, MSME Udyam facilitation, T-IDEA/T-PRIDE subsidies, TGIIC industrial parks, Handlooms, and SSMMS sand booking.',
      te: 'TG-iPASS ఏకగవాక్ష అనుమతులు, MSME ఉద్యమ్, T-IDEA/T-PRIDE రాయితీలు, చేనేత & ఇసుక బుకింగ్.'
    },
    services: {
      en: ['TG-iPASS Clearances (15–30 Days)', 'Business Registration Path', 'T-IDEA & T-PRIDE Incentives', 'SSMMS Online Sand Booking', 'Nethanna Bima (₹5L Weavers)'],
      te: ['TG-iPASS అనుమతులు', 'వ్యాపార రిజిస్ట్రేషన్', 'రాయితీలు (T-IDEA/T-PRIDE)', 'ఆన్‌లైన్ ఇసుక బుకింగ్', 'నేతన్న బీమా']
    },
    helpline: '040-23441636 / 040-23441666',
    portal: 'https://ipass.telangana.gov.in',
    guides: ['sole-proprietorship-setup', 'msme-udyam-registration', 'tg-ipass-industrial-clearances', 'ssmms-online-sand-booking', 'nethanna-bima-insurance']
  },
  {
    num: '08',
    id: 'labour',
    cluster: 'economy',
    name: { en: 'Labour, Employment, Training & Factories (LET&F)', te: 'కార్మిక, ఉపాధి, శిక్షణ & కర్మాగారాల శాఖ' },
    mandate: {
      en: 'Shops & Establishments registration, Minimum Wages enforcement, Building & Construction Workers Welfare Board, Factories safety, DEET jobs, and Govt ITIs.',
      te: 'షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ రిజిస్ట్రేషన్, కనీస వేతనాలు, భవన నిర్మాణ కార్మికుల బోర్డు, DEET & ITIలు.'
    },
    services: {
      en: ['Shops & Establishments Licence', 'Minimum Wages Claims', 'Construction Worker Board (₹6L)', 'Factories Licence & Safety', 'DEET Job Matching & ITIs'],
      te: ['షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్', 'కనీస వేతనాల హక్కు', 'నిర్మాణ కార్మికుల బోర్డు', 'ఫ్యాక్టరీ లైసెన్స్', 'DEET ఉద్యోగాలు & ITI']
    },
    helpline: '8333923734 (Labour) · 1098 (Child Labour)',
    portal: 'https://labour.telangana.gov.in',
    guides: ['labour-employment-rights', 'construction-workers-tbocwwb', 'shops-establishments-licence', 'deet-free-job-exchange', 'govt-iti-setwin-skilling']
  },
  {
    num: '09',
    id: 'finance',
    cluster: 'economy',
    name: { en: 'Finance & Commercial Taxes Department', te: 'ఆర్థిక & వాణిజ్య పన్నుల శాఖ' },
    mandate: {
      en: 'Telangana GST & Professional Tax (PTRC/PTEC), IFMIS Cyber Treasury e-Challans, Government Pensioner Life Certificates, and T-Chits regulation.',
      te: 'తెలంగాణ GST & ప్రొఫెషనల్ ట్యాక్స్, సైబర్ ట్రెజరీ చలాన్లు, పెన్షనర్ల లైఫ్ సర్టిఫికెట్ & చిట్ ఫండ్స్ నియంత్రణ.'
    },
    services: {
      en: ['GST & Professional Tax (PTEC/PTRC)', 'IFMIS Cyber Treasury e-Challan', 'Pensioner Digital Life Certificate', 'T-Chits Legal Verification'],
      te: ['GST & ప్రొఫెషనల్ ట్యాక్స్', 'సైబర్ ట్రెజరీ చలాన్', 'పెన్షనర్ లైఫ్ సర్టిఫికెట్', 'చిట్ ఫండ్స్ తనిఖీ']
    },
    helpline: '1800-425-3787 (Commercial Tax) · 7042420033 (IFMIS)',
    portal: 'https://www.tgct.gov.in',
    guides: ['gst-registration-telangana', 'professional-tax-ptrc-ptec', 'pensioner-digital-life-certificate', 'chit-funds-safety-tchits']
  },
  {
    num: '10',
    id: 'energy',
    cluster: 'economy',
    name: { en: 'Energy Department (TGSPDCL, TGNPDCL & TGREDCO)', te: 'ఇంధన శాఖ (TGSPDCL, TGNPDCL & సోలార్)' },
    mandate: {
      en: 'Household & business electricity connections, Gruha Jyothi 200-unit zero bills, PM Surya Ghar rooftop solar net metering, and electrical safety (CEIG).',
      te: 'విద్యుత్ కనెక్షన్లు, గృహ జ్యోతి 200 యూనిట్ల జీరో బిల్లు, పీఎం సూర్య ఘర్ రూఫ్‌టాప్ సోలార్ & విద్యుత్ భద్రత.'
    },
    services: {
      en: ['Gruha Jyothi (200 Units Free)', 'New Meter & Title Transfer', 'PM Surya Ghar Solar (₹78k Subsidy)', '24×7 Power Outage Redressal', 'CEIG High-Rise Safety'],
      te: ['గృహ జ్యోతి (200 యూనిట్లు)', 'కొత్త మీటర్ & పేరు మార్పు', 'సోలార్ సబ్సిడీ (₹78 వేలు)', '24×7 కరెంటు ఫిర్యాదులు']
    },
    helpline: '1912 (24×7 Power) · 1800-425-0028 (TGNPDCL)',
    portal: 'https://www.telangana.gov.in/departments/energy/',
    guides: ['gruha-jyothi', 'new-electricity-connection', 'electricity-meter-title-transfer', 'pm-surya-ghar-solar']
  },
  {
    num: '11',
    id: 'itec',
    cluster: 'economy',
    name: { en: 'IT, Electronics & Communications (ITE&C)', te: 'ఐటీ, ఎలక్ట్రానిక్స్ & కమ్యూనికేషన్స్ (ITE&C)' },
    mandate: {
      en: 'MeeSeva 400+ citizen e-services, T-App Folio mobile app, T-Wallet zero-fee payments, T-Fiber rural broadband, T-Hub, WE Hub, T-Works, and TASK.',
      te: 'మీసేవ 400+ సేవలు, T-App ఫోలియో, T-వాలెట్, T-ఫైబర్, T-హబ్, WE హబ్, T-వర్క్స్ & TASK నైపుణ్య శిక్షణ.'
    },
    services: {
      en: ['MeeSeva (400+ G2C Services)', 'T-App Folio Mobile App', 'T-Wallet (Zero Fee Payments)', 'T-Fiber Broadband', 'WE Hub Women Incubator & T-Hub', 'TASK Youth Skilling'],
      te: ['మీసేవ సేవలు', 'T-App ఫోలియో', 'T-వాలెట్', 'T-ఫైబర్', 'WE హబ్ & T-హబ్', 'TASK శిక్షణ']
    },
    helpline: '1100 / 1800-425-1110 (MeeSeva & T-App)',
    portal: 'https://it.telangana.gov.in',
    guides: ['meeseva-certificates', 'msme-udyam-registration']
  },
  {
    num: '12',
    id: 'public-enterprises',
    cluster: 'economy',
    name: { en: 'Public Enterprises Department', te: 'ప్రభుత్వ రంగ సంస్థల శాఖ' },
    mandate: {
      en: 'Policy & governance oversight of Telangana’s 40+ citizen-facing State PSUs including TGSRTC, Civil Supplies Corp, TGMDC, DISCOMs, SCCL, and TGTDC.',
      te: 'TGSRTC, సివిల్ సప్లైస్, TGMDC, విద్యుత్ సంస్థలు, సింగరేణి & పర్యాటక సంస్థల పర్యవేక్షణ.'
    },
    services: {
      en: ['TGSRTC Bus & Mahalakshmi Free Travel', 'Civil Supplies PDS Operations', 'TGMDC Sand Supply', 'State PSU e-Procurement'],
      te: ['TGSRTC ఉచిత బస్సు', 'రేషన్ పంపిణీ', 'ఇసుక సరఫరా', 'రాష్ట్ర PSU సేవలు']
    },
    helpline: '040-29323530 · 040-69440000 (TGSRTC)',
    portal: 'https://www.telangana.gov.in',
    guides: ['tgsrtc-free-bus', 'rta-driving-licence']
  },
  {
    num: '13',
    id: 'school-education',
    cluster: 'education',
    name: { en: 'School Education Department', te: 'పాఠశాల విద్యా శాఖ' },
    mandate: {
      en: 'Government, Model & KGBV schools, private school mandatory fee disclosure, PSCMS online parent complaints, RTE 25% EWS rules, and SSC Board (BSE).',
      te: 'ప్రభుత్వ, మోడల్ & KGBV పాఠశాలలు, ప్రైవేట్ స్కూల్ ఫీజు నియంత్రణ, PSCMS ఫిర్యాదులు, RTE & SSC బోర్డు.'
    },
    services: {
      en: ['Private School Fee Disclosure', 'PSCMS Parent Complaint Portal', 'RTE 25% Quota & No Capitation', 'Govt / Model / KGBV Schools', 'SSC Duplicate Memo & Corrections'],
      te: ['ప్రైవేట్ స్కూల్ ఫీజు వివరాలు', 'PSCMS ఫిర్యాదు పోర్టల్', 'RTE 25% ఉచిత సీట్లు', 'మోడల్ & KGBV స్కూళ్లు', 'SSC డూప్లికేట్ మెమో']
    },
    helpline: '1800-425-7462 (School Edu) · 040-23237343 (BSE)',
    portal: 'https://schooledu.telangana.gov.in',
    guides: ['private-school-fee-complaints-pscms', 'rte-25-free-seats-no-capitation', 'govt-model-kgbv-schools', 'ssc-10th-duplicate-correction']
  },
  {
    num: '14',
    id: 'higher-education',
    cluster: 'education',
    name: { en: 'Higher Education Department (TGCHE & TGBIE)', te: 'ఉన్నత విద్యా శాఖ (TGCHE & TGBIE)' },
    mandate: {
      en: 'Intermediate Board (TGBIE), DOST online degree admissions, EAPCET/ICET/LAWCET entrance exams, ePASS fee reimbursement, and anti-ragging enforcement.',
      te: 'ఇంటర్మీడియట్ బోర్డు (TGBIE), DOST డిగ్రీ అడ్మిషన్లు, EAPCET/ICET, ePASS ఫీజు రీయింబర్స్‌మెంట్.'
    },
    services: {
      en: ['TGBIE Intermediate Certificates', 'DOST Online Degree Admissions', 'TG EAPCET / ICET / LAWCET', 'Telangana ePASS Scholarships', '24×7 Anti-Ragging'],
      te: ['ఇంటర్మీడియట్ సర్టిఫికెట్లు', 'DOST డిగ్రీ ప్రవేశాలు', 'EAPCET / ICET / LAWCET', 'ePASS స్కాలర్‌షిప్‌లు', 'యాంటీ-ర్యాగింగ్']
    },
    helpline: '040-23120311 (ePASS) · 1800-180-5522 (Anti-Ragging)',
    portal: 'https://tgche.ac.in',
    guides: ['telangana-epass', 'dost-degree-admissions', 'overseas-vidya-nidhi']
  },
  {
    num: '15',
    id: 'sc-development',
    cluster: 'education',
    name: { en: 'Scheduled Castes (SC) Development Department', te: 'షెడ్యూల్డ్ కులాల (SC) అభివృద్ధి శాఖ' },
    mandate: {
      en: 'TGSWREIS Gurukul residential schools, SC hostels, Dr. B.R. Ambedkar Overseas Vidya Nidhi (₹20L), Rajiv Yuva Vikasam, Kalyana Lakshmi, and Civil Rights protection.',
      te: 'TGSWREIS గురుకులాలు, SC హాస్టళ్లు, అంబేద్కర్ విదేశీ విద్యా నిధి (₹20L), రాజీవ్ యువ వికాసం & కళ్యాణ లక్ష్మి.'
    },
    services: {
      en: ['TGSWREIS Gurukul Schools', 'Ambedkar Overseas Grant (₹20L)', 'Rajiv Yuva Vikasam Loans', 'Kalyana Lakshmi (₹1,00,116)', 'Inter-Caste Marriage Grant (₹2.5L)', 'PoA Atrocities Protection'],
      te: ['SC గురుకుల పాఠశాలలు', 'విదేశీ విద్యా నిధి (₹20L)', 'రాజీవ్ యువ వికాసం', 'కళ్యాణ లక్ష్మి', 'కులాంతర వివాహ ప్రోత్సాహం']
    },
    helpline: '14566 (Atrocities 24×7) · 040-23120311 (ePASS)',
    portal: 'https://telanganaepass.cgg.gov.in',
    guides: ['telangana-epass', 'rajiv-yuva-vikasam', 'kalyana-lakshmi']
  },
  {
    num: '16',
    id: 'tribal-welfare',
    cluster: 'education',
    name: { en: 'Tribal Welfare Department (ITDA & TGTWREIS)', te: 'గిరిజన సంక్షేమ శాఖ (ITDA & గురుకులాలు)' },
    mandate: {
      en: 'TGTWREIS Gurukuls & Ashram schools, ITDA agency governance, Girijan Cooperative Corp (GCC), RoFR forest land titles, and Indira Soura Giri solar pumps.',
      te: 'TGTWREIS గురుకులాలు, ITDA సేవలు, గిరిజన సహకార సంస్థ, RoFR పట్టాలు & 100% సబ్సిడీ సోలార్ పంపులు.'
    },
    services: {
      en: ['TGTWREIS Gurukuls & Ashram Schools', 'ITDA Agency Services', 'RoFR Forest Rights Pattas', 'Indira Soura Giri Solar Pumps', 'ST Overseas Vidya Nidhi (₹20L)'],
      te: ['ST గురుకులాలు & ఆశ్రమ పాఠశాలలు', 'ITDA సేవలు', 'RoFR అటవీ హక్కు పట్టాలు', 'సోలార్ పంపు సెట్స్', 'విదేశీ విద్యా నిధి']
    },
    helpline: '040-23317126 · 14566 (Atrocities)',
    portal: 'https://www.telangana.gov.in/departments/tribal-welfare/',
    guides: ['indira-soura-giri-solar-pumps', 'tribal-rofr-podu-pattas-itda', 'overseas-vidya-nidhi', 'rajiv-yuva-vikasam']
  },
  {
    num: '17',
    id: 'bc-welfare',
    cluster: 'education',
    name: { en: 'Backward Classes (BC) Welfare Department', te: 'వెనుకబడిన తరగతుల (BC) సంక్షేమ శాఖ' },
    mandate: {
      en: 'MJPTBCWREIS Gurukuls, BC hostels, BC Study Circles (free UPSC/TGPSC coaching with stipends), Mahatma Jyotiba Phule Overseas Vidya Nidhi, and EBC support.',
      te: 'BC గురుకులాలు, హాస్టళ్లు, BC స్టడీ సర్కిల్స్ (ఉచిత UPSC/TGPSC కోచింగ్), విదేశీ విద్యా నిధి & EBC పథకాలు.'
    },
    services: {
      en: ['MJPTBCWREIS Gurukuls', 'BC Study Circles (₹7k UPSC Stipend)', 'Overseas Vidya Nidhi (₹20L)', 'Rajiv Yuva Vikasam & MBC Loans', 'Kalyana Lakshmi (BC/EBC)'],
      te: ['BC గురుకుల పాఠశాలలు', 'BC స్టడీ సర్కిల్ ఉచిత కోచింగ్', 'విదేశీ విద్యా నిధి (₹20L)', 'రాజీవ్ యువ వికాసం', 'కళ్యాణ లక్ష్మి']
    },
    helpline: '040-23456029 · 040-24651178 (Study Circle)',
    portal: 'https://www.telangana.gov.in/departments/backward-classes-welfare/',
    guides: ['telangana-epass', 'rajiv-yuva-vikasam', 'kalyana-lakshmi']
  },
  {
    num: '18',
    id: 'minorities-welfare',
    cluster: 'education',
    name: { en: 'Minorities Welfare Department', te: 'మైనారిటీ సంక్షేమ శాఖ' },
    mandate: {
      en: 'TMREIS residential schools, Shaadi Mubarak, CM Overseas Scholarship (₹20L), TGMFC/TGCMFC loans, Waqf Board & e-Qazzath marriage certificates, and Haj Committee.',
      te: 'TMREIS గురుకులాలు, షాదీ ముబారక్, విదేశీ స్కాలర్‌షిప్ (₹20L), మైనారిటీ రుణాలు, వక్ఫ్ బోర్డు & ఇ-ఖాజత్.'
    },
    services: {
      en: ['TMREIS Residential Schools', 'Shaadi Mubarak (₹1,00,116)', 'CM Overseas Scholarship (₹20L)', 'TGMFC / Christian Corp Loans', 'Waqf Board & e-Qazzath', 'Minority Study Circle'],
      te: ['TMREIS గురుకులాలు', 'షాదీ ముబారక్', 'విదేశీ స్కాలర్‌షిప్', 'మైనారిటీ రుణాలు', 'వక్ఫ్ & ఇ-ఖాజత్']
    },
    helpline: '040-24752227 · 040-23244500 (TGMFC)',
    portal: 'https://www.telangana.gov.in/departments/minorities-welfare/',
    guides: ['shaadi-mubarak-marriage-grant', 'telangana-epass', 'rajiv-yuva-vikasam']
  },
  {
    num: '19',
    id: 'yatc',
    cluster: 'education',
    name: { en: 'Youth Advancement, Tourism & Culture (YAT&C)', te: 'యువజన, పర్యాటక & సాంస్కృతిక శాఖ' },
    mandate: {
      en: 'Telangana Tourism (Haritha Hotels/tours), Sports Authority (2% Sports Quota & stadium coaching), SETWIN affordable skills, Public Libraries, and Heritage/Artists.',
      te: 'తెలంగాణ టూరిజం, క్రీడా ప్రాధికార సంస్థ (2% స్పోర్ట్స్ కోటా), SETWIN శిక్షణ, పబ్లిక్ లైబ్రరీలు & వారసత్వం.'
    },
    services: {
      en: ['2% Sports Quota Verification', 'SETWIN Low-Cost Skill Courses', 'Free Public & Digital Libraries', 'TGTDC Haritha Hotels & Tours', 'Artist ID & Heritage Museums'],
      te: ['2% స్పోర్ట్స్ కోటా', 'SETWIN నైపుణ్య కోర్సులు', 'ఉచిత పబ్లిక్ లైబ్రరీలు', 'తెలంగాణ టూరిజం', 'కళాకారుల గుర్తింపు']
    },
    helpline: '1800-425-46464 (Tourism) · 040-27536125 (Sports)',
    portal: 'https://tourism.telangana.gov.in',
    guides: ['telangana-tourism-tgtdc', 'artist-id-pension-culture', 'sports-quota-2-percent']
  },
  {
    num: '20',
    id: 'health',
    cluster: 'health',
    name: { en: 'Health, Medical & Family Welfare Department', te: 'వైద్య, ఆరోగ్య & కుటుంబ సంక్షేమ శాఖ' },
    mandate: {
      en: 'Rajiv Aarogyasri ₹10 Lakh cashless care, Basti/Palle Dawakhanas, 108/104/102 Amma Vodi services, T-Diagnostics, Drug Control (DCA), Food Safety (FSSAI), and AYUSH.',
      te: 'రాజీవ్ ఆరోగ్యశ్రీ ₹10 లక్షలు, బస్తీ/పల్లె దవాఖానాలు, 108/104/102 అమ్మ ఒడి, డ్రగ్ కంట్రోల్ & ఆహార భద్రత.'
    },
    services: {
      en: ['Rajiv Aarogyasri (₹10L Cashless)', 'Basti & Palle Dawakhanas', '108 Ambulance & 102 Amma Vodi', 'Free T-Diagnostics & Blood Banks', 'Drug Quality (DCA) & Food Safety (FSSAI)'],
      te: ['రాజీవ్ ఆరోగ్యశ్రీ (₹10L)', 'బస్తీ & పల్లె దవాఖానాలు', '108 & 102 అమ్మ ఒడి', 'ఉచిత పరీక్షలు & బ్లడ్ బ్యాంక్', 'డ్రగ్ & ఫుడ్ సేఫ్టీ ఫిర్యాదులు']
    },
    helpline: '104 (Health/Aarogyasri) · 108 (Ambulance) · 102 (Maternal)',
    portal: 'https://health.telangana.gov.in',
    guides: ['rajiv-aarogyasri', 'basti-palle-dawakhanas-diagnostics', 'emergency-108-102-ambulances', 'fssai-food-business-licence', 'food-adulteration-complaints', 'drug-quality-dca']
  },
  {
    num: '21',
    id: 'wcdsc',
    cluster: 'health',
    name: { en: 'Women, Children, Disabled & Senior Citizens (WCD&SC)', te: 'మహిళా, శిశు, దివ్యాంగ & వృద్ధుల సంక్షేమ శాఖ' },
    mandate: {
      en: 'Anganwadi/Arogya Lakshmi nutrition, Sakhi One Stop Centres, Domestic Violence Protection Officers, SADAREM/UDID disability IDs, CARA adoption, and Senior Citizen Maintenance Tribunals.',
      te: 'అంగన్‌వాడీ/ఆరోగ్య లక్ష్మి, సఖి కేంద్రాలు, గృహ హింస రక్షణ, సదరం/UDID దివ్యాంగ కార్డులు & వృద్ధుల ట్రిబ్యునల్.'
    },
    services: {
      en: ['SADAREM & UDID Disability Card', 'Senior Citizens Maintenance Tribunal', 'Sakhi Centres & Domestic Violence Help', 'Anganwadi & Arogya Lakshmi', 'CARA Legal Adoption & 1098 Childline'],
      te: ['సదరం & UDID దివ్యాంగ కార్డు', 'వృద్ధుల పోషణ ట్రిబ్యునల్', 'సఖి కేంద్రాలు', 'అంగన్‌వాడీ & ఆరోగ్య లక్ష్మి', 'చట్టబద్ధ దత్తత & 1098']
    },
    helpline: '181 (Women) · 1098 (Childline) · 14567 (Elderline)',
    portal: 'https://wdcw.tg.nic.in',
    guides: ['cheyutha-pension', 'sadarem-disability-certificate', 'national-udid-card-telangana', 'senior-citizen-maintenance-tribunal', 'arogya-lakshmi-anganwadi-mch', 'cara-legal-child-adoption']
  },
  {
    num: '22',
    id: 'civil-supplies',
    cluster: 'health',
    name: { en: 'Consumer Affairs, Food & Civil Supplies', te: 'వినియోగదారుల వ్యవహారాలు & పౌర సరఫరాల శాఖ' },
    mandate: {
      en: 'White Ration Cards (Food Security Cards), 6kg free fine rice, ONORC portability, Legal Metrology (weights/MRP enforcement), and Consumer Disputes Commissions.',
      te: 'తెల్ల రేషన్ కార్డులు (FSC), 6 కిలోల ఉచిత సన్న బియ్యం, లీగల్ మెట్రాలజీ (MRP/తూకం) & వినియోగదారుల కోర్టులు.'
    },
    services: {
      en: ['White Ration Card (FSC) & ONORC', '6 kg Free Fine Rice (PDS)', 'Legal Metrology MRP/Weight Complaints', 'District & State Consumer Courts', 'e-Jagriti / e-Daakhil Online Filing'],
      te: ['తెల్ల రేషన్ కార్డు & ONORC', 'ఉచిత సన్న బియ్యం', 'MRP/తూకం ఫిర్యాదులు', 'వినియోగదారుల ఫోరం', 'ఆన్‌లైన్ వినియోగదారు ఫిర్యాదు']
    },
    helpline: '1967 (PDS Ration) · 1915 (Consumer) · 1800-425-00333',
    portal: 'https://civilsupplies.telangana.gov.in',
    guides: ['white-ration-card', 'consumer-rights-telangana', 'legal-metrology-mrp-weights']
  },
  {
    num: '23',
    id: 'agriculture',
    cluster: 'health',
    name: { en: 'Agriculture & Co-operation Department', te: 'వ్యవసాయ & సహకార శాఖ' },
    mandate: {
      en: 'Rythu Bharosa (₹12k/acre), Indiramma Atma Bharosa (landless agri labour), Rythu Bima (₹5L insurance), Rythu Vedikas, Soil Health Cards, Rythu Bazars, and Cooperative Societies.',
      te: 'రైతు భరోసా (₹12,000/ఎకరం), ఆత్మీయ భరోసా, రైతు బీమా (₹5L), రైతు వేదికలు, రైతు బజార్లు & సహకార సంఘాలు.'
    },
    services: {
      en: ['Rythu Bharosa (₹12k/acre/yr)', 'Indiramma Atma Bharosa (₹12k)', 'Rythu Bima (₹5L Life Cover)', 'Soil Health Cards & Seed Complaints', 'Rythu Bazars & e-NAM', 'Cooperative / MACS Registration'],
      te: ['రైతు భరోసా (₹12 వేలు)', 'ఆత్మీయ భరోసా', 'రైతు బీమా (₹5 లక్షలు)', 'భూసార పరీక్షలు & విత్తన ఫిర్యాదులు', 'రైతు బజార్లు', 'సహకార సంఘాల నమోదు']
    },
    helpline: '1800-180-1551 (Kisan Call) · 040-23383520',
    portal: 'https://agri.telangana.gov.in',
    guides: ['rythu-bharosa', 'indiramma-atma-bharosa', 'rythu-bima-insurance', 'msp-paddy-500-bonus', 'drip-micro-irrigation-tgmip', 'cooperative-macs-society-registration']
  },
  {
    num: '24',
    id: 'animal-husbandry',
    cluster: 'health',
    name: { en: 'Animal Husbandry, Dairy Development & Fisheries', te: 'పశుసంవర్ధక, పాడి & మత్స్య శాఖ' },
    mandate: {
      en: '1962 Mobile Veterinary Clinics, free livestock vaccination & ear-tag insurance, Vijaya Dairy (₹4/L cooperative incentive), and Fishermen Cooperative ₹5L accident cover.',
      te: '1962 మొబైల్ వెటర్నరీ క్లినిక్, పశువుల టీకాలు & బీమా, విజయ డెయిరీ ప్రోత్సాహకం & మత్స్యకారుల ₹5L బీమా.'
    },
    services: {
      en: ['1962 Doorstep Mobile Vet Clinic', 'Free Livestock Vaccination & Insurance', 'Vijaya Dairy ₹4/L Incentive', 'Free Fish Seed & ₹5L Fisher Insurance'],
      te: ['1962 ఉచిత పశువైద్య అంబులెన్స్', 'పశువుల టీకాలు & బీమా', 'విజయ డెయిరీ ₹4/లీ ప్రోత్సాహకం', 'మత్స్యకారుల ₹5L బీమా']
    },
    helpline: '1962 (24×7 Mobile Vet) · 040-23305403',
    portal: 'https://vahd.telangana.gov.in',
    guides: ['mobile-vet-clinic-1962', 'vijaya-dairy-milk-incentive', 'fisheries-welfare-insurance']
  },
  {
    num: '25',
    id: 'home',
    cluster: 'safety',
    name: { en: 'Home Department (Telangana Police & Fire Services)', te: 'హోం శాఖ (తెలంగాణ పోలీస్ & అగ్నిమాపక సేవలు)' },
    mandate: {
      en: 'FIR/Zero FIR, Hawk Eye & T-Safe safety apps, SHE Teams & Bharosa Centres, Cyber Security Bureau (1930), Tenant/Passport verification, Lost Document reports, and Fire NOCs.',
      te: 'FIR/జీరో FIR, హాక్ ఐ & T-Safe, షీ టీమ్స్ & భరోసా, 1930 సైబర్ బ్యూరో, అద్దెదారు వెరిఫికేషన్ & ఫైర్ NOC.'
    },
    services: {
      en: ['FIR & Zero FIR (Any Station)', 'Cyber Crime 1930 & CEIR Phone Block', 'SHE Teams, Bharosa & T-Safe', 'Tenant & Passport Verification', 'Lost Document Report (MeeSeva)', 'Fire Services Building NOC'],
      te: ['FIR & జీరో FIR', '1930 సైబర్ ఫిర్యాదు & ఫోన్ బ్లాక్', 'షీ టీమ్స్, భరోసా & T-Safe', 'అద్దెదారు & పాస్‌పోర్ట్ వెరిఫికేషన్', 'పోయిన పత్రాల నివేదిక', 'ఫైర్ NOC']
    },
    helpline: '112 / 100 (Police) · 101 (Fire) · 1930 (Cyber)',
    portal: 'https://www.tspolice.gov.in',
    guides: ['police-fir-zero-fir', 'zero-fir-rights', 'tenant-domestic-help-police-verification', 'police-event-loudspeaker-permit', 'anti-corruption-acb-1064', 'cyber-fraud-1930', 'she-teams-harassment', 'building-fire-noc']
  },
  {
    num: '26',
    id: 'law',
    cluster: 'safety',
    name: { en: 'Law Department (TSLSA, Lok Adalat & Ombudsmen)', te: 'న్యాయ శాఖ (ఉచిత న్యాయ సహాయం, లోక్ అదాలత్)' },
    mandate: {
      en: 'Free Legal Aid via TSLSA (women, SC/ST, children, income ≤₹3L), Lok Adalat binding zero-fee settlements, Notaries, Telangana Lokayukta, and Human Rights Commission (TSHRC).',
      te: 'TSLSA ఉచిత న్యాయ సహాయం, లోక్ అదాలత్ రాజీ పరిష్కారాలు, నోటరీ, తెలంగాణ లోకాయుక్త & మానవ హక్కుల కమిషన్.'
    },
    services: {
      en: ['TSLSA Free Lawyer (15100)', 'Lok Adalat Zero-Fee Settlement', 'Permanent Lok Adalat (Utilities)', 'Lokayukta Anti-Corruption', 'TSHRC Human Rights Complaints'],
      te: ['TSLSA ఉచిత న్యాయవాది (15100)', 'లోక్ అదాలత్ పరిష్కారం', 'లోకాయుక్త ఫిర్యాదు', 'మానవ హక్కుల కమిషన్']
    },
    helpline: '15100 (Free Legal Aid) · 040-23232877 (Lokayukta)',
    portal: 'https://tslsa.telangana.gov.in',
    guides: ['tslsa-free-legal-aid-15100', 'lok-adalat-permanent-lok-adalat', 'telangana-lokayukta-complaints', 'telangana-human-rights-tshrc', 'rti-telangana']
  },
  {
    num: '27',
    id: 'transport',
    cluster: 'safety',
    name: { en: 'Transport Department (RTA, TGSRTC & Hyderabad Metro)', te: 'రవాణా శాఖ (RTA, TGSRTC & హైదరాబాద్ మెట్రో)' },
    mandate: {
      en: 'Sarathi/Vahan Driving Licences & Vehicle Registration (RC), High Security Number Plates (HSRP), RTA m-Wallet, E-Challans, TGSRTC Mahalakshmi free bus, and Metro.',
      te: 'డ్రైవింగ్ లైసెన్స్ & వాహన రిజిస్ట్రేషన్ (RC), HSRP నంబర్ ప్లేట్లు, ఈ-చలాన్, TGSRTC ఉచిత బస్సు & మెట్రో.'
    },
    services: {
      en: ['Driving Licence (LLR / DL)', 'Vehicle RC & Ownership Transfer', 'HSRP Number Plates', 'Traffic E-Challan Payment', 'TGSRTC Free Bus & Passes', 'Hyderabad Metro Rail'],
      te: ['డ్రైవింగ్ లైసెన్స్ (LLR / DL)', 'వాహన RC & బదిలీ', 'HSRP నంబర్ ప్లేట్', 'ట్రాఫిక్ ఈ-చలాన్', 'TGSRTC ఉచిత బస్సు', 'హైదరాబాద్ మెట్రో']
    },
    helpline: '040-69440000 (TGSRTC) · 040-23332555 (Metro)',
    portal: 'https://www.tgtransport.net',
    guides: ['learners-licence-llr', 'rta-driving-licence', 'new-vehicle-rc-renewal', 'vehicle-rc-transfer', 'vehicle-hypothecation-removal', 'vehicle-interstate-noc', 'hsrp-number-plates', 'traffic-e-challan', 'ev-road-tax-exemption', 'tgsrtc-free-bus', 'hyderabad-metro']
  },
  {
    num: '28',
    id: 'roads-buildings',
    cluster: 'safety',
    name: { en: 'Roads & Buildings (R&B) Department', te: 'రోడ్లు & భవనాల శాఖ (R&B)' },
    mandate: {
      en: 'State Highways & Major District Roads maintenance, T-RACSHA pothole & road-damage reporting app, highway Right-of-Way (RoW) permissions, and public buildings.',
      te: 'రాష్ట్ర రహదారులు & జిల్లా రోడ్ల నిర్వహణ, T-RACSHA గుంతల ఫిర్యాదు యాప్, హైవే RoW అనుమతులు.'
    },
    services: {
      en: ['T-RACSHA Pothole & Road Reporting', 'Highway Commercial Access NOC', 'Telecom OFC Right-of-Way', 'Government Inspection Bungalows'],
      te: ['T-RACSHA రోడ్డు ఫిర్యాదు యాప్', 'హైవే యాక్సెస్ NOC', 'టెలికాం RoW అనుమతులు']
    },
    helpline: 'T-RACSHA App · www.telangana.gov.in/departments/roads-and-buildings/',
    portal: 'https://www.telangana.gov.in/departments/roads-and-buildings/',
    guides: ['road-damage-tracsha']
  },
  {
    num: '29',
    id: 'environment-forests',
    cluster: 'safety',
    name: { en: 'Environment, Forest, Science & Technology (TGPCB)', te: 'పర్యావరణం, అటవీ & కాలుష్య నియంత్రణ (TGPCB)' },
    mandate: {
      en: 'TGPCB air/water/noise pollution complaints (Janavani), WALTA tree-felling permissions, Vanamahotsavam free saplings, wildlife/snake rescue, and eco-tourism parks.',
      te: 'TGPCB కాలుష్య ఫిర్యాదులు (జనవాణి), WALTA చెట్ల నరికివేత అనుమతి, ఉచిత మొక్కలు, వన్యప్రాణి రక్షణ & ఎకో-టూరిజం.'
    },
    services: {
      en: ['TGPCB Pollution Complaints (10741)', 'WALTA Tree-Felling Permission', 'Vanamahotsavam Free Saplings', 'Wildlife & Snake Rescue (1926)', 'Eco-Tourism & Tiger Reserves'],
      te: ['కాలుష్య ఫిర్యాదులు (10741)', 'WALTA చెట్ల అనుమతి', 'ఉచిత మొక్కల పంపిణీ', 'వన్యప్రాణి రక్షణ (1926)', 'ఎకో-టూరిజం']
    },
    helpline: '10741 (Pollution) · 1926 (Forest) · 1800-425-5364 (Wildlife)',
    portal: 'https://tspcb.cgg.gov.in',
    guides: ['tgpcb-pollution-complaints', 'tree-felling-permission-saplings', 'wildlife-snake-rescue-1926']
  },
  {
    num: '30',
    id: 'irrigation',
    cluster: 'safety',
    name: { en: 'Irrigation & CAD (incl. Ground Water Department)', te: 'నీటిపారుదల & భూగర్భ జల శాఖ (I&CAD)' },
    mandate: {
      en: 'Mandatory WALTA Act borewell drilling permissions (via MeeSeva), 250m drinking water spacing rules, canal & tank irrigation (TWRIS), and water body protection.',
      te: 'మీసేవ ద్వారా WALTA బోర్‌వెల్ అనుమతులు, 250 మీటర్ల దూర నిబంధన, కాలువ & చెరువుల నీటిపారుదల (TWRIS).'
    },
    services: {
      en: ['WALTA Borewell Permission (Form 2/3)', 'Groundwater Level & Over-Exploited Zones', 'Canal & Reservoir Water Data (TWRIS)', 'Tank Restoration & Protection'],
      te: ['WALTA బోర్‌వెల్ అనుమతి', 'భూగర్భ జల వివరాలు', 'కాలువ & రిజర్వాయర్ డేటా', 'చెరువుల రక్షణ']
    },
    helpline: '1100 (MeeSeva WALTA) · irrigation.telangana.gov.in',
    portal: 'https://irrigation.telangana.gov.in',
    guides: ['walta-borewell-permission']
  }
];
