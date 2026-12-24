// Dedicated Atomic Single-Requirement Guides: Transport, Driving & Public Transit (10 Leaf Pages)
// Every distinct RTA, Vehicle RC, and TGSRTC citizen task has its own focused bilingual page.

export const ATOMIC_TRANSPORT_GUIDES = [
  // =========================================================================
  // 1. PERMANENT DRIVING LICENCE (NEW DL FROM LLR — AUTOMATED TRACK TEST)
  // =========================================================================
  {
    id: 'rta-driving-licence',
    category: 'transport-driving',
    subcategoryId: 'driving-licences',
    subcategory: { en: 'Driving Licences (LLR, Permanent DL & IDP)', te: 'డ్రైవింగ్ లైసెన్సులు (LLR, పర్మనెంట్ DL & IDP)' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'driving-licence',
    lastEdited: '23 December 2026',
    title: {
      en: 'Permanent Driving Licence (DL): Automated Track Test & Smart Card',
      te: 'పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (DL): ఆటోమేటెడ్ ట్రాక్ టెస్ట్ & స్మార్ట్ కార్డు'
    },
    summary: {
      en: 'How to upgrade your Telangana Learner’s Licence (LLR) to a Permanent Driving Licence between Day 30 and Day 180—booking a Sarathi slot, passing the automated 8-track, H-track & slope test, fees, 7-day re-test rules, and instant RTA m-Wallet access.',
      te: 'లెర్నర్ లైసెన్స్ (LLR) తీసుకున్న 30 నుండి 180 రోజుల మధ్య తెలంగాణ పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (DL) పొందే పూర్తి విధానం—సారథి స్లాట్ బుకింగ్, ఆటోమేటెడ్ 8-ట్రాక్/H-ట్రాక్/స్లోప్ టెస్ట్, ఫీజులు, 7 రోజుల రీ-టెస్ట్ నిబంధన & RTA m-Wallet.'
    },
    facts: {
      en: [
        { label: 'Mandatory Wait Window', value: 'Day 30 to Day 180 of valid LLR' },
        { label: 'Driving Test Type', value: 'Automated 8-Track / H-Track / Gradient' },
        { label: 'Re-Test Waiting Rule', value: 'After 7 days (₹300/class re-test fee)' },
        { label: 'Card & Digital Copy', value: 'Speed Post Smart Card + RTA m-Wallet' }
      ],
      te: [
        { label: 'తప్పనిసరి గడువు', value: 'చెల్లుబాటు అయ్యే LLR 30–180 రోజుల మధ్య' },
        { label: 'డ్రైవింగ్ పరీక్ష', value: 'ఆటోమేటెడ్ 8-ట్రాక్ / H-ట్రాక్ / స్లోప్ టెస్ట్' },
        { label: 'రీ-టెస్ట్ నియమం', value: '7 రోజుల తర్వాత (విభాగానికి ₹300 ఫీజు)' },
        { label: 'కార్డు & డిజిటల్ కాపీ', value: 'స్పీడ్ పోస్ట్ స్మార్ట్ కార్డు + RTA m-Wallet' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Permanent DL Component', 'Statutory Fee / Rule', 'Key Note'],
        te: ['పర్మనెంట్ DL విభాగం', 'అధికారిక ఫీజు / నియమం', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['Permanent DL Issue Fee', '₹200 (one-time per application)', 'Covers both 2-wheeler & 4-wheeler if applied together'],
          ['Automated Track Driving Test', '₹300 per vehicle class (MCWG / LMV)', '₹600 total if testing for both bike & car on the same day'],
          ['Form 7 Smart Card + Speed Post', '₹200 smart card + postal charges (~₹35)', 'Dispatched directly to the Telangana address on Sarathi'],
          ['Failed Test Re-Booking Fee', '₹300 per failed vehicle class', 'Bookable on Sarathi after a mandatory 7-day gap (max 3 tries)']
        ],
        te: [
          ['పర్మనెంట్ DL జారీ ఫీజు', '₹200 (దరఖాస్తుకు ఒకేసారి)', 'బైక్ & కారు రెండూ కలిపి దరఖాస్తు చేస్తే ఒకే ఫీజు'],
          ['ఆటోమేటెడ్ ట్రాక్ డ్రైవింగ్ టెస్ట్', 'వాహన విభాగానికి ₹300 (MCWG / LMV)', 'బైక్ + కారు రెండింటికీ ఒకేరోజు పరీక్షకు మొత్తం ₹600'],
          ['ఫారమ్ 7 స్మార్ట్ కార్డు + స్పీడ్ పోస్ట్', '₹200 కార్డు + పోస్టల్ ఛార్జీ (~₹35)', 'సారథిలో నమోదైన తెలంగాణ చిరునామాకు పోస్టులో వస్తుంది'],
          ['ఫెయిల్ అయితే రీ-టెస్ట్ ఫీజు', 'ఫెయిల్ అయిన విభాగానికి ₹300', 'కనీసం 7 రోజుల విరామం తర్వాత సారథిలో మళ్లీ స్లాట్ బుక్ చేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Valid LLR Window (Day 30 to Day 180): Hold an active Telangana LLR for at least 30 full days before taking the track test, and finish before Day 180—expired LLRs cannot be extended.',
        'Automated Sensor Track Test: Major Telangana RTAs (Nagole, Kondapur, Uppal, Medchal, Warangal, Karimnagar) grade via cameras and sensors—Figure-8 (no foot touch) for 2W; H-Track, Reverse-S, parking & slope test for 4W.',
        'Roadworthy Test Vehicle Mandate: You must bring your own (or driving-school) vehicle matching the exact applied class—with valid original RC, active third-party Insurance, valid PUC, intact mirrors, and working indicators/brake lights.',
        '7-Day Re-Test Cooling Period: If you fail a class on the track, you must wait 7 full days before re-booking on Sarathi (up to 3 attempts within your LLR’s 180-day window; failing the 3rd attempt requires a 60-day wait).'
      ],
      te: [
        '30–180 రోజుల LLR గడువు: పర్మనెంట్ DL ట్రాక్ టెస్ట్‌కు హాజరవ్వడానికి LLR తీసుకుని కనీసం 30 రోజులు పూర్తయి ఉండాలి మరియు 180 రోజుల లోపు పరీక్ష పూర్తి చేయాలి (గడువు ముగిస్తే కొత్త LLR మళ్లీ తీసుకోవాలి).',
        'ఆటోమేటెడ్ సెన్సార్ ట్రాక్ పరీక్ష: నాగోల్, కొండాపూర్, ఉప్పల్, మేడ్చల్, వరంగల్, కరీంనగర్ RTA లలో కెమెరాలు & సెన్సార్లతో బైక్ 8-ట్రాక్ (కాలు పెట్టకుండా), కారు H-ట్రాక్, రివర్స్-S, పార్కింగ్ & స్లోప్ టెస్ట్ నిర్వహిస్తారు.',
        'టెస్ట్ వాహన నిబంధనలు: మీరు దరఖాస్తు చేసిన విభాగానికి తగిన వాహనాన్ని (చెల్లుబాటు అయ్యే RC, ఇన్సూరెన్స్, PUC, మిర్రర్లు & పనిచేసే ఇండికేటర్లతో) మీరే ట్రాక్‌కు తీసుకురావాలి.',
        '7 రోజుల రీ-టెస్ట్ నియమం: ట్రాక్ టెస్ట్‌లో ఫెయిల్ అయితే కనీసం 7 రోజుల విరామం తర్వాత ₹300 చెల్లించి మళ్లీ స్లాట్ బుక్ చేసుకోవచ్చు (LLR గడువులో గరిష్ఠంగా 3 ప్రయత్నాలు).'
      ]
    },
    steps: {
      en: [
        'Once 30 days have passed since your LLR issue date, open Sarathi Parivahan (select “Telangana”) and click “Apply for Driving Licence”.',
        'Enter your LLR Number and Date of Birth to auto-load your profile, confirm the vehicle classes (MCWG / LMV), and upload Form 1A if aged 40+.',
        'Pay the statutory DL issue, track test, and smart-card fees online, then book your preferred date and time slot at your jurisdictional RTA track.',
        'Report 30 minutes early at the RTA test track with your printed Appointment Slip, Fee Receipt, original LLR, Aadhaar, and a compliant test vehicle (RC, Insurance & PUC).',
        'Clear the automated track test and complete biometric photo/signature verification at the RTA counter—download your digital DL immediately in RTA m-Wallet / DigiLocker while the physical Smart Card arrives by Speed Post.'
      ],
      te: [
        'LLR జారీ అయిన 30 రోజుల తర్వాత సారథి పరివాహన్ పోర్టల్‌లో “Telangana” ఎంచుకుని “Apply for Driving Licence” పై క్లిక్ చేయండి.',
        'మీ LLR నంబర్ & పుట్టిన తేదీ నమోదు చేసి వివరాలను ధృవీకరించండి, వాహన విభాగాలు (బైక్ / కారు) ఎంచుకోండి (40+ ఏళ్ల వారు ఫారమ్ 1A అప్‌లోడ్ చేయాలి).',
        'DL జారీ, ట్రాక్ టెస్ట్ & స్మార్ట్ కార్డు ఫీజును ఆన్‌లైన్‌లో చెల్లించి మీ పరిధిలోని RTA ట్రాక్‌లో తేదీ & సమయం స్లాట్ బుక్ చేసుకోండి.',
        'టెస్ట్ రోజున 30 నిమిషాల ముందే ప్రింట్ స్లాట్ స్లిప్, ఫీజు రసీదు, ఒరిజినల్ LLR, ఆధార్ మరియు సరైన RC, ఇన్సూరెన్స్, PUC ఉన్న వాహనంతో హాజరవ్వండి.',
        'ఆటోమేటెడ్ ట్రాక్ టెస్ట్ పాస్ అయి RTA కౌంటర్‌లో బయోమెట్రిక్ పూర్తి చేయండి—స్మార్ట్ కార్డు స్పీడ్ పోస్టులో వచ్చేలోపే RTA m-Wallet / DigiLocker లో మీ డిజిటల్ DL వాడుకోవచ్చు.'
      ]
    },
    tips: {
      en: 'No broker or agent is needed at any Telangana RTA—book your own Sarathi slot directly. On automated tracks, keep your wheels cleanly inside the yellow kerb sensors and never let the car roll backward on the gradient/slope ramp.',
      te: 'తెలంగాణ RTA లలో ఏ మధ్యవర్తి అవసరం లేదు—సారథిలో మీరే నేరుగా స్లాట్ బుక్ చేసుకోండి. ఆటోమేటెడ్ ట్రాక్‌లో పసుపు గీతలను తాకకుండా మరియు స్లోప్ మీద కారు వెనక్కి జారకుండా జాగ్రత్తగా నడపండి.'
    },
    officialLinks: [
      { label: 'Sarathi Parivahan — Apply for Telangana Permanent DL & Book Track Slot', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
      { label: 'Telangana Transport Department (RTA Tracks & m-Wallet)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['learners-licence-llr', 'dl-renewal-address-duplicate', 'international-driving-permit-idp']
  },

  // =========================================================================
  // 2. DRIVING LICENCE RENEWAL, ADDRESS CHANGE & DUPLICATE DL
  // =========================================================================
  {
    id: 'dl-renewal-address-duplicate',
    category: 'transport-driving',
    subcategoryId: 'driving-licences',
    subcategory: { en: 'Driving Licences (LLR, Permanent DL & IDP)', te: 'డ్రైవింగ్ లైసెన్సులు (LLR, పర్మనెంట్ DL & IDP)' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'driving-licence',
    lastEdited: '23 December 2026',
    title: {
      en: 'Driving Licence Renewal, Address Change & Duplicate DL',
      te: 'డ్రైవింగ్ లైసెన్స్ రెన్యువల్, చిరునామా మార్పు & డూప్లికేట్ DL'
    },
    summary: {
      en: 'How to renew an expiring or expired Telangana Driving Licence online on Sarathi, age-based validity slabs, mandatory Form 1A medical rules (40+), late renewal penalty & re-test (>1 year), Duplicate DL for lost cards, and Address/Name updates.',
      te: 'గడువు ముగిసిన లేదా ముగియనున్న తెలంగాణ డ్రైవింగ్ లైసెన్స్ రెన్యువల్, వయస్సు ఆధారిత కాలపరిమితి, 40+ ఏళ్లకు ఫారమ్ 1A మెడికల్ నిబంధన, ఏడాది దాటితే పెనాల్టీ & రీ-టెస్ట్, పోయిన DL కు డూప్లికేట్ మరియు చిరునామా/పేరు మార్పు విధానం.'
    },
    facts: {
      en: [
        { label: 'Renewal Window', value: '1 yr before to 1 yr after expiry (no test)' },
        { label: 'Medical Form 1A', value: 'Mandatory for age 40+ & Transport DLs' },
        { label: 'Late >1 Yr Penalty', value: '₹1,000/yr fine + Fresh Driving Test' },
        { label: 'Lost DL Prerequisite', value: 'MeeSeva / Police Lost Document Report' }
      ],
      te: [
        { label: 'రెన్యువల్ గడువు', value: 'ముగిసే ఏడాది ముందు నుండి ఏడాది లోపు' },
        { label: 'మెడికల్ ఫారమ్ 1A', value: '40+ ఏళ్ల వారికి & కమర్షియల్ DL కు తప్పనిసరి' },
        { label: 'ఏడాది దాటితే నియమం', value: 'ఏడాదికి ₹1,000 జరిమానా + మళ్లీ డ్రైవింగ్ టెస్ట్' },
        { label: 'DL పోయినట్లయితే', value: 'మీసేవ / పోలీస్ లాస్ట్ రిపోర్ట్ తప్పనిసరి' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['DL Service / Age Validity Slab', 'Statutory Fee / Validity Rule', 'Key Requirement'],
        te: ['DL సేవ / వయస్సు కాలపరిమితి', 'అధికారిక ఫీజు / నియమం', 'ముఖ్య నిబంధన']
      },
      rows: {
        en: [
          ['Non-Transport DL Validity by Age', '<30 yrs: till 40 · 30–50: 10 yrs · 50–55: till 60 · 55+: 5 yrs', 'As per amended Motor Vehicles Act (Transport DL: 5 yrs)'],
          ['Timely DL Renewal (≤1 yr from expiry)', '₹200 + ₹200 Smart Card + postal (~₹35)', 'Upload Form 1A doctor certificate if aged 40 or above'],
          ['Late DL Renewal (>1 yr after expiry)', '₹300 + ₹1,000/yr delay + ₹300 track test + Smart Card', 'Mandatory fresh RTA driving competence test required'],
          ['Duplicate DL (Lost / Stolen / Damaged)', '₹200 + ₹200 Smart Card + postal (~₹35)', 'MeeSeva/Police Lost Report for lost DL; surrender torn card'],
          ['Change of Address / Name / Photo', '₹200 + ₹200 Smart Card + postal (~₹35)', 'Aadhaar eKYC / valid Telangana address proof or Gazette copy']
        ],
        te: [
          ['వయస్సు ప్రకారం నాన్-ట్రాన్స్‌పోర్ట్ DL గడువు', '<30 ఏళ్లు: 40 వరకు · 30–50: 10 ఏళ్లు · 50–55: 60 వరకు · 55+: 5 ఏళ్లు', 'సవరించిన మోటారు వాహన చట్టం ప్రకారం (కమర్షియల్ DL: 5 ఏళ్లు)'],
          ['సకాలంలో DL రెన్యువల్ (ఏడాది లోపు)', '₹200 + ₹200 స్మార్ట్ కార్డు + పోస్టల్ (~₹35)', '40 ఏళ్లు నిండిన వారికి డాక్టర్ ఫారమ్ 1A తప్పనిసరి'],
          ['ఆలస్యపు రెన్యువల్ (ఏడాది దాటిన తర్వాత)', '₹300 + ఏడాదికి ₹1,000 + ₹300 టెస్ట్ + కార్డు', 'గడువు ముగిసి ఏడాది దాటితే మళ్లీ RTA డ్రైవింగ్ టెస్ట్ రాయాలి'],
          ['డూప్లికేట్ DL (పోయినా / పాడైనా)', '₹200 + ₹200 స్మార్ట్ కార్డు + పోస్టల్ (~₹35)', 'పోతే మీసేవ/పోలీస్ లాస్ట్ రిపోర్ట్; పాడైతే పాత కార్డు ఇవ్వాలి'],
          ['చిరునామా / పేరు / ఫోటో మార్పు', '₹200 + ₹200 స్మార్ట్ కార్డు + పోస్టల్ (~₹35)', 'ఆధార్ eKYC / తెలంగాణ చిరునామా ప్రూఫ్ లేదా గెజిట్ కాపీ']
        ]
      }
    },
    eligibility: {
      en: [
        'Age-Based Renewal Validity: Non-transport DLs renew until age 40 (if under 30), for 10 years (age 30–50), until age 60 (age 50–55), and every 5 years (age 55+).',
        'Form 1A Medical Certificate (40+ Rule): Any applicant aged 40 or older (and all Commercial/Transport DL holders of any age) MUST upload Form 1A signed and stamped by a registered MBBS doctor certifying vision and physical fitness.',
        'Strict 1-Year Late Renewal Cutoff: You can renew without taking a driving test up to 1 year before expiry or within 1 year after expiry. Beyond 1 year after expiry, a ₹1,000/year penalty applies AND you must clear a fresh RTA driving test.',
        'Duplicate DL & Address Change: Get a MeeSeva or Police Lost Report before applying for a lost DL. Combine Renewal + Address Change in one Sarathi application to avoid paying twice for a Smart Card.'
      ],
      te: [
        'వయస్సు ఆధారిత కాలపరిమితి: 30 ఏళ్ల లోపు వారికి 40 ఏళ్ల వరకు, 30–50 ఏళ్ల వారికి 10 ఏళ్లు, 50–55 ఏళ్ల వారికి 60 ఏళ్ల వరకు మరియు 55 ఏళ్లు దాటిన వారికి ప్రతి 5 ఏళ్లకు DL రెన్యువల్ లభిస్తుంది.',
        'ఫారమ్ 1A మెడికల్ సర్టిఫికెట్ (40+ నియమం): 40 ఏళ్లు లేదా అంతకంటే ఎక్కువ వయస్సు ఉన్నవారు (మరియు అన్ని కమర్షియల్ DL దారులు) రిజిస్టర్డ్ డాక్టర్ సంతకం & స్టాంప్ ఉన్న ఫారమ్ 1A అప్‌లోడ్ చేయడం తప్పనిసరి.',
        'ఏడాది ఆలస్య నిబంధన: గడువు ముగియడానికి ఏడాది ముందు లేదా ముగిసిన ఏడాది లోపు డ్రైవింగ్ టెస్ట్ లేకుండానే రెన్యువల్ అవుతుంది. ఏడాది దాటితే ప్రతి ఏడాదికి ₹1,000 అపరాధ రుసుముతో పాటు మళ్లీ RTA డ్రైవింగ్ టెస్ట్ పాస్ కావాలి.',
        'డూప్లికేట్ & చిరునామా మార్పు: DL పోతే ముందుగా మీసేవ లేదా పోలీస్ లాస్ట్ రిపోర్ట్ తీసుకోవాలి. రెన్యువల్ + చిరునామా మార్పు రెండింటినీ ఒకే సారథి దరఖాస్తులో కలిపి చేయించుకుంటే రెండుసార్లు కార్డు ఫీజు తగ్గుతుంది.'
      ]
    },
    steps: {
      en: [
        'If your DL is lost/stolen, first obtain a Lost Document Report through MeeSeva or Telangana Police. If you are 40+ and renewing, get Form 1A signed by a registered doctor.',
        'Open Sarathi Parivahan (select “Telangana”) and click “Apply for DL Renewal”, “Duplicate DL”, or “Change of Address in DL” under DL Services.',
        'Enter your existing DL Number and Date of Birth, verify via Aadhaar eKYC (for contactless processing when your Aadhaar details match), and select all required services together.',
        'Upload your scanned Form 1A / Lost Report / new Telangana Address Proof (or Marriage/Gazette proof for name change), and pay the statutory fee online.',
        'Book an RTA slot only if prompted (required for >1-year expired DLs or non-Aadhaar updates); once approved, download your updated DL on RTA m-Wallet and receive the new Smart Card via Speed Post.'
      ],
      te: [
        'మీ DL పోయినట్లయితే ముందుగా మీసేవ లేదా పోలీస్ లాస్ట్ రిపోర్ట్ తీసుకోండి. 40+ ఏళ్ల వారు రెన్యువల్ కోసం డాక్టర్‌తో ఫారమ్ 1A సంతకం చేయించుకోండి.',
        'సారథి పరివాహన్ పోర్టల్‌లో “Telangana” ఎంచుకుని DL Services కింద “DL Renewal”, “Duplicate DL” లేదా “Change of Address” ఎంచుకోండి.',
        'మీ DL నంబర్ & పుట్టిన తేదీ నమోదు చేసి ఆధార్ eKYC తో ధృవీకరించుకోండి (అవసరమైన సేవలన్నీ ఒకేసారి టిక్ చేయవచ్చు).',
        'ఫారమ్ 1A / లాస్ట్ రిపోర్ట్ / కొత్త తెలంగాణ చిరునామా పత్రాన్ని (పేరు మార్పుకు గెజిట్/వివాహ పత్రం) అప్‌లోడ్ చేసి ఆన్‌లైన్‌లో ఫీజు చెల్లించండి.',
        'పోర్టల్ సూచిస్తేనే RTA స్లాట్ బుక్ చేయండి (ఏడాది దాటిన రెన్యువల్‌కు తప్పనిసరి); ఆమోదం తర్వాత కొత్త స్మార్ట్ కార్డు పోస్టులో వస్తుంది మరియు RTA m-Wallet లో అప్‌డేట్ అవుతుంది.'
      ]
    },
    tips: {
      en: 'Keep your mobile number linked to your DL updated on Sarathi so you receive SMS expiry reminders well before the 1-year grace period ends. Driving with an expired DL voids motor insurance claims during accidents.',
      te: 'సారథిలో మీ ప్రస్తుత మొబైల్ నంబర్ అప్‌డేట్ చేసి ఉంచుకోండి. గడువు ముగిసిన DL తో వాహనం నడిపితే ప్రమాద సమయాల్లో ఇన్సూరెన్స్ క్లెయిమ్ రద్దవుతుంది.'
    },
    officialLinks: [
      { label: 'Sarathi Parivahan — Telangana DL Renewal, Duplicate & Address Change', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
      { label: 'MeeSeva Telangana — Lost Document / Certificate Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'Telangana Transport Department (RTA)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['rta-driving-licence', 'international-driving-permit-idp', 'duplicate-rc-certificate']
  },

  // =========================================================================
  // 3. INTERNATIONAL DRIVING PERMIT (IDP)
  // =========================================================================
  {
    id: 'international-driving-permit-idp',
    category: 'transport-driving',
    subcategoryId: 'driving-licences',
    subcategory: { en: 'Driving Licences (LLR, Permanent DL & IDP)', te: 'డ్రైవింగ్ లైసెన్సులు (LLR, పర్మనెంట్ DL & IDP)' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'International Driving Permit (IDP) for Driving Abroad',
      te: 'ఇంటర్నేషనల్ డ్రైవింగ్ పర్మిట్ (IDP): విదేశాల్లో డ్రైవింగ్ అనుమతి'
    },
    summary: {
      en: 'Apply online on Sarathi Parivahan (Form 4A) for an International Driving Permit using your Telangana Permanent DL—₹1,000 fee, 1-year validity across 150+ countries, and key Passport/Visa rules.',
      te: 'విదేశాల్లో డ్రైవింగ్ కోసం తెలంగాణ పర్మనెంట్ DL తో సారథిలో ఇంటర్నేషనల్ డ్రైవింగ్ పర్మిట్ (ఫారమ్ 4A) పొందే విధానం—₹1,000 ఫీజు, ఏడాది కాలపరిమితి, పాస్‌పోర్ట్/వీసా నిబంధనలు & దరఖాస్తు దశలు.'
    },
    facts: {
      en: [
        { label: 'Statutory Fee', value: '₹1,000 (Central MV Rules)' },
        { label: 'Validity Period', value: '1 year (or till Indian DL expiry)' },
        { label: 'Application Form', value: 'Form 4A on Sarathi Parivahan' },
        { label: 'Recommended Lead Time', value: 'Apply at least 2 weeks before travel' }
      ],
      te: [
        { label: 'అధికారిక ఫీజు', value: '₹1,000 (కేంద్ర MV నిబంధనలు)' },
        { label: 'కాలపరిమితి', value: '1 సంవత్సరం (లేదా భారత DL గడువు వరకు)' },
        { label: 'దరఖాస్తు ఫారమ్', value: 'సారథి పరివాహన్‌లో ఫారమ్ 4A' },
        { label: 'సరైన సమయం', value: 'విదేశీ ప్రయాణానికి కనీసం 2 వారాల ముందు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['IDP Parameter', 'Statutory Rule / Fee', 'Key Note'],
        te: ['IDP అంశం', 'అధికారిక నియమం / ఫీజు', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['International Driving Permit (Form 4A)', '₹1,000 statutory fee (+ postal if applicable)', 'Issued only for vehicle classes already on your Indian DL'],
          ['IDP Validity Duration', 'Maximum 1 year from issue date', 'Automatically expires earlier if your Indian DL expires sooner'],
          ['Visa-on-Arrival / E-Visa Countries', 'Confirmed flight ticket + valid Passport', 'Upload air ticket & Passport if pre-stamped Visa is not required'],
          ['Processing & Dispatch Time', '3 to 7 working days after RTA approval', 'Apply at least 14 days prior to international departure']
        ],
        te: [
          ['ఇంటర్నేషనల్ డ్రైవింగ్ పర్మిట్ (ఫారమ్ 4A)', '₹1,000 అధికారిక ఫీజు (+ పోస్టల్ ఛార్జీ)', 'మీ భారత DL లో ఉన్న వాహన విభాగాలకు మాత్రమే జారీ అవుతుంది'],
          ['IDP కాలపరిమితి', 'జారీ తేదీ నుండి గరిష్ఠంగా 1 సంవత్సరం', 'మీ భారత DL గడువు ముందే ముగిస్తే IDP కూడా అప్పుడే ముగుస్తుంది'],
          ['వీసా-ఆన్-అరైవల్ దేశాల కోసం', 'కన్ఫర్మ్ అయిన విమాన టికెట్ + పాస్‌పోర్ట్', 'ముందస్తు వీసా లేని దేశాలకు ఫ్లైట్ టికెట్ అప్‌లోడ్ చేయవచ్చు'],
          ['జారీ & డెలివరీ సమయం', 'RTA ఆమోదం తర్వాత 3–7 పని దినాలు', 'ప్రయాణానికి కనీసం 2 వారాల ముందే దరఖాస్తు చేసుకోవాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Valid Telangana Permanent DL Required: You must hold an active Indian Permanent DL (Learner’s Licences are ineligible). If your DL expires soon, renew it first before applying for an IDP.',
        'Mandatory Travel Documents: Keep a valid Indian Passport (6+ months validity recommended), destination Visa (or confirmed flight ticket for Visa-on-Arrival countries), and Form 1A if aged 40+.',
        'Accepted in 150+ Countries: Under the 1949 Geneva Convention, an Indian IDP works in the USA, UK, Canada, Australia, UAE, EU, Japan & Singapore—always carry BOTH your Indian DL card and IDP booklet abroad.',
        'No Renewal Option: An IDP cannot be renewed; once the 1-year validity expires, you must submit a fresh Form 4A application (Indian citizens already abroad can also apply via Indian Embassies/Consulates through Parivahan).'
      ],
      te: [
        'చెల్లుబాటు అయ్యే పర్మనెంట్ DL తప్పనిసరి: గడువు ముగియని భారత పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ ఉన్నవారు మాత్రమే IDP కి అర్హులు (లెర్నర్ లైసెన్స్‌పై IDP ఇవ్వరు). మీ DL గడువు త్వరలో ముగియనుంటే ముందుగా DL రెన్యువల్ చేయించుకోండి.',
        'అవసరమైన ప్రయాణ పత్రాలు: చెల్లుబాటు అయ్యే భారత పాస్‌పోర్ట్, గమ్యస్థాన దేశపు వీసా (వీసా-ఆన్-అరైవల్ దేశాలకు కన్ఫర్మ్ ఫ్లైట్ టికెట్), 40+ ఏళ్ల వారికి డాక్టర్ ఫారమ్ 1A అవసరం.',
        '150+ దేశాల్లో గుర్తింపు: 1949 జెనీవా ఒప్పందం ప్రకారం USA, UK, కెనడా, ఆస్ట్రేలియా, UAE, యూరప్, సింగపూర్ తదితర దేశాల్లో భారత IDP చెల్లుతుంది—విదేశాల్లో డ్రైవింగ్ చేసేటప్పుడు IDP బుక్‌లెట్‌తో పాటు అసలు భారత DL కార్డు కూడా తప్పనిసరిగా దగ్గర ఉంచుకోవాలి.',
        'రెన్యువల్ ఉండదు: IDP గడువు ఏడాది తర్వాత పొడిగించబడదు—అవసరమైతే కొత్త ఫారమ్ 4A దరఖాస్తు చేసుకోవాలి.'
      ]
    },
    steps: {
      en: [
        'At least 2 weeks before your flight, open Sarathi Parivahan (select “Telangana”) and choose “Apply for International Driving Permit (IDP)” under DL Services.',
        'Enter your Telangana DL Number and Date of Birth, verify your identity via mobile/Aadhaar OTP, and confirm the vehicle classes you want endorsed on the IDP.',
        'Fill in your Passport number, Passport expiry date, Visa details (or flight details), and destination country in the online Form 4A screen.',
        'Upload clear scans of your Indian DL, Passport (front & address pages), Visa / confirmed flight ticket, passport-size photo, and Form 1A (if applicable), then pay the ₹1,000 fee online.',
        'Book an RTA verification slot if prompted (carry original DL, Passport, and Visa/ticket for inspection) and collect your stamped IDP booklet or receive it by Speed Post before departure.'
      ],
      te: [
        'మీ విదేశీ ప్రయాణానికి కనీసం 2 వారాల ముందే సారథి పరివాహన్‌లో “Telangana” ఎంచుకుని “Apply for International Driving Permit (IDP)” పై క్లిక్ చేయండి.',
        'మీ తెలంగాణ DL నంబర్ & పుట్టిన తేదీ నమోదు చేసి మొబైల్/ఆధార్ OTP తో ధృవీకరించుకుని వాహన విభాగాలను ఎంచుకోండి.',
        'ఆన్‌లైన్ ఫారమ్ 4A లో మీ పాస్‌పోర్ట్ నంబర్, గడువు తేదీ, వీసా (లేదా విమాన టికెట్) మరియు వెళ్లే దేశం వివరాలను నమోదు చేయండి.',
        'భారత DL, పాస్‌పోర్ట్, వీసా/ఫ్లైట్ టికెట్, ఫోటో & ఫారమ్ 1A (అవసరమైతే) స్కాన్ కాపీలు అప్‌లోడ్ చేసి ₹1,000 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
        'పోర్టల్ సూచిస్తే RTA వెరిఫికేషన్ స్లాట్ బుక్ చేసుకుని అసలు పత్రాలు చూపించి IDP బుక్‌లెట్‌ను కౌంటర్‌లో లేదా స్పీడ్ పోస్ట్ ద్వారా పొందండి.'
      ]
    },
    tips: {
      en: 'Beware of paid websites claiming to sell “instant online international licences”—car rental agencies and foreign police ONLY recognise the official Government of India IDP booklet issued by your State RTA under Form 4A.',
      te: '“ఇన్‌స్టంట్ ఇంటర్నేషనల్ లైసెన్స్” అంటూ ప్రైవేట్ వెబ్‌సైట్లు అమ్మే కార్డులను నమ్మవద్దు—విదేశీ పోలీసులు & కారు రెంటల్ కంపెనీలు భారత RTA జారీ చేసే అధికారిక ఫారమ్ 4A IDP బుక్‌లెట్‌ను మాత్రమే గుర్తిస్తాయి.'
    },
    officialLinks: [
      { label: 'Sarathi Parivahan — Apply for Telangana International Driving Permit (IDP)', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
      { label: 'Telangana Transport Department (RTA Official Portal)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['rta-driving-licence', 'dl-renewal-address-duplicate', 'learners-licence-llr']
  },

  // =========================================================================
  // 4. NEW VEHICLE REGISTRATION (RC), LIFE TAX & 15-YEAR RC RENEWAL
  // =========================================================================
  {
    id: 'new-vehicle-rc-renewal',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates, EVs & Traffic E-Challan', te: 'వాహన RC, HSRP, EV & ట్రాఫిక్ ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'New Vehicle Registration (RC), Life Tax & 15-Year RC Renewal',
      te: 'కొత్త వాహన రిజిస్ట్రేషన్ (RC), లైఫ్ ట్యాక్స్ & 15 ఏళ్ల RC రెన్యువల్'
    },
    summary: {
      en: 'Complete Telangana guide to new bike/car registration (Dealer TR to TG Permanent RC), Telangana Life Tax slabs (including 2nd-vehicle surcharge), HSRP fitment, 15-year private RC renewal (Form 25 + Green Tax), and 20-year vehicle scrapping rules.',
      te: 'కొత్త బైక్/కారు రిజిస్ట్రేషన్ (డీలర్ TR నుండి TG పర్మనెంట్ RC), తెలంగాణ లైఫ్ ట్యాక్స్ శ్లాబులు (రెండో వాహన అదనపు పన్ను), HSRP ప్లేట్లు, 15 ఏళ్ల ప్రైవేట్ RC రెన్యువల్ (ఫారమ్ 25 + గ్రీన్ ట్యాక్స్) & 20 ఏళ్ల స్క్రాపింగ్ నియమాలు.'
    },
    facts: {
      en: [
        { label: 'TR to PR Deadline', value: 'Within 30 days of Dealer TR issue' },
        { label: 'Private RC Validity', value: '15 years (then 5-yr renewals via Form 25)' },
        { label: '2nd Vehicle Tax Rule', value: '+2% extra Life Tax in same owner name' },
        { label: '20-Yr Scrapping Rule', value: 'Higher renewal fee · RVSF tax rebate' }
      ],
      te: [
        { label: 'TR నుండి PR గడువు', value: 'డీలర్ TR జారీ అయిన 30 రోజుల్లోపు' },
        { label: 'ప్రైవేట్ RC కాలపరిమితి', value: '15 ఏళ్లు (తర్వాత ఫారమ్ 25 తో 5 ఏళ్ల రెన్యువల్)' },
        { label: 'రెండో వాహన పన్ను', value: 'ఒకే పేరుపై 2వ వాహనానికి +2% అదనపు ట్యాక్స్' },
        { label: '20 ఏళ్ల స్క్రాపింగ్', value: 'అధిక రెన్యువల్ ఫీజు · RVSF స్క్రాప్ రాయితీ' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Vehicle Tax / 15-Yr Renewal Item', 'Telangana Statutory Rate / Slab', 'Key Note'],
        te: ['వాహన పన్ను / 15 ఏళ్ల రెన్యువల్ అంశం', 'తెలంగాణ అధికారిక రేటు / శ్లాబ్', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['2-Wheeler Life Tax (Private)', '9% (≤₹50,000) · 12% (>₹50,000 invoice)', '+2% extra if buyer already owns a 2W in Telangana (EVs: 0% exempt)'],
          ['4-Wheeler / Car Life Tax (Private)', '12% (≤₹5L) · 14% (₹5–10L) · 17% (₹10–20L) · 18% (>₹20L)', '+2% extra on 2nd car in same owner name (EVs: 0% exempt)'],
          ['15-Year RC Renewal (Form 25)', '₹1,000 (2W) · ₹5,000 (LMV Car) + Smart Card + Green Tax', 'Valid 5 years after mandatory physical RTA fitness inspection'],
          ['Late 15-Year RC Renewal Penalty', '₹300/month (2W) · ₹500/month (LMV Car)', 'Charged for every month of delay beyond 15-year RC expiry'],
          ['Vehicles Older Than 20 Years', 'Steeply higher re-registration fee or RVSF Scrapping', 'Voluntary scrapping at RVSF gives Certificate of Deposit tax rebate']
        ],
        te: [
          ['ద్విచక్ర వాహన (2W) లైఫ్ ట్యాక్స్', '9% (≤₹50,000) · 12% (>₹50,000 ధరపై)', 'అదే పేరుపై 2వ బైక్ అయితే +2% అదనపు పన్ను (EV లకు 0% మినహాయింపు)'],
          ['ఫోర్-వీలర్ / కారు లైఫ్ ట్యాక్స్', '12% (≤₹5L) · 14% (₹5–10L) · 17% (₹10–20L) · 18% (>₹20L)', 'అదే పేరుపై 2వ కారుకు +2% అదనపు పన్ను (EV లకు 0% మినహాయింపు)'],
          ['15 ఏళ్ల RC రెన్యువల్ (ఫారమ్ 25)', '₹1,000 (2W) · ₹5,000 (కారు) + కార్డు + గ్రీన్ ట్యాక్స్', 'RTA ఫిట్‌నెస్ తనిఖీ తర్వాత 5 ఏళ్ల పాటు రెన్యువల్ లభిస్తుంది'],
          ['15 ఏళ్ల RC ఆలస్యపు జరిమానా', 'నెలకు ₹300 (2W) · నెలకు ₹500 (కారు)', '15 ఏళ్ల గడువు దాటిన ప్రతి నెలకు అపరాధ రుసుము వర్తిస్తుంది'],
          ['20 ఏళ్లు దాటిన వాహనాలు', 'అధిక రెన్యువల్ ఫీజు లేదా RVSF స్క్రాపింగ్', 'RVSF లో స్క్రాప్ చేస్తే కొత్త వాహనంపై రోడ్ ట్యాక్స్ రాయితీ (CoD)']
        ]
      }
    },
    eligibility: {
      en: [
        'Dealer TR to Permanent Registration (PR): Dealers generate Temporary Registration (TR) with Form 20/21/22 and Life Tax at sale. Complete Permanent Registration (TG series) within 30 days—never drive past 30 days on a TR plate.',
        'Mandatory Dealer-Fitted HSRP Plates: Every new vehicle sold in Telangana must be fitted with tamper-proof High Security Registration Plates (HSRP) and a colour-coded fuel windshield sticker (4W) linked to Vahan before road delivery.',
        '15-Year RC Fitness Renewal & Green Tax: Private RCs last 15 years. Apply on Vahan (Form 25) up to 60 days before expiry, pay renewal fee + Green Tax, and clear RTA physical inspection for a 5-year extension.',
        '20-Year Scrapping Policy Rules: Private vehicles past 20 years face steep renewal fees and strict fitness checks. Scrapping at an authorised RVSF gives a Certificate of Deposit (CoD) for new-vehicle tax rebates.'
      ],
      te: [
        'డీలర్ TR నుండి పర్మనెంట్ RC (PR): కొత్త వాహనం కొన్నప్పుడు డీలర్ ఫారమ్ 20/21/22 తో టెంపరరీ రిజిస్ట్రేషన్ (TR) & లైఫ్ ట్యాక్స్ ప్రక్రియ పూర్తి చేస్తారు. TR జారీ అయిన 30 రోజుల్లోపు TG పర్మనెంట్ రిజిస్ట్రేషన్ పూర్తి చేసుకోవాలి.',
        'HSRP నంబర్ ప్లేట్లు తప్పనిసరి: కొత్తగా రిజిస్టర్ అయ్యే ప్రతి వాహనానికి వాహన్ డేటాబేస్‌లో నమోదైన అసలు HSRP నంబర్ ప్లేట్లు & కారు విండ్‌షీల్డ్ ఫ్యూయల్ స్టిక్కర్ డీలర్ వద్దే అమర్చాలి.',
        '15 ఏళ్ల RC రెన్యువల్ & గ్రీన్ ట్యాక్స్: ప్రైవేట్ వాహన RC 15 ఏళ్లు చెల్లుతుంది. గడువు ముగియడానికి 60 రోజుల ముందే వాహన్‌లో ఫారమ్ 25 తో రెన్యువల్ ఫీజు & తెలంగాణ గ్రీన్ ట్యాక్స్ చెల్లించి RTA ఫిట్‌నెస్ తనిఖీ ద్వారా మరో 5 ఏళ్లు పొడిగించుకోవచ్చు.',
        '20 ఏళ్ల స్క్రాపింగ్ నిబంధనలు: 20 ఏళ్లు దాటిన ప్రైవేట్ వాహనాలకు రెన్యువల్ ఫీజులు భారీగా ఉంటాయి. గుర్తింపు పొందిన RVSF లో పాత వాహనాన్ని స్క్రాప్ చేస్తే వచ్చే సర్టిఫికెట్ ఆఫ్ డిపాజిట్ (CoD) తో కొత్త వాహనంపై రోడ్ ట్యాక్స్ రాయితీ పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For a New Vehicle: Verify the Life Tax slab calculation on your dealer’s proforma invoice (and check whether the +2% second-vehicle tax or 0% EV exemption applies) before paying.',
        'Ensure your dealer uploads Forms 20, 21 & 22, Insurance, and Aadhaar/address proof to generate the TR receipt; complete TG Permanent Registration and HSRP fitment within 30 days.',
        'For 15-Year RC Renewal: First clear any pending e-challans and renew your vehicle Insurance & PUC certificate.',
        'Open Vahan Parivahan (select “Telangana” & your RTA), enter your Registration & last 5 Chassis digits, choose “Renewal of Registration (Form 25)”, and pay the renewal fee + Green Tax online.',
        'Present the vehicle at the RTA inspection yard on your slot date with Original RC, Insurance, PUC, and Form 25 receipt; once the Motor Vehicle Inspector approves fitness, your renewed Smart Card RC arrives by Speed Post and updates in RTA m-Wallet.'
      ],
      te: [
        'కొత్త వాహనం కోసం: చెల్లింపుకు ముందే డీలర్ ఇన్వాయిస్‌లో తెలంగాణ లైఫ్ ట్యాక్స్ శ్లాబ్ (2వ వాహనానికి +2% లేదా EV కు 0% మినహాయింపు) సరిగ్గా ఉందో లేదో తనిఖీ చేసుకోండి.',
        'డీలర్ ఫారమ్ 20, 21, 22, ఇన్సూరెన్స్ & మీ ఆధార్ అప్‌లోడ్ చేసి TR రసీదు ఇచ్చాక, 30 రోజుల్లోపు TG పర్మనెంట్ రిజిస్ట్రేషన్ & HSRP ప్లేట్ల అమరిక పూర్తి చేసుకోండి.',
        '15 ఏళ్ల RC రెన్యువల్ కోసం: ముందుగా పెండింగ్ ఈ-చలాన్లు చెల్లించి ఇన్సూరెన్స్ & PUC తాజాగా ఉండేలా చూసుకోండి.',
        'వాహన్ పరివాహన్ పోర్టల్‌లో “Telangana” & మీ RTA ఎంచుకుని “Renewal of Registration (Form 25)” ద్వారా రెన్యువల్ ఫీజు + గ్రీన్ ట్యాక్స్ చెల్లించండి.',
        'స్లాట్ రోజున అసలు RC, ఇన్సూరెన్స్, PUC & ఫారమ్ 25 రసీదుతో వాహనాన్ని RTA ఫిట్‌నెస్ తనిఖీకి తీసుకువెళ్లండి; ఆమోదం తర్వాత కొత్త RC కార్డు పోస్టులో వస్తుంది.'
      ]
    },
    tips: {
      en: 'Never pay inflated “RTA handling/PR facilitation charges” to a dealership—check your exact official Life Tax and statutory registration fee directly on your Telangana Transport e-receipt.',
      te: 'డీలర్ అడిగే అనధికార “RTA హ్యాండ్లింగ్ ఛార్జీలు” చెల్లించవద్దు—తెలంగాణ రవాణా శాఖ అధికారిక ఇ-రసీదులో ఉన్న అసలు లైఫ్ ట్యాక్స్ & రిజిస్ట్రేషన్ ఫీజును తప్పక సరిచూసుకోండి.'
    },
    officialLinks: [
      { label: 'Vahan Parivahan — Telangana Vehicle RC & 15-Year Renewal (Form 25)', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'Telangana Transport Department — Life Tax & Permanent Registration', url: 'https://transport.telangana.gov.in/' },
      { label: 'Telangana Police E-Challan Verification (Before Renewal)', url: 'https://echallan.tspolice.gov.in/publicview/' }
    ],
    related: ['ev-road-tax-exemption', 'hsrp-number-plates', 'vehicle-rc-transfer']
  },

  // =========================================================================
  // 5. VEHICLE OWNERSHIP TRANSFER (USED VEHICLE BUYING/SELLING — FORMS 29 & 30)
  // =========================================================================
  {
    id: 'vehicle-rc-transfer',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates, EVs & Traffic E-Challan', te: 'వాహన RC, HSRP, EV & ట్రాఫిక్ ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'rc-ownership-transfer',
    lastEdited: '23 December 2026',
    title: {
      en: 'Vehicle Ownership Transfer (Buying/Selling a Used Vehicle — Forms 29 & 30)',
      te: 'వాహన యాజమాన్య బదిలీ (పాత వాహన కొనుగోలు/అమ్మకం — ఫారమ్ 29 & 30)'
    },
    summary: {
      en: 'Transfer a used bike or car RC in Telangana online via Vahan Parivahan using Forms 29 & 30—check 14/45-day deadlines, clear pending e-challans first, and protect the seller from post-sale liability.',
      te: 'తెలంగాణలో పాత బైక్ లేదా కారు కొనేటప్పుడు & అమ్మేటప్పుడు ఫారమ్ 29 & 30 తో వాహన్ పరివాహన్ ద్వారా RC బదిలీ విధానం—14/45 రోజుల గడువు, పెండింగ్ చలాన్ల చెల్లింపు & అమ్మకందారు చట్టపరమైన రక్షణ.'
    },
    facts: {
      en: [
        { label: 'Required Forms', value: 'Form 29 (2 copies) + Form 30' },
        { label: 'Transfer Deadline', value: '14 days (within TG) · 45 days (inter-state)' },
        { label: 'Pre-Check Mandate', value: 'Zero e-challans · No active loan HP' },
        { label: 'Official Portal', value: 'Vahan Parivahan (Telangana)' }
      ],
      te: [
        { label: 'అవసరమైన ఫారాలు', value: 'ఫారమ్ 29 (2 కాపీలు) + ఫారమ్ 30' },
        { label: 'బదిలీ గడువు', value: '14 రోజులు (రాష్ట్రంలో) · 45 రోజులు (ఇతర రాష్ట్రం)' },
        { label: 'ముందస్తు నిబంధన', value: 'పెండింగ్ చలాన్లు & లోన్ HP ఉండకూడదు' },
        { label: 'అధికారిక పోర్టల్', value: 'వాహన్ పరివాహన్ (తెలంగాణ)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['RC Transfer Fee / Rule', 'Statutory Amount / Timeline', 'Key Note'],
        te: ['RC బదిలీ ఫీజు / నియమం', 'అధికారిక మొత్తం / గడువు', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['2-Wheeler Ownership Transfer', '₹150 transfer fee + ₹200 Smart Card + postal', 'Paid online on Vahan Parivahan'],
          ['4-Wheeler (LMV Car) Transfer', '₹300 transfer fee + ₹200 Smart Card + postal', 'Applies to private non-transport cars within Telangana'],
          ['Statutory Reporting Deadline', '14 days (same state) · 45 days (inter-state)', 'Late fee of ₹300/month (2W) or ₹500/month (4W) after deadline'],
          ['Pending E-Challan / Insurance Block', 'Must be ₹0 dues + Active Insurance & PUC', 'Vahan blocks approval if challans, insurance, or PUC fail checks']
        ],
        te: [
          ['ద్విచక్ర వాహన (2W) RC బదిలీ', '₹150 బదిలీ ఫీజు + ₹200 స్మార్ట్ కార్డు + పోస్టల్', 'వాహన్ పరివాహన్‌లో ఆన్‌లైన్‌లో చెల్లించాలి'],
          ['ఫోర్-వీలర్ (కారు) RC బదిలీ', '₹300 బదిలీ ఫీజు + ₹200 స్మార్ట్ కార్డు + పోస్టల్', 'తెలంగాణలోని ప్రైవేట్ నాన్-ట్రాన్స్‌పోర్ట్ కార్లకు వర్తిస్తుంది'],
          ['అధికారిక బదిలీ గడువు', '14 రోజులు (రాష్ట్రంలో) · 45 రోజులు (ఇతర రాష్ట్రం)', 'గడువు దాటితే నెలకు ₹300 (2W) / ₹500 (కారు) ఆలస్యపు ఫీజు'],
          ['చలాన్లు / ఇన్సూరెన్స్ నిబంధన', '₹0 పెండింగ్ చలాన్లు + చెల్లుబాటు అయ్యే ఇన్సూరెన్స్ & PUC', 'చలాన్లు బకాయి ఉన్నా లేదా ఇన్సూరెన్స్ ముగిసినా బదిలీ ఆగిపోతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Seller Legal Liability Warning: Under Sec 50 of the MV Act, the seller stays legally liable for accidents, police cases, and e-challans until Vahan updates the buyer’s name—never rely on a stamp-paper delivery note alone.',
        'Clear Challans & Hypothecation First: Verify ₹0 fines on the Telangana Police E-Challan portal and ensure no active bank loan HP sits on the RC (clear HP via Form 35 or attach financier consent).',
        'Document Checklist: Original RC, 2 signed copies of Form 29, signed Form 30, valid Insurance & PUC, Chassis pencil print, and Aadhaar/PAN + Telangana address proof of both buyer and seller.',
        'Motor Insurance Name Transfer: Once the new RC is issued in the buyer’s name, notify the insurer within 14 days to endorse the Own-Damage insurance policy into the buyer’s name (otherwise accident claims can be rejected).'
      ],
      te: [
        'అమ్మకందారు చట్టపరమైన బాధ్యత: వాహన్ రికార్డులో RC కొనుగోలుదారు పేరు మీదకు మారే వరకు ప్రమాదాలు, పోలీస్ కేసులు & చలాన్లకు పాత యజమానే చట్టపరంగా బాధ్యుడవుతాడు—కేవలం డెలివరీ నోట్ మీద సంతకం తీసుకుని వాహనం అప్పగించవద్దు.',
        'చలాన్లు & లోన్ HP క్లియర్ చేయాలి: బదిలీకి ముందు తెలంగాణ పోలీస్ ఈ-చలాన్ పోర్టల్‌లో పెండింగ్ చలాన్లు ₹0 ఉన్నాయని మరియు RC పై బ్యాంకు లోన్ (హైపోథికేషన్) లేదని నిర్ధారించుకోండి.',
        'అవసరమైన పత్రాలు: అసలు స్మార్ట్ కార్డు RC, అమ్మకందారు సంతకం చేసిన 2 ఫారమ్ 29 కాపీలు, ఇద్దరూ సంతకం చేసిన ఫారమ్ 30, చెల్లుబాటు అయ్యే ఇన్సూరెన్స్ & PUC, ఛాసిస్ పెన్సిల్ ప్రింట్, ఇద్దరి ఆధార్/పాన్.',
        'ఇన్సూరెన్స్ పేరు మార్పు: కొత్త RC కొనుగోలుదారు పేరు మీదకు వచ్చాక 14 రోజుల్లోపు ఇన్సూరెన్స్ కంపెనీకి తెలియజేసి పాలసీని కొత్త యజమాని పేరుకు మార్చుకోవాలి.'
      ]
    },
    steps: {
      en: [
        'Before paying for a used vehicle, check its Registration Number on echallan.tspolice.gov.in/publicview/ and Vahan to verify zero pending fines, active insurance/PUC, and no uncleared bank hypothecation.',
        'Fill and sign Form 29 (2 copies by seller) and Form 30 (Part I by seller, Part II by buyer) with matching dates and chassis pencil impressions.',
        'Open Vahan Parivahan Citizen Services (select “Telangana” & the registering RTA), enter Registration No. & last 5 Chassis digits, and select “Transfer of Ownership”.',
        'Authenticate with Seller & Buyer Aadhaar/mobile OTP, enter buyer details and sale amount, upload signed Forms 29 & 30 + KYC + Insurance/PUC, and pay the transfer + Smart Card fee online.',
        'Book an RTA appointment slot (if physical verification is prompted) where seller/buyer submit the Original RC and complete biometric verification; track Smart Card dispatch online and add the transferred RC to RTA m-Wallet.'
      ],
      te: [
        'పాత వాహనం కొనే ముందే echallan.tspolice.gov.in/publicview/ & వాహన్ పోర్టల్‌లో పెండింగ్ చలాన్లు లేవని, ఇన్సూరెన్స్/PUC ఉన్నాయని మరియు బ్యాంకు లోన్ లేదని సరిచూసుకోండి.',
        'అమ్మకందారు సంతకంతో 2 ఫారమ్ 29 కాపీలు మరియు ఇద్దరి సంతకాలతో ఫారమ్ 30 (ఛాసిస్ పెన్సిల్ ప్రింట్‌తో) సిద్ధం చేయండి.',
        'వాహన్ పరివాహన్ పోర్టల్‌లో “Telangana” & సంబంధిత RTA ఎంచుకుని వాహన నంబర్, ఛాసిస్ చివరి 5 అంకెలు ఇచ్చి “Transfer of Ownership” ఎంచుకోండి.',
        'అమ్మకందారు & కొనుగోలుదారు ఆధార్/మొబైల్ OTP తో ధృవీకరించి, ఫారమ్ 29 & 30, KYC, ఇన్సూరెన్స్ అప్‌లోడ్ చేసి బదిలీ ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
        'పోర్టల్ సూచిస్తే RTA స్లాట్ బుక్ చేసి అసలు RC సమర్పించి బయోమెట్రిక్ పూర్తి చేయండి; ఆమోదం తర్వాత కొత్త RC కార్డు కొనుగోలుదారు చిరునామాకు పోస్టులో వస్తుంది.'
      ]
    },
    tips: {
      en: 'Always complete the online Vahan Transfer of Ownership initiation and seller OTP confirmation BEFORE handing over the vehicle keys—keep a copy of the Vahan application number and fee receipt as permanent proof of sale.',
      te: 'వాహనం తాళాలు అప్పగించే ముందే ఆన్‌లైన్ వాహన్ బదిలీ దరఖాస్తు & OTP ప్రక్రియను పూర్తి చేయండి—వాహన్ అప్లికేషన్ నంబర్ & రసీదు కాపీని శాశ్వత ఆధారంగా భద్రపరచుకోండి.'
    },
    officialLinks: [
      { label: 'Vahan Parivahan — Telangana Ownership Transfer (Forms 29 & 30)', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'Telangana Police E-Challan Public View (Check Before Buying)', url: 'https://echallan.tspolice.gov.in/publicview/' },
      { label: 'Telangana Transport Department (RTA Official Portal)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['vehicle-hypothecation-removal', 'vehicle-interstate-noc', 'traffic-e-challan']
  },

  // =========================================================================
  // 6. REMOVING BANK LOAN HYPOTHECATION FROM VEHICLE RC (FORM 35)
  // =========================================================================
  {
    id: 'vehicle-hypothecation-removal',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates, EVs & Traffic E-Challan', te: 'వాహన RC, HSRP, EV & ట్రాఫిక్ ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'hypothecation-removal',
    lastEdited: '23 December 2026',
    title: {
      en: 'Removing Bank Loan Hypothecation from Vehicle RC (Form 35)',
      te: 'వాహన RC నుండి బ్యాంకు లోన్ హైపోథికేషన్ తొలగింపు (ఫారమ్ 35)'
    },
    summary: {
      en: 'How to remove a paid-off car or bike loan endorsement (Hypothecation Termination) from your Telangana RC using Form 35 and Bank NOC—90-day NOC expiry rule, Vahan online fee, smart card re-issue, and why you cannot sell a vehicle until HP is cleared.',
      te: 'బైక్ లేదా కారు లోన్ పూర్తిగా తీరిన తర్వాత ఫారమ్ 35 & బ్యాంకు NOC తో తెలంగాణ RC నుండి హైపోథికేషన్ (HP) తొలగించే విధానం—90 రోజుల NOC గడువు, వాహన్ ఆన్‌లైన్ ఫీజు, కొత్త స్మార్ట్ కార్డు & HP తీయకుండా వాహనం ఎందుకు అమ్మలేమో వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Mandatory Documents', value: 'Bank Closure NOC + Form 35 (2 copies)' },
        { label: 'Bank NOC Validity', value: 'Strictly 90 days from issue date' },
        { label: 'Why It Matters', value: 'Cannot sell/transfer or get NOC until removed' },
        { label: 'Official Portal', value: 'Vahan Parivahan (Telangana)' }
      ],
      te: [
        { label: 'తప్పనిసరి పత్రాలు', value: 'బ్యాంకు లోన్ NOC + ఫారమ్ 35 (2 కాపీలు)' },
        { label: 'బ్యాంకు NOC గడువు', value: 'జారీ తేదీ నుండి 90 రోజులు మాత్రమే' },
        { label: 'ఎందుకు తప్పనిసరి', value: 'HP తొలగించకుండా వాహనం అమ్మడం/NOC కుదరదు' },
        { label: 'అధికారిక పోర్టల్', value: 'వాహన్ పరివాహన్ (తెలంగాణ)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Hypothecation Termination Item', 'Statutory Fee / Validity', 'Key Note'],
        te: ['హైపోథికేషన్ తొలగింపు అంశం', 'అధికారిక ఫీజు / గడువు', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['HP Termination Application (Form 35)', '₹100–₹200 statutory Vahan service fee', 'Applies to 2-wheelers & 4-wheelers once bank loan is ₹0'],
          ['Re-Issue of Clean Smart Card RC', '₹200 Smart Card + Speed Post charges (~₹35)', 'New RC card is printed without the bank/NBFC name'],
          ['Bank / NBFC Loan Closure NOC', 'Valid for 90 days from issue date', 'If expired, request a fresh re-validated NOC from your bank'],
          ['Digital Financier Integration', 'Faceless online approval (select major banks)', 'If bank pushes digital NOC to Vahan, RTA visit may be skipped']
        ],
        te: [
          ['హైపోథికేషన్ తొలగింపు ఫీజు (ఫారమ్ 35)', '₹100–₹200 అధికారిక వాహన్ ఫీజు', 'బ్యాంకు లోన్ పూర్తిగా చెల్లించిన 2W & 4W వాహనాలకు'],
          ['కొత్త స్మార్ట్ కార్డు RC జారీ', '₹200 స్మార్ట్ కార్డు + పోస్టల్ ఛార్జీ (~₹35)', 'బ్యాంకు పేరు లేకుండా శుభ్రమైన కొత్త RC కార్డు వస్తుంది'],
          ['బ్యాంకు / NBFC లోన్ క్లోజర్ NOC', 'జారీ అయిన తేదీ నుండి 90 రోజులు చెల్లుతుంది', 'గడువు ముగిస్తే బ్యాంకు నుండి మళ్లీ కొత్త NOC తీసుకోవాలి'],
          ['డిజిటల్ బ్యాంకు NOC సదుపాయం', 'ఆన్‌లైన్‌లోనే ఆమోదం (ప్రధాన బ్యాంకులకు)', 'బ్యాంకు డిజిటల్ NOC వాహన్‌కు పంపితే RTA సందర్శన అవసరం లేదు']
        ]
      }
    },
    eligibility: {
      en: [
        'Why You Cannot Skip HP Removal: Even after your last EMI, RTA records still list the bank as financier until Form 35 is processed—you cannot sell the vehicle, get an inter-state NOC, or claim theft/total-loss insurance directly.',
        '90-Day Bank NOC Window: Banks and NBFCs issue the Loan Closure NOC along with TWO signed and stamped originals of Form 35. Telangana RTAs only accept NOCs within 90 days of issue—re-issuing an expired NOC years later is often slow and painful.',
        'Valid Insurance, PUC & Zero Challans: Ensure active third-party insurance, a valid PUC certificate, and zero pending traffic e-challans before submitting HP Termination on Vahan.',
        'Update Your Motor Insurance Too: Once the clean RC is approved, send a copy of the updated RC (and bank NOC) to your insurance company so the hypothecation clause is deleted from your insurance policy as well.'
      ],
      te: [
        'HP తొలగింపు ఎందుకు తప్పనిసరి: చివరి EMI కట్టినా ఫారమ్ 35 పూర్తి చేసే వరకు RTA రికార్డులో బ్యాంకు పేరే ఉంటుంది—HP తీయకుండా వాహనం అమ్మడం, అంతర్రాష్ట్ర NOC పొందడం లేదా దొంగతనం/టోటల్ లాస్ ఇన్సూరెన్స్ క్లెయిమ్ కుదరదు.',
        '90 రోజుల NOC నిబంధన: లోన్ క్లోజ్ అయ్యాక బ్యాంకు ఇచ్చే NOC మరియు సంతకం చేసిన 2 ఫారమ్ 35 కాపీలు 90 రోజులు మాత్రమే చెల్లుతాయి—ఆలస్యం చేస్తే మళ్లీ బ్యాంకు చుట్టూ తిరగాల్సి వస్తుంది.',
        'ఇన్సూరెన్స్, PUC & చలాన్లు: వాహన్‌లో దరఖాస్తు చేసే ముందే ఇన్సూరెన్స్ & PUC చెల్లుబాటులో ఉన్నాయని, పెండింగ్ ఈ-చలాన్లు లేవని సరిచూసుకోండి.',
        'ఇన్సూరెన్స్ పాలసీ అప్‌డేట్: కొత్త RC వచ్చాక దాని కాపీని మీ ఇన్సూరెన్స్ కంపెనీకి పంపి పాలసీ నుండి కూడా బ్యాంకు హైపోథికేషన్ పేరును తొలగించుకోండి.'
      ]
    },
    steps: {
      en: [
        'Immediately after your final EMI clears, collect the Loan Closure Letter, Bank NOC (addressed to your registering RTA), and TWO originals of Form 35 signed and stamped by the bank/NBFC.',
        'Clear any pending traffic e-challans on echallan.tspolice.gov.in/publicview/ and verify valid Insurance & PUC.',
        'Open Vahan Parivahan (select “Telangana” & your RTA), enter your Registration No. and last 5 Chassis digits, and select “Termination of Hypothecation”.',
        'Verify via mobile/Aadhaar OTP, upload the scanned Bank NOC, signed Form 35, Insurance, PUC, and Aadhaar, and pay the HP Termination + Smart Card RC fee online.',
        'If your bank has not submitted a digital NOC, print the Vahan receipt and visit your RTA counter with the Original RC, Bank NOC, and signed Form 35; your clean Smart Card RC arrives by Speed Post and updates in RTA m-Wallet.'
      ],
      te: [
        'చివరి EMI చెల్లించిన వెంటనే బ్యాంకు/NBFC నుండి లోన్ క్లోజర్ లెటర్, మీ RTA పేరుతో ఉన్న బ్యాంకు NOC మరియు బ్యాంకు సంతకం/స్టాంప్ ఉన్న 2 ఫారమ్ 35 కాపీలను తీసుకోండి.',
        'echallan.tspolice.gov.in/publicview/ లో పెండింగ్ చలాన్లు చెల్లించి ఇన్సూరెన్స్ & PUC తాజాగా ఉన్నాయని సరిచూసుకోండి.',
        'వాహన్ పరివాహన్ పోర్టల్‌లో “Telangana” & మీ RTA ఎంచుకుని వాహన నంబర్, ఛాసిస్ చివరి 5 అంకెలు ఇచ్చి “Termination of Hypothecation” పై క్లిక్ చేయండి.',
        'మొబైల్/ఆధార్ OTP తో ధృవీకరించి బ్యాంకు NOC, సంతకం చేసిన ఫారమ్ 35, ఇన్సూరెన్స్, PUC & ఆధార్ అప్‌లోడ్ చేసి ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
        'బ్యాంకు డిజిటల్ NOC లేకపోతే వాహన్ రసీదు, అసలు RC, బ్యాంకు NOC & ఫారమ్ 35 తో RTA కౌంటర్‌లో సమర్పించండి—కొత్త స్మార్ట్ కార్డు పోస్టులో వస్తుంది.'
      ]
    },
    tips: {
      en: 'Never wait until the day you decide to sell your car or bike to remove hypothecation—apply on Vahan the very week your loan closes, while your Bank NOC is fresh and your financier branch records are readily accessible.',
      te: 'వాహనం అమ్మే రోజు వరకు హైపోథికేషన్ తొలగింపును వాయిదా వేయవద్దు—లోన్ ముగిసిన వారంలోపే బ్యాంకు NOC తాజాగా ఉన్నప్పుడే వాహన్‌లో HP తొలగించుకోండి.'
    },
    officialLinks: [
      { label: 'Vahan Parivahan — Telangana Hypothecation Termination (Form 35)', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'Telangana Police E-Challan Verification', url: 'https://echallan.tspolice.gov.in/publicview/' },
      { label: 'Telangana Transport Department (RTA Official Portal)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['vehicle-rc-transfer', 'duplicate-rc-certificate', 'new-vehicle-rc-renewal']
  },

  // =========================================================================
  // 7. INTER-STATE VEHICLE TRANSFER NOC (FORM 28) & TELANGANA RE-REGISTRATION
  // =========================================================================
  {
    id: 'vehicle-interstate-noc',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates, EVs & Traffic E-Challan', te: 'వాహన RC, HSRP, EV & ట్రాఫిక్ ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'vehicle-interstate-noc',
    lastEdited: '23 December 2026',
    title: {
      en: 'Inter-State Vehicle Transfer NOC (Form 28) & Telangana Re-Registration',
      te: 'అంతర్రాష్ట్ర వాహన బదిలీ NOC (ఫారమ్ 28) & తెలంగాణ రీ-రిజిస్ట్రేషన్'
    },
    summary: {
      en: 'Change an other-state (out-of-state) vehicle registration to Telangana (TG plate) or move a vehicle out of Telangana with Form 28 NOC—covers the 12-month rule, Form 27, pro-rata Life Tax, and origin-state road-tax refund.',
      te: 'ఇతర రాష్ట్ర వాహన రిజిస్ట్రేషన్‌ను తెలంగాణ (TG నంబర్) కు మార్చుకోవడం లేదా తెలంగాణ నుండి ఇతర రాష్ట్రానికి ఫారమ్ 28 NOC పొందడం—సెక్షన్ 47 12-నెలల నియమం, ఫారమ్ 27, ప్రో-రేటా లైఫ్ ట్యాక్స్ & పన్ను రీఫండ్.'
    },
    facts: {
      en: [
        { label: 'NOC Application Form', value: 'Form 28 (3 copies) + Chassis print' },
        { label: 'Section 47 MV Act Rule', value: 'Re-register if kept >12 months in new state' },
        { label: 'Police Verification', value: 'NCRB stolen-vehicle clearance required' },
        { label: 'Tax Refund Right', value: 'Claim pro-rata tax refund from origin RTO' }
      ],
      te: [
        { label: 'NOC దరఖాస్తు ఫారమ్', value: 'ఫారమ్ 28 (3 కాపీలు) + ఛాసిస్ ప్రింట్' },
        { label: 'సెక్షన్ 47 MV చట్టం', value: 'కొత్త రాష్ట్రంలో 12 నెలలు దాటితే రీ-రిజిస్ట్రేషన్' },
        { label: 'పోలీస్ క్లియరెన్స్', value: 'NCRB దొంగతనం లేని ధృవీకరణ తప్పనిసరి' },
        { label: 'రోడ్ ట్యాక్స్ రీఫండ్', value: 'పాత రాష్ట్ర RTO నుండి మిగిలిన పన్ను రీఫండ్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Inter-State Transfer Step', 'Statutory Fee / Rule', 'Key Note'],
        te: ['అంతర్రాష్ట్ర బదిలీ దశ', 'అధికారిక ఫీజు / నియమం', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['Issue of Inter-State NOC (Form 28)', '₹100 statutory Vahan fee', 'Valid 6 months to submit at the destination state RTO'],
          ['12-Month Stay Rule (Sec 47 MV Act)', 'Mandatory TG re-registration after 12 months', 'Driving >12 months on other-state plates attracts RTA tax penalty'],
          ['Telangana Pro-Rata Life Tax (Incoming)', 'Age-depreciated % of original invoice price', 'Based on vehicle age slab (1 to 14 yrs) under TG MV Taxation Act'],
          ['TG Re-Registration & New TG Plate', '₹300 (2W) / ₹600 (4W) + Smart Card + HSRP', 'Requires origin-state Form 28 NOC + Form 27 + physical inspection'],
          ['Origin-State Road Tax Refund', 'Pro-rata refund for remaining years of 15-yr life', 'Apply at origin RTO after receiving your new TG Smart Card RC']
        ],
        te: [
          ['అంతర్రాష్ట్ర NOC జారీ (ఫారమ్ 28)', '₹100 అధికారిక వాహన్ ఫీజు', 'గమ్యస్థాన రాష్ట్ర RTO లో సమర్పించడానికి 6 నెలలు చెల్లుతుంది'],
          ['12 నెలల నిబంధన (సెక్షన్ 47 MV చట్టం)', '12 నెలలు దాటితే TG రీ-రిజిస్ట్రేషన్ తప్పనిసరి', 'ఇతర రాష్ట్ర నంబర్‌తో ఏడాది దాటి నడిపితే RTA పన్ను పెనాల్టీ పడుతుంది'],
          ['తెలంగాణ ప్రో-రేటా లైఫ్ ట్యాక్స్', 'అసలు ఇన్వాయిస్ ధరపై వయస్సు ఆధారిత తగ్గింపు %', 'వాహన వయస్సు (1–14 ఏళ్లు) ఆధారంగా తెలంగాణ పన్ను లెక్కిస్తారు'],
          ['TG రీ-రిజిస్ట్రేషన్ & కొత్త TG ప్లేట్', '₹300 (2W) / ₹600 (కారు) + కార్డు + HSRP', 'పాత రాష్ట్ర ఫారమ్ 28 NOC + ఫారమ్ 27 + RTA తనిఖీ అవసరం'],
          ['పాత రాష్ట్ర రోడ్ ట్యాక్స్ రీఫండ్', '15 ఏళ్లలో మిగిలిన కాలానికి ప్రో-రేటా రీఫండ్', 'కొత్త TG స్మార్ట్ కార్డు RC వచ్చాక పాత రాష్ట్ర RTO లో దరఖాస్తు చేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Section 47 MV Act (12-Month Rule): You may drive an out-of-state vehicle in Telangana for up to 12 months (keep toll/transport bills as entry proof). Beyond 12 months, re-register with a TG plate and pay pro-rata Life Tax.',
        'NCRB Police Clearance & Zero Dues: Before issuing Form 28 NOC (moving out of Telangana), the RTA verifies via NCRB records that the vehicle is not stolen or involved in any criminal case, and checks that all Telangana Police e-challans are ₹0.',
        'Hypothecated Vehicles Need Bank NOC Too: If the vehicle has an active bank loan, you must attach a written Inter-State Transfer NOC from your bank/NBFC along with Form 28.',
        'Don’t Leave Road Tax Behind (Refund Right): Paying Life Tax again in Telangana does not mean losing your old state’s tax—once your new TG RC is issued, you are legally entitled to claim a pro-rata road-tax refund from your origin state RTO.'
      ],
      te: [
        'సెక్షన్ 47 MV చట్టం (12 నెలల నియమం): ఇతర రాష్ట్ర వాహనాన్ని తెలంగాణలో 12 నెలల వరకు నడపవచ్చు (టోల్/రవాణా బిల్లులు ఉంచుకోండి). 12 నెలలు దాటితే తప్పనిసరిగా TG రీ-రిజిస్ట్రేషన్ & ప్రో-రేటా లైఫ్ ట్యాక్స్ చెల్లించాలి.',
        'NCRB పోలీస్ క్లియరెన్స్ & జీరో చలాన్లు: తెలంగాణ నుండి ఇతర రాష్ట్రానికి ఫారమ్ 28 NOC జారీ చేసే ముందు వాహనంపై దొంగతనం/కేసులు లేవని NCRB తనిఖీ మరియు పెండింగ్ ఈ-చలాన్లు ₹0 ఉన్నాయని RTA ధృవీకరిస్తుంది.',
        'లోన్ ఉన్న వాహనాలకు బ్యాంకు NOC: వాహనంపై యాక్టివ్ బ్యాంకు లోన్ ఉంటే ఫారమ్ 28 తో పాటు బ్యాంకు/NBFC నుండి అంతర్రాష్ట్ర బదిలీ NOC తప్పనిసరి.',
        'పాత రాష్ట్ర రోడ్ ట్యాక్స్ రీఫండ్ హక్కు: తెలంగాణలో లైఫ్ ట్యాక్స్ చెల్లించి కొత్త TG RC పొందిన తర్వాత, పాత రాష్ట్ర RTO లో దరఖాస్తు చేసి మిగిలిన కాలానికి ప్రో-రేటా రోడ్ ట్యాక్స్ రీఫండ్ పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Moving OUT of Telangana (Get NOC): First clear all pending fines on echallan.tspolice.gov.in/publicview/, verify active Insurance & PUC, and take 3 chassis pencil impressions on Form 28.',
        'Open Vahan Parivahan (select “Telangana” & your RTA), choose “Application for No Objection Certificate (Form 28)”, enter the destination state & RTO code, upload documents (including bank NOC if hypothecated), and pay ₹100 online.',
        'Complete NCRB clearance / RTA verification to collect your stamped Form 28 NOC (valid for 6 months—if your move is cancelled, apply for NOC cancellation before expiry).',
        'Moving INTO Telangana (TG Re-Registration): Apply on Vahan/TG Transport with Form 27, Form 20, origin Form 28 NOC, Original RC, purchase invoice, Insurance, PUC, and Telangana address proof.',
        'Pay age-depreciated Telangana Life Tax + reg fee and clear RTA inspection for your new TG RC & HSRP plates—then submit the new TG RC, NOC & cancelled cheque to your origin RTO for a tax refund.'
      ],
      te: [
        'తెలంగాణ నుండి వెళ్లేవారు (NOC కోసం): ముందుగా echallan.tspolice.gov.in/publicview/ లో చలాన్లు ₹0 చేసి, ఇన్సూరెన్స్/PUC చూసుకుని, 3 ఫారమ్ 28 కాపీలపై ఛాసిస్ పెన్సిల్ ప్రింట్లు తీసుకోండి.',
        'వాహన్ పరివాహన్ పోర్టల్‌లో “Telangana” & మీ RTA ఎంచుకుని “Application for No Objection Certificate (Form 28)” ద్వారా వెళ్లే రాష్ట్రం & RTO కోడ్ నమోదు చేసి ₹100 ఫీజు చెల్లించండి.',
        'NCRB క్లియరెన్స్ & RTA పరిశీలన పూర్తి చేసి ఫారమ్ 28 NOC పొందండి (ఇది 6 నెలలు చెల్లుతుంది).',
        'తెలంగాణకు వచ్చేవారు (TG రీ-రిజిస్ట్రేషన్): పాత రాష్ట్ర ఫారమ్ 28 NOC, అసలు RC, వాహనం కొన్న ఒరిజినల్ ఇన్వాయిస్, ఫారమ్ 27, ఫారమ్ 20, ఇన్సూరెన్స్, PUC & తెలంగాణ చిరునామా పత్రంతో వాహన్ / తెలంగాణ RTA లో దరఖాస్తు చేయండి.',
        'వయస్సు ఆధారిత తెలంగాణ ప్రో-రేటా లైఫ్ ట్యాక్స్ చెల్లించి RTA తనిఖీ ద్వారా కొత్త TG RC & HSRP ప్లేట్లు పొందండి—ఆపై కొత్త TG RC కాపీతో పాత రాష్ట్ర RTO లో రోడ్ ట్యాక్స్ రీఫండ్ దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Always preserve your vehicle’s original dealer Tax Invoice—without it, Telangana RTA computes Life Tax on the current showroom price of a similar model instead of your original purchase price.',
      te: 'మీ వాహనం కొన్నప్పటి ఒరిజినల్ డీలర్ ఇన్వాయిస్‌ను తప్పనిసరిగా భద్రపరచండి—ఇన్వాయిస్ లేకపోతే RTA ప్రస్తుత కొత్త మోడల్ ధర ఆధారంగా ఎక్కువ లైఫ్ ట్యాక్స్ లెక్కిస్తుంది.'
    },
    officialLinks: [
      { label: 'Vahan Parivahan — Telangana Inter-State NOC (Form 28) & Re-Registration', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'Telangana Transport Department — Other-State Vehicle Re-Registration', url: 'https://transport.telangana.gov.in/' },
      { label: 'Telangana Police E-Challan Verification (Required for NOC)', url: 'https://echallan.tspolice.gov.in/publicview/' }
    ],
    related: ['vehicle-rc-transfer', 'new-vehicle-rc-renewal', 'traffic-e-challan']
  },

  // =========================================================================
  // 8. DUPLICATE RC FOR LOST, STOLEN OR DAMAGED CARD (FORM 26)
  // =========================================================================
  {
    id: 'duplicate-rc-certificate',
    category: 'transport-driving',
    subcategoryId: 'vehicles-rc-fines',
    subcategory: { en: 'Vehicle RC, HSRP Plates, EVs & Traffic E-Challan', te: 'వాహన RC, HSRP, EV & ట్రాఫిక్ ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Duplicate RC for Lost, Stolen or Damaged Card (Form 26)',
      te: 'పోయిన లేదా పాడైన వాహన RC కోసం డూప్లికేట్ RC (ఫారమ్ 26)'
    },
    summary: {
      en: 'Replace a lost, stolen, torn, or faded Telangana RC Smart Card online via Form 26—get a MeeSeva/Police Lost Report first, attach chassis print & bank NOC (if loaned), and use RTA m-Wallet right away.',
      te: 'పోయిన లేదా పాడైన తెలంగాణ RC స్మార్ట్ కార్డు స్థానంలో ఫారమ్ 26 తో డూప్లికేట్ RC పొందే విధానం—ముందుగా మీసేవ/పోలీస్ లాస్ట్ రిపోర్ట్, ఛాసిస్ ప్రింట్, లోన్ ఉంటే బ్యాంకు NOC & తక్షణ RTA m-Wallet డిజిటల్ RC.'
    },
    facts: {
      en: [
        { label: 'Required Form', value: 'Form 26 (2 copies if hypothecated)' },
        { label: 'Lost / Stolen Rule', value: 'MeeSeva / Police Lost Report mandatory' },
        { label: 'Loan-Active Vehicle', value: 'Financier endorsement on Form 26 needed' },
        { label: 'Instant Digital RC', value: 'Legally valid in RTA m-Wallet / DigiLocker' }
      ],
      te: [
        { label: 'అవసరమైన ఫారమ్', value: 'ఫారమ్ 26 (లోన్ ఉంటే 2 కాపీలు)' },
        { label: 'RC పోయినట్లయితే', value: 'మీసేవ / పోలీస్ లాస్ట్ రిపోర్ట్ తప్పనిసరి' },
        { label: 'లోన్ ఉన్న వాహనానికి', value: 'ఫారమ్ 26 పై బ్యాంకు సంతకం/NOC అవసరం' },
        { label: 'తక్షణ డిజిటల్ RC', value: 'RTA m-Wallet / DigiLocker లో చెల్లుబాటు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Duplicate RC Requirement', 'Statutory Fee / Rule', 'Key Note'],
        te: ['డూప్లికేట్ RC విభాగం', 'అధికారిక ఫీజు / నియమం', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['2-Wheeler Duplicate RC (Form 26)', '₹150 statutory fee + ₹200 Smart Card + postal', 'Applies to lost, stolen, torn, or unreadable RC cards'],
          ['4-Wheeler / LMV Duplicate RC', '₹300 statutory fee + ₹200 Smart Card + postal', 'Paid online directly on Vahan Parivahan'],
          ['MeeSeva / Police Lost Document Report', 'Nominal MeeSeva fee (e-Lost Report)', 'Mandatory for lost/stolen RC; NOT needed if surrendering torn RC'],
          ['RTA m-Wallet / DigiLocker Digital RC', '₹0 (Instant free download)', 'Legally valid across India under MV Act while awaiting Smart Card']
        ],
        te: [
          ['ద్విచక్ర వాహన (2W) డూప్లికేట్ RC', '₹150 ఫీజు + ₹200 స్మార్ట్ కార్డు + పోస్టల్', 'పోయిన, చిరిగిన లేదా వివరాలు చెరిగిపోయిన RC కార్డులకు'],
          ['ఫోర్-వీలర్ (కారు) డూప్లికేట్ RC', '₹300 ఫీజు + ₹200 స్మార్ట్ కార్డు + పోస్టల్', 'వాహన్ పరివాహన్ పోర్టల్‌లో ఆన్‌లైన్‌లో చెల్లించాలి'],
          ['మీసేవ / పోలీస్ లాస్ట్ రిపోర్ట్', 'నామమాత్రపు మీసేవ ఛార్జీ', 'RC పోతే తప్పనిసరి; పాడైన ఒరిజినల్ కార్డు ఇస్తే అవసరం లేదు'],
          ['RTA m-Wallet / DigiLocker డిజిటల్ RC', '₹0 (తక్షణ ఉచిత డౌన్‌లోడ్)', 'కొత్త కార్డు వచ్చే వరకు ట్రాఫిక్ తనిఖీల్లో చట్టబద్ధంగా చెల్లుతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Lost / Stolen vs Damaged RC Rule: For a lost or stolen RC, first get a MeeSeva/Police Lost Report listing Reg, Chassis & Engine numbers. For a torn or faded RC, simply surrender the damaged card (no police report needed).',
        'Active Loan (Hypothecation) Mandate: If the vehicle is still under a bank/NBFC loan, Form 26 must carry the financier’s signature, stamp, and written No Objection endorsement before Telangana RTA issues a Duplicate RC.',
        'Chassis Pencil Print & Compliance Check: Attach a clear pencil rubbing (imprint) of the vehicle’s Chassis Number on plain paper, along with valid third-party Insurance, valid PUC, and ₹0 pending traffic e-challans.',
        'Immediate Legal Driving via RTA m-Wallet: You do NOT need to stop driving while waiting for the physical Smart Card—Telangana RTA m-Wallet and DigiLocker fetch your live official RC from Vahan and are legally accepted by traffic police nationwide.'
      ],
      te: [
        'పోయిన RC vs పాడైన RC నియమం: RC పోతే వాహన, ఛాసిస్ & ఇంజిన్ నంబర్లతో మీసేవ/పోలీస్ లాస్ట్ రిపోర్ట్ తీసుకోవాలి. కార్డు చిరిగినా/చెరిగిపోయినా పాత ఒరిజినల్ కార్డు సమర్పిస్తే చాలు (పోలీస్ రిపోర్ట్ అవసరం లేదు).',
        'లోన్ ఉన్న వాహనాలకు బ్యాంకు అనుమతి: వాహనంపై యాక్టివ్ బ్యాంకు లోన్ ఉంటే, ఫారమ్ 26 పై ఫైనాన్షియర్/బ్యాంకు సంతకం, స్టాంప్ & NOC తప్పనిసరి.',
        'ఛాసిస్ పెన్సిల్ ప్రింట్ & చలాన్లు: తెల్ల కాగితంపై వాహన ఛాసిస్ నంబర్ పెన్సిల్ ప్రింట్, చెల్లుబాటు అయ్యే ఇన్సూరెన్స్, PUC మరియు పెండింగ్ ఈ-చలాన్లు ₹0 ఉండాలి.',
        'RTA m-Wallet తో తక్షణ చట్టబద్ధత: కొత్త స్మార్ట్ కార్డు పోస్టులో వచ్చే వరకు వాహనం ఆపాల్సిన పని లేదు—RTA m-Wallet లేదా DigiLocker లోని డిజిటల్ RC దేశవ్యాప్తంగా ట్రాఫిక్ పోలీసు తనిఖీల్లో చట్టబద్ధంగా చెల్లుతుంది.'
      ]
    },
    steps: {
      en: [
        'If your RC is lost/stolen, apply for a Lost Document Report via MeeSeva (ts.meeseva.telangana.gov.in) or your nearest Police Station and download the signed e-Lost Report.',
        'Clear any pending traffic fines on echallan.tspolice.gov.in/publicview/, verify active Insurance & PUC, and take a clean pencil print of your vehicle’s Chassis Number.',
        'Open Vahan Parivahan (select “Telangana” & your registering RTA), enter your Registration No. and last 5 Chassis digits, and choose “Issue of Duplicate RC (Form 26)”.',
        'Authenticate via Aadhaar/mobile OTP, upload the MeeSeva/Police Lost Report (or photo of damaged RC), Chassis pencil print, Insurance, PUC, Aadhaar, and Bank NOC (if hypothecated), then pay the fee online.',
        'Visit your RTA counter only if physical verification or surrender of a damaged RC is prompted—track your new Smart Card RC dispatch online and keep your digital RC active in RTA m-Wallet.'
      ],
      te: [
        'RC పోయినట్లయితే ముందుగా మీసేవ (ts.meeseva.telangana.gov.in) లేదా సమీప పోలీస్ స్టేషన్‌లో లాస్ట్ డాక్యుమెంట్ రిపోర్ట్ పొందండి.',
        'echallan.tspolice.gov.in/publicview/ లో పెండింగ్ చలాన్లు చెల్లించి, ఇన్సూరెన్స్/PUC సరిచూసుకుని, వాహన ఛాసిస్ నంబర్ పెన్సిల్ ప్రింట్ తీసుకోండి.',
        'వాహన్ పరివాహన్ పోర్టల్‌లో “Telangana” & మీ RTA ఎంచుకుని వాహన నంబర్, ఛాసిస్ చివరి 5 అంకెలు నమోదు చేసి “Issue of Duplicate RC (Form 26)” పై క్లిక్ చేయండి.',
        'ఆధార్/మొబైల్ OTP తో ధృవీకరించి లాస్ట్ రిపోర్ట్ (లేదా పాడైన RC ఫోటో), ఛాసిస్ ప్రింట్, ఇన్సూరెన్స్, PUC, ఆధార్ & బ్యాంకు NOC (లోన్ ఉంటే) అప్‌లోడ్ చేసి ఫీజు చెల్లించండి.',
        'పాడైన RC సమర్పించడానికి లేదా భౌతిక తనిఖీకి సూచిస్తే RTA కు వెళ్లండి—కొత్త స్మార్ట్ కార్డు స్పీడ్ పోస్టులో వస్తుంది; ఈలోపు RTA m-Wallet లో డిజిటల్ RC వాడుకోండి.'
      ]
    },
    tips: {
      en: 'Download your RC onto RTA m-Wallet right after buying any vehicle—if you ever lose your physical Smart Card, your exact Chassis and Engine numbers remain safely stored on your phone for filing the Lost Report and Form 26.',
      te: 'వాహనం కొన్న వెంటనే RTA m-Wallet లో RC డౌన్‌లోడ్ చేసి ఉంచుకోండి—ఒకవేళ అసలు కార్డు పోయినా లాస్ట్ రిపోర్ట్ & ఫారమ్ 26 కోసం కావాల్సిన ఛాసిస్, ఇంజిన్ నంబర్లు మీ ఫోన్‌లోనే సురక్షితంగా ఉంటాయి.'
    },
    officialLinks: [
      { label: 'Vahan Parivahan — Apply for Telangana Duplicate RC (Form 26)', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
      { label: 'MeeSeva Telangana — Police Lost Document Report Service', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'Telangana Transport Department (RTA & m-Wallet)', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['vehicle-rc-transfer', 'vehicle-hypothecation-removal', 'dl-renewal-address-duplicate']
  },

  // =========================================================================
  // 9. MAHALAKSHMI FREE BUS TRAVEL FOR TELANGANA WOMEN (ZERO-TICKET)
  // =========================================================================
  {
    id: 'tgsrtc-free-bus',
    category: 'transport-driving',
    subcategoryId: 'public-transport-roads',
    subcategory: { en: 'Public Transport & Road Maintenance', te: 'ప్రజా రవాణా & రోడ్డు నిర్వహణ' },
    deptId: 'transport',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Mahalakshmi Free Bus Travel for Telangana Women (Zero-Ticket)',
      te: 'మహాలక్ష్మి ఉచిత బస్సు ప్రయాణం (తెలంగాణ మహిళలకు జీరో-టికెట్)'
    },
    summary: {
      en: '100% free TGSRTC bus travel for Telangana women, girls, and transgender residents under Mahalakshmi—check eligible vs excluded buses, valid Telangana photo IDs, ₹0 Zero-Ticket rules, and helpline.',
      te: 'మహాలక్ష్మి గ్యారెంటీ కింద తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లకు 100% ఉచిత TGSRTC బస్సు ప్రయాణం—అర్హత గల బస్సులు, ఒరిజినల్ తెలంగాణ ID ప్రూఫ్‌లు, ₹0 జీరో-టికెట్ నియమం & హెల్ప్‌లైన్.'
    },
    facts: {
      en: [
        { label: 'Who Is Eligible', value: 'All women, girls & transgender TG residents' },
        { label: 'Income / Ration Limit', value: 'None (Universal — No registration needed)' },
        { label: 'Mandatory Proof', value: 'Original / DigiLocker Telangana Photo ID' },
        { label: 'TGSRTC 24×7 Helpline', value: '040-69440000' }
      ],
      te: [
        { label: 'అర్హులు', value: 'తెలంగాణ మహిళలు, బాలికలు & ట్రాన్స్‌జెండర్లు' },
        { label: 'ఆదాయ / రేషన్ పరిమితి', value: 'లేదు (అందరికీ ఉచితం — రిజిస్ట్రేషన్ అక్కర్లేదు)' },
        { label: 'తప్పనిసరి గుర్తింపు', value: 'ఒరిజినల్ / DigiLocker తెలంగాణ ఫోటో ID' },
        { label: 'TGSRTC 24×7 హెల్ప్‌లైన్', value: '040-69440000' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['TGSRTC Bus Category', 'Mahalakshmi Fare Status', 'Key Rule'],
        te: ['TGSRTC బస్సు రకం', 'మహాలక్ష్మి ఛార్జీ స్థితి', 'ముఖ్య నిబంధన']
      },
      rows: {
        en: [
          ['Palle Velugu & Express Buses', '₹0 (100% Free — Zero-Ticket)', 'Valid across all Telangana districts up to state borders'],
          ['City Ordinary & Metro Express', '₹0 (100% Free — Zero-Ticket)', 'Valid across Greater Hyderabad, Warangal & urban services'],
          ['Inter-State Express / Palle Velugu', '₹0 up to Telangana border only', 'Standard fare applies beyond the Telangana border stop'],
          ['AC, Super Luxury, Deluxe & Pushpak', 'Full Regular Fare (Not Covered)', 'Garuda, Vajra, Lahari, Metro Deluxe, AC & Airport buses excluded']
        ],
        te: [
          ['పల్లె వెలుగు & ఎక్స్‌ప్రెస్ బస్సులు', '₹0 (100% ఉచితం — జీరో-టికెట్)', 'తెలంగాణ రాష్ట్ర సరిహద్దుల లోపల అన్ని జిల్లాలకు వర్తిస్తుంది'],
          ['సిటీ ఆర్డినరీ & మెట్రో ఎక్స్‌ప్రెస్', '₹0 (100% ఉచితం — జీరో-టికెట్)', 'గ్రేటర్ హైదరాబాద్, వరంగల్ & పట్టణ సర్వీసుల్లో వర్తిస్తుంది'],
          ['అంతర్రాష్ట్ర ఎక్స్‌ప్రెస్ / పల్లె వెలుగు', 'తెలంగాణ సరిహద్దు వరకు మాత్రమే ₹0', 'సరిహద్దు దాటిన తర్వాత సాధారణ టికెట్ ఛార్జీ చెల్లించాలి'],
          ['AC, సూపర్ లగ్జరీ, డీలక్స్ & పుష్పక్', 'పూర్తి టికెట్ ఛార్జీ (వర్తించదు)', 'గరుడ, వజ్ర, లహరి, మెట్రో డీలక్స్, AC & ఎయిర్‌పోర్ట్ బస్సులకు లేదు']
        ]
      }
    },
    eligibility: {
      en: [
        'Universal Eligibility: Every woman, girl (any age), and transgender resident domiciled in Telangana gets unlimited free travel—no income cap, no White Ration Card, and no prior registration required.',
        'Eligible vs Excluded Buses: Valid only on Palle Velugu, Express, City Ordinary, and Metro Express buses inside Telangana. Excluded: Metro Deluxe, Super Luxury, Deluxe, Rajadhani, Garuda, Lahari, Vajra, AC & Pushpak.',
        'Original Telangana Photo ID: Show an ORIGINAL (or DigiLocker) ID with a Telangana address—Aadhaar, Voter ID, Driving Licence, Passport, or Govt Employee ID. Photocopies or out-of-state addresses are rejected.',
        'Mandatory Zero-Ticket Rule: Always collect your printed ₹0 Zero-Ticket from the conductor and retain it until you get off—flying squad inspectors verify zero-tickets, and TGSRTC relies on zero-ticket records for state reimbursement.'
      ],
      te: [
        'తెలంగాణ నివాసితులందరికీ వర్తింపు: తెలంగాణ చిరునామా ఉన్న ప్రతి మహిళ, ఏ వయస్సు బాలికైనా మరియు ట్రాన్స్‌జెండర్ వ్యక్తులు అపరిమితంగా ఉచిత ప్రయాణం చేయవచ్చు—ఆదాయ పరిమితి, తెల్ల రేషన్ కార్డు లేదా ముందస్తు రిజిస్ట్రేషన్ అవసరం లేదు.',
        'ఉచిత బస్సులు & వర్తించనివి: తెలంగాణ పరిధిలో నడిచే పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ & మెట్రో ఎక్స్‌ప్రెస్ బస్సులకు మాత్రమే ఉచితం. మెట్రో డీలక్స్, సూపర్ లగ్జరీ, డీలక్స్, AC (గరుడ/లహరి/వజ్ర) & ఎయిర్‌పోర్ట్ పుష్పక్ బస్సులకు వర్తించదు.',
        'అసలు తెలంగాణ గుర్తింపు కార్డు తప్పనిసరి: తెలంగాణ చిరునామా ఉన్న ఒరిజినల్ (లేదా DigiLocker) ఆధార్, ఓటరు ID, డ్రైవింగ్ లైసెన్స్ లేదా పాస్‌పోర్ట్ చూపించాలి—జిరాక్స్ కాపీలు లేదా ఇతర రాష్ట్ర చిరునామాలు చెల్లవు.',
        'జీరో-టికెట్ తప్పనిసరి: కండక్టర్ నుండి ప్రింటెడ్ ₹0 జీరో-టికెట్ తప్పక తీసుకుని బస్సు దిగే వరకు దగ్గరే ఉంచుకోవాలి—తనిఖీ అధికారులు జీరో-టికెట్‌ను పరిశీలిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Before boarding, confirm the bus board displays Palle Velugu, Express, City Ordinary, or Metro Express (not Deluxe, Super Luxury, or AC).',
        'Carry an original government photo ID showing your Telangana residential address (Aadhaar, Voter ID, Driving Licence, or Passport) or keep it ready in DigiLocker.',
        'Tell the conductor your exact destination stop and show your original Telangana ID clearly.',
        'Collect your printed ₹0 Zero-Ticket from the conductor and keep it safely until you exit the bus at your destination.',
        'If any driver skips a stop for women passengers or a conductor refuses a zero-ticket despite valid Telangana ID, note the bus registration number & route and report immediately to TGSRTC 24×7 helpline 040-69440000.'
      ],
      te: [
        'బస్సు ఎక్కే ముందే అది పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ లేదా మెట్రో ఎక్స్‌ప్రెస్ అని బోర్డుపై నిర్ధారించుకోండి (డీలక్స్/సూపర్ లగ్జరీ/AC కాదు).',
        'తెలంగాణ చిరునామా ఉన్న ఒరిజినల్ ఆధార్, ఓటరు కార్డు, డ్రైవింగ్ లైసెన్స్ లేదా పాస్‌పోర్ట్ (లేదా DigiLocker కాపీ) సిద్ధంగా ఉంచుకోండి.',
        'కండక్టర్‌కు మీరు దిగాల్సిన స్టాప్ పేరు చెప్పి మీ ఒరిజినల్ తెలంగాణ ID కార్డును చూపించండి.',
        'కండక్టర్ ఇచ్చే ప్రింటెడ్ ₹0 జీరో-టికెట్‌ను తప్పక తీసుకుని మీరు గమ్యస్థానంలో దిగే వరకు భద్రంగా ఉంచుకోండి.',
        'సరైన తెలంగాణ ID ఉన్నప్పటికీ జీరో-టికెట్ ఇవ్వడానికి నిరాకరించినా లేదా బస్సు ఆపకుండా వెళ్లినా బస్సు నంబర్ నమోదు చేసి 040-69440000 కు వెంటనే ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'If you live in Telangana but your Aadhaar still carries an old out-of-state address, update your Aadhaar address first—TGSRTC conductors can only issue ₹0 Zero-Tickets when the ID explicitly displays a Telangana address.',
      te: 'మీరు తెలంగాణలో నివసిస్తూ ఉండి మీ ఆధార్‌లో ఇంకా ఇతర రాష్ట్ర చిరునామా ఉంటే ముందుగా చిరునామా మార్చుకోండి—ID పై తెలంగాణ చిరునామా ఉంటేనే కండక్టర్లు ₹0 జీరో-టికెట్ జారీ చేయగలరు.'
    },
    officialLinks: [
      { label: 'TGSRTC Official Portal — Mahalakshmi Free Bus & Service Info', url: 'https://www.tgsrtc.telangana.gov.in' },
      { label: 'TGSRTC Online Bus Pass Portal (For Metro Deluxe / Non-Free Passes)', url: 'https://tgsrtcpass.com' }
    ],
    related: ['tgsrtc-student-commuter-passes', 'hyderabad-metro', 'road-damage-tracsha']
  },

  // =========================================================================
  // 10. TGSRTC STUDENT, MONTHLY COMMUTER & METRO DELUXE BUS PASSES
  // =========================================================================
  {
    id: 'tgsrtc-student-commuter-passes',
    category: 'transport-driving',
    subcategoryId: 'public-transport-roads',
    subcategory: { en: 'Public Transport & Road Maintenance', te: 'ప్రజా రవాణా & రోడ్డు నిర్వహణ' },
    deptId: 'transport',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'TGSRTC Student, Monthly Commuter & Metro Deluxe Bus Passes',
      te: 'TGSRTC విద్యార్థి, నెలవారీ కమ్యూటర్ & మెట్రో డీలక్స్ బస్సు పాసులు'
    },
    summary: {
      en: 'Apply online at tgsrtcpass.com for Free School Passes (girls up to Class 10 / boys <12), subsidised College Passes, Monthly Commuter / Metro Deluxe / AC Passes, and NGO, Journalist & Divyang passes.',
      te: 'tgsrtcpass.com లో TGSRTC ఉచిత స్కూల్ పాసులు (10వ తరగతి వరకు బాలికలు / 12 ఏళ్ల లోపు బాలురు), కాలేజీ పాసులు, నెలవారీ కమ్యూటర్/మెట్రో డీలక్స్/AC పాసులు & NGO, జర్నలిస్ట్, దివ్యాంగ పాసుల దరఖాస్తు విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Pass Portal', value: 'tgsrtcpass.com' },
        { label: 'Free School Passes', value: 'Girls up to Class 10 · Boys under 12 yrs' },
        { label: 'Commuter Categories', value: 'Ordinary · Metro Express · Metro Deluxe · AC' },
        { label: 'TGSRTC Pass Helpline', value: '040-69440000' }
      ],
      te: [
        { label: 'అధికారిక పాస్ పోర్టల్', value: 'tgsrtcpass.com' },
        { label: 'ఉచిత స్కూల్ పాసులు', value: '10వ తరగతి వరకు బాలికలు · 12 ఏళ్ల లోపు బాలురు' },
        { label: 'కమ్యూటర్ పాసులు', value: 'ఆర్డినరీ · మెట్రో ఎక్స్‌ప్రెస్ · మెట్రో డీలక్స్ · AC' },
        { label: 'TGSRTC హెల్ప్‌లైన్', value: '040-69440000' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['TGSRTC Bus Pass Type', 'Eligibility & Subsidy', 'Renewal / Collection'],
        te: ['TGSRTC బస్సు పాస్ రకం', 'అర్హత & రాయితీ వివరాలు', 'రెన్యువల్ / సేకరణ']
      },
      rows: {
        en: [
          ['Free School Student Pass', 'Girls up to Class 10 (≤18 yrs) & Boys under 12 yrs (≤Class 7)', 'Nominal ID card fee · Annual school verification'],
          ['Greater Hyd / District Student Pass', 'High School, Inter, Degree, PG & Professional students', 'Heavily subsidised Monthly / Quarterly / Annual coupons'],
          ['General Commuter (Ord / Metro Exp / Deluxe)', 'All daily commuters (men & Metro Deluxe/AC riders)', 'Monthly pass valid across Greater Hyderabad or District routes'],
          ['NGO / Accredited Journalist Pass', 'Telangana State Govt employees & I&PR journalists', 'Concessional / official pass via Dept / I&PR verification'],
          ['Divyang (Persons with Disabilities) Pass', '≥40% disability (SADAREM certificate mandatory)', 'Heavily subsidised pass + escort concession where eligible']
        ],
        te: [
          ['ఉచిత స్కూల్ విద్యార్థి పాస్', '10వ తరగతి వరకు బాలికలు (≤18 ఏళ్లు) & 12 ఏళ్ల లోపు బాలురు', 'నామమాత్రపు ID కార్డు ఫీజు · స్కూల్ ధృవీకరణ'],
          ['గ్రేటర్ హైదరాబాద్ / జిల్లా విద్యార్థి పాస్', 'హైస్కూల్, ఇంటర్, డిగ్రీ, PG & ప్రొఫెషనల్ విద్యార్థులు', 'భారీ రాయితీతో నెలవారీ / త్రైమాసిక / వార్షిక పాసులు'],
          ['సాధారణ కమ్యూటర్ (ఆర్డినరీ / మెట్రో డీలక్స్)', 'రోజువారీ ప్రయాణికులు (పురుషులు & డీలక్స్/AC ప్రయాణికులు)', 'గ్రేటర్ హైదరాబాద్ లేదా జిల్లా రూట్లలో నెలవారీ అపరిమిత ప్రయాణం'],
          ['NGO / జర్నలిస్ట్ బస్సు పాస్', 'తెలంగాణ ప్రభుత్వ ఉద్యోగులు & అక్రెడిటెడ్ జర్నలిస్టులు', 'శాఖ / I&PR ధృవీకరణతో ప్రత్యేక రాయితీ పాసులు'],
          ['దివ్యాంగుల (Divyang) బస్సు పాస్', '≥40% వైకల్యం (SADAREM సర్టిఫికెట్ తప్పనిసరి)', 'భారీ రాయితీ పాస్ & అర్హులకు సహాయకుడి రాయితీ']
        ]
      }
    },
    eligibility: {
      en: [
        'Free School Student Passes: Girls up to Class 10 (under age 18) and boys under age 12 (up to Class 7) qualify for Free Student Bus Passes via their registered school.',
        'Subsidised College & Route Passes: Boys in Class 8–10 and Intermediate, Degree, Diploma, Engineering, and PG students get heavily subsidised Route or General Passes (institution must be on tgsrtcpass.com).',
        'Commuter & Metro Deluxe Passes: Men commuters—and women using Metro Deluxe or AC services excluded from Mahalakshmi—save heavily with monthly Ordinary, Metro Express, Metro Deluxe, or AC passes.',
        'Special Concessional Categories: Telangana State Government NGOs, I&PR Accredited Journalists, Freedom Fighters, and Persons with Disabilities (holding a valid Telangana SADAREM certificate with ≥40% disability) get dedicated concessional passes.',
        'Easy Monthly Renewal Without Re-Applying: Once your laminated TGSRTC Bus Pass ID card is issued at a counter, you can renew your monthly/quarterly ticket coupon every month directly at any TGSRTC pass counter using your existing ID number.'
      ],
      te: [
        'ఉచిత స్కూల్ విద్యార్థి పాసులు: 10వ తరగతి వరకు చదివే బాలికలు (18 ఏళ్ల లోపు) & 12 ఏళ్ల లోపు బాలురు (7వ తరగతి వరకు) తమ నమోదిత స్కూల్ ద్వారా ఉచిత బస్సు పాస్‌కు అర్హులు.',
        'రాయితీ కాలేజీ & రూట్ పాసులు: 8–10 తరగతుల బాలురు, ఇంటర్, డిగ్రీ, డిప్లొమా, ఇంజనీరింగ్ & PG విద్యార్థులకు భారీ రాయితీతో రూట్/జనరల్ పాసులు లభిస్తాయి (కాలేజీ పోర్టల్‌లో నమోదై ఉండాలి).',
        'నెలవారీ కమ్యూటర్ & మెట్రో డీలక్స్ పాసులు: రోజువారీ ఆఫీస్/ఉద్యోగ ప్రయాణికులు మరియు మహాలక్ష్మి పరిధిలో లేని మెట్రో డీలక్స్/AC బస్సుల్లో వెళ్లేవారు నెలవారీ కమ్యూటర్ పాసులతో ప్రయాణ ఖర్చు గణనీయంగా ఆదా చేసుకోవచ్చు.',
        'ప్రత్యేక రాయితీ పాసులు: తెలంగాణ ప్రభుత్వ NGO ఉద్యోగులు, I&PR గుర్తింపు గల జర్నలిస్టులు మరియు ≥40% SADAREM సర్టిఫికెట్ ఉన్న దివ్యాంగులకు ప్రత్యేక రాయితీ పాసులు అందుబాటులో ఉన్నాయి.',
        'సులభమైన నెలవారీ రెన్యువల్: ఒకసారి కౌంటర్‌లో TGSRTC లామినేటెడ్ బస్సు పాస్ ID కార్డు తీసుకున్నాక, ప్రతి నెలా మళ్లీ దరఖాస్తు చేయకుండానే ఏ బస్సు పాస్ కౌంటర్‌లోనైనా మీ ID నంబర్‌తో కూపన్ రెన్యువల్ చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Open the official TGSRTC Bus Pass portal (tgsrtcpass.com) and select your category—Student (Greater Hyderabad or District), General Commuter, NGO, Journalist, or Physically Handicapped (Divyang).',
        'Fill in your personal details, Aadhaar number, residential address, and upload a recent clear passport-size photograph (students must select their registered School/College code and upload bonafide/SSC details).',
        'For Student Passes: Wait for online verification by your School Headmaster or College Principal (or download the form for manual institution stamp if required). For Divyang passes, enter your SADAREM ID.',
        'Select your nearest TGSRTC Bus Pass Counter (e.g., Rathifile, Secunderabad, Koti, Mehdipatnam, KPHB, Uppal, LB Nagar, or District Bus Stand) and pay the applicable ID + pass fee online or at the counter.',
        'Visit your chosen TGSRTC Bus Pass Counter with your printed Application Receipt and original Aadhaar/ID to collect your laminated Bus Pass ID Card and monthly ticket coupon.'
      ],
      te: [
        'అధికారిక TGSRTC పాస్ పోర్టల్ (tgsrtcpass.com) ఓపెన్ చేసి మీ విభాగాన్ని (విద్యార్థి — గ్రేటర్ హైదరాబాద్/జిల్లా, జనరల్ కమ్యూటర్, NGO, జర్నలిస్ట్ లేదా దివ్యాంగ) ఎంచుకోండి.',
        'మీ వ్యక్తిగత వివరాలు, ఆధార్ నంబర్, చిరునామా నమోదు చేసి తాజా పాస్‌పోర్ట్ ఫోటో అప్‌లోడ్ చేయండి (విద్యార్థులు తమ స్కూల్/కాలేజీ కోడ్ & SSC/బోనఫైడ్ వివరాలు ఇవ్వాలి).',
        'విద్యార్థి పాసులకు మీ స్కూల్ హెడ్‌మాస్టర్ / కాలేజీ ప్రిన్సిపాల్ ఆన్‌లైన్ ధృవీకరణ పూర్తి చేయాలి; దివ్యాంగుల పాసులకు SADAREM ID నమోదు చేయాలి.',
        'మీకు సమీపంలోని TGSRTC బస్సు పాస్ కౌంటర్‌ను (రెతిఫైల్, కోఠి, మెహిదీపట్నం, KPHB, ఉప్పల్, LB నగర్ లేదా జిల్లా బస్టాండ్) ఎంచుకుని ఫీజు చెల్లించండి.',
        'ప్రింట్ రసీదు & ఒరిజినల్ ఆధార్/ID తో ఎంచుకున్న కౌంటర్‌కు వెళ్లి మీ లామినేటెడ్ బస్సు పాస్ ID కార్డు & నెలవారీ కూపన్ తీసుకోండి.'
      ]
    },
    tips: {
      en: 'Always carry BOTH your laminated TGSRTC Photo ID Card AND the current month’s valid ticket coupon together while travelling—showing only the ID card without an active monthly coupon attracts a ticketless-travel penalty.',
      te: 'బస్సులో ప్రయాణించేటప్పుడు లామినేటెడ్ TGSRTC ఫోటో ID కార్డుతో పాటు ఆ నెల చెల్లుబాటు అయ్యే టికెట్ కూపన్ రెండూ తప్పనిసరిగా దగ్గర ఉంచుకోండి—కూపన్ లేకుండా కేవలం ID కార్డు చూపితే జరిమానా పడుతుంది.'
    },
    officialLinks: [
      { label: 'TGSRTC Online Bus Pass Portal — Apply & Renew Passes', url: 'https://tgsrtcpass.com' },
      { label: 'TGSRTC Official Website — Pass Tariffs & Counter Locations', url: 'https://www.tgsrtc.telangana.gov.in' }
    ],
    related: ['tgsrtc-free-bus', 'hyderabad-metro', 'road-damage-tracsha']
  }
];

export const ATOMIC_TRANSPORT_SOURCES = {
  'rta-driving-licence': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & Central Motor Vehicles Rules, 1989', te: 'మోటారు వాహనాల చట్టం, 1988 & కేంద్ర మోటారు వాహన నిబంధనలు, 1989' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 9 (Grant of Permanent DL) & CMVR Rule 15 (Driving Test)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 9 (పర్మనెంట్ DL జారీ) & CMVR రూల్ 15 (డ్రైవింగ్ పరీక్ష)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Section 9 Permanent DL grant conditions, 30-day LLR wait rule, Rule 15 driving competence test, and 7-day re-test gap.', te: 'సెక్షన్ 9 పర్మనెంట్ DL జారీ షరతులు, 30 రోజుల LLR గడువు, రూల్ 15 డ్రైవింగ్ పరీక్ష & 7 రోజుల రీ-టెస్ట్ నియమం చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'Sarathi Parivahan — Telangana Permanent DL & Automated Track Slot', te: 'సారథి పరివాహన్ — తెలంగాణ పర్మనెంట్ DL & ట్రాక్ టెస్ట్ స్లాట్' },
      url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do',
      verify: { en: 'Apply for a new Permanent DL between Day 30 and Day 180 of your LLR, pay ₹200 + ₹300/class fees, and book your RTA track slot.', te: 'LLR 30–180 రోజుల మధ్య పర్మనెంట్ DL దరఖాస్తు, ఫీజు చెల్లింపు & RTA ట్రాక్ స్లాట్ బుకింగ్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — RTA Automated Tracks & m-Wallet', te: 'తెలంగాణ రవాణా శాఖ — RTA ఆటోమేటెడ్ ట్రాక్‌లు & m-Wallet' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify Telangana RTA automated 8-track/H-track test centres, smart-card dispatch status, and RTA m-Wallet digital DL rules.', te: 'తెలంగాణ RTA ఆటోమేటెడ్ ట్రాక్ కేంద్రాలు, స్మార్ట్ కార్డు స్థితి & RTA m-Wallet వివరాలు చూడండి.' }
    }
  ],
  'dl-renewal-address-duplicate': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & Central Motor Vehicles Rules, 1989', te: 'మోటారు వాహనాల చట్టం, 1988 & కేంద్ర మోటారు వాహన నిబంధనలు, 1989' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 14–15 (DL Validity & Renewal) & CMVR Rules 18, 26', te: 'చట్టం నం. 59/1988 · సెక్షన్ 14–15 (DL కాలపరిమితి & రెన్యువల్) & CMVR రూల్స్ 18, 26' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify age-based DL validity slabs (Sec. 14), 1-year renewal window, Form 1A (40+), >1-year late re-test (Sec. 15), and Duplicate DL (Rule 26).', te: 'వయస్సు ఆధారిత DL కాలపరిమితి (సెక్షన్ 14), ఏడాది రెన్యువల్ గడువు, ఫారమ్ 1A (40+), ఆలస్య రీ-టెస్ట్ (సెక్షన్ 15) & డూప్లికేట్ DL చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'Sarathi Parivahan — Telangana DL Renewal, Duplicate DL & Address Change', te: 'సారథి పరివాహన్ — తెలంగాణ DL రెన్యువల్, డూప్లికేట్ & చిరునామా మార్పు' },
      url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do',
      verify: { en: 'Submit online DL renewal (with Form 1A for age 40+), Duplicate DL, and Address/Name change applications under Telangana DL Services.', te: 'DL రెన్యువల్ (40+ కు ఫారమ్ 1A), డూప్లికేట్ DL & చిరునామా మార్పు కోసం నేరుగా దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'MeeSeva Telangana — Police Lost Document Report (For Lost DL)', te: 'మీసేవ తెలంగాణ — పోయిన DL కోసం లాస్ట్ డాక్యుమెంట్ రిపోర్ట్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain an official Lost Document Report required before applying for a Duplicate Driving Licence on Sarathi.', te: 'డూప్లికేట్ DL దరఖాస్తుకు ముందు అధికారిక లాస్ట్ డాక్యుమెంట్ రిపోర్ట్ ఇక్కడ పొందండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — DL Validity & Medical Form 1A Rules', te: 'తెలంగాణ రవాణా శాఖ — DL కాలపరిమితి & మెడికల్ ఫారమ్ 1A నియమాలు' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Check age-wise DL renewal validity slabs, late renewal penalties (>1 year re-test), and RTA office jurisdictions.', te: 'వయస్సు వారీ DL రెన్యువల్ గడువు, ఆలస్యపు జరిమానాలు & RTA పరిధులు తనిఖీ చేయండి.' }
    }
  ],
  'international-driving-permit-idp': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & CMVR 1989 (International Driving Permit — Form 4A)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR 1989 (ఇంటర్నేషనల్ డ్రైవింగ్ పర్మిట్ — ఫారమ్ 4A)' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 9 & CMVR Rule 14(2) / Form 4A & Rule 32 (₹1,000 Fee)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 9 & CMVR రూల్ 14(2) / ఫారమ్ 4A & రూల్ 32 (₹1,000 ఫీజు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Form 4A International Driving Permit issuance under CMVR Rule 14(2), ₹1,000 statutory fee (Rule 32), and 1-year validity cap.', te: 'CMVR రూల్ 14(2) కింద ఫారమ్ 4A IDP జారీ, రూల్ 32 ₹1,000 అధికారిక ఫీజు & ఏడాది కాలపరిమితి నిబంధనలు చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'Sarathi Parivahan — Apply for International Driving Permit (Form 4A)', te: 'సారథి పరివాహన్ — ఇంటర్నేషనల్ డ్రైవింగ్ పర్మిట్ (ఫారమ్ 4A) దరఖాస్తు' },
      url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do',
      verify: { en: 'Apply online for Form 4A IDP (₹1,000 fee, 1-year validity) using your active Telangana Permanent DL, Passport, and Visa/ticket.', te: 'చెల్లుబాటు అయ్యే తెలంగాణ DL, పాస్‌పోర్ట్ & వీసాతో ₹1,000 ఫీజు చెల్లించి ఫారమ్ 4A IDP దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — RTA IDP Verification & Issue', te: 'తెలంగాణ రవాణా శాఖ — RTA IDP పరిశీలన & జారీ వివరాలు' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify Telangana RTA office timings, document verification norms, and IDP dispatch guidelines before international travel.', te: 'విదేశీ ప్రయాణానికి ముందు RTA IDP డాక్యుమెంట్ పరిశీలన & జారీ నిబంధనలు చూడండి.' }
    }
  ],
  'new-vehicle-rc-renewal': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & Central Motor Vehicles Rules, 1989 (RC & 15-Yr Renewal)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR 1989 (కొత్త RC & 15 ఏళ్ల రెన్యువల్)' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 39–41, 43 (RC/TR) & CMVR Rules 47, 50 (HSRP), 52 (Form 25)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 39–41, 43 (RC/TR) & CMVR రూల్స్ 47, 50 (HSRP), 52 (ఫారమ్ 25)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify mandatory RC registration (Sec. 39–41), 15-year private RC validity & Form 25 renewal (Rule 52), HSRP fitment (Rule 50), and RVSF rules.', te: 'తప్పనిసరి RC నమోదు (సెక్షన్ 39–41), 15 ఏళ్ల కాలపరిమితి & ఫారమ్ 25 రెన్యువల్ (రూల్ 52), HSRP & స్క్రాపింగ్ నియమాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — Life Tax Slabs, New PR & Green Tax', te: 'తెలంగాణ రవాణా శాఖ — లైఫ్ ట్యాక్స్ శ్లాబులు, కొత్త PR & గ్రీన్ ట్యాక్స్' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Check official Telangana 2W/4W Life Tax rates, +2% second-vehicle tax rule, Dealer TR-to-PR procedure, and 15-year Green Tax norms.', te: 'తెలంగాణ 2W/4W లైఫ్ ట్యాక్స్ శ్లాబులు, 2వ వాహన పన్ను, TR నుండి PR & గ్రీన్ ట్యాక్స్ వివరాలు చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — 15-Year RC Fitness Renewal (Form 25) & Vehicle Record', te: 'వాహన్ పరివాహన్ — 15 ఏళ్ల RC రెన్యువల్ (ఫారమ్ 25) & వాహన రికార్డు' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Submit Form 25 for 15-year private vehicle RC renewal, check registration validity, and pay statutory renewal fees online.', te: '15 ఏళ్ల ప్రైవేట్ వాహన RC రెన్యువల్ (ఫారమ్ 25) & ఫీజు చెల్లింపు ఇక్కడ పూర్తి చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police E-Challan Public View — Pre-Renewal Clearance', te: 'తెలంగాణ పోలీస్ ఈ-చలాన్ — రెన్యువల్ ముందస్తు తనిఖీ' },
      url: 'https://echallan.tspolice.gov.in/publicview/',
      verify: { en: 'Ensure zero pending traffic e-challans before applying for 15-year RC fitness renewal.', te: '15 ఏళ్ల RC రెన్యువల్‌కు ముందు పెండింగ్ ఈ-చలాన్లు లేవని ఇక్కడ సరిచూసుకోండి.' }
    }
  ],
  'vehicle-rc-transfer': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & CMVR 1989 (Ownership Transfer — Forms 29 & 30)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR 1989 (యాజమాన్య బదిలీ — ఫారమ్ 29 & 30)' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 50 (Transfer of Ownership) & CMVR Rule 55 (Forms 29 & 30)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 50 (యాజమాన్య బదిలీ) & CMVR రూల్ 55 (ఫారమ్ 29 & 30)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Section 50 transfer deadlines (14 days same-state / 45 days inter-state), Rule 55 Form 29 & 30 filing, and seller legal liability.', te: 'సెక్షన్ 50 బదిలీ గడువులు (14/45 రోజులు), రూల్ 55 ఫారమ్ 29 & 30 దాఖలు & అమ్మకందారు చట్టపరమైన బాధ్యత చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — Telangana Ownership Transfer (Forms 29 & 30)', te: 'వాహన్ పరివాహన్ — తెలంగాణ యాజమాన్య బదిలీ (ఫారమ్ 29 & 30)' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Initiate buyer-seller RC transfer online via Aadhaar OTP, upload Forms 29 & 30, pay statutory fees, and track Smart Card RC dispatch.', te: 'ఫారమ్ 29 & 30 అప్‌లోడ్ చేసి ఆధార్ OTP తో పాత వాహన RC బదిలీ దరఖాస్తు పూర్తి చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police E-Challan Public View — Pre-Sale Fine Check', te: 'తెలంగాణ పోలీస్ ఈ-చలాన్ — కొనుగోలుకు ముందు చలాన్ తనిఖీ' },
      url: 'https://echallan.tspolice.gov.in/publicview/',
      verify: { en: 'Mandatory check to clear all pending Telangana traffic fines before transferring a used vehicle’s RC.', te: 'పాత వాహన RC బదిలీకి ముందు పెండింగ్ ట్రాఫిక్ చలాన్లను ఇక్కడ తనిఖీ చేసి చెల్లించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — RTA Transfer & Biometric Guidelines', te: 'తెలంగాణ రవాణా శాఖ — RTA యాజమాన్య బదిలీ నిబంధనలు' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify 14-day/45-day statutory transfer timelines, RTA slot rules, and Smart Card RC tracking.', te: '14/45 రోజుల బదిలీ గడువు & RTA బయోమెట్రిక్ నిబంధనలు పరిశీలించండి.' }
    }
  ],
  'vehicle-hypothecation-removal': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & CMVR 1989 (Hypothecation Termination — Form 35)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR 1989 (హైపోథికేషన్ తొలగింపు — ఫారమ్ 35)' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 51(3) (Loan Termination) & CMVR Rule 61 (Form 35)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 51(3) (లోన్ తొలగింపు) & CMVR రూల్ 61 (ఫారమ్ 35)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Section 51(3) cancellation of hypothecation endorsement on RC and Rule 61 Form 35 + financier NOC requirements.', te: 'సెక్షన్ 51(3) ప్రకారం RC పై హైపోథికేషన్ తొలగింపు & రూల్ 61 ఫారమ్ 35 + బ్యాంకు NOC నిబంధనలు పరిశీలించండి.' }
    },
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — Telangana Hypothecation Termination (Form 35)', te: 'వాహన్ పరివాహన్ — తెలంగాణ హైపోథికేషన్ తొలగింపు (ఫారమ్ 35)' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Apply online for Hypothecation Termination with Bank NOC & Form 35, pay HP removal + Smart Card fees, and check digital bank NOC status.', te: 'బ్యాంకు NOC & ఫారమ్ 35 తో ఆన్‌లైన్‌లో హైపోథికేషన్ తొలగింపు & కొత్త స్మార్ట్ కార్డు కోసం దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — Loan Closure & Clean RC Re-Issue', te: 'తెలంగాణ రవాణా శాఖ — లోన్ క్లోజర్ & కొత్త RC జారీ' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify the 90-day Bank NOC validity rule, RTA counter submission requirements, and RTA m-Wallet update.', te: '90 రోజుల బ్యాంకు NOC గడువు & RTA కౌంటర్ పరిశీలన నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police E-Challan Public View — Zero-Dues Check', te: 'తెలంగాణ పోలీస్ ఈ-చలాన్ — పెండింగ్ చలాన్ల తనిఖీ' },
      url: 'https://echallan.tspolice.gov.in/publicview/',
      verify: { en: 'Clear any unpaid traffic e-challans before submitting Form 35 HP Termination.', te: 'ఫారమ్ 35 సమర్పించే ముందు పెండింగ్ చలాన్లు ₹0 ఉన్నాయని నిర్ధారించుకోండి.' }
    }
  ],
  'vehicle-interstate-noc': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & CMVR 1989 (Inter-State Transfer & NOC — Form 28)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR 1989 (అంతర్రాష్ట్ర బదిలీ & NOC — ఫారమ్ 28)' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 47 (12-Mo Rule), Sec. 48 (NOC) & CMVR Rules 54, 58 (Forms 27, 28)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 47 (12 నెలల నియమం), సెక్షన్ 48 (NOC) & రూల్స్ 54, 58 (ఫారమ్ 27, 28)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Section 47 mandatory re-registration after 12 months in another state, Section 48 Form 28 NOC, and Form 27 new mark assignment.', te: 'ఇతర రాష్ట్రంలో 12 నెలలు దాటితే సెక్షన్ 47 రీ-రిజిస్ట్రేషన్, సెక్షన్ 48 ఫారమ్ 28 NOC & ఫారమ్ 27 కొత్త నంబర్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — Inter-State NOC (Form 28) & Re-Registration', te: 'వాహన్ పరివాహన్ — అంతర్రాష్ట్ర NOC (ఫారమ్ 28) & రీ-రిజిస్ట్రేషన్' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Apply online for Form 28 Inter-State Transfer NOC, track NCRB clearance, or initiate incoming vehicle re-registration.', te: 'ఫారమ్ 28 అంతర్రాష్ట్ర NOC దరఖాస్తు, NCRB క్లియరెన్స్ & రీ-రిజిస్ట్రేషన్ సేవలు ఇక్కడ పొందండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — Other-State Pro-Rata Life Tax & TG PR', te: 'తెలంగాణ రవాణా శాఖ — ఇతర రాష్ట్ర వాహన ప్రో-రేటా లైఫ్ ట్యాక్స్ & TG PR' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify Section 47 MV Act 12-month rules, age-based Telangana pro-rata Life Tax tables, and Form 27 TG re-registration steps.', te: 'సెక్షన్ 47 12-నెలల నియమం, తెలంగాణ ప్రో-రేటా లైఫ్ ట్యాక్స్ & TG రీ-రిజిస్ట్రేషన్ వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police E-Challan Public View — Clearance Before NOC', te: 'తెలంగాణ పోలీస్ ఈ-చలాన్ — NOC ముందస్తు క్లియరెన్స్' },
      url: 'https://echallan.tspolice.gov.in/publicview/',
      verify: { en: 'All Telangana traffic e-challans must be paid in full before an Inter-State NOC can be approved.', te: 'అంతర్రాష్ట్ర NOC ఆమోదం కోసం తెలంగాణ ట్రాఫిక్ చలాన్లన్నీ పూర్తిగా చెల్లించి ఉండాలి.' }
    }
  ],
  'duplicate-rc-certificate': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & CMVR 1989 (Duplicate RC — Form 26)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR 1989 (డూప్లికేట్ RC — ఫారమ్ 26)' },
      citation: { en: 'Act No. 59 of 1988 · Sec. 41(14) & CMVR Rule 53 (Form 26 Duplicate RC)', te: 'చట్టం నం. 59/1988 · సెక్షన్ 41(14) & CMVR రూల్ 53 (ఫారమ్ 26 డూప్లికేట్ RC)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Section 41(14) and Rule 53 procedure for replacing a lost, stolen, or damaged RC via Form 26, police report, and financier NOC.', te: 'పోయిన లేదా పాడైన RC స్థానంలో సెక్షన్ 41(14) & రూల్ 53 ప్రకారం ఫారమ్ 26, పోలీస్ రిపోర్ట్ & బ్యాంకు NOC నిబంధనలు చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — Telangana Duplicate RC Application (Form 26)', te: 'వాహన్ పరివాహన్ — తెలంగాణ డూప్లికేట్ RC దరఖాస్తు (ఫారమ్ 26)' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Apply online for a Duplicate RC (lost, stolen, or damaged), upload Form 26 & Lost Report, and pay Smart Card re-issue fees.', te: 'పోయిన లేదా పాడైన RC కోసం ఫారమ్ 26 & లాస్ట్ రిపోర్ట్‌తో ఆన్‌లైన్‌లో డూప్లికేట్ RC దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'MeeSeva Telangana — Police Lost Document Report (e-Lost)', te: 'మీసేవ తెలంగాణ — పోయిన RC కోసం పోలీస్ లాస్ట్ రిపోర్ట్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'File and download the mandatory Lost Document Report for a missing or stolen RC before applying on Vahan.', te: 'వాహన్‌లో దరఖాస్తు చేసే ముందు పోయిన RC కోసం తప్పనిసరి లాస్ట్ రిపోర్ట్ ఇక్కడ పొందండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department — RTA m-Wallet Instant Digital RC', te: 'తెలంగాణ రవాణా శాఖ — RTA m-Wallet తక్షణ డిజిటల్ RC' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Access your legally valid digital RC on RTA m-Wallet while waiting for the duplicate physical Smart Card by Speed Post.', te: 'కొత్త స్మార్ట్ కార్డు వచ్చేలోపు RTA m-Wallet లో చట్టబద్ధమైన డిజిటల్ RC వివరాలు పొందండి.' }
    }
  ],
  'tgsrtc-free-bus': [
    {
      type: 'act',
      title: { en: 'Telangana Transport Dept. Mahalakshmi Free Bus G.O.s (GOIR)', te: 'తెలంగాణ రవాణా శాఖ మహాలక్ష్మి ఉచిత బస్సు G.O.లు (GOIR)' },
      citation: { en: 'Telangana Transport, R&B Dept. Mahalakshmi Scheme G.O.s · Zero-Ticket Rules', te: 'తెలంగాణ రవాణా, R&B శాఖ మహాలక్ష్మి పథకం G.O.లు · జీరో-టికెట్ నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana Transport Dept. Mahalakshmi G.O.s covering eligible TGSRTC buses, Telangana photo ID norms, and ₹0 Zero-Ticket reimbursement.', te: 'GOIR లో తెలంగాణ రవాణా శాఖ మహాలక్ష్మి G.O.లు, అర్హత గల బస్సులు, తెలంగాణ ID & ₹0 జీరో-టికెట్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Road Transport Corporations Act, 1950 (TGSRTC Statutory Framework)', te: 'రోడ్ ట్రాన్స్‌పోర్ట్ కార్పొరేషన్స్ చట్టం, 1950 (TGSRTC చట్టబద్ధ చట్రం)' },
      citation: { en: 'Central Act No. 64 of 1950 · Sec. 19 & 34 (State Transport Corporation Operations)', te: 'కేంద్ర చట్టం నం. 64/1950 · సెక్షన్ 19 & 34 (రాష్ట్ర రోడ్డు రవాణా సంస్థ సేవలు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Road+Transport+Corporations+Act+1950',
      verify: { en: 'Verify statutory authority under Sections 19 and 34 governing TGSRTC public bus services and State Government policy directives.', te: 'TGSRTC ప్రజా బస్సు సేవలు & రాష్ట్ర ప్రభుత్వ విధాన ఆదేశాలను నియంత్రించే సెక్షన్ 19, 34 అధికారాలను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSRTC Official Portal — Mahalakshmi Free Bus Travel Guidelines', te: 'TGSRTC అధికారిక పోర్టల్ — మహాలక్ష్మి ఉచిత బస్సు ప్రయాణ నిబంధనలు' },
      url: 'https://www.tgsrtc.telangana.gov.in',
      verify: { en: 'Verify eligible buses (Palle Velugu, Express, City Ordinary, Metro Express), Telangana ID rules, zero-tickets, and helpline 040-69440000.', te: 'అర్హత గల బస్సులు, ఒరిజినల్ తెలంగాణ ID ప్రూఫ్‌లు, జీరో-టికెట్ నియమాలు & 040-69440000 హెల్ప్‌లైన్ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSRTC Online Bus Pass Portal (For Non-Free Metro Deluxe / AC Services)', te: 'TGSRTC ఆన్‌లైన్ బస్సు పాస్ పోర్టల్ (మెట్రో డీలక్స్ / AC పాసులకు)' },
      url: 'https://tgsrtcpass.com',
      verify: { en: 'Apply for monthly passes if you travel regularly on excluded services like Metro Deluxe or Metro Luxury AC.', te: 'మహాలక్ష్మి పరిధిలో లేని మెట్రో డీలక్స్ లేదా AC బస్సుల నెలవారీ పాసుల కోసం ఇక్కడ దరఖాస్తు చేయండి.' }
    }
  ],
  'tgsrtc-student-commuter-passes': [
    {
      type: 'act',
      title: { en: 'Road Transport Corporations Act, 1950 & TGSRTC Pass Concession Rules', te: 'రోడ్ ట్రాన్స్‌పోర్ట్ కార్పొరేషన్స్ చట్టం, 1950 & TGSRTC పాస్ రాయితీ నిబంధనలు' },
      citation: { en: 'Central Act No. 64 of 1950 · Sec. 19 & 45 (Bus Pass Tariffs & Concessions)', te: 'కేంద్ర చట్టం నం. 64/1950 · సెక్షన్ 19 & 45 (బస్సు పాస్ ఛార్జీలు & రాయితీలు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Road+Transport+Corporations+Act+1950',
      verify: { en: 'Verify statutory powers of TGSRTC (Sec. 19 & 45) to issue student, commuter, NGO, journalist, and Divyang concessional bus passes.', te: 'విద్యార్థి, కమ్యూటర్, NGO, జర్నలిస్ట్ & దివ్యాంగ రాయితీ బస్సు పాసుల జారీపై TGSRTC అధికారాలను (సెక్షన్ 19 & 45) చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Telangana Transport Dept. G.O.s — Free School & Divyang Pass Subsidies', te: 'తెలంగాణ రవాణా శాఖ G.O.లు — ఉచిత స్కూల్ & దివ్యాంగ పాస్ రాయితీలు' },
      citation: { en: 'Telangana Transport, R&B Dept. G.O.s on GOIR · Student & Concessional Pass Orders', te: 'GOIR లో తెలంగాణ రవాణా, R&B శాఖ G.O.లు · విద్యార్థి & రాయితీ పాస్ ఉత్తర్వులు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana Government Orders authorizing free school passes, subsidised college passes, and SADAREM Divyang travel concessions.', te: 'ఉచిత స్కూల్ పాసులు, రాయితీ కాలేజీ పాసులు & SADAREM దివ్యాంగ ప్రయాణ రాయితీలపై ప్రభుత్వ G.O.లను పరిశీలించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSRTC Online Bus Pass Portal — Student, General, NGO & Divyang Passes', te: 'TGSRTC ఆన్‌లైన్ బస్సు పాస్ పోర్టల్ — విద్యార్థి, కమ్యూటర్, NGO & దివ్యాంగ పాసులు' },
      url: 'https://tgsrtcpass.com',
      verify: { en: 'Apply online for Free School passes, subsidised College passes, monthly Commuter/Metro Deluxe passes, and select your pass counter.', te: 'ఉచిత స్కూల్ పాసులు, కాలేజీ విద్యార్థి పాసులు, నెలవారీ కమ్యూటర్/మెట్రో డీలక్స్ పాసులు & కౌంటర్ ఎంపిక కోసం నేరుగా దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSRTC Official Website — Pass Tariffs, Eligibility & Bus Pass Counters', te: 'TGSRTC అధికారిక వెబ్‌సైట్ — పాస్ ఛార్జీలు, అర్హత & కౌంటర్ వివరాలు' },
      url: 'https://www.tgsrtc.telangana.gov.in',
      verify: { en: 'Check updated Greater Hyderabad & District monthly pass fares, Divyang SADAREM concessions, and counter working hours.', te: 'గ్రేటర్ హైదరాబాద్ & జిల్లా బస్సు పాస్ ధరలు, దివ్యాంగ రాయితీలు & కౌంటర్ సమయాలు తనిఖీ చేయండి.' }
    }
  ]
};
