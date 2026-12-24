// "My Situation" guided finder (inspired directly by citizensinformation.ie/en/my-situation/)

export const SITUATIONS_IAM = [
  {
    id: 'tenant',
    label: { en: 'Renting a Home (Tenant or Landlord)', te: 'ఇల్లు అద్దెకు తీసుకుంటున్న లేదా ఇస్తున్న వారు' },
    summary: {
      en: 'Rental agreements & 0.4% stamp duty, Section 32 rules, deposit protection, police verification, and Gruha Jyothi for tenants.',
      te: 'అద్దె ఒప్పందం & 0.4% స్టాంప్ డ్యూటీ, డిపాజిట్ రక్షణ, పోలీస్ వెరిఫికేషన్ & అద్దెదారులకు గృహ జ్యోతి.'
    },
    guides: ['tenant-rights-renting', 'rental-agreements-stamp-duty', 'rwa-resident-welfare', 'gruha-jyothi', 'new-electricity-connection']
  },
  {
    id: 'rwa-resident',
    label: { en: 'Living in an Apartment or Forming an RWA', te: 'అపార్ట్‌మెంట్ నివాసి లేదా RWA సభ్యులు' },
    summary: {
      en: 'Registering an RWA under the Societies/Apartments Act, maintenance & GST rules, TG RERA builder complaints, and HYDRAA/water rules.',
      te: 'RWA రిజిస్ట్రేషన్, మెయింటెనెన్స్ & GST నియమాలు, TG RERA బిల్డర్ ఫిర్యాదులు & నీటి సరఫరా.'
    },
    guides: ['rwa-resident-welfare', 'tg-rera-builder-complaints', 'property-tax-ghmc', 'hmwssb-20kl-free-water', 'building-fire-noc']
  },
  {
    id: 'parent',
    label: { en: 'A Parent Choosing a School or College', te: 'తల్లిదండ్రులు (పాఠశాల / కాలేజీ ప్రవేశాలు)' },
    summary: {
      en: 'Private school fee disclosures, PSCMS complaints, RTE 25% rules, Government/Model/Gurukul schools, DOST, and ePASS scholarships.',
      te: 'ప్రైవేట్ స్కూల్ ఫీజులు, PSCMS ఫిర్యాదులు, RTE 25%, ప్రభుత్వ/గురుకుల స్కూళ్లు & ePASS స్కాలర్‌షిప్‌లు.'
    },
    guides: ['private-school-fee-complaints-pscms', 'rte-25-free-seats-no-capitation', 'gurukul-schools-tg-cet', 'telangana-epass']
  },
  {
    id: 'business-owner',
    label: { en: 'Starting or Running a Business', te: 'వ్యాపారం ప్రారంభిస్తున్న లేదా నడుపుతున్న వారు' },
    summary: {
      en: 'Proprietorship/Partnership/LLP steps, free MSME Udyam, Shops & Establishments, Trade Licence, GST/PT, TG-iPASS, and WE Hub.',
      te: 'వ్యాపార రిజిస్ట్రేషన్, ఉచిత ఉద్యమ్, షాప్స్ యాక్ట్, ట్రేడ్ లైసెన్స్, GST/PT, TG-iPASS & WE హబ్.'
    },
    guides: ['sole-proprietorship-setup', 'msme-udyam-registration', 'fssai-food-business-licence', 'building-fire-noc', 'labour-employment-rights']
  },
  {
    id: 'farmer',
    label: { en: 'A Farmer, Livestock Rearer or Rural Resident', te: 'రైతు, పాడి రైతు లేదా గ్రామీణ నివాసి' },
    summary: {
      en: 'Bhu Bharati land records, Rythu Bharosa (₹12k/acre), Rythu Bima (₹5L), 1962 Mobile Vet, Gram Panchayat, and MGNREGS.',
      te: 'భూ భారతి, రైతు భరోసా, రైతు బీమా, 1962 పశువైద్యం, గ్రామ పంచాయతీ & ఉపాధి హామీ.'
    },
    guides: ['bhu-bharati-land-records', 'rythu-bharosa', 'rythu-bima-insurance', 'msp-paddy-500-bonus', 'mobile-vet-clinic-1962']
  },
  {
    id: 'woman',
    label: { en: 'A Woman or Homemaker', te: 'మహిళ లేదా గృహిణి' },
    summary: {
      en: 'Mahalakshmi free bus & ₹500 LPG, Gruha Jyothi, Kalyana Lakshmi/Shaadi Mubarak, SHE Teams, Sakhi Centres, and WE Hub.',
      te: 'మహాలక్ష్మి ఉచిత బస్సు & ₹500 గ్యాస్, గృహ జ్యోతి, కళ్యాణ లక్ష్మి, షీ టీమ్స్, సఖి & WE హబ్.'
    },
    guides: ['tgsrtc-free-bus', 'mahalakshmi-lpg', 'gruha-jyothi', 'she-teams-harassment', 'sakhi-bharosa-domestic-violence']
  },
  {
    id: 'worker-youth',
    label: { en: 'A Worker, Student or Job Seeker', te: 'కార్మికుడు, విద్యార్థి లేదా ఉద్యోగ అభ్యర్థి' },
    summary: {
      en: 'Minimum wages, Construction Workers Board (₹6L), DEET jobs, ITIs, Rajiv Yuva Vikasam, BC Study Circles, and ePASS.',
      te: 'కనీస వేతనాలు, నిర్మాణ కార్మికుల బోర్డు, DEET ఉద్యోగాలు, రాజీవ్ యువ వికాసం & ePASS.'
    },
    guides: ['labour-employment-rights', 'rajiv-yuva-vikasam', 'deet-free-job-exchange', 'learners-licence-llr', 'rta-driving-licence']
  },
  {
    id: 'senior',
    label: { en: 'A Senior Citizen or Person with Disability', te: 'సీనియర్ సిటిజన్ లేదా దివ్యాంగులు' },
    summary: {
      en: 'Cheyutha pensions (₹2,016 / ₹4,016), SADAREM & UDID card, Senior Citizen Maintenance Tribunal, and ₹10L Rajiv Aarogyasri.',
      te: 'చేయూత పెన్షన్లు, సదరం & UDID కార్డు, వృద్ధుల పోషణ ట్రిబ్యునల్ & రాజీవ్ ఆరోగ్యశ్రీ.'
    },
    guides: ['cheyutha-pension', 'rajiv-aarogyasri', 'white-ration-card', 'praja-vani-grievance']
  }
];

