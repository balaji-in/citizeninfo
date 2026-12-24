// 16 Citizen-Lifecycle Categories modeled 3 levels deep on Citizens Information Ireland
// Dynamically includes all 30 Department Research Catalog additions & dedicated Opportunities & Funding category

import { DEPT_NEW_GUIDES, OPPORTUNITY_SECTORS } from './dept-catalog-compiled.js';

export const CATEGORIES = [
  {
    id: 'housing-property',
    icon: 'housing',
    title: { en: 'Housing, Renting & Property', te: 'గృహ నిర్మాణం, అద్దె & ఆస్తి' },
    desc: {
      en: 'Individual pages for Tenant Rights, Rental Stamp Duty, RWAs, TG RERA, Indiramma Indlu, TGHB Flats, Property Tax, TG-bPASS Permits, LRS, and HYDRAA FTL Checks.',
      te: 'అద్దెదారుల హక్కులు, అద్దె స్టాంప్ డ్యూటీ, RWA, TG RERA, ఇందిరమ్మ ఇళ్లు, TGHB, ఆస్తి పన్ను, TG-bPASS, LRS & HYDRAA కోసం ప్రత్యేక పేజీలు.'
    },
    subcategories: [
      {
        id: 'renting-a-home',
        title: { en: 'Renting & Tenant Rights', te: 'అద్దెదారుల హక్కులు & అద్దె ఒప్పందం' },
        desc: { en: 'Eviction protections, security deposits, and Telangana lease stamp duty rules.', te: 'అద్దెదారు రక్షణ, డిపాజిట్లు & అద్దె ఒప్పందం స్టాంప్ డ్యూటీ.' },
        guides: ['tenant-rights-renting', 'rental-agreements-stamp-duty']
      },
      {
        id: 'apartments-rwa-housing',
        title: { en: 'RWAs, TG RERA & Public Housing', te: 'RWA, TG RERA & ప్రభుత్వ గృహాలు' },
        desc: { en: 'Registering an RWA, filing TG RERA complaints, Indiramma Indlu grants, and TGHB / Rajiv Swagruha flats.', te: 'RWA నమోదు, బిల్డర్లపై TG RERA ఫిర్యాదులు, ఇందిరమ్మ ఇళ్లు & TGHB ఫ్లాట్లు.' },
        guides: ['rwa-resident-welfare', 'tg-rera-builder-complaints', 'indiramma-indlu', 'tghb-rajiv-swagruha-housing']
      },
      {
        id: 'property-tax-permits-lrs',
        title: { en: 'Property Tax, Building Permits, LRS & HYDRAA', te: 'ఆస్తి పన్ను, భవన అనుమతులు, LRS & HYDRAA' },
        desc: { en: 'Four separate guides for GHMC/CDMA Property Tax, TG-bPASS construction permits, LRS regularisation, and HYDRAA lake FTL checks.', te: 'ఆస్తి పన్ను, TG-bPASS అనుమతులు, LRS మరియు HYDRAA చెరువు FTL తనిఖీ కోసం నాలుగు ప్రత్యేక మార్గదర్శకాలు.' },
        guides: ['property-tax-ghmc', 'tgbpass-building-permits', 'lrs-layout-regularisation', 'hydraa-lake-ftl-buffer-check']
      }
    ]
  },
  {
    id: 'transport-driving',
    icon: 'transport',
    title: { en: 'Transport, Driving & Roads', te: 'రవాణా, డ్రైవింగ్ & రోడ్లు' },
    desc: {
      en: 'Separate guides for LLR, Permanent DL, DL Renewal, IDP, New RC, Ownership Transfer, Hypothecation Removal, Inter-State NOC, Duplicate RC, HSRP, EV Tax Waiver, E-Challan, TGSRTC, Metro & Roads.',
      te: 'LLR, పర్మనెంట్ DL, DL రెన్యువల్, IDP, కొత్త RC, RC బదిలీ, హైపోతికేషన్ తొలగింపు, ఇంటర్-స్టేట్ NOC, డూప్లికేట్ RC, HSRP, EV, ఈ-చలాన్, TGSRTC, మెట్రో & రోడ్లు.'
    },
    subcategories: [
      {
        id: 'driving-licences',
        title: { en: 'Driving Licences (LLR, Permanent DL, Renewal & IDP)', te: 'డ్రైవింగ్ లైసెన్సులు (LLR, DL, రెన్యువల్ & IDP)' },
        desc: { en: 'Four separate pages covering Learner’s Licence, Permanent DL track test, DL Renewal/Duplicate, and International Driving Permits.', te: 'లెర్నర్ లైసెన్స్, పర్మనెంట్ DL ట్రాక్ టెస్ట్, DL రెన్యువల్/డూప్లికేట్ & ఇంటర్నేషనల్ పర్మిట్ (IDP).' },
        guides: ['learners-licence-llr', 'rta-driving-licence', 'dl-renewal-address-duplicate', 'international-driving-permit-idp']
      },
      {
        id: 'vehicles-rc-fines',
        title: { en: 'Vehicle RC, Transfer, Hypothecation, HSRP, EV & Fines', te: 'వాహన RC, బదిలీ, హైపోతికేషన్, HSRP, EV & చలాన్లు' },
        desc: { en: 'Individual guides for New/15-Yr RC, Used Vehicle Transfer (Form 29/30), Bank Loan HP Removal (Form 35), Inter-State NOC (Form 28), Duplicate RC, HSRP, EV Waiver & E-Challan.', te: 'కొత్త/15 ఏళ్ల RC, వాహన బదిలీ (ఫారమ్ 29/30), హైపోతికేషన్ తొలగింపు (ఫారమ్ 35), NOC, డూప్లికేట్ RC, HSRP, EV & ఈ-చలాన్.' },
        guides: ['new-vehicle-rc-renewal', 'vehicle-rc-transfer', 'vehicle-hypothecation-removal', 'vehicle-interstate-noc', 'duplicate-rc-certificate', 'hsrp-number-plates', 'ev-road-tax-exemption', 'traffic-e-challan']
      },
      {
        id: 'public-transport-roads',
        title: { en: 'Public Transport & Road Maintenance', te: 'ప్రజా రవాణా & రోడ్డు నిర్వహణ' },
        desc: { en: 'Mahalakshmi free bus travel, TGSRTC student/commuter passes, Hyderabad Metro ticketing, and reporting potholes.', te: 'మహాలక్ష్మి ఉచిత బస్సు, TGSRTC విద్యార్థి/నెలవారీ పాసులు, హైదరాబాద్ మెట్రో & రోడ్డు గుంతల ఫిర్యాదు.' },
        guides: ['tgsrtc-free-bus', 'tgsrtc-student-commuter-passes', 'hyderabad-metro', 'road-damage-tracsha']
      }
    ]
  },
  {
    id: 'business-commerce',
    icon: 'business',
    title: { en: 'Business, Startups & Licensing', te: 'వ్యాపారం, స్టార్టప్‌లు & లైసెన్సులు' },
    desc: {
      en: 'Dedicated pages for Sole Proprietorship, Partnership Firm, LLP/Pvt Ltd, Free Udyam MSME, Shops Act, GST, Professional Tax, TG-iPASS, Trade Licence, FSSAI, and Building Fire NOC.',
      te: 'సోల్ ప్రొప్రైటర్‌షిప్, పార్ట్‌నర్‌షిప్, LLP/కంపెనీ, ఉచిత ఉద్యమ్, షాప్స్ యాక్ట్, GST, ప్రొఫెషనల్ ట్యాక్స్, TG-iPASS, ట్రేడ్ లైసెన్స్, FSSAI & ఫైర్ NOC.'
    },
    subcategories: [
      {
        id: 'starting-a-business',
        title: { en: 'Business Structures & MSME Udyam', te: 'వ్యాపార సంస్థ నమోదు & MSME ఉద్యమ్' },
        desc: { en: 'Separate guides for Sole Proprietorship, Partnership Firms (IGRS), LLP/Private Limited (MCA), and free MSME Udyam.', te: 'సోల్ ప్రొప్రైటర్‌షిప్, పార్ట్‌నర్‌షిప్ ఫర్మ్, LLP/ప్రైవేట్ లిమిటెడ్ కంపెనీ & ఉచిత MSME ఉద్యమ్.' },
        guides: ['sole-proprietorship-setup', 'partnership-firm-igrs', 'llp-private-limited-mca', 'msme-udyam-registration']
      },
      {
        id: 'tax-labour-clearances',
        title: { en: 'Shops Act, GST, Professional Tax & TG-iPASS', te: 'షాప్స్ యాక్ట్, GST, ప్రొఫెషనల్ ట్యాక్స్ & TG-iPASS' },
        desc: { en: 'Shops & Establishments registration, GST rules, Professional Tax (PTRC/PTEC), and TG-iPASS industrial approvals.', te: 'షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్, GST, ప్రొఫెషనల్ ట్యాక్స్ (PTRC/PTEC) & TG-iPASS అనుమతులు.' },
        guides: ['shops-establishments-licence', 'gst-registration-telangana', 'professional-tax-ptrc-ptec', 'tg-ipass-industrial-clearances']
      },
      {
        id: 'sector-licences',
        title: { en: 'Trade, Food (FSSAI) & Building Fire Licences', te: 'ట్రేడ్, ఆహార (FSSAI) & ఫైర్ లైసెన్సులు' },
        desc: { en: 'GHMC/Municipal Trade Licence, FSSAI food business licensing, and Building Fire Safety NOCs.', te: 'మున్సిపల్ ట్రేడ్ లైసెన్స్, ఆహార వ్యాపార FSSAI & భవన ఫైర్ NOC.' },
        guides: ['municipal-trade-licence', 'fssai-food-business-licence', 'building-fire-noc']
      }
    ]
  },
  {
    id: 'education-schools',
    icon: 'schools',
    title: { en: 'Schools, Colleges & Scholarships', te: 'పాఠశాలలు, కాలేజీలు & స్కాలర్‌షిప్‌లు' },
    desc: {
      en: 'Individual pages for Private School Fees, RTE Rights, Gurukuls, Govt/Model/KGBV Schools, SSC Memos, TGBIE Inter Certs, DOST, ePASS, ₹20L Overseas Grants, and Study Circles.',
      te: 'ప్రైవేట్ స్కూల్ ఫీజులు, RTE హక్కులు, గురుకులాలు, ప్రభుత్వ/మోడల్ స్కూళ్లు, SSC/ఇంటర్ పత్రాలు, DOST, ePASS, విదేశీ విద్యా నిధి & స్టడీ సర్కిల్స్.'
    },
    subcategories: [
      {
        id: 'schools-admissions',
        title: { en: 'Schools, Fees, RTE & Gurukul Admissions', te: 'పాఠశాలలు, ఫీజులు, RTE & గురుకుల ప్రవేశాలు' },
        desc: { en: 'Private school fee complaints (PSCMS), RTE no-capitation/TC rights, Gurukul TG-CET admissions, and Govt/Model/KGBV schools.', te: 'ప్రైవేట్ స్కూల్ ఫీజు ఫిర్యాదులు, RTE హక్కులు, గురుకులాలు & ప్రభుత్వ/మోడల్/KGBV స్కూళ్లు.' },
        guides: ['private-school-fee-complaints-pscms', 'rte-25-free-seats-no-capitation', 'gurukul-schools-tg-cet', 'govt-model-kgbv-schools']
      },
      {
        id: 'board-certificates',
        title: { en: 'SSC (10th) & Intermediate (TGBIE) Certificates', te: 'SSC (10వ తరగతి) & ఇంటర్మీడియట్ (TGBIE) పత్రాలు' },
        desc: { en: 'Separate guides for BSE Telangana SSC duplicate memos/corrections and TGBIE Intermediate duplicates/transcripts.', te: 'SSC డూప్లికేట్ మెమో/సవరణలు మరియు ఇంటర్మీడియట్ (TGBIE) పత్రాలు & ట్రాన్స్‌క్రిప్ట్‌లు.' },
        guides: ['ssc-10th-duplicate-correction', 'intermediate-tgbie-certificates']
      },
      {
        id: 'colleges-scholarships',
        title: { en: 'DOST, ePASS, Overseas Grants & Study Circles', te: 'DOST, ePASS, విదేశీ విద్యా నిధి & స్టడీ సర్కిల్స్' },
        desc: { en: 'DOST online degree admissions, ePASS fee reimbursement, ₹20L Overseas Vidya Nidhi, and free UPSC/TGPSC Study Circles.', te: 'DOST డిగ్రీ అడ్మిషన్లు, ePASS స్కాలర్‌షిప్‌లు, ₹20L విదేశీ విద్యా నిధి & ఉచిత UPSC/TGPSC కోచింగ్.' },
        guides: ['dost-degree-admissions', 'telangana-epass', 'overseas-vidya-nidhi', 'bc-sc-minority-study-circles']
      }
    ]
  },
  {
    id: 'social-welfare',
    icon: 'welfare',
    title: { en: 'Welfare, Pensions & Guarantees', te: 'సంక్షేమం, పెన్షన్లు & గ్యారెంటీలు' },
    desc: {
      en: 'Dedicated guides for Gruha Jyothi, Mahalakshmi LPG & Bus, White Ration Card, Nethanna Bima & Bharosa, SHG Loans, Minority Mahila Grant, Cheyutha Pensions, SADAREM, UDID & Senior Rights.',
      te: 'గృహ జ్యోతి, మహాలక్ష్మి, తెల్ల రేషన్ కార్డు, నేతన్న బీమా & భరోసా, SHG రుణాలు, మైనారిటీ గ్రాంట్, చేయూత, సదరం, UDID & వృద్ధుల హక్కులు.'
    },
    subcategories: [
      {
        id: 'six-guarantees',
        title: { en: 'Gruha Jyothi & Mahalakshmi Guarantees', te: 'గృహ జ్యోతి & మహాలక్ష్మి గ్యారెంటీలు' },
        desc: { en: '₹0 power up to 200 units, ₹500 LPG cylinder DBT subsidy, and free TGSRTC bus travel.', te: '200 యూనిట్ల ఉచిత విద్యుత్, ₹500 గ్యాస్ సబ్సిడీ & ఉచిత బస్సు ప్రయాణం.' },
        guides: ['gruha-jyothi', 'mahalakshmi-lpg', 'tgsrtc-free-bus']
      },
      {
        id: 'food-weavers-women',
        title: { en: 'Ration Card, Handlooms & Women Welfare Grants', te: 'రేషన్ కార్డు, చేనేత & మహిళా సంక్షేమ పథకాలు' },
        desc: { en: 'White Ration Card, Nethanna Bima ₹5L, Nethanna Bharosa ₹18k, Indira Mahila Shakti SHG loans, and Minority Mahila Grant.', te: 'తెల్ల రేషన్ కార్డు, నేతన్న బీమా, నేతన్న భరోసా, ఇందిర మహిళా శక్తి & మైనారిటీ మహిళా గ్రాంట్.' },
        guides: ['white-ration-card', 'nethanna-bima-insurance', 'nethanna-bharosa-thrift', 'indira-mahila-shakti-shg', 'indiramma-minority-mahila-yojana']
      },
      {
        id: 'pensions-seniors-disability',
        title: { en: 'Cheyutha Pensions, SADAREM, UDID & Senior Rights', te: 'చేయూత పెన్షన్లు, సదరం, UDID & వృద్ధుల హక్కులు' },
        desc: { en: 'Four separate pages for Cheyutha pensions, SADAREM Medical Board certificates, National UDID cards, and Senior Maintenance Tribunals.', te: 'చేయూత పెన్షన్లు, సదరం సర్టిఫికెట్, జాతీయ UDID కార్డు & వృద్ధుల పోషణ ట్రిబ్యునల్.' },
        guides: ['cheyutha-pension', 'sadarem-disability-certificate', 'national-udid-card-telangana', 'senior-citizen-maintenance-tribunal']
      }
    ]
  },
  {
    id: 'health',
    icon: 'health',
    title: { en: 'Health, Food & Medicine Safety', te: 'ఆరోగ్యం, ఆహార & మందుల భద్రత' },
    desc: {
      en: 'Dedicated pages for Rajiv Aarogyasri, CMRF, NEHS/JHS, Pensioner Digital Life Certs, Basti Dawakhanas, 108/102 Ambulances, e-RaktKosh Blood Banks, FSSAI, and Drug Control.',
      te: 'రాజీవ్ ఆరోగ్యశ్రీ, CMRF, NEHS/JHS, డిజిటల్ లైఫ్ సర్టిఫికెట్, బస్తీ దవాఖానాలు, 108/102, e-RaktKosh, ఆహార భద్రత & DCA.'
    },
    subcategories: [
      {
        id: 'cashless-hospitals',
        title: { en: 'Cashless Care, CMRF, Employee Health & Pensioners', te: 'నగదు రహిత వైద్యం, CMRF, EHS & పెన్షనర్లు' },
        desc: { en: '₹10L Rajiv Aarogyasri, CM Relief Fund medical reimbursement/LOC, NEHS/JHS cashless cards, and Jeevan Pramaan Digital Life Certs.', te: 'రాజీవ్ ఆరోగ్యశ్రీ, సీఎం రిలీఫ్ ఫండ్, ఉద్యోగుల EHS/JHS & పెన్షనర్ డిజిటల్ లైఫ్ సర్టిఫికెట్.' },
        guides: ['rajiv-aarogyasri', 'cm-relief-fund-cmrf', 'employees-health-scheme-nehs', 'pensioner-digital-life-certificate']
      },
      {
        id: 'clinics-ambulances-blood',
        title: { en: 'Free Clinics, 108/102 Ambulances & Blood Banks', te: 'ఉచిత దవాఖానాలు, 108/102 అంబులెన్స్ & బ్లడ్ బ్యాంకులు' },
        desc: { en: 'Basti/Palle Dawakhanas & T-Diagnostics, 108 Trauma & 102 Amma Vodi ambulances, and live blood stock via e-RaktKosh.', te: 'బస్తీ/పల్లె దవాఖానాలు & T-Diagnostics, 108/102 అంబులెన్సులు & e-RaktKosh బ్లడ్ బ్యాంక్.' },
        guides: ['basti-palle-dawakhanas-diagnostics', 'emergency-108-102-ambulances', 'blood-banks-eraktkosh']
      },
      {
        id: 'food-medicine-safety',
        title: { en: 'Food Safety (FSSAI) & Medicine Quality (DCA)', te: 'ఆహార భద్రత (FSSAI) & మందుల నాణ్యత (DCA)' },
        desc: { en: 'Separate guides for FSSAI business licensing, consumer food adulteration complaints, and TG DCA fake/overpriced medicine reports.', te: 'FSSAI లైసెన్స్, కల్తీ ఆహారం & హోటల్ ఫిర్యాదులు మరియు నకిలీ మందులపై DCA ఫిర్యాదులు.' },
        guides: ['fssai-food-business-licence', 'food-adulteration-complaints', 'drug-quality-dca']
      }
    ]
  },
  {
    id: 'certificates-identity',
    icon: 'certificates',
    title: { en: 'Certificates, Birth, Death & Identity', te: 'ధృవపత్రాలు, జనన-మరణాలు & గుర్తింపు' },
    desc: {
      en: '18 individual pages for Caste, Income, EWS, OBC NCL, Residence, No-Earning, Gap, Agri Income, MeeSeva, Birth, Death, Family Member, Succession, Virasath, e-Gazette, Passport, PCC & Lost Docs.',
      te: 'కులం, ఆదాయం, EWS, OBC, నివాసం, గ్యాప్, మీసేవ, జననం, మరణం, ఫ్యామిలీ మెంబర్, వారసత్వం, విరాసత్, ఇ-గెజిట్, పాస్‌పోర్ట్, PCC & పోయిన పత్రాల కోసం 18 ప్రత్యేక పేజీలు.'
    },
    subcategories: [
      {
        id: 'caste-income-ews',
        title: { en: 'Caste, Income, EWS & Central OBC Certificates', te: 'కుల, ఆదాయ, EWS & సెంట్రల్ OBC ధృవపత్రాలు' },
        desc: { en: 'Four dedicated guides for Community/Caste, Annual Income, 10% EWS, and Central OBC Non-Creamy Layer certificates.', te: 'కుల, వార్షిక ఆదాయ, 10% EWS మరియు సెంట్రల్ OBC నాన్-క్రీమీ లేయర్ ధృవపత్రాలు.' },
        guides: ['community-caste-certificate', 'income-certificate-meeseva', 'ews-10-percent-certificate', 'obc-non-creamy-layer-certificate']
      },
      {
        id: 'revenue-certificates',
        title: { en: 'Residence, No-Earning, Gap, Agri Income & MeeSeva', te: 'నివాస, గ్యాప్, వ్యవసాయ ఆదాయ & మీసేవ సేవలు' },
        desc: { en: 'Separate guides for Residence/Local Candidate, No Earning Member, Gap, Agricultural Income, and MeeSeva ₹62/₹80 fee caps.', te: 'నివాస/లోకల్, నో-ఎర్నింగ్, గ్యాప్, వ్యవసాయ ఆదాయ పత్రాలు & మీసేవ ఫీజు పరిమితులు.' },
        guides: ['residence-local-candidate-certificate', 'no-earning-member-certificate', 'gap-certificate-meeseva', 'agricultural-income-certificate', 'meeseva-certificates']
      },
      {
        id: 'birth-death-bereavement',
        title: { en: 'Birth, Death, Family Member, Succession & Virasath', te: 'జననం, మరణం, ఫ్యామిలీ మెంబర్, వారసత్వం & విరాసత్' },
        desc: { en: 'Five separate pages covering Birth Registration, Death Registration, Family Member Cert, Civil Court Succession, and Bhu Bharati Land Virasath.', te: 'జనన నమోదు, మరణ నమోదు, ఫ్యామిలీ మెంబర్ సర్టిఫికెట్, సివిల్ కోర్టు వారసత్వం & భూమి విరాసత్.' },
        guides: ['birth-certificate-registration', 'death-certificate-registration', 'family-member-certificate', 'civil-court-succession-certificate', 'land-virasath-succession']
      },
      {
        id: 'name-passport-lost',
        title: { en: 'Name Change (e-Gazette), Passport, PCC & Lost Docs', te: 'పేరు మార్పు (గెజిట్), పాస్‌పోర్ట్, PCC & పోయిన పత్రాలు' },
        desc: { en: 'Four separate guides for Telangana e-Gazette name change, Passport police verification, PCC, and digital Lost Document Reports.', te: 'ఇ-గెజిట్ పేరు మార్పు, పాస్‌పోర్ట్ వెరిఫికేషన్, PCC & డిజిటల్ లాస్ట్ డాక్యుమెంట్ రిపోర్ట్.' },
        guides: ['egazette-name-change', 'passport-police-verification', 'police-clearance-certificate-pcc', 'lost-document-police-report']
      }
    ]
  },
  {
    id: 'land-agriculture',
    icon: 'land',
    title: { en: 'Land Records, Farming & Livestock', te: 'భూ రికార్డులు, వ్యవసాయం & పశుసంవర్ధక' },
    desc: {
      en: '21 separate pages for Bhu Bharati, F-Line Survey, NALA, State Archives, Sale/Gift/Partition/Will Deeds, EC/CC, Rythu Bharosa/Atma Bharosa/Bima, MSP ₹500 Bonus, Drip, Tribal Solar/RoFR, 1962 Vet, Vijaya Dairy & Fisheries.',
      te: 'భూ భారతి, F-Line సర్వే, NALA, ఆర్కైవ్స్, సేల్/గిఫ్ట్/పంపకం/వీలునామా, EC, రైతు భరోసా/బీమా, ₹500 బోనస్, డ్రిప్, గిరిజన సోలార్/RoFR, 1962 వెట్, విజయ డెయిరీ & మత్స్య శాఖ.'
    },
    subcategories: [
      {
        id: 'land-records-survey',
        title: { en: 'Bhu Bharati, F-Line Survey, NALA & Old Archives', te: 'భూ భారతి, F-Line సర్వే, NALA & పాత ఆర్కైవ్స్' },
        desc: { en: 'Four dedicated pages for Bhu Bharati ROR-1B/appeals, F-Line boundary demarcation, NALA conversion, and 1954–55 Khasra/Sethwar archives.', te: 'భూ భారతి, F-Line సరిహద్దు సర్వే, NALA మార్పిడి & స్టేట్ ఆర్కైవ్స్ సేత్వార్/ఖాస్రా పహాణీ.' },
        guides: ['bhu-bharati-land-records', 'f-line-land-boundary-survey', 'nala-land-conversion', 'state-archives-sethwar-khasra']
      },
      {
        id: 'igrs-property-deeds',
        title: { en: 'IGRS Property Deeds, Wills & Encumbrance (EC / CC)', te: 'IGRS ఆస్తి దస్తావేజులు, వీలునామా & EC / CC' },
        desc: { en: 'Five separate pages for Sale Deed (7.5%), Family Gift Deed (2%), Partition Deed (0.5%), Will Registration, and EC / Certified Copies.', te: 'సేల్ డీడ్ (7.5%), కుటుంబ గిఫ్ట్ డీడ్ (2%), పంపకం (0.5%), వీలునామా & EC / సర్టిఫైడ్ కాపీ.' },
        guides: ['igrs-sale-deed-registration', 'igrs-gift-deed-registration', 'igrs-partition-deed-registration', 'igrs-will-registration', 'igrs-encumbrance-certified-copy']
      },
      {
        id: 'farming-procurement-tribal',
        title: { en: 'Rythu Schemes, MSP Bonus, Micro-Irrigation & Tribal', te: 'రైతు పథకాలు, MSP బోనస్, డ్రిప్ & గిరిజన వ్యవసాయం' },
        desc: { en: 'Separate guides for Rythu Bharosa, Indiramma Atma Bharosa, Rythu Bima, ₹500 Paddy Bonus, TGMIP Drip, Rythu Bazars/Soil Cards, Tribal Solar Pumps & RoFR Pattas.', te: 'రైతు భరోసా, ఆత్మీయ భరోసా, రైతు బీమా, ₹500 బోనస్, డ్రిప్ సబ్సిడీ, రైతు బజార్, గిరిజన సోలార్ & RoFR.' },
        guides: ['rythu-bharosa', 'indiramma-atma-bharosa', 'rythu-bima-insurance', 'msp-paddy-500-bonus', 'drip-micro-irrigation-tgmip', 'rythu-bazar-enam-soil-card', 'indira-soura-giri-solar-pumps', 'tribal-rofr-podu-pattas-itda']
      },
      {
        id: 'livestock-disaster',
        title: { en: '1962 Vet, Vijaya Dairy, Fisheries & Disaster Relief', te: '1962 వెట్, విజయ డెయిరీ, మత్స్య & విపత్తు పరిహారం' },
        desc: { en: 'Four separate pages for 1962 Mobile Vet Clinics, Vijaya Dairy ₹4/L incentive, Fisheries welfare/insurance, and SDRF ₹5L disaster relief.', te: '1962 పశువైద్యం, విజయ డెయిరీ ₹4 ప్రోత్సాహకం, మత్స్యకార బీమా & ₹5 లక్షల SDRF విపత్తు పరిహారం.' },
        guides: ['mobile-vet-clinic-1962', 'vijaya-dairy-milk-incentive', 'fisheries-welfare-insurance', 'disaster-relief-sdrf-exgratia']
      }
    ]
  },
  {
    id: 'utilities-civic',
    icon: 'utilities',
    title: { en: 'Electricity, Solar, Water & Civic', te: 'విద్యుత్, సోలార్, నీరు & పురపాలక' },
    desc: {
      en: '10 separate pages for New Electricity Meter, Title Transfer, Bill Pay/1912, PM Surya Ghar Solar, HMWSSB 20KL Free Water, New Water/Tankers, GHMC Grievances, Pet Licence, ULB Water & Sand Booking.',
      te: 'కొత్త విద్యుత్ మీటర్, పేరు మార్పు, బిల్లు/1912, సోలార్, HMWSSB ఉచిత నీరు, కొత్త నీటి కనెక్షన్/ట్యాంకర్లు, GHMC ఫిర్యాదులు, పెట్ లైసెన్స్, మున్సిపల్ నీరు & ఆన్‌లైన్ ఇసుక.'
    },
    subcategories: [
      {
        id: 'electricity-solar',
        title: { en: 'Electricity Connections, Title Transfer, Bills & Solar', te: 'విద్యుత్ కనెక్షన్, పేరు మార్పు, బిల్లు & సోలార్' },
        desc: { en: 'Four separate pages for new meters, ownership title transfer, online billing & 1912 outages, and ₹78k PM Surya Ghar solar.', te: 'కొత్త విద్యుత్ మీటర్, పేరు మార్పు, ఆన్‌లైన్ బిల్లు/1912 & ₹78,000 సోలార్ సబ్సిడీ.' },
        guides: ['new-electricity-connection', 'electricity-meter-title-transfer', 'electricity-bill-outage-1912', 'pm-surya-ghar-solar']
      },
      {
        id: 'water-civic-sand',
        title: { en: 'Water Supply, GHMC Civic, Pet Licence & Sand Booking', te: 'తాగునీరు, GHMC పౌర సేవలు, పెట్ లైసెన్స్ & ఇసుక బుకింగ్' },
        desc: { en: 'Six separate pages for HMWSSB 20KL free water, new connections/tankers, GHMC grievances, Pet Dog Licence, CDMA ULB water taps, and SSMMS sand.', te: 'HMWSSB ఉచిత నీరు, కొత్త కనెక్షన్/ట్యాంకర్లు, GHMC ఫిర్యాదులు, పెట్ లైసెన్స్, CDMA నీటి కుళాయి & ఆన్‌లైన్ ఇసుక.' },
        guides: ['hmwssb-20kl-free-water', 'hmwssb-new-connection-tankers', 'ghmc-civic-grievances', 'ghmc-pet-dog-licence', 'cdma-municipal-water-tap', 'ssmms-online-sand-booking']
      }
    ]
  },
  {
    id: 'employment-labour',
    icon: 'rwa',
    title: { en: 'Employment, Jobs & Worker Rights', te: 'ఉపాధి, ఉద్యోగాలు & కార్మిక హక్కులు' },
    desc: {
      en: 'Individual pages for Minimum Wages, Construction Workers Board (₹6L), Rajiv Yuva Vikasam Loans, DEET Jobs, Govt ITIs/SETWIN, TGPSC OTR, and 2% Sports Quota.',
      te: 'కనీస వేతనాలు, నిర్మాణ కార్మికుల బోర్డు, రాజీవ్ యువ వికాసం, DEET, ITI/SETWIN, TGPSC OTR & 2% స్పోర్ట్స్ కోటా కోసం ప్రత్యేక పేజీలు.'
    },
    subcategories: [
      {
        id: 'worker-rights-wages',
        title: { en: 'Minimum Wages & Construction Workers Board', te: 'కనీస వేతనాలు & నిర్మాణ కార్మికుల బోర్డు' },
        desc: { en: 'Zone I/II/III minimum wages & unpaid salary claims, plus TBOCWWB ₹6L accident cover & grants.', te: 'తెలంగాణ కనీస వేతనాలు & వేతన ఫిర్యాదులు మరియు నిర్మాణ కార్మికుల ₹6L బీమా.' },
        guides: ['labour-employment-rights', 'construction-workers-tbocwwb']
      },
      {
        id: 'youth-self-employment',
        title: { en: 'Rajiv Yuva Vikasam, DEET, ITIs, TGPSC & Sports Quota', te: 'రాజీవ్ యువ వికాసం, DEET, ITI, TGPSC & స్పోర్ట్స్ కోటా' },
        desc: { en: 'Five separate pages for ₹4L youth loans, DEET free job exchange, Govt ITIs/SETWIN, TGPSC OTR, and 2% Sports Quota.', te: '₹4 లక్షల స్వయం ఉపాధి రుణాలు, DEET ఉద్యోగాలు, ITI/SETWIN, TGPSC OTR & 2% స్పోర్ట్స్ కోటా.' },
        guides: ['rajiv-yuva-vikasam', 'deet-free-job-exchange', 'govt-iti-setwin-skilling', 'tgpsc-govt-jobs-otr', 'sports-quota-2-percent']
      }
    ]
  },
  {
    id: 'family-women-seniors',
    icon: 'family',
    title: { en: 'Family, Marriage, Women & Children', te: 'కుటుంబం, వివాహం, మహిళలు & పిల్లలు' },
    desc: {
      en: 'Dedicated guides for Marriage Registration, Kalyana Lakshmi, SHE Teams/T-Safe, Sakhi/Bharosa (181), Arogya Lakshmi/MCH Kits, CARA Legal Adoption, and 1098 Childline.',
      te: 'వివాహ రిజిస్ట్రేషన్, కళ్యాణ లక్ష్మి, షీ టీమ్స్/T-Safe, సఖి/భరోసా (181), ఆరోగ్య లక్ష్మి, CARA దత్తత & 1098 చైల్డ్‌లైన్.'
    },
    subcategories: [
      {
        id: 'marriage-grants-registration',
        title: { en: 'Marriage Registration & Financial Grants', te: 'వివాహ రిజిస్ట్రేషన్ & ఆర్థిక సహాయం' },
        desc: { en: 'Legal marriage registration plus separate ₹1,00,116 guides for Kalyana Lakshmi (SC/ST/BC/EBC) and Shaadi Mubarak (Minorities).', te: 'చట్టబద్ధ వివాహ నమోదు మరియు కళ్యాణ లక్ష్మి (SC/ST/BC/EBC), షాదీ ముబారక్ (మైనారిటీలు) వేర్వేరు పథకాలు.' },
        guides: ['marriage-registration', 'kalyana-lakshmi', 'shaadi-mubarak-marriage-grant']
      },
      {
        id: 'women-child-protection',
        title: { en: 'Women Safety, Nutrition, CARA Adoption & 1098', te: 'మహిళా భద్రత, పోషకాహారం, CARA దత్తత & 1098' },
        desc: { en: 'Five separate pages for SHE Teams & T-Safe, Sakhi/Bharosa (181), Arogya Lakshmi & MCH Kits, CARA Adoption, and 1098 Childline.', te: 'షీ టీమ్స్ & T-Safe, సఖి/భరోసా (181), ఆరోగ్య లక్ష్మి, CARA దత్తత & 1098 చైల్డ్‌లైన్.' },
        guides: ['she-teams-harassment', 'sakhi-bharosa-domestic-violence', 'arogya-lakshmi-anganwadi-mch', 'cara-legal-child-adoption', 'childline-1098-protection']
      }
    ]
  },
  {
    id: 'consumer-money',
    icon: 'money',
    title: { en: 'Consumer Rights, Money & Cyber Safety', te: 'వినియోగదారుల హక్కులు, ఆర్థికం & సైబర్ భద్రత' },
    desc: {
      en: 'Individual pages for Consumer Courts (e-Jagriti), Legal Metrology MRP/Petrol Bunks, 1930 Cyber Fraud Freeze, CEIR Stolen Phone Blocking, and T-Chits Verification.',
      te: 'వినియోగదారుల కోర్టులు, MRP/పెట్రోల్ బంక్ ఫిర్యాదులు, 1930 సైబర్ మోసాలు, CEIR ఫోన్ బ్లాకింగ్ & T-Chits తనిఖీ.'
    },
    subcategories: [
      {
        id: 'consumer-disputes',
        title: { en: 'Consumer Courts & Legal Metrology (MRP/Weights)', te: 'వినియోగదారుల కోర్టులు & లీగల్ మెట్రాలజీ' },
        desc: { en: '1915 Helpline & zero-fee e-Jagriti filing (≤₹5L), plus petrol bunk short-delivery & MRP complaints.', te: '1915 & ఇ-జాగృతి ఆన్‌లైన్ దాఖలు మరియు పెట్రోల్ బంక్/MRP/తూకం ఫిర్యాదులు.' },
        guides: ['consumer-rights-telangana', 'legal-metrology-mrp-weights']
      },
      {
        id: 'cyber-financial-scams',
        title: { en: '1930 Cyber Fraud, CEIR Phone Block & Chit Funds', te: '1930 సైబర్ మోసాలు, CEIR ఫోన్ బ్లాక్ & చిట్ ఫండ్స్' },
        desc: { en: 'Three separate guides for 1930 golden-hour UPI freeze, blocking stolen IMEIs on CEIR, and checking legal chit funds on T-Chits.', te: '1930 UPI మోసం ఫ్రీజ్, పోయిన ఫోన్ CEIR బ్లాకింగ్ & T-Chits చట్టబద్ధ తనిఖీ.' },
        guides: ['cyber-fraud-1930', 'ceir-stolen-phone-blocking', 'chit-funds-safety-tchits']
      }
    ]
  },
  {
    id: 'justice-police',
    icon: 'justice',
    title: { en: 'Justice, Police, ACB, RTI & Fire Safety', te: 'న్యాయం, పోలీస్, ACB, RTI & ఫైర్ భద్రత' },
    desc: {
      en: '16 individual pages: Police FIR/e-FIR, Zero FIR, Tenant Police Verification, Event Permits, Arms Licence, Excise EP-1, Anti-Narcotics 1908, Free Legal Aid, Lok Adalat, RTI, ACB 1064, Lokayukta, TSHRC, Building Fire NOC, Temp Fire Permits & SDRF.',
      te: 'పోలీస్ FIR, జీరో FIR, అద్దెదారు వెరిఫికేషన్, ఈవెంట్/ఆర్మ్స్ లైసెన్స్, ఎక్సైజ్ EP-1, 1908 డ్రగ్స్, ఉచిత న్యాయ సహాయం, లోక్ అదాలత్, RTI, ACB 1064, లోకాయుక్త, TSHRC & ఫైర్ NOC.'
    },
    subcategories: [
      {
        id: 'police-fir-verification',
        title: { en: 'Police FIR, Zero FIR, Verification & Permits', te: 'పోలీస్ FIR, జీరో FIR, వెరిఫికేషన్ & అనుమతులు' },
        desc: { en: 'Five separate pages for Police FIR/e-FIR, Zero FIR Rights, Tenant/Domestic Help Verification, Event/Loudspeaker Permits, and Arms Licences.', te: 'పోలీస్ FIR/e-FIR, జీరో FIR హక్కులు, అద్దెదారు వెరిఫికేషన్, ఈవెంట్ అనుమతులు & ఆర్మ్స్ లైసెన్స్.' },
        guides: ['police-fir-zero-fir', 'zero-fir-rights', 'tenant-domestic-help-police-verification', 'police-event-loudspeaker-permit', 'arms-licence-ndal-alis']
      },
      {
        id: 'excise-narcotics',
        title: { en: 'Excise Event Permits (EP-1) & Anti-Narcotics (1908)', te: 'ఎక్సైజ్ అనుమతులు (EP-1) & యాంటీ నార్కోటిక్స్ (1908)' },
        desc: { en: 'One-day liquor party permits (EP-1) & MRP complaints, plus confidential 1908 TGANB / EAGLE Force drug reporting.', te: 'ఒకరోజు లిక్కర్ పార్టీ పర్మిట్ (EP-1) & ఎక్సైజ్ ఫిర్యాదులు మరియు 1908 TGANB డ్రగ్స్ రిపోర్టింగ్.' },
        guides: ['excise-one-day-liquor-permit', 'anti-narcotics-tganb-1908']
      },
      {
        id: 'legal-aid-rti-acb',
        title: { en: 'Free Legal Aid, Lok Adalat, RTI, ACB & Ombudsmen', te: 'ఉచిత న్యాయ సహాయం, లోక్ అదాలత్, RTI, ACB & లోకాయుక్త' },
        desc: { en: 'Six separate pages for TSLSA 15100, Lok Adalat, ₹10 RTI, ACB 1064 bribery traps, Telangana Lokayukta, and TSHRC Human Rights.', te: 'TSLSA 15100, లోక్ అదాలత్, ₹10 RTI, ACB 1064, తెలంగాణ లోకాయుక్త & మానవ హక్కుల కమిషన్ (TSHRC).' },
        guides: ['tslsa-free-legal-aid-15100', 'lok-adalat-permanent-lok-adalat', 'rti-telangana', 'anti-corruption-acb-1064', 'telangana-lokayukta-complaints', 'telangana-human-rights-tshrc']
      },
      {
        id: 'fire-safety',
        title: { en: 'Fire Safety NOCs, Temp Permits & Disaster Relief', te: 'ఫైర్ NOC, తాత్కాలిక అనుమతులు & విపత్తు పరిహారం' },
        desc: { en: 'Building Fire NOCs, temporary firecracker stall & pandal permits, plus ₹5L SDRF flood/lightning/snakebite relief.', te: 'భవన ఫైర్ NOC, పటాకుల దుకాణం/పందిళ్ల అనుమతులు & ₹5 లక్షల SDRF విపత్తు పరిహారం.' },
        guides: ['building-fire-noc', 'firecracker-pandal-temp-fire-noc', 'disaster-relief-sdrf-exgratia']
      }
    ]
  },
  {
    id: 'environment-water',
    icon: 'environment',
    title: { en: 'Environment, Trees & Groundwater', te: 'పర్యావరణం, చెట్లు & భూగర్భ జలాలు' },
    desc: {
      en: 'Four separate guides for WALTA Borewell Permissions, Tree-Felling & Free Saplings, 1926 Wildlife/Snake Rescue, and TGPCB Pollution Complaints (10741).',
      te: 'WALTA బోర్‌వెల్ అనుమతి, చెట్ల నరికివేత & ఉచిత మొక్కలు, 1926 వన్యప్రాణి రక్షణ మరియు TGPCB 10741 కాలుష్య ఫిర్యాదుల కోసం నాలుగు ప్రత్యేక పేజీలు.'
    },
    subcategories: [
      {
        id: 'walta-pollution',
        title: { en: 'Borewells, Trees, Wildlife Rescue & Pollution Control', te: 'బోర్‌వెల్, చెట్లు, వన్యప్రాణి రక్షణ & కాలుష్య నియంత్రణ' },
        desc: { en: 'Four dedicated guides covering borewell permits, tree permissions, 1926 wildlife rescue, and TGPCB pollution complaints.', te: 'బోర్‌వెల్ అనుమతి, చెట్ల నరికివేత, 1926 వన్యప్రాణి రక్షణ & TGPCB కాలుష్య ఫిర్యాదులు.' },
        guides: ['walta-borewell-permission', 'tree-felling-permission-saplings', 'wildlife-snake-rescue-1926', 'tgpcb-pollution-complaints']
      }
    ]
  },
  {
    id: 'government-rural',
    icon: 'government',
    title: { en: 'Government, Culture, Temples & Rural', te: 'ప్రభుత్వం, దేవాలయాలు, పర్యాటకం & గ్రామీణం' },
    desc: {
      en: 'Nine individual pages: Praja Vani, Voter ID (1950), Gram Panchayat, MGNREGS, Mission Bhagiratha, Cooperative/MACS Societies, Temple Darshan/Sevas, TGTDC Tourism, and Artist ID/Pension.',
      te: 'ప్రజా వాణి, ఓటరు కార్డు, గ్రామ పంచాయతీ, ఉపాధి హామీ, మిషన్ భగీరథ, సహకార సంఘాలు, ఆలయ సేవలు, టూరిజం & కళాకారుల పెన్షన్.'
    },
    subcategories: [
      {
        id: 'grievances-voting',
        title: { en: 'Praja Vani Grievance Day & Voter ID (1950)', te: 'ప్రజా వాణి & ఓటరు సేవలు (1950)' },
        desc: { en: 'Escalating unresolved issues to your District Collector on Mondays, plus Voter Form 6/8 & e-EPIC.', te: 'కలెక్టర్‌కు నేరుగా ప్రజా వాణి ఫిర్యాదు మరియు ఓటరు నమోదు/చిరునామా మార్పు.' },
        guides: ['praja-vani-grievance', 'voter-id-telangana']
      },
      {
        id: 'rural-panchayat',
        title: { en: 'Gram Panchayat, MGNREGS, Mission Bhagiratha & Cooperatives', te: 'గ్రామ పంచాయతీ, ఉపాధి హామీ, మిషన్ భగీరథ & సహకార సంఘాలు' },
        desc: { en: 'Four separate pages for Gram Panchayat services, 100-day MGNREGS work, Mission Bhagiratha rural tap water, and Cooperative/MACS societies.', te: 'గ్రామ పంచాయతీ, 100 రోజుల ఉపాధి హామీ, మిషన్ భగీరథ తాగునీరు & సహకార/MACS సంఘాలు.' },
        guides: ['rural-gram-panchayat', 'mgnregs-100-day-work', 'mission-bhagiratha-rural-water', 'cooperative-macs-society-registration']
      },
      {
        id: 'temples-tourism-culture',
        title: { en: 'Endowments Temples, TGTDC Tourism & Artist Welfare', te: 'దేవాదాయ ఆలయాలు, టూరిజం & కళాకారుల సంక్షేమం' },
        desc: { en: 'Three separate guides for online temple Darshan/Sevas, TGTDC Haritha Hotels/Tours, and Artist ID & Pension.', te: 'దేవాలయాల ఆన్‌లైన్ సేవలు, TGTDC హరిత హోటళ్లు/టూర్లు & కళాకారుల ID/పెన్షన్.' },
        guides: ['endowments-temple-sevas', 'telangana-tourism-tgtdc', 'artist-id-pension-culture']
      }
    ]
  }
];

