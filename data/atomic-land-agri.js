// Atomic Single-Requirement Guides — Land Records, IGRS Deeds, Farming, Tribal & Livestock (18 Pages)
// Note: bhu-bharati-land-records and rythu-bima-insurance remain in their existing modules (not duplicated here).

export const ATOMIC_LAND_AGRI_GUIDES = [
  // =========================================================================
  // SUBCATEGORY 1: land-records-deeds (8 Atomic Guides)
  // =========================================================================
  {
    id: 'igrs-sale-deed-registration',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'Property Sale Deed Registration (7.5% Stamp Duty & IGRS Slot)',
      te: 'ఆస్తి సేల్ డీడ్ రిజిస్ట్రేషన్ (7.5% స్టాంప్ డ్యూటీ & IGRS స్లాట్)'
    },
    summary: {
      en: 'Register a non-agricultural plot, flat, or house sale deed in Telangana at 7.5% total duty. Covers Urban vs Rural fee splits, IFMIS e-Challan, IGRS slot booking, and auto-mutation.',
      te: 'తెలంగాణలో ప్లాట్, ఫ్లాట్ లేదా ఇంటి సేల్ డీడ్‌ను మొత్తం 7.5% సుంకంతో రిజిస్టర్ చేసే విధానం. పట్టణ/గ్రామీణ ఫీజులు, IFMIS ఇ-చలాన్, IGRS స్లాట్ & ఆటో-మ్యుటేషన్ వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Total Duty & Fee', value: '7.5% (Urban & Rural — Sale or Market Value, whichever is higher)' },
        { label: 'Urban Split', value: '5.5% Stamp + 1.5% Transfer Duty + 0.5% Reg Fee' },
        { label: 'Rural Split', value: '5.5% Stamp Duty + 2.0% Registration Fee' },
        { label: 'Payment & Slot', value: 'IFMIS Cyber Treasury e-Challan & IGRS Portal' }
      ],
      te: [
        { label: 'మొత్తం సుంకం', value: '7.5% (పట్టణ & గ్రామీణ — అమ్మకపు లేదా మార్కెట్ విలువలో ఏది ఎక్కువైతే దానిపై)' },
        { label: 'పట్టణ విభజన', value: '5.5% స్టాంప్ + 1.5% బదిలీ సుంకం + 0.5% రిజిస్ట్రేషన్' },
        { label: 'గ్రామీణ విభజన', value: '5.5% స్టాంప్ డ్యూటీ + 2.0% రిజిస్ట్రేషన్ ఫీజు' },
        { label: 'చెల్లింపు & స్లాట్', value: 'IFMIS సైబర్ ట్రెజరీ ఇ-చలాన్ & IGRS పోర్టల్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Property Location / Component', 'Duty & Fee Breakdown', 'Basis & Rule'],
        te: ['ఆస్తి ప్రాంతం / అంశం', 'సుంకం & ఫీజు విభజన', 'లెక్కింపు నియమం']
      },
      rows: {
        en: [
          ['Urban (GHMC / Municipal Corp / Municipality)', '5.5% Stamp + 1.5% Transfer Duty + 0.5% Reg Fee', 'Total 7.5% on higher of sale price or IGRS MV'],
          ['Rural (Gram Panchayat — Non-Agri House/Plot)', '5.5% Stamp Duty + 0% Transfer + 2.0% Reg Fee', 'Total 7.5% on higher of sale price or IGRS MV'],
          ['User Charges & Scanning (SRO)', '₹500 – ₹1,000 approx. (per document pages)', 'Paid via IFMIS e-Challan along with stamp duty'],
          ['TDS on Property ≥ ₹50 Lakh (Income Tax)', '1% of Sale Consideration (Form 26QB)', 'Buyer deducts & deposits to PAN of seller']
        ],
        te: [
          ['పట్టణ ప్రాంతం (GHMC / మున్సిపాలిటీ)', '5.5% స్టాంప్ + 1.5% బదిలీ + 0.5% రిజిస్ట్రేషన్', 'మొత్తం 7.5% (అమ్మకపు లేదా IGRS మార్కెట్ విలువపై)'],
          ['గ్రామీణ ప్రాంతం (గ్రామ పంచాయతీ ఇల్లు/ప్లాట్)', '5.5% స్టాంప్ + 0% బదిలీ + 2.0% రిజిస్ట్రేషన్', 'మొత్తం 7.5% (అమ్మకపు లేదా IGRS మార్కెట్ విలువపై)'],
          ['యూజర్ & స్కానింగ్ ఛార్జీలు (SRO)', 'సుమారు ₹500 – ₹1,000 (పేజీలను బట్టి)', 'స్టాంప్ డ్యూటీతో పాటు IFMIS ఇ-చలాన్ ద్వారా'],
          ['₹50 లక్షలు దాటిన ఆస్తిపై TDS', 'అమ్మకపు విలువలో 1% (ఫారమ్ 26QB)', 'కొనుగోలుదారు కట్ చేసి అమ్మకందారు PAN కు జమ చేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Property Type: Covers non-agricultural plots, flats, houses, and commercial units at the local Sub-Registrar Office (SRO). Agricultural land sales go through Bhu Bharati at the Tahsildar office.',
        'Clear Title Proof: Seller must hold complete Link Documents, latest PTIN / House Tax receipt, LRS/HMDA/DTCP approval (where required), and clearance from Section 22A Prohibited Properties.',
        'Mandatory Biometrics: Buyer, seller (or registered GPA holder), and 2 adult witnesses must appear in person at the SRO with original Aadhaar and PAN cards.'
      ],
      te: [
        'ఆస్తి రకం: ప్లాట్లు, ఫ్లాట్లు, ఇళ్లు & వాణిజ్య ఆస్తులు స్థానిక సబ్-రిజిస్ట్రార్ ఆఫీసులో (SRO) రిజిస్టర్ అవుతాయి. వ్యవసాయ భూములు భూ భారతి ద్వారా తహసీల్దార్ కార్యాలయంలో జరుగుతాయి.',
        'స్పష్టమైన హక్కు పత్రాలు: అమ్మకందారు వద్ద పూర్తి లింక్ డాక్యుమెంట్లు, ఆస్తి పన్ను (PTIN) రసీదు, LRS/HMDA/DTCP అనుమతి & సెక్షన్ 22A క్లియరెన్స్ ఉండాలి.',
        'తప్పనిసరి హాజరు: కొనుగోలుదారు, అమ్మకందారు (లేదా రిజిస్టర్డ్ GPA) & ఇద్దరు వయోజన సాక్షులు అసలు ఆధార్, పాన్ కార్డులతో SRO వద్ద బయోమెట్రిక్ ఇవ్వాలి.'
      ]
    },
    steps: {
      en: [
        'Verify official guideline value on IGRS Market Value Lookup, pull a 30-year free EC, and confirm the survey/plot number is NOT on the Section 22A Prohibited list.',
        'Log in to the IGRS Telangana Citizen Portal (registration.telangana.gov.in/auth_login.htm), enter buyer/seller/property schedule & link document details, and auto-calculate exact 7.5% duty.',
        'Pay Stamp Duty, Transfer Duty, and Registration Fee online via IFMIS Cyber Treasury e-Challan (no cash accepted at SRO) and book your preferred SRO appointment slot.',
        'Appear at the SRO with the printed sale deed, e-Challan receipt, original link documents, Aadhaar/PAN, and 2 witnesses for biometric verification, same-day scanning, and auto-mutation trigger to GHMC/CDMA.'
      ],
      te: [
        'IGRS లో అధికారిక మార్కెట్ విలువ, 30 ఏళ్ల ఉచిత EC మరియు సెక్షన్ 22A నిషేధిత జాబితాను ముందుగా తనిఖీ చేయండి.',
        'IGRS సిటిజన్ పోర్టల్‌లో లాగిన్ అయి కొనుగోలుదారు, అమ్మకందారు, ఆస్తి షెడ్యూల్ & లింక్ డాక్యుమెంట్ వివరాలు నమోదు చేసి 7.5% సుంకాన్ని లెక్కించండి.',
        'IFMIS సైబర్ ట్రెజరీ ఇ-చలాన్ ద్వారా ఆన్‌లైన్‌లో ఫీజు చెల్లించి (SRO లో నగదు తీసుకోరు) అపాయింట్‌మెంట్ స్లాట్ బుక్ చేయండి.',
        'అసలు లింక్ డాక్యుమెంట్లు, చలాన్ రసీదు, ఆధార్/పాన్ & ఇద్దరు సాక్షులతో SRO వద్ద బయోమెట్రిక్ పూర్తి చేసి సేల్ డీడ్ & ఆటో-మ్యుటేషన్ పొందండి.'
      ]
    },
    tips: {
      en: 'Cross-check your PTIN / Municipal Assessment Number in the Sale Deed draft before signing so GHMC/CDMA auto-mutation transfers property tax into your name seamlessly without a separate fee.',
      te: 'సంతకం చేసే ముందు సేల్ డీడ్ డ్రాఫ్ట్‌లో PTIN / ఇంటి నంబర్ సరిగ్గా ఉందో లేదో తనిఖీ చేస్తే GHMC/CDMA ఆటో-మ్యుటేషన్ సులభంగా పూర్తవుతుంది.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Citizen Login & SRO Slot Booking', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'IGRS — Official Non-Agricultural Market Value Check', url: 'https://registration.telangana.gov.in/TGMV_Client/NonAgri.htm' },
      { label: 'IGRS — Encumbrance Certificate (EC) Direct Search', url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm' },
      { label: 'IGRS — Section 22A Prohibited Properties Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' }
    ],
    related: ['igrs-encumbrance-certified-copy', 'igrs-gift-deed-registration', 'bhu-bharati-land-records']
  },

  {
    id: 'igrs-gift-deed-registration',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'Family Gift / Settlement Deed Registration (2% Concessional Stamp Duty)',
      te: 'కుటుంబ గిఫ్ట్ / సెటిల్‌మెంట్ డీడ్ రిజిస్ట్రేషన్ (2% రాయితీ స్టాంప్ డ్యూటీ)'
    },
    summary: {
      en: 'Transfer property to eligible family members in Telangana at concessional 2% Stamp Duty + 0.5% Registration Fee (vs 7.5% for non-family gifts). Includes the Senior Citizens Act Section 23 safeguard.',
      te: 'తెలంగాణలో కుటుంబ సభ్యులకు ఆస్తి బదిలీ కోసం రాయితీ 2% స్టాంప్ డ్యూటీ + 0.5% రిజిస్ట్రేషన్ ఫీజుతో గిఫ్ట్ డీడ్ (కుటుంబేతరులకు 7.5%). వృద్ధుల చట్టం సెక్షన్ 23 రక్షణ నిబంధన కూడా ఉంది.'
    },
    facts: {
      en: [
        { label: 'Family Gift Stamp Duty', value: '2% Concessional Stamp Duty (on Market Value)' },
        { label: 'Family Reg Fee', value: '0.5% (capped ₹1,000 – ₹10,000 / verify on IGRS)' },
        { label: 'Non-Family Gift Duty', value: '5.5% Stamp + 1.5% Transfer + 0.5% Reg (7.5%)' },
        { label: 'Legal Nature', value: 'Irrevocable once accepted (except Sec 23 clause)' }
      ],
      te: [
        { label: 'కుటుంబ గిఫ్ట్ స్టాంప్ డ్యూటీ', value: '2% రాయితీ స్టాంప్ డ్యూటీ (మార్కెట్ విలువపై)' },
        { label: 'కుటుంబ రిజిస్ట్రేషన్ ఫీజు', value: '0.5% (₹1,000 – ₹10,000 పరిమితి; IGRS లో తనిఖీ)' },
        { label: 'కుటుంబేతర గిఫ్ట్ డ్యూటీ', value: '5.5% స్టాంప్ + 1.5% బదిలీ + 0.5% రిజిస్ట్రేషన్ (7.5%)' },
        { label: 'చట్టపరమైన స్వభావం', value: 'ఒకసారి ఆమోదిస్తే రద్దు కాదు (సెక్షన్ 23 షరతు మినహా)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Gift / Settlement Category', 'Stamp & Transfer Duty', 'Registration Fee & Cap'],
        te: ['గిఫ్ట్ / సెటిల్‌మెంట్ రకం', 'స్టాంప్ & బదిలీ సుంకం', 'రిజిస్ట్రేషన్ ఫీజు & పరిమితి']
      },
      rows: {
        en: [
          ['Gift Settlement in favour of Family Members', '2.0% Stamp Duty (check current IGRS TD rate)', '0.5% (capped ₹1,000–₹10,000 where applicable; verify on IGRS)'],
          ['Gift in favour of Others (Non-Family / Friends)', '5.5% Stamp + 1.5% Transfer Duty (Urban)', '0.5% (Total ~7.5%, similar to Sale Deed)'],
          ['Gift of Agricultural Land to Family (Bhu Bharati)', 'Concessional Family Settlement Rate', 'Processed via Bhu Bharati / Tahsildar SRO slot'],
          ['Income Tax on Family Gift (Sec 56(2)(x))', '₹0 Tax (Exempt for defined relatives)', 'Non-relative gift > ₹50,000 taxable in donee hands']
        ],
        te: [
          ['కుటుంబ సభ్యులకు గిఫ్ట్ సెటిల్‌మెంట్', '2.0% స్టాంప్ డ్యూటీ (IGRS లో ప్రస్తుత రేటు చూడండి)', '0.5% (₹1,000–₹10,000 పరిమితి; IGRS లో నిర్ధారించండి)'],
          ['కుటుంబేతరులకు / స్నేహితులకు గిఫ్ట్', '5.5% స్టాంప్ + 1.5% బదిలీ సుంకం (పట్టణ)', '0.5% (మొత్తం ~7.5%, సేల్ డీడ్ తరహా)'],
          ['కుటుంబానికి వ్యవసాయ భూమి గిఫ్ట్ (భూ భారతి)', 'కుటుంబ సెటిల్‌మెంట్ రాయితీ రేటు', 'భూ భారతి / తహసీల్దార్ SRO స్లాట్ ద్వారా'],
          ['కుటుంబ గిఫ్ట్‌పై ఆదాయపు పన్ను (సెక్షన్ 56)', '₹0 పన్ను (నిర్దిష్ట బంధువులకు మినహాయింపు)', 'ఇతరుల నుండి ₹50,000 మించిన గిఫ్ట్‌పై పన్ను']
        ]
      }
    },
    eligibility: {
      en: [
        'Eligible Family (2% Rate): Father, mother, spouse, brother, sister, son, daughter, grandchild, and predeceased child’s spouse. Carry relationship proof (Aadhaar, Birth/Marriage, or Family Member certificate).',
        'Zero Consideration & Acceptance: Must be executed voluntarily out of natural love and affection with zero payment, and formally accepted by the recipient during the donor’s lifetime.',
        'Senior Citizens Safeguard (Sec 23): A gift deed is irrevocable once registered. Parents gifting to children should add a written maintenance clause so the RDO Tribunal can cancel it if neglected.'
      ],
      te: [
        'అర్హులైన కుటుంబం (2% రేటు): తండ్రి, తల్లి, భార్య/భర్త, సోదరుడు, సోదరి, కుమారుడు, కుమార్తె, మనవడు/మనవరాలు. బంధుత్వ రుజువు (ఆధార్, జనన/వివాహ లేదా ఫ్యామిలీ మెంబర్ పత్రం) అవసరం.',
        'డబ్బు లావాదేవీ లేని ఆమోదం: ఎలాంటి డబ్బు తీసుకోకుండా స్వచ్ఛందంగా ప్రేమాభిమానాలతో ఇవ్వాలి; దాత జీవితకాలంలోనే గ్రహీత ఆమోదించాలి.',
        'వృద్ధుల రక్షణ (సెక్షన్ 23): రిజిస్టర్ అయ్యాక గిఫ్ట్ డీడ్ రద్దు కాదు. తల్లిదండ్రులు పోషణ షరతును డీడ్‌లో స్పష్టంగా రాయిస్తే నిర్లక్ష్యం జరిగినపుడు RDO ట్రిబ్యునల్ ద్వారా రద్దు చేయించవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Look up the official guideline market value on IGRS Market Value Lookup and confirm the exact concessional family gift duty on the IGRS Citizen Portal calculator.',
        'Draft the Gift Settlement Deed clearly stating the blood relationship, property schedule, link document numbers, acceptance by donee, and (for senior citizens) an explicit Section 23 maintenance condition.',
        'Pay the computed Stamp Duty and capped Registration Fee via IFMIS e-Challan and book an SRO appointment slot on IGRS (or Bhu Bharati for agricultural land).',
        'Donor, donee, and 2 witnesses appear at the SRO with original title deeds, relationship proof, and Aadhaar/PAN to complete biometric registration and initiate mutation.'
      ],
      te: [
        'IGRS మార్కెట్ విలువను పరిశీలించి, సిటిజన్ పోర్టల్ కాలిక్యులేటర్‌లో ఖచ్చితమైన కుటుంబ గిఫ్ట్ సుంకాన్ని నిర్ధారించుకోండి.',
        'రక్తసంబంధం, ఆస్తి వివరాలు, లింక్ డాక్యుమెంట్లు & (వృద్ధులైతే) సెక్షన్ 23 పోషణ షరతుతో గిఫ్ట్ డీడ్ సిద్ధం చేయండి.',
        'IFMIS ఇ-చలాన్ ద్వారా స్టాంప్ డ్యూటీ & రిజిస్ట్రేషన్ ఫీజు చెల్లించి IGRS లో (వ్యవసాయ భూమికైతే భూ భారతిలో) స్లాట్ బుక్ చేయండి.',
        'దాత, గ్రహీత & ఇద్దరు సాక్షులు అసలు పత్రాలు, బంధుత్వ రుజువు & ఆధార్/పాన్‌తో SRO వద్ద బయోమెట్రిక్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'If you want to retain full ownership and control over your house during your lifetime and pass it on only after death, choose a Registered Will instead of an irrevocable Gift Deed.',
      te: 'మీ జీవితకాలంలో ఆస్తిపై పూర్తి హక్కు మీ వద్దే ఉండి, తదనంతరం మాత్రమే పిల్లలకు చెందాలంటే గిఫ్ట్ డీడ్ బదులు రిజిస్టర్డ్ వీలునామా ఎంచుకోండి.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Citizen Login & Duty Calculator', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'IGRS — Official Market Value Lookup', url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm' },
      { label: 'India Code — Senior Citizens Act, 2007 (Sec 23 Revocation)', url: 'https://www.indiacode.nic.in/handle/123456789/2033' }
    ],
    related: ['igrs-will-registration', 'igrs-partition-deed-registration', 'senior-citizen-maintenance-tribunal']
  },

  {
    id: 'igrs-partition-deed-registration',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'Family Partition Deed Registration (0.5% Stamp Duty)',
      te: 'కుటుంబ పంపకాల దస్తావేజు (పార్టిషన్ డీడ్) రిజిస్ట్రేషన్ (0.5% స్టాంప్ డ్యూటీ)'
    },
    summary: {
      en: 'Legally divide ancestral or joint family property in Telangana at concessional 0.5% Stamp Duty + 0.5% Registration Fee on separated shares, enabling clean individual titles and mutation.',
      te: 'తెలంగాణలో వారసత్వ లేదా ఉమ్మడి కుటుంబ ఆస్తిని రాయితీ 0.5% స్టాంప్ డ్యూటీ + 0.5% రిజిస్ట్రేషన్ ఫీజుతో విభజించుకొని వ్యక్తిగత హక్కులు & మ్యుటేషన్ పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Family Stamp Duty', value: '0.5% on value of separated share(s)' },
        { label: 'Registration Fee', value: '0.5% (subject to IGRS schedule caps)' },
        { label: 'Non-Family Partition', value: '1%–3% Stamp Duty (for non-family co-owners)' },
        { label: 'Key Benefit', value: 'Clear individual title, loans & Pattadar Passbooks' }
      ],
      te: [
        { label: 'కుటుంబ స్టాంప్ డ్యూటీ', value: 'విభజించిన వాటాల విలువపై 0.5%' },
        { label: 'రిజిస్ట్రేషన్ ఫీజు', value: '0.5% (IGRS షెడ్యూల్ పరిమితులకు లోబడి)' },
        { label: 'కుటుంబేతర పంపకం', value: '1%–3% స్టాంప్ డ్యూటీ (ఇతర సహ-యజమానులకు)' },
        { label: 'ప్రధాన ప్రయోజనం', value: 'స్వతంత్ర హక్కు, బ్యాంకు లోన్లు & విడివిడి పాస్‌బుక్‌లు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Partition Scenario', 'Stamp Duty Rate', 'Registration Fee & Valuation Basis'],
        te: ['పంపకం రకం', 'స్టాంప్ డ్యూటీ రేటు', 'రిజిస్ట్రేషన్ ఫీజు & లెక్కింపు ఆధారం']
      },
      rows: {
        en: [
          ['Partition among Family Members (Coparceners)', '0.5% on separated share(s)', '0.5% (verify exact SRO cap on IGRS portal)'],
          ['Largest Share Exclusion Rule (Indian Stamp Act)', 'Largest single share excluded from duty base', 'Duty applies only on remaining separated shares'],
          ['Partition among Non-Family Co-owners', 'Higher non-family slab (1%–3% per schedule)', '0.5% on separated share value'],
          ['Post-Partition Individual Mutation', 'Bhu Bharati / GHMC / CDMA mutation', 'Generates separate Passbook / PTIN per sharer']
        ],
        te: [
          ['కుటుంబ సభ్యుల మధ్య పంపకం', 'విభజించిన వాటాలపై 0.5%', '0.5% (IGRS పోర్టల్‌లో ప్రస్తుత పరిమితి చూడండి)'],
          ['అతిపెద్ద వాటా మినహాయింపు నియమం', 'ఒక అతిపెద్ద వాటాకు స్టాంప్ డ్యూటీ మినహాయింపు', 'మిగిలిన విభజించిన వాటాలపైనే సుంకం'],
          ['కుటుంబేతర సహ-యజమానుల పంపకం', 'అధిక స్టాంప్ డ్యూటీ శ్లాబ్ (1%–3%)', 'విభజించిన వాటా విలువపై 0.5%'],
          ['పంపకం తర్వాత వ్యక్తిగత మ్యుటేషన్', 'భూ భారతి / GHMC / CDMA మ్యుటేషన్', 'ప్రతి ఒక్కరికి వేర్వేరు పాస్‌బుక్ / PTIN జారీ']
        ]
      }
    },
    eligibility: {
      en: [
        'Consent of All Coparceners: Every co-owner—including daughters, who have equal birthright under the Hindu Succession (Amendment) Act, 2005—must agree and sign the Partition Deed.',
        'Joint Ownership Proof: Pre-existing joint title must be supported by ancestral records, a prior joint sale deed, or a Virasath / Family Member Certificate.',
        'Clear Schedule Boundaries: Each allotted share (Schedule A, B, C) must specify exact area, four-side boundaries, and survey/sub-division or municipal plot/door numbers.'
      ],
      te: [
        'అందరు వారసుల సమ్మతి: హిందూ వారసత్వ సవరణ చట్టం 2005 ప్రకారం కుమార్తెలకు కూడా సమాన హక్కు ఉంది—అందరు సహ-యజమానులు సమ్మతించి సంతకం చేయాలి.',
        'ఉమ్మడి యాజమాన్య రుజువు: పూర్వీకుల దస్తావేజు, పాత ఉమ్మడి సేల్ డీడ్ లేదా విరాసత్ / ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ తప్పనిసరి.',
        'స్పష్టమైన సరిహద్దులు: ప్రతి వాటాకు (షెడ్యూల్ A, B, C) ఖచ్చితమైన కొలతలు, నాలుగు వైపుల సరిహద్దులు & సర్వే / ప్లాట్ నంబర్లు రాయాలి.'
      ]
    },
    steps: {
      en: [
        'Agree on exact physical shares and, for agricultural land, get an F-Line / Tippon measurement sketch so boundaries never conflict later.',
        'Check guideline market value on IGRS Market Value Lookup, log in to IGRS Citizen Portal (or Bhu Bharati for farm land), and calculate 0.5% duty excluding the single largest share.',
        'Pay the Stamp Duty and Registration Fee via IFMIS e-Challan and book an appointment slot with all sharers and 2 independent witnesses.',
        'Complete biometric registration at the SRO/Tahsildar office and apply for individual mutation on Bhu Bharati (separate Pattadar Passbooks) or GHMC/CDMA (separate PTINs).'
      ],
      te: [
        'వాటాల కొలతలపై అంగీకారానికి వచ్చి, వ్యవసాయ భూమికైతే సరిహద్దు వివాదాలు లేకుండా F-Line / టిప్పన్ స్కెచ్ సిద్ధం చేసుకోండి.',
        'IGRS లో మార్కెట్ విలువ చూసి, సిటిజన్ పోర్టల్‌లో (వ్యవసాయ భూమికైతే భూ భారతిలో) అతిపెద్ద వాటా మినహాయించి 0.5% సుంకాన్ని లెక్కించండి.',
        'IFMIS ఇ-చలాన్ ద్వారా ఫీజు చెల్లించి, అందరు భాగస్వాములు & ఇద్దరు సాక్షులతో స్లాట్ బుక్ చేయండి.',
        'SRO / తహసీల్దార్ వద్ద రిజిస్ట్రేషన్ పూర్తి చేసి, వేర్వేరు పాస్‌బుక్‌లు లేదా PTIN ల కోసం మ్యుటేషన్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'An unregistered “Panchayat / Sada Partition Paper” is NOT admissible as proof of title in banks or courts—always register the Partition Deed at 0.5% duty to unlock bank loans and clean resale.',
      te: 'రిజిస్టర్ కాని “సాదా పంపకాల కాగితం” బ్యాంకులు లేదా కోర్టులలో చెల్లదు—కేవలం 0.5% డ్యూటీతో పార్టిషన్ డీడ్ రిజిస్టర్ చేసుకుంటేనే బ్యాంకు లోన్లు & విక్రయ హక్కులు లభిస్తాయి.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Citizen Login & Partition Slot Booking', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'IGRS — Official Market Value Lookup', url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm' },
      { label: 'Bhu Bharati Portal — Agricultural Partition & Mutation', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' }
    ],
    related: ['igrs-gift-deed-registration', 'f-line-land-boundary-survey', 'bhu-bharati-land-records']
  },

  {
    id: 'igrs-will-registration',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'Will Registration & Safe Custody at Sub-Registrar Office',
      te: 'వీలునామా (Will) రిజిస్ట్రేషన్ & సబ్-రిజిస్ట్రార్ సురక్షిత కస్టడీ'
    },
    summary: {
      en: 'Register a Will at any Telangana Sub-Registrar Office for ₹0 Stamp Duty and ₹1,000 registration fee. It is optional, revocable anytime in life, and prevents forgery disputes.',
      te: 'తెలంగాణలో ఏ సబ్-రిజిస్ట్రార్ ఆఫీసులోనైనా ₹0 స్టాంప్ డ్యూటీ & ₹1,000 ఫీజుతో వీలునామా నమోదు చేయవచ్చు. జీవితకాలంలో ఎప్పుడైనా మార్చుకోవచ్చు; నకిలీ వివాదాల నుండి బలమైన రక్షణ.'
    },
    facts: {
      en: [
        { label: 'Stamp Duty', value: '₹0 (Zero Ad-Valorem Stamp Duty)' },
        { label: 'Registration Fee', value: '₹1,000 statutory fee (+ nominal user/scanning charges)' },
        { label: 'Witness Requirement', value: '2 Independent Adult Witnesses (NOT beneficiaries)' },
        { label: 'Revocability', value: 'Revocable or replaceable anytime during lifetime' }
      ],
      te: [
        { label: 'స్టాంప్ డ్యూటీ', value: '₹0 (స్టాంప్ డ్యూటీ పూర్తిగా లేదు)' },
        { label: 'రిజిస్ట్రేషన్ ఫీజు', value: '₹1,000 అధికారిక ఫీజు (+ నామమాత్రపు యూజర్ ఛార్జీలు)' },
        { label: 'సాక్షుల నిబంధన', value: 'ఇద్దరు స్వతంత్ర సాక్షులు (లబ్ధిదారులు కాకూడదు)' },
        { label: 'మార్పు / రద్దు హక్కు', value: 'జీవితకాలంలో ఎప్పుడైనా మార్చవచ్చు లేదా రద్దు చేయవచ్చు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Will Service at SRO', 'Stamp Duty', 'Registration Fee & Key Rule'],
        te: ['SRO వద్ద వీలునామా సేవ', 'స్టాంప్ డ్యూటీ', 'రిజిస్ట్రేషన్ ఫీజు & ముఖ్య నియమం']
      },
      rows: {
        en: [
          ['Registration of New Will (Book-3)', '₹0 (Exempt)', '₹1,000 reg fee + nominal user/scanning fee'],
          ['Sealed Envelope Safe Custody (Sec 42)', '₹0 (Exempt)', 'Deposited with District Registrar in sealed cover'],
          ['Codicil (Amendment) / Cancellation of Will', '₹0 (Exempt)', '₹1,000 reg fee; latest valid Will supersedes earlier ones'],
          ['Certified Copy of Registered Will', 'After testator’s death only', 'Issued only to testator in life, or to heirs with Death Cert']
        ],
        te: [
          ['కొత్త వీలునామా రిజిస్ట్రేషన్ (Book-3)', '₹0 (మినహాయింపు)', '₹1,000 రిజిస్ట్రేషన్ ఫీజు + నామమాత్రపు యూజర్ ఛార్జీలు'],
          ['సీల్డ్ కవర్ సురక్షిత కస్టడీ (సెక్షన్ 42)', '₹0 (మినహాయింపు)', 'జిల్లా రిజిస్ట్రార్ వద్ద సీల్డ్ కవర్‌లో భద్రపరచడం'],
          ['వీలునామా సవరణ (Codicil) / రద్దు', '₹0 (మినహాయింపు)', '₹1,000 ఫీజు; చివరిగా రాసిన వీలునామా చెల్లుతుంది'],
          ['రిజిస్టర్డ్ వీలునామా సర్టిఫైడ్ కాపీ', 'మరణానంతరం మాత్రమే ఇతరులకు', 'జీవితకాలంలో రచయితకు, తర్వాత మరణ పత్రంతో వారసులకు']
        ]
      }
    },
    eligibility: {
      en: [
        'Testator Capacity: Any adult (18+) of sound mind may Will self-acquired assets (property, bank accounts, gold, shares) and only their own undivided share in ancestral property.',
        'Two Independent Witnesses: At least 2 adult witnesses must sign before the testator. Never use a beneficiary or their spouse as a witness, as it can invalidate their bequest.',
        'Any SRO Jurisdiction: Unlike sale deeds, a Will can be registered at any SRO regardless of property location, and takes effect only after the testator’s death.'
      ],
      te: [
        'రచయిత అర్హత: 18 ఏళ్లు నిండి మానసిక ఆరోగ్యంతో ఉన్న ఎవరైనా తమ స్వార్జిత ఆస్తులు & పూర్వీకుల ఆస్తిలో తమ వాటాపై మాత్రమే వీలునామా రాయవచ్చు.',
        'ఇద్దరు స్వతంత్ర సాక్షులు: కనీసం ఇద్దరు వయోజన సాక్షులు సంతకం చేయాలి. లబ్ధిదారులను లేదా వారి జీవిత భాగస్వాములను సాక్షులుగా పెట్టకూడదు.',
        'ఏ SRO లోనైనా నమోదు: ఆస్తి ఎక్కడ ఉన్నా ఏ SRO లోనైనా రిజిస్టర్ చేయవచ్చు; ఇది రచయిత మరణానంతరం మాత్రమే అమల్లోకి వస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Draft the Will on plain white paper (no stamp paper needed) clearly listing personal identity, full property schedules, bank/demat details, executor name, and clear shares for each beneficiary.',
        'If the testator is over 70 years old or ailing, obtain a same-day Doctor’s Mental Soundness Certificate to make the Will virtually challenge-proof.',
        'Book an appointment on IGRS Telangana Citizen Portal (registration.telangana.gov.in/auth_login.htm) and pay the ₹1,000 registration fee via IFMIS e-Challan.',
        'Appear before the Sub-Registrar with the testator, 2 independent witnesses, and Aadhaar/PAN cards for biometric authentication and confidential Book-3 entry (or sealed-cover custody at the District Registrar).'
      ],
      te: [
        'సాదా తెల్ల కాగితంపై (స్టాంప్ పేపర్ అవసరం లేదు) మీ వివరాలు, ఆస్తుల షెడ్యూల్, ఎగ్జిక్యూటర్ & వారసుల వాటాలను స్పష్టంగా రాయండి.',
        'వయస్సు 70 దాటినవారు లేదా అనారోగ్యంతో ఉన్నవారు అదే రోజు డాక్టర్ మానసిక ఆరోగ్య సర్టిఫికెట్ జత చేస్తే భవిష్యత్తులో కోర్టు వివాదాలు రావు.',
        'IGRS సిటిజన్ పోర్టల్‌లో స్లాట్ బుక్ చేసి IFMIS ఇ-చలాన్ ద్వారా ₹1,000 రిజిస్ట్రేషన్ ఫీజు చెల్లించండి.',
        'రచయిత & ఇద్దరు స్వతంత్ర సాక్షులు ఆధార్/పాన్‌తో SRO వద్ద బయోమెట్రిక్ పూర్తి చేసి Book-3 నమోదు (లేదా జిల్లా రిజిస్ట్రార్ సీల్డ్ కస్టడీ) పొందండి.'
      ]
    },
    tips: {
      en: 'A Registered Will does NOT show up on public Encumbrance Certificates (Book-3 is confidential during the testator’s life), and you remain 100% free to sell or mortgage your property anytime.',
      te: 'రిజిస్టర్డ్ వీలునామా పబ్లిక్ EC లో కనిపించదు (Book-3 గోప్యంగా ఉంటుంది)—మీ జీవితకాలంలో ఆస్తిని అమ్ముకునే పూర్తి హక్కు మీకే ఉంటుంది.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Citizen Login & Will Slot Booking', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'TG MeeSeva — Portal & Document Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['igrs-gift-deed-registration', 'death-legal-heir-virasath', 'senior-citizen-maintenance-tribunal']
  },

  {
    id: 'igrs-encumbrance-certified-copy',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'Encumbrance Certificate (EC), Section 22A Check & Certified Copy (CC)',
      te: 'ఎన్‌కంబరెన్స్ సర్టిఫికెట్ (EC), సెక్షన్ 22A తనిఖీ & సర్టిఫైడ్ కాపీ (CC)'
    },
    summary: {
      en: 'Run a free 30-year online Encumbrance Certificate (EC) search, check Section 22A Prohibited Properties, and download digitally signed Certified Copies (CC) of lost deeds via IGRS or MeeSeva.',
      te: '30 ఏళ్ల ఉచిత ఆన్‌లైన్ ఎన్‌కంబరెన్స్ (EC) శోధన, సెక్షన్ 22A నిషేధిత భూముల తనిఖీ మరియు పోయిన పాత దస్తావేజుల డిజిటల్ సర్టిఫైడ్ కాపీ (CC) పొందే సులభ విధానం.'
    },
    facts: {
      en: [
        { label: 'Online EC Search', value: 'FREE on IGRS (1983 onwards instantly)' },
        { label: 'Signed EC (MeeSeva)', value: '₹200 (<30 yrs) / ₹500 (>30 yrs) + service fee' },
        { label: 'Sec 22A Check', value: 'FREE instant search on IGRS Prohibited portal' },
        { label: 'Certified Copy (CC)', value: '₹200+ via MeeSeva / IGRS Citizen Login' }
      ],
      te: [
        { label: 'ఆన్‌లైన్ EC శోధన', value: 'IGRS లో పూర్తిగా ఉచితం (1983 నుండి తక్షణం)' },
        { label: 'సంతకం గల EC (మీసేవ)', value: '₹200 (30 ఏళ్ల లోపు) / ₹500 (30 ఏళ్లు దాటితే)' },
        { label: 'సెక్షన్ 22A తనిఖీ', value: 'IGRS నిషేధిత జాబితాలో ఉచిత శోధన' },
        { label: 'సర్టిఫైడ్ కాపీ (CC)', value: 'మీసేవ / IGRS ద్వారా ₹200+ ఫీజుతో డిజిటల్ కాపీ' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['IGRS Verification Service', 'Official Fee', 'Coverage & Delivery'],
        te: ['IGRS తనిఖీ సేవ', 'అధికారిక ఫీజు', 'పరిధి & జారీ సమయం']
      },
      rows: {
        en: [
          ['Online EC Statement Search (IGRS Portal)', '₹0 (Free)', 'Instant PDF for 1983 – Present (informational)'],
          ['Signed Official EC (for Banks / Courts)', '₹200 (≤30 yrs) / ₹500 (>30 yrs)', 'MeeSeva / IGRS Citizen Login (1–3 days)'],
          ['Section 22A Prohibited Properties Check', '₹0 (Free)', 'Instant lookup of Govt, Assigned, Waqf & Endowment lands'],
          ['Certified Copy (CC) of Registered Deed', '₹200 statutory + ₹10/page approx.', 'Digital copy (1983+ online; pre-1983 via SRO archive)']
        ],
        te: [
          ['ఆన్‌లైన్ EC స్టేట్‌మెంట్ శోధన (IGRS)', '₹0 (ఉచితం)', '1983 నుండి ఇప్పటివరకు తక్షణ PDF'],
          ['అధికారిక సంతకం గల EC (బ్యాంకులు/కోర్టులకు)', '₹200 (≤30 ఏళ్లు) / ₹500 (>30 ఏళ్లు)', 'మీసేవ / IGRS సిటిజన్ లాగిన్ (1–3 రోజులు)'],
          ['సెక్షన్ 22A నిషేధిత ఆస్తుల తనిఖీ', '₹0 (ఉచితం)', 'ప్రభుత్వ, అసైన్డ్, వక్ఫ్ & దేవాదాయ భూముల తక్షణ తనిఖీ'],
          ['పాత రిజిస్టర్డ్ దస్తావేజు సర్టిఫైడ్ కాపీ (CC)', '₹200 + పేజీకి సుమారు ₹10', 'డిజిటల్ కాపీ (1983+ ఆన్‌లైన్; అంతకుముందు SRO లో)']
        ]
      }
    },
    eligibility: {
      en: [
        'Open Public Access: Any citizen, buyer, heir, or bank valuer can run an online EC search and Section 22A check without the property owner’s permission.',
        'Section 22A Bar: Registration of Government, Assigned (POT), Endowment, Waqf, and Court-attached properties is prohibited by law—buying such land makes the deed void.',
        'Lost Deed Proof (CC): Book-1 Certified Copies (Sale, Gift, Partition, Mortgage, GPA) are public records and serve as valid secondary evidence alongside a Police Lost Report.'
      ],
      te: [
        'అందరికీ ఉచిత అందుబాటు: కొనుగోలుదారు, వారసుడు లేదా ఎవరైనా యజమాని అనుమతి లేకుండానే ఉచిత EC శోధన & సెక్షన్ 22A తనిఖీ చేయవచ్చు.',
        'సెక్షన్ 22A నిషేధం: ప్రభుత్వ, అసైన్డ్, దేవాదాయ, వక్ఫ్ & కోర్టు అటాచ్ ఆస్తుల రిజిస్ట్రేషన్ చట్టవిరుద్ధం—వాటిని కొంటే దస్తావేజు చెల్లదు.',
        'పోయిన దస్తావేజుకు రుజువు (CC): Book-1 సర్టిఫైడ్ కాపీ (పోలీస్ లాస్ట్ రిపోర్ట్‌తో పాటు) అసలు సేల్ డీడ్ పోయినప్పుడు చట్టపరమైన రుజువుగా పనిచేస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Open IGRS Encumbrance Search (registration.telangana.gov.in/EncumbranceSearch.htm) and search by Document No. + Year + SRO or Survey/Plot/House No. to verify the 30-year ownership and mortgage chain.',
        'Open IGRS Prohibited Properties (registration.telangana.gov.in/openProhibitedProperties.htm) and check rural (Survey No.) and urban (Ward/Door No.) tabs to confirm Section 22A clearance.',
        'For a digitally signed EC or Certified Copy (CC) of a lost deed, apply via IGRS Citizen Portal or any MeeSeva centre using Document No., Year, and SRO name.',
        'For pre-1983 manual register records, submit a CC request at the concerned SRO or MeeSeva with the Book, Volume, and Document numbers.'
      ],
      te: [
        'IGRS EC శోధన పేజీలో డాక్యుమెంట్ నంబర్ లేదా జిల్లా, గ్రామం, సర్వే/ఇంటి నంబర్ ద్వారా 30 ఏళ్ల లావాదేవీలు & తనఖా (మార్ట్‌గేజ్) వివరాలు తనిఖీ చేయండి.',
        'IGRS ప్రొహిబిటెడ్ ప్రాపర్టీస్ పేజీలో గ్రామీణ (సర్వే నంబర్) & పట్టణ (ఇంటి నంబర్) విభాగాల్లో ఆస్తి సెక్షన్ 22A లో లేదని నిర్ధారించుకోండి.',
        'సంతకం గల EC లేదా పోయిన దస్తావేజు సర్టిఫైడ్ కాపీ (CC) కోసం డాక్యుమెంట్ నంబర్, సంవత్సరం & SRO పేరుతో IGRS లేదా మీసేవలో దరఖాస్తు చేయండి.',
        '1983 కంటే ముందు నాటి మాన్యువల్ రికార్డులకు సంబంధిత SRO లో బుక్/వాల్యూమ్ నంబర్‌తో CC పొందండి.'
      ]
    },
    tips: {
      en: 'Always search EC using BOTH the Survey/Plot Number AND the previous Document Number—sometimes a house number or sub-plot is misspelled in older entries, and searching both catches hidden bank mortgages.',
      te: 'EC శోధనను సర్వే/ప్లాట్ నంబర్‌తో పాటు పాత డాక్యుమెంట్ నంబర్ ద్వారా కూడా తనిఖీ చేయండి—దీంతో దాగి ఉన్న బ్యాంకు తనఖాలు సులభంగా బయటపడతాయి.'
    },
    officialLinks: [
      { label: 'IGRS — Free Encumbrance Certificate (EC) Search', url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm' },
      { label: 'IGRS — Section 22A Prohibited Properties Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' },
      { label: 'IGRS — Citizen Login (Signed EC & Certified Copy)', url: 'https://registration.telangana.gov.in/auth_login.htm' },
      { label: 'TG MeeSeva — Application Status & Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['igrs-sale-deed-registration', 'bhu-bharati-land-records', 'state-archives-sethwar-khasra']
  },

  {
    id: 'f-line-land-boundary-survey',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'F-Line Land Boundary Survey & Tippon Demarcation',
      te: 'F-Line భూ సరిహద్దుల సర్వే & టిప్పన్ (Tippon) హద్దుల నిర్ధారణ'
    },
    summary: {
      en: 'Fix exact agricultural field boundaries using original Tippon maps via Mandal or Bhu Bharati Licensed Surveyors. Covers MeeSeva F-Line petitions (₹295–₹350), neighbour notices, and AD Survey appeals.',
      te: 'టిప్పన్ మ్యాప్ ఆధారంగా మండల లేదా భూ భారతి లైసెన్స్డ్ సర్వేయర్ ద్వారా పొలం సరిహద్దుల నిర్ధారణ. మీసేవ F-Line పిటిషన్ (₹295–₹350), పక్క రైతుల నోటీసులు & AD సర్వే అప్పీల్ వివరాలు.'
    },
    facts: {
      en: [
        { label: 'F-Line Petition Fee', value: '₹295 – ₹350 (via MeeSeva / Bhu Bharati)' },
        { label: 'Statutory Timeline', value: '45 days (Mandal Surveyor / Licensed Surveyor)' },
        { label: 'Key Map Records', value: 'Tippon, Village Map & Tonch Map' },
        { label: 'Appeal Authority', value: 'Deputy Inspector of Survey (RDO) → AD Survey' }
      ],
      te: [
        { label: 'F-Line దరఖాస్తు ఫీజు', value: '₹295 – ₹350 (మీసేవ / భూ భారతి ద్వారా)' },
        { label: 'అధికారిక గడువు', value: '45 రోజులు (మండల / లైసెన్స్డ్ సర్వేయర్)' },
        { label: 'ముఖ్య మ్యాప్ రికార్డులు', value: 'టిప్పన్, గ్రామ నక్షా & టోంచ్ మ్యాప్' },
        { label: 'అప్పీల్ అధికారి', value: 'డిప్యూటీ ఇన్‌స్పెక్టర్ ఆఫ్ సర్వే (RDO) → AD సర్వే' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Survey / Map Service', 'Statutory Fee', 'Conducting Authority & Output'],
        te: ['సర్వే / మ్యాప్ సేవ', 'అధికారిక ఫీజు', 'నిర్వహించే అధికారి & ఫలితం']
      },
      rows: {
        en: [
          ['F-Line Petition (Boundary Demarcation)', '₹295 – ₹350 (MeeSeva)', 'Mandal Surveyor / Licensed Surveyor — Panchnama & Sketch'],
          ['Certified Tippon / Village Map Copy', '₹45 – ₹80 (MeeSeva)', 'AD Survey & Land Records — Certified FMB/Tippon'],
          ['Sub-Division Survey (Part Survey No.)', '₹295 – ₹350 per sub-division', 'Creates official sub-division sketch for Bhu Bharati'],
          ['First & Second Survey Appeal', 'Nominal MeeSeva appeal fee', 'Deputy Inspector of Survey (RDO) → AD Survey (Collectorate)']
        ],
        te: [
          ['F-Line పిటిషన్ (సరిహద్దుల నిర్ధారణ)', '₹295 – ₹350 (మీసేవ)', 'మండల / లైసెన్స్డ్ సర్వేయర్ — పంచనామా & స్కెచ్'],
          ['సర్టిఫైడ్ టిప్పన్ / గ్రామ నక్షా కాపీ', '₹45 – ₹80 (మీసేవ)', 'AD సర్వే & ల్యాండ్ రికార్డ్స్ — ధృవీకరించిన టిప్పన్'],
          ['సబ్-డివిజన్ సర్వే (బై నంబర్ల విభజన)', 'సబ్-డివిజన్‌కు ₹295 – ₹350', 'భూ భారతి కోసం అధికారిక బై-నంబర్ స్కెచ్'],
          ['మొదటి & రెండవ సర్వే అప్పీల్', 'నామమాత్రపు మీసేవ అప్పీల్ ఫీజు', 'డిప్యూటీ ఇన్‌స్పెక్టర్ (RDO) → AD సర్వే (కలెక్టరేట్)']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Can Apply: Any recorded pattadar, legal heir, or registered buyer holding a Pattadar Passbook or registered sale deed can file an F-Line petition for an agricultural survey number.',
        'Mandatory Neighbour Notice: The Surveyor must serve advance written notice to all adjacent pattadars before demarcation; surveys done without notice can be cancelled on appeal.',
        'Licensed Surveyors (Bhu Bharati): Telangana also empanels trained Licensed Surveyors to clear survey backlogs faster using official Tippon and Tonch records.'
      ],
      te: [
        'దరఖాస్తు అర్హత: పట్టాదార్ పాస్‌బుక్ లేదా రిజిస్టర్డ్ సేల్ డీడ్ ఉన్న రైతు లేదా చట్టబద్ధ వారసుడు వ్యవసాయ సర్వే నంబర్ F-Line సర్వేకు దరఖాస్తు చేయవచ్చు.',
        'పక్క రైతులకు నోటీసు తప్పనిసరి: సర్వేకు ముందే నాలుగు వైపుల పక్క రైతులకు రాతపూర్వక నోటీసు ఇవ్వాలి—నోటీసు లేని సర్వే అప్పీల్‌లో రద్దవుతుంది.',
        'లైసెన్స్డ్ సర్వేయర్లు (భూ భారతి): పెండింగ్ తగ్గించడానికి అధికారిక టిప్పన్/టోంచ్ ఆధారంగా శిక్షణ పొందిన లైసెన్స్డ్ సర్వేయర్ల సేవలు కూడా అందుబాటులో ఉన్నాయి.'
      ]
    },
    steps: {
      en: [
        'First apply for a certified Tippon / Village Map copy via MeeSeva (or check availability at the District AD Survey office) so you know your survey number’s original geometry.',
        'Submit an F-Line Petition at any MeeSeva centre (₹295–₹350) or on Bhu Bharati with your Pattadar Passbook, ROR-1B, Aadhaar, and exact survey number.',
        'Receive the official Surveyor Notice specifying the inspection date; ensure you and neighbouring pattadars are present on site with boundary stones (haddurallu) ready.',
        'Obtain the signed Panchnama and Tonch/Demarcation Sketch; if dissatisfied or if the Mandal Surveyor rejects due to a missing Tippon, file an appeal before the Deputy Inspector of Survey (RDO office) or AD Survey (Collectorate).'
      ],
      te: [
        'ముందుగా మీసేవ లేదా జిల్లా AD సర్వే ఆఫీసు నుండి మీ సర్వే నంబర్ టిప్పన్ / గ్రామ నక్షా కాపీ పొందండి.',
        'పట్టాదార్ పాస్‌బుక్, ROR-1B & ఆధార్‌తో మీసేవలో (₹295–₹350) లేదా భూ భారతిలో F-Line పిటిషన్ దాఖలు చేయండి.',
        'సర్వేయర్ నోటీసులో తెలిపిన తేదీన పక్క రైతులతో కలిసి పొలం వద్ద హాజరై హద్దురాళ్లు పాటించండి.',
        'సంతకం చేసిన పంచనామా & టోంచ్ స్కెచ్ పొందండి; అభ్యంతరం ఉంటే RDO ఆఫీసులోని డిప్యూటీ ఇన్‌స్పెక్టర్ ఆఫ్ సర్వే లేదా కలెక్టరేట్‌లోని AD సర్వేకు అప్పీల్ చేయండి.'
      ]
    },
    tips: {
      en: 'If a single large survey number has dozens of un-subdivided owners and no individual sub-division Tippon exists, ask the Surveyor to first demarcate the outer “F-Line” of the whole survey number and then measure each share.',
      te: 'ఒకే పెద్ద సర్వే నంబర్‌లో బై-నంబర్ల టిప్పన్ లేనప్పుడు, ముందుగా మొత్తం సర్వే నంబర్ బయటి సరిహద్దు (F-Line) కొలిపించి ఆ తర్వాత వాటాలు నిర్ణయించుకోవాలి.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Telangana Portal (Survey & Land Maps)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'TG MeeSeva — Official F-Line & Tippon Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva — Track F-Line Petition Status', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['bhu-bharati-land-records', 'igrs-partition-deed-registration', 'state-archives-sethwar-khasra']
  },

  {
    id: 'nala-land-conversion',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'NALA Conversion: Agricultural to Non-Agricultural Land (2% / 3%)',
      te: 'NALA భూ మార్పిడి: వ్యవసాయ భూమిని వ్యవసాయేతరంగా మార్చడం (2% / 3%)'
    },
    summary: {
      en: 'Convert agricultural land to non-agricultural use under the Telangana NALA Act, 2006. Pay 2% of basic market value in HMDA/Urban areas or 3% in Rural Gram Panchayats before layouts or building permits.',
      te: 'తెలంగాణ NALA చట్టం 2006 ప్రకారం వ్యవసాయ భూమిని వ్యవసాయేతర వినియోగానికి మార్చే విధానం. లేఅవుట్లు లేదా భవన అనుమతులకు ముందు పట్టణ/HMDA లో 2%, గ్రామీణ ప్రాంతాల్లో 3% ఫీజు చెల్లించాలి.'
    },
    facts: {
      en: [
        { label: 'HMDA / Urban Rate', value: '2% of Basic Market Value (per acre)' },
        { label: 'Rural Area Rate', value: '3% of Basic Market Value (Gram Panchayats)' },
        { label: 'Governing Statute', value: 'Telangana Agricultural Land (Conversion for Non-Agri Purposes) Act, 2006' },
        { label: 'Penalty for Skipping', value: '50% penalty over NALA fee + refusal of TG-bPASS/Layout' }
      ],
      te: [
        { label: 'HMDA / పట్టణ రేటు', value: 'ప్రాథమిక మార్కెట్ విలువలో 2%' },
        { label: 'గ్రామీణ ప్రాంత రేటు', value: 'ప్రాథమిక మార్కెట్ విలువలో 3%' },
        { label: 'అధికార చట్టం', value: 'తెలంగాణ NALA చట్టం, 2006' },
        { label: 'మార్పిడి చేయకపోతే జరిమానా', value: 'ఫీజుపై 50% జరిమానా + TG-bPASS/లేఅవుట్ తిరస్కరణ' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Location / Use Type', 'Statutory NALA Fee', 'Mandatory Requirement'],
        te: ['ప్రాంతం / వినియోగ రకం', 'అధికారిక NALA ఫీజు', 'తప్పనిసరి నిబంధన']
      },
      rows: {
        en: [
          ['GHMC, HMDA & Municipal Corporations / Municipalities', '2% of IGRS Basic Market Value', 'Required before HMDA/DTCP layout or TG-bPASS permit'],
          ['Rural Gram Panchayats (outside ULB/HMDA)', '3% of IGRS Basic Market Value', 'Required before commercial shed, layout, or school'],
          ['Unauthorised Conversion (Already Built/Plotted)', '2%/3% Fee + 50% Statutory Penalty', 'Regularised via Tahsildar/RDO NALA penalty order'],
          ['Exempt Uses (Farmhouse / Cattle Shed / Godown)', '₹0 (Exempt under Sec 7 NALA Act)', 'Strictly for bona fide agricultural storage/shelter only']
        ],
        te: [
          ['GHMC, HMDA & మున్సిపాలిటీలు', 'IGRS ప్రాథమిక విలువలో 2%', 'లేఅవుట్ లేదా TG-bPASS అనుమతికి ముందు తప్పనిసరి'],
          ['గ్రామీణ గ్రామ పంచాయతీలు', 'IGRS ప్రాథమిక విలువలో 3%', 'కమర్షియల్ షెడ్, లేఅవుట్ లేదా స్కూల్‌కు ముందు తప్పనిసరి'],
          ['అనుమతి లేకుండా మార్చిన భూమి', '2%/3% ఫీజు + 50% జరిమానా', 'తహసీల్దార్ / RDO జరిమానా ఆర్డర్ ద్వారా క్రమబద్ధీకరణ'],
          ['మినహాయింపు (వ్యవసాయ గోదాం / పశువుల షెడ్)', '₹0 (NALA సెక్షన్ 7 మినహాయింపు)', 'కేవలం వ్యవసాయ అవసరాలకు మాత్రమే వర్తిస్తుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Clear Patta Title: Recorded pattadar with a valid Pattadar Passbook whose survey number is NOT in Section 22A Prohibited list, lake FTL/Buffer Zones, or Assigned (POT) land.',
        'Mandatory Before Permits: Legally required before HMDA/DTCP layout approval, TG-bPASS building permission, or factory setup (industrial units can get NALA via TG-iPASS).',
        'Effect on Farm Schemes: Once converted to NALA, that portion ceases to be agricultural and is excluded from Rythu Bharosa and future agricultural passbook benefits.'
      ],
      te: [
        'స్పష్టమైన పట్టా హక్కు: చెల్లుబాటు అయ్యే పాస్‌బుక్ ఉన్న రైతు దరఖాస్తు చేయవచ్చు—భూమి సెక్షన్ 22A, చెరువు FTL/బఫర్ జోన్ లేదా అసైన్డ్ భూమి కాకూడదు.',
        'అనుమతులకు ముందు తప్పనిసరి: HMDA/DTCP లేఅవుట్, TG-bPASS భవన అనుమతి లేదా పరిశ్రమ స్థాపనకు ముందు NALA ప్రొసీడింగ్ తప్పనిసరి.',
        'వ్యవసాయ పథకాలపై ప్రభావం: NALA గా మారిన భాగం వ్యవసాయేతరంగా నమోదై రైతు భరోసా వంటి వ్యవసాయ పథకాలకు వర్తించదు.'
      ]
    },
    steps: {
      en: [
        'Check your agricultural land basic value on IGRS Market Value Lookup and confirm your survey number is clean on Bhu Bharati and IGRS Prohibited Properties.',
        'Apply online for NALA Conversion via Bhu Bharati (bhubharati.telangana.gov.in/homePage?lang=en) or MeeSeva by entering Passbook number, exact extent (in acres/guntas) to convert, and purpose.',
        'Pay the exact 2% (Urban/HMDA) or 3% (Rural) conversion tax online through IFMIS / portal gateway.',
        'Download the digitally signed NALA Conversion Proceeding issued by the Tahsildar/RDO—keep it permanently as a core link document for layouts, TG-bPASS, and future plot sales.'
      ],
      te: [
        'IGRS లో మీ భూమి ప్రాథమిక విలువను చూసి, భూ భారతి & సెక్షన్ 22A లో భూమి స్పష్టంగా ఉందో నిర్ధారించుకోండి.',
        'భూ భారతి పోర్టల్ లేదా మీసేవలో పాస్‌బుక్ నంబర్, మార్చాల్సిన విస్తీర్ణం (ఎకరాలు/గుంటలు) & కారణం నమోదు చేసి NALA కు దరఖాస్తు చేయండి.',
        'ఆన్‌లైన్ గేట్‌వే / IFMIS ద్వారా 2% (పట్టణ/HMDA) లేదా 3% (గ్రామీణ) మార్పిడి పన్ను చెల్లించండి.',
        'తహసీల్దార్ / RDO జారీ చేసిన డిజిటల్ సంతకం గల NALA ప్రొసీడింగ్ డౌన్‌లోడ్ చేసుకొని భద్రపరచుకోండి.'
      ]
    },
    tips: {
      en: 'You can convert ONLY the specific portion (e.g., 10 guntas out of 3 acres) needed for construction via partial NALA, keeping the rest as agricultural land eligible for farm schemes.',
      te: 'మీ మొత్తం భూమిని కాకుండా నిర్మాణానికి అవసరమైన భాగాన్ని మాత్రమే (ఉదా: 3 ఎకరాల్లో 10 గుంటలు) పాక్షిక NALA చేయించుకోవచ్చు.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Telangana Portal (Online NALA Conversion)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'IGRS — Official Basic Market Value Lookup', url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm' },
      { label: 'TG MeeSeva — Official NALA & Revenue Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['bhu-bharati-land-records', 'lrs-layout-regularisation', 'tgbpass-building-permits']
  },

  {
    id: 'state-archives-sethwar-khasra',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: {
      en: 'Old Revenue Records: Sethwar & 1954–55 Khasra Pahani (State Archives)',
      te: 'పాత భూ రికార్డులు: సేత్వార్ & 1954–55 ఖాస్రా పహాణీ (తెలంగాణ స్టేట్ ఆర్కైవ్స్)'
    },
    summary: {
      en: 'Obtain certified copies of pre-1950s ancestral land records—Sethwar, Wasool Baqi, 1954–55 Khasra Pahani, and Chesala Pahani—from Telangana State Archives (Tarnaka) and Collectorate Record Rooms.',
      te: 'వారసత్వ భూ హక్కులు & భూ భారతి వివాదాల పరిష్కారానికి కీలకమైన సేత్వార్, వసూల్ బాకీ, 1954–55 ఖాస్రా & చెసాలా పహాణీ సర్టిఫైడ్ కాపీలను స్టేట్ ఆర్కైవ్స్ (తార్నాక) నుండి పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Primary Repository', value: 'Telangana State Archives (TSARI), Tarnaka, Hyderabad' },
        { label: 'Key Title Records', value: 'Sethwar, Wasool Baqi, 1954–55 Khasra & Chesala Pahani' },
        { label: 'Official Portal', value: 'tgarchives.org (plus Collectorate Record Rooms)' },
        { label: 'Crucial Use', value: 'Proving Patta vs Inam vs Govt land in Bhu Bharati / Courts' }
      ],
      te: [
        { label: 'ప్రధాన కార్యాలయం', value: 'తెలంగాణ స్టేట్ ఆర్కైవ్స్ (TSARI), తార్నాక, హైదరాబాద్' },
        { label: 'కీలక రికార్డులు', value: 'సేత్వార్, వసూల్ బాకీ, 1954–55 ఖాస్రా & చెసాలా పహాణీ' },
        { label: 'అధికారిక వెబ్‌సైట్', value: 'tgarchives.org (మరియు జిల్లా కలెక్టరేట్ రికార్డు రూమ్)' },
        { label: 'ముఖ్య ప్రయోజనం', value: 'పట్టా / ఇనాం / ప్రభుత్వ భూమి నిర్ధారణ (కోర్టులు & భూ భారతి)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Historical Revenue Record', 'Era & Legal Value', 'Where to Obtain Certified Copy'],
        te: ['చారిత్రక రెవెన్యూ రికార్డు', 'కాలం & చట్టపరమైన విలువ', 'సర్టిఫైడ్ కాపీ లభించే చోటు']
      },
      rows: {
        en: [
          ['Sethwar (Survey Settlement Register)', 'Nizam / Pre-1950s — Mother classification & total extent', 'TSARI Tarnaka / AD Survey & Collectorate'],
          ['Wasool Baqi (Old-to-New Survey Bridge)', 'Links pre-revision Survey No. to new Survey No.', 'TSARI Tarnaka / District Collectorate Record Room'],
          ['Khasra Pahani (1954–55)', 'Gold-standard proof of Patta, Inam & original pattadar', 'Collectorate Record Room / Tahsildar / TSARI'],
          ['Chesala Pahani (1955–58) & Old Pahanis', 'Continuous possession & cultivation proof post-1955', 'Tahsildar / Collectorate / MeeSeva Old Pahani']
        ],
        te: [
          ['సేత్వార్ (సెటిల్‌మెంట్ రిజిస్టర్)', 'నిజాం / 1950 మునుపు — మూల భూమి రకం & మొత్తం విస్తీర్ణం', 'TSARI తార్నాక / AD సర్వే & కలెక్టరేట్'],
          ['వసూల్ బాకీ (పాత-కొత్త సర్వే నంబర్ల లింక్)', 'పాత సర్వే నంబర్ నుండి కొత్త సర్వే నంబర్ మార్పు రుజువు', 'TSARI తార్నాక / జిల్లా కలెక్టరేట్ రికార్డు రూమ్'],
          ['ఖాస్రా పహాణీ (1954–55)', 'పట్టా, ఇనాం & అసలు పట్టాదారుకు అత్యున్నత రుజువు', 'కలెక్టరేట్ రికార్డు రూమ్ / తహసీల్దార్ / TSARI'],
          ['చెసాలా పహాణీ (1955–58) & పాత పహాణీలు', '1955 తర్వాత నిరంతర సాగు & స్వాధీన రుజువు', 'తహసీల్దార్ / కలెక్టరేట్ / మీసేవ']
        ]
      }
    },
    eligibility: {
      en: [
        'Open to All Citizens: Any landowner, heir, researcher, or advocate can apply for certified copies of old revenue registers without needing prior court orders.',
        'Root of Title Evidence: Courts and Bhu Bharati authorities (RDO/Collector) treat Sethwar and 1954–55 Khasra Pahani as foundational proof for Part-B, Inam ORC, and Section 22A corrections.',
        'Official Urdu Translation: For Nizam-era Shikasta Urdu records, TSARI Tarnaka provides certified Urdu-to-English transcription and translation for a nominal official fee.'
      ],
      te: [
        'ఎవరైనా దరఖాస్తు చేయవచ్చు: రైతులు, వారసులు లేదా న్యాయవాదులు ఎవరైనా పాత రెవెన్యూ రికార్డుల సర్టిఫైడ్ కాపీల కోసం నేరుగా దరఖాస్తు చేయవచ్చు.',
        'హక్కుకు ప్రామాణిక రుజువు: పార్ట్-B వివాదాలు, ఇనాం ORC & సెక్షన్ 22A సవరణలకు కోర్టులు, కలెక్టర్లు సేత్వార్ మరియు 1954–55 ఖాస్రా పహాణీనే ప్రామాణికంగా తీసుకుంటారు.',
        'అధికారిక ఉర్దూ అనువాదం: నిజాం కాలం నాటి ఉర్దూ రికార్డులకు TSARI తార్నాకలో నామమాత్రపు ఫీజుతో అధికారిక ఇంగ్లీష్ అనువాద సేవలు లభిస్తాయి.'
      ]
    },
    steps: {
      en: [
        'Note the exact OLD Taluka, old undivided District (pre-2016 reorganisation), Village name, and Survey Number—historical registers are indexed by pre-2016 Taluka/District names.',
        'Check record availability and procedures on Telangana State Archives (tgarchives.org) or visit the TSARI Public Counter at Tarnaka, Hyderabad (or your undivided District Collectorate Record Room).',
        'Submit the Record Search & Certified Copy application with nominal search/copying fee challan and Aadhaar copy; request Urdu-to-English certified translation if needed.',
        'Collect the stamped, sealed Certified Copy and attach it when filing a Bhu Bharati grievance, RDO appeal, or Section 22A deletion petition.'
      ],
      te: [
        'ముందుగా 2016 పునర్విభజనకు ముందు ఉన్న పాత జిల్లా, పాత తాలూకా, గ్రామం పేరు & సర్వే నంబర్‌ను ఖచ్చితంగా తెలుసుకోండి—పాత రిజిస్టర్లు ఆ పేర్లతోనే ఉంటాయి.',
        'tgarchives.org లో వివరాలు చూసి, తార్నాకలోని స్టేట్ ఆర్కైవ్స్ పబ్లిక్ కౌంటర్ (లేదా పాత జిల్లా కలెక్టరేట్ రికార్డు రూమ్) వద్ద దరఖాస్తు చేయండి.',
        'నామమాత్రపు శోధన & కాపీ ఫీజు చలాన్, ఆధార్ జత చేసి అవసరమైతే ఉర్దూ-ఇంగ్లీష్ అధికారిక అనువాదం కోరండి.',
        'అధికారిక సీల్ ఉన్న సర్టిఫైడ్ కాపీని పొంది, భూ భారతి ఫిర్యాదు, RDO అప్పీల్ లేదా సెక్షన్ 22A తొలగింపు దరఖాస్తుకు జత చేయండి.'
      ]
    },
    tips: {
      en: 'Always ask for BOTH the “Sethwar” and “Wasool Baqi” together if your survey number changed during the 1950s revision survey—without Wasool Baqi, linking the old Nizam number to today’s Passbook number is difficult.',
      te: 'మీ సర్వే నంబర్ 1950ల సర్వేలో మారి ఉంటే సేత్వార్‌తో పాటు తప్పనిసరిగా “వసూల్ బాకీ” కాపీ కూడా తీసుకోండి—అప్పుడే పాత, కొత్త నంబర్ల లింక్ స్పష్టమవుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana State Archives & Research Institute (TSARI)', url: 'https://tgarchives.org' },
      { label: 'Bhu Bharati Telangana Portal (Land Record Appeals)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'TG MeeSeva — Revenue & Old Pahani Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['bhu-bharati-land-records', 'f-line-land-boundary-survey', 'igrs-encumbrance-certified-copy']
  },

  // =========================================================================
  // SUBCATEGORY 2: farming-procurement-tribal (7 Atomic Guides)
  // =========================================================================
  {
    id: 'rythu-bharosa',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'agriculture',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Rythu Bharosa: ₹12,000/Acre Farmer Investment Support',
      te: 'రైతు భరోసా: ఎకరానికి ఏటా ₹12,000 పెట్టుబడి సహాయం'
    },
    summary: {
      en: 'Receive ₹12,000 per acre per year (₹6,000 each in Vanakalam and Yasangi) directly in your bank account for cultivable agricultural land verified on Bhu Bharati.',
      te: 'భూ భారతిలో సాగు భూమిగా నిర్ధారణ అయిన తెలంగాణ రైతులకు సీజన్‌కు ఎకరానికి ₹6,000 చొప్పున ఏటా ₹12,000 నేరుగా ఆధార్ లింక్ అయిన బ్యాంకు ఖాతాలో జమ అవుతుంది.'
    },
    facts: {
      en: [
        { label: 'Annual Support', value: '₹12,000 / acre / year (₹6,000 × 2 seasons)' },
        { label: 'Eligible Land', value: 'Cultivable agricultural land & RoFR pattas' },
        { label: 'Excluded Land', value: 'NALA plots, real estate layouts, roads, hillocks, mines' },
        { label: 'Contact Point', value: 'Village AEO / Rythu Vedika · 1800-180-1551' }
      ],
      te: [
        { label: 'వార్షిక పెట్టుబడి సహాయం', value: 'ఎకరానికి ₹12,000/సంవత్సరం (సీజన్‌కు ₹6,000)' },
        { label: 'అర్హత గల భూమి', value: 'సాగుకు యోగ్యమైన వ్యవసాయ భూమి & RoFR పట్టాలు' },
        { label: 'మినహాయింపు భూములు', value: 'NALA, రియల్ ఎస్టేట్ లేఅవుట్లు, రోడ్లు, గుట్టలు, మైన్స్' },
        { label: 'సంప్రదించాల్సిన వారు', value: 'గ్రామ AEO / రైతు వేదిక · 1800-180-1551' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Season / Landholding Example', 'Benefit Rate', 'Disbursal Mode & Verification'],
        te: ['సీజన్ / భూ విస్తీర్ణం ఉదాహరణ', 'సహాయం మొత్తం', 'చెల్లింపు విధానం & తనిఖీ']
      },
      rows: {
        en: [
          ['Vanakalam (Kharif) Instalment', '₹6,000 per acre (pro-rata per gunta)', 'Direct NPCI Aadhaar-DBT to farmer bank account'],
          ['Yasangi (Rabi) Instalment', '₹6,000 per acre (pro-rata per gunta)', 'Direct NPCI Aadhaar-DBT to farmer bank account'],
          ['2.5 Acres Cultivable Land (Full Year)', '₹30,000 / year (₹15,000 × 2)', 'Verified via Bhu Bharati & Village Gram Sabha'],
          ['RoFR (Podu) Tribal Patta Holders', '₹12,000 / acre / year', 'Verified through Tribal Welfare & AEO records']
        ],
        te: [
          ['వానాకాలం (ఖరీఫ్) విడత', 'ఎకరానికి ₹6,000 (గుంటల వారీగా దామాషా)', 'రైతు ఆధార్-NPCI బ్యాంకు ఖాతాకు నేరుగా DBT'],
          ['యాసంగి (రబీ) విడత', 'ఎకరానికి ₹6,000 (గుంటల వారీగా దామాషా)', 'రైతు ఆధార్-NPCI బ్యాంకు ఖాతాకు నేరుగా DBT'],
          ['2.5 ఎకరాల సాగు భూమి (పూర్తి ఏడాది)', 'ఏడాదికి ₹30,000 (₹15,000 × 2)', 'భూ భారతి & గ్రామ సభ నిర్ధారణ ఆధారంగా'],
          ['RoFR (పోడు) గిరిజన పట్టా రైతులు', 'ఎకరానికి ఏటా ₹12,000', 'గిరిజన సంక్షేమం & AEO రికార్డుల ఆధారంగా']
        ]
      }
    },
    eligibility: {
      en: [
        'Eligible Landholders: Telangana resident farmers holding valid e-Pattadar Passbooks on Bhu Bharati or Individual RoFR (Podu) pattas for cultivable agricultural land.',
        'Excluded Non-Farm Lands: Real estate ventures, NALA-converted plots, industrial/mining sites, hillocks, roads, and acquired lands are excluded after satellite and Gram Sabha checks.',
        'Active NPCI Bank Seeding: Bank account must have active Aadhaar-NPCI DBT mapping and e-KYC. Update failed bank details via your village AEO at Rythu Vedika.'
      ],
      te: [
        'అర్హులైన రైతులు: భూ భారతిలో ఇ-పట్టాదార్ పాస్‌బుక్ లేదా RoFR పోడు పట్టా ఉండి సాగుకు యోగ్యమైన భూమి గల తెలంగాణ రైతులందరూ అర్హులు.',
        'మినహాయింపు భూములు: శాటిలైట్ & గ్రామ సభ తనిఖీ తర్వాత రియల్ ఎస్టేట్ వెంచర్లు, NALA ప్లాట్లు, పరిశ్రమలు, రోడ్లు, గుట్టలు & ప్రభుత్వ సేకరణ భూములను మినహాయిస్తారు.',
        'యాక్టివ్ NPCI బ్యాంకు లింక్: ఖాతాకు ఆధార్-NPCI సీడింగ్ & e-KYC ఉండాలి. జమ ఆగిపోతే రైతు వేదికలో గ్రామ AEO వద్ద బ్యాంకు వివరాలు అప్‌డేట్ చేయించండి.'
      ]
    },
    steps: {
      en: [
        'Confirm your land extent and Passbook status are accurate and marked cultivable on Bhu Bharati (bhubharati.telangana.gov.in/homePage?lang=en).',
        'For newly mutated / inherited land (new Pattadar Passbook), submit a Rythu Bharosa enrolment form with Aadhaar, Passbook copy, and bank passbook to your village AEO at the Rythu Vedika.',
        'Verify that your bank account is Aadhaar-seeded (NPCI mapped) at your bank branch so the ₹6,000/acre seasonal transfer does not bounce.',
        'Check payment status and agriculture updates on rythubharosa.telangana.gov.in or agri.telangana.gov.in, or raise missing-credit complaints with your Mandal Agricultural Officer (MAO).'
      ],
      te: [
        'భూ భారతిలో మీ పాస్‌బుక్ నంబర్, భూ విస్తీర్ణం సరిగ్గా నమోదై సాగు భూమిగా ఉందో లేదో తనిఖీ చేయండి.',
        'కొత్తగా పాస్‌బుక్ పొందిన రైతులు (కొనుగోలు/విరాసత్) రైతు వేదికలోని గ్రామ AEO వద్ద ఆధార్, పాస్‌బుక్ & బ్యాంకు ఖాతా కాపీతో నమోదు చేయించుకోండి.',
        'సీజన్ డబ్బులు ఆగకుండా మీ బ్యాంకు బ్రాంచ్‌లో ఆధార్-NPCI సీడింగ్ యాక్టివ్‌గా ఉందో సరిచూసుకోండి.',
        'rythubharosa.telangana.gov.in లేదా agri.telangana.gov.in లో స్థితి పరిశీలించి, సమస్య ఉంటే మండల వ్యవసాయ అధికారిని (MAO) సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'If your bank account was merged (e.g., Andhra Bank → Union Bank) or became dormant, DBT credits fail silently—re-submit your active IFSC & NPCI-seeded account at Rythu Vedika before the season starts.',
      te: 'మీ బ్యాంకు విలీనమై IFSC మారినా లేదా ఖాతా నిలిచిపోయినా DBT డబ్బులు జమ కావు—సీజన్ ముందే రైతు వేదికలో యాక్టివ్ బ్యాంకు ఖాతా వివరాలు అప్‌డేట్ చేయించండి.'
    },
    officialLinks: [
      { label: 'Telangana Rythu Bharosa Official Portal', url: 'https://rythubharosa.telangana.gov.in' },
      { label: 'Telangana Agriculture Department Portal', url: 'https://agri.telangana.gov.in' },
      { label: 'Bhu Bharati Portal — Verify Passbook & Land Extent', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' }
    ],
    related: ['indiramma-atma-bharosa', 'rythu-bima-insurance', 'msp-paddy-500-bonus']
  },

  {
    id: 'indiramma-atma-bharosa',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'agriculture',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Indiramma Atma Bharosa: ₹12,000/Year for Landless Agricultural Workers',
      te: 'ఇందిరమ్మ ఆత్మీయ భరోసా: భూమిలేని వ్యవసాయ కూలీలకు ఏటా ₹12,000'
    },
    summary: {
      en: 'Annual financial assistance of ₹12,000 per family (₹6,000 twice a year) for landless rural agricultural labour households in Telangana who worked at least 20 days under MGNREGS and own zero agricultural land.',
      te: 'తెలంగాణలో వ్యవసాయ భూమి లేకుండా ఉపాధి హామీ (MGNREGS) కింద కనీసం 20 రోజులు పనిచేసిన గ్రామీణ వ్యవసాయ కూలీ కుటుంబాలకు రెండు విడతల్లో ఏటా ₹12,000 (₹6,000 × 2) నేరుగా బ్యాంకు ఖాతాలో జమ.'
    },
    facts: {
      en: [
        { label: 'Annual Financial Aid', value: '₹12,000 / family / year (₹6,000 × 2 instalments)' },
        { label: 'Core Eligibility', value: 'Landless rural family + ≥20 MGNREGS work days/yr' },
        { label: 'Verification Body', value: 'Village Gram Sabha & MPDO / Mandal Officer' },
        { label: 'Payment Mode', value: 'Direct Benefit Transfer (Aadhaar-seeded bank)' }
      ],
      te: [
        { label: 'వార్షిక ఆర్థిక సహాయం', value: 'కుటుంబానికి ఏటా ₹12,000 (విడతకు ₹6,000)' },
        { label: 'ప్రధాన అర్హత', value: 'భూమిలేని గ్రామీణ కుటుంబం + ≥20 రోజుల MGNREGS పని' },
        { label: 'తనిఖీ వ్యవస్థ', value: 'గ్రామ సభ & MPDO / మండల అధికారి' },
        { label: 'చెల్లింపు విధానం', value: 'ఆధార్ లింక్ అయిన బ్యాంకు ఖాతాకు నేరుగా DBT' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Scheme Component', 'Amount / Threshold', 'Verification Source'],
        te: ['పథకం అంశం', 'మొత్తం / నిబంధన', 'తనిఖీ ఆధారం']
      },
      rows: {
        en: [
          ['First Half-Yearly Instalment', '₹6,000 per eligible family', 'Gram Sabha approved list & Aadhaar DBT'],
          ['Second Half-Yearly Instalment', '₹6,000 per eligible family (Total ₹12,000/yr)', 'Direct bank credit to family head/job-card holder'],
          ['Minimum MGNREGS Attendance', '≥ 20 working days in previous financial year', 'MGNREGS Job Card muster-roll data'],
          ['Landholding Cap', '0.00 acres agricultural land (strictly landless)', 'Cross-verified against Bhu Bharati / Dharani records']
        ],
        te: [
          ['మొదటి విడత సహాయం', 'అర్హత గల కుటుంబానికి ₹6,000', 'గ్రామ సభ ఆమోదించిన జాబితా & ఆధార్ DBT'],
          ['రెండవ విడత సహాయం', 'కుటుంబానికి ₹6,000 (మొత్తం ఏటా ₹12,000)', 'కుటుంబ పెద్ద / జాబ్ కార్డుదారు ఖాతాలో జమ'],
          ['కనీస MGNREGS పని దినాలు', 'గత ఆర్థిక సంవత్సరంలో ≥ 20 రోజులు', 'ఉపాధి హామీ జాబ్ కార్డు మస్టర్ రోల్ డేటా'],
          ['భూమి పరిమితి', '0.00 ఎకరాలు (వ్యవసాయ భూమి అసలు ఉండకూడదు)', 'భూ భారతి రికార్డులతో క్రాస్-వెరిఫికేషన్']
        ]
      }
    },
    eligibility: {
      en: [
        'MGNREGS Work Requirement: Rural agricultural labour families holding an active MGNREGS Job Card with at least 20 work days completed in the previous financial year.',
        'Strictly Landless Household: No family member may own agricultural land. Families owning even 1 gunta of farm land are covered under Rythu Bharosa instead.',
        'Gram Sabha Verification: Household must be verified in the Village Gram Sabha social audit; regular government employees and income-tax payees are excluded.'
      ],
      te: [
        'MGNREGS పని దినాలు: యాక్టివ్ ఉపాధి హామీ జాబ్ కార్డు ఉండి గత ఆర్థిక సంవత్సరంలో కనీసం 20 రోజులు పనిచేసిన గ్రామీణ కూలీ కుటుంబాలు అర్హులు.',
        'పూర్తిగా భూమిలేని కుటుంబం: కుటుంబంలో ఎవరి పేరు మీదా వ్యవసాయ భూమి ఉండకూడదు (ఒక్క గుంట ఉన్నా వారు రైతు భరోసా పరిధిలోకి వస్తారు).',
        'గ్రామ సభ ఆమోదం: గ్రామ సభ సామాజిక తనిఖీలో పేరు నిర్ధారణ కావాలి; ప్రభుత్వ ఉద్యోగులు & ఆదాయపు పన్ను చెల్లింపుదారులు అనర్హులు.'
      ]
    },
    steps: {
      en: [
        'Check your MGNREGS Job Card attendance with the Village Field Assistant (FA) or Panchayat Secretary to confirm ≥20 completed work days.',
        'Attend your Village Gram Sabha when the draft Indiramma Atma Bharosa list is read out publicly; verify your family name, Job Card number, and Aadhaar.',
        'If an eligible landless family is missing from the draft list, submit a Praja Palana / Indiramma Atma Bharosa grievance application at the Gram Panchayat or MPDO office with Job Card & Aadhaar copies.',
        'Ensure your bank account is Aadhaar-seeded (NPCI DBT active) so both ₹6,000 instalments credit directly without rejection.'
      ],
      te: [
        'గ్రామ ఫీల్డ్ అసిస్టెంట్ (FA) లేదా పంచాయతీ కార్యదర్శి వద్ద మీ MGNREGS జాబ్ కార్డులో కనీసం 20 పని దినాలు నమోదయ్యాయో తనిఖీ చేయండి.',
        'గ్రామ సభలో చదివే ఇందిరమ్మ ఆత్మీయ భరోసా జాబితాలో మీ కుటుంబం పేరు, జాబ్ కార్డు & ఆధార్ వివరాలు సరిచూసుకోండి.',
        'అర్హత ఉన్నా జాబితాలో పేరు లేకపోతే జాబ్ కార్డు & ఆధార్ జత చేసి గ్రామ పంచాయతీ లేదా MPDO ఆఫీసులో దరఖాస్తు / ఫిర్యాదు సమర్పించండి.',
        'రెండు ₹6,000 విడతలు నేరుగా జమ అయ్యేలా మీ బ్యాంకు ఖాతాకు ఆధార్-NPCI సీడింగ్ యాక్టివ్‌గా ఉంచుకోండి.'
      ]
    },
    tips: {
      en: 'Keep your MGNREGS Job Card e-KYC and Aadhaar-bank seeding updated with the Panchayat Field Assistant—most failed transfers happen due to mismatched Aadhaar names on old Job Cards.',
      te: 'పాత జాబ్ కార్డులలో ఆధార్ పేరు తేడా ఉంటే డబ్బులు జమ కావు—ఫీల్డ్ అసిస్టెంట్ వద్ద జాబ్ కార్డు e-KYC & ఆధార్-బ్యాంకు లింక్ అప్‌డేట్ చేయించుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Agriculture Department Portal', url: 'https://agri.telangana.gov.in' },
      { label: 'Telangana Rythu Bharosa Portal (Rural Land Cross-Check)', url: 'https://rythubharosa.telangana.gov.in' },
      { label: 'TG MeeSeva — Citizen Grievance & Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['rythu-bharosa', 'white-ration-card', 'rythu-bima-insurance']
  },

  {
    id: 'msp-paddy-500-bonus',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'civil-supplies',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'MSP Paddy Procurement & ₹500/Quintal Fine-Rice (Sanna Vadlu) Bonus',
      te: 'MSP వడ్ల కొనుగోలు & సన్న వడ్లకు క్వింటాలుకు ₹500 రాష్ట్ర బోనస్'
    },
    summary: {
      en: 'Sell paddy at Telangana IKP, PACS, or DCMS centres (PPCs) for full MSP plus ₹500/quintal State bonus on 33 notified fine-rice varieties, with 48-hour OPMS bank payout.',
      te: 'IKP, PACS లేదా DCMS కొనుగోలు కేంద్రాల్లో (PPC) పూర్తి MSP తో పాటు 33 నోటిఫై చేసిన సన్న వడ్ల రకాలకు క్వింటాలుకు ₹500 రాష్ట్ర బోనస్ & 48 గంటల్లో OPMS బ్యాంకు చెల్లింపు పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'State Fine-Rice Bonus', value: '₹500 / quintal (over & above Central MSP)' },
        { label: 'Notified Fine Varieties', value: '33 Fine Varieties (e.g., RNR-15048, BPT-5204)' },
        { label: 'FAQ Moisture Limit', value: '≤ 17% moisture (checked digitally at PPC)' },
        { label: 'Payout Portal', value: 'pps.telangana.gov.in (OPMS 48-hr DBT)' }
      ],
      te: [
        { label: 'సన్న వడ్ల రాష్ట్ర బోనస్', value: 'క్వింటాలుకు ₹500 (కేంద్ర MSP కి అదనం)' },
        { label: 'నోటిఫై చేసిన సన్న రకాలు', value: '33 సన్న రకాలు (RNR-15048, BPT-5204 మొ.)' },
        { label: 'FAQ తేమ పరిమితి', value: '≤ 17% తేమ (PPC లో డిజిటల్ పరీక్ష)' },
        { label: 'చెల్లింపు పోర్టల్', value: 'pps.telangana.gov.in (OPMS 48 గంటల DBT)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Paddy Grade / Category', 'Support Price + State Bonus', 'Quality & Verification Rule'],
        te: ['ధాన్యం గ్రేడ్ / రకం', 'మద్దతు ధర + రాష్ట్ర బోనస్', 'నాణ్యత & తనిఖీ నియమం']
      },
      rows: {
        en: [
          ['Fine / Superfine Paddy (33 Notified Varieties)', 'MSP (Grade-A) + ₹500 / quintal Bonus', 'Grain length/breadth micrometre + e-Crop verified'],
          ['Grade-A Regular Paddy (Non-Fine)', '100% Central MSP (Grade-A rate)', 'Moisture ≤ 17%, foreign matter ≤ 1%'],
          ['Common Paddy Variety', '100% Central MSP (Common rate)', 'Weighed on electronic scales; free gunny bags'],
          ['OPMS Bank Settlement', 'Target within 48 hours of Truck Sheet', 'Tracked online by Farmer ID / Aadhaar on PPS']
        ],
        te: [
          ['సన్న వడ్లు (33 నోటిఫై చేసిన రకాలు)', 'MSP (గ్రేడ్-A) + క్వింటాలుకు ₹500 బోనస్', 'గింజ పొడవు/వెడల్పు పరీక్ష + ఇ-క్రాప్ నమోదు'],
          ['గ్రేడ్-A సాధారణ ధాన్యం', '100% కేంద్ర MSP (గ్రేడ్-A ధర)', 'తేమ ≤ 17%, చెత్త ≤ 1%'],
          ['కామన్ రకం ధాన్యం', '100% కేంద్ర MSP (కామన్ ధర)', 'ఎలక్ట్రానిక్ కాంటా తూకం; ఉచిత గన్నీ సంచులు'],
          ['OPMS బ్యాంకు చెల్లింపు', 'ట్రక్ షీట్ తర్వాత 48 గంటల్లో లక్ష్యం', 'PPS పోర్టల్‌లో ఆధార్ / ఫార్మర్ ID తో ట్రాకింగ్']
        ]
      }
    },
    eligibility: {
      en: [
        'Cultivating Farmers: All Telangana landowners and AEO-certified tenant farmers recorded in e-Crop can sell paddy at IKP, PACS, MEPMA, or DCMS Procurement Centres.',
        '₹500 Fine-Rice Bonus: Applies to 33 notified fine varieties (e.g., RNR-15048, BPT-5204, HMT, Jai Sri Ram) that pass grain-fineness calliper and FAQ checks at the PPC.',
        'FAQ Quality Norms: Harvested paddy must have moisture ≤ 17%, foreign matter ≤ 1%, and damaged or sprouted grains within official limits.'
      ],
      te: [
        'సాగు రైతులందరూ అర్హులు: గ్రామ AEO ఇ-క్రాప్‌లో నమోదైన భూ యజమానులు & కౌలు రైతులు IKP / PACS / DCMS కేంద్రాల్లో ధాన్యం అమ్ముకోవచ్చు.',
        '₹500 సన్న వడ్ల బోనస్: నోటిఫై చేసిన 33 సన్న రకాలు (RNR-15048, BPT-5204, HMT, జై శ్రీరామ్) PPC లో నాణ్యత & గింజ పరిమాణ పరీక్ష పాస్ అయితే బోనస్ లభిస్తుంది.',
        'FAQ నాణ్యత ప్రమాణాలు: ధాన్యంలో తేమ 17% లోపు, చెత్త/మట్టి 1% లోపు & దెబ్బతిన్న గింజలు పరిమితికి లోబడి ఉండాలి.'
      ]
    },
    steps: {
      en: [
        'Ensure your village AEO accurately records your exact fine-paddy variety in the digital e-Crop register during crop growth—bonus eligibility starts here.',
        'Dry and clean your harvested paddy to ≤17% moisture and bring it to your assigned village PPC along with Pattadar Passbook, Aadhaar, and bank passbook copy.',
        'Witness the digital moisture test, grain-fineness check, and electronic weighing; NEVER accept arbitrary “talu/katha” weight deductions by millers—collect your printed OPMS Token & Truck Sheet receipt immediately.',
        'Track both MSP and ₹500/quintal bonus bank credit live on Telangana Paddy Procurement Portal (pps.telangana.gov.in); escalate unfair cuts to the District Civil Supplies Officer (DCSO).'
      ],
      te: [
        'పంట సాగు సమయంలోనే గ్రామ AEO ద్వారా మీ సన్న వడ్ల రకాన్ని ఇ-క్రాప్‌లో ఖచ్చితంగా నమోదు చేయించండి.',
        'కోత తర్వాత ధాన్యాన్ని 17% లోపు తేమ వచ్చేలా ఆరబెట్టి, పాస్‌బుక్, ఆధార్ & బ్యాంకు పాస్‌బుక్‌తో మీ గ్రామ PPC కి తీసుకురండి.',
        'డిజిటల్ తేమ పరీక్ష, సన్న గింజ పరీక్ష & ఎలక్ట్రానిక్ తూకం తర్వాత ప్రింటెడ్ OPMS ట్రక్ షీట్ రసీదు తీసుకోండి—తరుగు పేరుతో అక్రమ కోతలను అంగీకరించకండి.',
        'pps.telangana.gov.in లో MSP & ₹500 బోనస్ జమ స్థితిని ట్రాక్ చేయండి; సమస్య ఉంటే జిల్లా పౌర సరఫరాల అధికారికి (DCSO) ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Keep your printed OPMS Truck Sheet receipt safely until BOTH the MSP amount and the separate ₹500/quintal State bonus credit hit your bank account.',
      te: 'MSP డబ్బులతో పాటు విడిగా జమ అయ్యే ₹500/క్వింటాల్ రాష్ట్ర బోనస్ రెండూ బ్యాంకులో పడేవరకు ప్రింటెడ్ OPMS ట్రక్ షీట్ రసీదును జాగ్రత్తగా ఉంచుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Paddy Procurement Portal (OPMS & Bonus Status)', url: 'https://pps.telangana.gov.in' },
      { label: 'Telangana Agriculture Department (e-Crop & Advisories)', url: 'https://agri.telangana.gov.in' },
      { label: 'Telangana Agricultural Marketing Portal', url: 'https://agri.telangana.gov.in' }
    ],
    related: ['rythu-bharosa', 'rythu-bazar-enam-soil-card', 'drip-micro-irrigation-tgmip']
  },

  {
    id: 'drip-micro-irrigation-tgmip',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'agriculture',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'TGMIP Drip & Sprinkler Micro-Irrigation Subsidy (70%–100%)',
      te: 'TGMIP డ్రిప్ & స్ప్రింక్లర్ సూక్ష్మ నీటిపారుదల సబ్సిడీ (70%–100%)'
    },
    summary: {
      en: 'Get 70%–100% capital subsidy on drip and sprinkler systems under TGMIP—100% for SC/ST small farmers, 90% for BC/other small farmers, and 80% for medium farmers up to 5 hectares.',
      te: 'TGMIP కింద డ్రిప్ & స్ప్రింక్లర్లపై SC/ST సన్నకారు రైతులకు 100%, BC/ఇతర సన్నకారు రైతులకు 90%, మధ్యతరహా రైతులకు 80% సబ్సిడీ (5 హెక్టార్ల వరకు) పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'SC / ST Small & Marginal', value: '100% Subsidy (up to 5 acres / 2 ha)' },
        { label: 'BC & Other Small/Marginal', value: '90% Subsidy (10% farmer share)' },
        { label: 'Medium / Other Farmers', value: '80% Subsidy (up to 5 hectares / 12.5 acres)' },
        { label: 'Portal & Dept', value: 'horticulturedept.telangana.gov.in (TGMIP)' }
      ],
      te: [
        { label: 'SC / ST చిన్న & సన్నకారు', value: '100% సబ్సిడీ (5 ఎకరాల వరకు)' },
        { label: 'BC & ఇతర సన్నకారు రైతులు', value: '90% సబ్సిడీ (రైతు వాటా 10%)' },
        { label: 'మధ్యతరహా రైతులు', value: '80% సబ్సిడీ (5 హెక్టార్లు / 12.5 ఎకరాల వరకు)' },
        { label: 'పోర్టల్ & శాఖ', value: 'horticulturedept.telangana.gov.in (TGMIP)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Farmer Category (TGMIP)', 'Subsidy Percentage', 'Area Cap & Eligible Equipment'],
        te: ['రైతు కేటగిరీ (TGMIP)', 'సబ్సిడీ శాతం', 'విస్తీర్ణ పరిమితి & పరికరాలు']
      },
      rows: {
        en: [
          ['SC / ST Small & Marginal Farmers', '100% Subsidy (₹0 farmer share)', 'Up to 5 acres (2 ha) — Drip & Sprinklers'],
          ['BC & Other Small / Marginal Farmers', '90% Subsidy (10% farmer contribution)', 'Up to 5 acres (2 ha) — Drip & Sprinklers'],
          ['Medium Farmers (2 – 5 Hectares)', '80% Subsidy (20% farmer contribution)', 'Up to 5 hectares (12.5 acres) per family'],
          ['Portable Sprinklers (All Eligible Categories)', '75% – 90% per TGMIP unit-cost norm', 'Groundnut, pulses, oilseeds & field crops']
        ],
        te: [
          ['SC / ST చిన్న & సన్నకారు రైతులు', '100% సబ్సిడీ (రైతు వాటా ₹0)', '5 ఎకరాల (2 హె.) వరకు — డ్రిప్ & స్ప్రింక్లర్లు'],
          ['BC & ఇతర చిన్న/సన్నకారు రైతులు', '90% సబ్సిడీ (రైతు వాటా 10%)', '5 ఎకరాల (2 హె.) వరకు — డ్రిప్ & స్ప్రింక్లర్లు'],
          ['మధ్యతరహా రైతులు (2 – 5 హెక్టార్లు)', '80% సబ్సిడీ (రైతు వాటా 20%)', 'కుటుంబానికి 5 హెక్టార్ల (12.5 ఎకరాలు) వరకు'],
          ['పోర్టబుల్ స్ప్రింక్లర్లు (అర్హులందరికీ)', 'TGMIP యూనిట్ ధరపై 75% – 90%', 'వేరుశెనగ, పప్పుధాన్యాలు, నూనెగింజలు & పంటలకు']
        ]
      }
    },
    eligibility: {
      en: [
        'Land & Water Source: Telangana farmers holding a valid Pattadar Passbook (or RoFR patta) with an assured irrigation source (borewell, open well, farm pond, or pump).',
        'Eligible Crops: Covers horticulture crops (oil palm, mango, citrus, vegetables, flowers) and field crops (cotton, chillies, turmeric, maize, sugarcane).',
        'Area & Renewal Cap: Up to 5 hectares (12.5 acres) cumulative per family; replacement subsidy is allowed after completing the 7-year system lifespan.'
      ],
      te: [
        'భూమి & నీటి వనరు: చెల్లుబాటు అయ్యే పాస్‌బుక్ (లేదా RoFR పట్టా) మరియు పొలంలో బోర్‌వెల్, బావి లేదా ఫామ్ పాండ్ వంటి నీటి వనరు ఉన్న రైతులు అర్హులు.',
        'అర్హత గల పంటలు: ఆయిల్ పామ్, మామిడి, బత్తాయి, కూరగాయలు వంటి ఉద్యాన పంటలు మరియు పత్తి, మిర్చి, పసుపు, మొక్కజొన్న, చెరకు పంటలకు వర్తిస్తుంది.',
        'విస్తీర్ణ & పునరుద్ధరణ పరిమితి: కుటుంబానికి గరిష్టంగా 5 హెక్టార్ల (12.5 ఎకరాలు) వరకు సబ్సిడీ; 7 ఏళ్ల తర్వాత మళ్లీ కొత్త పరికరాలకు అర్హత ఉంటుంది.'
      ]
    },
    steps: {
      en: [
        'Apply online via MeeSeva or Telangana Horticulture / TGMIP portal (horticulturedept.telangana.gov.in) with Pattadar Passbook, Aadhaar, Caste certificate (for SC/ST/BC slab), and Electricity SC number / water-source proof.',
        'Select your preferred Government-empanelled ISI micro-irrigation company from the official TGMIP list—the company engineer conducts a GPS field survey and prepares the crop-spacing design.',
        'Pay only your non-subsidy farmer contribution (0% for SC/ST small farmers, 10% for BC/small, 20% for medium) directly via official online challan/DD after administrative sanction.',
        'After installation, the Mandal Horticulture Officer (MHO) performs geo-tagged verification and hands over the 5-year free warranty & agronomy service schedule.'
      ],
      te: [
        'పాస్‌బుక్, ఆధార్, కుల ధృవపత్రం (SC/ST/BC శ్లాబ్ కోసం) & కరెంట్ సర్వీస్ నంబర్‌తో మీసేవ లేదా horticulturedept.telangana.gov.in లో దరఖాస్తు చేయండి.',
        'TGMIP లో ఎంప్యానెల్ అయిన ISI కంపెనీని ఎంచుకోండి—కంపెనీ ఇంజనీర్ మీ పొలంలో GPS సర్వే చేసి డ్రిప్ డిజైన్ సిద్ధం చేస్తారు.',
        'పరిపాలనా ఆమోదం వచ్చిన తర్వాత మీ రైతు వాటాను మాత్రమే (0% / 10% / 20%) అధికారిక చలాన్/DD ద్వారా చెల్లించండి.',
        'బిగింపు పూర్తయ్యాక మండల ఉద్యాన అధికారి (MHO) జియో-ట్యాగ్ తనిఖీ చేసి 5 ఏళ్ల వారంటీ కార్డు అందజేస్తారు.'
      ]
    },
    tips: {
      en: 'Never pay cash directly to a private drip agent—always pay the 10%/20% farmer contribution ONLY against the official TGMIP sanction order and insist on ISI-marked laterals with 5-year free maintenance.',
      te: 'ప్రైవేట్ ఏజెంట్లకు చేతిలో నగదు ఇవ్వకండి—అధికారిక TGMIP శాంక్షన్ ఆర్డర్ వచ్చాకే మీ వాటా చెల్లించి 5 ఏళ్ల వారంటీ గల ISI పైపులను మాత్రమే తీసుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Horticulture Department (TGMIP Drip Subsidy)', url: 'https://horticulturedept.telangana.gov.in' },
      { label: 'Telangana Agriculture Department Portal', url: 'https://agri.telangana.gov.in' },
      { label: 'TG MeeSeva — Online Application Services', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['indira-soura-giri-solar-pumps', 'rythu-bharosa', 'rythu-bazar-enam-soil-card']
  },

  {
    id: 'rythu-bazar-enam-soil-card',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'agriculture',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Rythu Bazars, e-NAM Marketyards & Free Soil Health Cards',
      te: 'రైతు బజార్లు, e-NAM మార్కెట్ యార్డులు & ఉచిత భూసార పరీక్ష కార్డులు'
    },
    summary: {
      en: 'Sell vegetables directly at Telangana Rythu Bazars with a free Farmer ID card, use transparent e-NAM digital auctions at AMCs, and get free biennial Soil Health Cards to lower fertiliser costs.',
      te: 'ఉచిత ఫార్మర్ ID కార్డుతో రైతు బజార్లలో నేరుగా కూరగాయలు అమ్ముకోవడం, AMC లలో e-NAM పారదర్శక వేలం & ఎరువుల ఖర్చు తగ్గించే ఉచిత భూసార పరీక్ష కార్డు పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Rythu Bazar ID Card', value: 'FREE (Issued by Rythu Bazar Estate Officer)' },
        { label: 'e-NAM Marketyards', value: '50+ Telangana AMCs linked (agri.telangana.gov.in)' },
        { label: 'Soil Health Testing', value: 'FREE every 2 years (12 soil parameters)' },
        { label: 'Marketing Helpline', value: '040-24745184 · 1800-180-1551' }
      ],
      te: [
        { label: 'రైతు బజార్ ID కార్డు', value: 'ఉచితం (ఎస్టేట్ ఆఫీసర్ జారీ చేస్తారు)' },
        { label: 'e-NAM మార్కెట్ యార్డులు', value: '50+ తెలంగాణ AMC లు (agri.telangana.gov.in)' },
        { label: 'భూసార పరీక్ష (Soil Card)', value: 'ప్రతి 2 ఏళ్లకోసారి ఉచితం (12 పోషకాల పరీక్ష)' },
        { label: 'మార్కెటింగ్ హెల్ప్‌లైన్', value: '040-24745184 · 1800-180-1551' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Farmer Marketing / Testing Service', 'Official Fee', 'Direct Benefit to Farmer'],
        te: ['మార్కెటింగ్ / పరీక్ష సేవ', 'అధికారిక ఫీజు', 'రైతుకు కలిగే ప్రత్యక్ష లాభం']
      },
      rows: {
        en: [
          ['Rythu Bazar Farmer Identity Card', '₹0 (Free)', 'Direct urban stall allotment with zero middleman commission'],
          ['e-NAM Digital Auction Registration (AMC)', '₹0 (Free at AMC Gate)', 'Open competitive bidding + direct bank credit from buyers'],
          ['Rythu Bandhu Pathakam Pledge Loan (AMC)', 'Interest-free up to 180 days', '75% produce value advance while storing crop in AMC godown'],
          ['Soil Health Card (12-Parameter Lab Test)', '₹0 (Free via AEO / Lab)', 'Crop-wise exact Urea/DAP/Potash dosage (saves 15–25% cost)']
        ],
        te: [
          ['రైతు బజార్ ఫార్మర్ ఐడెంటిటీ కార్డు', '₹0 (ఉచితం)', 'కమీషన్ ఏజెంట్లు లేకుండా నగరంలో నేరుగా స్టాల్ కేటాయింపు'],
          ['e-NAM డిజిటల్ వేలం నమోదు (AMC)', '₹0 (మార్కెట్ గేట్ వద్ద ఉచితం)', 'పారదర్శక ఆన్‌లైన్ వేలం & నేరుగా బ్యాంకు ఖాతాలో చెల్లింపు'],
          ['రైతు బంధు పథకం ప్లెడ్జ్ లోన్ (AMC)', '180 రోజుల వరకు వడ్డీ రహితం', 'మార్కెట్ గోదాంలో పంట నిల్వ చేస్తే 75% విలువకు రుణం'],
          ['భూసార పరీక్ష కార్డు (12 పోషకాల ల్యాబ్)', '₹0 (AEO / ల్యాబ్ ద్వారా ఉచితం)', 'పంటకు తగిన ఎరువుల మోతాదు (15–25% ఖర్చు ఆదా)']
        ]
      }
    },
    eligibility: {
      en: [
        'Rythu Bazar ID Card: Any genuine vegetable/fruit grower (owner or tenant farmer verified by the Mandal Horticulture/Agriculture Officer) living in villages supplying nearby Rythu Bazars.',
        'e-NAM Digital Trading: Any farmer bringing cotton, chillies, turmeric, maize, pulses, or groundnut to an e-NAM Agricultural Market Committee (AMC) gets free lot assaying, electronic weighing, and SMS price alerts.',
        'Soil Health Card: Every landholding farmer in Telangana is entitled to free lab testing of soil pH, EC, Organic Carbon, N-P-K, Sulphur, Zinc, Boron, Iron, Manganese, and Copper once every 2 years.'
      ],
      te: [
        'రైతు బజార్ ID కార్డు: కూరగాయలు, ఆకుకూరలు, పండ్లు సాగు చేసే నిజమైన రైతులు (MHO/MAO ధృవీకరణతో) సమీప రైతు బజార్‌లో స్టాల్ పొందవచ్చు.',
        'e-NAM ట్రేడింగ్: పత్తి, మిర్చి, పసుపు, మొక్కజొన్న, పప్పుధాన్యాలు తెచ్చే రైతులకు AMC లో ఉచిత నాణ్యత పరీక్ష, ఎలక్ట్రానిక్ తూకం & SMS ధరల సమాచారం లభిస్తుంది.',
        'భూసార కార్డు: తెలంగాణలోని ప్రతి రైతుకు 2 ఏళ్లకోసారి ఉచితంగా 12 పోషకాల మట్టి పరీక్ష & ఎరువుల సిఫార్సు కార్డు పొందే హక్కు ఉంది.'
      ]
    },
    steps: {
      en: [
        'For a Rythu Bazar Stall: Obtain a Vegetable Cultivation Certificate from your village AEO/MHO and apply with Aadhaar & photo at the Rythu Bazar Estate Officer counter for a free Farmer ID Card.',
        'For e-NAM Marketyard Sale: Register once at the AMC entry gate with Aadhaar & bank account, get your produce lot assayed, check daily live rates on agri.telangana.gov.in, and accept the highest e-bid only if satisfied.',
        'For a Free Soil Health Card: Collect a zig-zag composite soil sample (15 cm depth) from your field, hand it to your village AEO at Rythu Vedika or district Soil Testing Lab, and download your report from soilhealth.dac.gov.in.'
      ],
      te: [
        'రైతు బజార్ స్టాల్ కోసం గ్రామ AEO/MHO వద్ద కూరగాయల సాగు ధృవపత్రం తీసుకొని, ఆధార్ & ఫోటోతో రైతు బజార్ ఎస్టేట్ ఆఫీసర్ వద్ద ఉచిత ID కార్డు పొందండి.',
        'e-NAM విక్రయం కోసం AMC గేట్ వద్ద ఆధార్ & బ్యాంకు ఖాతాతో నమోదు చేసి, agri.telangana.gov.in లో రోజువారీ ధరలు చూసి అత్యధిక బిడ్‌కు మాత్రమే అమ్మండి.',
        'ఉచిత భూసార కార్డు కోసం పొలంలో 15 సెం.మీ లోతు మట్టి నమూనాను రైతు వేదికలోని AEO కు ఇచ్చి soilhealth.dac.gov.in లో నివేదిక డౌన్‌లోడ్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'If market prices dip right after harvest, store your dry produce in the AMC godown under the Rythu Bandhu Pledge Loan scheme—you get 75% of value interest-free for 180 days so you can sell when prices recover.',
      te: 'కోత సమయంలో ధర తక్కువగా ఉంటే AMC గోదాంలో పంట నిల్వ చేసి రైతు బంధు ప్లెడ్జ్ లోన్ ద్వారా 180 రోజుల పాటు వడ్డీ లేకుండా 75% అడ్వాన్స్ పొంది, ధర పెరిగాక అమ్ముకోవచ్చు.'
    },
    officialLinks: [
      { label: 'Telangana Agricultural Marketing, Rythu Bazars & e-NAM', url: 'https://agri.telangana.gov.in' },
      { label: 'National Soil Health Card Portal (Download Report)', url: 'https://soilhealth.dac.gov.in' },
      { label: 'Telangana Agriculture Department Portal', url: 'https://agri.telangana.gov.in' }
    ],
    related: ['msp-paddy-500-bonus', 'drip-micro-irrigation-tgmip', 'rythu-bharosa']
  },

  {
    id: 'indira-soura-giri-solar-pumps',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'tribal-welfare',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Indira Soura Giri Jala Vikasam: 100% Free Tribal Solar Pumps',
      te: 'ఇందిర సౌర గిరి జల వికాసం: గిరిజన రైతులకు 100% ఉచిత సోలార్ పంపులు'
    },
    summary: {
      en: '100% State-funded off-grid solar irrigation pumps (5–7.5 HP) with drip systems and fruit-orchard support for ST farmers holding RoFR (Podu) pattas across Telangana ITDA areas.',
      te: 'తెలంగాణ ITDA ప్రాంతాల్లో RoFR (పోడు) పట్టాలు ఉన్న గిరిజన (ST) రైతులకు 100% ప్రభుత్వ ఖర్చుతో సోలార్ బోర్‌వెల్ / పంపులు (5–7.5 HP), డ్రిప్ ఇరిగేషన్ & పండ్ల తోటల అభివృద్ధి.'
    },
    facts: {
      en: [
        { label: 'Subsidy Level', value: '100% State-Funded (₹0 Farmer Contribution)' },
        { label: 'Scheme Outlay', value: '₹12,600 Cr (5-year rollout, ~6 Lakh RoFR acres)' },
        { label: 'Eligible Beneficiaries', value: 'ST Farmers with RoFR (Podu) Pattas without grid lines' },
        { label: 'Implementing Agency', value: 'Tribal Welfare / ITDAs & TGREDCO · 040-23317126' }
      ],
      te: [
        { label: 'సబ్సిడీ శాతం', value: '100% ప్రభుత్వ ఖర్చు (రైతు వాటా ₹0)' },
        { label: 'పథకం బడ్జెట్', value: '₹12,600 కోట్లు (5 ఏళ్లు, ~6 లక్షల RoFR ఎకరాలు)' },
        { label: 'అర్హులు', value: 'విద్యుత్ లైన్లు లేని RoFR (పోడు) పట్టా ST రైతులు' },
        { label: 'అమలు సంస్థలు', value: 'గిరిజన సంక్షేమ శాఖ / ITDA & TGREDCO · 040-23317126' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Scheme Package Component', 'Government Funding', 'Field Coverage / Specification'],
        te: ['పథకం ప్యాకేజీ అంశం', 'ప్రభుత్వ నిధులు', 'క్షేత్ర స్థాయి వివరాలు']
      },
      rows: {
        en: [
          ['Solar Pump Set (5 HP / 7.5 HP Off-Grid)', '100% Free (State Funded)', 'No grid electricity pole or transformer required'],
          ['Borewell / Groundwater Extraction Unit', '100% Free (Individual or Cluster)', 'Site selected via Ground Water Dept hydrogeological survey'],
          ['Drip Micro-Irrigation Kit (TGMIP Convergence)', '100% Subsidy for ST RoFR farmers', 'Delivers water across undulating agency/forest plots'],
          ['Horticulture Intercropping (Mango/Avocado/Bamboo)', '100% Saplings & Maintenance Aid', 'Turns rain-fed Podu plots into multi-year income orchards']
        ],
        te: [
          ['సోలార్ పంపు సెట్ (5 HP / 7.5 HP ఆఫ్-గ్రిడ్)', '100% ఉచితం (ప్రభుత్వ ఖర్చు)', 'విద్యుత్ స్తంభాలు లేదా ట్రాన్స్‌ఫార్మర్ అవసరం లేదు'],
          ['బోర్‌వెల్ / భూగర్భ జల వనరు', '100% ఉచితం (వ్యక్తిగత లేదా క్లస్టర్)', 'భూగర్భ జల శాఖ సర్వే ఆధారంగా స్థల ఎంపిక'],
          ['డ్రిప్ ఇరిగేషన్ (TGMIP అనుసంధానం)', 'ST RoFR రైతులకు 100% సబ్సిడీ', 'ఎత్తుపల్లాలు ఉన్న పోడు భూములకు సమర్థ నీటి సరఫరా'],
          ['ఉద్యాన పంటల అభివృద్ధి (మామిడి/వెదురు/పండ్లు)', '100% మొక్కలు & నిర్వహణ సహాయం', 'వర్షాధార పోడు భూములను స్థిర ఆదాయ తోటలుగా మార్పు']
        ]
      }
    },
    eligibility: {
      en: [
        'ST RoFR Patta Holders: Scheduled Tribe farmers holding valid Individual Forest Rights (Podu) pattas whose land lacks electric grid lines due to forest norms.',
        'Individual vs Cluster Units: Plots of 2.5+ acres qualify for individual solar borewell units; smaller contiguous RoFR plots are grouped into shared cluster units.',
        'Joint Feasibility Survey: Parcels must pass the joint hydrogeological and solar feasibility inspection by ITDA, Ground Water Department, and TGREDCO teams.'
      ],
      te: [
        'ST RoFR పట్టా రైతులు: అటవీ నిబంధనల వల్ల విద్యుత్ లైన్లు లేని RoFR (పోడు) పట్టా ఉన్న తెలంగాణ గిరిజన (ST) రైతులందరూ అర్హులు.',
        'వ్యక్తిగత లేదా క్లస్టర్ యూనిట్లు: 2.5 ఎకరాలు పైబడిన భూములకు వ్యక్తిగత యూనిట్లు, చిన్న పక్కపక్క భూములకు ఉమ్మడి (క్లస్టర్) సోలార్ బోర్‌వెల్ మంజూరవుతాయి.',
        'సంయుక్త ఫీజిబిలిటీ సర్వే: ITDA, భూగర్భ జల శాఖ & TGREDCO సంయుక్త క్షేత్ర సర్వేలో భూమి ఆమోదం పొందాలి.'
      ]
    },
    steps: {
      en: [
        'Verify your RoFR Patta copy, extent, and GPS polygon coordinates with your Village Forest Rights Committee (FRC) or Mandal Tribal Welfare Officer.',
        'Submit an enrolment request for Indira Soura Giri Jala Vikasam at your nearest ITDA Project Office (Bhadrachalam, Utnoor, Eturunagaram, Mannanur) or Mandal Parishad (MPDO) office.',
        'Attend the joint Ground Water & TGREDCO field inspection so your borewell point and shadow-free solar panel mounting spot are finalized.',
        'Upon sanction, complete installation through the designated government agency at ₹0 cost and simultaneously enrol for 100% drip irrigation and horticulture saplings.'
      ],
      te: [
        'మీ RoFR పోడు పట్టా కాపీ, విస్తీర్ణం & GPS సరిహద్దు వివరాలను గ్రామ అటవీ హక్కుల కమిటీ (FRC) లేదా మండల గిరిజన సంక్షేమ అధికారి వద్ద సరిచూసుకోండి.',
        'సమీప ITDA ప్రాజెక్ట్ ఆఫీస్ (భద్రాచలం, ఉట్నూర్, ఏటూరునాగారం, మన్ననూర్) లేదా MPDO ఆఫీసులో ఇందిర సౌర గిరి జల వికాసం కోసం నమోదు చేయించండి.',
        'భూగర్భ జల శాఖ & TGREDCO సంయుక్త క్షేత్ర సర్వేలో హాజరై బోర్ పాయింట్ & సోలార్ ప్యానెల్ స్థలాన్ని నిర్ధారించుకోండి.',
        'మంజూరైన తర్వాత ₹0 ఖర్చుతో సోలార్ పంపు, 100% డ్రిప్ ఇరిగేషన్ & ఉద్యాన మొక్కలను పొందండి.'
      ]
    },
    tips: {
      en: 'If your RoFR holding is below 2.5 acres, form a 3–5 farmer neighbour group before the ITDA survey—cluster applications get prioritized for shared 7.5 HP solar borewells.',
      te: 'మీ పోడు భూమి 2.5 ఎకరాల కంటే తక్కువ ఉంటే పక్కనున్న 3–5 మంది రైతులతో కలిసి క్లస్టర్ గ్రూపుగా దరఖాస్తు చేస్తే ఉమ్మడి 7.5 HP సోలార్ బోర్‌వెల్ త్వరగా మంజూరవుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana Tribal Welfare Department Portal', url: 'https://www.telangana.gov.in/departments/tribal-welfare/' },
      { label: 'Telangana Horticulture Dept (100% ST Drip Convergence)', url: 'https://horticulturedept.telangana.gov.in' },
      { label: 'Telangana Agriculture Department Portal', url: 'https://agri.telangana.gov.in' }
    ],
    related: ['tribal-rofr-podu-pattas-itda', 'drip-micro-irrigation-tgmip', 'rythu-bharosa']
  },

  {
    id: 'tribal-rofr-podu-pattas-itda',
    category: 'land-agriculture',
    subcategoryId: 'farming-procurement-tribal',
    subcategory: { en: 'Rythu Schemes, MSP Paddy Bonus & Tribal Farming', te: 'రైతు పథకాలు, MSP బోనస్ & గిరిజన వ్యవసాయం' },
    deptId: 'tribal-welfare',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Tribal RoFR (Podu) Forest Rights Pattas, ITDA & Girijan Cooperative (GCC)',
      te: 'గిరిజన RoFR (పోడు) అటవీ హక్కు పట్టాలు, ITDA & గిరిజన సహకార సంస్థ (GCC)'
    },
    summary: {
      en: 'Claim or verify Individual and Community Forest Rights (RoFR / Podu) pattas under FRA 2006, access Telangana ITDA services, and sell Minor Forest Produce (MFP) at guaranteed MSP via GCC.',
      te: 'అటవీ హక్కుల చట్టం 2006 కింద RoFR (పోడు) వ్యక్తిగత & సామాజిక పట్టాల నమోదు, ITDA సేవలు మరియు GCC ద్వారా అటవీ ఉత్పత్తులకు (MFP) గ్యారంటీ MSP విక్రయం వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Governing Law', value: 'Forest Rights Act (FRA), 2006 (cut-off: 13 Dec 2005)' },
        { label: 'Telangana ITDAs', value: 'Bhadrachalam, Utnoor, Eturunagaram, Mannanur' },
        { label: 'MFP Procurement', value: 'Girijan Cooperative Corporation (GCC) at MSP' },
        { label: 'Tribal Helplines', value: '040-23317126 · 14566 (SC/ST Atrocities 24×7)' }
      ],
      te: [
        { label: 'అధికార చట్టం', value: 'అటవీ హక్కుల చట్టం (FRA), 2006 (కటాఫ్: 13 డిసెంబర్ 2005)' },
        { label: 'తెలంగాణ ITDA లు', value: 'భద్రాచలం, ఉట్నూర్, ఏటూరునాగారం, మన్ననూర్' },
        { label: 'అటవీ ఉత్పత్తుల కొనుగోలు', value: 'గిరిజన సహకార సంస్థ (GCC) ద్వారా MSP ధర' },
        { label: 'గిరిజన హెల్ప్‌లైన్లు', value: '040-23317126 · 14566 (అట్రాసిటీ 24×7)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Tribal Right / ITDA Service', 'Statutory Entitlement / Support', 'Approving / Operating Body'],
        te: ['గిరిజన హక్కు / ITDA సేవ', 'చట్టపరమైన హక్కు / సహాయం', 'ఆమోదించే / నిర్వహించే సంస్థ']
      },
      rows: {
        en: [
          ['Individual Forest Rights (IFR / Podu Patta)', 'Up to 4 hectares (heritable, non-transferable)', 'Gram Sabha → SDLC → DLC (District Collector)'],
          ['Community Forest Resource Rights (CFR)', 'Village rights to graze, fish & harvest MFP', 'Gram Sabha & District Level Committee (DLC)'],
          ['GCC Minor Forest Produce (MFP) MSP', 'Guaranteed MSP for honey, tamarind, gum, mahua, adda leaf', 'GCC Shandies & Van Dhan Vikas Kendras'],
          ['Welfare Convergence on RoFR Patta', 'Rythu Bharosa ₹12k/ac + Rythu Bima ₹5L + Soura Giri', 'Agriculture, Tribal Welfare & ITDA']
        ],
        te: [
          ['వ్యక్తిగత అటవీ హక్కు (IFR / పోడు పట్టా)', '4 హెక్టార్ల వరకు (వారసత్వం కలదు, అమ్మకం నిషేధం)', 'గ్రామ సభ → SDLC → DLC (జిల్లా కలెక్టర్)'],
          ['సామాజిక అటవీ హక్కులు (CFR)', 'పశువుల మేత, చేపలు & అటవీ ఉత్పత్తుల సేకరణ హక్కు', 'గ్రామ సభ & జిల్లా స్థాయి కమిటీ (DLC)'],
          ['GCC అటవీ ఉత్పత్తుల (MFP) కొనుగోలు', 'తేనె, చింతపండు, జిగురు, ఇప్పపువ్వు, విస్తరాకులకు MSP', 'GCC సంతలు & వన్ ధన్ వికాస్ కేంద్రాలు'],
          ['RoFR పట్టాపై పథకాల అనుసంధానం', 'రైతు భరోసా ₹12 వేలు + రైతు బీమా ₹5L + సౌర గిరి', 'వ్యవసాయ, గిరిజన సంక్షేమ శాఖ & ITDA']
        ]
      }
    },
    eligibility: {
      en: [
        'FRA 2006 Cut-Off: Scheduled Tribes residing and cultivating forest land before 13 December 2005 (and Other Traditional Forest Dwellers with 3 generations / 75 years proof) qualify.',
        'Joint Title & Non-Alienation: RoFR pattas are issued jointly to both spouses, are heritable by legal heirs, and cannot be sold to non-tribals (protected by LTR 1/70).',
        'GCC MFP Procurement: Tribal families gathering wild honey, tamarind, gum karaya, mahua, or soapnuts can sell directly at GCC centres for guaranteed MSP.'
      ],
      te: [
        'FRA 2006 కటాఫ్ అర్హత: 13 డిసెంబర్ 2005 కు ముందే అటవీ భూమిలో నివసిస్తూ సాగు చేసే ST లు మరియు 3 తరాల (75 ఏళ్ల) నివాస ఆధారం గల ఇతర అటవీ నివాసులు అర్హులు.',
        'ఉమ్మడి పట్టా & అమ్మకం నిషేధం: RoFR పట్టాలు భార్యాభర్తల ఉమ్మడి పేరుపై జారీ అవుతాయి; వారసులకు చెందుతాయి కానీ గిరిజనేతరులకు అమ్మడం నిషేధం (LTR 1/70).',
        'GCC అటవీ ఉత్పత్తుల MSP: తేనె, చింతపండు, జిగురు, ఇప్పపువ్వు, కుంకుడుకాయలు సేకరించే గిరిజనులు దళారులు లేకుండా GCC కేంద్రాల్లో MSP ధరకు అమ్ముకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For a new/pending RoFR claim or succession update: Submit Form-A (Individual) or Form-B/C (Community) to your village Gram Sabha Forest Rights Committee (FRC) with satellite/elder testimony and ST community certificate.',
        'Participate in the joint FRC–Revenue–Forest physical verification survey; track file movement from Sub-Divisional Level Committee (SDLC/RDO) to District Level Committee (DLC/Collector).',
        'Once issued, ensure your RoFR Patta is seeded into Bhu Bharati / AEO portals so you automatically receive Rythu Bharosa (₹12k/acre), Rythu Bima (₹5L), and Indira Soura Giri solar irrigation.',
        'Visit your ITDA Project Office (Bhadrachalam, Utnoor, Eturunagaram, or Mannanur) or www.telangana.gov.in/departments/tribal-welfare/ for Agency grievances, GCC MFP rates, and 1/70 LTR land-restoration cases.'
      ],
      te: [
        'కొత్త/పెండింగ్ RoFR క్లెయిమ్ లేదా వారసత్వ మార్పు కోసం గ్రామ సభ అటవీ హక్కుల కమిటీకి (FRC) ఫారమ్-A (వ్యక్తిగత) లేదా ఫారమ్-B/C (సామాజిక) దరఖాస్తు సమర్పించండి.',
        'FRC–రెవెన్యూ–అటవీ శాఖల సంయుక్త క్షేత్ర సర్వేలో పాల్గొని SDLC (RDO) నుండి DLC (కలెక్టర్) ఆమోదం వరకు ట్రాక్ చేయండి.',
        'పట్టా పొందిన తర్వాత రైతు భరోసా, రైతు బీమా & ఇందిర సౌర గిరి అందేలా గ్రామ AEO / భూ భారతి పోర్టల్‌లో వివరాలు నమోదు చేయించండి.',
        'GCC కొనుగోలు ధరలు, ITDA సేవలు & 1/70 LTR భూ పునరుద్ధరణ ఫిర్యాదుల కోసం మీ ITDA ప్రాజెక్ట్ ఆఫీస్ లేదా www.telangana.gov.in/departments/tribal-welfare/ ను సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'If an RoFR claim was rejected without a reasoned written order or without Gram Sabha hearing, you have a statutory 60-day right to file a petition before the SDLC / DLC under FRA Rule 14—and call 14566 immediately if threatened with illegal eviction.',
      te: 'గ్రామ సభ విచారణ లేకుండా లేదా కారణం చెప్పకుండా RoFR దరఖాస్తు తిరస్కరిస్తే FRA రూల్ 14 కింద 60 రోజుల్లో SDLC/DLC లో అప్పీల్ చేయవచ్చు—అక్రమ తొలగింపు బెదిరింపులకు 14566 కు కాల్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Tribal Welfare Department & ITDA Portal', url: 'https://www.telangana.gov.in/departments/tribal-welfare/' },
      { label: 'Bhu Bharati Portal — RoFR & Land Records', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'Telangana Rythu Bharosa Portal', url: 'https://rythubharosa.telangana.gov.in' }
    ],
    related: ['indira-soura-giri-solar-pumps', 'rythu-bharosa', 'rythu-bima-insurance']
  },

  // =========================================================================
  // SUBCATEGORY 3: livestock-disaster (3 Atomic Guides)
  // =========================================================================
  {
    id: 'mobile-vet-clinic-1962',
    category: 'land-agriculture',
    subcategoryId: 'livestock-disaster',
    subcategory: { en: '1962 Mobile Vet, Fisheries & Disaster Relief', te: '1962 పశువైద్యం, మత్స్య & విపత్తు పరిహారం' },
    deptId: 'animal-husbandry',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: '1962 Free Mobile Veterinary Clinics & Livestock Insurance',
      te: '1962 ఉచిత మొబైల్ పశువైద్య క్లినిక్‌లు & పశువుల బీమా'
    },
    summary: {
      en: 'Dial toll-free 1962 anywhere in Telangana for a free doorstep veterinary ambulance. Covers emergency treatment, FMD/HS/PPR vaccines, Artificial Insemination, and subsidized livestock insurance.',
      te: 'తెలంగాణలో ఎక్కడి నుండైనా టోల్-ఫ్రీ 1962 కు కాల్ చేసి ఇంటి వద్దకే ఉచిత పశువైద్య అంబులెన్స్ పొందండి. అత్యవసర చికిత్స, ఉచిత టీకాలు, కృత్రిమ గర్భధారణ & సబ్సిడీ పశువుల బీమా వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Toll-Free Vet Ambulance', value: '1962 (Doorstep Mobile Veterinary Clinic)' },
        { label: 'Treatment & Vaccines', value: '100% FREE (FMD, HS, BQ, PPR, Deworming)' },
        { label: 'Livestock Insurance', value: 'Subsidized premium (50%–70% govt subsidy)' },
        { label: 'Official Portal', value: 'vahd.telangana.gov.in (Dept of Animal Husbandry)' }
      ],
      te: [
        { label: 'టోల్-ఫ్రీ వెట్ అంబులెన్స్', value: '1962 (ఇంటి వద్దకే మొబైల్ పశువైద్య క్లినిక్)' },
        { label: 'చికిత్స & టీకాలు', value: '100% ఉచితం (FMD, HS, BQ, PPR, నట్టల మందు)' },
        { label: 'పశువుల బీమా', value: 'సబ్సిడీ ప్రీమియం (50%–70% ప్రభుత్వ సబ్సిడీ)' },
        { label: 'అధికారిక పోర్టల్', value: 'vahd.telangana.gov.in (పశుసంవర్ధక శాఖ)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Veterinary / Livestock Service', 'Cost to Farmer', 'Availability & Coverage'],
        te: ['పశువైద్య / పశుసంవర్ధక సేవ', 'రైతుకు ఖర్చు', 'లభ్యత & వివరాలు']
      },
      rows: {
        en: [
          ['1962 Mobile Veterinary Clinic (MVC) Call', '₹0 (100% Free Doorstep Visit)', 'Emergency care, minor surgery & lab tests at village'],
          ['Seasonal Mass Vaccinations (FMD/HS/PPR/ET)', '₹0 (100% Free)', 'Cattle, buffaloes, sheep & goats across all mandals'],
          ['Artificial Insemination (AI) & Ear-Tagging', '₹0 – Nominal (Free at Govt Dispensary)', 'High-yield Murrah/HF/Gir semen + 12-digit Bharat Pashudhan tag'],
          ['Subsidized Livestock Mortality Insurance', '30%–50% farmer share (BPL/SC/ST lower)', 'Covers accidental/disease death of tagged milch & sheep units']
        ],
        te: [
          ['1962 మొబైల్ వెట్ క్లినిక్ (MVC) కాల్', '₹0 (100% ఉచిత ఇంటి సేవ)', 'గ్రామంలోనే అత్యవసర చికిత్స, శస్త్రచికిత్స & పరీక్షలు'],
          ['సీజనల్ సామూహిక టీకాలు (FMD/HS/PPR)', '₹0 (100% ఉచితం)', 'ఆవులు, గేదెలు, గొర్రెలు & మేకలన్నింటికీ'],
          ['కృత్రిమ గర్భధారణ (AI) & చెవి పోగు ట్యాగ్', '₹0 – నామమాత్రం (ప్రభుత్వ ఆసుపత్రిలో ఉచితం)', 'మేలుజాతి వీర్యం + 12 అంకెల భారత్ పశుధన్ ట్యాగ్'],
          ['సబ్సిడీ పశువుల మరణ బీమా', '30%–50% రైతు వాటా (SC/ST/BPL కు తక్కువ)', 'ట్యాగ్ ఉన్న పాడి పశువులు & గొర్రెల మరణానికి పరిహారం']
        ]
      }
    },
    eligibility: {
      en: [
        'All Livestock Owners: Every rural and peri-urban dairy farmer, shepherd, goat rearer, and backyard poultry keeper in Telangana can call 1962 for free doorstep doctor visits.',
        'Mandatory 12-Digit Ear-Tag: Animals must carry the free Bharat Pashudhan (INAPH) ear-tag fitted by the local Veterinary Assistant Surgeon (VAS) to claim insurance or SDRF calamity aid.',
        'Insurance Subsidy Limit: Up to 5 cattle units per household (1 cow/buffalo = 1 unit; 10 sheep/goats = 1 unit) receive 50%–70% government premium subsidy.'
      ],
      te: [
        'అన్ని పశువుల యజమానులు అర్హులు: తెలంగాణలోని ప్రతి పాడి రైతు, గొర్రెలు/మేకల పెంపకందారు & పెరటి కోళ్ల రైతు ఉచిత పశువైద్యం కోసం 1962 కు కాల్ చేయవచ్చు.',
        '12 అంకెల చెవి పోగు తప్పనిసరి: సబ్సిడీ బీమా లేదా SDRF విపత్తు పరిహారం పొందాలంటే స్థానిక VAS వేసే ఉచిత భారత్ పశుధన్ చెవి పోగు (Ear-Tag) ఉండాలి.',
        'బీమా సబ్సిడీ పరిమితి: కుటుంబానికి గరిష్టంగా 5 యూనిట్ల వరకు (1 ఆవు/గేదె లేదా 10 గొర్రెలు/మేకలు = 1 యూనిట్) 50%–70% ప్రభుత్వ ప్రీమియం సబ్సిడీ లభిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Dial toll-free 1962 from any mobile phone whenever a cow, buffalo, sheep, or goat falls sick, suffers bloat/injury, or has calving complications—share your village name and landmark.',
        'A GPS-tracked Mobile Veterinary Clinic van staffed with a qualified Veterinary Doctor and paravet arrives at your doorstep with free medicines and diagnostic kits.',
        'Get your herd fitted with free 12-digit ear-tags and registered on Bharat Pashudhan via your Mandal Veterinary Dispensary.',
        'Enrol tagged animals in subsidized Livestock Insurance through the Mandal Veterinary Officer; in case of animal death, keep the ear-tag intact and call the VAS within 24 hours for post-mortem claim settlement.'
      ],
      te: [
        'ఆవు, గేదె, గొర్రె లేదా మేక అనారోగ్యం, ఉబ్బరం, గాయం లేదా ఈత సమస్యలతో బాధపడుతుంటే వెంటనే టోల్-ఫ్రీ 1962 కు కాల్ చేసి మీ గ్రామం పేరు చెప్పండి.',
        'పశువైద్యుడు & సహాయకులతో కూడిన GPS మొబైల్ అంబులెన్స్ ఉచిత మందులతో మీ ఇంటి వద్దకే వచ్చి చికిత్స చేస్తుంది.',
        'మండల పశువైద్య ఆసుపత్రి ద్వారా మీ పశువులకు ఉచిత 12 అంకెల చెవి పోగులు వేయించి ఆన్‌లైన్‌లో నమోదు చేయించండి.',
        'ట్యాగ్ ఉన్న పశువులకు సబ్సిడీ బీమా చేయించుకోండి; పశువు మరణిస్తే చెవి పోగు తీయకుండా 24 గంటల్లోగా VAS కు సమాచారం ఇచ్చి పోస్ట్‌మార్టం ద్వారా క్లెయిమ్ పొందండి.'
      ]
    },
    tips: {
      en: 'Never remove the plastic ear-tag from a deceased insured animal before the Veterinary Doctor completes the post-mortem and photographs the tag—the insurer rejects claims without an intact tag.',
      te: 'బీమా ఉన్న పశువు మరణిస్తే పశువైద్యుడు పోస్ట్‌మార్టం & ఫోటో తీసేవరకు చెవి పోగు (Ear-Tag) అసలు తీయకండి—ట్యాగ్ లేకపోతే బీమా క్లెయిమ్ తిరస్కరిస్తారు.'
    },
    officialLinks: [
      { label: 'Telangana Veterinary & Animal Husbandry Department (VAHD)', url: 'https://vahd.telangana.gov.in' },
      { label: 'Telangana Agriculture Department Portal', url: 'https://agri.telangana.gov.in' }
    ],
    related: ['vijaya-dairy-milk-incentive', 'disaster-relief-sdrf-exgratia', 'fisheries-welfare-insurance']
  },

  {
    id: 'vijaya-dairy-milk-incentive',
    category: 'land-agriculture',
    subcategoryId: 'livestock-disaster',
    subcategory: { en: '1962 Mobile Vet, Fisheries & Disaster Relief', te: '1962 పశువైద్యం, మత్స్య & విపత్తు పరిహారం' },
    deptId: 'animal-husbandry',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Vijaya Dairy ₹4/Litre Milk Producer Incentive & Cooperatives',
      te: 'విజయ డెయిరీ పాడి రైతులకు లీటరుకు ₹4 ప్రోత్సాహకం & సహకార సంఘాలు'
    },
    summary: {
      en: 'Earn ₹4/litre State cash incentive directly in your bank account by pouring milk at Vijaya Dairy (TSDDCF) or notified cooperative societies, plus 75% subsidized fodder seed and dairy gear.',
      te: 'విజయ డెయిరీ (TSDDCF) లేదా నోటిఫై చేసిన సహకార సంఘాల్లో పాలు పోసే పాడి రైతులకు లీటరుకు ₹4 రాష్ట్ర ప్రోత్సాహకం నేరుగా బ్యాంకు ఖాతాలో జమ, అలాగే 75% సబ్సిడీ పశుగ్రాస విత్తనాలు & యంత్రాలు.'
    },
    facts: {
      en: [
        { label: 'State Milk Incentive', value: '₹4 / litre (over & above fat-based milk price)' },
        { label: 'Eligible Societies', value: 'Vijaya Dairy (TSDDCF) & Mulkanoor/Karimnagar/Nalgonda co-ops' },
        { label: 'Input Subsidies', value: 'Subsidized fodder seed, mineral mix & milking machines' },
        { label: 'Dept Portal', value: 'vahd.telangana.gov.in (Animal Husbandry & Dairy)' }
      ],
      te: [
        { label: 'రాష్ట్ర పాల ప్రోత్సాహకం', value: 'లీటరుకు ₹4 (వెన్న శాతం ఆధారిత ధరకు అదనం)' },
        { label: 'అర్హత గల సంఘాలు', value: 'విజయ డెయిరీ (TSDDCF) & ముల్కనూరు/కరీంనగర్/నల్గొండ డెయిరీలు' },
        { label: 'ఇన్‌పుట్ సబ్సిడీలు', value: 'సబ్సిడీ పశుగ్రాస విత్తనాలు, మినరల్ మిక్స్ & మిల్కింగ్ మిషన్లు' },
        { label: 'శాఖ పోర్టల్', value: 'vahd.telangana.gov.in (పశుసంవర్ధక & పాడి పరిశ్రమ)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Vijaya Dairy Farmer Benefit', 'Incentive / Subsidy Rate', 'Payment & Eligibility Rule'],
        te: ['విజయ డెయిరీ రైతు ప్రయోజనం', 'ప్రోత్సాహకం / సబ్సిడీ రేటు', 'చెల్లింపు & అర్హత నియమం']
      },
      rows: {
        en: [
          ['State Milk Producer Cash Incentive', '₹4.00 per litre (Buffalo & Cow milk)', 'Direct bank credit linked to society digital pour log'],
          ['Base Milk Procurement Price', 'Paid fortnightly by Fat% & SNF% test', 'Automated electronic milk analyser at Village BMC'],
          ['Subsidized Green Fodder Seed (SSG/Napier)', '75% Subsidy via Animal Husbandry / Dairy', 'Distributed through Mandal Veterinary & Dairy centres'],
          ['Chaff Cutters & Milking Machines', '50%–75% Subsidy (subject to annual quota)', 'For registered dairy co-op members with ≥2 milch animals']
        ],
        te: [
          ['రాష్ట్ర పాల ఉత్పత్తిదారు ప్రోత్సాహకం', 'లీటరుకు ₹4.00 (గేదె & ఆవు పాలు)', 'సంఘం డిజిటల్ పోరింగ్ రికార్డు ఆధారంగా బ్యాంకు ఖాతాలో జమ'],
          ['పాల ప్రాథమిక కొనుగోలు ధర', 'వెన్న (Fat%) & SNF% ఆధారంగా 15 రోజులకోసారి', 'గ్రామ BMC వద్ద ఎలక్ట్రానిక్ ఎనలైజర్ తనిఖీ'],
          ['సబ్సిడీ పశుగ్రాస విత్తనాలు (SSG/నేపియర్)', 'పశుసంవర్ధక / డెయిరీ ద్వారా 75% సబ్సిడీ', 'మండల పశువైద్య & డెయిరీ కేంద్రాల ద్వారా పంపిణీ'],
          ['చాఫ్ కట్టర్లు & మిల్కింగ్ యంత్రాలు', '50%–75% సబ్సిడీ (వార్షిక కోటా ప్రకారం)', '≥2 పాడి పశువులు ఉన్న సహకార సంఘం సభ్యులకు']
        ]
      }
    },
    eligibility: {
      en: [
        'Cooperative Society Members: Dairy farmers pouring milk at Vijaya Dairy (TSDDCF) or notified unions (Karimnagar, Nalgonda-Rangareddy Mother Dairy, Mulkanoor Women’s Dairy) qualify.',
        'Digital BMCU Logging: Daily milk pours must be recorded digitally at the Village Milk Collection Centre / BMCU mapped to the farmer’s Aadhaar and bank account.',
        'Private Dairies Excluded: Milk supplied to private middlemen or non-cooperative private dairies is NOT eligible for the ₹4/litre State incentive.'
      ],
      te: [
        'సహకార సంఘం సభ్యులు: విజయ డెయిరీ (TSDDCF) లేదా నోటిఫై చేసిన సంఘాల్లో (కరీంనగర్, నల్గొండ-రంగారెడ్డి మదర్ డెయిరీ, ముల్కనూరు మహిళా డెయిరీ) పాలు పోసే రైతులు అర్హులు.',
        'డిజిటల్ BMCU నమోదు: గ్రామ పాల సేకరణ కేంద్రం / BMCU లో రైతు ఆధార్ & బ్యాంకు ఖాతాకు అనుసంధానమై రోజువారీ పాలు డిజిటల్‌గా నమోదు కావాలి.',
        'ప్రైవేట్ డెయిరీలకు వర్తించదు: ప్రైవేట్ వ్యాపారులు లేదా ప్రైవేట్ డెయిరీలకు పోసే పాలకు ప్రభుత్వ ₹4/లీటర్ ప్రోత్సాహకం అందదు.'
      ]
    },
    steps: {
      en: [
        'Enrol at your village Vijaya Dairy / Cooperative Milk Society with Aadhaar, bank passbook, and herd count. If none exists, 15+ farmers can petition the District Deputy Director, TSDDCF to open one.',
        'Pour morning and evening milk at the society and verify your daily electronic slip showing Litres, Fat%, SNF%, and your Member Code.',
        'Receive fortnightly base milk payments from the society and periodic ₹4/litre State incentive releases credited directly to your Aadhaar-linked bank account.',
        'Apply via your Society Secretary or Mandal Veterinary Officer (vahd.telangana.gov.in) for 75% subsidized fodder seeds, cattle feed, and milking machines.'
      ],
      te: [
        'ఆధార్, బ్యాంకు పాస్‌బుక్ & పశువుల వివరాలతో మీ గ్రామ విజయ డెయిరీ సహకార సంఘంలో చేరండి (సంఘం లేకపోతే 15+ రైతులు జిల్లా TSDDCF డిప్యూటీ డైరెక్టర్‌కు దరఖాస్తు చేయవచ్చు).',
        'ఉదయం, సాయంత్రం పాలు పోసి ప్రతిరోజూ లీటర్లు, ఫ్యాట్%, SNF% ఉన్న ఎలక్ట్రానిక్ స్లిప్ సరిచూసుకోండి.',
        'సంఘం నుండి 15 రోజులకోసారి పాల డబ్బులు, అలాగే ప్రభుత్వం విడుదల చేసే లీటరుకు ₹4 ప్రోత్సాహకం నేరుగా బ్యాంకు ఖాతాలో పొందండి.',
        'సబ్సిడీ పశుగ్రాస విత్తనాలు, దాణా & మిల్కింగ్ యంత్రాల కోసం సొసైటీ సెక్రటరీ లేదా మండల పశువైద్య అధికారిని సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'Always verify that your Member ID at the Village Milk Collection Centre is mapped to YOUR own Aadhaar-seeded bank account so the ₹4/litre State incentive credits directly to you without passing through any intermediary.',
      te: 'గ్రామ పాల కేంద్రంలోని మీ మెంబర్ ID కి మీ సొంత ఆధార్-బ్యాంకు ఖాతా లింక్ అయిందో సరిచూసుకోండి—అప్పుడే ₹4 ప్రోత్సాహకం నేరుగా మీ ఖాతాలోనే జమ అవుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana Animal Husbandry & Dairy Department (VAHD)', url: 'https://vahd.telangana.gov.in' },
      { label: 'TG MeeSeva — Citizen Services Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['mobile-vet-clinic-1962', 'fisheries-welfare-insurance', 'rythu-bharosa']
  },

  {
    id: 'fisheries-welfare-insurance',
    category: 'land-agriculture',
    subcategoryId: 'livestock-disaster',
    subcategory: { en: '1962 Mobile Vet, Fisheries & Disaster Relief', te: '1962 పశువైద్యం, మత్స్య & విపత్తు పరిహారం' },
    deptId: 'animal-husbandry',
    officeType: 'agriculture',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Telangana Fisheries: Free Fish Seed Stocking & ₹5 Lakh Accident Cover',
      te: 'తెలంగాణ మత్స్య శాఖ: ఉచిత చేప పిల్లల పంపిణీ & ₹5 లక్షల ప్రమాద బీమా'
    },
    summary: {
      en: 'Get 100% free fish and prawn seed stocking in Telangana tanks for registered Fishermen Societies, plus ₹5 Lakh PMMSY Group Accident Insurance (₹0 premium) and subsidized nets, mopeds, and ice boxes.',
      te: 'నమోదిత మత్స్యకార సహకార సంఘాల కోసం చెరువుల్లో 100% ఉచిత చేప/రొయ్య పిల్లల విడుదల, ₹0 ప్రీమియంతో ₹5 లక్షల PMMSY ప్రమాద బీమా & సబ్సిడీ వలలు, మోపెడ్లు, ఐస్ బాక్సులు.'
    },
    facts: {
      en: [
        { label: 'Fish / Prawn Seed', value: '100% FREE Stocking in Tanks & Reservoirs' },
        { label: 'Accidental Death Cover', value: '₹5,00,000 (PMMSY Group Accident Insurance)' },
        { label: 'Permanent Disability', value: '₹5L (Total) / ₹2.5L (Partial) + ₹25k Hospital' },
        { label: 'Official Portal', value: 'fisheries.telangana.gov.in' }
      ],
      te: [
        { label: 'చేప / రొయ్య పిల్లలు', value: 'చెరువులు & రిజర్వాయర్లలో 100% ఉచిత విడుదల' },
        { label: 'ప్రమాద మరణ బీమా', value: '₹5,00,000 (PMMSY గ్రూప్ ప్రమాద బీమా)' },
        { label: 'శాశ్వత వైకల్యం', value: '₹5L (పూర్తి) / ₹2.5L (పాక్షిక) + ₹25 వేల వైద్యం' },
        { label: 'అధికారిక పోర్టల్', value: 'fisheries.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Fisheries Welfare / Scheme', 'Subsidy / Cover Amount', 'Eligible Beneficiary'],
        te: ['మత్స్య సంక్షేమ పథకం', 'సబ్సిడీ / బీమా మొత్తం', 'అర్హులైన లబ్ధిదారులు']
      },
      rows: {
        en: [
          ['Free Fish & Juvenile Prawn Seed Stocking', '100% State-Funded (₹0 to societies)', 'All registered Primary Fishermen Co-op Societies (PFCS)'],
          ['PMMSY Group Accident Insurance (Death / Total Disability)', '₹5,00,000 (₹0 Premium to fisher)', 'Active NFDB / PFCS members aged 18–70 years'],
          ['Partial Permanent Disability / Hospitalisation', '₹2,50,000 disability / ₹25,000 hospital', 'Accidents during fishing, boating, or daily work'],
          ['PMMSY Nets, Boats, Mopeds & Kiosks', '40% (General) / 60% (SC, ST & Women)', 'Registered fishers & Fisherwomen Co-op Societies']
        ],
        te: [
          ['ఉచిత చేప & రొయ్య పిల్లల పంపిణీ', '100% ప్రభుత్వ ఖర్చు (సంఘాలకు ₹0)', 'అన్ని నమోదిత ప్రాథమిక మత్స్యకార సహకార సంఘాలు (PFCS)'],
          ['PMMSY గ్రూప్ ప్రమాద బీమా (మరణం/పూర్తి వైకల్యం)', '₹5,00,000 (మత్స్యకారునికి ₹0 ప్రీమియం)', '18–70 ఏళ్ల NFDB / PFCS క్రియాశీల సభ్యులు'],
          ['పాక్షిక వైకల్యం / ఆసుపత్రి ఖర్చులు', '₹2,50,000 వైకల్యం / ₹25,000 వైద్యం', 'చేపల వేట లేదా ఇతర ప్రమాదాలకు వర్తిస్తుంది'],
          ['PMMSY వలలు, పడవలు, మోపెడ్లు & కియోస్క్‌లు', '40% (జనరల్) / 60% (SC, ST & మహిళలు)', 'నమోదిత మత్స్యకారులు & మత్స్యకార మహిళా సంఘాలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Society Membership & ID: Members of registered Primary Fishermen (PFCS) or Fisherwomen (FWCS) Cooperative Societies with valid Telangana Fisheries / NFDB Identity Cards.',
        '₹5 Lakh Accident Insurance: Active fishers aged 18–70 enrolled via the District Fisheries Officer (DFO) get ₹5 Lakh cover at ₹0 premium (100% funded by Centre/State under PMMSY).',
        'Preferential Tank Leases: Fishing rights in Gram Panchayat and Irrigation tanks are preferentially allotted to the local Fishermen Society so members keep 100% harvest revenue.'
      ],
      te: [
        'సహకార సంఘం సభ్యత్వం: నమోదిత ప్రాథమిక మత్స్యకార (PFCS) లేదా మత్స్యకార మహిళా సంఘాల్లో (FWCS) సభ్యత్వం & తెలంగాణ ఫిషరీస్ / NFDB ఐడీ కార్డు ఉండాలి.',
        '₹5 లక్షల ప్రమాద బీమా: జిల్లా మత్స్య అధికారి (DFO) ద్వారా నమోదైన 18–70 ఏళ్ల క్రియాశీల మత్స్యకారులకు ₹0 ప్రీమియంతో (100% ప్రభుత్వ చెల్లింపు) బీమా వర్తిస్తుంది.',
        'చెరువు లీజు ప్రాధాన్యత: గ్రామ & ఇరిగేషన్ చెరువుల చేపల వేట హక్కులను స్థానిక మత్స్యకార సంఘాలకే ప్రాధాన్యతతో కేటాయిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Enrol in your village Fishermen or Fisherwomen Cooperative Society and obtain your digital Fisheries Member ID Card through the District Fisheries Officer (DFO) on fisheries.telangana.gov.in.',
        'Before monsoon stocking (July–September), your society submits tank water-spread area details to the DFO for 100% free Rohu, Catla, Mrigal, and Freshwater Prawn seed release.',
        'Ensure your society updates the annual NFDB / PMMSY Group Accident Insurance member roster with Aadhaar & nominee details—zero fee to members.',
        'In case of accidental death or injury (drowning, snakebite, road accident), immediately file an FIR + Post-Mortem report and submit the claim via your District Fisheries Officer within 90 days for ₹5 Lakh settlement.'
      ],
      te: [
        'మీ గ్రామ మత్స్యకార సహకార సంఘంలో చేరి, జిల్లా మత్స్య అధికారి (DFO) ద్వారా fisheries.telangana.gov.in లో డిజిటల్ మెంబర్ ID కార్డు పొందండి.',
        'వర్షాకాలంలో (జూలై–సెప్టెంబర్) చెరువు నీటి విస్తీర్ణం వివరాలను DFO కు సమర్పించి 100% ఉచిత రోహు, కట్ల, మృగాల & రొయ్య పిల్లల విడుదలను పొందండి.',
        'ప్రతి ఏటా మీ సంఘం ద్వారా NFDB / PMMSY గ్రూప్ ప్రమాద బీమా జాబితాలో మీ ఆధార్ & నామినీ వివరాలు ఉచితంగా నమోదయ్యేలా చూసుకోండి.',
        'ప్రమాదవశాత్తు మరణం లేదా గాయం జరిగితే (నీటిలో మునగడం, పాముకాటు, రోడ్డు ప్రమాదం) FIR & పోస్ట్‌మార్టం నివేదికతో 90 రోజుల్లో DFO ద్వారా ₹5 లక్షల క్లెయిమ్ దాఖలు చేయండి.'
      ]
    },
    tips: {
      en: 'Group Accident Insurance covers registered fishers 24×7—not just while fishing in water, but also during road accidents, lightning, or snakebite—provided your NFDB/PFCS renewal is active for that year.',
      te: 'గ్రూప్ ప్రమాద బీమా కేవలం చేపలు పట్టేటప్పుడే కాకుండా రోడ్డు ప్రమాదాలు, పిడుగుపాటు, పాముకాటు వంటి అన్ని ప్రమాదాలకూ 24×7 వర్తిస్తుంది—ప్రతి ఏటా NFDB/PFCS సభ్యత్వం రెన్యువల్ చేయించుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Department of Fisheries Official Portal', url: 'https://fisheries.telangana.gov.in' },
      { label: 'Telangana Animal Husbandry & Allied Services Portal', url: 'https://vahd.telangana.gov.in' }
    ],
    related: ['disaster-relief-sdrf-exgratia', 'mobile-vet-clinic-1962', 'vijaya-dairy-milk-incentive']
  }
];

