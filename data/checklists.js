// 13 Printable Interactive Document Checklists for Telangana Citizen Services

export const CHECKLISTS = [
  {
    id: 'business-reg',
    title: { en: 'Starting a Business in Telangana (Shop / MSME / Startup)', te: 'తెలంగాణలో వ్యాపారం ప్రారంభం (షాప్ / MSME / స్టార్టప్)' },
    where: { en: 'udyamregistration.gov.in · labour.telangana.gov.in · ipass.telangana.gov.in', te: 'ఉద్యమ్ · లేబర్ పోర్టల్ · TG-iPASS' },
    guideId: 'sole-proprietorship-setup',
    tip: {
      en: 'Udyam MSME and GST registrations are 100% free on official government portals. Pay your annual Shops & Establishments fee between Nov 1 and Dec 1 to avoid 25%–50% late penalties.',
      te: 'ఉద్యమ్ MSME మరియు GST అధికారిక పోర్టళ్లలో పూర్తిగా ఉచితం. షాప్స్ యాక్ట్ వార్షిక ఫీజును నవంబర్ 1 – డిసెంబర్ 1 లోపు చెల్లిస్తే జరిమానా ఉండదు.'
    },
    docs: [
      { id: 'br-1', required: true, name: { en: 'Owner / Partner / Director PAN & Aadhaar Cards', te: 'యజమాని / భాగస్వాముల పాన్ & ఆధార్ కార్డులు' }, note: { en: 'Mobile linked to Aadhaar for e-Sign & OTP on Udyam, GST & Labour portals.', te: 'ఉద్యమ్, GST & లేబర్ పోర్టళ్లలో OTP కోసం మొబైల్ లింక్ ఉండాలి.' } },
      { id: 'br-2', required: true, name: { en: 'Commercial Premises Proof (Rental Agreement / Sale Deed + Electricity Bill)', te: 'వ్యాపార స్థల ఆధారం (అద్దె ఒప్పందం / సేల్ డీడ్ + విద్యుత్ బిల్లు)' }, note: { en: 'Include Owner NOC if premises are rented.', te: 'అద్దె స్థలమైతే యజమాని NOC జత చేయండి.' } },
      { id: 'br-3', required: true, name: { en: 'Free MSME Udyam Registration Certificate', te: 'ఉచిత MSME ఉద్యమ్ సర్టిఫికెట్' }, note: { en: 'Generated instantly on udyamregistration.gov.in.', te: 'udyamregistration.gov.in లో తక్షణమే లభిస్తుంది.' } },
      { id: 'br-4', required: true, name: { en: 'Telangana Shops & Establishments Registration', te: 'తెలంగాణ షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్ నమోదు' }, note: { en: 'Mandatory within 30 days on labour.telangana.gov.in (₹100–₹500+ slab).', te: '30 రోజుల్లో labour.telangana.gov.in లో నమోదు తప్పనిసరి.' } },
      { id: 'br-5', required: false, name: { en: 'Municipal / GHMC Trade Licence & FSSAI (if food)', te: 'మున్సిపల్ / GHMC ట్రేడ్ లైసెన్స్ & FSSAI' }, note: { en: 'Required for physical shops, clinics, cafés, and restaurants.', te: 'దుకాణాలు, క్లినిక్లు & ఆహార వ్యాపారాలకు అవసరం.' } },
      { id: 'br-6', required: false, name: { en: 'GSTIN & Professional Tax (PTRC / PTEC) Registration', te: 'GSTIN & ప్రొఫెషనల్ ట్యాక్స్ (PTRC / PTEC)' }, note: { en: 'GST if turnover > ₹40L goods / ₹20L services; PTRC if any employee earns > ₹15,000/mo.', te: 'టర్నోవర్ పరిమితి దాటితే GST; ఉద్యోగుల జీతం ₹15,000 దాటితే PTRC.' } }
    ]
  },
  {
    id: 'rwa-reg',
    title: { en: 'Resident Welfare Association (RWA) Registration', te: 'రెసిడెంట్ వెల్ఫేర్ అసోసియేషన్ (RWA) రిజిస్ట్రేషన్' },
    where: { en: 'IGRS Telangana (registration.telangana.gov.in) / District Registrar of Societies', te: 'IGRS తెలంగాణ / జిల్లా రిజిస్ట్రార్ ఆఫ్ సొసైటీస్' },
    guideId: 'rwa-resident-welfare',
    tip: {
      en: 'Keep at least 7 adult founding members and 3 Executive Committee members. After registration, obtain an Association PAN, open a dedicated bank account, and take formal handover of the builder’s corpus fund and OC.',
      te: 'కనీసం 7 మంది వ్యవస్థాపక సభ్యులు & 3 కమిటీ సభ్యులు ఉండాలి. నమోదు తర్వాత RWA పాన్ & బ్యాంకు ఖాతా తెరిచి బిల్డర్ నుండి కార్పస్ ఫండ్ స్వాధీనం చేసుకోండి.'
    },
    docs: [
      { id: 'rw-1', required: true, name: { en: 'Memorandum of Association (MOA)', te: 'మెమోరాండం ఆఫ్ అసోసియేషన్ (MOA)' }, note: { en: 'Unique association name, registered office address, aims & founding member list (≥7).', te: 'అసోసియేషన్ పేరు, చిరునామా, లక్ష్యాలు & ≥7 సభ్యుల వివరాలు.' } },
      { id: 'rw-2', required: true, name: { en: 'Signed Bye-Laws / Rules & Regulations', te: 'సంతకం చేసిన బై-లాస్ / నియమావళి' }, note: { en: 'Covers membership, maintenance billing, sinking fund, AGM & committee elections.', te: 'సభ్యత్వం, మెయింటెనెన్స్, AGM & ఎన్నికల నిబంధనలు.' } },
      { id: 'rw-3', required: true, name: { en: 'Minutes of Founding General Body Meeting', te: 'వ్యవస్థాపక జనరల్ బాడీ సమావేశపు మినిట్స్' }, note: { en: 'Resolution adopting MOA, Bye-laws, and electing initial office bearers.', te: 'MOA & బై-లాస్ ఆమోదం మరియు కమిటీ ఎన్నిక తీర్మానం.' } },
      { id: 'rw-4', required: true, name: { en: 'Aadhaar & PAN Copies of Executive Committee Members', te: 'కమిటీ సభ్యుల ఆధార్ & పాన్ కాపీలు' }, note: { en: 'President, Vice President, Secretary, Joint Secretary, Treasurer.', te: 'అధ్యక్షుడు, కార్యదర్శి, కోశాధికారి మొదలైన వారి పత్రాలు.' } },
      { id: 'rw-5', required: true, name: { en: 'Affidavit / Declaration & Community Office Address Proof', te: 'అఫిడవిట్ & ఆఫీసు చిరునామా ఆధారం' }, note: { en: 'Signed by President/Secretary with ₹2,000 statutory fee via IGRS.', te: 'అధ్యక్షుడు/కార్యదర్శి సంతకంతో ₹2,000 ఫీజు.' } }
    ]
  },
  {
    id: 'tenant-checklist',
    title: { en: 'Renting a Home in Telangana (Tenant Move-In Checklist)', te: 'తెలంగాణలో ఇల్లు అద్దెకు తీసుకునేటప్పుడు చెక్‌లిస్ట్' },
    where: { en: 'IGRS e-Stamp / SRO (if ≥12 months) · Telangana Police Hawk Eye App', te: 'IGRS ఇ-స్టాంప్ / SRO · తెలంగాణ పోలీస్ Hawk Eye యాప్' },
    guideId: 'tenant-rights-renting',
    tip: {
      en: 'Because modern Hyderabad rentals are exempt from the 1960 Rent Control Act, your written Rental Agreement is your strongest legal shield—specify deposit refund timeline and painting charges clearly.',
      te: 'ఆధునిక అద్దె ఇళ్లకు మీ లిఖితపూర్వక అద్దె ఒప్పందమే ప్రధాన చట్టపరమైన రక్షణ—డిపాజిట్ వాపసు గడువు & పెయింటింగ్ కోతలను స్పష్టంగా రాయించుకోండి.'
    },
    docs: [
      { id: 'tn-1', required: true, name: { en: 'Written Rental Agreement on Proper e-Stamp (0.4% for 11 mo)', te: 'సరైన ఇ-స్టాంప్‌పై రాతపూర్వక అద్దె ఒప్పందం' }, note: { en: 'Must be registered at SRO if lease term is 12 months or longer.', te: '12+ నెలల లీజు అయితే సబ్-రిజిస్ట్రార్ వద్ద రిజిస్ట్రేషన్ తప్పనిసరి.' } },
      { id: 'tn-2', required: true, name: { en: 'Landlord Ownership Verification & PAN (if rent >₹8,333/mo)', te: 'యజమాని యాజమాన్య నిర్ధారణ & పాన్ కార్డు' }, note: { en: 'Verify Electricity/Property Tax bill name; landlord PAN needed for HRA & TDS (>₹50k/mo).', te: 'విద్యుత్/ఆస్తి పన్ను బిల్లులో పేరు సరిచూసుకోండి; HRA కోసం పాన్ అవసరం.' } },
      { id: 'tn-3', required: true, name: { en: 'Tenant & Occupant Photo IDs (Aadhaar / Passport)', te: 'అద్దెదారు & కుటుంబ సభ్యుల ఆధార్ / గుర్తింపు కార్డులు' }, note: { en: 'Required for agreement execution and RWA / society move-in pass.', te: 'ఒప్పందం మరియు అపార్ట్‌మెంట్ మూవ్-ఇన్ పాస్ కోసం.' } },
      { id: 'tn-4', required: true, name: { en: 'Police Tenant Verification (Hawk Eye App / Local PS)', te: 'అద్దెదారు పోలీస్ వెరిఫికేషన్ (Hawk Eye యాప్)' }, note: { en: 'Standard compliance across Hyderabad, Cyberabad & Rachakonda.', te: 'హైదరాబాద్, సైబరాబాద్ & రాచకొండ పరిధిలో తప్పనిసరి.' } },
      { id: 'tn-5', required: false, name: { en: 'Dated Move-In Photos, Meter Readings & Digital Payment Proof', te: 'చేరే రోజు ఫోటోలు, మీటర్ రీడింగ్ & UPI/బ్యాంకు రసీదు' }, note: { en: 'Protects against unfair security deposit deductions when vacating.', te: 'ఇల్లు ఖాళీ చేసేటప్పుడు అన్యాయమైన డిపాజిట్ కోతల నుండి రక్షిస్తుంది.' } }
    ]
  },
  {
    id: 'ration-card',
    title: { en: 'White Ration Card (Food Security Card — FSC)', te: 'తెల్ల రేషన్ కార్డు (ఫుడ్ సెక్యూరిటీ కార్డు)' },
    where: { en: 'Nearest MeeSeva Centre / MPDO or GHMC Praja Palana Seva Kendra', te: 'సమీప మీసేవ కేంద్రం / MPDO లేదా GHMC ప్రజా పాలన కేంద్రం' },
    guideId: 'white-ration-card',
    tip: {
      en: 'Ensure every family member’s Aadhaar mobile number is active for eKYC verification. Carry original documents along with one photocopy set.',
      te: 'eKYC కోసం కుటుంబ సభ్యులందరి ఆధార్ మొబైల్ నంబర్ పనిచేస్తుందో లేదో చూసుకోండి.'
    },
    docs: [
      { id: 'rc-1', required: true, name: { en: 'Aadhaar Cards of Head of Family & All Members', te: 'కుటుంబ పెద్ద మరియు సభ్యులందరి ఆధార్ కార్డులు' }, note: { en: 'Must reflect Telangana address and active mobile link.', te: 'తెలంగాణ చిరునామా మరియు మొబైల్ లింక్ ఉండాలి.' } },
      { id: 'rc-2', required: true, name: { en: 'Address Proof in Telangana', te: 'తెలంగాణ నివాస ధృవీకరణ పత్రం' }, note: { en: 'Latest Electricity Bill (TGSPDCL/TGNPDCL), Water Bill, or Rental Agreement.', te: 'తాజా విద్యుత్ బిల్లు, నీటి బిల్లు లేదా అద్దె ఒప్పందం.' } },
      { id: 'rc-3', required: true, name: { en: 'Income Certificate / BPL Self-Declaration', te: 'ఆదాయ ధృవపత్రం / స్వీయ ప్రకటన' }, note: { en: 'Within BPL income limits (Rural ₹1.5 Lakh / Urban ₹2 Lakh).', te: 'BPL ఆదాయ పరిమితిలో ఉండాలి (గ్రామీణ ₹1.5L / పట్టణ ₹2L).' } },
      { id: 'rc-4', required: true, name: { en: 'Passport-Size Photos of Head of Family (2)', te: 'కుటుంబ పెద్ద పాస్‌పోర్ట్ సైజ్ ఫోటోలు (2)' }, note: { en: 'Woman head of household is preferred as primary cardholder.', te: 'కుటుంబంలోని మహిళను ప్రధాన కార్డుదారుగా సూచిస్తారు.' } },
      { id: 'rc-5', required: false, name: { en: 'Marriage Certificate or Birth Certificates', te: 'వివాహ లేదా జనన ధృవపత్రాలు' }, note: { en: 'Required if adding a spouse or newborn child to an existing FSC.', te: 'కొత్తగా భార్య/భర్త లేదా పిల్లలను చేర్చడానికి అవసరం.' } }
    ]
  },
  {
    id: 'meeseva-certs',
    title: { en: 'Caste, Income & Residence Certificates (MeeSeva)', te: 'కుల, ఆదాయ & నివాస ధృవపత్రాలు (మీసేవ)' },
    where: { en: 'Nearest MeeSeva Centre or T-App Folio App', te: 'సమీప మీసేవ కేంద్రం లేదా T-App ఫోలియో యాప్' },
    guideId: 'meeseva-certificates',
    tip: {
      en: 'Official MeeSeva fee caps are ₹62 (Cat A) and ₹80 (Cat B). Report any overcharging on 1100. Keep your Application Number safe to download the signed certificate.',
      te: 'అధికారిక మీసేవ ఫీజు ₹62 / ₹80 మాత్రమే. అధిక ఫీజు అడిగితే 1100కు ఫిర్యాదు చేయండి.'
    },
    docs: [
      { id: 'mc-1', required: true, name: { en: 'Filled MeeSeva Application Form', te: 'నింపిన మీసేవ దరఖాస్తు ఫారమ్' }, note: { en: 'Available at MeeSeva centre or ts.meeseva.telangana.gov.in.', te: 'మీసేవ కేంద్రంలో లేదా పోర్టల్‌లో లభిస్తుంది.' } },
      { id: 'mc-2', required: true, name: { en: 'Applicant’s Aadhaar Card', te: 'దరఖాస్తుదారు ఆధార్ కార్డు' }, note: { en: 'Original for biometric/OTP verification + photocopy.', te: 'బయోమెట్రిక్/OTP కోసం ఒరిజినల్ + జిరాక్స్.' } },
      { id: 'mc-3', required: true, name: { en: 'Food Security (Ration) Card or Utility Bill', te: 'రేషన్ కార్డు లేదా విద్యుత్/నీటి బిల్లు' }, note: { en: 'Used for local address verification by Tahsildar/MRO.', te: 'తహసీల్దార్ స్థానిక విచారణ కోసం ఉపయోగపడుతుంది.' } },
      { id: 'mc-4', required: true, name: { en: 'SSC / School Transfer Certificate (TC) or Bonafide', te: 'SSC మెమో / స్కూల్ TC లేదా బోనఫైడ్' }, note: { en: 'Key proof of caste/community and study-based residence.', te: 'కులం మరియు నివాస నిర్ధారణకు ముఖ్యమైన ఆధారం.' } },
      { id: 'mc-5', required: false, name: { en: 'Parent’s Caste Certificate / Salary Slip', te: 'తల్లిదండ్రుల కుల ధృవపత్రం / జీతం స్లిప్' }, note: { en: 'Speeds up verification at the Mandal Revenue Office (MRO).', te: 'MRO కార్యాలయంలో త్వరగా ఆమోదం పొందడానికి సహాయపడుతుంది.' } }
    ]
  },
  {
    id: 'gruha-jyothi-lpg',
    title: { en: 'Gruha Jyothi (200 Units) & ₹500 LPG Subsidy', te: 'గృహ జ్యోతి & ₹500 గ్యాస్ సబ్సిడీ' },
    where: { en: 'Nearest MPDO Office or Municipal / GHMC Praja Palana Seva Kendra', te: 'సమీప MPDO ఆఫీస్ లేదా GHMC ప్రజా పాలన సేవా కేంద్రం' },
    guideId: 'gruha-jyothi',
    tip: {
      en: 'Double-check your 9-digit Electricity Unique Service Connection (USC) Number and LPG Consumer Number so zero-bill linkage succeeds without mismatch.',
      te: 'జీరో బిల్లు సరిగ్గా రావడానికి మీ 9 అంకెల USC నంబర్ మరియు గ్యాస్ కన్జ్యూమర్ నంబర్ సరిచూసుకోండి.'
    },
    docs: [
      { id: 'gj-1', required: true, name: { en: 'White Ration Card (Food Security Card)', te: 'తెల్ల రేషన్ కార్డు (FSC)' }, note: { en: 'Mandatory for both Gruha Jyothi and Mahalakshmi ₹500 LPG.', te: 'గృహ జ్యోతి & ₹500 గ్యాస్ రెండింటికీ తప్పనిసరి.' } },
      { id: 'gj-2', required: true, name: { en: 'Aadhaar Card of Applicant', te: 'దరఖాస్తుదారు ఆధార్ కార్డు' }, note: { en: 'Must match the name on the Ration Card.', te: 'రేషన్ కార్డులోని పేరుతో సరిపోలాలి.' } },
      { id: 'gj-3', required: true, name: { en: 'Latest Electricity Bill (showing USC No.)', te: 'తాజా విద్యుత్ బిల్లు (USC నంబర్‌తో)' }, note: { en: 'Domestic meter (LT-I) with usage up to 200 units/month.', te: 'గృహ వినియోగ మీటర్ (నెలకు 200 యూనిట్ల లోపు).' } },
      { id: 'gj-4', required: true, name: { en: 'LPG Consumer Passbook / Latest Gas Receipt', te: 'గ్యాస్ పాస్‌బుక్ / తాజా రసీదు' }, note: { en: 'Required for ₹500 LPG subsidy (Indane, HP Gas, or Bharatgas).', te: '₹500 గ్యాస్ సబ్సిడీ కోసం కన్జ్యూమర్ నంబర్ అవసరం.' } },
      { id: 'gj-5', required: true, name: { en: 'Aadhaar-Seeded Bank Account Passbook', te: 'ఆధార్ లింక్ అయిన బ్యాంకు పాస్‌బుక్' }, note: { en: 'LPG subsidy difference is credited via DBT to this account.', te: 'గ్యాస్ సబ్సిడీ మొత్తం DBT ద్వారా ఈ ఖాతాలో జమ అవుతుంది.' } }
    ]
  },
  {
    id: 'aarogyasri',
    title: { en: 'Rajiv Aarogyasri Cashless Hospitalization', te: 'రాజీవ్ ఆరోగ్యశ్రీ నగదు రహిత ఆసుపత్రి చికిత్స' },
    where: { en: 'Aarogyamitra Desk at Any Network Hospital · Helpline 104', te: 'నెట్‌వర్క్ ఆసుపత్రిలోని ఆరోగ్యమిత్ర డెస్క్ · 104' },
    guideId: 'rajiv-aarogyasri',
    tip: {
      en: 'Visit the Aarogyamitra kiosk right at admission—before paying private advances. Call 104 immediately if a network hospital refuses cashless care.',
      te: 'ఆసుపత్రిలో చేరిన వెంటనే ముందుగా ఆరోగ్యమిత్ర డెస్క్‌ను సంప్రదించండి. సమస్య ఉంటే వెంటనే 104కు కాల్ చేయండి.'
    },
    docs: [
      { id: 'ar-1', required: true, name: { en: 'White Ration Card (FSC) / Aarogyasri Card', te: 'తెల్ల రేషన్ కార్డు / ఆరోగ్యశ్రీ కార్డు' }, note: { en: 'White Ration Card is auto-linked—no separate card needed.', te: 'తెల్ల రేషన్ కార్డుతో నేరుగా అర్హత లభిస్తుంది.' } },
      { id: 'ar-2', required: true, name: { en: 'Patient’s Aadhaar Card', te: 'రోగి ఆధార్ కార్డు' }, note: { en: 'For biometric/OTP eKYC at the Aarogyamitra counter.', te: 'ఆరోగ్యమిత్ర కౌంటర్‌లో గుర్తింపు నిర్ధారణ కోసం.' } },
      { id: 'ar-3', required: true, name: { en: 'Doctor’s Referral / Diagnostic Reports', te: 'వైద్యుల సిఫార్సు / పరీక్షల నివేదికలు' }, note: { en: 'Lab reports, scans, or Basti Dawakhana/Area Hospital referral.', te: 'ల్యాబ్ రిపోర్టులు లేదా ప్రభుత్వ ఆసుపత్రి రిఫరల్.' } }
    ]
  },
  {
    id: 'bhu-bharati',
    title: { en: 'Bhu Bharati Land Mutation / IGRS Registration', te: 'భూ భారతి మ్యుటేషన్ / IGRS ఆస్తి రిజిస్ట్రేషన్' },
    where: { en: 'bhubharati.telangana.gov.in · registration.telangana.gov.in · SRO / Tahsildar', te: 'భూ భారతి పోర్టల్ · IGRS · SRO / తహసీల్దార్' },
    guideId: 'bhu-bharati-land-records',
    tip: {
      en: 'Always verify Section 22A Prohibited Properties, Encumbrance Certificate (EC), and HYDRAA FTL/Buffer status before paying any advance or stamp duty.',
      te: 'అడ్వాన్స్ చెల్లించే ముందు సెక్షన్ 22-A నిషేధిత జాబితా, EC మరియు HYDRAA FTL/బఫర్ జోన్ తప్పక పరిశీలించండి.'
    },
    docs: [
      { id: 'bb-1', required: true, name: { en: 'Registered Sale Deed / Gift / Partition Deed', te: 'రిజిస్టర్డ్ సేల్ డీడ్ / గిఫ్ట్ / పంపకాల దస్తావేజు' }, note: { en: 'Original registered document or certified copy from Sub-Registrar.', te: 'అసలు దస్తావేజు లేదా సబ్-రిజిస్ట్రార్ సర్టిఫైడ్ కాపీ.' } },
      { id: 'bb-2', required: true, name: { en: 'Previous Pattadar Passbook / ROR-1B & Link Deeds', te: 'పాత పట్టాదార్ పాస్‌బుక్ / ROR-1B & లింక్ డాక్యుమెంట్లు' }, note: { en: 'Shows chain of title and Khata/Survey number.', te: 'గత యజమాని హక్కు మరియు సర్వే నంబర్ వివరాలు.' } },
      { id: 'bb-3', required: true, name: { en: 'Aadhaar & PAN of Buyer, Seller & 2 Witnesses', te: 'కొనుగోలుదారు, అమ్మకందారు & ఇద్దరు సాక్షుల ఆధార్/పాన్' }, note: { en: 'Required for SRO slot & biometric verification.', te: 'SRO స్లాట్ & బయోమెట్రిక్ కోసం అవసరం.' } },
      { id: 'bb-4', required: true, name: { en: 'Latest Encumbrance Certificate (EC) & IFMIS e-Challan', te: 'తాజా EC & IFMIS సైబర్ ట్రెజరీ చలాన్' }, note: { en: 'Pay 7.5% sale deed charges via Cyber Treasury before SRO visit.', te: 'SRO కు వెళ్లే ముందు సైబర్ ట్రెజరీ చలాన్ చెల్లించండి.' } }
    ]
  },
  {
    id: 'indiramma-indlu',
    title: { en: 'Indiramma Indlu Housing Scheme', te: 'ఇందిరమ్మ ఇళ్లు గృహ నిర్మాణ పథకం' },
    where: { en: 'Gram Sabha / Municipal Ward Indiramma Committee · Helpline 1800-599-5991', te: 'గ్రామ సభ / వార్డు ఇందిరమ్మ కమిటీ · 1800-599-5991' },
    guideId: 'indiramma-indlu',
    tip: {
      en: 'Keep your Praja Palana acknowledgement slip safe to check L1/L2 verification status on indirammaindlu.telangana.gov.in.',
      te: 'indirammaindlu.telangana.gov.in లో L1/L2 స్థితి తనిఖీ చేయడానికి ప్రజా పాలన రసీదు భద్రంగా ఉంచుకోండి.'
    },
    docs: [
      { id: 'ii-1', required: true, name: { en: 'Praja Palana Application Acknowledgement', te: 'ప్రజా పాలన దరఖాస్తు రసీదు' }, note: { en: 'Used to verify L1/L2 list status online.', te: 'ఆన్‌లైన్‌లో స్థితి తనిఖీ చేయడానికి అవసరం.' } },
      { id: 'ii-2', required: true, name: { en: 'Aadhaar Card & White Ration Card', te: 'ఆధార్ కార్డు & తెల్ల రేషన్ కార్డు' }, note: { en: 'Applicant must not own any pucca (RCC) house.', te: 'పక్కా ఇల్లు లేని తెలంగాణ నివాసి అయి ఉండాలి.' } },
      { id: 'ii-3', required: false, name: { en: 'House Plot Ownership Document (for L1)', te: 'సొంత ఇంటి స్థలం పత్రం (L1 కోసం)' }, note: { en: 'Patta, Sale Deed, or GP/Municipal plot proof.', te: 'సొంత స్థలంలో ఇల్లు కట్టుకోవడానికి పట్టా లేదా దస్తావేజు.' } },
      { id: 'ii-4', required: true, name: { en: 'Woman Head’s Aadhaar-Seeded Bank Passbook', te: 'మహిళా కుటుంబ పెద్ద బ్యాంకు పాస్‌బుక్' }, note: { en: 'All 4 stage-wise DBT instalments credit here.', te: '4 నిర్మాణ దశల నిధులు ఈ ఖాతాలో జమ అవుతాయి.' } }
    ]
  },
  {
    id: 'cheyutha-pension',
    title: { en: 'Cheyutha Pension & SADAREM Disability ID', te: 'చేయూత పెన్షన్ & సదరం దివ్యాంగ కార్డు' },
    where: { en: 'Nearest MeeSeva / MPDO or Municipal Praja Palana Seva Kendra', te: 'సమీప మీసేవ / MPDO లేదా మున్సిపల్ ప్రజా పాలన కేంద్రం' },
    guideId: 'cheyutha-pension',
    tip: {
      en: 'Persons with Disability need a SADAREM certificate (≥40%) via MeeSeva slot booking to unlock the ₹4,016/month pension.',
      te: 'దివ్యాంగులకు ₹4,016 పెన్షన్ కోసం మీసేవ ద్వారా సదరం (≥40%) సర్టిఫికెట్ తప్పనిసరి.'
    },
    docs: [
      { id: 'cp-1', required: true, name: { en: 'Aadhaar Card & Age Proof (57+ for Old Age)', te: 'ఆధార్ కార్డు & వయస్సు నిర్ధారణ (57+)' }, note: { en: 'Voter ID / SSC memo / Birth record.', te: 'ఓటరు కార్డు / SSC మెమో.' } },
      { id: 'cp-2', required: true, name: { en: 'White Ration Card (Food Security Card)', te: 'తెల్ల రేషన్ కార్డు' }, note: { en: 'Establishes BPL household eligibility.', te: 'BPL కుటుంబ అర్హత నిర్ధారణకు.' } },
      { id: 'cp-3', required: true, name: { en: 'Bank / Post Office Savings Passbook (NPCI Seeded)', te: 'బ్యాంకు / పోస్టాఫీసు పాస్‌బుక్ (NPCI లింక్)' }, note: { en: 'Monthly pension credits via DBT.', te: 'నెలవారీ పెన్షన్ DBT ద్వారా జమ అవుతుంది.' } },
      { id: 'cp-4', required: false, name: { en: 'SADAREM / Death Cert / Occupation ID', te: 'సదరం / మరణ ధృవపత్రం / వృత్తి కార్డు' }, note: { en: 'Required for Disability, Widow, Weaver, Beedi, or Toddy Tapper pension.', te: 'సంబంధిత విభాగ ధృవీకరణ పత్రం.' } }
    ]
  },
  {
    id: 'kalyana-lakshmi',
    title: { en: 'Kalyana Lakshmi Scheme (SC, ST, BC & EBC)', te: 'కళ్యాణ లక్ష్మి పథకం (SC, ST, BC & EBC)' },
    where: { en: 'telanganaepass.cgg.gov.in (Within 6 months of wedding)', te: 'telanganaepass.cgg.gov.in (వివాహమైన 6 నెలల్లో)' },
    guideId: 'kalyana-lakshmi',
    tip: {
      en: 'Applies to SC, ST, BC, and EBC brides aged 18+ (groom 21+) on the wedding date. ₹1,00,116 credits directly to the bride’s mother’s bank account.',
      te: 'వివాహ తేదీ నాటికి 18+ ఏళ్ల SC, ST, BC, EBC వధువులకు (వరుడు 21+) వర్తిస్తుంది. ₹1,00,116 వధువు తల్లి ఖాతాలో జమ అవుతుంది.'
    },
    docs: [
      { id: 'kl-1', required: true, name: { en: 'Bride’s & Groom’s Aadhaar + Age Proof', te: 'వధూవరుల ఆధార్ & వయస్సు ఆధారం' }, note: { en: 'SSC memo / Birth Certificate proving 18+ (bride) & 21+ (groom).', te: 'SSC మెమో లేదా జనన పత్రం.' } },
      { id: 'kl-2', required: true, name: { en: 'Bride’s MeeSeva Caste (SC/ST/BC/EBC) & Income Certificates', te: 'వధువు మీసేవ కుల (SC/ST/BC/EBC) & ఆదాయ ధృవపత్రాలు' }, note: { en: 'Fresh MeeSeva Income Certificate showing annual parental income ≤ ₹2 Lakh.', te: 'వార్షిక ఆదాయం ₹2 లక్షల లోపు ఉన్న తాజా మీసేవ ఆదాయ పత్రం.' } },
      { id: 'kl-3', required: true, name: { en: 'Wedding Card, Marriage Photo & Marriage Certificate', te: 'పెళ్లి పత్రిక, వివాహ ఫోటో & వివాహ ధృవపత్రం' }, note: { en: 'IGRS / Gram Panchayat / Temple marriage certificate.', te: 'IGRS / గ్రామ పంచాయతీ / ఆలయ వివాహ ధృవీకరణ పత్రం.' } },
      { id: 'kl-4', required: true, name: { en: 'Bride’s Mother’s Bank Passbook & Aadhaar', te: 'వధువు తల్లి బ్యాంకు పాస్‌బుక్ & ఆధార్' }, note: { en: 'Required because the ₹1,00,116 grant is credited directly to the bride’s mother’s account to support marriage expenses (if deceased, submit the bride’s own bank passbook + mother’s death certificate).', te: '₹1,00,116 సహాయం నేరుగా వధువు తల్లి ఖాతాలో జమ అవుతుంది కాబట్టి ఇది తప్పనిసరి (తల్లి లేని పక్షంలో వధువు స్వంత పాస్‌బుక్ + తల్లి మరణ పత్రం జత చేయాలి).' } }
    ]
  },
  {
    id: 'shaadi-mubarak',
    title: { en: 'Shaadi Mubarak Scheme (Minorities)', te: 'షాదీ ముబారక్ పథకం (మైనారిటీలు)' },
    where: { en: 'telanganaepass.cgg.gov.in (Within 6 months of wedding)', te: 'telanganaepass.cgg.gov.in (వివాహమైన 6 నెలల్లో)' },
    guideId: 'shaadi-mubarak-marriage-grant',
    tip: {
      en: 'Applies to notified Minority brides (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) aged 18+ (groom 21+) on the wedding date. ₹1,00,116 credits to the bride’s mother’s bank account.',
      te: 'వివాహ తేదీ నాటికి 18+ ఏళ్ల మైనారిటీ వధువులకు (వరుడు 21+) వర్తిస్తుంది. ₹1,00,116 వధువు తల్లి ఖాతాలో జమ అవుతుంది.'
    },
    docs: [
      { id: 'sm-1', required: true, name: { en: 'Bride’s & Groom’s Aadhaar + Age Proof', te: 'వధూవరుల ఆధార్ & వయస్సు ఆధారం' }, note: { en: 'SSC memo / Birth Certificate proving 18+ (bride) & 21+ (groom).', te: 'SSC మెమో లేదా జనన పత్రం.' } },
      { id: 'sm-2', required: true, name: { en: 'MeeSeva Minority Community & Income Certificates', te: 'మీసేవ మైనారిటీ / కుల & ఆదాయ ధృవపత్రాలు' }, note: { en: 'Fresh MeeSeva Income Certificate showing annual parental income ≤ ₹2 Lakh.', te: 'వార్షిక ఆదాయం ₹2 లక్షల లోపు ఉన్న తాజా మీసేవ ఆదాయ పత్రం.' } },
      { id: 'sm-3', required: true, name: { en: 'Marriage Certificate (Nikah Nama / Church / Gurdwara / IGRS)', te: 'వివాహ ధృవపత్రం (నికాహ్ నామా / చర్చి / గురుద్వారా / IGRS)' }, note: { en: 'Issued by Govt-appointed Qazi (e-Qazzath), licensed Church/Gurdwara, or Sub-Registrar, plus wedding card & joint photo.', te: 'ప్రభుత్వ ఖాజీ (e-Qazzath), చర్చి లేదా సబ్-రిజిస్ట్రార్ జారీ చేసిన వివాహ పత్రం, పెళ్లి పత్రిక & జంట ఫోటో.' } },
      { id: 'sm-4', required: true, name: { en: 'Bride’s Mother’s Bank Passbook & Aadhaar', te: 'వధువు తల్లి బ్యాంకు పాస్‌బుక్ & ఆధార్' }, note: { en: 'Required because the ₹1,00,116 grant is credited directly to the bride’s mother’s account to support marriage expenses (if deceased, submit the bride’s own bank passbook + mother’s death certificate).', te: '₹1,00,116 సహాయం నేరుగా వధువు తల్లి ఖాతాలో జమ అవుతుంది కాబట్టి ఇది తప్పనిసరి (తల్లి లేని పక్షంలో వధువు స్వంత పాస్‌బుక్ + తల్లి మరణ పత్రం జత చేయాలి).' } }
    ]
  },
  {
    id: 'marriage-registration',
    title: { en: 'Marriage Registration (IGRS SRO)', te: 'వివాహ రిజిస్ట్రేషన్ (IGRS SRO)' },
    where: { en: 'registration.telangana.gov.in + Nearest Sub-Registrar Office', te: 'registration.telangana.gov.in + సమీప సబ్-రిజిస్ట్రార్ ఆఫీస్' },
    guideId: 'marriage-registration',
    tip: {
      en: 'Ensure names on your Marriage Certificate match your Passports character-for-character if applying for visas.',
      te: 'వీసా కోసం దరఖాస్తు చేసేవారు పేర్లు పాస్‌పోర్ట్‌తో అక్షరం తేడా లేకుండా చూసుకోండి.'
    },
    docs: [
      { id: 'mr-1', required: true, name: { en: 'Bride’s & Groom’s Aadhaar + Age Proof', te: 'వధూవరుల ఆధార్ & వయస్సు ఆధారం' }, note: { en: 'SSC memo, Passport, or Birth Certificate for both spouses.', te: 'ఇద్దరి SSC మెమో, పాస్‌పోర్ట్ లేదా జనన పత్రం.' } },
      { id: 'mr-2', required: true, name: { en: 'Wedding Invitation Card & 2 Ceremony Photos', te: 'పెళ్లి పత్రిక & 2 వివాహ ఫోటోలు' }, note: { en: 'Plus separate passport-size photos of bride and groom.', te: 'వధూవరుల పాస్‌పోర్ట్ సైజు ఫోటోలు కూడా జత చేయండి.' } },
      { id: 'mr-3', required: true, name: { en: '3 Adult Witnesses with Original Aadhaar', te: 'అసలు ఆధార్ గల 3 వయోజన సాక్షులు' }, note: { en: 'All 3 witnesses must appear at the SRO for biometric signing.', te: 'SRO బయోమెట్రిక్ సంతకానికి ముగ్గురు సాక్షులు హాజరు కావాలి.' } },
      { id: 'mr-4', required: true, name: { en: 'Address Proof & Statutory Fee Receipt', te: 'చిరునామా ఆధారం & రిజిస్ట్రేషన్ ఫీజు రసీదు' }, note: { en: '₹200 (Hindu Marriage Act) or ₹150 (Special Marriage Act, 30-day notice).', te: '₹200 (హిందూ వివాహ చట్టం) లేదా ₹150 (స్పెషల్ మ్యారేజ్ చట్టం).' } }
    ]
  },
  {
    id: 'epass-scholarship',
    title: { en: 'Telangana ePASS Post-Matric Scholarship', te: 'తెలంగాణ ePASS పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్' },
    where: { en: 'telanganaepass.cgg.gov.in + College Scholarship Office', te: 'telanganaepass.cgg.gov.in + కాలేజీ ఆఫీస్' },
    guideId: 'telangana-epass',
    tip: {
      en: 'Maintain ≥75% quarterly attendance and make sure your bank account is Aadhaar-seeded & NPCI-mapped for DBT.',
      te: 'కనీసం 75% హాజరు మరియు బ్యాంకు ఖాతాకు ఆధార్ NPCI సీడింగ్ తప్పనిసరి.'
    },
    docs: [
      { id: 'ep-1', required: true, name: { en: 'SSC / 10th Hall Ticket Number & Marks Memo', te: '10వ తరగతి హాల్ టికెట్ & మార్కుల మెమో' }, note: { en: 'Auto-fetches academic profile on ePASS.', te: 'ePASS లో వివరాలు ఆటోమేటిక్‌గా వస్తాయి.' } },
      { id: 'ep-2', required: true, name: { en: 'MeeSeva Caste & Latest Income Certificate', te: 'మీసేవ కుల & తాజా ఆదాయ ధృవపత్రం' }, note: { en: 'Issued post-Telangana formation.', te: 'తెలంగాణ మీసేవ నంబర్లతో ఉండాలి.' } },
      { id: 'ep-3', required: true, name: { en: 'Last 7 Years Study / Bonafide Certificates', te: 'గత 7 సంవత్సరాల స్టడీ/బోనఫైడ్ సర్టిఫికెట్లు' }, note: { en: 'Proves Telangana local student status.', te: 'తెలంగాణ స్థానిక విద్యార్థి నిర్ధారణ కోసం.' } },
      { id: 'ep-4', required: true, name: { en: 'Student’s Own NPCI-Seeded Bank Passbook & Aadhaar', te: 'విద్యార్థి స్వంత బ్యాంకు పాస్‌బుక్ & ఆధార్' }, note: { en: 'Plus CET Allotment Order / College admission slip.', te: 'CET అలాట్‌మెంట్ ఆర్డర్ జత చేయండి.' } }
    ]
  },
  {
    id: 'learners-licence',
    title: { en: 'Telangana Learner’s Licence (LLR)', te: 'తెలంగాణ లెర్నర్ లైసెన్స్ (LLR)' },
    where: { en: 'sarathi.parivahan.gov.in (Contactless eKYC / RTA Test)', te: 'sarathi.parivahan.gov.in (ఆన్‌లైన్ eKYC / RTA పరీక్ష)' },
    guideId: 'learners-licence-llr',
    tip: {
      en: 'Take the free LL Mock Test on Sarathi before your exam. Select both 2-wheeler (MCWG) and 4-wheeler (LMV) together if you plan to get both.',
      te: 'పరీక్షకు ముందే సారథిలోని ఉచిత LL మాక్ టెస్ట్ ప్రాక్టీస్ చేయండి. బైక్ & కారు రెండూ కావాలంటే ఒకేసారి ఎంచుకోండి.'
    },
    docs: [
      { id: 'll-1', required: true, name: { en: 'Age Proof & Telangana Address Proof (Aadhaar / Passport / SSC)', te: 'వయస్సు & తెలంగాణ చిరునామా ఆధారం (ఆధార్ / పాస్‌పోర్ట్ / SSC)' }, note: { en: 'Aadhaar with Telangana address enables quick contactless eKYC.', te: 'తెలంగాణ చిరునామా ఉన్న ఆధార్ ఉంటే eKYC త్వరగా అవుతుంది.' } },
      { id: 'll-2', required: true, name: { en: 'Form 1 (Physical Fitness Self-Declaration)', te: 'ఫారమ్ 1 (శారీరక దృఢత్వ స్వీయ ప్రకటన)' }, note: { en: 'Doctor-signed Form 1A required only if age 40+.', te: '40+ ఏళ్ల వారికి మాత్రమే వైద్యుని ఫారమ్ 1A అవసరం.' } },
      { id: 'll-3', required: true, name: { en: 'Passport Photo, Scanned Signature & ₹150 + ₹50 Fee Receipt', te: 'పాస్‌పోర్ట్ ఫోటో, సంతకం & ₹150 + ₹50 ఫీజు రసీదు' }, note: { en: 'Uploaded directly on Sarathi Parivahan.', te: 'సారథి పరివాహన్‌లో నేరుగా అప్‌లోడ్ చేయాలి.' } },
      { id: 'll-4', required: false, name: { en: 'Written Parental Consent (If Age 16–17 for <50cc)', te: 'తల్లిదండ్రుల అనుమతి పత్రం (16–17 ఏళ్ల వారికి)' }, note: { en: 'Required only for gearless scooters below 50cc.', te: '50cc లోపు గేర్‌లెస్ స్కూటర్లకు మాత్రమే అవసరం.' } }
    ]
  },
  {
    id: 'driving-licence',
    title: { en: 'Telangana Permanent Driving Licence (DL Track Test)', te: 'తెలంగాణ పర్మనెంట్ డ్రైవింగ్ లైసెన్స్ (DL ట్రాక్ టెస్ట్)' },
    where: { en: 'sarathi.parivahan.gov.in + Nearest RTA Automated Track', te: 'sarathi.parivahan.gov.in + సమీప RTA ఆటోమేటెడ్ ట్రాక్' },
    guideId: 'rta-driving-licence',
    tip: {
      en: 'Book your Permanent DL track test between Day 30 and Day 180 of your LLR. Bring a roadworthy vehicle with valid RC, Insurance, and PUC.',
      te: 'LLR తీసుకున్న 30–180 రోజుల్లో పర్మనెంట్ DL ట్రాక్ టెస్ట్ స్లాట్ బుక్ చేయండి. సరైన RC, ఇన్సూరెన్స్ & PUC ఉన్న వాహనం తీసుకురండి.'
    },
    docs: [
      { id: 'dl-1', required: true, name: { en: 'Original Valid Learner’s Licence (Held 30–180 Days)', te: 'చెల్లుబాటు అయ్యే అసలు లెర్నర్ లైసెన్స్ (30–180 రోజులు)' }, note: { en: 'Expired LLRs (>180 days) cannot be used for a DL track test.', te: '180 రోజులు దాటిన LLR తో DL టెస్ట్ కుదరదు.' } },
      { id: 'dl-2', required: true, name: { en: 'Aadhaar / Original ID & Online DL Slot + Fee Receipt', te: 'ఆధార్ / గుర్తింపు కార్డు & ఆన్‌లైన్ DL స్లాట్ రసీదు' }, note: { en: 'Print both slot confirmation and fee receipt before visiting RTA.', te: 'RTA కు వెళ్లే ముందు స్లాట్ & ఫీజు రసీదు ప్రింట్ తీసుకెళ్లండి.' } },
      { id: 'dl-3', required: true, name: { en: 'Test Vehicle with Valid RC, Insurance, PUC & Red “L” Sign', te: 'సరైన RC, ఇన్సూరెన్స్, PUC & “L” బోర్డు ఉన్న వాహనం' }, note: { en: 'Vehicle class must match applied DL class (MCWG / LMV).', te: 'దరఖాస్తు చేసిన విభాగానికి సరిపోయే వాహనం ఉండాలి.' } },
      { id: 'dl-4', required: false, name: { en: 'Doctor-Signed Form 1A (Age 40+ or Commercial DL)', te: 'వైద్యుని ఫారమ్ 1A (40+ ఏళ్లు లేదా కమర్షియల్ DL)' }, note: { en: 'Mandatory for applicants aged 40 or above.', te: '40 ఏళ్లు దాటిన వారికి తప్పనిసరి.' } }
    ]
  },
  {
    id: 'fire-noc',
    title: { en: 'Building Fire Services NOC (Provisional / Final / Renewal)', te: 'భవన ఫైర్ NOC (ప్రొవిజనల్ / ఫైనల్ / రెన్యువల్)' },
    where: { en: 'fire.telangana.gov.in · TG-bPASS / TG-iPASS', te: 'fire.telangana.gov.in · TG-bPASS / TG-iPASS' },
    guideId: 'building-fire-noc',
    tip: {
      en: 'Keep at least 6–7 metres unobstructed driveway around high-rise buildings and verify hydrant pump pressure before DFO inspection.',
      te: 'బహుళ అంతస్తుల భవనాల చుట్టూ ఫైర్ ఇంజిన్ తిరగడానికి అడ్డంకులు లేకుండా ఉంచండి.'
    },
    docs: [
      { id: 'fn-1', required: true, name: { en: 'Sanctioned Building Plan & Occupancy Layout (TG-bPASS)', te: 'ఆమోదించిన భవన ప్లాన్ (TG-bPASS)' }, note: { en: 'Showing staircase width, setbacks, refuge areas & exits.', te: 'మెట్లు, సెట్‌బ్యాక్‌లు & ఎగ్జిట్ల వివరాలు ఉండాలి.' } },
      { id: 'fn-2', required: true, name: { en: 'Fire Safety Equipment Invoices & Test Certificates', te: 'అగ్నిమాపక పరికరాల బిల్లులు & పరీక్ష ధృవపత్రాలు' }, note: { en: 'Hydrants, sprinklers, smoke detectors, extinguishers & terrace water tank.' , te: 'హైడ్రెంట్లు, స్ప్రింక్లర్లు, స్మోక్ డిటెక్టర్లు & ట్యాంక్ వివరాలు.' } },
      { id: 'fn-3', required: true, name: { en: 'CEIG Electrical Safety / Lift Inspection Clearance (if applicable)', te: 'CEIG విద్యుత్ భద్రతా అనుమతి (వర్తిస్తే)' }, note: { en: 'Required for high-rises (>15m/18m) with transformers/lifts.', te: 'ఎత్తైన భవనాలకు CEIG అనుమతి అవసరం.' } },
      { id: 'fn-4', required: true, name: { en: 'Building Photos & Statutory Fire Fee Receipt', te: 'భవన ఫోటోలు & అధికారిక ఫీజు రసీదు' }, note: { en: 'Uploaded online on fire.telangana.gov.in prior to DFO visit.', te: 'DFO తనిఖీకి ముందు ఆన్‌లైన్‌లో అప్‌లోడ్ చేయాలి.' } }
    ]
  },
  {
    id: 'food-safety-fssai',
    title: { en: 'Food Business FSSAI Registration / State Licence', te: 'ఆహార వ్యాపారం FSSAI రిజిస్ట్రేషన్ / స్టేట్ లైసెన్స్' },
    where: { en: 'foscos.fssai.gov.in (Official Portal — ₹100 / ₹2,000+)', te: 'foscos.fssai.gov.in (అధికారిక పోర్టల్)' },
    guideId: 'fssai-food-business-licence',
    tip: {
      en: 'Apply directly on foscos.fssai.gov.in—Basic Registration costs only ₹100/year. Always display your 14-digit FSSAI number on shop boards and bills.',
      te: 'మధ్యవర్తులు లేకుండా నేరుగా foscos.fssai.gov.in లో దరఖాస్తు చేయండి—బేసిక్ రిజిస్ట్రేషన్ కేవలం ₹100/సంవత్సరం.'
    },
    docs: [
      { id: 'fs-1', required: true, name: { en: 'Proprietor / Partner / Director Photo ID (Aadhaar / PAN)', te: 'యజమాని / భాగస్వాముల ఆధార్ & పాన్' }, note: { en: 'Plus passport-size photograph.', te: 'పాస్‌పోర్ట్ సైజ్ ఫోటోతో.' } },
      { id: 'fs-2', required: true, name: { en: 'Kitchen / Shop Premises Proof (Rental Agreement / Sale Deed + NOC)', te: 'వంటశాల / దుకాణ స్థల ఆధారం' }, note: { en: 'Utility bill or signed owner NOC if rented.', te: 'అద్దె స్థలమైతే యజమాని NOC జత చేయండి.' } },
      { id: 'fs-3', required: true, name: { en: 'List of Food Categories & Hygiene Self-Declaration', te: 'ఆహార పదార్థాల జాబితా & పరిశుభ్రత ప్రకటన' }, note: { en: 'FSMS plan & water test report required for State Licence (>₹12L).', te: 'స్టేట్ లైసెన్స్‌కు నీటి నాణ్యత నివేదిక అవసరం.' } },
      { id: 'fs-4', required: false, name: { en: 'Municipal / GHMC Trade Licence & Partnership/COI', te: 'మున్సిపల్ ట్రేడ్ లైసెన్స్ & సంస్థ నమోదు' }, note: { en: 'Required for State/Central Licence categories.', te: 'స్టేట్ / సెంట్రల్ లైసెన్స్ విభాగాలకు.' } }
    ]
  },
  {
    id: 'death-legal-heir',
    title: { en: 'After a Death: Death Cert, Family Member Cert & Land Virasath', te: 'మరణానంతర పత్రాలు: మరణ పత్రం, ఫ్యామిలీ మెంబర్ & భూమి విరాసత్' },
    where: { en: 'bnd.ghmc.gov.in / ubd.telangana.gov.in · MeeSeva · bhubharati.telangana.gov.in', te: 'GHMC / UBD · మీసేవ · భూ భారతి' },
    guideId: 'family-member-certificate',
    tip: {
      en: 'Keep 5–10 printouts of the Death Certificate. Also check immediately for Rythu Bima (₹5L), TBOCWWB, or PMJJBY/PMSBY bank insurance claims.',
      te: 'మరణ ధృవపత్రం 5–10 కాపీలు ఉంచుకోండి. రైతు బీమా (₹5L) లేదా బ్యాంకు బీమా ఉందో వెంటనే తనిఖీ చేయండి.'
    },
    docs: [
      { id: 'dlh-1', required: true, name: { en: 'Official Death Certificate (GHMC / Municipal / GP)', te: 'అధికారిక మరణ ధృవపత్రం' }, note: { en: 'Free within 21 days; required for every bank, pension & property transfer.', te: '21 రోజుల్లో ఉచితం; ప్రతి బదిలీకి తప్పనిసరి.' } },
      { id: 'dlh-2', required: true, name: { en: 'Aadhaar Cards of Deceased & All Surviving Family Members', te: 'మరణించిన వ్యక్తి & కుటుంబ సభ్యులందరి ఆధార్' }, note: { en: 'Spouse, children, and parents.', te: 'భార్య/భర్త, పిల్లలు & తల్లిదండ్రుల పత్రాలు.' } },
      { id: 'dlh-3', required: true, name: { en: 'Notarized Family Tree / Joint Consent Affidavit', te: 'నోటరీ కుటుంబ వంశవృక్షం / అంగీకార అఫిడవిట్' }, note: { en: 'Required for MeeSeva Family Member Cert & Bhu Bharati Virasath.', te: 'మీసేవ ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ & విరాసత్ కోసం.' } },
      { id: 'dlh-4', required: false, name: { en: 'Pattadar Passbook / Sale Deed / Bank & LIC Policies', te: 'పట్టాదార్ పాస్‌బుక్ / ఆస్తి పత్రాలు / బీమా పాలసీలు' }, note: { en: 'Check Rythu Bima, EPFO, LIC, and PMJJBY/PMSBY insurance.', te: 'రైతు బీమా, EPFO, LIC & బ్యాంకు బీమా క్లెయిమ్ల కోసం.' } }
    ]
  },
  {
    id: 'rc-ownership-transfer',
    title: { en: 'Used Vehicle Ownership Transfer (Forms 29 & 30)', te: 'వాహన యాజమాన్య బదిలీ (ఫారమ్ 29 & 30)' },
    where: { en: 'vahan.parivahan.gov.in + Buyer’s Telangana RTA Office', te: 'vahan.parivahan.gov.in + కొనుగోలుదారుని RTA కార్యాలయం' },
    guideId: 'vehicle-rc-transfer',
    tip: {
      en: 'Clear every pending Traffic E-Challan and remove any active bank hypothecation (Form 35) BEFORE filing Form 29 & 30 on Vahan.',
      te: 'ఫారమ్ 29 & 30 దాఖలు చేసే ముందే పెండింగ్ ఈ-చలాన్లు & బ్యాంకు హైపోతికేషన్ (ఫారమ్ 35) క్లియర్ చేయండి.'
    },
    docs: [
      { id: 'rct-1', required: true, name: { en: 'Original Registration Certificate (RC) + Chassis Pencil Print', te: 'అసలు RC కార్డు + ఛాసిస్ నంబర్ పెన్సిల్ ప్రింట్' }, note: { en: 'Original smart-card RC must be surrendered at the RTA.', te: 'అసలు స్మార్ట్ కార్డు RC ని RTA లో సమర్పించాలి.' } },
      { id: 'rct-2', required: true, name: { en: 'Signed Form 29 (2 Copies) & Form 30 (Buyer + Seller)', te: 'సంతకం చేసిన ఫారమ్ 29 (2 కాపీలు) & ఫారమ్ 30' }, note: { en: 'Must be filed within 14 days (same state) or 45 days (inter-state).', te: 'అదే రాష్ట్రంలో 14 రోజుల్లోపు దరఖాస్తు చేయాలి.' } },
      { id: 'rct-3', required: true, name: { en: 'Valid Vehicle Insurance, Active PUC & Zero E-Challan Printout', te: 'చెల్లుబాటు అయ్యే ఇన్సూరెన్స్, PUC & జీరో ఈ-చలాన్ రసీదు' }, note: { en: 'Vahan blocks transfer if insurance/PUC is expired or challans are unpaid.', te: 'ఇన్సూరెన్స్/PUC గడువు ముగిస్తే బదిలీ ఆగిపోతుంది.' } },
      { id: 'rct-4', required: true, name: { en: 'Buyer’s Telangana Address Proof, PAN/Form 60 & Seller ID', te: 'కొనుగోలుదారుని తెలంగాణ చిరునామా, PAN & అమ్మకందారుని ID' }, note: { en: 'Aadhaar-linked mobile OTP verification is required on Vahan.', te: 'వాహన్ పోర్టల్‌లో ఆధార్ OTP వెరిఫికేషన్ అవసరం.' } }
    ]
  },
  {
    id: 'vehicle-interstate-noc',
    title: { en: 'Other-State Vehicle Re-Registration in Telangana (Form 27 & Form 28 NOC)', te: 'ఇతర రాష్ట్ర వాహన తెలంగాణ రీ-రిజిస్ట్రేషన్ (ఫారమ్ 27 & ఫారమ్ 28 NOC)' },
    where: { en: 'vahan.parivahan.gov.in + Nearest Telangana RTA Office', te: 'vahan.parivahan.gov.in + సమీప తెలంగాణ RTA కార్యాలయం' },
    guideId: 'vehicle-interstate-noc',
    tip: {
      en: 'Bring your original dealer Tax Invoice so Telangana RTA calculates pro-rata Life Tax on your actual purchase price instead of today’s higher showroom price.',
      te: 'వాహనం కొన్నప్పటి అసలు డీలర్ ఇన్వాయిస్ తప్పకుండా తీసుకెళ్లండి—లేకపోతే RTA ప్రస్తుత షోరూమ్ ధరపై ఎక్కువ లైఫ్ ట్యాక్స్ లెక్కిస్తుంది.'
    },
    docs: [
      { id: 'vin-1', required: true, name: { en: 'Origin-State Form 28 NOC (3 Copies) + NCRB Police Clearance', te: 'పాత రాష్ట్ర ఫారమ్ 28 NOC (3 కాపీలు) + NCRB క్లియరెన్స్' }, note: { en: 'Issued by your previous state RTO; valid for 6 months from issue date.', te: 'పాత రాష్ట్ర RTO జారీ చేసిన NOC 6 నెలలు చెల్లుతుంది.' } },
      { id: 'vin-2', required: true, name: { en: 'Original Registration Certificate (RC) & Chassis Pencil Print', te: 'అసలు RC కార్డు & ఛాసిస్ నంబర్ పెన్సిల్ ప్రింట్' }, note: { en: '3 clear pencil rubbings of the vehicle chassis number.', te: 'వాహన ఛాసిస్ నంబర్‌పై 3 స్పష్టమైన పెన్సిల్ ప్రింట్లు.' } },
      { id: 'vin-3', required: true, name: { en: 'Original Vehicle Purchase Tax Invoice', te: 'వాహనం కొనుగోలు చేసిన అసలు డీలర్ ట్యాక్స్ ఇన్వాయిస్' }, note: { en: 'Used to compute age-depreciated Telangana pro-rata Life Tax.', te: 'తెలంగాణ ప్రో-రేటా లైఫ్ ట్యాక్స్ లెక్కింపు కోసం తప్పనిసరి.' } },
      { id: 'vin-4', required: true, name: { en: 'Form 27 (Re-Registration), Form 20, Valid Insurance & Active PUC', te: 'ఫారమ్ 27 (రీ-రిజిస్ట్రేషన్), ఫారమ్ 20, ఇన్సూరెన్స్ & PUC' }, note: { en: 'Plus Form 29 & 30 if ownership is also being transferred at the same time.', te: 'యాజమాన్యం కూడా మారుతుంటే ఫారమ్ 29 & 30 అదనంగా జత చేయాలి.' } },
      { id: 'vin-5', required: true, name: { en: 'Telangana Address Proof, Aadhaar & PAN (or Form 60)', te: 'తెలంగాణ చిరునామా ఆధారం, ఆధార్ & పాన్ (లేదా ఫారమ్ 60)' }, note: { en: 'Telangana Aadhaar, registered rent agreement, or utility bill.', te: 'తెలంగాణ ఆధార్, రెంట్ అగ్రిమెంట్ లేదా విద్యుత్/నీటి బిల్లు.' } },
      { id: 'vin-6', required: false, name: { en: 'Bank / Financier Inter-State Transfer NOC (If Financed)', te: 'బ్యాంకు / ఫైనాన్షియర్ అంతర్రాష్ట్ర NOC (లోన్ ఉంటే)' }, note: { en: 'Required only if the vehicle still has an active hypothecation/loan.', te: 'వాహనంపై యాక్టివ్ బ్యాంకు లోన్ ఉంటేనే ఇది అవసరం.' } }
    ]
  },
  {
    id: 'hypothecation-removal',
    title: { en: 'Bank Loan Hypothecation Removal from RC (Form 35)', te: 'వాహన RC నుండి బ్యాంకు హైపోతికేషన్ తొలగింపు (ఫారమ్ 35)' },
    where: { en: 'vahan.parivahan.gov.in (Hypothecation Termination)', te: 'vahan.parivahan.gov.in (హైపోతికేషన్ తొలగింపు)' },
    guideId: 'vehicle-hypothecation-removal',
    tip: {
      en: 'Bank NOC and Form 35 are valid for 90 days from issue—apply on Vahan immediately after your final EMI clears.',
      te: 'బ్యాంకు NOC & ఫారమ్ 35 కేవలం 90 రోజులే చెల్లుతాయి—చివరి EMI పూర్తయిన వెంటనే వాహన్‌లో దరఖాస్తు చేయండి.'
    },
    docs: [
      { id: 'hp-1', required: true, name: { en: 'Bank / NBFC Loan Closure NOC (Valid 90 Days)', te: 'బ్యాంకు / ఫైనాన్స్ లోన్ క్లోజర్ NOC (90 రోజుల గడువు)' }, note: { en: 'Must mention vehicle registration, engine & chassis numbers.', te: 'వాహన నంబర్, ఇంజిన్ & ఛాసిస్ నంబర్లు సరిగ్గా ఉండాలి.' } },
      { id: 'hp-2', required: true, name: { en: 'Two Copies of Form 35 Signed & Stamped by Financier', te: 'ఫైనాన్షియర్ సంతకం & స్టాంప్ ఉన్న ఫారమ్ 35 (2 కాపీలు)' }, note: { en: 'Notice of Termination of Agreement of Hire-Purchase/Hypothecation.', te: 'హైపోతికేషన్ రద్దు నోటీసు ఫారమ్ 35.' } },
      { id: 'hp-3', required: true, name: { en: 'Original RC Smart Card, Valid Insurance & Active PUC', te: 'అసలు RC కార్డు, ఇన్సూరెన్స్ & PUC' }, note: { en: 'Keep Aadhaar-linked mobile ready for contactless Vahan e-KYC.', te: 'ఆధార్ లింక్ మొబైల్ OTP సిద్ధంగా ఉంచుకోండి.' } }
    ]
  },
  {
    id: 'igrs-property-deed',
    title: { en: 'IGRS Property Registration (Sale / Gift / Partition Deed)', te: 'IGRS ఆస్తి రిజిస్ట్రేషన్ (సేల్ / గిఫ్ట్ / పంపకం దస్తావేజు)' },
    where: { en: 'registration.telangana.gov.in + Jurisdictional Sub-Registrar Office', te: 'registration.telangana.gov.in + సబ్-రిజిస్ట్రార్ కార్యాలయం' },
    guideId: 'igrs-sale-deed-registration',
    tip: {
      en: 'ALWAYS check Section 22A Prohibited Properties, 30-year EC, and HYDRAA FTL/Buffer status BEFORE paying any token advance.',
      te: 'అడ్వాన్స్ ఇచ్చే ముందే సెక్షన్ 22-A నిషేధిత జాబితా, 30 ఏళ్ల EC & చెరువు FTL/బఫర్ జోన్ తప్పక తనిఖీ చేయండి.'
    },
    docs: [
      { id: 'ig-1', required: true, name: { en: 'Original Link Documents (Previous Registered Deeds) & 30-Year EC', te: 'అసలు లింక్ డాక్యుమెంట్లు & 30 ఏళ్ల EC' }, note: { en: 'Verify continuous title chain and zero active mortgages.', te: 'అప్పులు లేదా కోర్టు వివాదాలు లేవని నిర్ధారించుకోండి.' } },
      { id: 'ig-2', required: true, name: { en: 'IFMIS Cyber Treasury Stamp Duty & Registration e-Challan', te: 'IFMIS సైబర్ ట్రెజరీ స్టాంప్ డ్యూటీ & రిజిస్ట్రేషన్ చలాన్' }, note: { en: 'Sale Deed: 7.5% · Family Gift: 2% + 0.5% · Family Partition: 0.5% + 0.5%.', te: 'సేల్: 7.5% · కుటుంబ గిఫ్ట్: 2% + 0.5% · పంపకం: 0.5% + 0.5%.' } },
      { id: 'ig-3', required: true, name: { en: 'Aadhaar & PAN of Buyer, Seller & Two Independent Witnesses', te: 'కొనుగోలుదారు, అమ్మకందారు & ఇద్దరు సాక్షుల ఆధార్ & పాన్' }, note: { en: 'Mandatory biometric authentication at the SRO.', te: 'SRO లో బయోమెట్రిక్ నిర్ధారణ తప్పనిసరి.' } },
      { id: 'ig-4', required: true, name: { en: 'PTIN Tax Receipt / TG-bPASS / LRS / NALA Order (Urban/Plot)', te: 'ఆస్తి పన్ను రసీదు / TG-bPASS / LRS / NALA ఉత్తర్వు' }, note: { en: 'Plus geo-tagged property photos and Section 22A clearance check.', te: 'ఆస్తి ఫోటోలు & 22-A క్లియరెన్స్‌తో.' } }
    ]
  }
];