// Dynamically build the 16th Category: Livelihoods, Farming & Funding Opportunities
const OPP_SECTOR_ORDER = [
  'farming-agri',
  'fisheries-livestock',
  'msme-industry',
  'women-shg',
  'youth-skills',
  'green-energy',
  'tourism-culture',
  'housing-urban',
  'welfare-grant'
];

const oppSubcategories = OPP_SECTOR_ORDER.map(secKey => {
  const secGuides = DEPT_NEW_GUIDES
    .filter(g => g.kind === 'opportunity' && g.opportunitySector === secKey)
    .map(g => g.id);
  if (!secGuides.length) return null;
  const label = OPPORTUNITY_SECTORS[secKey];
  return {
    id: `opp-${secKey}`,
    title: label,
    desc: {
      en: `Government subsidies, capital grants, loans, and verified citizen opportunities in ${label.en.toLowerCase()}.`,
      te: `${label.te} విభాగంలో ప్రభుత్వ సబ్సిడీలు, గ్రాంట్లు, రుణాలు మరియు పౌర అవకాశాలు.`
    },
    guides: secGuides
  };
}).filter(Boolean);

CATEGORIES.push({
  id: 'opportunities-schemes',
  icon: 'lightbulb',
  title: {
    en: 'Opportunities, Farming & Funding Schemes',
    te: 'అవకాశాలు, వ్యవసాయం & వ్యాపార నిధుల పథకాలు'
  },
  desc: {
    en: '115+ government livelihood, business, and funding opportunities—including Beekeeping, Pearl Farming, Horticulture, Livestock, Small Industries (PMEGP/PMFME/T-IDEA/T-PRIDE), Women SHG Enterprises, Solar Income, and Startups.',
    te: 'తేనెటీగల పెంపకం, ముత్యాల సాగు, ఉద్యానవనం, పశుసంవర్ధక, చిన్న పరిశ్రమల రుణాలు (PMEGP/PMFME/T-IDEA/T-PRIDE), మహిళా SHG వ్యాపారాలు, సోలార్ & స్టార్టప్‌లతో 115+ ప్రభుత్వ అవకాశాలు.'
  },
  subcategories: oppSubcategories
});

