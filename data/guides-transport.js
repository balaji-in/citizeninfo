// Dedicated Single-Topic Guides: Transport, Driving & Roads (7 Separate Leaf Pages)
// Every service (Driving Licence, RC Transfer, HSRP, E-Challan, Road Damage, TGSRTC, Metro) has its own focused page.

export const TRANSPORT_GUIDES = [
  {
    id: 'learners-licence-llr',
    category: 'transport-driving',
    subcategoryId: 'driving-licences',
    subcategory: { en: 'Driving Licences (LLR & Permanent DL)', te: 'డ్రైవింగ్ లైసెన్సులు (LLR & పర్మనెంట్ DL)' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'learners-licence',
    lastEdited: '23 December 2026',
    title: { en: 'Learner’s Licence (LLR): Eligibility, Online Traffic-Sign Test & Rules', te: 'లెర్నర్ లైసెన్స్ (LLR): అర్హత, ఆన్‌లైన్ ట్రాఫిక్ పరీక్ష & నిబంధనలు' },
    summary: {
      en: 'Apply for a Telangana Learner’s Licence (LLR) online via Sarathi Parivahan—covering age limits, Aadhaar eKYC, the 20-question traffic-sign test, ₹150 + ₹50 statutory fees, and 6-month learner rules.',
      te: 'సారథి పరివాహన్ ద్వారా తెలంగాణ లెర్నర్ లైసెన్స్ (LLR) ఆన్‌లైన్ దరఖాస్తు—వయోపరిమితులు, ఆధార్ eKYC, 20 ప్రశ్నల ట్రాఫిక్ గుర్తుల పరీక్ష, ₹150 + ₹50 ఫీజు & 6 నెలల నియమాలు.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'Sarathi Parivahan (Telangana)' },
        { label: 'Minimum Age', value: '18 yrs (16 yrs for <50cc gearless)' },
        { label: 'Validity Window', value: '6 months (Wait 30 days for DL test)' },
        { label: 'Pass Mark', value: '12 / 20 correct on traffic-sign test' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'సారథి పరివాహన్ (తెలంగాణ)' },
        { label: 'కనీస వయస్సు', value: '18 ఏళ్లు (<50cc గేర్‌లెస్ 16 ఏళ్లు)' },
        { label: 'కాలపరిమితి', value: '6 నెలలు (DL టెస్ట్‌కు 30 రోజుల విరామం)' },
        { label: 'పాస్ మార్కులు', value: '20లో 12 సరైన సమాధానాలు' }
      ]
    },
    ratesTable: {
      headers: { en: ['LLR Fee / Requirement', 'Statutory Amount / Rule', 'Key Note'], te: ['LLR ఫీజు / నిబంధన', 'అధికారిక మొత్తం / నియమం', 'ముఖ్య గమనిక'] },
      rows: {
        en: [
          ['Learner’s Licence Issue (per vehicle class)', '₹150 per class (e.g., MCWG / LMV)', 'Selecting both 2W + 4W together saves a repeat visit'],
          ['LLR Online / RTA Traffic-Sign Test', '₹50 (₹50 per re-test if failed)', 'Instant downloadable PDF once passed'],
          ['LLR Validity & Minimum Learning Period', 'Valid 6 months · Min 30 days wait', 'Must apply for Permanent DL between Day 30 and Day 180'],
          ['Expired LLR (> 180 days)', 'Fresh LLR application required', 'Apply fresh on Sarathi before booking a DL track slot']
        ],
        te: [
          ['లెర్నర్ లైసెన్స్ ఫీజు (ప్రతి వాహన రకానికి)', 'రకానికి ₹150 (బైక్ / కారు)', 'బైక్ + కారు రెండూ ఒకేసారి ఎంచుకోవడం సులభం'],
          ['LLR ట్రాఫిక్ గుర్తుల పరీక్ష ఫీజు', '₹50 (ఫెయిల్ అయితే రీ-టెస్ట్ ₹50)', 'పాస్ అయిన వెంటనే PDF డౌన్‌లోడ్ అవుతుంది'],
          ['కాలపరిమితి & అభ్యాస గడువు', '6 నెలలు చెల్లుతుంది · కనీసం 30 రోజులు', '30 నుండి 180 రోజుల మధ్య పర్మనెంట్ DL దరఖాస్తు చేయాలి'],
          ['గడువు ముగిసిన LLR (> 180 రోజులు)', 'కొత్త LLR మళ్లీ తీసుకోవాలి', 'DL ట్రాక్ స్లాట్ బుకింగ్‌కు ముందు చెల్లుబాటు అయ్యే LLR అవసరం']
        ]
      }
    },
    eligibility: {
      en: [
        'Age Criteria: Minimum 18 years for geared motorcycles (MCWG) and cars (LMV); 16 years for gearless scooters below 50cc (MCWOG) with written parental consent; 20 years for commercial vehicles (with prior LMV DL).',
        'Medical Fitness Declaration: Self-declaration (Form 1) is sufficient for non-commercial applicants under 40; applicants aged 40+ must upload Form 1A signed by a registered doctor.',
        'Mandatory Learner Rules: Display a red “L” plate on the front and rear, carry your printed or digital LLR, and drive ONLY when accompanied by a licensed Permanent DL holder for that vehicle class.'
      ],
      te: [
        'వయస్సు అర్హత: గేర్ బైక్‌లు & కార్లకు 18 ఏళ్లు; 50cc లోపు గేర్‌లెస్ స్కూటర్లకు తల్లిదండ్రుల అనుమతితో 16 ఏళ్లు; వాణిజ్య వాహనాలకు 20 ఏళ్లు.',
        'మెడికల్ ఫిట్‌నెస్: 40 ఏళ్ల లోపు వారికి స్వీయ ప్రకటన (ఫారమ్ 1) సరిపోతుంది; 40+ ఏళ్ల వారికి డాక్టర్ సంతకం గల ఫారమ్ 1A తప్పనిసరి.',
        'లెర్నర్ డ్రైవింగ్ నియమాలు: వాహనం ముందు & వెనుక ఎరుపు “L” బోర్డు ఉండాలి, LLR కాపీ దగ్గర ఉంచుకోవాలి మరియు పర్మనెంట్ DL ఉన్న వ్యక్తి తోడుగా ఉన్నప్పుడే డ్రైవ్ చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Open Sarathi Parivahan (select “Telangana”) and click “Apply for Learner Licence”.',
        'Choose Aadhaar eKYC (for faster contactless processing if your Telangana address matches Aadhaar) or upload Age Proof, Telangana Address Proof, passport photo, signature, and Form 1/1A.',
        'Select your vehicle classes (e.g., MCWG for geared bike + LMV for car), pay ₹150/class + ₹50 test fee online, and watch the mandatory road safety video.',
        'Take the 20-question multiple-choice Traffic Signs & Road Rules test (available in English & Telugu; pass mark 12/20) online or at your booked RTA slot, and download your official LLR PDF immediately.'
      ],
      te: [
        'సారథి పరివాహన్ పోర్టల్‌లో “Telangana” ఎంచుకుని “Apply for Learner Licence” పై క్లిక్ చేయండి.',
        'ఆధార్ eKYC ద్వారా (లేదా వయస్సు/చిరునామా పత్రాలు, ఫోటో & ఫారమ్ 1 అప్‌లోడ్ చేసి) దరఖాస్తు పూర్తి చేయండి.',
        'వాహన విభాగాలు (బైక్ / కారు) ఎంచుకుని ₹150/విభాగం + ₹50 టెస్ట్ ఫీజు చెల్లించండి.',
        '20 ప్రశ్నల ట్రాఫిక్ నిబంధనల పరీక్ష (తెలుగు లేదా ఇంగ్లీష్‌లో) రాసి పాస్ అయిన వెంటనే LLR PDF డౌన్‌లోడ్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Practice the free official “Mock Test for LL” directly on Sarathi Parivahan before taking the exam—it uses the exact traffic sign bank asked in Telangana RTA tests.',
      te: 'పరీక్షకు ముందే సారథి పోర్టల్‌లోని ఉచిత “Mock Test for LL” ప్రాక్టీస్ చేస్తే మొదటి ప్రయత్నంలోనే సులభంగా పాస్ అవ్వచ్చు.'
    },
    officialLinks: [
      { label: 'Sarathi Parivahan — Apply for Telangana Learner’s Licence (LLR)', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
      { label: 'Telangana Transport Department (RTA)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['rta-driving-licence', 'vehicle-rc-transfer', 'traffic-e-challan']
  },
  {
    id: 'rta-driving-licence',
    category: 'transport-driving',
    subcategoryId: 'driving-licences',
    subcategory: { en: 'Driving Licences (LLR & Permanent DL)', te: 'డ్రైవింగ్ లైసెన్సులు (LLR & పర్మనెంట్ DL)' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'driving-licence',
    lastEdited: '23 December 2026',
    title: { en: 'Permanent Driving Licence (DL): Track Test, Renewal & International Permit (IDP)', te: 'పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (DL): ట్రాక్ టెస్ట్, రెన్యువల్ & ఇంటర్నేషనల్ పర్మిట్ (IDP)' },
    summary: {
      en: 'Graduating from your LLR to a Telangana Permanent Driving Licence: automated RTA driving track test (Day 30–180), smart-card fees, DL renewal, address updates, International Driving Permit (IDP), and RTA m-Wallet.',
      te: 'LLR తర్వాత తెలంగాణ పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (DL) పొందే విధానం—30–180 రోజుల్లో RTA ట్రాక్ టెస్ట్, స్మార్ట్ కార్డు ఫీజులు, DL రెన్యువల్, ఇంటర్నేషనల్ పర్మిట్ (IDP) & RTA m-Wallet.'
    },
    facts: {
      en: [
        { label: 'Prerequisite', value: 'Valid LLR held for 30 to 180 days' },
        { label: 'Track Test', value: 'Automated 8-Track / H-Track / Gradient' },
        { label: 'Smart Card Delivery', value: 'Speed Post + Instant RTA m-Wallet' },
        { label: 'IDP (Abroad)', value: '₹1,000 (Valid 1 year overseas)' }
      ],
      te: [
        { label: 'తప్పనిసరి అర్హత', value: '30–180 రోజుల చెల్లుబాటు అయ్యే LLR' },
        { label: 'డ్రైవింగ్ టెస్ట్', value: 'ఆటోమేటెడ్ 8-ట్రాక్ / H-ట్రాక్ / స్లోప్ టెస్ట్' },
        { label: 'కార్డు డెలివరీ', value: 'స్పీడ్ పోస్ట్ + తక్షణ RTA m-Wallet' },
        { label: 'విదేశీ డ్రైవింగ్ (IDP)', value: '₹1,000 (ఏడాది కాలపరిమితి)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Permanent DL Service', 'Indicative Statutory Fee', 'Key Note'], te: ['పర్మనెంట్ DL సేవ', 'అధికారిక ఫీజు (సుమారు)', 'ముఖ్య గమనిక'] },
      rows: {
        en: [
          ['New Permanent DL (Issue + Track Test)', '₹200 issue + ₹300/class test + smart card/postal', 'Must be applied between Day 30 and Day 180 of LLR'],
          ['DL Renewal (Within 1 year of expiry)', '₹200 + smart card/postal', 'Medical Form 1A mandatory if age 40+'],
          ['Duplicate DL / Address Change', '₹200 + smart card/postal', 'Lost DL needs MeeSeva/Police Lost Report'],
          ['International Driving Permit (IDP)', '₹1,000', 'Requires valid Indian DL, Passport & Visa/Flight ticket']
        ],
        te: [
          ['కొత్త పర్మనెంట్ DL (జారీ + ట్రాక్ టెస్ట్)', '₹200 + ₹300/విభాగం + స్మార్ట్ కార్డు/పోస్టల్', 'LLR తీసుకున్న 30–180 రోజుల్లో దరఖాస్తు చేయాలి'],
          ['DL రెన్యువల్ (గడువు ముగిసిన ఏడాదిలో)', '₹200 + కార్డు/పోస్టల్', '40+ ఏళ్ల వారికి డాక్టర్ ఫారమ్ 1A తప్పనిసరి'],
          ['డూప్లికేట్ DL / చిరునామా మార్పు', '₹200 + కార్డు/పోస్టల్', 'DL పోతే మీసేవ లాస్ట్ రిపోర్ట్ జత చేయాలి'],
          ['ఇంటర్నేషనల్ డ్రైవింగ్ పర్మిట్ (IDP)', '₹1,000', 'చెల్లుబాటు అయ్యే DL, పాస్‌పోర్ట్ & వీసా అవసరం']
        ]
      }
    },
    eligibility: {
      en: [
        'Valid LLR Window (Day 30 to Day 180): You cannot book a Permanent DL track test until 30 full calendar days have elapsed since LLR issuance—and you must complete the test before Day 180.',
        'Automated Sensor Tracks in Telangana: Major RTAs (Nagole, Kondapur, Uppal, Ibrahimpatnam, Medchal, Warangal, Karimnagar) evaluate driving via overhead cameras & ground sensors (Figure-8 for 2-wheelers; H-Track, Reverse-S, Parallel Parking, and Slope/Gradient for cars).',
        'Failed Track Test Rule: If you do not pass on the first attempt, you may book a re-test on Sarathi after 7 days (up to 3 attempts within LLR validity; ₹300 re-test fee).',
        'DL Renewal Validity: Non-transport DLs issued under age 30 are valid until age 40; aged 30–50 valid 10 years; aged 50–55 valid till 60; above 55 renewed every 5 years with Form 1A.'
      ],
      te: [
        '30–180 రోజుల గడువు: LLR జారీ అయిన 30 రోజుల తర్వాత, 180 రోజుల లోపు మాత్రమే పర్మనెంట్ DL ట్రాక్ టెస్ట్ స్లాట్ బుక్ చేసుకోవాలి.',
        'ఆటోమేటెడ్ సెన్సార్ ట్రాక్లు: ప్రధాన తెలంగాణ RTA లలో కెమెరాలు & సెన్సార్ల ద్వారా (బైక్ 8-ట్రాక్; కారు H-ట్రాక్, రివర్స్-S, పార్కింగ్ & స్లోప్) పరీక్ష జరుగుతుంది.',
        'రీ-టెస్ట్ నిబంధన: మొదటిసారి ఫెయిల్ అయితే 7 రోజుల తర్వాత ₹300 ఫీజుతో మళ్లీ టెస్ట్ రాయవచ్చు.',
        'DL కాలపరిమితి: 30 ఏళ్ల లోపు వారికి 40 ఏళ్ల వరకు, 30–50 ఏళ్ల వారికి 10 ఏళ్లు, 55+ వారికి ప్రతి 5 ఏళ్లకు రెన్యువల్.'
      ]
    },
    steps: {
      en: [
        'After holding your LLR for at least 30 days, open Sarathi Parivahan (select “Telangana”) and click “Apply for Driving Licence”.',
        'Enter your LLR Number and Date of Birth (your details auto-populate), pay the statutory DL issue + track test + smart-card fee online, and book a track slot at your nearest RTA office (see Nearest Office card below).',
        'Arrive at the RTA track with your printed slot slip, original LLR, Aadhaar, and a roadworthy vehicle matching your applied class (valid RC, Insurance, PUC, and working indicators/brake lights).',
        'Pass the automated driving test and complete biometric photo capture—your Smart Card DL arrives by Speed Post and updates digitally in RTA m-Wallet / DigiLocker.'
      ],
      te: [
        'LLR తీసుకుని 30 రోజులు పూర్తయ్యాక సారథి పరివాహన్‌లో “Telangana” → “Apply for Driving Licence” ఎంచుకోండి.',
        'LLR నంబర్ & పుట్టిన తేదీ నమోదు చేసి ఆన్‌లైన్‌లో ఫీజు చెల్లించి మీ సమీప RTA ఆఫీసులో ట్రాక్ టెస్ట్ స్లాట్ బుక్ చేయండి.',
        'ప్రింట్ స్లాట్ స్లిప్, ఒరిజినల్ LLR, ఆధార్ & సరైన RC, ఇన్సూరెన్స్, PUC ఉన్న వాహనంతో RTA ట్రాక్‌కు హాజరవ్వండి.',
        'టెస్ట్ పాస్ అయి బయోమెట్రిక్ పూర్తి చేస్తే స్మార్ట్ కార్డు పోస్టులో వస్తుంది మరియు RTA m-Wallet లో అప్‌డేట్ అవుతుంది.'
      ]
    },
    tips: {
      en: 'No broker or driving-school agent is required at any Telangana RTA—book your own track slot directly on Sarathi. For International Driving Permits (IDP), apply online on Sarathi 2 weeks before international travel.',
      te: 'RTA ట్రాక్ టెస్ట్‌కు మధ్యవర్తుల అవసరం లేదు—సారథిలో నేరుగా స్లాట్ బుక్ చేసుకోండి. విదేశీ ప్రయాణానికి 2 వారాల ముందే ఆన్‌లైన్‌లో IDP దరఖాస్తు చేసుకోండి.'
    },
    officialLinks: [
      { label: 'Sarathi Parivahan — Telangana Permanent DL, Renewal & IDP', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
      { label: 'Telangana Transport Dept (RTA)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['learners-licence-llr', 'vehicle-rc-transfer', 'hsrp-number-plates']
  },
  {
    id: 'vehicle-rc-transfer',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates & Traffic E-Challan', te: 'వాహన RC, HSRP ప్లేట్లు & ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'driving-licence',
    lastEdited: '23 December 2026',
    title: { en: 'Vehicle Registration (RC), Ownership Transfer & Hypothecation', te: 'వాహన రిజిస్ట్రేషన్ (RC), యాజమాన్య బదిలీ & హైపోథికేషన్' },
    summary: {
      en: 'How to transfer a used car or bike RC in Telangana (Forms 29 & 30), remove a paid-off bank loan hypothecation (Form 35), get an Inter-State NOC (Form 28), or renew a 15-year RC via Vahan Parivahan.',
      te: 'పాత కారు లేదా బైక్ RC బదిలీ (ఫారమ్ 29 & 30), లోన్ ముగిశాక హైపోథికేషన్ తొలగింపు (ఫారమ్ 35), అంతర్రాష్ట్ర NOC (ఫారమ్ 28) మరియు 15 ఏళ్ల RC రెన్యువల్ పూర్తి విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'Vahan Parivahan (Telangana)' },
        { label: 'Transfer Forms', value: 'Form 29 (2 copies) + Form 30' },
        { label: 'Loan Closure', value: 'Form 35 + Bank NOC (90-day validity)' },
        { label: 'Deadline', value: '14 days (same state) · 45 days (inter-state)' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'వాహన్ పరివాహన్ (తెలంగాణ)' },
        { label: 'బదిలీ ఫారాలు', value: 'ఫారమ్ 29 (2 కాపీలు) + ఫారమ్ 30' },
        { label: 'లోన్ తొలగింపు', value: 'ఫారమ్ 35 + బ్యాంకు NOC' },
        { label: 'గడువు', value: '14 రోజులు (రాష్ట్రంలో) · 45 రోజులు (ఇతర రాష్ట్రం)' }
      ]
    },
    ratesTable: {
      headers: { en: ['RC Service', 'Required Form(s)', 'Key Requirement'], te: ['RC సేవ', 'అవసరమైన ఫారాలు', 'ముఖ్య నిబంధన'] },
      rows: {
        en: [
          ['Ownership Transfer (Used Bike/Car)', 'Form 29 & Form 30', 'Original RC, valid Insurance, PUC, Buyer & Seller Aadhaar/PAN'],
          ['Hypothecation Termination (Loan Paid)', 'Form 35 (2 copies) + Bank NOC', 'Apply within 90 days of Bank NOC issue date'],
          ['Inter-State Transfer NOC (Moving out of TG)', 'Form 28 (3 copies) + Chassis pencil print', 'Clear all pending traffic e-challans first'],
          ['Duplicate RC (Lost/Damaged)', 'Form 26 + Police/MeeSeva Lost Report', 'Valid Insurance & PUC mandatory']
        ],
        te: [
          ['యాజమాన్య బదిలీ (పాత వాహనం)', 'ఫారమ్ 29 & ఫారమ్ 30', 'అసలు RC, ఇన్సూరెన్స్, PUC, ఇద్దరి ఆధార్/పాన్'],
          ['హైపోథికేషన్ తొలగింపు (లోన్ క్లోజర్)', 'ఫారమ్ 35 (2 కాపీలు) + బ్యాంకు NOC', 'బ్యాంకు NOC తేదీ నుండి 90 రోజుల్లో దరఖాస్తు'],
          ['అంతర్రాష్ట్ర NOC (ఇతర రాష్ట్రానికి బదిలీ)', 'ఫారమ్ 28 + ఛాసిస్ పెన్సిల్ ప్రింట్', 'ముందుగా అన్ని పెండింగ్ ఈ-చలాన్లు చెల్లించాలి'],
          ['డూప్లికేట్ RC (పోయినట్లయితే)', 'ఫారమ్ 26 + మీసేవ లాస్ట్ రిపోర్ట్', 'చెల్లుబాటు అయ్యే ఇన్సూరెన్స్ & PUC తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'Clear Pending Challans & Active Insurance First: Telangana RTA will not approve an RC transfer, NOC, or hypothecation removal if the vehicle has unpaid traffic e-challans, expired third-party insurance, or an expired PUC certificate.',
        'Seller Legal Protection: Until the RC is formally transferred to the buyer’s name in Vahan, the original seller remains legally liable for accidents, traffic fines, or criminal misuse—never hand over a vehicle without initiating the online Vahan transfer and retaining signed delivery notes.',
        'Moving an Out-of-State Vehicle to Telangana: Vehicles kept in Telangana for more than 12 months require re-registration (TG series) and payment of Telangana Life Tax (pro-rata based on vehicle age), with an NOC (Form 28) from the origin state.'
      ],
      te: [
        'చలాన్లు & ఇన్సూరెన్స్ తప్పనిసరి: పెండింగ్ ఈ-చలాన్లు ఉన్నా లేదా ఇన్సూరెన్స్/PUC గడువు ముగిసినా RTA లో RC బదిలీ ఆమోదించబడదు.',
        'అమ్మకందారు రక్షణ: వాహన RC కొనుగోలుదారు పేరు మీదకు మారే వరకు ప్రమాదాలు లేదా చలాన్లకు పాత యజమానే చట్టపరంగా బాధ్యుడవుతాడు—కాబట్టి ఆన్‌లైన్ బదిలీ వెంటనే పూర్తి చేయండి.',
        'ఇతర రాష్ట్రాల వాహనాలు: తెలంగాణలో 12 నెలలకు పైగా వాడే ఇతర రాష్ట్ర వాహనాలకు NOC (ఫారమ్ 28) తో TG రిజిస్ట్రేషన్ & లైఫ్ ట్యాక్స్ చెల్లించాలి.'
      ]
    },
    steps: {
      en: [
        'First check and clear any pending traffic fines on echallan.tspolice.gov.in/publicview/ and verify valid insurance & PUC.',
        'Open Vahan Parivahan Citizen Services, select “Telangana” and your registering RTA office, and enter your Registration Number & last 5 Chassis digits.',
        'Choose “Transfer of Ownership” (or “Termination of Hypothecation” / “Issue of NOC”), fill buyer/seller details, authenticate via Aadhaar/mobile OTP, upload signed Form 29/30 (or Form 35 + Bank NOC), and pay the statutory fee online.',
        'Print the Vahan fee receipt and appointment slip, and visit your nearest RTA office (shown below) for original RC verification if physical verification is required. Track Smart Card RC dispatch online and add it to RTA m-Wallet.'
      ],
      te: [
        'ముందుగా echallan.tspolice.gov.in/publicview/ లో పెండింగ్ చలాన్లు చెల్లించి ఇన్సూరెన్స్ & PUC సరిచూసుకోండి.',
        'వాహన్ పరివాహన్ పోర్టల్‌లో “Telangana” & మీ RTA ఎంచుకుని వాహన నంబర్, ఛాసిస్ చివరి 5 అంకెలు నమోదు చేయండి.',
        '“Transfer of Ownership” (లేదా “Termination of Hypothecation”) ఎంచుకుని ఫారమ్ 29/30 లేదా ఫారమ్ 35 అప్‌లోడ్ చేసి ఫీజు చెల్లించండి.',
        'రసీదు ప్రింట్ తీసుకుని అవసరమైతే సమీప RTA ఆఫీసులో అసలు RC పరిశీలన పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'When paying off a car or bike loan, ask your bank/NBFC for TWO originals of Form 35 plus a fresh NOC immediately—bank NOCs typically expire after 90 days.',
      te: 'వాహన లోన్ తీరిన వెంటనే బ్యాంకు నుండి 2 ఫారమ్ 35 కాపీలు మరియు NOC తీసుకోండి—బ్యాంకు NOC సాధారణంగా 90 రోజుల్లో గడువు ముగుస్తుంది.'
    },
    officialLinks: [
      { label: 'Vahan Parivahan — Telangana RC Services', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'Telangana Police E-Challan Verification', url: 'https://echallan.tspolice.gov.in/publicview/' },
      { label: 'Telangana Transport Department (RTA)', url: 'https://transport.telangana.gov.in' }
    ],
    related: ['rta-driving-licence', 'hsrp-number-plates', 'traffic-e-challan']
  },
  {
    id: 'hsrp-number-plates',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates & Traffic E-Challan', te: 'వాహన RC, HSRP ప్లేట్లు & ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'driving-licence',
    lastEdited: '23 December 2026',
    title: { en: 'High Security Registration Plates (HSRP): Rules & Online Booking', te: 'హై సెక్యూరిటీ నంబర్ ప్లేట్లు (HSRP): నిబంధనలు & ఆన్‌లైన్ బుకింగ్' },
    summary: {
      en: 'Who needs an HSRP plate and colour-coded fuel sticker in Telangana, how to order authentic tamper-proof plates online without scams, and dealer/home fitment options.',
      te: 'తెలంగాణలో HSRP నంబర్ ప్లేట్లు & రంగు ఫ్యూయల్ స్టిక్కర్లు ఎవరికి తప్పనిసరి, నకిలీ సైట్ల బారిన పడకుండా ఆన్‌లైన్‌లో బుక్ చేసే విధానం మరియు ఫిట్‌మెంట్ వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Mandatory For', value: 'All vehicles (esp. pre-April 2019)' },
        { label: 'Official Booking', value: 'bookmyhsrp.com / SIAM Authorized' },
        { label: 'Security Features', value: 'Chromium hologram, laser PIN & snap-locks' },
        { label: 'Required Info', value: 'RC No., Engine No. & Chassis No.' }
      ],
      te: [
        { label: 'ఎవరికి తప్పనిసరి', value: 'అన్ని వాహనాలు (ముఖ్యంగా ఏప్రిల్ 2019 ముందువి)' },
        { label: 'అధికారిక బుకింగ్', value: 'bookmyhsrp.com / SIAM గుర్తింపు' },
        { label: 'భద్రతా లక్షణాలు', value: 'హోలోగ్రామ్, లేజర్ PIN & స్నాప్-లాక్' },
        { label: 'అవసరమైన వివరాలు', value: 'RC నంబర్, ఇంజిన్ & ఛాసిస్ నంబర్' }
      ]
    },
    ratesTable: {
      headers: { en: ['HSRP Item / Vehicle Class', 'Indicative Fee / Rule', 'Key Requirement'], te: ['HSRP రకం / వాహన విభాగం', 'అంచనా ఫీజు / నియమం', 'ముఖ్య నిబంధన'] },
      rows: {
        en: [
          ['2-Wheeler HSRP Set (Front + Rear)', '₹350 – ₹500 (incl. GST & snap-locks)', 'Laser PIN synced to Vahan; non-removable rivets'],
          ['4-Wheeler HSRP + Colour Fuel Sticker', '₹650 – ₹1,150 (incl. GST)', 'Light Blue (Petrol/CNG), Orange (Diesel), Green (EV) sticker'],
          ['Replacement Colour Sticker Only', '₹100 – ₹150', 'Required if windshield is replaced on a 4-wheeler'],
          ['Home Fitment Convenience Add-on', '~₹125 – ₹250 extra (optional)', 'Available in select Hyderabad / urban pin codes']
        ],
        te: [
          ['2-వీలర్ HSRP సెట్ (ముందు + వెనుక)', '₹350 – ₹500 (GST & స్నాప్-లాక్స్ సహా)', 'వాహన్ డేటాబేస్‌కు లేజర్ PIN లింక్ అవుతుంది'],
          ['4-వీలర్ HSRP + ఫ్యూయల్ స్టిక్కర్', '₹650 – ₹1,150 (GST సహా)', 'పెట్రోల్ (నీలం), డీజిల్ (నారింజ), EV (ఆకుపచ్చ) స్టిక్కర్'],
          ['విండ్‌షీల్డ్ స్టిక్కర్ మాత్రమే (మార్పు)', '₹100 – ₹150', 'కారు అద్దం మార్చినప్పుడు మళ్లీ తీసుకోవాలి'],
          ['హోమ్ ఫిట్‌మెంట్ అదనపు ఛార్జీ', '~₹125 – ₹250 (ఐచ్ఛికం)', 'ఎంపిక చేసిన హైదరాబాద్ / పట్టణ పిన్‌కోడ్‌లలో లభ్యం']
        ]
      }
    },
    eligibility: {
      en: [
        'Pre-April 2019 Vehicles: Vehicles sold after April 1, 2019 come pre-fitted with HSRP by the dealer; older AP/TS vehicles registered before April 2019 must upgrade to authentic HSRP plates.',
        'Colour-Coded Windshield Sticker (4-Wheelers): Petrol/CNG vehicles carry a Light Blue sticker, Diesel carries Orange, and Electric Vehicles carry Green—linked to your plate’s unique laser code.',
        'Fancy or Non-Standard Fonts Illegal: Stylised fonts, regional script plates, political symbols, or damaged plates attract automatic ANPR camera e-challans across Telangana.'
      ],
      te: [
        'ఏప్రిల్ 2019 ముందు వాహనాలు: ఏప్రిల్ 1, 2019 తర్వాత కొత్త వాహనాలకు డీలర్ వద్దే HSRP వస్తుంది; అంతకు ముందు రిజిస్టర్ అయిన AP/TS పాత వాహనాలన్నీ HSRP కు మారాలి.',
        'ఫోర్-వీలర్ విండ్‌షీల్డ్ స్టిక్కర్: పెట్రోల్/CNG (లేత నీలం), డీజిల్ (నారింజ), ఎలక్ట్రిక్ (ఆకుపచ్చ) స్టిక్కర్ తప్పనిసరి.',
        'ఫ్యాన్సీ నంబర్ ప్లేట్లు నిషేధం: స్టైలిష్ ఫాంట్లు, ప్రాంతీయ అక్షరాలు లేదా విరిగిన ప్లేట్లపై తెలంగాణ ట్రాఫిక్ కెమెరాలు ఆటోమేటిక్ ఈ-చలాన్ వేస్తాయి.'
      ]
    },
    steps: {
      en: [
        'Keep your Vehicle RC handy (you will need the exact Registration Number, last 5 digits of the Chassis Number, and last 5 digits of the Engine Number).',
        'Visit the authorized booking portal (bookmyhsrp.com or your OEM manufacturer’s official SIAM link), select “Telangana”, and choose “High Security Registration Plate with Colour Sticker”.',
        'Pick either Dealership Fitment (at a nearby authorized brand service centre) or Home Delivery/Fitment where available in Hyderabad/Secunderabad.',
        'Pay the fixed fee online, download the booking receipt (which also acts as proof during traffic checks until fitment), and have the technician rivet the non-removable snap-locks onto your vehicle.'
      ],
      te: [
        'మీ వాహన RC సిద్ధంగా ఉంచుకోండి (రిజిస్ట్రేషన్ నంబర్, ఛాసిస్ & ఇంజిన్ చివరి 5 అంకెలు అవసరం).',
        'bookmyhsrp.com లో “Telangana” ఎంచుకుని “High Security Registration Plate with Colour Sticker” పై క్లిక్ చేయండి.',
        'మీ సమీప అధీకృత డీలర్ ఫిట్‌మెంట్ లేదా హోమ్ ఫిట్‌మెంట్ స్లాట్ ఎంచుకోండి.',
        'ఆన్‌లైన్‌లో ఫీజు చెల్లించి రసీదు డౌన్‌లోడ్ చేసుకోండి. స్లాట్ రోజున స్నాప్-లాక్ రివెట్స్‌తో ప్లేట్లు అమర్చించుకోండి.'
      ]
    },
    tips: {
      en: 'Beware of roadside number-plate shops selling fake “HSRP look-alike” plates—authentic HSRP laser serial numbers are uploaded directly to the national Vahan database.',
      te: 'రోడ్డు పక్కన షాపుల్లో అమ్మే నకిలీ HSRP ప్లేట్లు వేసుకోవద్దు—అసలు HSRP లేజర్ కోడ్లు మాత్రమే వాహన్ డేటాబేస్‌లో నమోదవుతాయి.'
    },
    officialLinks: [
      { label: 'BookMyHSRP Authorized Booking Portal', url: 'https://bookmyhsrp.com/' },
      { label: 'Vahan Parivahan (Check Vehicle Record)', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'Telangana Transport Department', url: 'https://transport.telangana.gov.in' }
    ],
    related: ['vehicle-rc-transfer', 'traffic-e-challan', 'rta-driving-licence']
  },
  {
    id: 'traffic-e-challan',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates & Traffic E-Challan', te: 'వాహన RC, HSRP ప్లేట్లు & ఈ-చలాన్' },
    deptId: 'home',
    officeType: 'rta',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Traffic E-Challan: Check Photo Evidence, Pay or Dispute Fines', te: 'ట్రాఫిక్ ఈ-చలాన్: ఫోటో తనిఖీ, ఆన్‌లైన్ చెల్లింపు & అభ్యంతరం' },
    summary: {
      en: 'How to check pending Hyderabad, Cyberabad, Rachakonda, and Telangana district traffic e-challans with photographic evidence, pay securely online, or dispute a wrong/cloned number-plate fine.',
      te: 'హైదరాబాద్, సైబరాబాద్, రాచకొండ & తెలంగాణ జిల్లాల ట్రాఫిక్ ఈ-చలాన్ ఫోటో ఆధారాలు చూడటం, సురక్షితంగా చెల్లించడం మరియు తప్పుగా పడిన చలాన్‌పై అభ్యంతరం తెలిపే విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Lookup', value: 'echallan.tspolice.gov.in/publicview/' },
        { label: 'Evidence Shown', value: 'Time-stamped violation photo & location' },
        { label: 'Payment Modes', value: 'T-Wallet, UPI, MeeSeva, NetBanking' },
        { label: 'Traffic Helpline', value: '9010203626 (Hyd Traffic) · 112' }
      ],
      te: [
        { label: 'అధికారిక సైట్', value: 'echallan.tspolice.gov.in/publicview/' },
        { label: 'ఆధారం', value: 'తేదీ, సమయం & స్థలంతో ఫోటో' },
        { label: 'చెల్లింపు మార్గాలు', value: 'T-వాలెట్, UPI, మీసేవ, నెట్‌బ్యాంకింగ్' },
        { label: 'ట్రాఫిక్ హెల్ప్‌లైన్', value: '9010203626 (హైదరాబాద్) · 112' }
      ]
    },
    ratesTable: {
      headers: { en: ['E-Challan Action / Channel', 'Charge / Fee', 'Key Note'], te: ['ఈ-చలాన్ చర్య / మార్గం', 'ఛార్జీ / ఫీజు', 'ముఖ్య గమనిక'] },
      rows: {
        en: [
          ['Inspect Photo Proof & Pay via T-Wallet', 'Challan fine + ₹0 surcharge', 'Instant clearance in Telangana Police & Vahan records'],
          ['Pay via UPI / NetBanking / MeeSeva', 'Challan fine + nominal gateway/user fee', 'Save printed or PDF receipt with Challan Number'],
          ['Dispute Wrong / Cloned Plate Challan', '₹0 (Free via Traffic Helpdesk)', 'Email challan screenshot + RC photo or call 9010203626'],
          ['National Lok Adalat Resolution', '₹0 court fee', 'Quarterly TSLSA sessions for compoundable pending fines']
        ],
        te: [
          ['ఫోటో తనిఖీ & T-వాలెట్ చెల్లింపు', 'చలాన్ మొత్తం + ₹0 అదనపు ఛార్జీ', 'తెలంగాణ పోలీస్ & వాహన్ రికార్డుల్లో తక్షణ అప్‌డేట్'],
          ['UPI / నెట్‌బ్యాంకింగ్ / మీసేవ చెల్లింపు', 'చలాన్ మొత్తం + నామమాత్రపు ఫీజు', 'చలాన్ నంబర్ ఉన్న రసీదును భద్రపరచండి'],
          ['తప్పు / నకిలీ ప్లేట్ చలాన్ అభ్యంతరం', '₹0 (ట్రాఫిక్ హెల్ప్‌డెస్క్ ద్వారా ఉచితం)', 'చలాన్ స్క్రీన్‌షాట్ & RC ఫోటో పంపండి లేదా 9010203626కు కాల్ చేయండి'],
          ['జాతీయ లోక్ అదాలత్ పరిష్కారం', '₹0 కోర్టు ఫీజు', 'త్రైమాసిక TSLSA లోక్ అదాలత్‌లో పెండింగ్ చలాన్ల పరిష్కారం']
        ]
      }
    },
    eligibility: {
      en: [
        'Photo-Verified Transparency: Every camera-captured Telangana Police e-challan includes a viewable violation photograph, date/time stamp, junction name, and Motor Vehicles Act section.',
        'Disputing Wrong / Cloned Plate Fines: If the violation photo shows a different vehicle model, colour, or misread registration digit, you have the right to contest it through the Telangana Police Traffic Helpdesk or National Lok Adalat.',
        'National Lok Adalat & Discount Drives: Pending compoundable traffic challans can also be resolved during quarterly National Lok Adalat sessions (announced by TSLSA/Telangana Police).'
      ],
      te: [
        'ఫోటో ఆధారం: తెలంగాణ పోలీస్ ఈ-చలాన్ పోర్టల్‌లో ప్రతి చలాన్‌కు తేదీ, సమయం, ప్రాంతం మరియు వాహన ఫోటో కనిపిస్తుంది.',
        'తప్పు చలాన్‌పై ఫిర్యాదు: ఫోటోలో వేరే వాహనం ఉన్నా లేదా నంబర్ ప్లేట్ తప్పుగా చదివినా ట్రాఫిక్ హెల్ప్‌డెస్క్ లేదా లోక్ అదాలత్ ద్వారా రద్దు చేయించుకోవచ్చు.',
        'లోక్ అదాలత్: పెండింగ్ ట్రాఫిక్ చలాన్లను జాతీయ లోక్ అదాలత్ సమయాల్లో కూడా పరిష్కరించుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Go directly to Telangana Police E-Challan Public View (echallan.tspolice.gov.in/publicview/) and enter your Vehicle Registration Number (e.g., TS09XX1234 or TG07XX1234) and captcha.',
        'Click the camera/image icon next to each challan to inspect the photographic proof before paying.',
        'Select the challans to settle and pay via T-Wallet (zero extra charge), NetBanking, or UPI—or pay at any MeeSeva centre using your vehicle number.',
        'If a challan is clearly erroneous (wrong vehicle/misread digit), email the screenshot + your RC photo to the respective Commissionerate Traffic E-Challan Helpdesk (e.g., Hyderabad / Cyberabad / Rachakonda Traffic Police) or call 9010203626.'
      ],
      te: [
        'echallan.tspolice.gov.in/publicview/ లో మీ వాహన నంబర్ మరియు క్యాప్చా నమోదు చేయండి.',
        'చెల్లించే ముందు ప్రతి చలాన్ పక్కన ఉన్న ఫోటోను తప్పక పరిశీలించండి.',
        'సరైన చలాన్లను ఎంచుకుని T-వాలెట్, UPI, నెట్‌బ్యాంకింగ్ లేదా సమీప మీసేవ కేంద్రంలో చెల్లించండి.',
        'తప్పుగా పడిన చలాన్ అయితే స్క్రీన్‌షాట్ & మీ RC ఫోటోతో సంబంధిత ట్రాఫిక్ పోలీస్ హెల్ప్‌డెస్క్‌కు పంపండి లేదా 9010203626కు సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'NEVER click WhatsApp or SMS links claiming “Pay traffic challan APK / instant 50% discount”—that is a widespread phishing scam. Only check and pay on echallan.tspolice.gov.in/publicview/.',
      te: '“చలాన్ డిస్కౌంట్” అంటూ వాట్సాప్ లేదా SMS లో వచ్చే నకిలీ APK లింకులను ఎప్పుడూ క్లిక్ చేయవద్దు—అధికారిక echallan.tspolice.gov.in/publicview/ మాత్రమే వాడండి.'
    },
    officialLinks: [
      { label: 'Telangana Police E-Challan Public View', url: 'https://echallan.tspolice.gov.in/publicview/' },
      { label: 'T-Wallet Zero-Fee Government Payments', url: 'https://twallet.telangana.gov.in' },
      { label: 'Hyderabad Police Citizen Portal', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['hsrp-number-plates', 'vehicle-rc-transfer', 'cyber-fraud-1930']
  },
  {
    id: 'road-damage-tracsha',
    category: 'transport-driving',
    subcategoryId: 'public-transport-roads',
    subcategory: { en: 'Public Transport & Road Maintenance', te: 'ప్రజా రవాణా & రోడ్డు నిర్వహణ' },
    deptId: 'roads-buildings',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Reporting Potholes & Road Damage (R&B T-RACSHA & GHMC)', te: 'రోడ్డు గుంతలు & రహదారి నష్టంపై ఫిర్యాదు (R&B T-RACSHA & GHMC)' },
    summary: {
      en: 'Which authority maintains which road in Telangana—how to geo-tag highway potholes on R&B’s T-RACSHA app, report city roads to MyGHMC (040-2111 1111), or National Highways to 1033.',
      te: 'తెలంగాణలో ఏ రోడ్డు ఏ శాఖ పరిధిలోకి వస్తుంది—రాష్ట్ర రహదారులపై T-RACSHA యాప్, హైదరాబాద్ రోడ్లకు MyGHMC (040-2111 1111) మరియు జాతీయ రహదారులకు 1033 లో ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'State Highways / MDR', value: 'T-RACSHA App (R&B Dept)' },
        { label: 'Hyderabad City Roads', value: 'MyGHMC App · 040-2111 1111' },
        { label: 'National Highways', value: '1033 (NHAI 24×7) · Rajmargyatra' },
        { label: 'Rural Village Roads', value: 'Panchayat Raj Engineering Dept' }
      ],
      te: [
        { label: 'రాష్ట్ర రహదారులు (SH/MDR)', value: 'T-RACSHA యాప్ (R&B శాఖ)' },
        { label: 'హైదరాబాద్ సిటీ రోడ్లు', value: 'MyGHMC యాప్ · 040-2111 1111' },
        { label: 'జాతీయ రహదారులు (NH)', value: '1033 (NHAI 24×7)' },
        { label: 'గ్రామీణ రోడ్లు', value: 'పంచాయతీ రాజ్ ఇంజనీరింగ్ శాఖ' }
      ]
    },
    ratesTable: {
      headers: { en: ['Road Type', 'Maintaining Authority', 'Complaint Channel & Fee'], te: ['రోడ్డు రకం', 'నిర్వహణ శాఖ', 'ఫిర్యాదు మార్గం & ఫీజు'] },
      rows: {
        en: [
          ['State Highways (SH) & Major District Roads', 'Telangana R&B Department', 'T-RACSHA App (geo-tagged photo) · ₹0'],
          ['Greater Hyderabad City & Colony Roads', 'GHMC (ORR / Radials: HMDA)', 'MyGHMC App / 040-2111 1111 · ₹0'],
          ['National Highways (NH-44, NH-65, NH-163)', 'National Highways Authority (NHAI)', '1033 (24×7) / Rajmargyatra App · ₹0'],
          ['Rural Village & Mandal Link Roads', 'Panchayat Raj Engineering Dept', 'Gram Panchayat / Monday Praja Vani · ₹0']
        ],
        te: [
          ['రాష్ట్ర రహదారులు (SH) & ప్రధాన జిల్లా రోడ్లు', 'తెలంగాణ R&B శాఖ', 'T-RACSHA యాప్ (జియో-ట్యాగ్ ఫోటో) · ₹0'],
          ['హైదరాబాద్ నగర & కాలనీ రోడ్లు', 'GHMC (ORR: HMDA)', 'MyGHMC యాప్ / 040-2111 1111 · ₹0'],
          ['జాతీయ రహదారులు (NH-44, NH-65, NH-163)', 'జాతీయ రహదారుల సంస్థ (NHAI)', '1033 (24×7) / రాజ్‌మార్గ్‌యాత్ర యాప్ · ₹0'],
          ['గ్రామీణ & మండల రోడ్లు', 'పంచాయతీ రాజ్ ఇంజనీరింగ్ శాఖ', 'గ్రామ పంచాయతీ / సోమవారం ప్రజా వాణి · ₹0']
        ]
      }
    },
    eligibility: {
      en: [
        'State Highways (SH) & Major District Roads (MDR): Maintained by the Telangana Roads & Buildings (R&B) Department—citizens can report potholes, washed-out culverts, waterlogging, or broken signage via the T-RACSHA app.',
        'Hyderabad Urban & Colony Roads: Maintained by GHMC (and HMDA for Outer Ring Road / radial roads). Report potholes, open manholes, or broken streetlights on MyGHMC or 040-2111 1111.',
        'National Highways (e.g., NH-44, NH-65, NH-163): Maintained by NHAI—call 1033 (24×7 emergency + pothole reporting) or use the Rajmargyatra app.'
      ],
      te: [
        'రాష్ట్ర రహదారులు & ప్రధాన జిల్లా రోడ్లు: R&B శాఖ పరిధిలో ఉంటాయి—గుంతలు, కల్వర్టు నష్టం లేదా సైన్ బోర్డులపై T-RACSHA యాప్‌లో ఫోటోతో ఫిర్యాదు చేయవచ్చు.',
        'హైదరాబాద్ నగర రోడ్లు: GHMC (ORR/రేడియల్ రోడ్లకు HMDA) పరిధిలో ఉంటాయి—MyGHMC యాప్ లేదా 040-2111 1111 లో ఫిర్యాదు చేయండి.',
        'జాతీయ రహదారులు (NH-44, NH-65, NH-163): NHAI 1033 హెల్ప్‌లైన్ లేదా రాజ్‌మార్గ్‌యాత్ర యాప్‌లో ఫిర్యాదు చేయవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Take a clear daytime photo of the pothole, collapsed culvert, or open manhole with GPS location enabled on your phone.',
        'For State Highways / District roads: Submit the geo-tagged photo in the R&B T-RACSHA app—the system auto-routes it to the responsible Assistant Executive Engineer (AEE) with repair photo proof.',
        'For Greater Hyderabad roads: Lodge a “Road Repair / Pothole” ticket on the MyGHMC app or call 040-2111 1111 and save your Grievance ID.',
        'If a dangerous stretch remains unrepaired after 14 days, escalate with your Ticket ID at Monday Praja Vani at your District Collectorate.'
      ],
      te: [
        'మీ ఫోన్‌లో GPS ఆన్ చేసి రోడ్డు గుంత లేదా నష్టం యొక్క స్పష్టమైన ఫోటో తీయండి.',
        'రాష్ట్ర రహదారులకు R&B T-RACSHA యాప్‌లో ఫోటో అప్‌లోడ్ చేయండి—ఇది నేరుగా సంబంధిత ఇంజనీర్ (AEE) కు వెళ్తుంది.',
        'హైదరాబాద్ రోడ్లకు MyGHMC యాప్‌లో లేదా 040-2111 1111 లో ఫిర్యాదు చేసి టోకెన్ నంబర్ భద్రపరచండి.',
        '14 రోజుల్లో మరమ్మతు కాకపోతే సోమవారం జిల్లా కలెక్టరేట్ ప్రజా వాణిలో టోకెన్ నంబర్‌తో ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'For commercial property access along a State Highway or laying underground utility lines, businesses must apply for Highway Right-of-Way (RoW) NOC on www.telangana.gov.in/departments/roads-and-buildings/.',
      te: 'రాష్ట్ర రహదారుల పక్కన వాణిజ్య ప్రవేశం లేదా కేబుల్ పనుల కోసం www.telangana.gov.in/departments/roads-and-buildings/ లో RoW NOC తప్పనిసరి.'
    },
    officialLinks: [
      { label: 'Telangana Roads & Buildings (R&B) Dept', url: 'https://www.telangana.gov.in/departments/roads-and-buildings/' },
      { label: 'GHMC Official Civic Portal', url: 'https://www.ghmc.gov.in' },
      { label: 'Praja Vani Grievance Tracking', url: 'https://prajapalana.telangana.gov.in' }
    ],
    related: ['traffic-e-challan', 'tgsrtc-free-bus', 'praja-vani-grievance']
  },
  {
    id: 'tgsrtc-free-bus',
    category: 'transport-driving',
    subcategoryId: 'public-transport-roads',
    subcategory: { en: 'Public Transport & Road Maintenance', te: 'ప్రజా రవాణా & రోడ్డు నిర్వహణ' },
    deptId: 'public-enterprises',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'TGSRTC Mahalakshmi Free Bus Travel, Student & Commuter Passes', te: 'TGSRTC మహాలక్ష్మి ఉచిత బస్సు ప్రయాణం & బస్సు పాసులు' },
    summary: {
      en: 'Which TGSRTC buses are 100% free for women, girls, and transgender Telangana residents under Mahalakshmi, valid ID rules, plus student, NGO, and general monthly bus passes.',
      te: 'మహాలక్ష్మి పథకం కింద తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లకు ఏ TGSRTC బస్సులు ఉచితం, గుర్తింపు కార్డు నియమాలు మరియు విద్యార్థి/సాధారణ బస్సు పాసుల వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Free Travel Eligibility', value: 'All women, girls & transgender TG residents' },
        { label: 'Income Limit', value: 'None (Universal across Telangana)' },
        { label: 'TGSRTC Helpline', value: '040-69440000 (24×7)' },
        { label: 'Online Passes', value: 'tgsrtcpass.com' }
      ],
      te: [
        { label: 'ఉచిత ప్రయాణ అర్హత', value: 'తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లు' },
        { label: 'ఆదాయ పరిమితి', value: 'లేదు (అందరికీ వర్తిస్తుంది)' },
        { label: 'TGSRTC హెల్ప్‌లైన్', value: '040-69440000 (24×7)' },
        { label: 'ఆన్‌లైన్ పాసులు', value: 'tgsrtcpass.com' }
      ]
    },
    eligibility: {
      en: [
        'Eligible Bus Categories (Free Travel): Palle Velugu, Express, City Ordinary, and Metro Express buses operating within Telangana state borders.',
        'Not Covered Under Free Travel: Interstate trips beyond the Telangana border, AC services (Vajra, Garuda, Lahari, Metro Luxury AC), Super Luxury, Deluxe, and Airport Pushpak buses.',
        'Student & General Bus Passes: School/college students (including free passes for girls up to Class 10 / boys up to Class 7) and daily commuters can apply online at tgsrtcpass.com.'
      ],
      te: [
        'ఉచిత బస్సు రకాలు: తెలంగాణ రాష్ట్ర సరిహద్దుల్లో నడిచే పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ మరియు మెట్రో ఎక్స్‌ప్రెస్ బస్సులు.',
        'వర్తించని బస్సులు: ఇతర రాష్ట్రాల ప్రయాణాలు, AC బస్సులు, సూపర్ లగ్జరీ, డీలక్స్ మరియు ఎయిర్‌పోర్ట్ పుష్పక్ బస్సులు.',
        'విద్యార్థి & సాధారణ పాసులు: పాఠశాల/కాలేజీ విద్యార్థులు మరియు రోజువారీ ప్రయాణికులు tgsrtcpass.com ద్వారా పాసులు పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Board any eligible Palle Velugu, Express, City Ordinary, or Metro Express TGSRTC bus.',
        'Show an original or DigiLocker valid government photo ID displaying your Telangana address (Aadhaar, Voter ID, Driving Licence, or Passport) to the conductor.',
        'Collect your printed ₹0 Zero-Fare ticket and retain it until you get off the bus (ticket inspectors verify zero-tickets too).',
        'For Student or Monthly Commuter Bus Passes: Apply online at tgsrtcpass.com, upload photo & bonafide/ID, and collect your pass at the selected TGSRTC counter.'
      ],
      te: [
        'పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ లేదా మెట్రో ఎక్స్‌ప్రెస్ TGSRTC బస్సు ఎక్కండి.',
        'కండక్టర్‌కు తెలంగాణ చిరునామా ఉన్న ఆధార్, ఓటరు కార్డు లేదా డ్రైవింగ్ లైసెన్స్ చూపించండి.',
        'ప్రింటెడ్ ₹0 జీరో టికెట్ తప్పక తీసుకుని బస్సు దిగే వరకు దగ్గరే ఉంచుకోండి.',
        'విద్యార్థి/కమ్యూటర్ బస్సు పాసుల కోసం tgsrtcpass.com లో దరఖాస్తు చేసి సమీప కౌంటర్‌లో తీసుకోండి.'
      ]
    },
    tips: {
      en: 'Track live TGSRTC bus locations via the TGSRTC Gamyam app. Report rude staff, refusal of zero-tickets, or missed stops immediately on 040-69440000.',
      te: 'బస్సు లైవ్ లొకేషన్ కోసం TGSRTC గమ్యం యాప్ వాడండి. జీరో టికెట్ నిరాకరణ లేదా ఫిర్యాదులకు 040-69440000కు కాల్ చేయండి.'
    },
    officialLinks: [
      { label: 'TGSRTC Official Portal', url: 'https://www.tgsrtc.telangana.gov.in' },
      { label: 'TGSRTC Online Bus Pass Portal', url: 'https://tgsrtcpass.com' },
      { label: 'Praja Palana Six Guarantees Portal', url: 'https://prajapalana.telangana.gov.in/Applicationstatus' }
    ],
    related: ['mahalakshmi-lpg', 'hyderabad-metro', 'she-teams-women-safety']
  },
  {
    id: 'hyderabad-metro',
    category: 'transport-driving',
    subcategoryId: 'public-transport-roads',
    subcategory: { en: 'Public Transport & Road Maintenance', te: 'ప్రజా రవాణా & రోడ్డు నిర్వహణ' },
    deptId: 'transport',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Hyderabad Metro Rail: Ticketing, WhatsApp QR & Smart Cards', te: 'హైదరాబాద్ మెట్రో రైల్: టికెట్లు, వాట్సాప్ QR & స్మార్ట్ కార్డులు' },
    summary: {
      en: 'How to commute across Hyderabad Metro’s Red, Blue, and Green corridors—instant WhatsApp QR tickets, Smart Card discounts, Super Saver off-peak passes, and station accessibility.',
      te: 'హైదరాబాద్ మెట్రో రెడ్, బ్లూ & గ్రీన్ లైన్లలో ప్రయాణం—వాట్సాప్ QR టికెట్లు, స్మార్ట్ కార్డు డిస్కౌంట్లు, సూపర్ సేవర్ పాసులు మరియు స్టేషన్ సౌకర్యాలు.'
    },
    facts: {
      en: [
        { label: 'WhatsApp QR Ticket', value: '+91 83411 46468 (Send "Hi")' },
        { label: 'Helpline', value: '040-2333 2555' },
        { label: 'Corridors', value: 'Red · Blue · Green (3 Interchange Hubs)' },
        { label: 'Official App', value: 'TSavaari (QR & Smart Card Top-up)' }
      ],
      te: [
        { label: 'వాట్సాప్ QR టికెట్', value: '+91 83411 46468 ("Hi" పంపండి)' },
        { label: 'హెల్ప్‌లైన్', value: '040-2333 2555' },
        { label: 'లైన్లు', value: 'రెడ్ · బ్లూ · గ్రీన్ (3 ఇంటర్‌చేంజ్ స్టేషన్లు)' },
        { label: 'అధికారిక యాప్', value: 'TSavaari యాప్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Ticket / Pass Option', 'Fare / Discount Structure', 'Best For'], te: ['టికెట్ / పాస్ రకం', 'ఛార్జీ / రాయితీ వివరాలు', 'ఎవరికి ఉత్తమం'] },
      rows: {
        en: [
          ['WhatsApp QR / TSavaari / Token', 'Distance-based fare (check live fare on ltmetro.com)', 'Queue-free single or return trips via UPI'],
          ['Contactless Metro Smart Card', 'Standard card fare discount (instant tap entry)', 'Daily office, IT corridor & college commuters'],
          ['Super Saver Holiday / Off-Peak Pass', 'Notified flat holiday fare (available at counters)', 'Unlimited rides on notified public holidays'],
          ['Interchange Transfer (Paid Area)', '₹0 extra interchange fee', 'Free switching at Ameerpet, Parade Ground & MGBS']
        ],
        te: [
          ['వాట్సాప్ QR / TSavaari / టోకెన్', 'దూరాన్ని బట్టి ఛార్జీ (ltmetro.com లో తాజా ధర చూడండి)', 'క్యూ లేకుండా UPI తో తక్షణ ప్రయాణం'],
          ['మెట్రో స్మార్ట్ కార్డు', 'స్మార్ట్ కార్డు రాయితీ (త్వరిత గేట్ ఎంట్రీ)', 'రోజువారీ ఉద్యోగులు & విద్యార్థులకు'],
          ['సూపర్ సేవర్ హాలిడే పాస్', 'నోటిఫైడ్ సెలవు రోజుల్లో స్థిర ధర పాస్', 'సెలవు దినాల్లో అపరిమిత ప్రయాణాలకు'],
          ['ఇంటర్‌చేంజ్ మార్పు (స్టేషన్ లోపల)', '₹0 అదనపు ఛార్జీ', 'అమీర్‌పేట్, పరేడ్ గ్రౌండ్ & MGBS వద్ద ఉచిత మార్పు']
        ]
      }
    },
    eligibility: {
      en: [
        'Corridors & Interchanges: Red Line (Miyapur–LB Nagar), Blue Line (Nagole–Raidurg), and Green Line (JBS Parade Ground–MGBS). Interchange freely inside paid zones at Ameerpet (Red↔Blue), Parade Ground (Blue↔Green), and MGBS (Red↔Green).',
        'Smart Cards & Discounts: Contactless Metro Smart Cards (available at any station counter) provide fare discounts over single-journey tokens and save queue time.',
        'Accessibility & Safety: All stations feature lifts, ramps, tactile paths, dedicated women-only coach sections, CCTV, and lost-and-found desks.'
      ],
      te: [
        'లైన్లు & ఇంటర్‌చేంజ్: రెడ్ (మియాపూర్–LB నగర్), బ్లూ (నాగోల్–రాయదుర్గ్), గ్రీన్ (JBS–MGBS). అమీర్‌పేట్, పరేడ్ గ్రౌండ్ & MGBS వద్ద లైన్లు మార్చుకోవచ్చు.',
        'స్మార్ట్ కార్డులు: ఏ స్టేషన్ కౌంటర్‌లోనైనా మెట్రో స్మార్ట్ కార్డు తీసుకోవచ్చు—ప్రయాణ ఛార్జీలపై రాయితీ & క్యూ లేకుండా ప్రవేశం లభిస్తుంది.',
        'భద్రత & సౌకర్యాలు: అన్ని స్టేషన్లలో లిఫ్టులు, ర్యాంపులు, మహిళల ప్రత్యేక కోచ్ మరియు CCTV పర్యవేక్షణ ఉన్నాయి.'
      ]
    },
    steps: {
      en: [
        'For instant queue-free QR tickets: Message “Hi” to +91 83411 46468 on WhatsApp (or use TSavaari / Paytm / PhonePe), pick origin and destination stations, and pay via UPI.',
        'Scan the QR code directly at the Automatic Fare Collection (AFC) entry and exit gates—no need to buy a plastic token.',
        'For daily commuting: Purchase a Metro Smart Card at any station ticket office and recharge online via TSavaari or UPI apps.'
      ],
      te: [
        'క్యూ లేకుండా తక్షణ QR టికెట్ కోసం +91 83411 46468 కు వాట్సాప్‌లో “Hi” పంపి స్టేషన్లు ఎంచుకుని UPI ద్వారా చెల్లించండి.',
        'మీ ఫోన్‌లోని QR కోడ్‌ను ఎంట్రీ & ఎగ్జిట్ గేట్ల వద్ద నేరుగా స్కాన్ చేయండి.',
        'రోజువారీ ప్రయాణికులు స్టేషన్ కౌంటర్‌లో మెట్రో స్మార్ట్ కార్డు తీసుకుని TSavaari/UPI ద్వారా రీఛార్జ్ చేసుకోవచ్చు.'
      ]
    },
    tips: {
      en: 'Keep your QR ticket or token until exiting your destination gate—losing a token attracts a maximum-fare penalty. Check special holiday/super-saver passes at station counters.',
      te: 'గమ్యస్థానం గేట్ దాటే వరకు QR టికెట్ లేదా టోకెన్ దగ్గరే ఉంచుకోండి.'
    },
    officialLinks: [
      { label: 'Hyderabad Metro Rail Official Portal (HMRL)', url: 'https://hmrl.co.in' },
      { label: 'L&T Metro Rail Hyderabad (Fares & Timings)', url: 'https://www.ltmetro.com' }
    ],
    related: ['tgsrtc-free-bus', 'road-damage-tracsha', 'traffic-e-challan']
  }
];
