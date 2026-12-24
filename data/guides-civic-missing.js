// Newly Audited & Split Single-Topic Telangana Citizen Guides — Part 1 (11 Pages):
// EV Tax Waiver, MeeSeva Revenue Certs, IGRS Deeds & Wills, Survey/NALA/Archives,
// GHMC Civic & Pet Licence, SSMMS Sand Booking, Arogya Lakshmi/CARA, Legal Metrology, T-Chits,
// Endowments Temple Sevas, and Telangana Tourism TGTDC & Artist Welfare.

export const CIVIC_MISSING_GUIDES = [
  {
    id: 'ev-road-tax-exemption',
    category: 'transport-driving',
    subcategoryId: 'driving-vehicles-ev',
    subcategory: { en: 'Driving Licences, RC, HSRP, EVs & Traffic Fines', te: 'డ్రైవింగ్ లైసెన్స్, RC, HSRP, EV & ఈ-చలాన్' },
    deptId: 'transport',
    officeType: 'rta',
    checklistId: 'driving-licence',
    lastEdited: '23 December 2026',
    title: { en: 'Electric Vehicle (EV) 100% Road Tax & Registration Fee Exemption', te: 'ఎలక్ట్రిక్ వాహనాలకు (EV) 100% రోడ్ ట్యాక్స్ & రిజిస్ట్రేషన్ ఫీజు మినహాయింపు' },
    summary: {
      en: 'Under G.O. Ms. No. 41, Telangana grants 100% exemption from lifetime road tax and RTA registration fees on all Electric Vehicles (2-wheelers, cars, e-autos, buses, goods EVs) with NO vehicle cap.',
      te: 'G.O. Ms. No. 41 ప్రకారం తెలంగాణలో కొనుగోలు చేసి రిజిస్టర్ చేసే అన్ని ఎలక్ట్రిక్ వాహనాలకు (బైక్‌లు, కార్లు, ఇ-ఆటోలు, బస్సులు) 100% రోడ్ ట్యాక్స్ & రిజిస్ట్రేషన్ ఫీజు మినహాయింపు.'
    },
    facts: {
      en: [
        { label: 'Tax Exemption', value: '100% Road Tax & Registration Waiver' },
        { label: 'Governing Order', value: 'G.O. Ms. No. 41 (Transport Dept)' },
        { label: 'Quantity Cap', value: 'ZERO cap (All eligible EVs covered)' },
        { label: 'Valid Through', value: '31 December 2026 (check extensions)' }
      ],
      te: [
        { label: 'పన్ను మినహాయింపు', value: '100% రోడ్ ట్యాక్స్ & రిజిస్ట్రేషన్ మినహాయింపు' },
        { label: 'ప్రభుత్వ ఉత్తర్వు', value: 'G.O. Ms. No. 41 (రవాణా శాఖ)' },
        { label: 'వాహనాల పరిమితి', value: 'పరిమితి లేదు (అన్ని EVలకు వర్తింపు)' },
        { label: 'కాలపరిమితి', value: 'డిసెంబర్ 31, 2026 వరకు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Eligible EV Category (G.O. 41)', 'Road Tax & Reg. Fee Waiver', 'Quantity Cap & Rule'], te: ['అర్హత గల EV విభాగం (G.O. 41)', 'రోడ్ ట్యాక్స్ & రిజిస్ట్రేషన్ మినహాయింపు', 'పరిమితి & నిబంధన'] },
      rows: {
        en: [
          ['Electric 2-Wheelers (e-Scooters / e-Bikes)', '100% Waiver (₹0 Road Tax & Reg Fee)', 'Zero vehicle cap · Valid till 31 Dec 2026'],
          ['Electric 4-Wheelers (Private Cars / SUVs)', '100% Waiver (Saves ~14%–17% Life Tax)', 'Zero vehicle cap · Pure BEV with Green HSRP'],
          ['Electric 3-Wheelers (e-Autos) & e-Taxis', '100% Waiver (₹0 Tax & Reg Fee)', 'Zero cap · Yellow digits on Green HSRP plate'],
          ['Electric Goods Vehicles, Tractors & Buses', '100% Waiver (TGSRTC & Private fleets)', 'Hybrids / plug-in petrol cars are NOT eligible']
        ],
        te: [
          ['ఎలక్ట్రిక్ 2-వీలర్లు (ఇ-స్కూటర్లు / బైక్‌లు)', '100% మినహాయింపు (₹0 ట్యాక్స్ & రిజిస్ట్రేషన్)', 'వాహనాల పరిమితి లేదు · డిసెంబర్ 31, 2026 వరకు'],
          ['ఎలక్ట్రిక్ 4-వీలర్లు (ప్రైవేట్ కార్లు / SUVలు)', '100% మినహాయింపు (~14%–17% లైఫ్ ట్యాక్స్ ఆదా)', 'పరిమితి లేదు · గ్రీన్ HSRP ఉన్న పూర్తి BEV'],
          ['ఎలక్ట్రిక్ 3-వీలర్లు (ఇ-ఆటోలు) & ఇ-ట్యాక్సీలు', '100% మినహాయింపు (₹0 ట్యాక్స్ & రిజిస్ట్రేషన్)', 'పరిమితి లేదు · గ్రీన్ ప్లేట్‌పై పసుపు అంకెలు'],
          ['ఎలక్ట్రిక్ గూడ్స్, ట్రాక్టర్లు & బస్సులు', '100% మినహాయింపు (TGSRTC & ప్రైవేట్)', 'హైబ్రిడ్ / పెట్రోల్-హైబ్రిడ్ కార్లకు వర్తించదు']
        ]
      }
    },
    eligibility: {
      en: [
        'All Pure Battery Electric Vehicles (BEVs): Covers electric 2-wheelers, private cars/SUVs, e-taxis, 3-wheeler e-autos, light goods EVs, electric tractors, and electric buses purchased and registered in Telangana.',
        'Hybrids Excluded: Applies ONLY to pure Electric Vehicles carrying a Green HSRP plate—strong hybrids and plug-in petrol hybrids do NOT qualify for the 100% waiver.',
        'Upfront Savings Example: On a ₹15 Lakh electric car in Telangana, the 100% lifetime road tax waiver saves ~₹2.1L–₹2.55L upfront at registration.'
      ],
      te: [
        'అన్ని పూర్తి బ్యాటరీ ఎలక్ట్రిక్ వాహనాలు (BEV): తెలంగాణలో కొనుగోలు చేసి రిజిస్టర్ చేసే 2-వీలర్లు, కార్లు, ఇ-ఆటోలు, క్యాబ్‌లు, ట్రాక్టర్లు & బస్సులకు 100% మినహాయింపు.',
        'హైబ్రిడ్ కార్లకు వర్తించదు: కేవలం గ్రీన్ నంబర్ ప్లేట్ గల పూర్తి ఎలక్ట్రిక్ వాహనాలకు మాత్రమే వర్తిస్తుంది—హైబ్రిడ్ కార్లకు కాదు.',
        'నేరుగా ఆదా: ₹15 లక్షల ఎలక్ట్రిక్ కారుపై సుమారు ₹2.1L–₹2.55L రోడ్ ట్యాక్స్ రిజిస్ట్రేషన్ సమయంలోనే ఆదా అవుతుంది.'
      ]
    },
    steps: {
      en: [
        'Confirm your chosen model is registered as a pure Battery Electric Vehicle (BEV) on Vahan before booking at the dealership.',
        'During temporary & permanent TG RTA registration, the dealership selects the G.O. 41 EV exemption flag in Vahan—verify that your official RTA tax receipt shows ₹0 Road Tax.',
        'Ensure your vehicle is fitted with the mandatory Green-background HSRP plate (white digits for private EVs, yellow digits for commercial EVs).'
      ],
      te: [
        'డీలర్ వద్ద బుక్ చేసే ముందు మీ వాహనం పూర్తి BEV ఎలక్ట్రిక్ కేటగిరీలో ఉందో లేదో నిర్ధారించుకోండి.',
        'RTA రిజిస్ట్రేషన్ సమయంలో డీలర్ G.O. 41 మినహాయింపు ఎంచుకున్నారో & రసీదులో ₹0 రోడ్ ట్యాక్స్ ఉందో తనిఖీ చేయండి.',
        'ఆకుపచ్చ బ్యాక్‌గ్రౌండ్ గల HSRP నంబర్ ప్లేట్ తప్పనిసరిగా అమర్చించుకోండి.'
      ]
    },
    tips: {
      en: 'Dealers cannot charge you “road tax processing” or “handling fees” on a tax-exempt EV—insist on itemized RTA receipts directly from Vahan.',
      te: 'పన్ను మినహాయింపు ఉన్న EV పై డీలర్లు అదనపు “రోడ్ ట్యాక్స్ హ్యాండ్లింగ్ ఫీజు” అడిగితే నిరాకరించి వాహన్ అధికారిక రసీదు అడగండి.'
    },
    officialLinks: [
      { label: 'Telangana Transport — Live EV Exemption Dashboard', url: 'https://transport.telangana.gov.in' },
      { label: 'Telangana Transport Department Portal', url: 'https://transport.telangana.gov.in/' }
    ],
    related: ['vehicle-rc-transfer', 'hsrp-number-plates', 'rta-driving-licence']
  },
  {
    id: 'meeseva-revenue-certificates',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community, Income, EWS & MeeSeva Certificates', te: 'కుల, ఆదాయ, EWS & మీసేవ ధృవపత్రాలు' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Residence, No Earning Member, Gap & Agricultural Income Certificates', te: 'నివాస (రెసిడెన్స్), నో ఎర్నింగ్ మెంబర్, గ్యాప్ & వ్యవసాయ ఆదాయ ధృవపత్రాలు' },
    summary: {
      en: 'High-demand Tahsildar/MRO Revenue certificates issued via TG MeeSeva for college admissions, TGPSC local status, scholarships, bank crop loans, and welfare schemes (₹80 official fee cap; 7-day SLA).',
      te: 'కాలేజీ ప్రవేశాలు, TGPSC స్థానికత, స్కాలర్‌షిప్‌లు & పంట రుణాల కోసం మీసేవ ద్వారా తహసీల్దార్ జారీ చేసే నివాస, నో ఎర్నింగ్ మెంబర్, గ్యాప్ & వ్యవసాయ ఆదాయ ధృవపత్రాలు.'
    },
    facts: {
      en: [
        { label: 'Official Fee Cap', value: '₹80 (Category B Verification)' },
        { label: 'Statutory SLA', value: '7 working days (Gap: 7–15 days)' },
        { label: 'Issuing Officer', value: 'Mandal Tahsildar (MRO)' },
        { label: 'Helpline', value: '1100 / 1800-425-1110' }
      ],
      te: [
        { label: 'అధికారిక ఫీజు', value: '₹80 (కేటగిరీ B విచారణ)' },
        { label: 'గడువు (SLA)', value: '7 పని రోజులు (గ్యాప్: 7–15 రోజులు)' },
        { label: 'జారీ అధికారి', value: 'మండల తహసీల్దార్ (MRO)' },
        { label: 'హెల్ప్‌లైన్', value: '1100 / 1800-425-1110' }
      ]
    },
    eligibility: {
      en: [
        'Residence / Local Candidate Certificate: Proves 4–7 years of continuous Telangana residence for private/open-school students (TOSS/NIOS) who lack regular school bonafides during EAPCET, DOST, NEET, or TGPSC verification.',
        'No Earning Member Certificate: Certifies that a family has no salaried/regular earning member—often required for compassionate appointments, fee concessions, and welfare grants.',
        'Agricultural Income Certificate: Certifies farm income from Pattadar Passbook land for crop loans, tax compliance, and education seats.',
        'Gap Certificate: Officially explains a study or career break between SSC/Inter/Degree when enrolling in colleges or government recruitment.'
      ],
      te: [
        'నివాస (రెసిడెన్స్) ధృవపత్రం: ఓపెన్ స్కూల్/ప్రైవేట్ విద్యార్థులకు EAPCET, DOST, NEET లేదా TGPSC లో స్థానికత నిర్ధారణకు అవసరం.',
        'నో ఎర్నింగ్ మెంబర్ సర్టిఫికెట్: కుటుంబంలో సంపాదించే ఉద్యోగి లేరని నిర్ధారించే పత్రం.',
        'వ్యవసాయ ఆదాయ పత్రం: పంట రుణాలు & పన్ను అవసరాలకు పట్టాదార్ పాస్‌బుక్ ఆధారంగా జారీ చేస్తారు.',
        'గ్యాప్ సర్టిఫికెట్: చదువు మధ్యలో విరామం ఉన్న విద్యార్థులకు కాలేజీ అడ్మిషన్ల కోసం.'
      ]
    },
    steps: {
      en: [
        'Download the matching Revenue form from MeeSeva Application Forms (ts.meeseva.telangana.gov.in/meeseva/home.htm).',
        'Attach Aadhaar, Ration Card / Electricity Bills covering the residence period, Pattadar Passbook (for Agri Income), or notarized gap affidavit (for Gap Cert).',
        'Submit at your nearest MeeSeva centre (pay strictly ₹80), track MRO approval online, and collect your barcoded certificate.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి సంబంధిత రెవెన్యూ ఫారమ్ డౌన్‌లోడ్ చేయండి.',
        'ఆధార్, రేషన్ కార్డు/విద్యుత్ బిల్లులు, పాస్‌బుక్ లేదా గ్యాప్ అఫిడవిట్ జత చేయండి.',
        'మీసేవలో ₹80 ఫీజుతో సమర్పించి తహసీల్దార్ ఆమోదం తర్వాత డిజిటల్ పత్రం పొందండి.'
      ]
    },
    tips: {
      en: 'For a 7-year Residence Certificate, keep old electricity bills, ration card, or parent’s employment/property records covering each year—that helps the Revenue Inspector clear your file within 7 days.',
      te: '7 ఏళ్ల నివాస పత్రం త్వరగా ఆమోదం పొందడానికి పాత విద్యుత్ బిల్లులు లేదా రేషన్ కార్డు కాపీలు జత చేయండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Application Status Tracker', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['community-caste-income-ews', 'meeseva-certificates', 'telangana-epass']
  },
  {
    id: 'igrs-property-deeds-wills',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'IGRS Property Registration: Sale, Gift Deed, Partition Deed, Will & Certified Copies', te: 'IGRS రిజిస్ట్రేషన్: సేల్, గిఫ్ట్ డీడ్, పంపకం, వీలునామా & సర్టిఫైడ్ కాపీలు (CC/EC)' },
    summary: {
      en: 'Exact Telangana stamp duty and registration charges for Property Sale Deeds (7.5%), Family Gift Deeds (2% stamp), Family Partition Deeds (0.5% stamp), Will Registration, free online EC, and old Certified Copies.',
      te: 'తెలంగాణలో సేల్ డీడ్ (7.5%), కుటుంబ గిఫ్ట్ డీడ్ (2% స్టాంప్), కుటుంబ పంపకం (0.5% స్టాంప్), వీలునామా రిజిస్ట్రేషన్, ఉచిత EC & పాత దస్తావేజుల సర్టిఫైడ్ కాపీల (CC) పూర్తి వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Sale Deed Total', value: '7.5% (Urban & Rural)' },
        { label: 'Family Gift Deed', value: '2% Stamp + 0.5% TD + 0.5% Reg (max ₹25k)' },
        { label: 'Family Partition', value: '0.5% Stamp (max ₹1L) + ₹2,000 Reg' },
        { label: 'Will Registration', value: 'Zero ad-valorem stamp (~₹3,000 flat)' }
      ],
      te: [
        { label: 'సేల్ డీడ్ మొత్తం', value: '7.5% (పట్టణ & గ్రామీణ)' },
        { label: 'కుటుంబ గిఫ్ట్ డీడ్', value: '2% స్టాంప్ + 0.5% TD + 0.5% Reg (గరిష్టం ₹25k)' },
        { label: 'కుటుంబ పంపకం', value: '0.5% స్టాంప్ (గరిష్టం ₹1L) + ₹2,000 Reg' },
        { label: 'వీలునామా నమోదు', value: 'స్టాంప్ డ్యూటీ లేదు (~₹3,000 ఫిక్స్డ్)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Deed / Service Type', 'Stamp & Transfer Duty', 'Registration Fee'], te: ['దస్తావేజు రకం', 'స్టాంప్ & బదిలీ సుంకం', 'రిజిస్ట్రేషన్ ఫీజు'] },
      rows: {
        en: [
          ['Sale Deed (Urban / Municipal)', '5.5% Stamp + 1.5% Transfer Duty', '0.5% (Total 7.5%)'],
          ['Sale Deed (Rural / Gram Panchayat)', '5.5% Stamp Duty', '2.0% (Total 7.5%)'],
          ['Gift Settlement (Family Members)', '2.0% Stamp + 0.5% Transfer Duty', '0.5% (min ₹2,000 – max ₹25,000)'],
          ['Partition Deed (Family Members)', '0.5% on separated share (max ₹1L)', 'Flat ₹2,000'],
          ['Will Registration / Safe Custody', '₹0 Ad-valorem Stamp Duty', 'Nominal fixed SRO fee (~₹3,000)']
        ],
        te: [
          ['సేల్ డీడ్ (పట్టణ / మున్సిపల్)', '5.5% స్టాంప్ + 1.5% బదిలీ సుంకం', '0.5% (మొత్తం 7.5%)'],
          ['సేల్ డీడ్ (గ్రామీణ)', '5.5% స్టాంప్ డ్యూటీ', '2.0% (మొత్తం 7.5%)'],
          ['కుటుంబ గిఫ్ట్ డీడ్', '2.0% స్టాంప్ + 0.5% బదిలీ సుంకం', '0.5% (కనీసం ₹2,000 – గరిష్టం ₹25,000)'],
          ['కుటుంబ పంపకాల దస్తావేజు', 'వాటాపై 0.5% (గరిష్టం ₹1L)', '₹2,000 స్థిర ఫీజు'],
          ['వీలునామా రిజిస్ట్రేషన్', 'స్టాంప్ డ్యూటీ లేదు (₹0)', 'నామమాత్రపు SRO ఫీజు (~₹3,000)']
        ]
      }
    },
    eligibility: {
      en: [
        'Family Gift & Partition Concession: Lower rates apply to spouse, children, parents, siblings, and grandchildren as defined under the Telangana Stamp Act.',
        'Will Registration: Registering a Will at the Sub-Registrar Office (with 2 adult witnesses) is optional but strongly protects heirs against forgery disputes; a Will can be updated or revoked anytime during the testator’s lifetime.',
        'Certified Copy (CC) of Lost Sale Deed: Anyone can obtain a digitally signed Certified Copy of a registered deed (1983 onwards online, older years via SRO archive) from IGRS / MeeSeva.'
      ],
      te: [
        'కుటుంబ రాయితీ: భార్య/భర్త, పిల్లలు, తల్లిదండ్రులు, తోబుట్టువులు & మనవళ్లకు తక్కువ గిఫ్ట్/పంపకం స్టాంప్ డ్యూటీ వర్తిస్తుంది.',
        'వీలునామా: ఇద్దరు సాక్షులతో SRO లో వీలునామా రిజిస్టర్ చేయించుకుంటే భవిష్యత్తులో వివాదాల నుండి రక్షణ ఉంటుంది.',
        'సర్టిఫైడ్ కాపీ (CC): అసలు సేల్ డీడ్ పోతే IGRS / మీసేవ నుండి అధికారిక సర్టిఫైడ్ కాపీ పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'First check Official Market Value (registration.telangana.gov.in/UnitRateMV/getDistrictList.htm), Encumbrance Certificate (EncumbranceSearch.htm), and Section 22A Prohibited Properties (openProhibitedProperties.htm).',
        'Log into IGRS Citizen Portal (registration.telangana.gov.in/auth_login.htm), upload deed details, pay exact duty via IFMIS Cyber Treasury e-Challan, and book your SRO slot.',
        'Appear at the Sub-Registrar Office with originals, Aadhaar/PAN of executants & 2 witnesses for biometric verification and same-day scanning.'
      ],
      te: [
        'ముందుగా IGRS లో మార్కెట్ విలువ, ఉచిత EC మరియు సెక్షన్ 22-A నిషేధిత జాబితాను తనిఖీ చేయండి.',
        'IGRS సిటిజన్ లాగిన్‌లో వివరాలు నమోదు చేసి IFMIS ద్వారా చలాన్ చెల్లించి SRO స్లాట్ బుక్ చేయండి.',
        'అసలు పత్రాలు, ఆధార్/పాన్ & ఇద్దరు సాక్షులతో సబ్-రిజిస్ట్రార్ ఆఫీసులో రిజిస్ట్రేషన్ పూర్తి చేయండి.'
      ]
    },
    tips: {
      en: 'Always verify the exact seller name and previous link document numbers on the free IGRS Encumbrance Certificate search before paying any token money.',
      te: 'అడ్వాన్స్ చెల్లించే ముందు ఉచిత IGRS EC శోధనలో అమ్మకందారు పేరు & లింక్ డాక్యుమెంట్ నంబర్లు తప్పక సరిచూసుకోండి.'
    },
    officialLinks: [
      { label: 'IGRS — Encumbrance Certificate (EC) Direct Search', url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm' },
      { label: 'IGRS — Official Market Value Lookup', url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm' },
      { label: 'IGRS — Prohibited Properties (Sec 22A) Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' },
      { label: 'IGRS — Citizen Login & SRO Slot Booking', url: 'https://registration.telangana.gov.in/auth_login.htm' }
    ],
    related: ['bhu-bharati-land-records', 'land-survey-nala-archives', 'senior-citizen-maintenance-tribunal']
  },
  {
    id: 'land-survey-nala-archives',
    category: 'land-agriculture',
    subcategoryId: 'land-records-deeds',
    subcategory: { en: 'Bhu Bharati, IGRS Property Deeds & Land Survey', te: 'భూ భారతి, IGRS దస్తావేజులు & భూ సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'F-Line Land Survey, NALA Conversion & State Archives Old Revenue Records', te: 'F-Line భూ సర్వే, NALA భూ మార్పిడి & స్టేట్ ఆర్కైవ్స్ పాత భూ రికార్డులు' },
    summary: {
      en: 'How to demarcate exact agricultural land boundaries via F-Line Survey, convert agricultural land to non-agricultural use (NALA — 2%/3%), and obtain pre-1950s Sethwar / Khasra Pahani copies from Telangana State Archives.',
      te: 'F-Line సర్వే ద్వారా భూ సరిహద్దుల నిర్ధారణ, వ్యవసాయ భూమిని వ్యవసాయేతరంగా మార్చడం (NALA — 2%/3%) మరియు స్టేట్ ఆర్కైవ్స్ నుండి 1954–55 ఖాస్రా పహాణీ & సేత్వార్ పొందడం.'
    },
    facts: {
      en: [
        { label: 'Boundary Survey', value: 'F-Line / Tippon (MeeSeva / Surveyor)' },
        { label: 'NALA Conversion', value: '2% (Municipal) · 3% (Rural) of Value' },
        { label: 'Old Ancestral Proof', value: 'Sethwar & 1954–55 Khasra Pahani' },
        { label: 'Archives Office', value: 'Tarnaka, Hyderabad (tgarchives.org)' }
      ],
      te: [
        { label: 'సరిహద్దు సర్వే', value: 'F-Line / టిప్పన్ (మీసేవ / సర్వేయర్)' },
        { label: 'NALA మార్పిడి ఫీజు', value: '2% (మున్సిపల్) · 3% (గ్రామీణ)' },
        { label: 'పాత రికార్డులు', value: 'సేత్వార్ & 1954–55 ఖాస్రా పహాణీ' },
        { label: 'స్టేట్ ఆర్కైవ్స్', value: 'తార్నాక, హైదరాబాద్ (tgarchives.org)' }
      ]
    },
    eligibility: {
      en: [
        'F-Line Boundary Demarcation: Any pattadar or legal heir can apply for official boundary measurement using original village Tippon maps—conducted by the Mandal Surveyor or Bhu Bharati Licensed Surveyor after issuing notices to neighbouring farmers.',
        'NALA (Non-Agricultural Land Assessment) Conversion: Legally required BEFORE developing a residential layout, building a factory, or obtaining TG-bPASS on agricultural land (2% of basic value inside municipalities/HMDA, 3% in rural areas).',
        'Telangana State Archives (Tarnaka): Holds historical pre-1950s Urdu/Telugu Sethwar, Wasool Baqi, and 1954–55 Khasra Pahani registers—decisive proof in ancestral title and Bhu Bharati Part-B disputes.'
      ],
      te: [
        'F-Line సరిహద్దు సర్వే: టిప్పన్ మ్యాప్ ఆధారంగా పక్క రైతులకు నోటీసు ఇచ్చి మండల సర్వేయర్ లేదా లైసెన్స్డ్ సర్వేయర్ సరిహద్దులు నిర్ణయిస్తారు.',
        'NALA మార్పిడి: వ్యవసాయ భూమిలో ఇల్లు, లేఅవుట్ లేదా పరిశ్రమ పెట్టడానికి ముందు NALA మార్పిడి (మున్సిపల్ 2% / గ్రామీణ 3%) తప్పనిసరి.',
        'స్టేట్ ఆర్కైవ్స్ (తార్నాక): పాత భూ వివాదాలకు కీలకమైన సేత్వార్, వసూల్ బాకీ & 1954–55 ఖాస్రా పహాణీ సర్టిఫైడ్ కాపీలు ఇక్కడ లభిస్తాయి.'
      ]
    },
    steps: {
      en: [
        'For F-Line Survey or Tippon Copy: Apply via MeeSeva / Bhu Bharati with Pattadar Passbook, survey number, and statutory survey fee; attend the field measurement on the notified date.',
        'For NALA Conversion: Apply online through Bhu Bharati (bhubharati.telangana.gov.in/homePage?lang=en) or TG-iPASS (for industrial units) and pay the 2%/3% fee to receive the NALA Proceeding.',
        'For Sethwar / 1954–55 Khasra Pahani: Apply at Telangana State Archives & Research Institute, Tarnaka, Hyderabad (tgarchives.org) with village name, mandal, and survey number.'
      ],
      te: [
        'F-Line సర్వే / టిప్పన్ కాపీ కోసం పాస్‌బుక్ & సర్వే నంబర్‌తో మీసేవ / భూ భారతిలో దరఖాస్తు చేయండి.',
        'NALA మార్పిడి కోసం భూ భారతిలో ఆన్‌లైన్‌లో ఫీజు చెల్లించి NALA ప్రొసీడింగ్ పొందండి.',
        'పాత సేత్వార్ / ఖాస్రా పహాణీ కోసం తార్నాకలోని తెలంగాణ స్టేట్ ఆర్కైవ్స్ (tgarchives.org) లో దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'If you disagree with a Mandal Surveyor’s F-Line panchnama, you can appeal to the Deputy Inspector of Survey (RDO office) and then Assistant Director of Survey & Land Records (District Collectorate).',
      te: 'మండల సర్వేయర్ కొలతలపై అభ్యంతరం ఉంటే RDO ఆఫీసులోని డిప్యూటీ ఇన్‌స్పెక్టర్ ఆఫ్ సర్వేకు అప్పీల్ చేయవచ్చు.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Telangana Portal (Survey & NALA)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'Telangana State Archives (Old Land Records)', url: 'https://tgarchives.org' },
      { label: 'TG MeeSeva Forms (F-Line & Tippon)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['bhu-bharati-land-records', 'igrs-property-deeds-wills', 'lrs-layout-regularisation']
  },
  {
    id: 'ghmc-municipal-civic-pets',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'GHMC & Municipal Civic Grievances, Pet Dog Licence & ULB Water Taps', te: 'GHMC & మున్సిపల్ పౌర ఫిర్యాదులు, పెట్ డాగ్ లైసెన్స్ & మున్సిపల్ నల్లా కనెక్షన్' },
    summary: {
      en: 'Reporting broken streetlights, garbage overflow, mosquito fogging, or stray dog sterilization via MyGHMC (040-2111 1111), registering your Pet Dog Licence, and managing municipal water taps outside Hyderabad via CDMA eMunicipal.',
      te: 'వీధి దీపాలు, చెత్త తొలగింపు, ఫాగింగ్ & వీధి కుక్కల నియంత్రణపై MyGHMC (040-2111 1111) ఫిర్యాదులు, పెట్ డాగ్ లైసెన్స్ మరియు ఇతర మున్సిపాలిటీల్లో CDMA నల్లా కనెక్షన్.'
    },
    facts: {
      en: [
        { label: 'GHMC 24×7 Help', value: '040-2111 1111 · 1800-425-0203' },
        { label: 'Hyderabad App', value: 'MyGHMC (Geo-tagged Tickets)' },
        { label: 'Pet Dog Licence', value: 'Mandatory ARV Rabies Cert + Photo' },
        { label: 'Other Towns (ULBs)', value: 'emunicipal.telangana.gov.in' }
      ],
      te: [
        { label: 'GHMC 24×7 హెల్ప్', value: '040-2111 1111 · 1800-425-0203' },
        { label: 'హైదరాబాద్ యాప్', value: 'MyGHMC (జియో-ట్యాగ్ ఫిర్యాదులు)' },
        { label: 'పెట్ డాగ్ లైసెన్స్', value: 'రేబిస్ టీకా సర్టిఫికెట్ + ఫోటో' },
        { label: 'ఇతర మున్సిపాలిటీలు', value: 'emunicipal.telangana.gov.in' }
      ]
    },
    eligibility: {
      en: [
        'GHMC 24×7 Civic Redressal: Residents across all 30 GHMC circles can log photo-verified tickets for non-working LED streetlights, Swachh Auto garbage skips, mosquito fogging, fallen tree branches, C&D debris pickup, and ABC stray-dog sterilization.',
        'GHMC Pet Dog Licence: Mandatory for pet dog owners inside GHMC limits—requires a valid Anti-Rabies Vaccination (ARV) certificate from a registered vet, pet photo, and owner ID/address proof.',
        'CDMA eMunicipal (Non-GHMC Municipalities): Apply online for new Municipal Water Tap connections, water tap mutation/name change, property tax mutation, and civic grievances across all Telangana towns.'
      ],
      te: [
        'GHMC 24×7 ఫిర్యాదులు: వీధి దీపాలు, చెత్త, ఫాగింగ్, పడిన చెట్ల కొమ్మలు & వీధి కుక్కల స్టెరిలైజేషన్ కోసం MyGHMC లో ఫోటోతో ఫిర్యాదు చేయవచ్చు.',
        'పెట్ డాగ్ లైసెన్స్: హైదరాబాద్‌లో పెంపుడు కుక్కలకు యాంటీ-రేబిస్ టీకా పత్రంతో ఆన్‌లైన్ లైసెన్స్ తప్పనిసరి.',
        'ఇతర మున్సిపాలిటీలు (CDMA): కొత్త నల్లా కనెక్షన్, నల్లా పేరు మార్పు & ఆస్తి పన్ను మ్యుటేషన్ emunicipal.telangana.gov.in లో చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For Hyderabad civic issues: Open the MyGHMC app or dial 040-2111 1111, pick the exact issue category, upload a photo, and track the officer’s resolution photo.',
        'For GHMC Pet Dog Licence: Apply online through MyGHMC / ghmc.gov.in with vet ARV certificate, owner Aadhaar, and pet photo.',
        'In other Telangana Municipalities: Log into emunicipal.telangana.gov.in with mobile OTP for municipal water tap applications, mutations, and civic complaints.'
      ],
      te: [
        'హైదరాబాద్ పౌర సమస్యలకు MyGHMC యాప్ లేదా 040-2111 1111 లో ఫోటోతో ఫిర్యాదు నమోదు చేయండి.',
        'పెట్ డాగ్ లైసెన్స్ కోసం MyGHMC / ghmc.gov.in లో రేబిస్ టీకా పత్రంతో దరఖాస్తు చేయండి.',
        'ఇతర మున్సిపాలిటీల నల్లా కనెక్షన్ & సేవలకు emunicipal.telangana.gov.in లో OTP లాగిన్ చేయండి.'
      ]
    },
    tips: {
      en: 'If a GHMC ticket is closed falsely without actual field work, immediately reopen it in MyGHMC or escalate to your GHMC Circle Deputy Commissioner (see Nearest Office card below).',
      te: 'పని జరగకుండానే GHMC టికెట్ క్లోజ్ చేస్తే వెంటనే యాప్‌లో రీ-ఓపెన్ చేసి మీ సర్కిల్ డిప్యూటీ కమిషనర్‌కు ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'GHMC Official Civic & Pet Licence Portal', url: 'https://www.ghmc.gov.in' },
      { label: 'CDMA / eMunicipal Telangana (Other Municipalities)', url: 'https://emunicipal.telangana.gov.in' }
    ],
    related: ['hmwssb-water-supply', 'property-tax-ghmc', 'road-damage-tracsha']
  },
  {
    id: 'ssmms-online-sand-booking',
    category: 'utilities-civic',
    subcategoryId: 'water-civic-sand',
    subcategory: { en: 'Water Supply, Civic Grievances & Online Sand', te: 'తాగునీరు, పురపాలక ఫిర్యాదులు & ఆన్‌లైన్ ఇసుక' },
    deptId: 'industries',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'SSMMS Online Sand Booking & Mana Isuka Vahanam (TGMDC — 155242)', te: 'SSMMS ఆన్‌లైన్ ఇసుక బుకింగ్ & మన ఇసుక వాహనం (TGMDC — 155242)' },
    summary: {
      en: 'How Telangana homebuilders and citizens book government-priced sand online through TGMDC’s SSMMS portal with GPS lorry tracking, transparent per-MT rates, and the 24×7 helpline 155242.',
      te: 'ఇల్లు కట్టుకునే పౌరులు మధ్యవర్తులు లేకుండా ప్రభుత్వ ధరకే TGMDC SSMMS పోర్టల్ ద్వారా ఆన్‌లైన్‌లో ఇసుక బుక్ చేయడం, GPS ట్రాకింగ్ & 24×7 హెల్ప్‌లైన్ 155242.'
    },
    facts: {
      en: [
        { label: 'Direct Booking', value: 'sand.telangana.gov.in' },
        { label: '24×7 Sand Helpline', value: '155242 (Toll-Free Grievance)' },
        { label: 'Indicative Rate', value: '~₹1,450–₹1,600/MT + GST & Transport' },
        { label: 'Managed By', value: 'TGMDC (Mines & Geology Dept)' }
      ],
      te: [
        { label: 'ఆన్‌లైన్ బుకింగ్', value: 'sand.telangana.gov.in' },
        { label: '24×7 ఇసుక హెల్ప్‌లైన్', value: '155242 (టోల్-ఫ్రీ)' },
        { label: 'ధర (సుమారు)', value: '~₹1,450–₹1,600/MT + GST & రవాణా' },
        { label: 'నిర్వహణ సంస్థ', value: 'TGMDC (గనులు & భూగర్భ శాఖ)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Sand Service / Component', 'Indicative Rate / Rule', 'Key Verification'], te: ['ఇసుక సేవ / అంశం', 'అంచనా ధర / నియమం', 'ముఖ్య తనిఖీ'] },
      rows: {
        en: [
          ['TGMDC Stockyard / Reach Sand Price', '~₹1,450 – ₹1,600 / MT + GST (varies by reach)', 'Live notified price displayed before online payment'],
          ['Mana Isuka Vahanam Delivery', 'Fixed per-km GPS lorry / tractor tariff', 'Transparent transport fee shown at SSMMS checkout'],
          ['Indiramma Indlu Housing Quota', 'Priority free / subsidized local sand tokens', 'Issued through Mandal Tahsildar (MRO) with sanction ID'],
          ['Overcharging / Weight Shortfall Report', '155242 (24×7 Toll-Free · ₹0)', 'Verify official TGMDC Weighbridge e-Waybill before unloading']
        ],
        te: [
          ['TGMDC స్టాక్‌యార్డు / రీచ్ ఇసుక ధర', '~₹1,450 – ₹1,600 / MT + GST (రీచ్‌ను బట్టి)', 'ఆన్‌లైన్ చెల్లింపుకు ముందే ఖచ్చితమైన ధర కనిపిస్తుంది'],
          ['మన ఇసుక వాహనం రవాణా', 'దూరాన్ని బట్టి నిర్ణీత GPS లారీ/ట్రాక్టర్ ఛార్జీ', 'SSMMS చెక్‌అవుట్ వద్దే పారదర్శక రవాణా ధర కనిపిస్తుంది'],
          ['ఇందిరమ్మ ఇళ్ల లబ్ధిదారుల కోటా', 'ప్రాధాన్యత ఉచిత / రాయితీ స్థానిక ఇసుక టోకెన్లు', 'మండల తహసీల్దార్ (MRO) ద్వారా మంజూరు'],
          ['అధిక ధర / తక్కువ తూకంపై ఫిర్యాదు', '155242 (24×7 టోల్-ఫ్రీ · ₹0)', 'అన్‌లోడ్ చేసే ముందే TGMDC వే-బిల్లు స్లిప్ తనిఖీ చేయండి']
        ]
      }
    },
    eligibility: {
      en: [
        'Direct Citizen & Homebuilder Booking: Any Telangana citizen constructing a house or contractor with an OTP-verified mobile number and delivery address/building permit can book directly from TGMDC stockyards.',
        'Doorstep Delivery (Mana Isuka Vahanam): Select TGMDC-linked GPS-tracked lorries or tractors with fixed distance-based transport rates to avoid black-market markups.',
        'Indiramma Indlu Beneficiaries: Eligible government housing beneficiaries receive priority free or subsidized local sand tokens through Mandal Tahsildars.'
      ],
      te: [
        'నేరుగా పౌరుల బుకింగ్: ఇల్లు నిర్మించుకునే ఏ తెలంగాణ పౌరుడైనా మొబైల్ OTP & డెలివరీ చిరునామాతో నేరుగా TGMDC స్టాక్‌యార్డుల నుండి ఇసుక బుక్ చేసుకోవచ్చు.',
        'మన ఇసుక వాహనం: GPS ట్రాకింగ్ ఉన్న లారీలు/ట్రాక్టర్ల ద్వారా నిర్ణీత రవాణా ఛార్జీతో ఇంటి వద్దకే ఇసుక వస్తుంది.',
        'ఇందిరమ్మ ఇళ్ల లబ్ధిదారులు: అర్హులైన లబ్ధిదారులకు మండల తహసీల్దార్ల ద్వారా ఉచిత/రాయితీ ఇసుక టోకెన్లు అందిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Register once as a customer on SSMMS Customer Registration (sand.telangana.gov.in) with Aadhaar and mobile OTP.',
        'Log into SSMMS Online Booking (sand.telangana.gov.in), select your district, nearest stockyard/reach, sand quantity (MT), and delivery address, and pay online.',
        'Track your dispatch lorry live via Order ID on SSMMS Track Order. Report overcharging, under-weighing, or loading delays immediately on 155242.'
      ],
      te: [
        'SSMMS కస్టమర్ రిజిస్ట్రేషన్ పేజీలో ఆధార్ & మొబైల్ OTP తో నమోదు చేసుకోండి.',
        'sand.telangana.gov.in లో మీ జిల్లా, స్టాక్‌యార్డు & ఇసుక పరిమాణం ఎంచుకుని ఆన్‌లైన్‌లో చెల్లించండి.',
        'ఆర్డర్ ID తో లారీ స్థితిని ట్రాక్ చేయండి. అధిక ధర లేదా తక్కువ తూకంపై వెంటనే 155242కు కాల్ చేయండి.'
      ]
    },
    tips: {
      en: 'Always inspect the official TGMDC e-Waybill / Weighbridge slip when the sand truck arrives to verify exact metric tonnage before unloading.',
      te: 'ఇసుక లారీ వచ్చినప్పుడు అన్‌లోడ్ చేసే ముందే అధికారిక TGMDC వే-బిల్లు & తూకం స్లిప్ తప్పక పరిశీలించండి.'
    },
    officialLinks: [
      { label: 'SSMMS — Direct Online Sand Booking', url: 'https://sand.telangana.gov.in' },
      { label: 'SSMMS — Customer Registration', url: 'https://sand.telangana.gov.in' },
      { label: 'SSMMS — Track Sand Order Status', url: 'https://sand.telangana.gov.in' },
      { label: 'TGMDC Official Portal', url: 'https://tgmdc.telangana.gov.in/' }
    ],
    related: ['tgbpass-building-permits', 'indiramma-indlu', 'anti-corruption-acb-1064']
  },
  {
    id: 'anganwadi-arogya-lakshmi-adoption',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women Safety, Maternal Nutrition & Adoption', te: 'మహిళా భద్రత, పోషకాహారం & చట్టబద్ధ దత్తత' },
    deptId: 'wcdsc',
    officeType: 'praja-palana',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Arogya Lakshmi Nutrition, Anganwadi, MCH Kits, 1098 Childline & CARA Adoption', te: 'ఆరోగ్య లక్ష్మి పోషకాహారం, అంగన్‌వాడీ, MCH కిట్లు, 1098 చైల్డ్‌లైన్ & CARA దత్తత' },
    summary: {
      en: 'Universal daily hot meal, egg, and milk for pregnant & lactating mothers at Telangana Anganwadis (no income cap), Balamrutham for babies, 1098 Childline rescue, and legal child adoption via CARA.',
      te: 'ఆదాయ పరిమితి లేకుండా గర్భిణీలు & బాలింతలకు అంగన్‌వాడీల్లో రోజూ పోషకాహార భోజనం, గుడ్డు & పాలు (ఆరోగ్య లక్ష్మి), బాలామృతం, MCH కిట్లు, 1098 చైల్డ్‌లైన్ & చట్టబద్ధ CARA దత్తత.'
    },
    facts: {
      en: [
        { label: 'Arogya Lakshmi', value: '1 Hot Meal + Egg + 200ml Milk/day' },
        { label: 'Income / Caste Limit', value: 'NONE (Universal at Anganwadis)' },
        { label: 'Child Emergency', value: '1098 (Childline 24×7) · 112' },
        { label: 'Legal Adoption Only', value: 'CARA (cara.wcd.gov.in)' }
      ],
      te: [
        { label: 'ఆరోగ్య లక్ష్మి', value: 'రోజూ 1 భోజనం + గుడ్డు + 200ml పాలు' },
        { label: 'ఆదాయ పరిమితి', value: 'లేదు (అందరికీ ఉచితం)' },
        { label: 'పిల్లల అత్యవసరం', value: '1098 (చైల్డ్‌లైన్ 24×7) · 112' },
        { label: 'చట్టబద్ధ దత్తత', value: 'CARA (cara.wcd.gov.in) ద్వారా మాత్రమే' }
      ]
    },
    eligibility: {
      en: [
        'Arogya Lakshmi (One Full Meal): Every pregnant woman and lactating mother (up to 6 months post-delivery) registered at a neighbourhood Telangana Anganwadi with a Mother & Child Protection (MCP) card receives 1 hot cooked meal (25 days/month) + 1 boiled egg + 200 ml milk daily + IFA tablets—zero income/caste bar.',
        'Children (7 months – 6 years): Babies 7m–3y receive Take-Home Balamrutham nutrition + 16 eggs/month; preschoolers 3–6y receive daily hot meals, eggs, and early learning at Anganwadi Centres.',
        'Legal Adoption (CARA / CARINGS): Adopting a child privately from a hospital or intermediary is a serious criminal offence—prospective parents MUST register exclusively on cara.wcd.gov.in.',
        'Child Protection (1098): Dial 1098 (integrated with 112) 24×7 to stop child marriage, child labour, abandonment, or child abuse.'
      ],
      te: [
        'ఆరోగ్య లక్ష్మి: సమీప అంగన్‌వాడీలో MCP కార్డుతో నమోదైన ప్రతి గర్భిణీ & బాలింతకు ఆదాయ పరిమితి లేకుండా నెలకు 25 రోజులు భోజనం + రోజూ గుడ్డు & పాలు.',
        'చిన్నారులు (7 నెలలు – 6 ఏళ్లు): బాలామృతం, గుడ్లు & ప్రీ-స్కూల్ విద్య ఉచితం.',
        'చట్టబద్ధ దత్తత (CARA): ప్రైవేట్/ఆసుపత్రి దత్తతలు నేరం—కేవలం cara.wcd.gov.in ద్వారా మాత్రమే చట్టబద్ధ దత్తత తీసుకోవాలి.',
        'బాలల రక్షణ: బాల్య వివాహాలు, బాల కార్మికులు లేదా వేధింపులపై 24×7 హెల్ప్‌లైన్ 1098కు కాల్ చేయండి.'
      ]
    },
    steps: {
      en: [
        'Visit your ward/village Anganwadi Centre with Aadhaar and antenatal checkup slip to receive your MCP Card and start Arogya Lakshmi meals and immunization tracking.',
        'Deliver at any Telangana Government Hospital to receive free 102 Amma Vodi transport and MCH / Nutrition Kits.',
        'For Child Adoption: Create a Prospective Adoptive Parent (PAP) profile directly on cara.wcd.gov.in and complete the Home Study Report with a Specialized Adoption Agency.'
      ],
      te: [
        'ఆధార్ & గర్భధారణ స్లిప్‌తో మీ సమీప అంగన్‌వాడీ కేంద్రంలో MCP కార్డు పొంది ఆరోగ్య లక్ష్మి సేవలు ప్రారంభించండి.',
        'ప్రభుత్వ ఆసుపత్రిలో ప్రసవం ద్వారా 102 అమ్మ ఒడి & MCH కిట్లు ఉచితంగా పొందండి.',
        'దత్తత కోసం cara.wcd.gov.in లో ఆన్‌లైన్‌లో నమోదు చేసుకోండి.'
      ]
    },
    tips: {
      en: 'If an Anganwadi Centre stays locked or refuses eggs/milk under Arogya Lakshmi, report it to your Mandal Child Development Project Officer (CDPO) or District Collectorate Praja Vani.',
      te: 'అంగన్‌వాడీ కేంద్రం సరిగ్గా తెరవకపోయినా లేదా గుడ్లు/పాలు ఇవ్వకపోయినా మీ మండల CDPO కు లేదా ప్రజా వాణిలో ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana WDCW — Anganwadi & Arogya Lakshmi Portal', url: 'https://awc.tgwdcw.in' },
      { label: 'Telangana MCH Kit & Maternal Care Portal', url: 'https://mchkit.telangana.gov.in' },
      { label: 'CARA — Official Legal Child Adoption Portal', url: 'https://cara.wcd.gov.in' }
    ],
    related: ['she-teams-women-safety', 'basti-dawakhanas-ambulances', 'birth-death-certificates']
  },
  {
    id: 'legal-metrology-mrp-weights',
    category: 'consumer-money',
    subcategoryId: 'consumer-disputes',
    subcategory: { en: 'Consumer Courts & Legal Metrology (MRP/Weights)', te: 'వినియోగదారుల కోర్టులు & లీగల్ మెట్రాలజీ' },
    deptId: 'civil-supplies',
    officeType: 'consumer',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'MRP Overcharging, Petrol Bunks & Weighing Scale Fraud (Legal Metrology)', te: 'అధిక MRP వసూలు, పెట్రోల్ బంక్ & తూకం మోసాల ఫిర్యాదులు (లీగల్ మెట్రాలజీ)' },
    summary: {
      en: 'How Telangana citizens report shops/theatres charging above printed MRP, petrol bunks dispensing short fuel, tampered electronic weighing scales, or missing net-weight labels to Legal Metrology.',
      te: 'ముద్రించిన MRP కంటే ఎక్కువ ధర వసూలు చేసే దుకాణాలు/థియేటర్లు, తక్కువ పెట్రోల్ కొట్టే బంకులు & తూకం మోసాలపై తెలంగాణ లీగల్ మెట్రాలజీకి ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'tglm.cgg.gov.in (Online Complaints)' },
        { label: 'Helpline Phones', value: '040-27613667 · 040-27663711' },
        { label: '5-Litre Petrol Test', value: 'Right to demand 5L measure check at any bunk' },
        { label: 'Cooling Charges', value: 'Illegal above printed MRP on bottles' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'tglm.cgg.gov.in (ఆన్‌లైన్ ఫిర్యాదు)' },
        { label: 'హెల్ప్‌లైన్', value: '040-27613667 · 040-27663711' },
        { label: 'పెట్రోల్ తనిఖీ హక్కు', value: 'ఏ బంక్‌లోనైనా 5L కొలత పరీక్ష అడిగే హక్కు' },
        { label: 'కూలింగ్ ఛార్జీలు', value: 'MRP కంటే అదనపు కూలింగ్ ఛార్జ్ చట్టవిరుద్ధం' }
      ]
    },
    ratesTable: {
      headers: { en: ['Violation / Citizen Right', 'Statutory Legal Rule', 'Filing Channel & Fee'], te: ['ఉల్లంఘన / పౌర హక్కు', 'చట్టపరమైన నిబంధన', 'ఫిర్యాదు మార్గం & ఫీజు'] },
      rows: {
        en: [
          ['MRP Overcharging / Cooling Charges', 'Zero surcharge allowed above printed MRP (LM Act 2009)', 'tglm.cgg.gov.in / 040-27613667 · ₹0'],
          ['Short Petrol / Diesel Delivery', 'Every bunk must perform a live stamped 5-litre test on demand', 'tglm.cgg.gov.in + Bunk Complaint Register · ₹0'],
          ['Tampered / Unstamped Weighing Scales', 'Mandatory periodic Legal Metrology stamp on all retail scales', 'tglm.cgg.gov.in / clm-ts@nic.in · ₹0'],
          ['Missing Net Weight / Mfg / Expiry Label', 'Mandatory declarations under Packaged Commodities Rules, 2011', 'Legal Metrology + NCH 1915 · ₹0']
        ],
        te: [
          ['అధిక MRP / కూలింగ్ ఛార్జీలు', 'ముద్రించిన MRP పై ₹1 కూడా అదనంగా వసూలు చేయరాదు', 'tglm.cgg.gov.in / 040-27613667 · ₹0'],
          ['పెట్రోల్ / డీజిల్ తక్కువ కొలత', 'అడిగిన వెంటనే 5 లీటర్ల ప్రభుత్వ ముద్ర పాత్రతో తనిఖీ చేయాలి', 'tglm.cgg.gov.in + బంక్ ఫిర్యాదు పుస్తకం · ₹0'],
          ['స్టాంప్ లేని / తప్పుడు తూకం యంత్రాలు', 'అన్ని దుకాణాల తూకం యంత్రాలకు లీగల్ మెట్రాలజీ స్టాంప్ తప్పనిసరి', 'tglm.cgg.gov.in / clm-ts@nic.in · ₹0'],
          ['బరువు / తయారీ / ఎక్స్‌పైరీ వివరాలు లేకపోవడం', 'ప్యాకేజ్డ్ కమోడిటీస్ రూల్స్ 2011 ప్రకారం వివరాలు తప్పనిసరి', 'లీగల్ మెట్రాలజీ + NCH 1915 · ₹0']
        ]
      }
    },
    eligibility: {
      en: [
        'Strict MRP Ban: No retail shop, supermarket, cinema hall, airport stall, or highway dhaba may charge even ₹1 above the printed MRP on packaged water, cold drinks, snacks, or groceries (charging extra “cooling charges” is illegal).',
        'Right to Test Petrol Bunks: Every petrol station in Telangana MUST maintain a stamped 5-litre calibrated test measure—you have the legal right to demand a live 5-litre quantity check on the spot.',
        'Verified Weighing Scales: All jewellery, vegetable, meat, and grocery electronic scales must carry a valid Legal Metrology verification stamp & certificate.'
      ],
      te: [
        'MRP నిబంధన: ఏ దుకాణం, థియేటర్ లేదా హైవే దాబా ప్యాకేజ్డ్ వస్తువులపై MRP కంటే ఒక్క రూపాయి కూడా ఎక్కువ (కూలింగ్ ఛార్జ్ సహా) వసూలు చేయకూడదు.',
        'పెట్రోల్ కొలత హక్కు: ప్రతి పెట్రోల్ బంక్‌లో ప్రభుత్వ ముద్ర ఉన్న 5 లీటర్ల కొలత పాత్ర ఉండాలి—అనుమానం వస్తే అక్కడే తనిఖీ చేయించుకునే హక్కు మీకుంది.',
        'తూకం యంత్రాలు: దుకాణాలు & నగల షాపుల తూకం యంత్రాలకు చెల్లుబాటు అయ్యే లీగల్ మెట్రాలజీ స్టాంప్ తప్పనిసరి.'
      ]
    },
    steps: {
      en: [
        'Save the printed bill/UPI receipt plus a clear photo showing the printed MRP/net weight on the package and the shop’s name/address.',
        'File a free online complaint on Telangana Legal Metrology (tglm.cgg.gov.in) or email clm-ts@nic.in / call 040-27613667.',
        'Inspectors conduct surprise raids and levy statutory compounding fines; you can also claim consumer compensation on e-jagriti.gov.in.'
      ],
      te: [
        'బిల్లు/UPI రసీదు, ప్యాకెట్‌పై ముద్రించిన MRP & దుకాణం పేరు కనిపించే ఫోటో తీసుకోండి.',
        'tglm.cgg.gov.in లో ఆన్‌లైన్ ఫిర్యాదు నమోదు చేయండి లేదా 040-27613667కు కాల్ చేయండి.',
        'లీగల్ మెట్రాలజీ అధికారులు తనిఖీ చేసి జరిమానా విధిస్తారు.'
      ]
    },
    tips: {
      en: 'Restaurants serving sit-down food with ambience can set menu prices, but packaged items sold over the counter (like sealed water bottles at retail/theatres) cannot exceed printed MRP.',
      te: 'కౌంటర్‌లో విక్రయించే సీల్డ్ నీటి బాటిళ్లు & స్నాక్స్‌పై ముద్రించిన MRP కంటే ఎక్కువ ధర వసూలు చేయడం చట్టవిరుద్ధం.'
    },
    officialLinks: [
      { label: 'Telangana Legal Metrology — Online Complaints', url: 'https://tglm.cgg.gov.in/' },
      { label: 'National Consumer Helpline (1915)', url: 'https://consumerhelpline.gov.in/user/' }
    ],
    related: ['consumer-rights-telangana', 'food-safety-fssai', 'drug-quality-dca']
  },
  {
    id: 'chit-funds-safety-tchits',
    category: 'consumer-money',
    subcategoryId: 'cyber-financial-scams',
    subcategory: { en: 'Cyber Fraud (1930), CEIR & Chit Fund Safety', te: 'సైబర్ మోసాలు (1930), CEIR & చిట్ ఫండ్స్' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Verifying Legal Chit Funds & Reporting Chit Scams (T-Chits)', te: 'చట్టబద్ధ చిట్ ఫండ్స్ తనిఖీ & చిట్ మోసాల ఫిర్యాదులు (T-Chits)' },
    summary: {
      en: 'How to verify whether a Telangana chit fund company and specific chit group are legally registered with 100% bank security deposit on T-Chits before investing, and how to file arbitration disputes.',
      te: 'పెట్టుబడి పెట్టే ముందు చిట్ ఫండ్ సంస్థ & ఆ చిట్ గ్రూప్ T-Chits లో 100% బ్యాంకు సెక్యూరిటీతో చట్టబద్ధంగా నమోదైందో లేదో తనిఖీ చేయడం మరియు వివాదాల పరిష్కారం.'
    },
    facts: {
      en: [
        { label: 'Official Check', value: 'registration.telangana.gov.in (T-Chits)' },
        { label: 'Governing Law', value: 'Chit Funds Act, 1982' },
        { label: 'Mandatory Security', value: '100% Chit Value Bank Deposit by Foreman' },
        { label: 'Commission Cap', value: 'Max 7% Foreman Commission' }
      ],
      te: [
        { label: 'అధికారిక తనిఖీ', value: 'registration.telangana.gov.in (T-Chits)' },
        { label: 'చట్టం', value: 'చిట్ ఫండ్స్ చట్టం, 1982' },
        { label: 'తప్పనిసరి భద్రత', value: 'ఫోర్‌మాన్ 100% బ్యాంకు సెక్యూరిటీ డిపాజిట్' },
        { label: 'కమిషన్ పరిమితి', value: 'గరిష్టం 7% ఫోర్‌మాన్ కమిషన్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Statutory Chit Safeguard', 'Legal Limit / Requirement', 'How to Verify'], te: ['చట్టబద్ధ చిట్ భద్రత', 'చట్టపరమైన పరిమితి / నిబంధన', 'తనిఖీ విధానం'] },
      rows: {
        en: [
          ['Foreman Bank Security Deposit', '100% of total chit value pledged to Registrar', 'Confirm active security status on registration.telangana.gov.in'],
          ['Legal Group Approvals', 'Prior Sanction Order (PSO) + Commencement Cert (CC)', 'Verify YOUR exact Chit Group Series Number before paying'],
          ['Foreman Commission Ceiling', 'Maximum 7% of chit amount (Chit Funds Act, 1982)', 'Check printed clause in your signed Chit Agreement'],
          ['Prized Amount Payout & Arbitration', 'Dispute petition if delayed >30 days post-surety', 'File before District Deputy Registrar of Chits (IGRS)']
        ],
        te: [
          ['ఫోర్‌మాన్ బ్యాంకు సెక్యూరిటీ డిపాజిట్', 'మొత్తం చిట్ విలువలో 100% రిజిస్ట్రార్ పేరుపై డిపాజిట్', 'registration.telangana.gov.in లో సెక్యూరిటీ స్థితి చూడండి'],
          ['అధికారిక గ్రూప్ అనుమతులు', 'ప్రయర్ శాంక్షన్ (PSO) + కమెన్స్‌మెంట్ సర్టిఫికెట్ (CC)', 'చెల్లించే ముందే మీ చిట్ గ్రూప్ సిరీస్ నంబర్ సరిచూసుకోండి'],
          ['ఫోర్‌మాన్ కమిషన్ గరిష్ట పరిమితి', 'చిట్ మొత్తంలో గరిష్టం 7% (చిట్ ఫండ్స్ చట్టం 1982)', 'సంతకం చేసిన చిట్ అగ్రిమెంట్‌లో నిబంధన చూడండి'],
          ['పాడుకున్న డబ్బు చెల్లింపు & వివాదాలు', 'పూచీకత్తు తర్వాత 30 రోజులు దాటితే ఆర్బిట్రేషన్ హక్కు', 'జిల్లా డిప్యూటీ రిజిస్ట్రార్ ఆఫ్ చిట్స్ (IGRS) వద్ద ఫిర్యాదు']
        ]
      }
    },
    eligibility: {
      en: [
        'Three Mandatory Proofs of a Legal Chit: (1) Prior Sanction Order (PSO), (2) 100% Chit Value Security Deposit pledged to the Deputy Registrar of Chits, and (3) Commencement Certificate (CC) for YOUR specific chit series.',
        'Unregistered “Private/Colony Chits” Carry Zero Protection: Informal neighbourhood chits run without Registrar approval are illegal under the Chit Funds Act and offer no bank security backup if the organizer disappears.'
      ],
      te: [
        'చట్టబద్ధ చిట్‌కు 3 ఆధారాలు: ప్రయర్ శాంక్షన్ ఆర్డర్ (PSO), 100% బ్యాంకు సెక్యూరిటీ డిపాజిట్ & మీ చిట్ గ్రూప్‌కు కమెన్స్‌మెంట్ సర్టిఫికెట్ (CC).',
        'రిజిస్టర్ కాని ప్రైవేట్/కాలనీ చిట్టీలు చట్టవిరుద్ధం—నిర్వాహకుడు మోసం చేస్తే ఎటువంటి బ్యాంకు సెక్యూరిటీ రక్షణ ఉండదు.'
      ]
    },
    steps: {
      en: [
        'Before paying your first instalment, look up the company AND your exact Chit Group Series Number on T-Chits (registration.telangana.gov.in).',
        'Demand a signed Chit Agreement copy and pay instalments ONLY to the registered company bank account/UPI (never personal staff accounts).',
        'If prized chit money is delayed beyond 30 days after furnishing sureties, file a statutory Dispute Petition before the District Deputy Registrar of Chits (IGRS) or lodge a police FIR for cheating.'
      ],
      te: [
        'మొదటి వాయిదా చెల్లించే ముందే T-Chits (registration.telangana.gov.in) లో కంపెనీ & మీ చిట్ గ్రూప్ నంబర్ తనిఖీ చేయండి.',
        'సంతకం చేసిన చిట్ అగ్రిమెంట్ తీసుకొని కేవలం కంపెనీ అధికారిక బ్యాంకు ఖాతాకే చెల్లించండి.',
        'పాడుకున్న డబ్బు 30 రోజులు దాటినా ఇవ్వకపోతే జిల్లా డిప్యూటీ రిజిస్ట్రార్ ఆఫ్ చిట్స్ (IGRS) వద్ద ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Never sign blank stamp papers or undated blank cheques as chit surety—specify exact chit series number, amount, and purpose on every guarantee document.',
      te: 'చిట్టీ పూచీకత్తు కోసం ఎప్పుడూ ఖాళీ స్టాంప్ పేపర్లు లేదా తేదీ లేని ఖాళీ చెక్కులపై సంతకం చేయవద్దు.'
    },
    officialLinks: [
      { label: 'T-Chits — Official Chit Fund Verification Portal', url: 'https://registration.telangana.gov.in' },
      { label: 'Telangana Police Citizen Login (Report Fraud)', url: 'https://www.tspolice.gov.in' }
    ],
    related: ['cyber-fraud-1930', 'consumer-rights-telangana', 'police-fir-zero-fir']
  },
  {
    id: 'endowments-temple-sevas',
    category: 'government-rural',
    subcategoryId: 'temples-tourism-culture',
    subcategory: { en: 'Endowments Temples, Tourism & Artist Welfare', te: 'దేవాదాయ ఆలయాలు, పర్యాటకం & కళాకారుల సంక్షేమం' },
    deptId: 'revenue',
    officeType: 'meeseva',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Endowments Temples: Online Darshan, Sevas & Accommodation (Yadadri, Bhadrachalam, Vemulawada & Basara)', te: 'దేవాదాయ శాఖ ఆలయాలు: యాదాద్రి, భద్రాచలం, వేములవాడ & బాసర ఆన్‌లైన్ దర్శనం & సేవలు' },
    summary: {
      en: 'Official government booking portals for Special Entry Darshan, Arjitha Sevas (Kalyanotsavam, Kode Mrokkubadi, Aksharabhyasam), temple cottages, and Archaka Dhoopa Deepa Naivedyam (DDN) welfare.',
      te: 'యాదాద్రి, భద్రాచలం, వేములవాడ & బాసర ఆలయాల్లో స్పెషల్ దర్శనం, ఆర్జిత సేవలు, వసతి బుకింగ్ (అధికారిక పోర్టళ్లు & T-App ఫోలియో) మరియు అర్చకుల DDN సంక్షేమం.'
    },
    facts: {
      en: [
        { label: 'Yadadri Official', value: 'yadagiriguttasrilakshminarasimhaswamy.org' },
        { label: 'Bhadrachalam', value: 'bhadradritemple.telangana.gov.in' },
        { label: 'Multi-Temple App', value: 'T-App Folio / MeeSeva Temples' },
        { label: 'Endowments Help', value: '040-24757320' }
      ],
      te: [
        { label: 'యాదాద్రి ఆలయం', value: 'yadagiriguttasrilakshminarasimhaswamy.org' },
        { label: 'భద్రాచలం ఆలయం', value: 'bhadradritemple.telangana.gov.in' },
        { label: 'అన్ని ఆలయాల యాప్', value: 'T-App ఫోలియో / మీసేవ' },
        { label: 'దేవాదాయ హెల్ప్‌లైన్', value: '040-24757320' }
      ]
    },
    ratesTable: {
      headers: { en: ['Major Endowments Temple', 'Official Booking Portal', 'Available Online Services'], te: ['ప్రధాన దేవాదాయ ఆలయం', 'అధికారిక బుకింగ్ పోర్టల్', 'ఆన్‌లైన్ సేవలు'] },
      rows: {
        en: [
          ['Yadadri (Sri Lakshmi Narasimha Swamy)', 'yadagiriguttasrilakshminarasimhaswamy.org', 'Special Entry Darshan, Kalyanotsavam, Abhishekam & Cottages'],
          ['Bhadrachalam (Sri Sita Ramachandra Swamy)', 'bhadradritemple.telangana.gov.in', 'Nitya Kalyanam, Sevas, e-Hundi & Pilgrim Rooms'],
          ['Vemulawada (Sri Raja Rajeshwara Swamy)', 'vemulawadatemple.org / T-App Folio', 'Kode Mrokkubadi, Abhishekam & Temple Accommodation'],
          ['Basara & Other Endowments Temples', 'endowments.ts.nic.in / T-App Folio', 'Aksharabhyasam, Arjitha Sevas & Archaka DDN Welfare']
        ],
        te: [
          ['యాదాద్రి (శ్రీ లక్ష్మీ నరసింహ స్వామి)', 'yadagiriguttasrilakshminarasimhaswamy.org', 'స్పెషల్ దర్శనం, కళ్యాణోత్సవం, అభిషేకం & కాటేజీలు'],
          ['భద్రాచలం (శ్రీ సీతారామచంద్ర స్వామి)', 'bhadradritemple.telangana.gov.in', 'నిత్య కళ్యాణం, సేవలు, ఇ-హుండీ & వసతి గదులు'],
          ['వేములవాడ (శ్రీ రాజరాజేశ్వర స్వామి)', 'vemulawadatemple.org / T-App ఫోలియో', 'కోడె మొక్కుబడి, అభిషేకం & ఆలయ వసతి'],
          ['బాసర & ఇతర దేవాదాయ ఆలయాలు', 'endowments.ts.nic.in / T-App ఫోలియో', 'అక్షరాభ్యాసం, ఆర్జిత సేవలు & అర్చకుల DDN సంక్షేమం']
        ]
      }
    },
    eligibility: {
      en: [
        'Devotee Online Bookings: Open to all devotees—book Special Entry Darshan, Arjitha Sevas (Abhishekam, Kalyanotsavam, Vemulawada Kode Mrokkubadi, Basara Aksharabhyasam), e-Hundi donations, and temple cottages at official fixed rates.',
        'Archaka & Temple Welfare: Priests of rural and small temples can apply for monthly Dhoopa Deepa Naivedyam (DDN) grants through the District Endowments Assistant Commissioner.'
      ],
      te: [
        'భక్తుల ఆన్‌లైన్ బుకింగ్: భక్తులందరూ యాదాద్రి, భద్రాచలం, వేములవాడ & బాసర ఆలయాల దర్శనం, సేవలు, ఇ-హుండీ & కాటేజీలను అధికారిక ధరలకే ఆన్‌లైన్‌లో బుక్ చేసుకోవచ్చు.',
        'అర్చకుల సంక్షేమం (DDN): చిన్న/గ్రామీణ ఆలయాల అర్చకులు జిల్లా దేవాదాయ ఆఫీసు ద్వారా దూప దీప నైవేద్యం (DDN) నెలవారీ నిధులకు దరఖాస్తు చేయవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Visit the official temple portal directly (Yadadri, Bhadrachalam, Vemulawada, or Basara links below) OR open the “Endowments / Temple Sevas” section in T-App Folio / MeeSeva.',
        'Select date, seva/darshan slot, and devotee Aadhaar details, pay online, and download the QR-coded official ticket.',
        'Report any unauthorised private touts or fake booking websites to Endowments Commissionerate (040-24757320) or Cyber Crime (1930).'
      ],
      te: [
        'అధికారిక ఆలయ వెబ్‌సైట్ (యాదాద్రి, భద్రాచలం, వేములవాడ, బాసర) లేదా T-App ఫోలియో / మీసేవలో లాగిన్ అవ్వండి.',
        'తేదీ, సేవ & భక్తుల ఆధార్ వివరాలు నమోదు చేసి ఆన్‌లైన్ చెల్లింపుతో QR టికెట్ డౌన్‌లోడ్ చేసుకోండి.',
        'నకిలీ వెబ్‌సైట్లపై 040-24757320 లేదా 1930కు ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Beware of fake look-alike Google Ad websites for Yadadri or Bhadrachalam cottage booking—ONLY book on official `.telangana.gov.in` temple domains or T-App Folio.',
      te: 'యాదాద్రి లేదా భద్రాచలం గదుల బుకింగ్ కోసం గూగుల్‌లో వచ్చే నకిలీ ప్రకటనల సైట్లను నమ్మకండి—అధికారిక `.telangana.gov.in` పోర్టళ్లలో మాత్రమే బుక్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Endowments Department Portal', url: 'https://endowments.ts.nic.in' },
      { label: 'Yadadri Temple Official Online Sevas & Darshan', url: 'https://yadagiriguttasrilakshminarasimhaswamy.org' },
      { label: 'Bhadrachalam Temple Official Portal', url: 'https://bhadradritemple.telangana.gov.in/' },
      { label: 'Vemulawada Sri Raja Rajeshwara Swamy Temple', url: 'https://www.vemulawadatemple.org' }
    ],
    related: ['tourism-tgtdc-artist-welfare', 'tgsrtc-free-bus', 'meeseva-certificates']
  },
  {
    id: 'tourism-tgtdc-artist-welfare',
    category: 'government-rural',
    subcategoryId: 'temples-tourism-culture',
    subcategory: { en: 'Endowments Temples, Tourism & Artist Welfare', te: 'దేవాదాయ ఆలయాలు, పర్యాటకం & కళాకారుల సంక్షేమం' },
    deptId: 'yatc',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Telangana Tourism (TGTDC Haritha Hotels & Tours) & Artist ID / Pension', te: 'తెలంగాణ పర్యాటకం (TGTDC హరిత హోటళ్లు & టూర్లు) & కళాకారుల గుర్తింపు / పెన్షన్' },
    summary: {
      en: 'Booking official TGTDC Haritha Hotels, temple & heritage bus packages, river boating, and Sound & Light shows (Golconda/Warangal), plus Telangana Artist ID cards and cultural pensions.',
      te: 'TGTDC హరిత హోటళ్లు, పర్యాటక బస్సు ప్యాకేజీలు, బోటింగ్ & గోల్కొండ/వరంగల్ సౌండ్ అండ్ లైట్ షో బుకింగ్ మరియు తెలంగాణ కళాకారుల ID కార్డు & పెన్షన్ వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Tourism Helpline', value: '1800-425-46464 (Toll-Free)' },
        { label: 'Direct Booking', value: 'tgtdc.in · tourism.telangana.gov.in' },
        { label: 'Culture & Artists', value: 'tgdtculture.com (Artist ID & Pension)' },
        { label: 'Key Destinations', value: 'Ramappa, Nagarjuna Sagar, Bogatha, Warangal' }
      ],
      te: [
        { label: 'టూరిజం హెల్ప్‌లైన్', value: '1800-425-46464 (టోల్-ఫ్రీ)' },
        { label: 'ఆన్‌లైన్ బుకింగ్', value: 'tgtdc.in · tourism.telangana.gov.in' },
        { label: 'కళాకారుల పోర్టల్', value: 'tgdtculture.com (ID & పెన్షన్)' },
        { label: 'ముఖ్య ప్రదేశాలు', value: 'రామప్ప, నాగార్జున సాగర్, బొగత, వరంగల్' }
      ]
    },
    eligibility: {
      en: [
        'TGTDC Hospitality & Tours: Open to all domestic and international travellers—includes Haritha Resorts at Nagarjuna Sagar, Somasila, Laknavaram, Ramappa, Yadadri, Bhadrachalam, and Ananthagiri, plus 1-day/multi-day pilgrimage tours from Hyderabad.',
        'Telangana Artist ID & Pension (Dept. of Language & Culture): Traditional folk, classical, Oggu Katha, Perini, Burra Katha, and literary artists can register online for official Artist ID cards, Ravindra Bharathi bookings, and elderly artist pensions.'
      ],
      te: [
        'TGTDC టూరిజం: నాగార్జున సాగర్, సోమశిల, లక్నవరం, రామప్ప, యాదాద్రి & అనంతగిరి హరిత రిసార్ట్లు మరియు హైదరాబాద్ నుండి ఆధ్యాత్మిక/వారసత్వ టూర్ ప్యాకేజీలు.',
        'కళాకారుల సంక్షేమం: జానపద, శాస్త్రీయ & సాంస్కృతిక కళాకారులు అధికారిక Artist ID కార్డు & వృద్ధ కళాకారుల పెన్షన్ కోసం ఆన్‌లైన్‌లో నమోదు చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Book rooms, tour packages, or boating directly on TGTDC (tgtdc.in) or tourism.telangana.gov.in—instant voucher and online cancellation available.',
        'For Telangana Artist ID Card or Pension: Register online on tgdtculture.com with Aadhaar, art-form video/certificates, and District Cultural Officer verification.'
      ],
      te: [
        'tgtdc.in లేదా tourism.telangana.gov.in లో నేరుగా హరిత హోటల్ గదులు & టూర్ ప్యాకేజీలు బుక్ చేసుకోండి.',
        'కళాకారుల ID కార్డు & పెన్షన్ కోసం tgdtculture.com లో ఆధార్ & కళా ఆధారాలతో నమోదు చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Eco-tourism forest safaris and cottages inside Kawal & Amrabad Tiger Reserves are booked separately through the Telangana Forest Department eco-tourism portal.',
      te: 'కవ్వాల్ & అమ్రాబాద్ టైగర్ రిజర్వ్ ఎకో-టూరిజం సఫారీలను తెలంగాణ అటవీ శాఖ పోర్టల్‌లో విడిగా బుక్ చేసుకోవాలి.'
    },
    officialLinks: [
      { label: 'TGTDC Direct Hotel & Tour Booking', url: 'https://www.tgtdc.in/' },
      { label: 'Telangana Tourism Official Portal', url: 'https://www.tourism.telangana.gov.in/' },
      { label: 'Telangana Language & Culture (Artist ID & Pension)', url: 'https://www.tgdtculture.com' }
    ],
    related: ['endowments-temple-sevas', 'tree-felling-wildlife-1926', 'tgsrtc-free-bus']
  }
];