// Attach newly cataloged non-opportunity (and category-specific) guides into their matching existing categories
const alreadyPlaced = new Set(CATEGORIES.flatMap(c => c.subcategories.flatMap(s => s.guides)));
const extraByCat = {};
for (const g of DEPT_NEW_GUIDES) {
  if (alreadyPlaced.has(g.id)) continue;
  const targetCatId = g.category === 'opportunities-schemes' ? 'opportunities-schemes' : g.category;
  if (!extraByCat[targetCatId]) extraByCat[targetCatId] = [];
  extraByCat[targetCatId].push(g.id);
}

for (const [catId, gids] of Object.entries(extraByCat)) {
  const cat = CATEGORIES.find(c => c.id === catId);
  if (!cat || !gids.length) continue;
  cat.subcategories.push({
    id: `${catId}-dept-services`,
    title: {
      en: 'Additional Department Services & Schemes',
      te: 'అదనపు శాఖ సేవలు & పథకాలు'
    },
    desc: {
      en: 'Verified citizen services, statutory permits, and welfare schemes cataloged directly from Telangana Government department sources.',
      te: 'తెలంగాణ ప్రభుత్వ శాఖల అధికారిక వనరుల నుండి సేకరించిన అదనపు పౌర సేవలు, అనుమతులు & సంక్షేమ పథకాలు.'
    },
    guides: gids
  });
}

export function findCategoryAndSub(guideId) {
  for (const cat of CATEGORIES) {
    for (const sub of cat.subcategories) {
      if (sub.guides.includes(guideId)) {
        return { category: cat, subcategory: sub };
      }
    }
  }
  return { category: null, subcategory: null };
}