export const SITUATIONS_IWANT = [
  { label: { en: 'Register a Business or Shop in Telangana', te: 'తెలంగాణలో వ్యాపారం లేదా దుకాణం నమోదు చేయాలి' }, href: '#/guide/sole-proprietorship-setup' },
  { label: { en: 'Transfer Used Vehicle RC or Remove Loan Hypothecation', te: 'వాహన RC బదిలీ లేదా బ్యాంకు హైపోతికేషన్ తొలగించాలి' }, href: '#/guide/vehicle-rc-transfer' },
  { label: { en: 'Register an RWA or Complain to TG RERA', te: 'RWA రిజిస్ట్రేషన్ లేదా TG RERA ఫిర్యాదు చేయాలి' }, href: '#/guide/rwa-resident-welfare' },
  { label: { en: 'Report Private School Fees or Check RTE', te: 'ప్రైవేట్ స్కూల్ ఫీజు ఫిర్యాదు / RTE చూడాలి' }, href: '#/guide/private-school-fee-complaints-pscms' },
  { label: { en: 'Know My Tenant Rights & Rental Stamp Duty', te: 'అద్దెదారుల హక్కులు & స్టాంప్ డ్యూటీ తెలుసుకోవాలి' }, href: '#/guide/tenant-rights-renting' },
  { label: { en: 'Get ₹0 Electricity Bill (Gruha Jyothi)', te: '₹0 విద్యుత్ బిల్లు పొందాలి (గృహ జ్యోతి)' }, href: '#/guide/gruha-jyothi' },
  { label: { en: 'Check Land Records on Bhu Bharati', te: 'భూ భారతిలో భూమి రికార్డులు చూడాలి' }, href: '#/guide/bhu-bharati-land-records' },
  { label: { en: 'Browse All 30 Telangana Govt Departments', te: 'అన్ని 30 తెలంగాణ ప్రభుత్వ శాఖలు చూడండి' }, href: '#/departments' }
];

// Ordered list of recently updated guide IDs used to break ties when multiple guides share the same lastEdited date
export const RECENTLY_UPDATED_GUIDE_IDS = [
  'bhu-bharati-land-records',
  'private-school-fee-complaints-pscms',
  'rwa-resident-welfare',
  'pm-surya-ghar-solar'
];