export const ATOMIC_LAND_AGRI_SOURCES = {
  'igrs-sale-deed-registration': [
    {
      type: 'act',
      title: { en: 'Registration Act, 1908 (Telangana Sale Deed Registration)', te: 'రిజిస్ట్రేషన్ చట్టం, 1908 (తెలంగాణ సేల్ డీడ్ రిజిస్ట్రేషన్)' },
      citation: { en: 'Act No. 16 of 1908 · Sec. 17 & Indian Stamp Act, 1899 (Telangana 7.5% Duty)', te: 'చట్టం నం. 16 / 1908 · సెక్షన్ 17 & భారత స్టాంప్ చట్టం, 1899 (7.5% సుంకం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2190',
      verify: { en: 'Verify Section 17 mandatory registration of immovable property sale deeds and Section 32 presentation rules.', te: 'సెక్షన్ 17 తప్పనిసరి సేల్ డీడ్ రిజిస్ట్రేషన్ & సెక్షన్ 32 సమర్పణ నిబంధనలు పరిశీలించండి.' }
    },
    {
      type: 'act',
      title: { en: 'Indian Stamp Act, 1899 (as amended in Telangana — Sale Conveyance Duty)', te: 'భారత స్టాంప్ చట్టం, 1899 (తెలంగాణ సవరణలు — సేల్ డ్యూటీ)' },
      citation: { en: 'Act No. 2 of 1899 · Schedule I-A Art. 47-A (5.5% Stamp + 1.5% Transfer + 0.5% Reg)', te: 'చట్టం నం. 2 / 1899 · షెడ్యూల్ I-A ఆర్టికల్ 47-A (7.5% మొత్తం సుంకం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Indian+Stamp+Act+1899',
      verify: { en: 'Verify statutory stamp duty calculation on higher of sale price or IGRS guideline market value.', te: 'అమ్మకపు ధర లేదా IGRS మార్కెట్ విలువలో ఏది ఎక్కువైతే దానిపై స్టాంప్ డ్యూటీ నిబంధన చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login, Duty Calculator & SRO Slot Booking', te: 'IGRS తెలంగాణ — సిటిజన్ లాగిన్, సుంకం లెక్కింపు & SRO స్లాట్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Prepare sale deed data entry, calculate 7.5% duty, generate IFMIS e-Challan, and book Sub-Registrar slots.', te: 'సేల్ డీడ్ వివరాలు నమోదు చేసి 7.5% సుంకం లెక్కింపు, IFMIS ఇ-చలాన్ & SRO స్లాట్ బుక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Non-Agricultural Market Value Lookup', te: 'IGRS తెలంగాణ — వ్యవసాయేతర మార్కెట్ విలువ తనిఖీ' },
      url: 'https://registration.telangana.gov.in/TGMV_Client/NonAgri.htm',
      verify: { en: 'Check official per-sq.yd / per-sq.ft guideline values for urban plots, flats, and independent houses.', te: 'ప్లాట్లు, ఫ్లాట్లు & ఇళ్ల అధికారిక గైడ్‌లైన్ మార్కెట్ విలువను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Encumbrance Certificate (EC) Direct Search', te: 'IGRS తెలంగాణ — ఎన్‌కంబరెన్స్ (EC) ప్రత్యక్ష శోధన' },
      url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm',
      verify: { en: 'Verify 30-year chain of link documents and check for active mortgages before signing a sale deed.', te: 'సేల్ డీడ్ ముందు 30 ఏళ్ల లింక్ డాక్యుమెంట్లు & తనఖా వివరాలను ఉచితంగా తనిఖీ చేయండి.' }
    }
  ],
  'igrs-gift-deed-registration': [
    {
      type: 'act',
      title: { en: 'Registration Act, 1908 & Indian Stamp Act, 1899 (Telangana Family Gift Concession)', te: 'రిజిస్ట్రేషన్ చట్టం, 1908 & స్టాంప్ చట్టం, 1899 (కుటుంబ గిఫ్ట్ 2% రాయితీ)' },
      citation: { en: 'Act No. 16 of 1908 · Sec. 17(1)(a) & Stamp Act Schedule I-A (2% Family Gift)', te: 'చట్టం నం. 16 / 1908 · సెక్షన్ 17(1)(a) & స్టాంప్ చట్టం (2% కుటుంబ గిఫ్ట్)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2190',
      verify: { en: 'Verify mandatory registration of immovable property gift deeds under Section 17(1)(a) and Telangana family stamp duty rules.', te: 'సెక్షన్ 17(1)(a) కింద స్థిరాస్తి గిఫ్ట్ డీడ్ తప్పనిసరి రిజిస్ట్రేషన్ & కుటుంబ రాయితీ నిబంధనలు చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Maintenance & Welfare of Parents and Senior Citizens Act, 2007', te: 'తల్లిదండ్రులు & వృద్ధుల పోషణ, సంక్షేమ చట్టం, 2007' },
      citation: { en: 'Act No. 56 of 2007 · Sec. 23 (Revocation of Conditional Gift Deeds)', te: 'చట్టం నం. 56 / 2007 · సెక్షన్ 23 (పోషణ షరతు గిఫ్ట్ డీడ్ రద్దు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2033',
      verify: { en: 'Read Section 23 rules allowing senior citizens to void conditional gift deeds through the RDO Tribunal.', te: 'వృద్ధులు పోషణ షరతుతో ఇచ్చిన గిఫ్ట్ డీడ్‌ను RDO ట్రిబ్యునల్ ద్వారా రద్దు చేసే సెక్షన్ 23 నిబంధన చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login (Family Gift Duty & Slot)', te: 'IGRS తెలంగాణ — కుటుంబ గిఫ్ట్ డీడ్ సుంకం & స్లాట్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Confirm exact concessional 2% family gift stamp duty, registration fee caps, and book SRO appointment.', te: 'కుటుంబ గిఫ్ట్ 2% రాయితీ స్టాంప్ డ్యూటీ & రిజిస్ట్రేషన్ ఫీజు పరిమితులను నిర్ధారించి స్లాట్ బుక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Unit Rate Market Value Lookup', te: 'IGRS తెలంగాణ — యూనిట్ రేట్ మార్కెట్ విలువ శోధన' },
      url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm',
      verify: { en: 'Look up official district-wise property market value on which gift stamp duty is calculated.', te: 'గిఫ్ట్ స్టాంప్ డ్యూటీ లెక్కించే జిల్లా వారీ అధికారిక మార్కెట్ విలువను చూడండి.' }
    }
  ],
  'igrs-partition-deed-registration': [
    {
      type: 'act',
      title: { en: 'Registration Act, 1908 (Mandatory Registration of Partition Deeds)', te: 'రిజిస్ట్రేషన్ చట్టం, 1908 (పార్టిషన్ డీడ్ తప్పనిసరి రిజిస్ట్రేషన్)' },
      citation: { en: 'Act No. 16 of 1908 · Sec. 17 & Sec. 49 (Admissibility of Registered Partition)', te: 'చట్టం నం. 16 / 1908 · సెక్షన్ 17 & సెక్షన్ 49 (రిజిస్టర్డ్ పంపకం చెల్లుబాటు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2190',
      verify: { en: 'Verify Section 17 mandatory registration of immovable property partitions and Section 49 bar on unregistered partition papers.', te: 'సెక్షన్ 17 తప్పనిసరి పార్టిషన్ రిజిస్ట్రేషన్ & సెక్షన్ 49 కింద రిజిస్టర్ కాని కాగితాల అనర్హతను చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Indian Stamp Act, 1899 (as amended in Telangana — 0.5% Family Partition)', te: 'భారత స్టాంప్ చట్టం, 1899 (తెలంగాణ 0.5% కుటుంబ పంపకం సుంకం)' },
      citation: { en: 'Act No. 2 of 1899 · Schedule I-A Art. 40 (Largest Share Exclusion & 0.5% Duty)', te: 'చట్టం నం. 2 / 1899 · ఆర్టికల్ 40 (అతిపెద్ద వాటా మినహాయింపు & 0.5% సుంకం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Indian+Stamp+Act+1899',
      verify: { en: 'Verify Article 40 rule excluding the largest single share from the stamp duty valuation base.', te: 'అతిపెద్ద వాటాను మినహాయించి మిగిలిన వాటాలపైనే స్టాంప్ డ్యూటీ లెక్కించే ఆర్టికల్ 40 నిబంధన చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login & Partition Deed Registration', te: 'IGRS తెలంగాణ — పార్టిషన్ డీడ్ నమోదు & స్లాట్ బుకింగ్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Compute 0.5% concessional family partition stamp duty on separated shares and schedule SRO registration.', te: 'విభజించిన వాటాలపై 0.5% కుటుంబ పంపకం స్టాంప్ డ్యూటీ లెక్కించి SRO స్లాట్ బుక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Official Market Value Lookup', te: 'IGRS తెలంగాణ — అధికారిక మార్కెట్ విలువ శోధన' },
      url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm',
      verify: { en: 'Determine guideline value of each separated share to compute partition duty accurately.', te: 'ప్రతి విభజించిన వాటా మార్కెట్ విలువను ఖచ్చితంగా లెక్కించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal — Agricultural Partition & Mutation', te: 'భూ భారతి తెలంగాణ పోర్టల్ — వ్యవసాయ భూమి పంపకం & మ్యుటేషన్' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Process agricultural family partition and obtain separate individual Pattadar Passbooks.', te: 'వ్యవసాయ భూమి కుటుంబ పంపకం పూర్తి చేసి వేర్వేరు పట్టాదార్ పాస్‌బుక్‌లు పొందండి.' }
    }
  ],
  'igrs-will-registration': [
    {
      type: 'act',
      title: { en: 'Registration Act, 1908 (Will Registration & Sealed Safe Custody)', te: 'రిజిస్ట్రేషన్ చట్టం, 1908 (వీలునామా నమోదు & సీల్డ్ కవర్ కస్టడీ)' },
      citation: { en: 'Act No. 16 of 1908 · Sec. 18(e), Sec. 40–46 & Book-3 Confidentiality', te: 'చట్టం నం. 16 / 1908 · సెక్షన్ 18(e), 40–46 & Book-3 గోప్యత' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2190',
      verify: { en: 'Verify optional registration of Wills at any SRO (Sec. 18(e)), sealed-cover deposit with District Registrar (Sec. 42), and Book-3 confidentiality.', te: 'ఏ SRO లోనైనా వీలునామా నమోదు (సెక్షన్ 18(e)), సీల్డ్ కవర్ కస్టడీ (సెక్షన్ 42) & Book-3 గోప్యత నిబంధనలు చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Indian Succession Act, 1925 (Execution, Witnesses & Revocation of Wills)', te: 'భారత వారసత్వ చట్టం, 1925 (వీలునామా రచన, సాక్షులు & రద్దు)' },
      citation: { en: 'Act No. 39 of 1925 · Sec. 59–63 & Sec. 70 (Two-Witness Attestation)', te: 'చట్టం నం. 39 / 1925 · సెక్షన్ 59–63 & సెక్షన్ 70 (ఇద్దరు సాక్షుల నిబంధన)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Indian+Succession+Act+1925',
      verify: { en: 'Verify testamentary capacity (Sec. 59), mandatory attestation by 2 independent witnesses (Sec. 63), and right to revoke anytime (Sec. 70).', te: 'వీలునామా రాసే అర్హత (సెక్షన్ 59), ఇద్దరు స్వతంత్ర సాక్షుల సంతకం (సెక్షన్ 63) & రద్దు హక్కు (సెక్షన్ 70) చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login (Will Registration Slot)', te: 'IGRS తెలంగాణ — వీలునామా రిజిస్ట్రేషన్ స్లాట్ బుకింగ్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Book Sub-Registrar Office appointment for ₹0 stamp duty, ₹1,000 fee Will registration (Book-3).', te: '₹0 స్టాంప్ డ్యూటీ & ₹1,000 ఫీజుతో Book-3 వీలునామా రిజిస్ట్రేషన్ స్లాట్ బుక్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Citizen Portal & Document Services', te: 'TG మీసేవ — పౌర సేవల పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access related Revenue/Registration citizen services and track application statuses.', te: 'సంబంధిత రెవెన్యూ/రిజిస్ట్రేషన్ సేవలు & దరఖాస్తు స్థితిని తనిఖీ చేయండి.' }
    }
  ],
  'igrs-encumbrance-certified-copy': [
    {
      type: 'act',
      title: { en: 'Registration Act, 1908 (Section 22A Prohibited List, EC & Certified Copies)', te: 'రిజిస్ట్రేషన్ చట్టం, 1908 (సెక్షన్ 22A నిషేధిత జాబితా, EC & సర్టిఫైడ్ కాపీలు)' },
      citation: { en: 'Act No. 16 of 1908 · Sec. 22A (Telangana Amendment) & Sec. 57 (Public Inspection/CC)', te: 'చట్టం నం. 16 / 1908 · సెక్షన్ 22A & సెక్షన్ 57 (EC & సర్టిఫైడ్ కాపీ హక్కు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2190',
      verify: { en: 'Verify statutory right to inspect Book-1 indexes and obtain Certified Copies (Sec. 57) and prohibition of Govt/Assigned/Waqf/Endowment transfers (Sec. 22A).', te: 'సెక్షన్ 57 కింద Book-1 సర్టిఫైడ్ కాపీల హక్కు & సెక్షన్ 22A నిషేధిత ఆస్తుల నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Free Online Encumbrance Certificate (EC) Search', te: 'IGRS తెలంగాణ — ఉచిత ఆన్‌లైన్ EC శోధన' },
      url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm',
      verify: { en: 'Pull instant free 30-year encumbrance statements by document number or property survey/house number.', te: 'డాక్యుమెంట్ నంబర్ లేదా సర్వే/ఇంటి నంబర్ ద్వారా 30 ఏళ్ల EC వివరాలను ఉచితంగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Section 22A Prohibited Properties Search', te: 'IGRS తెలంగాణ — సెక్షన్ 22A నిషేధిత ఆస్తుల శోధన' },
      url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm',
      verify: { en: 'Verify whether any rural survey number or urban plot is blocked as Govt, Assigned, Waqf, or Endowment land.', te: 'ప్రభుత్వ, అసైన్డ్, వక్ఫ్ లేదా దేవాదాయ నిషేధిత జాబితాలో ఆస్తి ఉందో లేదో తక్షణమే తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login (Digitally Signed EC & Certified Copy)', te: 'IGRS తెలంగాణ — డిజిటల్ EC & సర్టిఫైడ్ కాపీ (CC)' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Apply online for digitally signed Encumbrance Certificates and Certified Copies of lost deeds.', te: 'సంతకం గల EC & పోయిన దస్తావేజుల సర్టిఫైడ్ కాపీ (CC) కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.' }
    }
  ],
  'f-line-land-boundary-survey': [
    {
      type: 'act',
      title: { en: 'Telangana Survey and Boundaries Act, 1923 & Telangana Bhu Bharati Act, 2025', te: 'తెలంగాణ సర్వే & బౌండరీస్ చట్టం, 1923 & భూ భారతి చట్టం, 2025' },
      citation: { en: 'Telangana Act VIII of 1923 · Sec. 10–14 & Bhu Bharati Licensed Surveyor Rules', te: 'తెలంగాణ చట్టం VIII / 1923 · సెక్షన్ 10–14 & భూ భారతి సర్వే నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Survey+and+Boundaries+Act+1923',
      verify: { en: 'Verify mandatory advance notice to neighbouring pattadars, Tippon boundary demarcation powers, and statutory survey appeal hierarchy (RDO/AD Survey).', te: 'పక్క రైతులకు తప్పనిసరి నోటీసు, టిప్పన్ హద్దుల నిర్ధారణ & సర్వే అప్పీల్ నిబంధనలను పరిశీలించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal — Land Survey & Maps', te: 'భూ భారతి తెలంగాణ పోర్టల్ — భూ సర్వే & మ్యాప్‌లు' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Access Bhu Bharati survey services, Licensed Surveyor framework, and ROR/map details.', te: 'భూ భారతి సర్వే సేవలు, లైసెన్స్డ్ సర్వేయర్ & భూ మ్యాప్ వివరాలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official F-Line Survey & Tippon Application Forms', te: 'TG మీసేవ — F-Line సర్వే & టిప్పన్ అధికారిక ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official MeeSeva F-Line Demarcation, Sub-Division, and Tippon copy application forms.', te: 'F-Line సరిహద్దు సర్వే, సబ్-డివిజన్ & టిప్పన్ కాపీ ఫారాలు డౌన్‌లోడ్ చేసుకోండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Application Status Tracker', te: 'TG మీసేవ — దరఖాస్తు స్థితి తనిఖీ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track your F-Line petition assignment, Surveyor notice date, and Panchnama completion status.', te: 'మీ F-Line పిటిషన్, సర్వేయర్ నోటీసు & పంచనామా స్థితిని ట్రాక్ చేయండి.' }
    }
  ],
  'nala-land-conversion': [
    {
      type: 'act',
      title: { en: 'Telangana Agricultural Land (Conversion for Non-Agricultural Purposes) Act, 2006', te: 'తెలంగాణ వ్యవసాయ భూమి (వ్యవసాయేతర వినియోగ మార్పిడి — NALA) చట్టం, 2006' },
      citation: { en: 'Telangana Act No. 3 of 2006 · Sec. 3–7 (2% Urban / 3% Rural Tax & 50% Penalty)', te: 'తెలంగాణ చట్టం నం. 3 / 2006 · సెక్షన్ 3–7 (పట్టణ 2% / గ్రామీణ 3% & 50% జరిమానా)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Agricultural+Land+Conversion+for+Non-Agricultural+Purposes+Act+2006',
      verify: { en: 'Verify statutory NALA conversion tax rates, 50% penalty for unauthorised conversion (Sec. 6), and agricultural-structure exemptions (Sec. 7).', te: 'NALA పన్ను రేట్లు, అనుమతి లేని మార్పిడిపై 50% జరిమానా (సెక్షన్ 6) & వ్యవసాయ గోదాం మినహాయింపు (సెక్షన్ 7) చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal — Online NALA Land Conversion', te: 'భూ భారతి తెలంగాణ పోర్టల్ — ఆన్‌లైన్ NALA భూ మార్పిడి' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Apply online for agricultural to non-agricultural NALA conversion (2% urban / 3% rural) and download proceedings.', te: 'వ్యవసాయ భూమిని NALA గా (పట్టణ 2% / గ్రామీణ 3%) మార్చడానికి ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Official Basic Market Value Lookup', te: 'IGRS తెలంగాణ — ప్రాథమిక మార్కెట్ విలువ తనిఖీ' },
      url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm',
      verify: { en: 'Verify the per-acre agricultural guideline value used to calculate the 2% / 3% NALA conversion tax.', te: '2% / 3% NALA పన్ను లెక్కింపుకు ఆధారమైన ఎకరం మార్కెట్ విలువను తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Revenue & NALA Application Forms', te: 'TG మీసేవ — రెవెన్యూ & NALA దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official Revenue / NALA application formats and required supporting checklists.', te: 'అధికారిక రెవెన్యూ / NALA దరఖాస్తు ఫారాలు డౌన్‌లోడ్ చేసుకోండి.' }
    }
  ],
  'state-archives-sethwar-khasra': [
    {
      type: 'act',
      title: { en: 'Telangana Public Records & Revenue Archives Rules (GOIR)', te: 'తెలంగాణ పబ్లిక్ రికార్డ్స్ & రెవెన్యూ ఆర్కైవ్స్ నిబంధనలు (GOIR)' },
      citation: { en: 'Telangana Revenue & State Archives Dept. G.O.s · Certified Sethwar, Wasool Baqi & Khasra Rules', te: 'తెలంగాణ రెవెన్యూ & స్టేట్ ఆర్కైవ్స్ శాఖ G.O. లు · సేత్వార్, వసూల్ బాకీ & ఖాస్రా నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Revenue and State Archives G.O.s governing certified copies and Urdu translations of Nizam-era Sethwar and 1954–55 Khasra Pahani registers.', te: 'సేత్వార్, వసూల్ బాకీ & 1954–55 ఖాస్రా పహాణీ సర్టిఫైడ్ కాపీలు, ఉర్దూ అనువాదాలపై రెవెన్యూ/ఆర్కైవ్స్ G.O. లను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Archives & Research Institute (TSARI, Tarnaka)', te: 'తెలంగాణ స్టేట్ ఆర్కైవ్స్ & రీసెర్చ్ ఇన్‌స్టిట్యూట్ (తార్నాక)' },
      url: 'https://tgarchives.org',
      verify: { en: 'Official portal for historical Sethwar, Wasool Baqi, 1954–55 Khasra Pahani copies, and Urdu-to-English translations.', te: 'సేత్వార్, వసూల్ బాకీ, 1954–55 ఖాస్రా పహాణీ కాపీలు & ఉర్దూ అనువాదాల అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal — Land Record Appeals', te: 'భూ భారతి తెలంగాణ పోర్టల్ — భూ రికార్డుల అప్పీళ్లు' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Use certified Sethwar & Khasra Pahani copies to resolve Bhu Bharati title disputes and Part-B corrections.', te: 'సేత్వార్ & ఖాస్రా పహాణీ ఆధారంగా భూ భారతి వివాదాలు & పార్ట్-B సవరణలు చేసుకోండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Revenue Record Copy Forms', te: 'TG మీసేవ — పాత రెవెన్యూ రికార్డుల ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access MeeSeva certified copy request forms for old Pahanis and village revenue extracts.', te: 'పాత పహాణీ & రెవెన్యూ రికార్డుల సర్టిఫైడ్ కాపీ ఫారాలు పొందండి.' }
    }
  ],
  'rythu-bharosa': [
    {
      type: 'act',
      title: { en: 'Telangana Agriculture & Cooperation Dept. — Rythu Bharosa Operational G.O.s', te: 'తెలంగాణ వ్యవసాయ & సహకార శాఖ — రైతు భరోసా మార్గదర్శక G.O. లు' },
      citation: { en: 'Telangana Agriculture & Cooperation Dept. G.O.s on GOIR · ₹12,000/Acre Cultivable Land DBT', te: 'తెలంగాణ వ్యవసాయ శాఖ G.O. లు (GOIR) · ఎకరానికి ₹12,000 సాగు భూమి DBT పథకం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Rythu Bharosa G.O. guidelines on ₹6,000/acre seasonal payouts, RoFR eligibility, and exclusion of NALA/non-cultivable lands.', te: 'సీజన్‌కు ₹6,000/ఎకరం చెల్లింపు, RoFR అర్హత & NALA/సాగుకు పనికిరాని భూముల మినహాయింపు G.O. లను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Rythu Bharosa Official Portal', te: 'తెలంగాణ రైతు భరోసా అధికారిక పోర్టల్' },
      url: 'https://rythubharosa.telangana.gov.in',
      verify: { en: 'Check ₹12,000/acre/year Rythu Bharosa scheme guidelines, beneficiary updates, and seasonal payout status.', te: 'ఎకరానికి ₹12,000 రైతు భరోసా మార్గదర్శకాలు & సీజన్ చెల్లింపు స్థితి తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture Portal', te: 'తెలంగాణ వ్యవసాయ శాఖ పోర్టల్' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Verify official Rythu Vedika AEO guidelines, crop advisories, and farmer welfare circulars.', te: 'రైతు వేదిక AEO మార్గదర్శకాలు & వ్యవసాయ శాఖ ఉత్తర్వులు పరిశీలించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal — Passbook & Land Verification', te: 'భూ భారతి పోర్టల్ — పాస్‌బుక్ & సాగు భూమి తనిఖీ' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Verify that your cultivable agricultural land extent is accurately recorded for Rythu Bharosa DBT.', te: 'రైతు భరోసా కోసం మీ సాగు భూమి విస్తీర్ణం & పాస్‌బుక్ సరిగ్గా నమోదయ్యాయో తనిఖీ చేయండి.' }
    }
  ],
  'indiramma-atma-bharosa': [
    {
      type: 'act',
      title: { en: 'Telangana Agriculture & PR&RD Dept. — Indiramma Atma Bharosa G.O.s', te: 'తెలంగాణ వ్యవసాయ & పంచాయతీరాజ్ శాఖ — ఇందిరమ్మ ఆత్మీయ భరోసా G.O. లు' },
      citation: { en: 'Telangana Agriculture & Rural Development Dept. G.O.s on GOIR · ₹12,000/Year Landless Labour Aid', te: 'తెలంగాణ వ్యవసాయ & గ్రామీణాభివృద్ధి శాఖ G.O. లు (GOIR) · భూమిలేని కూలీలకు ₹12,000/ఏడాది' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Indiramma Atma Bharosa G.O. norms on ≥20 MGNREGS work days, zero-landholding checks, and Gram Sabha approval.', te: '≥20 రోజుల MGNREGS పని, భూమిలేని కుటుంబ నిర్ధారణ & గ్రామ సభ ఆమోదంపై అధికారిక G.O. లను పరిశీలించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture Portal', te: 'తెలంగాణ వ్యవసాయ శాఖ అధికారిక పోర్టల్' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Official state updates on Indiramma Atma Bharosa ₹12,000/year assistance for landless agricultural labour families.', te: 'భూమిలేని వ్యవసాయ కూలీల ఇందిరమ్మ ఆత్మీయ భరోసా (₹12,000/ఏడాది) అధికారిక వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Rythu Bharosa Portal', te: 'తెలంగాణ రైతు భరోసా పోర్టల్' },
      url: 'https://rythubharosa.telangana.gov.in',
      verify: { en: 'Verify rural agricultural assistance framework and zero-landholding cross-verification rules.', te: 'గ్రామీణ వ్యవసాయ సహాయం & భూమిలేని కుటుంబాల తనిఖీ నిబంధనలు పరిశీలించండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Citizen Grievance & Welfare Services', te: 'TG మీసేవ — పౌర ఫిర్యాదులు & సంక్షేమ సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track citizen welfare applications and related certificate services across rural Telangana.', te: 'సంక్షేమ దరఖాస్తులు & సంబంధిత ధృవపత్రాల స్థితిని తనిఖీ చేయండి.' }
    }
  ],
  'msp-paddy-500-bonus': [
    {
      type: 'act',
      title: { en: 'Telangana Civil Supplies & Agriculture Dept. — Paddy MSP & ₹500 Fine-Rice Bonus G.O.s', te: 'తెలంగాణ పౌర సరఫరాలు & వ్యవసాయ శాఖ — వడ్ల MSP & ₹500 సన్న వడ్ల బోనస్ G.O. లు' },
      citation: { en: 'Telangana Consumer Affairs, Food & Civil Supplies Dept. G.O.s on GOIR · 33 Fine Varieties Bonus', te: 'తెలంగాణ పౌర సరఫరాల శాఖ G.O. లు (GOIR) · 33 సన్న రకాలకు ₹500 బోనస్ & OPMS నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify seasonal paddy procurement G.O.s listing the 33 notified fine-rice varieties, ₹500/quintal bonus rules, and ≤17% FAQ moisture standards.', te: '33 సన్న వడ్ల రకాల జాబితా, క్వింటాలుకు ₹500 బోనస్ & ≤17% తేమ ప్రమాణాలపై అధికారిక G.O. లను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Paddy Procurement Portal (OPMS / ₹500 Bonus)', te: 'తెలంగాణ ధాన్యం కొనుగోలు పోర్టల్ (OPMS / ₹500 బోనస్)' },
      url: 'https://pps.telangana.gov.in',
      verify: { en: 'Track PPC procurement centres, OPMS Truck Sheets, MSP payouts, and ₹500/quintal fine-paddy bonus credits.', te: 'కొనుగోలు కేంద్రాలు, OPMS ట్రక్ షీట్లు, MSP & ₹500 సన్న వడ్ల బోనస్ చెల్లింపు స్థితి చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture (e-Crop & 33 Fine Varieties)', te: 'తెలంగాణ వ్యవసాయ శాఖ (ఇ-క్రాప్ & 33 సన్న రకాలు)' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Verify the notified list of 33 fine-rice varieties and seasonal e-Crop booking rules.', te: 'నోటిఫై చేసిన 33 సన్న వడ్ల రకాల జాబితా & ఇ-క్రాప్ నమోదు నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Agricultural Marketing Department', te: 'తెలంగాణ వ్యవసాయ మార్కెటింగ్ శాఖ' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Compare daily AMC mandi prices and official procurement alerts across Telangana.', te: 'రాష్ట్రంలోని మార్కెట్ యార్డుల రోజువారీ ధరలు & కొనుగోలు సమాచారం చూడండి.' }
    }
  ],
  'drip-micro-irrigation-tgmip': [
    {
      type: 'act',
      title: { en: 'Telangana Agriculture & Horticulture Dept. — TGMIP Micro-Irrigation Subsidy G.O.s', te: 'తెలంగాణ వ్యవసాయ & ఉద్యాన శాఖ — TGMIP సూక్ష్మ నీటిపారుదల సబ్సిడీ G.O. లు' },
      citation: { en: 'Telangana Agriculture & Cooperation (Horticulture) Dept. G.O.s on GOIR · 100%/90%/80% Slabs', te: 'తెలంగాణ ఉద్యాన శాఖ G.O. లు (GOIR) · 100% (SC/ST), 90% (BC/సన్నకారు) & 80% సబ్సిడీ' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official TGMIP unit-cost norms, 100%/90%/80% farmer subsidy slabs, 5-hectare ceiling, and 5-year ISI warranty obligations.', te: 'TGMIP యూనిట్ ధరలు, 100%/90%/80% సబ్సిడీ శ్లాబులు, 5 హెక్టార్ల పరిమితి & 5 ఏళ్ల వారంటీ G.O. లు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Horticulture Department (TGMIP Drip & Sprinkler Subsidy)', te: 'తెలంగాణ ఉద్యాన శాఖ (TGMIP డ్రిప్ & స్ప్రింక్లర్ సబ్సిడీ)' },
      url: 'https://horticulturedept.telangana.gov.in',
      verify: { en: 'Official portal for 100% (SC/ST), 90% (BC/Small), and 80% (Medium) micro-irrigation subsidies and empanelled suppliers.', te: '100% (SC/ST), 90% (BC/సన్నకారు) & 80% (మధ్యతరహా) డ్రిప్ సబ్సిడీ & ఎంప్యానెల్ కంపెనీల వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture Portal', te: 'తెలంగాణ వ్యవసాయ శాఖ పోర్టల్' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Access integrated crop irrigation advisories and farmer subsidy guidelines.', te: 'సమగ్ర నీటిపారుదల సూచనలు & రైతు సబ్సిడీ మార్గదర్శకాలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Horticulture & TGMIP Application Portal', te: 'TG మీసేవ — ఉద్యాన & TGMIP దరఖాస్తు పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Submit and track MeeSeva micro-irrigation subsidy registrations.', te: 'మీసేవ ద్వారా సూక్ష్మ నీటిపారుదల సబ్సిడీ దరఖాస్తు స్థితి తనిఖీ చేయండి.' }
    }
  ],
  'rythu-bazar-enam-soil-card': [
    {
      type: 'act',
      title: { en: 'Telangana Agricultural Produce and Livestock Markets Act, 1966', te: 'తెలంగాణ వ్యవసాయ ఉత్పత్తులు & పశువుల మార్కెట్ల చట్టం, 1966' },
      citation: { en: 'Telangana Act No. 16 of 1966 · AMC e-NAM Trading, Rythu Bazars & Pledge Loans', te: 'తెలంగాణ చట్టం నం. 16 / 1966 · AMC e-NAM వేలం, రైతు బజార్లు & ప్లెడ్జ్ లోన్ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Agricultural+Produce+and+Livestock+Markets+Act+1966',
      verify: { en: 'Verify statutory rules governing Agricultural Market Committees (AMCs), transparent electronic trading (e-NAM), and Rythu Bazar farmer stalls.', te: 'వ్యవసాయ మార్కెట్ కమిటీలు (AMC), e-NAM పారదర్శక వేలం & రైతు బజార్ స్టాళ్ల చట్టపరమైన నిబంధనలు చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Telangana Agriculture & Marketing Dept. — Rythu Bazar & Soil Health G.O.s', te: 'తెలంగాణ వ్యవసాయ & మార్కెటింగ్ శాఖ — రైతు బజార్ & భూసార పరీక్ష G.O. లు' },
      citation: { en: 'Telangana Agriculture & Cooperation Dept. G.O.s on GOIR · Free Farmer IDs & Soil Cards', te: 'తెలంగాణ వ్యవసాయ శాఖ G.O. లు (GOIR) · ఉచిత ఫార్మర్ ID & భూసార పరీక్ష కార్డులు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify state G.O.s on free Rythu Bazar ID issuance, 180-day interest-free AMC pledge loans, and biennial free soil testing.', te: 'ఉచిత రైతు బజార్ ID కార్డులు, 180 రోజుల వడ్డీ రహిత AMC ప్లెడ్జ్ లోన్ & ఉచిత మట్టి పరీక్షల G.O. లు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Agricultural Marketing — Rythu Bazars & e-NAM', te: 'తెలంగాణ వ్యవసాయ మార్కెటింగ్ — రైతు బజార్లు & e-NAM' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Check live AMC mandi rates, e-NAM electronic auctions, Rythu Bazar locations, and Pledge Loan rules.', te: 'లైవ్ మార్కెట్ ధరలు, e-NAM వేలం, రైతు బజార్ల వివరాలు & ప్లెడ్జ్ లోన్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Soil Health Card Portal (Free Lab Reports)', te: 'జాతీయ భూసార పరీక్ష కార్డు పోర్టల్ (ఉచిత నివేదికలు)' },
      url: 'https://soilhealth.dac.gov.in',
      verify: { en: 'Download your free 12-parameter Soil Health Card and exact crop-wise fertiliser recommendations.', te: '12 పోషకాల ఉచిత భూసార నివేదిక & పంటకు తగిన ఎరువుల సిఫార్సులను డౌన్‌లోడ్ చేసుకోండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture Portal', te: 'తెలంగాణ వ్యవసాయ శాఖ పోర్టల్' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Locate district soil testing labs and village AEO Rythu Vedika support.', te: 'జిల్లా మట్టి పరీక్ష ల్యాబ్‌లు & రైతు వేదిక AEO సేవల వివరాలు చూడండి.' }
    }
  ],
  'indira-soura-giri-solar-pumps': [
    {
      type: 'act',
      title: { en: 'Telangana Tribal Welfare Dept. — Indira Soura Giri Jala Vikasam G.O.s', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ — ఇందిర సౌర గిరి జల వికాసం G.O. లు' },
      citation: { en: 'Telangana Tribal Welfare Dept. G.O.s on GOIR · 100% Free Solar Irrigation for RoFR Lands', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ G.O. లు (GOIR) · RoFR భూములకు 100% ఉచిత సోలార్ పంపులు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana G.O.s approving 100% State-funded solar borewells, TGMIP drip convergence, and cluster units for ST RoFR lands.', te: 'ST RoFR భూములకు 100% ఉచిత సోలార్ బోర్‌వెల్స్, డ్రిప్ అనుసంధానం & క్లస్టర్ యూనిట్ల G.O. లను పరిశీలించండి.' }
    },
    {
      type: 'act',
      title: { en: 'Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006', te: 'షెడ్యూల్డ్ తెగలు & ఇతర సాంప్రదాయ అటవీ నివాసుల (అటవీ హక్కుల గుర్తింపు) చట్టం, 2006' },
      citation: { en: 'Act No. 2 of 2007 (FRA 2006) · Statutory Basis for RoFR (Podu) Patta Holders', te: 'చట్టం నం. 2 / 2007 (FRA 2006) · RoFR (పోడు) పట్టాదారుల చట్టపరమైన అర్హత' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Recognition+of+Forest+Rights+Act+2006',
      verify: { en: 'Verify statutory forest-land cultivation rights underpinning eligibility for off-grid tribal solar irrigation.', te: 'గిరిజన ఆఫ్-గ్రిడ్ సోలార్ ఇరిగేషన్ అర్హతకు ఆధారమైన అటవీ భూమి సాగు హక్కులను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Tribal Welfare Department (Indira Soura Giri Jala Vikasam)', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ (ఇందిర సౌర గిరి జల వికాసం)' },
      url: 'https://www.telangana.gov.in/departments/tribal-welfare/',
      verify: { en: 'Verify 100% free solar borewell & irrigation guidelines for ST RoFR (Podu) patta holders across ITDA areas.', te: 'ITDA ప్రాంతాల్లోని ST RoFR పోడు పట్టా రైతులకు 100% ఉచిత సోలార్ పంపుల మార్గదర్శకాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Horticulture Department (100% ST Drip & Orchard Support)', te: 'తెలంగాణ ఉద్యాన శాఖ (100% ST డ్రిప్ & తోటల అభివృద్ధి)' },
      url: 'https://horticulturedept.telangana.gov.in',
      verify: { en: 'Check 100% ST micro-irrigation and fruit-orchard intercropping convergence under Soura Giri.', te: 'సౌర గిరితో అనుసంధానమైన 100% ST డ్రిప్ & పండ్ల తోటల పథకం వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture Portal', te: 'తెలంగాణ వ్యవసాయ శాఖ పోర్టల్' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Access allied agricultural extension and crop support for tribal agency farmers.', te: 'గిరిజన ఏజెన్సీ రైతులకు వ్యవసాయ విస్తరణ & పంట సహాయ వివరాలు చూడండి.' }
    }
  ],
  'tribal-rofr-podu-pattas-itda': [
    {
      type: 'act',
      title: { en: 'Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006', te: 'షెడ్యూల్డ్ తెగలు & ఇతర సాంప్రదాయ అటవీ నివాసుల (అటవీ హక్కుల గుర్తింపు) చట్టం, 2006' },
      citation: { en: 'Act No. 2 of 2007 (FRA 2006) · Sec. 3–6, FRA Rules (Cut-off: 13 Dec 2005 & Rule 14 Appeal)', te: 'చట్టం నం. 2 / 2007 (FRA 2006) · సెక్షన్ 3–6 & రూల్ 14 అప్పీల్ (కటాఫ్: 13 డిసెంబర్ 2005)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Recognition+of+Forest+Rights+Act+2006',
      verify: { en: 'Verify 4-hectare Individual Forest Rights (IFR), Community Forest Rights (CFR), joint spouse title, and 60-day appeal rules.', te: '4 హెక్టార్ల వ్యక్తిగత (IFR), సామాజిక (CFR) అటవీ హక్కులు, ఉమ్మడి పట్టా & 60 రోజుల అప్పీల్ నిబంధనలు చదవండి.' }
    },
    {
      type: 'act',
      title: { en: 'Telangana Tribal Welfare Dept. — RoFR Pattas, ITDA & LTR 1/70 G.O.s', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ — RoFR పట్టాలు, ITDA & 1/70 LTR G.O. లు' },
      citation: { en: 'Telangana Tribal Welfare Dept. G.O.s on GOIR · Podu Pattas, LTR 1/70 & GCC MFP MSP', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ G.O. లు (GOIR) · పోడు పట్టాలు, 1/70 రక్షణ & GCC MSP' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana G.O.s on Podu patta convergence with Rythu Bharosa/Rythu Bima, GCC Minor Forest Produce MSP, and LTR 1/70 protections.', te: 'పోడు పట్టాలకు రైతు భరోసా/బీమా అనుసంధానం, GCC MSP ధరలు & 1/70 రక్షణ G.O. లను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Tribal Welfare Department & ITDA Portal', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ & ITDA పోర్టల్' },
      url: 'https://www.telangana.gov.in/departments/tribal-welfare/',
      verify: { en: 'Official information on FRA 2006 RoFR (Podu) pattas, ITDA Bhadrachalam/Utnoor/Eturunagaram/Mannanur, and GCC MFP support.', te: 'RoFR పోడు పట్టాలు, ITDA కార్యాలయాలు & GCC అటవీ ఉత్పత్తుల MSP వివరాల అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal — RoFR Title Integration', te: 'భూ భారతి పోర్టల్ — RoFR పట్టా అనుసంధానం' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Verify RoFR land record integration for farmer welfare eligibility.', te: 'రైతు పథకాల అర్హత కోసం RoFR పట్టా రికార్డు అనుసంధానం తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Rythu Bharosa Portal (RoFR Farmer Benefits)', te: 'తెలంగాణ రైతు భరోసా పోర్టల్ (RoFR రైతు ప్రయోజనాలు)' },
      url: 'https://rythubharosa.telangana.gov.in',
      verify: { en: 'Confirm Rythu Bharosa ₹12,000/acre eligibility and payout status for RoFR patta holders.', te: 'RoFR పట్టా రైతులకు రైతు భరోసా ₹12,000/ఎకరం చెల్లింపు స్థితి చూడండి.' }
    }
  ],
  'mobile-vet-clinic-1962': [
    {
      type: 'act',
      title: { en: 'Telangana Animal Husbandry, Dairy Development & Fisheries Dept. — 1962 MVC & Livestock Insurance G.O.s', te: 'తెలంగాణ పశుసంవర్ధక & పాడి పరిశ్రమ శాఖ — 1962 మొబైల్ పశువైద్యం & బీమా G.O. లు' },
      citation: { en: 'Telangana AHDD&F Dept. G.O.s on GOIR · Free 1962 Vet Clinics, Vaccinations & NLM Insurance', te: 'తెలంగాణ పశుసంవర్ధక శాఖ G.O. లు (GOIR) · ఉచిత 1962 సేవలు, టీకాలు & సబ్సిడీ బీమా' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify state G.O.s authorizing free 1962 doorstep Mobile Veterinary Clinics, 12-digit Bharat Pashudhan ear-tagging, and 50%–70% livestock insurance subsidy.', te: 'ఉచిత 1962 మొబైల్ పశువైద్య సేవలు, 12 అంకెల చెవి పోగు & 50%–70% పశువుల బీమా సబ్సిడీ G.O. లు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Veterinary & Animal Husbandry Department (VAHD — 1962 MVC)', te: 'తెలంగాణ పశుసంవర్ధక శాఖ (VAHD — 1962 మొబైల్ వెట్ క్లినిక్)' },
      url: 'https://vahd.telangana.gov.in',
      verify: { en: 'Official portal for 1962 Mobile Veterinary Clinics, free FMD/HS/PPR vaccinations, AI centres, and subsidized livestock insurance.', te: '1962 మొబైల్ పశువైద్యం, ఉచిత టీకాలు, కృత్రిమ గర్భధారణ & సబ్సిడీ పశువుల బీమా అధికారిక వివరాలు.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Agriculture & Allied Portal', te: 'తెలంగాణ వ్యవసాయ & అనుబంధ శాఖల పోర్టల్' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Check allied livestock-fodder advisories and rural farmer support updates.', te: 'పశుగ్రాసం & రైతు అనుబంధ సేవల తాజా సమాచారం చూడండి.' }
    }
  ],
  'vijaya-dairy-milk-incentive': [
    {
      type: 'act',
      title: { en: 'Telangana Animal Husbandry & Dairy Development Dept. — ₹4/Litre Milk Producer Incentive G.O.s', te: 'తెలంగాణ పశుసంవర్ధక & పాడి పరిశ్రమ శాఖ — లీటరుకు ₹4 పాల ప్రోత్సాహకం G.O. లు' },
      citation: { en: 'Telangana AHDD&F Dept. G.O.s on GOIR · TSDDCF Vijaya Dairy & Co-op ₹4/Litre Incentive', te: 'తెలంగాణ పశుసంవర్ధక శాఖ G.O. లు (GOIR) · విజయ డెయిరీ & సహకార సంఘాల ₹4 ప్రోత్సాహకం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify state G.O.s on the ₹4/litre cooperative milk incentive, eligible milk unions (TSDDCF, Karimnagar, Mother Dairy, Mulkanoor), and 75% fodder subsidies.', te: 'లీటరుకు ₹4 సహకార పాల ప్రోత్సాహకం, అర్హత గల డెయిరీ యూనిట్లు & 75% పశుగ్రాస సబ్సిడీ G.O. లు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Veterinary, Animal Husbandry & Dairy Department (VAHD)', te: 'తెలంగాణ పశుసంవర్ధక & పాడి పరిశ్రమ శాఖ (VAHD)' },
      url: 'https://vahd.telangana.gov.in',
      verify: { en: 'Official guidelines for TSDDCF Vijaya Dairy ₹4/litre milk producer incentive, cooperative societies, and fodder subsidies.', te: 'విజయ డెయిరీ లీటరుకు ₹4 పాల ప్రోత్సాహకం, సహకార సంఘాలు & పశుగ్రాస సబ్సిడీ వివరాలు.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Citizen & Allied Services Portal', te: 'TG మీసేవ — పౌర & అనుబంధ సేవల పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access linked citizen certificates and grievance tracking for rural dairy farmers.', te: 'గ్రామీణ పాడి రైతులకు అవసరమైన ధృవపత్రాలు & ఫిర్యాదు స్థితి తనిఖీ చేయండి.' }
    }
  ],
  'fisheries-welfare-insurance': [
    {
      type: 'act',
      title: { en: 'Telangana Animal Husbandry, Dairy Development & Fisheries Dept. — Fisheries Welfare G.O.s', te: 'తెలంగాణ పశుసంవర్ధక & మత్స్య శాఖ — మత్స్య సంక్షేమం & ఉచిత చేప పిల్లల G.O. లు' },
      citation: { en: 'Telangana AHDD&F (Fisheries) Dept. G.O.s on GOIR · Free Fish Seed & ₹5L PMMSY Cover', te: 'తెలంగాణ మత్స్య శాఖ G.O. లు (GOIR) · 100% ఉచిత చేప పిల్లలు & ₹5 లక్షల PMMSY బీమా' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify state Fisheries G.O.s on 100% free fish/prawn seed stocking, PFCS/FWCS preferential tank lease rights, and ₹5 Lakh PMMSY Group Accident Insurance.', te: '100% ఉచిత చేప/రొయ్య పిల్లల పంపిణీ, సహకార సంఘాల చెరువు లీజు ప్రాధాన్యత & ₹5 లక్షల PMMSY బీమా G.O. లు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Fisheries Official Portal', te: 'తెలంగాణ మత్స్య శాఖ అధికారిక పోర్టల్' },
      url: 'https://fisheries.telangana.gov.in',
      verify: { en: 'Verify 100% free fish/prawn seed stocking schedules, PFCS membership IDs, and ₹5 Lakh PMMSY Group Accident Insurance.', te: '100% ఉచిత చేప పిల్లల విడుదల, PFCS మెంబర్ ID & ₹5 లక్షల PMMSY ప్రమాద బీమా వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Animal Husbandry & Allied Welfare Portal (VAHD)', te: 'తెలంగాణ పశుసంవర్ధక & అనుబంధ సంక్షేమ పోర్టల్ (VAHD)' },
      url: 'https://vahd.telangana.gov.in',
      verify: { en: 'Cross-reference allied department welfare circulars and district nodal contacts.', te: 'అనుబంధ శాఖల సంక్షేమ ఉత్తర్వులు & జిల్లా అధికారుల వివరాలు చూడండి.' }
    }
  ]
};
