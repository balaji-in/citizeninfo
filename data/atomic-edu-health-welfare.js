// Atomic Single-Requirement Guides: Education, Health & Social Welfare (19 Dedicated Pages)
// Every guide covers one focused citizen need with bilingual English + Telugu guidance,
// structured rates/rules tables, step-by-step procedures, and verified official deep links.

export const ATOMIC_EHW_GUIDES = [
  // =========================================================================
  // EDUCATION & SCHOOLS (8 Atomic Guides)
  // =========================================================================
  {
    id: 'private-school-fee-complaints-pscms',
    category: 'education-schools',
    subcategoryId: 'schools-admissions',
    subcategory: { en: 'Schools, Fees, RTE & Board Certificates', te: 'పాఠశాలలు, ఫీజులు, RTE & బోర్డు సర్టిఫికెట్లు' },
    deptId: 'school-education',
    officeType: 'school-deo',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Private School Fee Disclosure, PSCMS & DEO Overcharging Complaints',
      te: 'ప్రైవేట్ పాఠశాలల ఫీజు ప్రకటన, PSCMS & అధిక ఫీజులపై DEO ఫిర్యాదులు'
    },
    summary: {
      en: 'Private schools in Telangana must publicly display class-wise fees under G.O. Ms. No. 1 and cannot force uniform or book purchases from one vendor. Learn how to file free, tracked DEO complaints via ISMS and PSCMS.',
      te: 'G.O. Ms. No. 1 ప్రకారం తెలంగాణలోని ప్రైవేట్ పాఠశాలలు తరగతి వారీ ఫీజులను బహిరంగంగా ప్రకటించాలి మరియు ఒకే దుకాణంలో పుస్తకాలు/యూనిఫారాలు కొనాలని బలవంతం చేయరాదు. అధిక ఫీజులపై ISMS & PSCMS ద్వారా ఉచితంగా DEO కు ఫిర్యాదు చేసే విధానం తెలుసుకోండి.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'School Education ISMS & PSCMS' },
        { label: 'School Helpline', value: '1800-425-7462 (Toll-Free)' },
        { label: 'Key Statute / GO', value: 'TS Education Act & GO Ms No. 1' },
        { label: 'Enforcement Officer', value: 'District Educational Officer (DEO)' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'స్కూల్ ఎడ్యుకేషన్ ISMS & PSCMS' },
        { label: 'పాఠశాల హెల్ప్‌లైన్', value: '1800-425-7462 (టోల్-ఫ్రీ)' },
        { label: 'ప్రధాన ఉత్తర్వు', value: 'TS విద్యా చట్టం & GO Ms No. 1' },
        { label: 'విచారణ అధికారి', value: 'జిల్లా విద్యాశాఖ అధికారి (DEO)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Private School Rule / Charge', 'Statutory Requirement in Telangana', 'Remedy on Violation'],
        te: ['ప్రైవేట్ స్కూల్ నిబంధన / ఫీజు', 'తెలంగాణలో చట్టపరమైన నియమం', 'ఉల్లంఘనపై చర్య']
      },
      rows: {
        en: [
          ['Class-Wise Fee Disclosure', 'Must be posted on school noticeboard, website & ISMS portal', 'Report undisclosed fee slabs to DEO / PSCMS'],
          ['Mid-Year Fee Hike / Unapproved Fee', 'Strictly prohibited once academic year starts', 'Attach fee receipts & file PSCMS complaint'],
          ['Books, Uniforms & Stationery Sales', 'Schools cannot force purchase from a single vendor/campus shop', 'Lodge complaint with DEO & District Collector'],
          ['Complaint Filing Fee (PSCMS / DEO)', '₹0 (100% Free OTP-tracked parent grievance)', 'Escalates from MEO → DEO → Directorate']
        ],
        te: [
          ['తరగతి వారీ ఫీజు ప్రకటన', 'స్కూల్ నోటీస్ బోర్డు, వెబ్‌సైట్ & ISMS లో తప్పనిసరిగా ఉంచాలి', 'ప్రకటించని ఫీజులపై DEO / PSCMS కు ఫిర్యాదు చేయండి'],
          ['విద్యా సంవత్సరం మధ్యలో ఫీజు పెంపు', 'విద్యా సంవత్సరం మొదలయ్యాక అదనపు ఫీజులు వసూలు చేయరాదు', 'ఫీజు రసీదులతో PSCMS లో ఫిర్యాదు చేయండి'],
          ['పుస్తకాలు & యూనిఫారాల అమ్మకం', 'ఒకే దుకాణం లేదా స్కూల్ కౌంటర్‌లో కొనాలని బలవంతం చేయరాదు', 'DEO & జిల్లా కలెక్టర్‌కు ఫిర్యాదు చేయండి'],
          ['ఫిర్యాదు దాఖలు ఫీజు (PSCMS / DEO)', '₹0 (తల్లిదండ్రులకు పూర్తిగా ఉచితం)', 'MEO → DEO → డైరెక్టరేట్ వరకు ట్రాక్ అవుతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'Applies to ALL Recognised Private Unaided Schools: State Board, CBSE, ICSE, and IB schools operating in Telangana must comply with GO Ms No. 1 (1994) and School Education fee transparency circulars.',
        'Mandatory Public Fee Noticeboard & Itemised Receipts: Every school must display exact tuition, lab, and transport charges before admissions open and issue numbered official receipts for every rupee collected.',
        'No Vendor Monopoly for Books/Uniforms: Schools may prescribe the syllabus/booklist and uniform colour code, but cannot compel parents to buy notebooks, shoes, or uniforms exclusively from school-owned counters or tied-up vendors.',
        'Parent-Teacher Association (PTA) & Governing Body Role: Fee proposals must be transparent to the School Governing Body/PTA; arbitrary cash-only demands without receipts are illegal.'
      ],
      te: [
        'అన్ని ప్రైవేట్ పాఠశాలలకు వర్తిస్తుంది: తెలంగాణలోని స్టేట్ బోర్డు, CBSE, ICSE & IB ప్రైవేట్ పాఠశాలలన్నీ GO Ms No. 1 మరియు ఫీజు పారదర్శకత నిబంధనలు పాటించాలి.',
        'నోటీస్ బోర్డు & రసీదు తప్పనిసరి: అడ్మిషన్లకు ముందే తరగతి వారీ ఫీజు వివరాలను నోటీస్ బోర్డుపై ప్రదర్శించాలి మరియు వసూలు చేసిన ప్రతి రూపాయికి అధికారిక రసీదు ఇవ్వాలి.',
        'పుస్తకాలు/యూనిఫారాలపై బలవంతం నిషేధం: పాఠశాలలు సిలబస్ మరియు యూనిఫాం రంగు చెప్పవచ్చు కానీ స్కూల్ కౌంటర్ లేదా నిర్దిష్ట దుకాణంలోనే కొనాలని బలవంతం చేయరాదు.',
        'రసీదు లేని నగదు వసూలు చట్టవిరుద్ధం: అనుమతి లేని అదనపు ఫీజులు లేదా నగదు రూపంలో రసీదు లేకుండా వసూలు చేస్తే DEO చర్య తీసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Collect documentary proof: photograph the school noticeboard (or absence of fee display), save fee demand circulars/WhatsApp notices, and keep copies of paid fee receipts or bank/UPI transfers.',
        'Open Telangana School Education ISMS (schooledu.telangana.gov.in/ISMS/) and check the school’s UDISE recognition status and uploaded fee disclosure.',
        'Submit an OTP-verified parent grievance on the Private Schools Complaint Management System (PSCMS) or file a written complaint directly with the Mandal Educational Officer (MEO) / District Educational Officer (DEO) attaching proof.',
        'If the DEO does not resolve within 15 days, escalate to the District Collector’s Prajavani (Monday Grievance Day) or call the toll-free School Education helpline 1800-425-7462.'
      ],
      te: [
        'ఆధారాలు సేకరించండి: స్కూల్ నోటీస్ బోర్డు ఫోటో, ఫీజు డిమాండ్ సర్క్యులర్లు/వాట్సాప్ మెసేజ్‌లు మరియు ఫీజు రసీదులు లేదా UPI/బ్యాంకు చెల్లింపుల కాపీలను భద్రపరచండి.',
        'schooledu.telangana.gov.in/ISMS/ పోర్టల్‌లో ఆ పాఠశాల గుర్తింపు (UDISE) మరియు ప్రకటించిన ఫీజు వివరాలను తనిఖీ చేయండి.',
        'PSCMS పోర్టల్‌లో మొబైల్ OTP తో ఫిర్యాదు నమోదు చేయండి లేదా ఆధారాలతో నేరుగా MEO / DEO కార్యాలయంలో రాతపూర్వక ఫిర్యాదు సమర్పించండి.',
        '15 రోజుల్లో చర్య తీసుకోకపోతే సోమవారం కలెక్టరేట్ ప్రజావాణిలో లేదా 1800-425-7462 హెల్ప్‌లైన్‌లో ఉన్నత స్థాయి ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Always pay school fees by cheque, UPI, or NEFT into the school’s official bank account and insist on a stamped receipt—cash payments without receipts make DEO recovery orders difficult.',
      te: 'స్కూల్ ఫీజులను ఎప్పుడూ UPI, చెక్కు లేదా బ్యాంకు ఖాతా ద్వారానే చెల్లించి స్టాంప్ ఉన్న రసీదు తీసుకోండి—రసీదు లేని నగదు చెల్లింపులను నిరూపించడం కష్టం.'
    },
    officialLinks: [
      { label: 'Telangana School Education ISMS & PSCMS', url: 'https://schooledu.telangana.gov.in/ISMS/' },
      { label: 'RTE Act, 2009 — Full Statutory Text (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/13682' }
    ],
    related: ['rte-25-free-seats-no-capitation', 'govt-model-kgbv-schools', 'gurukul-schools-tg-cet']
  },

  {
    id: 'rte-25-free-seats-no-capitation',
    category: 'education-schools',
    subcategoryId: 'schools-admissions',
    subcategory: { en: 'Schools, Fees, RTE & Board Certificates', te: 'పాఠశాలలు, ఫీజులు, RTE & బోర్డు సర్టిఫికెట్లు' },
    deptId: 'school-education',
    officeType: 'school-deo',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'RTE Act Rights: No Capitation Fee, No Screening Tests & Transfer Certificate Rules',
      te: 'RTE చట్టం హక్కులు: డొనేషన్లు/ఇంటర్వ్యూల నిషేధం & ట్రాన్స్‌ఫర్ సర్టిఫికెట్ (TC) నిబంధనలు'
    },
    summary: {
      en: 'Under the RTE Act, 2009, schools cannot charge capitation donations, hold admission interviews, withhold Transfer Certificates (TC), or use corporal punishment. Know your legal rights, penalties, and 25% EWS seat status in Telangana.',
      te: 'విద్యా హక్కు చట్టం (RTE Act 2009) ప్రకారం పాఠశాలలు డొనేషన్లు వసూలు చేయరాదు, అడ్మిషన్ ఇంటర్వ్యూలు పెట్టరాదు, TC ఆపరాదు లేదా శారీరక శిక్ష వేయరాదు. మీ చట్టపరమైన హక్కులు, జరిమానాలు & 25% EWS సీట్ల స్థితి తెలుసుకోండి.'
    },
    facts: {
      en: [
        { label: 'Capitation Penalty', value: 'Fine up to 10× capitation fee (Sec 13)' },
        { label: 'Screening Test Fine', value: '₹25,000 first · ₹50,000 repeat (Sec 13)' },
        { label: 'TC Blackmail Ban', value: 'Mandatory immediate TC (Sec 5)' },
        { label: 'Corporal Punishment', value: 'Zero tolerance / punishable (Sec 17)' }
      ],
      te: [
        { label: 'డొనేషన్ జరిమానా', value: 'వసూలు చేసిన మొత్తానికి 10 రెట్లు జరిమానా (Sec 13)' },
        { label: 'ప్రవేశ పరీక్ష జరిమానా', value: 'మొదటిసారి ₹25,000 · మళ్లీ చేస్తే ₹50,000' },
        { label: 'TC నిరాకరణ నిషేధం', value: 'వెంటనే TC ఇవ్వడం తప్పనిసరి (Sec 5)' },
        { label: 'శారీరక/మానసిక శిక్ష', value: 'పూర్తిగా నిషేధం (సెక్షన్ 17)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['RTE Act, 2009 Section', 'What the Law Protects', 'Statutory Penalty / Enforcement'],
        te: ['RTE చట్టం 2009 సెక్షన్', 'చట్టం కల్పించే రక్షణ', 'జరిమానా / అమలు విధానం']
      },
      rows: {
        en: [
          ['Section 13(1) & 13(2)(a)', 'Ban on capitation fee / donation / building fund at admission', 'Fine up to 10× the capitation fee charged'],
          ['Section 13(1) & 13(2)(b)', 'Ban on screening tests or interviews of child OR parents', '₹25,000 (1st offence); ₹50,000 per repeat offence'],
          ['Section 5(2) & 5(3)', 'Right to Transfer Certificate (TC) on shifting school (Class 1–8)', 'Delaying TC invites disciplinary action; new school cannot deny admission'],
          ['Section 17(1) & 17(2)', 'Complete ban on physical punishment or mental harassment', 'Service disciplinary action & criminal liability on staff/school']
        ],
        te: [
          ['సెక్షన్ 13(1) & 13(2)(a)', 'అడ్మిషన్ సమయంలో డొనేషన్లు / క్యాపిటేషన్ ఫీజు నిషేధం', 'వసూలు చేసిన డొనేషన్‌కు 10 రెట్లు జరిమానా'],
          ['సెక్షన్ 13(1) & 13(2)(b)', 'పిల్లలకు లేదా తల్లిదండ్రులకు ప్రవేశ పరీక్ష / ఇంటర్వ్యూ నిషేధం', 'మొదటిసారి ₹25,000; పునరావృతమైతే ₹50,000 జరిమానా'],
          ['సెక్షన్ 5(2) & 5(3)', 'స్కూల్ మారేటప్పుడు TC పొందే హక్కు (1–8 తరగతులు)', 'TC ఆపిన హెడ్‌మాస్టర్‌పై క్రమశిక్షణ చర్య; కొత్త స్కూల్ అడ్మిషన్ ఆపకూడదు'],
          ['సెక్షన్ 17(1) & 17(2)', 'శారీరక దండన & మానసిక వేధింపులపై పూర్తి నిషేధం', 'ఉపాధ్యాయులు & యాజమాన్యంపై క్రమశిక్షణ / క్రిమినల్ చర్యలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Applies to Every Child Aged 6–14 (Classes 1 to 8): All recognised private unaided, aided, and government schools in Telangana are legally bound by Sections 5, 13, and 17 of the RTE Act, 2009.',
        'No TC Blackmail Over Fee Disputes: Under Section 5, schools cannot withhold a Transfer Certificate (TC) or humiliate a child over disputed fee arrears—schools must pursue civil recovery, never block education.',
        'No Detention / Expulsion (Section 16): No child can be expelled from a school until completion of elementary education (Class 8).',
        '25% EWS Seat Status (Section 12(1)(c)): While RTE provides for 25% private unaided seats, Telangana delivers most free seats via Govt, Model, KGBV, and 1,000+ Gurukul schools—check current Education Dept. circulars before relying on private portals.'
      ],
      te: [
        '6–14 ఏళ్ల ప్రతి చిన్నారికి (1–8 తరగతులు) వర్తిస్తుంది: తెలంగాణలోని అన్ని ప్రభుత్వ & ప్రైవేట్ పాఠశాలలు RTE చట్టంలోని సెక్షన్ 5, 13 & 17 ను తప్పక పాటించాలి.',
        'ఫీజు బకాయిల పేరుతో TC ఆపడం చట్టవిరుద్ధం: సెక్షన్ 5 ప్రకారం ఫీజు వివాదం ఉన్నా సరే విద్యార్థి TC ను ఆపడం లేదా తరగతిలో అవమానించడం చేయరాదు.',
        'సెక్షన్ 16 రక్షణ: ప్రాథమిక విద్య (8వ తరగతి) పూర్తయ్యే వరకు ఏ విద్యార్థినీ పాఠశాల నుండి బహిష్కరించరాదు.',
        '25% EWS సీట్ల స్థితి: RTE సెక్షన్ 12(1)(c) కింద 25% నిబంధన ఉన్నప్పటికీ, తెలంగాణలో ప్రధానంగా ప్రభుత్వ, మోడల్, KGBV & గురుకుల పాఠశాలల ద్వారా ఉచిత విద్య అందుతోంది—ప్రైవేట్ 25% అడ్మిషన్లపై తాజా విద్యాశాఖ సర్క్యులర్లను తనిఖీ చేయండి.'
      ]
    },
    steps: {
      en: [
        'Submit a written request to the Principal/Headmaster citing Section 5 (for TC) or Section 13 (if donation/interview was demanded) and keep a dated acknowledgement or email trail.',
        'If the school refuses TC within 7 days or demands capitation fees, file a written complaint with the local MEO / DEO and on Telangana School Education ISMS (schooledu.telangana.gov.in/ISMS/).',
        'For corporal punishment or mental harassment (Section 17), immediately report to the DEO, Telangana State Commission for Protection of Child Rights (TSCPCR), and dial Childline 1098.',
        'When shifting schools without a delayed TC (Classes 1–8), present a parent self-declaration and DEO complaint copy—the receiving school cannot deny provisional admission under Section 5(3).'
      ],
      te: [
        'TC కోసం (సెక్షన్ 5) లేదా డొనేషన్ అభ్యంతరం (సెక్షన్ 13) తెలుపుతూ ప్రిన్సిపాల్‌కు తేదీ వేసిన రాతపూర్వక దరఖాస్తు / ఇమెయిల్ పంపి కాపీ ఉంచుకోండి.',
        '7 రోజుల్లో TC ఇవ్వకపోయినా లేదా డొనేషన్ అడిగినా MEO / DEO కు మరియు schooledu.telangana.gov.in/ISMS/ పోర్టల్‌లో ఫిర్యాదు చేయండి.',
        'శారీరక శిక్ష లేదా మానసిక వేధింపులు (సెక్షన్ 17) జరిగితే వెంటనే DEO, రాష్ట్ర బాలల హక్కుల కమిషన్ (TSCPCR) మరియు 1098 చైల్డ్‌లైన్‌కు తెలియజేయండి.',
        'పాత స్కూల్ TC ఆలస్యం చేస్తే సెక్షన్ 5(3) ప్రకారం తల్లిదండ్రుల డిక్లరేషన్ & DEO ఫిర్యాదు కాపీతో కొత్త స్కూల్‌లో తాత్కాలిక అడ్మిషన్ పొందవచ్చు.'
      ]
    },
    tips: {
      en: 'Keep written email requests for Transfer Certificates—under Section 5(2), once a parent requests a TC in writing, any Headmaster who delays issuing it is personally liable for disciplinary action by the DEO.',
      te: 'TC కోసం ఎప్పుడూ రాతపూర్వకంగా లేదా ఇమెయిల్ ద్వారా అడగండి—సెక్షన్ 5(2) ప్రకారం రాతపూర్వక అభ్యర్థన తర్వాత TC ఆలస్యం చేస్తే హెడ్‌మాస్టర్‌పై DEO క్రమశిక్షణ చర్య తీసుకుంటారు.'
    },
    officialLinks: [
      { label: 'RTE Act, 2009 — Official Statute (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/13682' },
      { label: 'Telangana School Education ISMS Portal', url: 'https://schooledu.telangana.gov.in/ISMS/' }
    ],
    related: ['private-school-fee-complaints-pscms', 'govt-model-kgbv-schools', 'gurukul-schools-tg-cet']
  },

  {
    id: 'gurukul-schools-tg-cet',
    category: 'education-schools',
    subcategoryId: 'schools-admissions',
    subcategory: { en: 'Schools, Fees, RTE & Board Certificates', te: 'పాఠశాలలు, ఫీజులు, RTE & బోర్డు సర్టిఫికెట్లు' },
    deptId: 'sc-development',
    officeType: 'school-deo',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Gurukul Residential Schools (TGSWREIS, TGMREIS, BC & Tribal — TG-CET)',
      te: 'గురుకుల రెసిడెన్షియల్ పాఠశాలలు (SC, ST, BC & మైనారిటీ — TG-CET ప్రవేశాలు)'
    },
    summary: {
      en: 'Over 1,000 Telangana Gurukul schools (TGSWREIS, TGTWREIS, MJPTBCWREIS, TREIS & TMREIS) offer 100% free English-medium residential schooling from Class 5 to 12. Hostel, meals, books, uniforms, and JEE/NEET coaching are included.',
      te: 'తెలంగాణలోని 1,000+ గురుకుల పాఠశాలల్లో (TGSWREIS, TGTWREIS, MJPTBCWREIS, TREIS & TMREIS) 5వ తరగతి నుండి ఇంటర్ వరకు 100% ఉచిత ఇంగ్లీష్ మీడియం రెసిడెన్షియల్ విద్య అందుతుంది. హాస్టల్, భోజనం, పుస్తకాలు, యూనిఫారాలు & JEE/NEET కోచింగ్ పూర్తిగా ఉచితం.'
    },
    facts: {
      en: [
        { label: 'Common Entry Test', value: 'TG-CET Class 5 (tgcet.cgg.gov.in)' },
        { label: 'Minority Gurukuls', value: 'TMREIS (www.telangana.gov.in/departments/minorities-welfare/)' },
        { label: 'Income Ceiling', value: '₹1.5L (Rural) · ₹2.0L (Urban)' },
        { label: 'Student Cost', value: '₹0 (Tuition, Hostel, Meals & Books Free)' }
      ],
      te: [
        { label: 'ఉమ్మడి ప్రవేశ పరీక్ష', value: '5వ తరగతి TG-CET (tgcet.cgg.gov.in)' },
        { label: 'మైనారిటీ గురుకులాలు', value: 'TMREIS (www.telangana.gov.in/departments/minorities-welfare/)' },
        { label: 'ఆదాయ పరిమితి', value: '₹1.5 లక్షలు (గ్రామీణ) · ₹2.0 లక్షలు (పట్టణ)' },
        { label: 'విద్యార్థి ఖర్చు', value: '₹0 (చదువు, హాస్టల్, భోజనం & పుస్తకాలు ఉచితం)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Gurukul Society', 'Target Community & Entry', 'Official Application Portal'],
        te: ['గురుకుల సొసైటీ', 'అర్హత & ప్రవేశ విధానం', 'అధికారిక దరఖాస్తు పోర్టల్']
      },
      rows: {
        en: [
          ['TGSWREIS (Social Welfare)', 'SC (+ open/other quotas) · Class 5 TG-CET', 'tgcet.cgg.gov.in (₹100 exam fee)'],
          ['TGTWREIS (Tribal Welfare)', 'ST (+ open quotas) · Class 5 TG-CET', 'tgcet.cgg.gov.in (₹100 exam fee)'],
          ['MJPTBCWREIS & TREIS', 'BC & General/EBC · Class 5 TG-CET', 'tgcet.cgg.gov.in (₹100 exam fee)'],
          ['TMREIS (Minority Residential)', 'Minority (75%) + Non-Minority (25%) · Class 5–8', 'www.telangana.gov.in/departments/minorities-welfare/ (Free / Lottery-merit)']
        ],
        te: [
          ['TGSWREIS (సాంఘిక సంక్షేమ)', 'SC (+ ఇతర కోటాలు) · 5వ తరగతి TG-CET', 'tgcet.cgg.gov.in (₹100 పరీక్ష ఫీజు)'],
          ['TGTWREIS (గిరిజన సంక్షేమ)', 'ST (+ ఇతర కోటాలు) · 5వ తరగతి TG-CET', 'tgcet.cgg.gov.in (₹100 పరీక్ష ఫీజు)'],
          ['MJPTBCWREIS & TREIS', 'BC & జనరల్/EBC · 5వ తరగతి TG-CET', 'tgcet.cgg.gov.in (₹100 పరీక్ష ఫీజు)'],
          ['TMREIS (మైనారిటీ గురుకులాలు)', 'మైనారిటీ (75%) + ఇతరులు (25%) · 5–8 తరగతులు', 'www.telangana.gov.in/departments/minorities-welfare/ (ఉచిత ప్రవేశం)']
        ]
      }
    },
    eligibility: {
      en: [
        'Class 5 TG-CET Entry: Class 4 students in any recognised Telangana school (ages 9–11; 2-year relaxation for SC/ST) can compete for TGSWREIS, TGTWREIS, MJPTBCWREIS, and TREIS seats through one single TG-CET exam.',
        'Annual Family Income Ceiling: Parental annual income must not exceed ₹1,50,000 in rural areas or ₹2,00,000 in urban areas (verified via MeeSeva Income Certificate).',
        'TMREIS Minority Gurukuls (204 Schools): Separate admission window on www.telangana.gov.in/departments/minorities-welfare/—75% seats for Muslim, Christian, Sikh, Buddhist, Jain & Parsi students and 25% seats open to non-minority SC/ST/BC/OC students.',
        'All-Inclusive Benefits: Students receive free English-medium education up to Intermediate, dormitory accommodation, cosmetic/bedding kits, uniforms, textbooks, daily nutritious meals, and dedicated Centre of Excellence (CoE) JEE/NEET/CLAT coaching.'
      ],
      te: [
        '5వ తరగతి TG-CET అర్హత: తెలంగాణలోని ఏదైనా ప్రభుత్వ లేదా గుర్తింపు పొందిన పాఠశాలలో 4వ తరగతి చదువుతున్న విద్యార్థులు (9–11 ఏళ్లు; SC/ST లకు 2 ఏళ్ల సడలింపు) ఒకే TG-CET పరీక్ష ద్వారా SC, ST, BC & జనరల్ గురుకులాల్లో సీటు పొందవచ్చు.',
        'కుటుంబ ఆదాయ పరిమితి: గ్రామీణ ప్రాంతాల్లో ₹1.50 లక్షలు, పట్టణ ప్రాంతాల్లో ₹2.00 లక్షల లోపు ఆదాయం ఉండాలి (మీసేవ ఆదాయ పత్రం).',
        'TMREIS మైనారిటీ గురుకులాలు (204 స్కూళ్లు): www.telangana.gov.in/departments/minorities-welfare/ లో ప్రత్యేక దరఖాస్తు—75% మైనారిటీలకు, 25% ఇతర వర్గాలకు సీట్లు ఉంటాయి.',
        'పూర్తి ఉచిత సదుపాయాలు: 5వ తరగతి నుండి ఇంటర్ వరకు ఉచిత హాస్టల్, పౌష్టికాహారం, యూనిఫారాలు, పుస్తకాలు మరియు సెంటర్ ఆఫ్ ఎక్సలెన్స్ (CoE) ద్వారా IIT-JEE / NEET కోచింగ్ అందిస్తారు.'
      ]
    },
    steps: {
      en: [
        'Obtain updated MeeSeva Caste Certificate and Income Certificate well before January so there are no last-minute verification delays.',
        'Apply online at tgcet.cgg.gov.in during the Jan–Feb notification window (₹100 fee) and download the OMR Hall Ticket for the February/March district-level exam (Telugu/English medium paper based on Class 4 syllabus).',
        'For Minority Residential Schools (Class 5 plus vacant Class 6–8 seats), submit a separate free online form on www.telangana.gov.in/departments/minorities-welfare/.',
        'After results, check school allotment SMS/portal status and report to the allotted Gurukul campus with Transfer Certificate (TC), Bonafide, Caste/Income certificates, Aadhaar, and medical fitness record.'
      ],
      te: [
        'జనవరికి ముందే మీసేవ ద్వారా కొత్త కుల ధృవపత్రం & ఆదాయ ధృవపత్రం సిద్ధం చేసుకోండి.',
        'జనవరి–ఫిబ్రవరిలో tgcet.cgg.gov.in లో ఆన్‌లైన్ దరఖాస్తు (₹100 ఫీజు) చేసి, 4వ తరగతి సిలబస్‌పై జరిగే OMR ప్రవేశ పరీక్షకు హాజరవ్వండి.',
        'మైనారిటీ గురుకులాల కోసం www.telangana.gov.in/departments/minorities-welfare/ లో ప్రత్యేక ఉచిత ఆన్‌లైన్ దరఖాస్తు సమర్పించండి.',
        'ఫలితాలు & స్కూల్ అలాట్‌మెంట్ తర్వాత TC, బోనఫైడ్, కుల/ఆదాయ పత్రాలు & ఆధార్‌తో కేటాయించిన గురుకులంలో చేరండి.'
      ]
    },
    tips: {
      en: 'Even if you miss Class 5 TG-CET, check the annual Backlog Vacancy notifications (Classes 6–9) and Residential Junior College (RJC-CET) exams for Intermediate 1st year admissions.',
      te: '5వ తరగతి TG-CET మిస్ అయినా ప్రతి ఏటా 6–9 తరగతుల ఖాళీ సీట్ల (బ్యాక్‌లాగ్) పరీక్షలు మరియు ఇంటర్ కోసం RJC-CET పరీక్షలు ఉంటాయి.'
    },
    officialLinks: [
      { label: 'TG-CET — Telangana Gurukul Class 5 Common Entrance', url: 'https://tgcet.cgg.gov.in' },
      { label: 'TMREIS — Telangana Minorities Residential Schools', url: 'https://www.telangana.gov.in/departments/minorities-welfare/' },
      { label: 'Telangana School Education ISMS', url: 'https://schooledu.telangana.gov.in/ISMS/' }
    ],
    related: ['govt-model-kgbv-schools', 'private-school-fee-complaints-pscms', 'telangana-epass']
  },

  {
    id: 'govt-model-kgbv-schools',
    category: 'education-schools',
    subcategoryId: 'schools-admissions',
    subcategory: { en: 'Schools, Fees, RTE & Board Certificates', te: 'పాఠశాలలు, ఫీజులు, RTE & బోర్డు సర్టిఫికెట్లు' },
    deptId: 'school-education',
    officeType: 'school-deo',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Government, Telangana Model & KGBV Schools (Free Books, Uniforms & Meals)',
      te: 'ప్రభుత్వ, తెలంగాణ మోడల్ & KGBV పాఠశాలలు (ఉచిత పుస్తకాలు, యూనిఫారాలు & భోజనం)'
    },
    summary: {
      en: 'Enrol your child in zero-fee English-medium public schools across Telangana—including Amma Adarsha Government Schools, 194 Model Schools (Class 6–12), and KGBV free girls residential schools. Textbooks, uniforms, and mid-day meals are free.',
      te: 'తెలంగాణలో ఫీజు లేని ఇంగ్లీష్ మీడియం ప్రభుత్వ విద్య—అమ్మ ఆదర్శ పాఠశాలలు, 194 తెలంగాణ మోడల్ స్కూళ్లు (6–12 తరగతులు) మరియు బాలికల కోసం 100% ఉచిత KGBV రెసిడెన్షియల్ పాఠశాలల్లో చేరండి. పుస్తకాలు, యూనిఫారాలు & భోజనం ఉచితం.'
    },
    facts: {
      en: [
        { label: 'Telangana Model Schools', value: '194 Schools (Class 6–12 English)' },
        { label: 'KGBV Girls Schools', value: '475+ Free Girls Residential Schools' },
        { label: 'Tuition & Exam Fee', value: '₹0 (100% Free Public Schooling)' },
        { label: 'Student Benefits', value: 'Free Books, 2 Uniforms & Mid-Day Meal' }
      ],
      te: [
        { label: 'తెలంగాణ మోడల్ స్కూళ్లు', value: '194 పాఠశాలలు (6–12 ఇంగ్లీష్ మీడియం)' },
        { label: 'KGBV బాలికల స్కూళ్లు', value: '475+ ఉచిత రెసిడెన్షియల్ పాఠశాలలు' },
        { label: 'ట్యూషన్ ఫీజు', value: '₹0 (100% ఉచిత విద్య)' },
        { label: 'ఉచిత సదుపాయాలు', value: 'పుస్తకాలు, 2 జతల యూనిఫాం & మధ్యాహ్న భోజనం' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['School Type', 'Classes & Medium', 'Admission Mode & Facilities'],
        te: ['పాఠశాల రకం', 'తరగతులు & మీడియం', 'ప్రవేశ విధానం & సదుపాయాలు']
      },
      rows: {
        en: [
          ['Govt Primary / ZPHS / Amma Adarsha', 'Class 1–10 (English & Telugu)', 'Walk-in Badi Baata · Free books, uniforms & meals'],
          ['Telangana Model Schools (194)', 'Class 6–12 (English Medium)', 'Annual Class 6 entrance test (spring) · Girls hostels attached'],
          ['KGBV (Kasturba Gandhi Balika)', 'Class 6–12 (Girls Only)', 'Mandal-level enrolment · 100% free boarding, meals & coaching'],
          ['Urban Residential Schools (URS)', 'Class 1–10 (Urban poor/migrant)', 'District Samagra Shiksha enrolment · Free hostel & schooling']
        ],
        te: [
          ['ప్రభుత్వ / ZPHS / అమ్మ ఆదర్శ స్కూళ్లు', '1–10 తరగతులు (ఇంగ్లీష్ & తెలుగు)', 'నేరుగా బడి బాట ప్రవేశం · ఉచిత పుస్తకాలు, యూనిఫాం, భోజనం'],
          ['తెలంగాణ మోడల్ స్కూళ్లు (194)', '6–12 తరగతులు (ఇంగ్లీష్ మీడియం)', 'వార్షిక 6వ తరగతి ప్రవేశ పరీక్ష · బాలికలకు హాస్టల్ సదుపాయం'],
          ['KGBV (కస్తూర్బా గాంధీ బాలికా)', '6–12 తరగతులు (బాలికలకు మాత్రమే)', 'మండల స్థాయిలో ప్రవేశం · 100% ఉచిత హాస్టల్ & భోజనం'],
          ['అర్బన్ రెసిడెన్షియల్ స్కూళ్లు (URS)', '1–10 తరగతులు (పట్టణ పేద పిల్లలు)', 'జిల్లా సమగ్ర శిక్ష ద్వారా ఉచిత వసతి & విద్య']
        ]
      }
    },
    eligibility: {
      en: [
        'Government Schools (Amma Adarsha / Mana Ooru–Mana Badi): Open to every child regardless of caste or income with no entrance test or fee. Includes bilingual books, 2 free uniforms, and PM POSHAN hot mid-day meals with eggs.',
        'Telangana Model Schools (194 Mandals): Co-educational English-medium high schools & junior colleges in educationally backward mandals offering Classes 6–12 (MPC, BiPC, CEC, MEC) with free hostel facility for girls.',
        'KGBV (Kasturba Gandhi Balika Vidyalayas): Exclusively for girls (priority to SC, ST, BC, Minority, BPL, orphan, single-parent, and out-of-school rural girls) providing free residential schooling from Class 6 through Intermediate.'
      ],
      te: [
        'ప్రభుత్వ / అమ్మ ఆదర్శ పాఠశాలలు: కుల, ఆదాయ పరిమితి లేకుండా ప్రతి చిన్నారికీ ఉచిత ప్రవేశం—ప్రవేశ పరీక్ష లేదు, ఉచిత పాఠ్యపుస్తకాలు, 2 జతల కుట్టిన యూనిఫారాలు & గుడ్లతో కూడిన మధ్యాహ్న భోజనం.',
        'తెలంగాణ మోడల్ స్కూళ్లు (194 మండలాలు): 6వ తరగతి నుండి ఇంటర్ వరకు ఉచిత ఇంగ్లీష్ మీడియం విద్య & బాలికలకు ప్రత్యేక హాస్టళ్లు.',
        'KGBV బాలికల పాఠశాలలు: గ్రామీణ & వెనుకబడిన వర్గాల బాలికలు, అనాథలు & ఒంటరి తల్లిదండ్రుల పిల్లలకు 6వ తరగతి నుండి ఇంటర్ వరకు 100% ఉచిత రెసిడెన్షియల్ విద్య.'
      ]
    },
    steps: {
      en: [
        'For Government Primary / High Schools: Walk into your neighbourhood Government School during June Badi Baata (or any working day) with the child’s Birth Certificate/Aadhaar and previous TC (if transferring).',
        'For Telangana Model Schools: Watch the annual Class 6 and Intermediate admission schedule published via School Education ISMS (schooledu.telangana.gov.in/ISMS/) and submit the online application.',
        'For KGBV Girls Residential Schools: Contact the Special Officer (SO) at your Mandal KGBV or the Mandal Educational Officer (MEO) in May–June with child’s Aadhaar, Caste/Income certificate, and previous class pass memo.'
      ],
      te: [
        'ప్రభుత్వ పాఠశాలల కోసం: జూన్ బడి బాట సమయంలో (లేదా ఏ పనిదినమైనా) చిన్నారి బర్త్ సర్టిఫికెట్/ఆధార్ & పాత TC తో సమీప ప్రభుత్వ పాఠశాలకు నేరుగా వెళ్లండి.',
        'తెలంగాణ మోడల్ స్కూళ్ల కోసం: schooledu.telangana.gov.in/ISMS/ లో వెలువడే 6వ తరగతి & ఇంటర్ ప్రవేశ నోటిఫికేషన్ ప్రకారం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.',
        'KGBV బాలికల ప్రవేశాల కోసం: మే–జూన్ నెలల్లో ఆధార్, కుల/ఆదాయ పత్రాలతో మీ మండల KGBV స్పెషల్ ఆఫీసర్ (SO) లేదా MEO ను సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'Even if a child lacks a Birth Certificate or TC from a private school, no Government School can refuse elementary admission—the Headmaster must admit the child provisionally and assist with age documentation.',
      te: 'ప్రైవేట్ స్కూల్ TC లేదా బర్త్ సర్టిఫికెట్ లేకపోయినా ప్రభుత్వ పాఠశాల ప్రాథమిక అడ్మిషన్ నిరాకరించకూడదు—వెంటనే తాత్కాలిక ప్రవేశం కల్పించాలి.'
    },
    officialLinks: [
      { label: 'Telangana School Education ISMS Portal', url: 'https://schooledu.telangana.gov.in/ISMS/' },
      { label: 'RTE Act, 2009 — Right to Free Education (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/13682' }
    ],
    related: ['gurukul-schools-tg-cet', 'rte-25-free-seats-no-capitation', 'ssc-10th-duplicate-correction']
  },

  {
    id: 'ssc-10th-duplicate-correction',
    category: 'education-schools',
    subcategoryId: 'schools-admissions',
    subcategory: { en: 'Schools, Fees, RTE & Board Certificates', te: 'పాఠశాలలు, ఫీజులు, RTE & బోర్డు సర్టిఫికెట్లు' },
    deptId: 'school-education',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: {
      en: 'SSC (10th Class) Duplicate Memo, Name/DOB Correction & Migration (BSE Telangana)',
      te: 'SSC (10వ తరగతి) డూప్లికేట్ మెమో, పేరు/పుట్టిన తేదీ సవరణ & మైగ్రేషన్ (BSE తెలంగాణ)'
    },
    summary: {
      en: 'Apply via MeeSeva to get a duplicate Class 10 SSC memo (with Police Lost Report), fix name or Date of Birth errors within 3 years, or request a Migration Certificate from BSE Telangana—no trip to Nampally needed.',
      te: 'నాంపల్లి ఆఫీసుకు వెళ్లకుండానే మీసేవ ద్వారా పోయిన 10వ తరగతి (SSC) డూప్లికేట్ మెమో (పోలీస్ లాస్ట్ రిపోర్ట్‌తో), 3 ఏళ్లలోపు పేరు/పుట్టిన తేదీ సవరణ మరియు BSE తెలంగాణ మైగ్రేషన్ సర్టిఫికెట్ పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Examining Board', value: 'BSE Telangana (bse.telangana.gov.in)' },
        { label: 'Filing Channel', value: 'MeeSeva Digital Routing (No Nampally trip)' },
        { label: 'DOB Correction Limit', value: 'Within 3 years of passing SSC' },
        { label: 'BSE Helpline', value: '040-23237343' }
      ],
      te: [
        { label: 'పరీక్షల బోర్డు', value: 'BSE తెలంగాణ (bse.telangana.gov.in)' },
        { label: 'దరఖాస్తు విధానం', value: 'మీసేవ డిజిటల్ రూటింగ్' },
        { label: 'పుట్టిన తేదీ సవరణ గడువు', value: 'SSC పాస్ అయిన 3 ఏళ్లలోపు' },
        { label: 'BSE హెల్ప్‌లైన్', value: '040-23237343' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['BSE Telangana SSC Service', 'Key Mandatory Proof', 'Approval Workflow'],
        te: ['BSE తెలంగాణ SSC సేవ', 'తప్పనిసరి ఆధారాలు', 'ఆమోద ప్రక్రియ']
      },
      rows: {
        en: [
          ['Duplicate SSC Memo (Lost)', 'Police / MeeSeva Lost Report + Notarised Affidavit + Hall Ticket', 'MeeSeva → School HM → DEO → BSE Telangana'],
          ['Name / Father’s Name Spelling Fix', 'School Admission Register Extract + Transfer Certificate (TC)', 'School HM → MEO → DEO → BSE (within 3 yrs)'],
          ['Date of Birth (DOB) Correction', 'Admission Register Extract + Birth Cert (Court decree if >3 yrs)', 'School HM → DEO → BSE Commissioner approval'],
          ['SSC Migration Certificate', 'SSC Original/Copy + Hall Ticket + Passing Year', 'MeeSeva / BSE Telangana challan + Speed Post']
        ],
        te: [
          ['డూప్లికేట్ SSC మెమో (పోయినప్పుడు)', 'పోలీస్ / మీసేవ లాస్ట్ రిపోర్ట్ + అఫిడవిట్ + హాల్ టికెట్', 'మీసేవ → స్కూల్ HM → DEO → BSE తెలంగాణ'],
          ['పేరు / తండ్రి పేరు అక్షర దోష సవరణ', 'స్కూల్ అడ్మిషన్ రిజిస్టర్ కాపీ + TC', 'స్కూల్ HM → MEO → DEO → BSE (3 ఏళ్లలోపు)'],
          ['పుట్టిన తేదీ (DOB) సవరణ', 'అడ్మిషన్ రిజిస్టర్ + బర్త్ సర్టిఫికెట్ (3 ఏళ్లు దాటితే కోర్టు ఆర్డర్)', 'స్కూల్ HM → DEO → BSE కమిషనర్ ఆమోదం'],
          ['SSC మైగ్రేషన్ సర్టిఫికెట్', 'SSC మెమో కాపీ + హాల్ టికెట్ + పాస్ అయిన సంవత్సరం', 'మీసేవ / BSE తెలంగాణ చలాన్ + స్పీడ్ పోస్ట్']
        ]
      }
    },
    eligibility: {
      en: [
        'Digital MeeSeva Routing First: Do NOT travel straight to the BSE office in Nampally—duplicate memos, spelling fixes, and migration requests are initiated at MeeSeva and routed digitally from your School Headmaster → MEO → DEO → BSE Telangana.',
        'Strict 3-Year Correction Window: Spelling or DOB mismatches against your School Admission Register can be corrected via HM and DEO within 3 years of passing SSC. Later changes require an e-Gazette or Civil Court decree.',
        'Lost Original Memo Rule: For a duplicate memo, you must first obtain a Police Lost Document Report (available online/via MeeSeva) and attach a ₹20/₹50 non-judicial stamp paper affidavit stating the memo is irretrievably lost.',
        'DigiLocker Legal Validity: Students who passed Telangana SSC in recent years can instantly pull a digitally signed SSC Memo in DigiLocker using Hall Ticket Number and Passing Year.'
      ],
      te: [
        'ముందుగా మీసేవ ద్వారా దరఖాస్తు చేయండి: నేరుగా నాంపల్లి BSE ఆఫీసుకు వెళ్లాల్సిన అవసరం లేదు—మీసేవ దరఖాస్తు డిజిటల్‌గా స్కూల్ HM → MEO → DEO → BSE కు వెళ్తుంది.',
        '3 ఏళ్ల పరిమితి నిబంధన: స్కూల్ అడ్మిషన్ రిజిస్టర్ ప్రకారం పేరు/పుట్టిన తేదీ తప్పులు ఉంటే పాస్ అయిన 3 ఏళ్లలోపు HM & DEO ద్వారా సవరించుకోవచ్చు. 3 ఏళ్లు దాటితే సివిల్ కోర్టు డిక్రీ లేదా గెజిట్ అవసరం.',
        'పోయిన మెమోకు పోలీస్ లాస్ట్ రిపోర్ట్: అసలు మెమో పోతే ముందుగా మీసేవ/పోలీస్ లాస్ట్ రిపోర్ట్ మరియు నోటరీ అఫిడవిట్ జత చేయాలి.',
        'డిజీలాకర్: ఇటీవలి SSC మెమోలను హాల్ టికెట్ నంబర్‌తో డిజీలాకర్‌లో తక్షణమే డౌన్‌లోడ్ చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'If your SSC memo is lost, first apply for a Police Lost Document Report at MeeSeva and prepare a notarised affidavit mentioning your SSC Hall Ticket Number, Month/Year of Passing, and School Name.',
        'For Name/DOB correction, collect an attested photocopy of your School Admission Register page and Transfer Certificate from your Class 10 School Headmaster.',
        'Submit the BSE Telangana SSC service application at any MeeSeva centre (ts.meeseva.telangana.gov.in/meeseva/home.htm), pay the statutory board + MeeSeva fee, and note your Application ID.',
        'Follow up once with your School Headmaster so the digital HM verification is forwarded promptly to DEO and BSE Telangana; track dispatch on bse.telangana.gov.in.'
      ],
      te: [
        'అసలు SSC మెమో పోతే ముందుగా మీసేవలో పోలీస్ లాస్ట్ రిపోర్ట్ పొంది, హాల్ టికెట్ నంబర్ & స్కూల్ వివరాలతో నోటరీ అఫిడవిట్ సిద్ధం చేయండి.',
        'పేరు/పుట్టిన తేదీ సవరణ కోసం మీ 10వ తరగతి హెడ్‌మాస్టర్ నుండి స్కూల్ అడ్మిషన్ రిజిస్టర్ అటెస్టెడ్ కాపీ & TC తీసుకోండి.',
        'సమీప మీసేవ కేంద్రంలో BSE తెలంగాణ SSC సేవకు దరఖాస్తు చేసి రసీదు & అప్లికేషన్ ID భద్రపరచండి.',
        'మీ స్కూల్ హెడ్‌మాస్టర్ లాగిన్ నుండి దరఖాస్తు DEO & BSE కు ఫార్వర్డ్ అయ్యేలా చూసి, bse.telangana.gov.in లో స్థితి తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'Always double-check your SSC Nominal Roll in Class 10 before board exams—fixing a single letter in the school register before results is free, whereas post-result corrections take months.',
      te: '10వ తరగతి పరీక్షలకు ముందే నామినల్ రోల్‌లో మీ పేరు & పుట్టిన తేదీ అక్షరాలు సరిచూసుకోండి—ఫలితాల తర్వాత సవరణకు నెలల సమయం పడుతుంది.'
    },
    officialLinks: [
      { label: 'BSE Telangana — Official SSC Board Portal', url: 'https://bse.telangana.gov.in/' },
      { label: 'Telangana MeeSeva Official Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['intermediate-tgbie-certificates', 'govt-model-kgbv-schools', 'dost-degree-admissions']
  },

  {
    id: 'intermediate-tgbie-certificates',
    category: 'education-schools',
    subcategoryId: 'schools-admissions',
    subcategory: { en: 'Schools, Fees, RTE & Board Certificates', te: 'పాఠశాలలు, ఫీజులు, RTE & బోర్డు సర్టిఫికెట్లు' },
    deptId: 'higher-education',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: {
      en: 'Intermediate (TGBIE) Duplicate Memo, Migration & Overseas Transcripts',
      te: 'ఇంటర్మీడియట్ (TGBIE) డూప్లికేట్ మెమో, మైగ్రేషన్ & విదేశీ ట్రాన్స్‌క్రిప్ట్స్'
    },
    summary: {
      en: 'Request Duplicate Intermediate memos, Migration or Equivalency certificates, name corrections, and sealed WES/overseas transcripts 100% online on TGBIE Student Services. Certificates arrive by Speed Post or direct dispatch.',
      te: 'tgbie.cgg.gov.in (స్టూడెంట్ ఆన్‌లైన్ సర్వీసెస్) ద్వారా డూప్లికేట్ ఇంటర్మీడియట్ మెమో, మైగ్రేషన్, ఈక్వివలెన్సీ, పేరు సవరణ & విదేశీ యూనివర్సిటీ / WES సీల్డ్ ట్రాన్స్‌క్రిప్ట్స్ 100% ఆన్‌లైన్‌లో పొందండి. సర్టిఫికెట్లు స్పీడ్ పోస్ట్ ద్వారా అందుతాయి.'
    },
    facts: {
      en: [
        { label: 'Direct Online Portal', value: 'tgbie.cgg.gov.in (Student Services)' },
        { label: 'Office Visit Needed?', value: 'No — Speed Post / Direct WES Dispatch' },
        { label: 'Board Name', value: 'TGBIE (Nampally, Hyderabad)' },
        { label: 'Key Services', value: 'Duplicate · Migration · WES Transcripts' }
      ],
      te: [
        { label: 'నేరుగా ఆన్‌లైన్ పోర్టల్', value: 'tgbie.cgg.gov.in (స్టూడెంట్ సర్వీసెస్)' },
        { label: 'ఆఫీసుకు వెళ్లాలా?', value: 'అవసరం లేదు — స్పీడ్ పోస్ట్ / WES పంపిణీ' },
        { label: 'బోర్డు పేరు', value: 'TGBIE (నాంపల్లి, హైదరాబాద్)' },
        { label: 'ప్రధాన సేవలు', value: 'డూప్లికేట్ · మైగ్రేషన్ · WES ట్రాన్స్‌క్రిప్ట్స్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['TGBIE Student Online Service', 'Primary Supporting Document', 'Delivery Channel'],
        te: ['TGBIE స్టూడెంట్ ఆన్‌లైన్ సేవ', 'అవసరమైన ప్రధాన పత్రం', 'అందే విధానం']
      },
      rows: {
        en: [
          ['Duplicate Pass Certificate / Memo', 'Police Lost Report + Junior College Principal endorsement', 'Speed Post to home address'],
          ['Migration Certificate', 'Inter Pass Memo + SSC Memo + Hall Ticket Number', 'Download / Speed Post (for out-of-state universities)'],
          ['Eligibility / Equivalency Certificate', 'Other-board Class 12 Memo + Migration + Syllabus proof', 'Online download for Telangana college admissions'],
          ['Official Sealed Transcripts (WES/Abroad)', 'Inter Memo + Passport + WES Ref Number / University address', 'Tamper-evident sealed cover / direct dispatch']
        ],
        te: [
          ['డూప్లికేట్ పాస్ సర్టిఫికెట్ / మెమో', 'పోలీస్ లాస్ట్ రిపోర్ట్ + జూనియర్ కాలేజీ ప్రిన్సిపాల్ సంతకం', 'ఇంటి చిరునామాకు స్పీడ్ పోస్ట్'],
          ['మైగ్రేషన్ సర్టిఫికెట్', 'ఇంటర్ మెమో + SSC మెమో + హాల్ టికెట్ నంబర్', 'డౌన్‌లోడ్ / స్పీడ్ పోస్ట్ (ఇతర రాష్ట్రాల కాలేజీలకు)'],
          ['ఎలిజిబిలిటీ / ఈక్వివలెన్సీ సర్టిఫికెట్', 'ఇతర బోర్డు 12వ తరగతి మెమో + మైగ్రేషన్', 'తెలంగాణ డిగ్రీ/ఇంజనీరింగ్ ప్రవేశాలకు ఆన్‌లైన్ PDF'],
          ['విదేశీ ట్రాన్స్‌క్రిప్ట్స్ (WES / యూనివర్సిటీ)', 'ఇంటర్ మెమో + పాస్‌పోర్ట్ + WES రిఫరెన్స్ నంబర్', 'అధికారిక సీల్డ్ కవర్ / నేరుగా విదేశీ పంపిణీ']
        ]
      }
    },
    eligibility: {
      en: [
        'All Telangana Intermediate (TGBIE / former TSBIE) Passouts: Students from General (MPC, BiPC, CEC, MEC, HEC) and Vocational streams can request certificates online without middlemen.',
        'Migration Certificate for Outside-Telangana Colleges: Mandatory when joining central universities, NITs/IITs, or degree colleges outside Telangana.',
        'Equivalency / Eligibility Certificate: Required by students who completed Class 12 from foreign boards or non-standard open boards and seek admission into Telangana degree/professional courses (DOST / EAPCET).',
        'Sealed Overseas Transcripts (WES / ECE / Universities): TGBIE verifies your marks memo directly against board tabulation registers and issues attested transcripts in officially stamped sealed envelopes.'
      ],
      te: [
        'అన్ని TGBIE ఇంటర్ విద్యార్థులకు: జనరల్ (MPC, BiPC, CEC, MEC) మరియు వొకేషనల్ విద్యార్థులు దళారులు లేకుండానే ఆన్‌లైన్‌లో దరఖాస్తు చేసుకోవచ్చు.',
        'మైగ్రేషన్ సర్టిఫికెట్: ఇతర రాష్ట్రాల్లోని యూనివర్సిటీలు, NIT/IIT లేదా సెంట్రల్ యూనివర్సిటీల్లో చేరడానికి తప్పనిసరి.',
        'ఈక్వివలెన్సీ / ఎలిజిబిలిటీ సర్టిఫికెట్: విదేశీ బోర్డులు లేదా ఇతర ఓపెన్ స్కూల్స్ నుండి 12వ తరగతి పాస్ అయి తెలంగాణ కాలేజీల్లో (DOST/EAPCET) చేరేవారికి అవసరం.',
        'విదేశీ ట్రాన్స్‌క్రిప్ట్స్ (WES): విదేశీ ఉన్నత విద్య లేదా ఇమిగ్రేషన్ కోసం TGBIE నేరుగా ధృవీకరించిన సీల్డ్ ట్రాన్స్‌క్రిప్ట్స్ జారీ చేస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Open TGBIE Official Portal (tgbie.cgg.gov.in) and click “Student Online Services” → select the exact service (Duplicate Memo, Migration, Equivalency, Correction, or Transcripts).',
        'Enter your 2nd-Year Intermediate Hall Ticket Number and Passing Year to auto-fetch your board record (for pre-2004 old records, upload clear scanned copies of your memo and SSC certificate).',
        'Upload required PDFs (Police Lost Report for duplicate memos, SSC Memo for name matching, or WES Academic Records Request Form for overseas transcripts) and pay the exact board fee online via UPI/net banking.',
        'Save your Acknowledgement Number and track printing & India Post Speed Post dispatch live on the same portal.'
      ],
      te: [
        'tgbie.cgg.gov.in పోర్టల్ తెరిచి “Student Online Services” లో మీకు కావలసిన సేవ (డూప్లికేట్ మెమో, మైగ్రేషన్, ఈక్వివలెన్సీ లేదా ట్రాన్స్‌క్రిప్ట్స్) ఎంచుకోండి.',
        'మీ ఇంటర్ 2వ సంవత్సరం హాల్ టికెట్ నంబర్ & పాస్ అయిన సంవత్సరం నమోదు చేయండి (పాత రికార్డులకు స్కాన్ చేసిన మెమో అప్‌లోడ్ చేయాలి).',
        'అవసరమైన పత్రాలు (లాస్ట్ రిపోర్ట్ / SSC మెమో / WES ఫారం) అప్‌లోడ్ చేసి UPI/నెట్ బ్యాంకింగ్ ద్వారా అధికారిక ఫీజు చెల్లించండి.',
        'అక్నాలెడ్జ్‌మెంట్ నంబర్ భద్రపరచి, పోర్టల్‌లోనే ప్రింటింగ్ & స్పీడ్ పోస్ట్ ట్రాకింగ్ తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'For Name/Spelling corrections on Intermediate memos, TGBIE strictly matches your SSC (Class 10) certificate—fix any spelling mistake on your SSC memo first before applying to TGBIE.',
      te: 'ఇంటర్ మెమోలో పేరు సవరణకు TGBIE మీ 10వ తరగతి (SSC) మెమోనే ప్రామాణికంగా తీసుకుంటుంది—కాబట్టి ముందుగా SSC మెమోలో పేరు సరిగ్గా ఉండేలా చూసుకోండి.'
    },
    officialLinks: [
      { label: 'TGBIE — Intermediate Online Student Services', url: 'https://tgbie.cgg.gov.in/' },
      { label: 'BSE Telangana (SSC Reference Portal)', url: 'https://bse.telangana.gov.in/' },
      { label: 'Telangana MeeSeva Portal (Police Lost Report)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['ssc-10th-duplicate-correction', 'dost-degree-admissions', 'overseas-vidya-nidhi']
  },

  {
    id: 'overseas-vidya-nidhi',
    category: 'education-schools',
    subcategoryId: 'colleges-scholarships',
    subcategory: { en: 'DOST, ePASS Scholarships & Overseas Grants', te: 'DOST, ePASS స్కాలర్‌షిప్‌లు & విదేశీ విద్యా నిధి' },
    deptId: 'bc-welfare',
    officeType: 'praja-palana',
    checklistId: 'epass-scholarship',
    lastEdited: '23 December 2026',
    title: {
      en: '₹20 Lakh Overseas Vidya Nidhi Scholarships (SC, ST, BC, Minority & EBC)',
      te: '₹20 లక్షల విదేశీ విద్యా నిధి స్కాలర్‌షిప్ (SC, ST, BC, మైనారిటీ & EBC)'
    },
    summary: {
      en: 'Telangana SC, ST, BC, Minority, and EBC students studying Master’s or PhD in 10 approved countries can receive up to ₹20 Lakh tuition grants. One-way airfare and visa fee reimbursement are also included via ePASS.',
      te: '10 అనుమతించిన దేశాల్లో PG/PhD చదివే తెలంగాణ SC, ST, BC, మైనారిటీ & EBC విద్యార్థులకు ₹20 లక్షల వరకు ట్యూషన్ గ్రాంట్ లభిస్తుంది. వన్-వే విమాన టికెట్ & వీసా ఫీజు కూడా ePASS ద్వారా అందిస్తారు.'
    },
    facts: {
      en: [
        { label: 'Maximum Grant', value: '₹20,00,000 + 1-Way Airfare + Visa' },
        { label: 'Family Income Limit', value: '≤ ₹5,00,000 / year (All sources)' },
        { label: 'Approved Countries', value: '10 Countries (USA, UK, Aus, Can, Ger…)' },
        { label: 'Official Portal', value: 'telanganaepass.cgg.gov.in/OverseasLinks.jsp' }
      ],
      te: [
        { label: 'గరిష్ట గ్రాంట్', value: '₹20,00,000 + వన్-వే విమాన టికెట్ + వీసా' },
        { label: 'కుటుంబ ఆదాయ పరిమితి', value: 'ఏడాదికి ₹5,00,000 లోపు' },
        { label: 'అనుమతించిన దేశాలు', value: '10 దేశాలు (USA, UK, ఆస్ట్రేలియా, కెనడా, జర్మనీ…)' },
        { label: 'అధికారిక పోర్టల్', value: 'telanganaepass.cgg.gov.in/OverseasLinks.jsp' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Scheme & Community', 'Grant & Release Schedule', 'Minimum Score / Requirement'],
        te: ['పథకం & వర్గం', 'గ్రాంట్ & విడుదల విధానం', 'కనీస అర్హత / స్కోరు']
      },
      rows: {
        en: [
          ['Ambedkar Overseas Vidya Nidhi (SC / ST)', '₹20L (2 × ₹10L) + airfare + visa', '≥ 60% Degree + valid GRE/GMAT & IELTS/TOEFL'],
          ['Mahatma Jyotiba Phule (BC / EBC)', '₹20L (2 × ₹10L) + airfare + visa', '≥ 60% Degree + Income ≤ ₹5L + Age ≤ 35'],
          ['Chief Minister’s Overseas (Minority)', '₹20L (2 × ₹10L) + airfare + visa', '≥ 60% Degree + accredited university admit'],
          ['Family Cap & Countries (All Schemes)', '1 child per family (33% women seats)', 'USA, UK, Aus, Can, Sing, Ger, S.Korea, Japan, Fr, NZ']
        ],
        te: [
          ['అంబేద్కర్ విదేశీ విద్యా నిధి (SC / ST)', '₹20L (2 × ₹10L) + విమాన టికెట్ + వీసా', 'డిగ్రీలో ≥ 60% + GRE/GMAT & IELTS/TOEFL'],
          ['మహాత్మా జ్యోతిబా ఫూలే (BC / EBC)', '₹20L (2 × ₹10L) + విమాన టికెట్ + వీసా', 'డిగ్రీలో ≥ 60% + ఆదాయం ≤ ₹5L + వయస్సు ≤ 35'],
          ['ముఖ్యమంత్రి విదేశీ విద్యా నిధి (మైనారిటీ)', '₹20L (2 × ₹10L) + విమాన టికెట్ + వీసా', 'డిగ్రీలో ≥ 60% + గుర్తింపు పొందిన యూనివర్సిటీ సీటు'],
          ['కుటుంబ పరిమితి & 10 దేశాలు', 'కుటుంబానికి ఒకరికి మాత్రమే (33% మహిళలకు)', 'USA, UK, ఆస్ట్రేలియా, కెనడా, సింగపూర్, జర్మనీ, జపాన్, ఫ్రాన్స్, NZ, ద.కొరియా']
        ]
      }
    },
    eligibility: {
      en: [
        'Telangana Domicile & Age: Applicant must be a native of Telangana aged 35 years or below as on July 1 of the notification year.',
        'Income Ceiling (≤ ₹5 Lakh): Combined annual parental income from all sources (salary, business, agriculture) must not exceed ₹5,00,000, supported by a fresh MeeSeva Income Certificate and parental ITR/PAN verification.',
        'Academic & Test Cutoffs: Need ≥ 60% in graduation (for PG) or PG (for PhD), valid GRE/GMAT & IELTS ≥ 6.0 / TOEFL ≥ 60 / PTE scores, and an unconditional I-20 or Offer Letter from an accredited university in the 10 approved countries.',
        'Two-Instalment Release: Instalment 1 (₹10 Lakh) releases upon landing card/immigration stamp & university enrolment proof; Instalment 2 (₹10 Lakh) releases upon submitting 1st-semester pass transcripts.'
      ],
      te: [
        'తెలంగాణ స్థానికత & వయస్సు: దరఖాస్తుదారు తెలంగాణ స్థానికుడై ఉండాలి మరియు వయస్సు 35 ఏళ్ల లోపు ఉండాలి.',
        'ఆదాయ పరిమితి (≤ ₹5 లక్షలు): తల్లిదండ్రుల వార్షిక ఆదాయం అన్ని వనరుల నుండి ₹5 లక్షల లోపు ఉండాలి (మీసేవ ఆదాయ పత్రం & ITR/PAN పరిశీలన).',
        'విద్యా & పరీక్షా అర్హత: డిగ్రీలో కనీసం 60% మార్కులు, GRE/GMAT & IELTS/TOEFL కనీస స్కోరు మరియు 10 అనుమతించిన దేశాల్లోని గుర్తింపు పొందిన యూనివర్సిటీ అడ్మిషన్ లెటర్ (I-20 / Offer Letter) ఉండాలి.',
        'రెండు విడతల్లో విడుదల: విదేశీ యూనివర్సిటీలో చేరి ఇమ్మిగ్రేషన్ స్టాంప్ సమర్పించాక మొదటి ₹10 లక్షలు, మొదటి సెమిస్టర్ ఫలితాల తర్వాత రెండో ₹10 లక్షలు విడుదలవుతాయి.'
      ]
    },
    steps: {
      en: [
        'Secure your unconditional university offer letter (I-20/CAS), valid student visa, passport, GRE/IELTS scorecards, and fresh MeeSeva Caste, Income (≤₹5L), and Nativity certificates.',
        'Visit Telangana ePASS Overseas Portal (telanganaepass.cgg.gov.in/OverseasLinks.jsp) during the Fall (Aug–Sep) or Spring (Jan–Feb) registration window and select your community scheme.',
        'Fill the online application, upload all scanned certificates plus parental PAN/ITR, and save the Acknowledgement Slip.',
        'Attend the State-Level Selection Committee document verification/interview (in person or online if already landed) and upload your boarding pass/enrolment letter for Instalment 1 disbursement.'
      ],
      te: [
        'యూనివర్సిటీ అడ్మిషన్ లెటర్ (I-20/CAS), వీసా, పాస్‌పోర్ట్, GRE/IELTS స్కోర్ కార్డు & మీసేవ కుల, ఆదాయ (≤₹5L), నివాస పత్రాలు సిద్ధం చేయండి.',
        'telanganaepass.cgg.gov.in/OverseasLinks.jsp లో Fall (ఆగస్టు–సెప్టెంబర్) లేదా Spring (జనవరి–ఫిబ్రవరి) నోటిఫికేషన్ సమయంలో మీ వర్గం పథకాన్ని ఎంచుకుని దరఖాస్తు చేయండి.',
        'అన్ని స్కాన్ పత్రాలు & తల్లిదండ్రుల PAN/ITR అప్‌లోడ్ చేసి రసీదు భద్రపరచండి.',
        'రాష్ట్ర స్థాయి ఎంపిక కమిటీ వెరిఫికేషన్‌కు హాజరై, ఎంపికైన తర్వాత మొదటి విడత ₹10 లక్షల కోసం ఎన్‌రోల్‌మెంట్ పత్రం అప్‌లోడ్ చేయండి.'
      ]
    },
    tips: {
      en: 'Ensure your university is NOT on the blacklisted/unaccredited list and that parental ITR filings strictly match the ≤₹5 Lakh MeeSeva Income Certificate—mismatch in ITR is the #1 reason for rejection.',
      te: 'తల్లిదండ్రుల ITR ఆదాయం & మీసేవ ఆదాయ పత్రం (≤₹5 లక్షలు) ఖచ్చితంగా సరిపోలేలా చూసుకోండి—ITR తేడాల వల్లే ఎక్కువ దరఖాస్తులు తిరస్కరణకు గురవుతాయి.'
    },
    officialLinks: [
      { label: 'Telangana ePASS — ₹20L Overseas Vidya Nidhi Portal', url: 'https://telanganaepass.cgg.gov.in/OverseasLinks.jsp' },
      { label: 'Telangana MeeSeva (Caste & Income Certificates)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['telangana-epass', 'bc-sc-minority-study-circles', 'intermediate-tgbie-certificates']
  },

  {
    id: 'bc-sc-minority-study-circles',
    category: 'education-schools',
    subcategoryId: 'colleges-scholarships',
    subcategory: { en: 'DOST, ePASS Scholarships & Overseas Grants', te: 'DOST, ePASS స్కాలర్‌షిప్‌లు & విదేశీ విద్యా నిధి' },
    deptId: 'bc-welfare',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Free UPSC, TGPSC & Banking Coaching (BC, SC, ST & Minority Study Circles)',
      te: 'ఉచిత UPSC, TGPSC & బ్యాంకింగ్ కోచింగ్ (BC, SC, ST & మైనారిటీ స్టడీ సర్కిల్స్)'
    },
    summary: {
      en: 'Telangana BC, SC, ST, and Minority Study Circles offer 100% free coaching for UPSC, TGPSC Group 1–4, Banking, SSC, and RRB exams. Eligible batches also receive monthly living stipends, book grants, and free library access.',
      te: 'తెలంగాణ BC, SC, ST & మైనారిటీ స్టడీ సర్కిళ్లలో UPSC, TGPSC గ్రూప్ 1–4, బ్యాంకింగ్, SSC & RRB పరీక్షలకు 100% ఉచిత కోచింగ్ లభిస్తుంది. అర్హత ఉన్న బ్యాచ్‌లకు నెలవారీ స్టైపెండ్, పుస్తకాల గ్రాంట్ & ఉచిత లైబ్రరీ సదుపాయం ఉంటుంది.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'tgbcstudycircle.cgg.gov.in' },
        { label: 'Coaching Fee', value: '₹0 (100% Free + Study Material)' },
        { label: 'UPSC Stipend', value: 'Monthly living stipend + book grant' },
        { label: 'Courses Covered', value: 'UPSC · TGPSC Groups · Bank/SSC/RRB' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'tgbcstudycircle.cgg.gov.in' },
        { label: 'కోచింగ్ ఫీజు', value: '₹0 (పూర్తిగా ఉచితం + మెటీరియల్)' },
        { label: 'UPSC స్టైపెండ్', value: 'నెలవారీ భృతి + పుస్తకాల గ్రాంట్' },
        { label: 'కోర్సులు', value: 'UPSC · TGPSC గ్రూప్స్ · బ్యాంక్/SSC/RRB' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Study Circle Programme', 'Duration & Format', 'Stipend / Support Provided'],
        te: ['స్టడీ సర్కిల్ ప్రోగ్రామ్', 'కాలపరిమితి & విధానం', 'స్టైపెండ్ / సదుపాయాలు']
      },
      rows: {
        en: [
          ['UPSC Civil Services (Prelims + Mains)', '9–10 months (Hyderabad State Circle)', 'Free classes, AC library, book grant & monthly living stipend'],
          ['TGPSC Group 1, 2, 3 & 4 Foundation', '3–6 months (District Study Circles)', 'Free faculty lectures, mock tests & printed material'],
          ['Banking (IBPS/SBI), SSC & RRB', '3–4 months (District Centres)', 'Free aptitude/reasoning classes & online test series'],
          ['Free Reference Library Access', 'Year-round (All District Circles)', 'Open reading hall, newspapers & standard UPSC/TGPSC books']
        ],
        te: [
          ['UPSC సివిల్ సర్వీసెస్ (ప్రిలిమ్స్ + మెయిన్స్)', '9–10 నెలలు (హైదరాబాద్ స్టేట్ సర్కిల్)', 'ఉచిత క్లాసులు, లైబ్రరీ, పుస్తకాల గ్రాంట్ & నెలవారీ స్టైపెండ్'],
          ['TGPSC గ్రూప్ 1, 2, 3 & 4 ఫౌండేషన్', '3–6 నెలలు (జిల్లా స్టడీ సర్కిళ్లు)', 'ఉచిత ఫ్యాకల్టీ బోధన, మాక్ టెస్టులు & మెటీరియల్'],
          ['బ్యాంకింగ్ (IBPS/SBI), SSC & RRB', '3–4 నెలలు (జిల్లా కేంద్రాలు)', 'ఉచిత ఆప్టిట్యూడ్/రీజనింగ్ క్లాసులు & ఆన్‌లైన్ టెస్టులు'],
          ['ఉచిత రిఫరెన్స్ లైబ్రరీ', 'సంవత్సరం పొడవునా (అన్ని జిల్లాలు)', 'రీడింగ్ హాల్, వార్తాపత్రికలు & ప్రామాణిక పోటీ పరీక్ష పుస్తకాలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Community & Income Criteria: Telangana native BC, SC, ST, or Minority graduates (plus notified EBC/PwD/women seats) with parental income within limits (typically ≤ ₹5L for UPSC; ≤ ₹1.5L rural / ₹2L urban for foundation batches).',
        'Selection via Screening Test: Admission to the flagship UPSC Civil Services batch and district TGPSC/Banking batches is strictly merit-based through an objective screening exam (zero interview bias).',
        'Attendance Requirement for Stipend: Selected UPSC/residential candidates must maintain mandatory biometric attendance (typically ≥ 75–80%) to receive monthly living/book stipends directly into their Aadhaar-linked bank account.',
        'One-Time Benefit Rule: Candidates who already completed a full UPSC Civil Services coaching batch at a Telangana Study Circle generally cannot re-enrol in the same tier.'
      ],
      te: [
        'వర్గం & ఆదాయ అర్హత: తెలంగాణ స్థానిక డిగ్రీ పూర్తి చేసిన BC, SC, ST & మైనారిటీ (మరియు నోటిఫికేషన్ ప్రకారం EBC/దివ్యాంగ) అభ్యర్థులు అర్హులు (UPSC కు సాధారణంగా ₹5 లక్షలు, ఫౌండేషన్ బ్యాచ్‌లకు ₹1.5L/₹2L ఆదాయ పరిమితి).',
        'స్క్రీనింగ్ పరీక్ష ద్వారా ఎంపిక: UPSC మరియు TGPSC/బ్యాంకింగ్ బ్యాచ్‌లకు ఆబ్జెక్టివ్ స్క్రీనింగ్ పరీక్ష మెరిట్ ఆధారంగా ప్రవేశం కల్పిస్తారు.',
        'స్టైపెండ్‌కు హాజరు తప్పనిసరి: నెలవారీ భృతి & పుస్తకాల గ్రాంట్ పొందడానికి కనీస బయోమెట్రిక్ హాజరు (75–80%) తప్పనిసరి.',
        'ఒకసారి అవకాశం: ఇప్పటికే రాష్ట్ర స్టడీ సర్కిల్‌లో UPSC పూర్తి బ్యాచ్ కోచింగ్ పొందినవారు మళ్లీ అదే కోర్సుకు అర్హులు కారు.'
      ]
    },
    steps: {
      en: [
        'Monitor batch notifications on Telangana BC Study Circle (tgbcstudycircle.cgg.gov.in) and your District Welfare Office (SC, ST, or Minority Study Circle) around May–July for UPSC and year-round for Group/Banking batches.',
        'Submit the free online application with your Degree Certificate/Marks Memo, SSC Memo, MeeSeva Caste & Income Certificates, and passport photograph.',
        'Download the Hall Ticket, write the online/OMR screening exam at your district centre, and check the merit list published online.',
        'Attend certificate verification at the allotted State/District Study Circle to activate your biometric ID, free study material kit, and stipend bank mandate.'
      ],
      te: [
        'UPSC (మే–జూలై) మరియు గ్రూప్స్/బ్యాంకింగ్ బ్యాచ్ నోటిఫికేషన్ల కోసం tgbcstudycircle.cgg.gov.in మరియు జిల్లా సంక్షేమ కార్యాలయ ప్రకటనలను గమనించండి.',
        'డిగ్రీ మెమో, SSC మెమో, మీసేవ కుల & ఆదాయ పత్రాలతో ఉచిత ఆన్‌లైన్ దరఖాస్తు సమర్పించండి.',
        'హాల్ టికెట్ డౌన్‌లోడ్ చేసుకుని జిల్లా కేంద్రంలో స్క్రీనింగ్ పరీక్ష రాసి మెరిట్ జాబితాలో మీ పేరు తనిఖీ చేయండి.',
        'కేటాయించిన స్టడీ సర్కిల్‌లో సర్టిఫికెట్ వెరిఫికేషన్ పూర్తి చేసి ఉచిత మెటీరియల్, లైబ్రరీ కార్డు & స్టైపెండ్ ఖాతా యాక్టివేట్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Even if you are not enrolled in a coaching batch, every District BC/SC/ST Study Circle offers a quiet, free reference library with standard UPSC/TGPSC textbooks—carry your Aadhaar and degree copy to register for a library pass.',
      te: 'కోచింగ్ బ్యాచ్‌లో సీటు రాకపోయినా, ప్రతి జిల్లా స్టడీ సర్కిల్‌లో UPSC/TGPSC ప్రామాణిక పుస్తకాలతో ఉచిత రీడింగ్ లైబ్రరీ ఉంటుంది—ఆధార్‌తో లైబ్రరీ పాస్ పొందవచ్చు.'
    },
    officialLinks: [
      { label: 'Telangana BC Study Circles — Official Portal', url: 'https://tgbcstudycircle.cgg.gov.in' },
      { label: 'Telangana ePASS Scholarships & Overseas Portal', url: 'https://telanganaepass.cgg.gov.in/OverseasLinks.jsp' }
    ],
    related: ['overseas-vidya-nidhi', 'telangana-epass', 'dost-degree-admissions']
  },

  // =========================================================================
  // HEALTH (5 Atomic Guides)
  // =========================================================================
  {
    id: 'basti-palle-dawakhanas-diagnostics',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, CMRF, Clinics & Employee Health', te: 'నగదు రహిత వైద్యం, CMRF, దవాఖానాలు & EHS' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Basti & Palle Dawakhanas and Free 130+ T-Diagnostics Lab Tests',
      te: 'బస్తీ & పల్లె దవాఖానాలు మరియు 130+ ఉచిత T-డయాగ్నస్టిక్స్ పరీక్షలు'
    },
    summary: {
      en: 'Walk into any Urban Basti or Rural Palle Dawakhana for free MBBS consultations, essential medicines, and BP/diabetes care—no ration card needed. Get 130+ free T-Diagnostics blood, thyroid, ECG, and scan tests with SMS reports.',
      te: 'రేషన్ కార్డు లేకుండానే మీ సమీప పట్టణ బస్తీ లేదా గ్రామీణ పల్లె దవాఖానాలో ఉచిత MBBS డాక్టర్ పరీక్ష, మందులు & BP/షుగర్ చికిత్స పొందండి. T-డయాగ్నస్టిక్స్ ద్వారా 130+ ఉచిత రక్త, థైరాయిడ్, ECG & స్కానింగ్ పరీక్షల రిపోర్టులు SMS లో వస్తాయి.'
    },
    facts: {
      en: [
        { label: 'Patient Fee', value: '₹0 (Consultation, Medicines & Labs Free)' },
        { label: 'Eligibility Rule', value: 'Open to ALL (No Ration Card needed)' },
        { label: 'T-Diagnostics Tests', value: '130+ Blood, Thyroid, ECG & Scan Tests' },
        { label: 'Report Delivery', value: 'SMS / WhatsApp link in 24–48 hrs' }
      ],
      te: [
        { label: 'రోగి ఫీజు', value: '₹0 (డాక్టర్, మందులు & పరీక్షలు అన్నీ ఉచితం)' },
        { label: 'అర్హత నిబంధన', value: 'అందరికీ ఉచితం (రేషన్ కార్డు అక్కర్లేదు)' },
        { label: 'T-డయాగ్నస్టిక్స్', value: '130+ రక్త, థైరాయిడ్, ECG & స్కాన్ పరీక్షలు' },
        { label: 'రిపోర్ట్ అందే విధానం', value: '24–48 గంటల్లో మొబైల్‌కు SMS లింక్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Public Health Service', 'Fee Charged', 'What Is Included'],
        te: ['ప్రభుత్వ ఆరోగ్య సేవ', 'ఫీజు', 'అందే సదుపాయాలు']
      },
      rows: {
        en: [
          ['Basti Dawakhana (GHMC & Towns)', '₹0', 'MBBS doctor OP, 150+ free generic medicines, BP/sugar & immunisation'],
          ['Palle Dawakhana (Villages / Sub-Centres)', '₹0', 'Medical officer / MLHP care, chronic medicine refills & telemedicine'],
          ['T-Diagnostics Pathology (Blood/Urine)', '₹0', 'CBC, HbA1c, Thyroid (T3/T4/TSH), Lipid, LFT, KFT, Dengue/Malaria'],
          ['T-Diagnostics Radiology & Imaging', '₹0', '2D Echo, ECG, Digital X-Ray, Ultrasound & Mammography at District Hubs']
        ],
        te: [
          ['బస్తీ దవాఖానా (GHMC & పట్టణాలు)', '₹0', 'MBBS డాక్టర్ పరీక్ష, 150+ ఉచిత మందులు, BP/షుగర్ & టీకాలు'],
          ['పల్లె దవాఖానా (గ్రామాలు)', '₹0', 'వైద్యాధికారి పరీక్ష, దీర్ఘకాలిక వ్యాధుల మందులు & టెలిమెడిసిన్'],
          ['T-డయాగ్నస్టిక్స్ రక్త/మూత్ర పరీక్షలు', '₹0', 'CBC, HbA1c, థైరాయిడ్, లిపిడ్, LFT, KFT, డెంగ్యూ/మలేరియా'],
          ['T-డయాగ్నస్టిక్స్ రేడియాలజీ & స్కానింగ్', '₹0', 'జిల్లా హబ్‌లలో 2D ఎకో, ECG, డిజిటల్ X-రే, అల్ట్రాసౌండ్ & మామోగ్రఫీ']
        ]
      }
    },
    eligibility: {
      en: [
        'Universal Free Access (No Income or Ration Card Barrier): ANY resident, migrant worker, student, or senior citizen can walk into a Basti Dawakhana or Palle Dawakhana—you only need a mobile number (or Aadhaar/photo ID) for digital OP registration.',
        'Sample Collection Right at Your Local Clinic: You do NOT have to travel to a big hospital for blood tests—Basti/Palle Dawakhanas collect blood/urine samples in the morning and courier them to central T-Diagnostics hubs.',
        'Chronic Care Monthly Refills: Hypertension (BP) and Diabetes patients receive free monthly medicine refills and regular HbA1c/kidney follow-ups.',
        'Specialist Telemedicine & Referral: Complex cases get tele-consultation with Gandhi/Osmania/District specialists or direct referral under Rajiv Aarogyasri.'
      ],
      te: [
        'అందరికీ ఉచిత ప్రవేశం: ఆదాయ పరిమితి లేదా తెల్ల రేషన్ కార్డుతో సంబంధం లేకుండా ప్రతి పౌరుడు, వలస కార్మికుడు లేదా విద్యార్థి బస్తీ/పల్లె దవాఖానాలో ఉచిత చికిత్స పొందవచ్చు.',
        'స్థానిక క్లినిక్‌లోనే శాంపిల్ సేకరణ: రక్త పరీక్షల కోసం పెద్ద ఆసుపత్రికి వెళ్లాల్సిన అవసరం లేదు—ఉదయం మీ దవాఖానాలోనే శాంపిల్ తీసుకుని T-డయాగ్నస్టిక్స్ హబ్‌కు పంపుతారు.',
        'నెలవారీ BP/షుగర్ మందులు: రక్తపోటు & మధుమేహం రోగులకు ప్రతి నెలా ఉచిత మందులు మరియు నిరంతర పరీక్షలు అందుతాయి.',
        'స్పెషలిస్ట్ రిఫరల్: పెద్ద చికిత్స అవసరమైతే గాంధీ/ఉస్మానియా/జిల్లా ఆసుపత్రికి లేదా రాజీవ్ ఆరోగ్యశ్రీ కింద రిఫర్ చేస్తారు.'
      ]
    },
    steps: {
      en: [
        'Visit your nearest Basti Dawakhana (typically open 9:00 AM – 4:00 PM, Monday to Saturday) or Palle Dawakhana / PHC with your mobile phone.',
        'Register at the OP desk to get a free outpatient slip and consult the MBBS Medical Officer.',
        'Collect prescribed free medicines at the clinic pharmacy counter; for lab tests, give your blood/urine sample at the clinic’s T-Diagnostics collection point (arrive fasting before 11 AM for lipid/fasting sugar tests).',
        'Receive your verified T-Diagnostics lab report via SMS link within 24–48 hours (or collect a free printout from the clinic) and show it to the doctor for follow-up.'
      ],
      te: [
        'మీ మొబైల్ ఫోన్‌తో సమీప బస్తీ దవాఖానా (సాధారణంగా ఉదయం 9 – సాయంత్రం 4, సోమ–శని) లేదా పల్లె దవాఖానా / PHC కి వెళ్లండి.',
        'OP కౌంటర్‌లో ఉచితంగా పేరు నమోదు చేసుకుని MBBS డాక్టర్‌ను కలవండి.',
        'క్లినిక్ ఫార్మసీలో ఉచిత మందులు తీసుకోండి; డాక్టర్ రాసిన రక్త/మూత్ర పరీక్షల కోసం అక్కడి T-డయాగ్నస్టిక్స్ కేంద్రంలో శాంపిల్ ఇవ్వండి (ఫాస్టింగ్ పరీక్షలకు ఉదయం 11 లోపు వెళ్లండి).',
        '24–48 గంటల్లో మీ మొబైల్‌కు SMS ద్వారా వచ్చే డిజిటల్ రిపోర్ట్ (లేదా క్లినిక్ ప్రింటౌట్) తీసుకుని డాక్టర్‌కు చూపించండి.'
      ]
    },
    tips: {
      en: 'For free Ultrasound, 2D Echo, or Digital X-Ray at a T-Diagnostics Hub, carry your Basti/Palle Dawakhana or Government Hospital doctor’s prescription slip to avoid waiting in general OP queues again.',
      te: 'T-డయాగ్నస్టిక్స్ హబ్‌లో ఉచిత స్కానింగ్, 2D ఎకో లేదా X-రే కోసం బస్తీ/పల్లె దవాఖానా డాక్టర్ రాసిన రిఫరల్ స్లిప్ వెంట తీసుకెళ్లండి.'
    },
    officialLinks: [
      { label: 'Rajiv Aarogyasri & Telangana Health Network (ASRI 2.0)', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' },
      { label: 'e-RaktKosh — Live Telangana Blood Bank Stock', url: 'https://eraktkosh.mohfw.gov.in' }
    ],
    related: ['emergency-108-102-ambulances', 'rajiv-aarogyasri', 'blood-banks-eraktkosh']
  },

  {
    id: 'emergency-108-102-ambulances',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, CMRF, Clinics & Employee Health', te: 'నగదు రహిత వైద్యం, CMRF, దవాఖానాలు & EHS' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Free 108 Emergency Trauma & 102 Amma Vodi Maternal Ambulances',
      te: 'ఉచిత 108 అత్యవసర అంబులెన్స్ & 102 అమ్మ ఒడి గర్భిణీల రవాణా సేవలు'
    },
    summary: {
      en: 'Dial 108 for 24×7 free emergency ambulances (accidents, heart attacks, strokes) and 102 Amma Vodi for free pregnancy checkup and hospital delivery pickup/drop. Call 104 anytime for free doctor advice or complaints.',
      te: 'ప్రమాదాలు, గుండెపోటు & అత్యవసర చికిత్సకు 108, గర్భిణీలు & నవజాత శిశువుల ఉచిత పికప్/డ్రాప్ కోసం 102 అమ్మ ఒడికి కాల్ చేయండి. 24×7 ఉచిత డాక్టర్ సలహా లేదా ఫిర్యాదుల కోసం 104 డయల్ చేయండి.'
    },
    facts: {
      en: [
        { label: 'Trauma / Emergency', value: 'Dial 108 (24×7 Free — EMT onboard)' },
        { label: 'Maternal Pickup/Drop', value: 'Dial 102 (Amma Vodi Free Transport)' },
        { label: 'Health Advice / Info', value: 'Dial 104 (24×7 Medical Helpline)' },
        { label: 'Service Charge', value: '₹0 (Do NOT pay any driver/EMT)' }
      ],
      te: [
        { label: 'అత్యవసర అంబులెన్స్', value: '108 డయల్ చేయండి (24×7 ఉచితం)' },
        { label: 'గర్భిణీల రవాణా', value: '102 అమ్మ ఒడి (ఉచిత పికప్ & డ్రాప్)' },
        { label: 'వైద్య సలహా', value: '104 (24×7 ఆరోగ్య హెల్ప్‌లైన్)' },
        { label: 'సేవా ఛార్జీ', value: '₹0 (ఎవరికీ ఒక్క రూపాయి ఇవ్వొద్దు)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Toll-Free Number', 'When to Call', 'What Arrives / Support'],
        te: ['టోల్-ఫ్రీ నంబర్', 'ఎప్పుడు కాల్ చేయాలి', 'అందే సేవ / సదుపాయం']
      },
      rows: {
        en: [
          ['108 Emergency', 'Road accident, chest pain, stroke, snakebite, burns, emergency labour', 'GPS-tracked ALS/BLS ambulance with oxygen, defibrillator & EMT'],
          ['102 Amma Vodi', 'Scheduled ANC checkups, hospital delivery drop & post-delivery drop home', 'Free doorstep pickup & drop to nearest Govt Maternity Hospital'],
          ['104 Health Helpline', 'Fever/symptom advice, mental health counselling, govt clinic complaints', '24×7 free doctor/counsellor call + grievance logging'],
          ['112 Unified SOS', 'Combined police + fire + medical emergency on highways', 'Single-call dispatch linked to 108 & Police patrol']
        ],
        te: [
          ['108 అత్యవసర సేవ', 'రోడ్డు ప్రమాదం, గుండెపోటు, పక్షవాతం, పాముకాటు, కాలిన గాయాలు, పురిటినొప్పులు', 'ఆక్సిజన్, డీఫిబ్రిలేటర్ & EMT తో GPS అంబులెన్స్'],
          ['102 అమ్మ ఒడి', 'గర్భిణీల నెలవారీ చెకప్, ప్రసవం & ప్రసవం తర్వాత ఇంటికి దించడం', 'ప్రభుత్వ ప్రసూతి ఆసుపత్రికి ఉచిత పికప్ & డ్రాప్'],
          ['104 ఆరోగ్య హెల్ప్‌లైన్', 'వైద్య సలహాలు, మానసిక కౌన్సెలింగ్ & ఆసుపత్రి ఫిర్యాదులు', '24×7 ఉచిత డాక్టర్ సలహా & ఫిర్యాదు నమోదు'],
          ['112 ఏకీకృత SOS', 'హైవేలపై పోలీసు + ఫైర్ + వైద్య అత్యవసర పరిస్థితి', 'ఒకే కాల్‌తో 108 & పోలీసు వాహనాల పంపిణీ']
        ]
      }
    },
    eligibility: {
      en: [
        '108 Emergency Response (Universal): Completely free for ANY person anywhere in Telangana—road accident victims (including Good Samaritans calling for strangers), cardiac/stroke patients, snakebite/poisoning victims, and emergency obstetric cases.',
        'Golden-Hour Good Samaritan Protection: Under the Motor Vehicles Act, any bystander who calls 108 or takes an accident victim to a hospital cannot be forced to disclose identity, pay hospital deposits, or be harassed by police.',
        '102 Amma Vodi Maternal Fleet: Free scheduled transport for pregnant women registered at Anganwadi/PHC/Government Hospitals for antenatal checkups, safe institutional delivery, and dropping mother + newborn safely back home after discharge.',
        '104 Medical Advice & Grievance Desk: Provides free doctor advice in Telugu/English/Urdu and logs complaints if any government hospital or 108/102 staff demands money.'
      ],
      te: [
        '108 అత్యవసర సేవ (అందరికీ ఉచితం): తెలంగాణలో ఎక్కడైనా రోడ్డు ప్రమాదాలు, గుండెపోటు, పక్షవాతం, పాముకాటు లేదా పురిటినొప్పులకు ఎవరైనా ఉచితంగా 108 పిలవవచ్చు.',
        'గుడ్ సమారిటన్ (సహాయకుల) రక్షణ: ప్రమాద బాధితులకు 108 పిలిచినా లేదా ఆసుపత్రికి తరలించినా సహాయం చేసిన వారిని పోలీసులు వేధించరాదు, ఆసుపత్రి డిపాజిట్ అడగరాదు.',
        '102 అమ్మ ఒడి సేవ: ప్రభుత్వ ఆసుపత్రులు / PHC లలో నమోదైన గర్భిణీలకు చెకప్‌లు, ప్రసవం మరియు డిశ్చార్జ్ తర్వాత తల్లీబిడ్డను సురక్షితంగా ఇంటికి చేర్చడం పూర్తిగా ఉచితం.',
        '104 హెల్ప్‌లైన్: 24×7 తెలుగు/ఇంగ్లీష్/ఉర్దూలో వైద్య సలహా మరియు ప్రభుత్వ ఆసుపత్రి లేదా అంబులెన్స్ సిబ్బంది డబ్బులు అడిగితే ఫిర్యాదు నమోదు.'
      ]
    },
    steps: {
      en: [
        'For sudden medical emergencies, dial 108 immediately from any mobile (works even without SIM balance) and calmly state the exact landmark, mandal/area, nature of emergency, and number of injured.',
        'Stay on the line until the dispatcher confirms ambulance assignment; keep the caller’s phone line free so the 108 driver/EMT can confirm your location.',
        'For scheduled pregnancy checkups or post-delivery discharge home, dial 102 a day in advance (or via your ASHA/ANM worker) with your Mother & Child Protection (MCP) card number.',
        'For emergency cashless admission upon reaching an empanelled hospital, check hospital coverage on Rajiv Aarogyasri (rajivaarogyasri.telangana.gov.in/ASRI2.0/).'
      ],
      te: [
        'అత్యవసర పరిస్థితిలో వెంటనే 108 డయల్ చేసి (బ్యాలెన్స్ లేకపోయినా కాల్ అవుతుంది) ఖచ్చితమైన ల్యాండ్‌మార్క్, ప్రాంతం & రోగి పరిస్థితి స్పష్టంగా చెప్పండి.',
        'అంబులెన్స్ కేటాయింపు నిర్ధారణ అయ్యేవరకు లైన్‌లో ఉండండి మరియు డ్రైవర్/EMT కాల్ కోసం మీ ఫోన్ అందుబాటులో ఉంచండి.',
        'గర్భిణీల చెకప్ లేదా ప్రసవం తర్వాత ఇంటికి వెళ్లడానికి ఒకరోజు ముందే 102 కు కాల్ చేసి (లేదా ASHA/ANM ద్వారా) మీ MCP కార్డు వివరాలు ఇవ్వండి.',
        'నగదు రహిత అత్యవసర చికిత్స ఆసుపత్రుల కోసం rajivaarogyasri.telangana.gov.in/ASRI2.0/ తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'Both 108 and 102 are 100% government-funded—never pay cash tips or fuel money to ambulance staff. If anyone demands money, note the vehicle number and report it immediately on 104.',
      te: '108 మరియు 102 సేవలు 100% ఉచితం—డీజిల్ లేదా టిప్స్ పేరుతో ఎవరికీ డబ్బు ఇవ్వొద్దు. ఎవరైనా అడిగితే వాహనం నంబర్ నోట్ చేసి 104 కు ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'Rajiv Aarogyasri ASRI 2.0 — Empanelled Hospitals', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' },
      { label: 'e-RaktKosh — Emergency Blood Bank Stock Finder', url: 'https://eraktkosh.mohfw.gov.in' }
    ],
    related: ['basti-palle-dawakhanas-diagnostics', 'blood-banks-eraktkosh', 'rajiv-aarogyasri']
  },

  {
    id: 'blood-banks-eraktkosh',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, CMRF, Clinics & Employee Health', te: 'నగదు రహిత వైద్యం, CMRF, దవాఖానాలు & EHS' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Finding Live Blood & Platelet Stock in Telangana (e-RaktKosh)',
      te: 'తెలంగాణలో లైవ్ బ్లడ్ & ప్లేట్‌లెట్ స్టాక్ తనిఖీ (e-RaktKosh)'
    },
    summary: {
      en: 'Check live unit-by-unit blood, PRBC, plasma, and platelet stock across Telangana Government, Red Cross, and licensed blood banks on e-RaktKosh. Know NBTC processing fee caps and your rights against overcharging.',
      te: 'తెలంగాణ ప్రభుత్వ, రెడ్ క్రాస్ & గుర్తింపు పొందిన బ్లడ్ బ్యాంకుల్లో ఏ బ్లడ్ గ్రూప్, ప్లేట్‌లెట్లు ఎన్ని యూనిట్లు ఉన్నాయో e-RaktKosh లో లైవ్‌గా చూడండి. NBTC అధికారిక ఫీజు పరిమితులు & రక్తదాతల హక్కులను తెలుసుకోండి.'
    },
    facts: {
      en: [
        { label: 'Live Stock Portal', value: 'eraktkosh.mohfw.gov.in' },
        { label: 'Govt Hospital Patient', value: '₹0 (100% Free for Govt inpatients)' },
        { label: 'Govt Bank Cap (Pvt)', value: '₹1,100 Whole Blood/PRBC · ₹300 RDP' },
        { label: 'Private Bank NBTC Cap', value: '₹1,550 Whole/PRBC · ₹400 RDP' }
      ],
      te: [
        { label: 'లైవ్ స్టాక్ పోర్టల్', value: 'eraktkosh.mohfw.gov.in' },
        { label: 'ప్రభుత్వ ఆసుపత్రి రోగులు', value: '₹0 (పూర్తిగా ఉచితం)' },
        { label: 'ప్రభుత్వ బ్యాంక్ ఫీజు పరిమితి', value: '₹1,100 రక్తం/PRBC · ₹300 ప్లేట్‌లెట్' },
        { label: 'ప్రైవేట్ బ్యాంక్ NBTC పరిమితి', value: '₹1,550 రక్తం/PRBC · ₹400 ప్లేట్‌లెట్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Blood Component (Per Unit)', 'Govt / Red Cross Cap', 'Private Licensed Blood Bank Cap'],
        te: ['రక్త విభాగం (యూనిట్‌కు)', 'ప్రభుత్వ / రెడ్ క్రాస్ పరిమితి', 'ప్రైవేట్ బ్లడ్ బ్యాంక్ NBTC పరిమితి']
      },
      rows: {
        en: [
          ['Whole Blood / Packed RBC (PRBC)', '₹0 (Govt patient) / ₹1,100 (Pvt)', '₹1,550 max (standard ELISA testing)'],
          ['Random Donor Platelets (RDP)', '₹0 (Govt patient) / ₹300 (Pvt)', '₹400 max per unit'],
          ['Fresh Frozen Plasma (FFP)', '₹0 (Govt patient) / ₹300 (Pvt)', '₹400 max per unit'],
          ['Single Donor Platelets (SDP / Apheresis)', 'Subsidised at Govt/Red Cross hubs', '₹11,000 max (includes apheresis kit)']
        ],
        te: [
          ['హోల్ బ్లడ్ / ప్యాక్డ్ RBC (PRBC)', '₹0 (ప్రభుత్వ రోగి) / ₹1,100 (ప్రైవేట్)', 'గరిష్టంగా ₹1,550 (ప్రామాణిక ELISA పరీక్షతో)'],
          ['ప్లేట్‌లెట్స్ (RDP)', '₹0 (ప్రభుత్వ రోగి) / ₹300 (ప్రైవేట్)', 'యూనిట్‌కు గరిష్టంగా ₹400'],
          ['ఫ్రెష్ ఫ్రోజెన్ ప్లాస్మా (FFP)', '₹0 (ప్రభుత్వ రోగి) / ₹300 (ప్రైవేట్)', 'యూనిట్‌కు గరిష్టంగా ₹400'],
          ['సింగిల్ డోనర్ ప్లేట్‌లెట్స్ (SDP)', 'ప్రభుత్వ / రెడ్ క్రాస్‌లో రాయితీ', 'గరిష్టంగా ₹11,000 (అఫెరెసిస్ కిట్‌తో)']
        ]
      }
    },
    eligibility: {
      en: [
        'Free Blood for Govt Hospital & Thalassemia Patients: Telangana Government Hospital inpatients (Osmania, Gandhi, NIMS, District/Area Hospitals) and registered Thalassemia, Sickle Cell, and Haemophilia patients receive blood components free.',
        'Statutory Processing Fee Ceiling (NBTC Guidelines): Blood cannot be "sold"—blood banks may only charge notified testing/processing fees (plus optional NAT/leucoreduction charges only if prescribed by the doctor and itemised on the bill).',
        'No Forced Replacement Coercion: Under National Blood Policy, licensed blood banks (especially Government & Red Cross banks) cannot turn away a critical emergency patient solely because the family has no immediate replacement donor when stock is available.',
        'Voluntary Donor Card Rights: Anyone aged 18–65 (weight ≥ 45 kg, Hb ≥ 12.5 g/dL) who donates voluntarily at a Telangana Government or Red Cross blood bank receives a Donor Credit Card redeemable for family members.'
      ],
      te: [
        'ప్రభుత్వ రోగులు & తలసేమియా బాధితులకు ఉచితం: తెలంగాణ ప్రభుత్వ ఆసుపత్రుల్లోని రోగులకు మరియు తలసేమియా, సికిల్ సెల్ & హిమోఫీలియా బాధితులకు రక్తం/ప్లేట్‌లెట్లు ఉచితంగా అందాలి.',
        'చట్టబద్ధ ఫీజు పరిమితులు (NBTC): రక్తాన్ని అమ్మడం నేరం—బ్లడ్ బ్యాంకులు కేవలం ప్రభుత్వం నిర్ణయించిన పరీక్ష/ప్రాసెసింగ్ ఛార్జీలు మాత్రమే (బిల్లుతో) వసూలు చేయాలి.',
        'బలవంతపు రీప్లేస్‌మెంట్ నిషేధం: అత్యవసర పరిస్థితిలో స్టాక్ అందుబాటులో ఉన్నప్పుడు రీప్లేస్‌మెంట్ డోనర్ లేరనే కారణంతో రోగికి రక్తం నిరాకరించకూడదు.',
        'రక్తదాత హక్కులు: 18–65 ఏళ్ల ఆరోగ్యవంతులు ప్రభుత్వ లేదా రెడ్ క్రాస్‌లో స్వచ్ఛందంగా రక్తదానం చేస్తే కుటుంబ సభ్యులకు ఉపయోగపడే డోనర్ క్రెడిట్ కార్డు లభిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Open e-RaktKosh (eraktkosh.mohfw.gov.in) → click “Blood Availability Search” → select State: Telangana, your District, exact Blood Group (e.g., O-ve, B+ve), and Component (Whole Blood, PRBC, RDP, SDP, or FFP).',
        'Note the live unit count, last-updated timestamp, and phone number of the nearest Government (e.g., Gandhi, Osmania, NIMS, District Hospital) or Indian Red Cross blood bank.',
        'Call the blood bank first to confirm active cross-match stock, then carry the doctor’s signed Blood Requisition Form AND a sealed patient blood sample tube (EDTA + plain vial) for cross-matching.',
        'Always demand an itemised official receipt; if any blood bank overcharges beyond NBTC caps or forces paid brokers, report to Telangana Drugs Control Administration (DCA) and 104.'
      ],
      te: [
        'eraktkosh.mohfw.gov.in తెరిచి “Blood Availability Search” లో తెలంగాణ రాష్ట్రం, మీ జిల్లా, బ్లడ్ గ్రూప్ & అవసరమైన విభాగం (PRBC/ప్లేట్‌లెట్స్/ప్లాస్మా) ఎంచుకోండి.',
        'సమీప ప్రభుత్వ (గాంధీ, ఉస్మానియా, నిమ్స్, జిల్లా ఆసుపత్రి) లేదా రెడ్ క్రాస్ బ్లడ్ బ్యాంకులో అందుబాటులో ఉన్న యూనిట్ల సంఖ్య & ఫోన్ నంబర్ చూడండి.',
        'ముందుగా ఫోన్ చేసి స్టాక్ నిర్ధారించుకుని, డాక్టర్ రాసిన బ్లడ్ రిక్విజిషన్ ఫారం & రోగి రక్త నమూనా (క్రాస్-మ్యాచింగ్ కోసం) తీసుకెళ్లండి.',
        'ఖచ్చితంగా అధికారిక రసీదు తీసుకోండి—ఎవరైనా అధిక ఫీజులు అడిగితే 104 లేదా డ్రగ్స్ కంట్రోల్ (DCA) కు ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Check the “Last Updated” timestamp on e-RaktKosh and call the blood bank before travelling—always transport issued blood units in an insulated icebox/cool-pack straight to the hospital ward.',
      te: 'e-RaktKosh లో “Last Updated” సమయం చూసి, బ్లడ్ బ్యాంకుకు ఫోన్ చేశాకే బయలుదేరండి—తీసుకున్న రక్తాన్ని తప్పనిసరిగా కూల్-బాక్స్‌లో ఆసుపత్రికి తరలించాలి.'
    },
    officialLinks: [
      { label: 'e-RaktKosh — Live Telangana Blood & Platelet Stock', url: 'https://eraktkosh.mohfw.gov.in' },
      { label: 'Rajiv Aarogyasri ASRI 2.0 Hospital Portal', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' }
    ],
    related: ['emergency-108-102-ambulances', 'basti-palle-dawakhanas-diagnostics', 'drug-quality-dca']
  },

  {
    id: 'employees-health-scheme-nehs',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, CMRF, Clinics & Employee Health', te: 'నగదు రహిత వైద్యం, CMRF, దవాఖానాలు & EHS' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Employees Health Scheme (NEHS) & Journalists Health Scheme (JHS)',
      te: 'ఉద్యోగుల ఆరోగ్య పథకం (NEHS) & జర్నలిస్ట్ హెల్త్ స్కీమ్ (JHS)'
    },
    summary: {
      en: 'Telangana State employees, pensioners (NEHS), and accredited journalists (JHS) get cashless inpatient and chronic outpatient care at network hospitals. Download your digital health card, add dependents, and search empanelled hospitals online.',
      te: 'తెలంగాణ ప్రభుత్వ ఉద్యోగులు, పెన్షనర్లు (NEHS) & గుర్తింపు పొందిన జర్నలిస్టులు (JHS) నెట్‌వర్క్ ఆసుపత్రుల్లో నగదు రహిత వైద్యం పొందవచ్చు. డిజిటల్ హెల్త్ కార్డు డౌన్‌లోడ్, కుటుంబ సభ్యుల నమోదు & ఆసుపత్రుల జాబితాను ఆన్‌లైన్‌లో తనిఖీ చేయండి.'
    },
    facts: {
      en: [
        { label: 'Employees Portal', value: 'nehs.telangana.gov.in' },
        { label: 'Journalists Portal', value: 'jhs.telangana.gov.in' },
        { label: 'Coverage Mode', value: 'Cashless IP + Chronic OP Therapies' },
        { label: 'Administering Trust', value: 'Aarogyasri Health Care Trust (AHCT)' }
      ],
      te: [
        { label: 'ఉద్యోగుల పోర్టల్', value: 'nehs.telangana.gov.in' },
        { label: 'జర్నలిస్టుల పోర్టల్', value: 'jhs.telangana.gov.in' },
        { label: 'చికిత్స విధానం', value: 'నగదు రహిత ఇన్‌పేషెంట్ + దీర్ఘకాలిక OP' },
        { label: 'నిర్వహణ సంస్థ', value: 'ఆరోగ్యశ్రీ హెల్త్ కేర్ ట్రస్ట్ (AHCT)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Scheme / Beneficiary Group', 'Who Is Covered', 'Official Login & Verification'],
        te: ['పథకం / లబ్ధిదారుల వర్గం', 'ఎవరు అర్హులు', 'అధికారిక లాగిన్ & ధృవీకరణ']
      },
      rows: {
        en: [
          ['NEHS (Serving State Employees)', 'Employee, spouse, dependent parents & children (up to age 25)', 'nehs.telangana.gov.in via Employee ID + DDO approval'],
          ['NEHS (Retired & Family Pensioners)', 'Service/family pensioners & eligible dependents', 'nehs.telangana.gov.in via PPO Number + STO/Treasury'],
          ['JHS (Accredited Journalists)', 'I&PR state-accredited working journalists & dependents', 'jhs.telangana.gov.in via Accreditation Card ID'],
          ['Emergency Non-Network Reimbursement', 'Life-threatening emergencies if cashless unavailable', 'Medical reimbursement claim via DDO / Treasury / AHCT']
        ],
        te: [
          ['NEHS (ప్రభుత్వ ఉద్యోగులు)', 'ఉద్యోగి, జీవిత భాగస్వామి, ఆధారిత తల్లిదండ్రులు & పిల్లలు', 'Employee ID + DDO ఆమోదంతో nehs.telangana.gov.in'],
          ['NEHS (పెన్షనర్లు & ఫ్యామిలీ పెన్షనర్లు)', 'పదవీ విరమణ ఉద్యోగులు & అర్హులైన ఆధారితులు', 'PPO నంబర్ + ట్రెజరీ ద్వారా nehs.telangana.gov.in'],
          ['JHS (గుర్తింపు పొందిన జర్నలిస్టులు)', 'I&PR అక్రిడిటేషన్ కార్డు ఉన్న జర్నలిస్టులు & కుటుంబం', 'అక్రిడిటేషన్ ID తో jhs.telangana.gov.in'],
          ['అత్యవసర రీయింబర్స్‌మెంట్', 'నగదు రహిత సౌకర్యం లేని అత్యవసర చికిత్సలు', 'DDO / ట్రెజరీ / AHCT ద్వారా మెడికల్ రీయింబర్స్‌మెంట్']
        ]
      }
    },
    eligibility: {
      en: [
        'NEHS Beneficiaries: All regular Telangana State Government employees, retired state pensioners, family pensioners, and their legally dependent family members (spouse, wholly dependent parents, and dependent children as per state service rules).',
        'Journalists Health Scheme (JHS): Covers working journalists holding valid Telangana Information & Public Relations (I&PR) Department accreditation cards and their registered family dependents.',
        'Cashless Packages & Chronic OP: Covers notified surgical/medical inpatient procedures, ICU, diagnostics, and chronic outpatient therapies (such as dialysis, chemotherapy, and post-transplant care) at empanelled network hospitals.',
        'DDO / STO Verification Mandatory: New dependent additions (newborn child, newlywed spouse) or Aadhaar corrections must be approved online by your Drawing & Disbursing Officer (DDO) or Sub-Treasury Officer (STO) to activate the digital card.'
      ],
      te: [
        'NEHS అర్హులు: తెలంగాణ రాష్ట్ర ప్రభుత్వ రెగ్యులర్ ఉద్యోగులు, పెన్షనర్లు, ఫ్యామిలీ పెన్షనర్లు మరియు వారి ఆధారిత కుటుంబ సభ్యులు (భార్య/భర్త, ఆధారిత తల్లిదండ్రులు & పిల్లలు).',
        'జర్నలిస్ట్ హెల్త్ స్కీమ్ (JHS): తెలంగాణ I&PR శాఖ అక్రిడిటేషన్ కార్డు ఉన్న వర్కింగ్ జర్నలిస్టులు మరియు వారి కుటుంబ సభ్యులు అర్హులు.',
        'నగదు రహిత ప్యాకేజీలు: నెట్‌వర్క్ ఆసుపత్రుల్లో శస్త్రచికిత్సలు, ICU, డయాగ్నస్టిక్స్ మరియు డయాలసిస్/కీమోథెరపీ వంటి దీర్ఘకాలిక OP చికిత్సలు నగదు రహితంగా అందుతాయి.',
        'DDO / STO ఆమోదం తప్పనిసరి: కొత్తగా కుటుంబ సభ్యులను (నవజాత శిశువు/వివాహం) చేర్చాలంటే మీ DDO లేదా ట్రెజరీ అధికారి ఆన్‌లైన్ ఆమోదం అవసరం.'
      ]
    },
    steps: {
      en: [
        'Visit nehs.telangana.gov.in (for employees/pensioners) or jhs.telangana.gov.in (for journalists) and sign in with your Employee ID / PPO Number / Accreditation ID and registered mobile OTP.',
        'Verify every dependent’s name, Aadhaar eKYC, and photo; if any family member is missing, submit an online “Add Dependent” request to your DDO/STO.',
        'Download and print your digital NEHS / JHS Health Card PDF and check the live “Empanelled Hospitals” list by district and specialty before admission.',
        'At the network hospital, approach the dedicated Aarogyasri / EHS Arogyamitra desk with your Health Card and Aadhaar for cashless pre-authorisation (call 104 if an empanelled hospital wrongly refuses cashless admission).'
      ],
      te: [
        'nehs.telangana.gov.in (ఉద్యోగులు/పెన్షనర్లు) లేదా jhs.telangana.gov.in (జర్నలిస్టులు) లో మీ Employee ID / PPO / అక్రిడిటేషన్ ID & OTP తో లాగిన్ అవ్వండి.',
        'కుటుంబ సభ్యుల పేర్లు, ఆధార్ & ఫోటోలు సరిచూసుకుని, కొత్త సభ్యులను చేర్చాలంటే DDO/STO కు ఆన్‌లైన్ అభ్యర్థన పంపండి.',
        'డిజిటల్ NEHS / JHS హెల్త్ కార్డు PDF డౌన్‌లోడ్ చేసుకుని, మీ జిల్లాలోని “Empanelled Hospitals” జాబితాను తనిఖీ చేయండి.',
        'నెట్‌వర్క్ ఆసుపత్రిలోని ఆరోగ్యమిత్ర (EHS) డెస్క్ వద్ద కార్డు & ఆధార్ చూపి నగదు రహిత ప్రీ-ఆథరైజేషన్ పొందండి (నిరాకరిస్తే 104 కు ఫిర్యాదు చేయండి).'
      ]
    },
    tips: {
      en: 'Download your updated NEHS/JHS card and verify Aadhaar eKYC BEFORE a medical emergency—pending DDO/STO approvals take several days and cannot be cleared instantaneously during midnight ICU admissions.',
      te: 'అత్యవసర పరిస్థితి రాకముందే మీ NEHS/JHS కార్డు & కుటుంబ సభ్యుల ఆధార్ eKYC అప్‌డేట్ చేసి డౌన్‌లోడ్ చేసుకోండి—DDO/STO ఆమోదానికి కొన్ని రోజులు పడుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana New Employees Health Scheme (NEHS)', url: 'https://nehs.telangana.gov.in/' },
      { label: 'Telangana Journalists Health Scheme (JHS)', url: 'https://jhs.telangana.gov.in' },
      { label: 'Aarogyasri Health Care Trust (ASRI 2.0)', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' }
    ],
    related: ['pensioner-digital-life-certificate', 'rajiv-aarogyasri', 'cm-relief-fund-cmrf']
  },

  {
    id: 'pensioner-digital-life-certificate',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, CMRF, Clinics & Employee Health', te: 'నగదు రహిత వైద్యం, CMRF, దవాఖానాలు & EHS' },
    deptId: 'finance',
    officeType: 'meeseva',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Pensioner Digital Life Certificate (Jeevan Pramaan / T-App Folio & IFMIS)',
      te: 'పెన్షనర్ డిజిటల్ లైఫ్ సర్టిఫికెట్ (జీవన్ ప్రమాణ్ / T-App ఫోలియో & IFMIS)'
    },
    summary: {
      en: 'Submit your annual November Life Certificate from home in 2 minutes using Aadhaar FaceRD on Jeevan Pramaan or T-App Folio—no bank or Treasury queue needed. Telangana pensioners can also download monthly pension slips on IFMIS.',
      te: 'బ్యాంకు లేదా ట్రెజరీ క్యూలో నిలబడకుండానే ఇంట్లో నుండే 2 నిమిషాల్లో AadhaarFaceRD ద్వారా జీవన్ ప్రమాణ్ లేదా T-App ఫోలియోలో వార్షిక లైఫ్ సర్టిఫికెట్ సమర్పించండి. తెలంగాణ పెన్షనర్లు IFMIS లో నెలవారీ పెన్షన్ స్లిప్లు కూడా డౌన్‌లోడ్ చేసుకోవచ్చు.'
    },
    facts: {
      en: [
        { label: 'Submission Window', value: 'Nov 1–30 (Oct 1 for Age 80+)' },
        { label: 'From-Home Method', value: 'Jeevan Pramaan + AadhaarFaceRD' },
        { label: 'Doorstep Option', value: 'IPPB Postman Biometric (₹70)' },
        { label: 'Pension Slips / PPO', value: 'ifmis.telangana.gov.in' }
      ],
      te: [
        { label: 'సమర్పణ గడువు', value: 'నవంబర్ 1–30 (80+ ఏళ్లకు అక్టోబర్ 1 నుండి)' },
        { label: 'ఇంట్లో నుండే విధానం', value: 'జీవన్ ప్రమాణ్ + AadhaarFaceRD' },
        { label: 'ఇంటి వద్ద సేవ', value: 'IPPB పోస్ట్‌మ్యాన్ బయోమెట్రిక్ (₹70)' },
        { label: 'పెన్షన్ స్లిప్లు / PPO', value: 'ifmis.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Submission Channel', 'Service Fee', 'Best For'],
        te: ['సమర్పణ మార్గం', 'సేవా ఫీజు', 'ఎవరికి ఉత్తమం']
      },
      rows: {
        en: [
          ['Jeevan Pramaan App + AadhaarFaceRD', '₹0 (100% Free)', 'Any pensioner with Android/iPhone smartphone at home'],
          ['Telangana T-App Folio / MeeSeva', '₹0 (App) / ₹62 (MeeSeva)', 'Telangana State Government service & family pensioners'],
          ['India Post (IPPB) Doorstep Postman', '₹70 doorstep fee', 'Bedridden, elderly (80+), or pensioners without smartphones'],
          ['Pension Disbursing Bank / STO Treasury', '₹0 (Free)', 'If Aadhaar-PPO seeding needs manual first-time correction']
        ],
        te: [
          ['జీవన్ ప్రమాణ్ యాప్ + AadhaarFaceRD', '₹0 (పూర్తిగా ఉచితం)', 'స్మార్ట్‌ఫోన్ ఉన్న ప్రతి పెన్షనర్ ఇంట్లో నుండే చేసుకోవచ్చు'],
          ['తెలంగాణ T-App ఫోలియో / మీసేవ', '₹0 (యాప్) / ₹62 (మీసేవ)', 'తెలంగాణ రాష్ట్ర ప్రభుత్వ & ఫ్యామిలీ పెన్షనర్లు'],
          ['ఇండియా పోస్ట్ (IPPB) పోస్ట్‌మ్యాన్ సేవ', '₹70 ఇంటి వద్ద సేవా ఫీజు', 'నడవలేని వృద్ధులు (80+) లేదా స్మార్ట్‌ఫోన్ లేనివారు'],
          ['బ్యాంకు / సబ్-ట్రెజరీ కార్యాలయం', '₹0 (ఉచితం)', 'ఆధార్–PPO లింకింగ్ మొదటిసారి సరిదిద్దుకోవడానికి']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Annual Verification: State service/family, Central/Defence (SPARSH), and EPFO pensioners must submit a Life Certificate annually (Nov 1–30; age 80+ from Oct 1) to avoid pension stoppage.',
        'Zero Fingerprint Issue with FaceRD: Elderly pensioners whose fingerprints have faded no longer need biometric fingerprint scanners—Aadhaar FaceRD verifies live blinking through a regular phone camera.',
        'IFMIS Pensioner Dashboard: Telangana State pensioners can log into ifmis.telangana.gov.in to download monthly pension payslips, annual Form-16 tax statements, and verify Life Certificate acceptance status.'
      ],
      te: [
        'వార్షిక ధృవీకరణ తప్పనిసరి: తెలంగాణ రాష్ట్ర ప్రభుత్వ, కేంద్ర, డిఫెన్స్ & EPFO పెన్షనర్లందరూ పెన్షన్ ఆగకుండా ప్రతి ఏటా నవంబర్ 1–30 మధ్య (80+ వృద్ధులు అక్టోబర్ 1 నుండి) లైఫ్ సర్టిఫికెట్ సమర్పించాలి.',
        'వేలిముద్రల సమస్య లేకుండా ఫేస్ స్కాన్: వయస్సు వల్ల వేలిముద్రలు పడని వృద్ధులు AadhaarFaceRD ఫేస్ స్కాన్ ద్వారా ఫోన్ కెమెరాతోనే సులభంగా పూర్తి చేయవచ్చు.',
        'IFMIS పెన్షనర్ పోర్టల్: తెలంగాణ పెన్షనర్లు ifmis.telangana.gov.in లో నెలవారీ పెన్షన్ స్లిప్లు, ఫారం-16 మరియు లైఫ్ సర్టిఫికెట్ ఆమోద స్థితి చూసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Install BOTH official apps on any family member’s smartphone: “AadhaarFaceRD” (by UIDAI) and “Jeevan Pramaan” (from jeevanpramaan.gov.in) — or use Telangana’s T-App Folio.',
        'Complete one-time operator setup (can be the pensioner or a family member) with Aadhaar + OTP, then enter the Pensioner’s Aadhaar, Mobile Number, PPO Number, Sanctioning Authority (e.g., State Govt Telangana), and Bank Account.',
        'Hold the phone in bright natural light at eye level and blink when prompted for Face Authentication; immediately note the generated Pramaan ID and confirmation SMS.',
        'Log into Telangana IFMIS (ifmis.telangana.gov.in) after 24–48 hours to confirm your Life Certificate status is marked “Accepted” and download your monthly pension payslip.'
      ],
      te: [
        'కుటుంబ సభ్యుల ఫోన్‌లో “AadhaarFaceRD” మరియు “Jeevan Pramaan” (jeevanpramaan.gov.in) — లేదా తెలంగాణ T-App ఫోలియో యాప్ ఇన్‌స్టాల్ చేయండి.',
        'పెన్షనర్ ఆధార్, మొబైల్ నంబర్, PPO నంబర్, మంజూరు శాఖ (తెలంగాణ ప్రభుత్వం) & బ్యాంకు ఖాతా వివరాలు నమోదు చేయండి.',
        'మంచి వెలుతురులో ఫోన్ కెమెరా వైపు చూస్తూ కనురెప్పలు ఆర్పి ఫేస్ స్కాన్ పూర్తి చేయండి—వెంటనే వచ్చే Pramaan ID & SMS భద్రపరచండి.',
        '24–48 గంటల తర్వాత ifmis.telangana.gov.in లో మీ లైఫ్ సర్టిఫికెట్ ఆమోదం & నెలవారీ పెన్షన్ స్లిప్ తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'Wait for the SMS saying “Life Certificate ACCEPTED by Pension Disbursing Agency”—a generated Pramaan ID alone is NOT enough if you selected the wrong Treasury/Bank Agency name!',
      te: 'కేవలం Pramaan ID రావడమే కాదు—మీ ట్రెజరీ/బ్యాంకు నుండి “Life Certificate Accepted” అనే SMS వచ్చిందో లేదో తప్పక సరిచూసుకోండి.'
    },
    officialLinks: [
      { label: 'Jeevan Pramaan — Official Digital Life Certificate Portal', url: 'https://jeevanpramaan.gov.in/' },
      { label: 'Telangana IFMIS — Pensioners & Treasury Payslips', url: 'https://ifmis.telangana.gov.in' },
      { label: 'Telangana MeeSeva Portal', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['employees-health-scheme-nehs', 'senior-citizen-maintenance-tribunal', 'cheyutha-pension']
  },

  // =========================================================================
  // SOCIAL WELFARE (6 Atomic Guides)
  // =========================================================================
  {
    id: 'nethanna-bima-insurance',
    category: 'social-welfare',
    subcategoryId: 'food-weavers-women',
    subcategory: { en: 'Ration Card, Handlooms & Women Welfare Grants', te: 'రేషన్ కార్డు, చేనేత & మహిళా సంక్షేమ పథకాలు' },
    deptId: 'industries',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Nethanna Bima: ₹5 Lakh Free Weaver Life Insurance (LIC)',
      te: 'నేతన్న బీమా: చేనేత కార్మికులకు ₹5 లక్షల ఉచిత జీవిత బీమా (LIC)'
    },
    summary: {
      en: 'Telangana handloom and powerloom weavers aged 18–59 receive ₹5 Lakh free LIC life insurance covering natural and accidental death. The State Government pays 100% of the premium, with nominee payout targeted within 10 days.',
      te: '18–59 ఏళ్ల తెలంగాణ చేనేత & మరమగ్గాల కార్మికులకు సహజ లేదా ప్రమాద మరణంపై ₹5 లక్షల ఉచిత LIC జీవిత బీమా లభిస్తుంది. 100% ప్రీమియం ప్రభుత్వమే చెల్లిస్తుంది; నామినీ ఖాతాలో 10 రోజుల్లో పరిహారం జమ అవుతుంది.'
    },
    facts: {
      en: [
        { label: 'Life Insurance Cover', value: '₹5,00,000 (Natural or Accidental)' },
        { label: 'Eligible Age Group', value: '18 to 59 Years (Handloom & Powerloom)' },
        { label: 'Weaver Premium', value: '₹0 (100% Paid by State Govt to LIC)' },
        { label: 'Claim Payout Target', value: 'Within 10 days to Nominee Bank A/c' }
      ],
      te: [
        { label: 'జీవిత బీమా కవరేజ్', value: '₹5,00,000 (సహజ లేదా ప్రమాద మరణం)' },
        { label: 'అర్హుల వయస్సు', value: '18 నుండి 59 ఏళ్లు (చేనేత & మరమగ్గాలు)' },
        { label: 'కార్మికుడి ప్రీమియం', value: '₹0 (100% ప్రభుత్వమే LIC కి చెల్లిస్తుంది)' },
        { label: 'క్లెయిమ్ చెల్లింపు లక్ష్యం', value: '10 రోజుల్లో నామినీ బ్యాంకు ఖాతాలో జమ' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Nethanna Bima Feature', 'Official Rule / Benefit', 'Key Requirement'],
        te: ['నేతన్న బీమా అంశం', 'అధికారిక నిబంధన / ప్రయోజనం', 'ముఖ్య షరతు']
      },
      rows: {
        en: [
          ['Death Benefit (Any Cause)', '₹5,00,000 lump sum via LIC of India', 'Covers both natural & accidental death'],
          ['Annual Policy Cycle', 'August 14 to August 13 each year', 'Annual enrolment/renewal before August cutoff'],
          ['Covered Worker Categories', 'Handloom, powerloom & registered allied workers', 'Must hold Weaver ID & geo-tagged loom/society record'],
          ['Claim Filing Fee', '₹0 (Processed by AD Handlooms → LIC)', 'Death Certificate + Aadhaar + Nominee Passbook']
        ],
        te: [
          ['మరణ పరిహారం (ఏ కారణమైనా)', 'LIC ద్వారా ₹5,00,000 ఒకేసారి చెల్లింపు', 'సహజ & ప్రమాదవశాత్తు మరణం రెండింటికీ వర్తిస్తుంది'],
          ['వార్షిక పాలసీ కాలం', 'ప్రతి ఏటా ఆగస్టు 14 నుండి ఆగస్టు 13 వరకు', 'ఆగస్టు గడువుకు ముందే నమోదు/రెన్యువల్ చేసుకోవాలి'],
          ['అర్హులైన కార్మికులు', 'చేనేత, మరమగ్గ & నమోదైన అనుబంధ కార్మికులు', 'వీవర్ ID & జియో-ట్యాగ్ / సహకార సంఘం రికార్డు'],
          ['క్లెయిమ్ దరఖాస్తు ఫీజు', '₹0 (జిల్లా చేనేత అధికారి → LIC)', 'మరణ ధృవపత్రం + ఆధార్ + నామినీ బ్యాంకు పాస్‌బుక్']
        ]
      }
    },
    eligibility: {
      en: [
        'Eligible Weavers (Ages 18–59): Active Telangana handloom weavers, powerloom weavers, and verified ancillary/pre-loom workers (warping, sizing, dyeing) aged between 18 and 59 years.',
        'Zero Worker Cost: On the lines of Rythu Bima, the Telangana Department of Handlooms & Textiles pays the entire group term insurance premium directly to LIC of India—weavers pay ₹0.',
        'Natural & Accidental Death Covered: Nominees receive ₹5,00,000 regardless of whether the death is due to illness, natural causes, or an accident.',
        'Mandatory Nominee Registration: Every enrolled weaver must designate a clear family nominee (spouse/children/parents) with an active Aadhaar-seeded bank account during annual enrolment.'
      ],
      te: [
        'అర్హులైన కార్మికులు (18–59 ఏళ్లు): తెలంగాణలో చురుకుగా పనిచేసే చేనేత, మరమగ్గ & అనుబంధ (వార్పింగ్, డైయింగ్) కార్మికులు అర్హులు.',
        'కార్మికుడికి ఒక్క రూపాయి ఖర్చు లేదు: రైతు బీమా తరహాలోనే 100% ప్రీమియం రాష్ట్ర ప్రభుత్వమే LIC కి చెల్లిస్తుంది.',
        'సహజ & ప్రమాద మరణం రెండింటికీ ₹5 లక్షలు: అనారోగ్యం వల్ల సహజ మరణం సంభవించినా లేదా ప్రమాదం జరిగినా నామినీకి ₹5 లక్షలు అందుతుంది.',
        'నామినీ నమోదు తప్పనిసరి: నమోదు సమయంలోనే కుటుంబ సభ్యుడిని నామినీగా చేర్చి వారి ఆధార్ & బ్యాంకు ఖాతా వివరాలు ఇవ్వాలి.'
      ]
    },
    steps: {
      en: [
        'Enrol before the annual August policy cutoff through your District Assistant Director of Handlooms & Textiles (AD-H&T) or Handloom Cooperative Society with your Aadhaar, Weaver ID, and Nominee Aadhaar + Bank Passbook.',
        'Verify your enrolled policy status and LIC certificate through the District Handlooms Office or Department portal (handtex.telangana.gov.in).',
        'In the unfortunate event of an insured weaver’s death, immediately inform the District AD-H&T office (or cooperative secretary) with the official Death Certificate, deceased’s Aadhaar, and Nominee’s Aadhaar + Bank Passbook.',
        'The AD-H&T uploads the claim electronically to the LIC nodal portal for direct ₹5,00,000 NEFT transfer to the nominee’s bank account (targeted within 10 days).'
      ],
      te: [
        'ప్రతి ఏటా ఆగస్టు గడువుకు ముందే మీ జిల్లా అసిస్టెంట్ డైరెక్టర్ (చేనేత & జౌళి) కార్యాలయం లేదా సహకార సంఘం ద్వారా ఆధార్, వీవర్ ID & నామినీ బ్యాంకు వివరాలతో నమోదు చేసుకోండి.',
        'మీ పాలసీ నమోదు స్థితిని జిల్లా చేనేత కార్యాలయం లేదా handtex.telangana.gov.in ద్వారా నిర్ధారించుకోండి.',
        'బీమా ఉన్న కార్మికుడు మరణిస్తే వెంటనే మరణ ధృవపత్రం, కార్మికుడి ఆధార్ & నామినీ ఆధార్/బ్యాంకు పాస్‌బుక్‌తో జిల్లా AD-H&T కార్యాలయాన్ని సంప్రదించండి.',
        'అధికారులు ఆన్‌లైన్‌లో LIC కి క్లెయిమ్ అప్‌లోడ్ చేసిన 10 రోజుల్లో ₹5,00,000 నేరుగా నామినీ ఖాతాలో జమ అవుతుంది.'
      ]
    },
    tips: {
      en: 'Check that the weaver’s Date of Birth on Aadhaar accurately reflects age 18–59 and that the nominee’s name on their Bank Passbook matches Aadhaar letter-for-letter to prevent LIC payout delays.',
      te: 'కార్మికుడి ఆధార్‌లో పుట్టిన తేదీ (18–59 ఏళ్లు) మరియు నామినీ ఆధార్–బ్యాంకు పాస్‌బుక్ పేర్లు అక్షరం తేడా లేకుండా సరిపోలేలా చూసుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Dept. of Handlooms & Textiles (Nethanna Bima)', url: 'http://handtex.telangana.gov.in/' },
      { label: 'TGSCO — Telangana State Handloom Weavers Cooperative', url: 'https://tgsco.co.in' }
    ],
    related: ['nethanna-bharosa-thrift', 'white-ration-card', 'cheyutha-pension']
  },

  {
    id: 'nethanna-bharosa-thrift',
    category: 'social-welfare',
    subcategoryId: 'food-weavers-women',
    subcategory: { en: 'Ration Card, Handlooms & Women Welfare Grants', te: 'రేషన్ కార్డు, చేనేత & మహిళా సంక్షేమ పథకాలు' },
    deptId: 'industries',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Nethanna Bharosa (₹18,000/Year), Thrift Fund & Yarn Subsidy',
      te: 'నేతన్న భరోసా (ఏటా ₹18,000), పొదుపు నిధి (థ్రిఫ్ట్ ఫండ్) & నూలు సబ్సిడీ'
    },
    summary: {
      en: 'Active Telangana weavers with geo-tagged looms receive ₹18,000/year (₹6,000/year for allied workers) under Nethanna Bharosa. You can also access the 8%+16% Thrift Fund and 40% yarn & dye subsidy via TGSCO.',
      te: 'జియో-ట్యాగ్ మగ్గాలపై పనిచేసే తెలంగాణ నేతన్నలకు ఏటా ₹18,000 (అనుబంధ కార్మికులకు ₹6,000) నేతన్న భరోసా లభిస్తుంది. 8%+16% ప్రభుత్వ వాటా పొదుపు నిధి & TGSCO ద్వారా 40% నూలు/రంగుల సబ్సిడీ కూడా పొందవచ్చు.'
    },
    facts: {
      en: [
        { label: 'Nethanna Bharosa', value: '₹18,000/yr (Weavers) · ₹6,000 (Allied)' },
        { label: 'Thrift Fund Ratio', value: '8% Weaver + 16% Govt Matching (2×)' },
        { label: 'Yarn & Dye Subsidy', value: '40% Subsidy (via TGSCO / NHDC)' },
        { label: 'Verification Mode', value: 'Geo-Tagged Loom / T-Nethanna App' }
      ],
      te: [
        { label: 'నేతన్న భరోసా', value: '₹18,000/సం (నేతన్నలు) · ₹6,000 (అనుబంధ)' },
        { label: 'పొదుపు నిధి (థ్రిఫ్ట్)', value: '8% కార్మికుడు + 16% ప్రభుత్వ వాటా (2×)' },
        { label: 'నూలు & రంగుల సబ్సిడీ', value: '40% సబ్సిడీ (TGSCO / NHDC ద్వారా)' },
        { label: 'ధృవీకరణ విధానం', value: 'జియో-ట్యాగ్ మగ్గం / T-నేతన్న యాప్' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Weaver Livelihood Scheme', 'Financial Benefit', 'Disbursement / Channel'],
        te: ['చేనేత జీవనోపాధి పథకం', 'ఆర్థిక ప్రయోజనం', 'చెల్లింపు / అమలు విధానం']
      },
      rows: {
        en: [
          ['Nethanna Bharosa (Primary Weaver)', '₹18,000 / year (2 × ₹9,000 instalments)', 'Direct DBT to Aadhaar-seeded bank account'],
          ['Nethanna Bharosa (Allied / Pre-Loom)', '₹6,000 / year (2 × ₹3,000 instalments)', 'Warping, winding, sizing & dyeing workers'],
          ['Nethannaku Cheyutha (Thrift Fund)', '8% weaver deposit + 16% Govt matching', 'Locked RD savings account (withdrawable at maturity/need)'],
          ['Chenetha Mithra Yarn & Dye Subsidy', '40% input subsidy on hank yarn, dyes & chemicals', 'Passbook credit via TGSCO / District Handlooms']
        ],
        te: [
          ['నేతన్న భరోసా (ప్రధాన నేత కార్మికుడు)', 'ఏటా ₹18,000 (2 × ₹9,000 విడతలు)', 'ఆధార్ లింక్ బ్యాంకు ఖాతాకు నేరుగా DBT'],
          ['నేతన్న భరోసా (అనుబంధ కార్మికులు)', 'ఏటా ₹6,000 (2 × ₹3,000 విడతలు)', 'వార్పింగ్, వైండింగ్, సైజింగ్ & డైయింగ్ కార్మికులకు'],
          ['నేతన్నకు చేయూత (పొదుపు నిధి)', '8% కార్మికుడి పొదుపు + 16% ప్రభుత్వ వాటా', 'RD పొదుపు ఖాతా (గడువు ముగిశాక / అత్యవసరానికి)'],
          ['చేనేత మిత్ర నూలు & రంగుల సబ్సిడీ', 'నూలు, రంగులు & రసాయనాలపై 40% సబ్సిడీ', 'TGSCO / జిల్లా చేనేత పాస్‌బుక్ ద్వారా']
        ]
      }
    },
    eligibility: {
      en: [
        'Nethanna Bharosa Criteria: Active Telangana weavers aged 18+ operating a geo-tagged handloom or powerloom (and allied workers deriving ≥ 50% of their livelihood from weaving) verified on the T-Nethanna portal.',
        'Nethannaku Cheyutha Thrift Savings: Registered weavers deposit 8% of monthly wages into a linked Thrift RD account, and the Telangana Government matches 2× (16%) directly into the savings corpus.',
        '40% Yarn & Dye Input Subsidy: Individual weavers and primary handloom cooperative societies holding valid Yarn Passbooks receive 40% subsidy on cotton/silk/wool hank yarn, dyes, and chemicals purchased through TGSCO / NHDC depots.'
      ],
      te: [
        'నేతన్న భరోసా అర్హత: 18 ఏళ్లు నిండి జియో-ట్యాగ్ చేసిన మగ్గంపై పనిచేసే నేతన్నలు మరియు నేత పని నుండే ≥ 50% ఆదాయం పొందే అనుబంధ కార్మికులు అర్హులు.',
        'నేతన్నకు చేయూత పొదుపు పథకం: నమోదైన కార్మికుడు తన వేతనంలో 8% పొదుపు చేస్తే, ప్రభుత్వం రెట్టింపు (16%) వాటాను ఆ పొదుపు ఖాతాలో జమ చేస్తుంది.',
        '40% నూలు & రంగుల సబ్సిడీ: యార్న్ పాస్‌బుక్ ఉన్న వ్యక్తిగత నేతన్నలు మరియు సహకార సంఘాలకు TGSCO / NHDC డిపోల ద్వారా కొనే నూలు & రంగులపై 40% సబ్సిడీ లభిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Contact your District Assistant Director of Handlooms & Textiles (AD-H&T) or Handloom Cooperative Society to complete physical geo-tagging of your loom on the T-Nethanna mobile system.',
        'Submit Aadhaar, Weaver ID card, active NPCI/Aadhaar-seeded Bank Passbook, and cooperative/independent weaver declaration for Nethanna Bharosa.',
        'Open a linked Thrift RD account through your AD-H&T office to activate the 8% + 16% Nethannaku Cheyutha matching contribution.',
        'Apply for a Yarn Passbook via the District Handlooms Office / TGSCO (tgsco.co.in) to claim the 40% hank yarn & dye subsidy.'
      ],
      te: [
        'మీ మగ్గం జియో-ట్యాగింగ్ (T-నేతన్న యాప్‌లో) పూర్తి చేయడానికి జిల్లా AD-H&T కార్యాలయం లేదా సహకార సంఘాన్ని సంప్రదించండి.',
        'నేతన్న భరోసా కోసం ఆధార్, వీవర్ ID మరియు NPCI సీడింగ్ ఉన్న బ్యాంకు పాస్‌బుక్ వివరాలు సమర్పించండి.',
        '8% + 16% ప్రభుత్వ వాటా పొదుపు కోసం జిల్లా చేనేత కార్యాలయం ద్వారా థ్రిఫ్ట్ RD ఖాతా ప్రారంభించండి.',
        '40% నూలు & రంగుల సబ్సిడీ కోసం TGSCO (tgsco.co.in) / జిల్లా కార్యాలయం ద్వారా యార్న్ పాస్‌బుక్ పొందండి.'
      ]
    },
    tips: {
      en: 'Keep your loom’s geo-tagged photo updated whenever you shift workshops and confirm Aadhaar NPCI seeding at your bank—unmapped bank accounts are the top reason Nethanna Bharosa DBT credits fail.',
      te: 'మగ్గం స్థలం మారితే వెంటనే జియో-ట్యాగింగ్ అప్‌డేట్ చేయండి మరియు బ్యాంకులో ఆధార్ NPCI సీడింగ్ యాక్టివ్‌గా ఉండేలా చూసుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana Dept. of Handlooms & Textiles', url: 'http://handtex.telangana.gov.in/' },
      { label: 'TGSCO — Yarn Subsidy & Handloom Cooperatives', url: 'https://tgsco.co.in' }
    ],
    related: ['nethanna-bima-insurance', 'white-ration-card', 'indira-mahila-shakti-shg']
  },

  {
    id: 'indira-mahila-shakti-shg',
    category: 'social-welfare',
    subcategoryId: 'food-weavers-women',
    subcategory: { en: 'Ration Card, Handlooms & Women Welfare Grants', te: 'రేషన్ కార్డు, చేనేత & మహిళా సంక్షేమ పథకాలు' },
    deptId: 'prrd',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Indira Mahila Shakti: Interest-Free SHG Loans & Micro-Enterprises (SERP / MEPMA)',
      te: 'ఇందిర మహిళా శక్తి: వడ్డీ లేని SHG రుణాలు & మహిళా వ్యాపారాలు (SERP / MEPMA)'
    },
    summary: {
      en: 'Rural (SERP) and urban (MEPMA) women SHGs in Telangana get collateral-free bank loans at 0% effective interest under Vaddi Leni Runalu. Active members also get ₹10 Lakh accident cover, ₹2 Lakh loan waiver, and enterprise contracts.',
      te: 'తెలంగాణ గ్రామీణ (SERP) & పట్టణ (MEPMA) మహిళా సంఘాలకు వడ్డీ లేని బ్యాంకు రుణాలు (VLR) అందుతాయి. చురుకైన సభ్యులకు ₹10 లక్షల ప్రమాద బీమా, ₹2 లక్షల రుణ మాఫీ & క్యాంటీన్/సోలార్/కుట్టు వ్యాపార అవకాశాలు లభిస్తాయి.'
    },
    facts: {
      en: [
        { label: 'Interest Rate (VLR)', value: '0% Effective (100% Interest Reimbursed)' },
        { label: 'Accident & Loan Cover', value: '₹10L Accident + ₹2L Loan Waiver' },
        { label: 'Rural Nodal Agency', value: 'SERP (serp.telangana.gov.in)' },
        { label: 'Urban Nodal Agency', value: 'MEPMA (efms.serp.telangana.gov.in/MEPMATG/)' }
      ],
      te: [
        { label: 'వడ్డీ రేటు (VLR)', value: '0% (100% వడ్డీ ప్రభుత్వమే చెల్లిస్తుంది)' },
        { label: 'ప్రమాద & రుణ బీమా', value: '₹10 లక్షల ప్రమాద బీమా + ₹2L రుణ మాఫీ' },
        { label: 'గ్రామీణ నోడల్ సంస్థ', value: 'SERP (serp.telangana.gov.in)' },
        { label: 'పట్టణ నోడల్ సంస్థ', value: 'MEPMA (efms.serp.telangana.gov.in/MEPMATG/)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['Indira Mahila Shakti Component', 'Benefit / Loan Limit', 'Nodal Office'],
        te: ['ఇందిర మహిళా శక్తి విభాగం', 'ప్రయోజనం / రుణ పరిమితి', 'నోడల్ కార్యాలయం']
      },
      rows: {
        en: [
          ['SHG Bank Linkage + Vaddi Leni Runalu', 'Up to ₹10L–₹20L per SHG at 0% net interest', 'SERP (Village VO) / MEPMA (Urban TLF)'],
          ['SHG Member Accident & Loan Insurance', '₹10,00,000 accidental death + ₹2,00,000 loan waiver', 'Automatic for active enrolled SHG women'],
          ['Stree Nidhi Quick Micro-Credit', 'Fast-track ₹25k–₹3L livelihood/emergency loans', 'Village Organization (VO) / Slum Federation (SLF)'],
          ['Micro-Enterprise Verticals', 'Mahila Shakti Canteens, Solar Plants, School Uniform Stitching, Paddy Procurement', 'District DRDA (Rural) / Municipal MEPMA (Urban)']
        ],
        te: [
          ['SHG బ్యాంకు లింకేజ్ + వడ్డీ లేని రుణాలు', 'సంఘానికి ₹10L–₹20L వరకు 0% వడ్డీతో రుణం', 'SERP (గ్రామ VO) / MEPMA (పట్టణ TLF)'],
          ['మహిళా సభ్యుల ప్రమాద & రుణ బీమా', '₹10 లక్షల ప్రమాద బీమా + ₹2 లక్షల రుణ మాఫీ', 'చురుకైన SHG మహిళలకు వర్తిస్తుంది'],
          ['స్త్రీ నిధి తక్షణ మైక్రో క్రెడిట్', '₹25 వేల నుండి ₹3 లక్షల వరకు తక్షణ రుణం', 'గ్రామ సంఘం (VO) / పట్టణ SLF'],
          ['మహిళా శక్తి వ్యాపార యూనిట్లు', 'క్యాంటీన్లు, సోలార్ ప్లాంట్లు, స్కూల్ యూనిఫాం కుట్టు & ధాన్యం కొనుగోలు', 'జిల్లా DRDA (గ్రామీణ) / మున్సిపల్ MEPMA (పట్టణ)']
        ]
      }
    },
    eligibility: {
      en: [
        'Rural & Urban Women (Ages 18–60): Any woman aged 18–60 in Telangana can join an existing 10–15 member Self-Help Group (SHG) or form a new SHG federated with the Village Organization (VO under SERP) or Town-Level Federation (TLF under MEPMA).',
        'Vaddi Leni Runalu (Interest-Free) Condition: Groups that pay monthly bank loan EMIs regularly without default receive 100% interest reimbursement directly into the SHG bank account.',
        '₹10L Accident + ₹2L Loan Waiver Cover: Active SHG members are covered for ₹10 Lakh accidental death insurance and up to ₹2 Lakh outstanding SHG loan waiver upon natural/accidental death, preventing debt burden on the family.',
        'Dedicated Government Business Contracts: Registered SHGs get priority contracts for Government School uniform stitching, Indira Mahila Shakti Canteens at Collectorates/Hospitals, paddy procurement centres, and community solar units.'
      ],
      te: [
        'గ్రామీణ & పట్టణ మహిళలు (18–60 ఏళ్లు): 10–15 మంది మహిళలతో కూడిన స్వయం సహాయక సంఘంలో (గ్రామాల్లో SERP VO / పట్టణాల్లో MEPMA TLF) చేరడం ద్వారా ఈ ప్రయోజనాలు పొందవచ్చు.',
        'వడ్డీ లేని రుణాల నిబంధన: బ్యాంకు రుణ నెలవారీ కిస్తీలు సకాలంలో చెల్లించే సంఘాలకు 100% వడ్డీ తిరిగి సంఘం ఖాతాలో జమ అవుతుంది.',
        '₹10 లక్షల ప్రమాద బీమా & ₹2L రుణ మాఫీ: చురుకైన SHG సభ్యురాలు ప్రమాదవశాత్తు మరణిస్తే ₹10 లక్షల బీమా మరియు ఏ కారణంతో మరణించినా ₹2 లక్షల వరకు సంఘం రుణం మాఫీ అవుతుంది.',
        'ప్రభుత్వ వ్యాపార అవకాశాలు: స్కూల్ యూనిఫారాల కుట్టు పని, కలెక్టరేట్లు/ఆసుపత్రుల్లో మహిళా శక్తి క్యాంటీన్లు, ధాన్యం కొనుగోలు కేంద్రాలు & సోలార్ ప్లాంట్ల నిర్వహణలో ప్రాధాన్యత.'
      ]
    },
    steps: {
      en: [
        'In Rural areas, contact your Village Organization Assistant (VOA) or Mandal Samakhya (SERP — serp.telangana.gov.in); in GHMC / Municipalities, contact your Ward Community Organizer (CO — efms.serp.telangana.gov.in/MEPMATG/).',
        'Submit Aadhaar, savings bank passbook, and passport photo to join an active SHG (or register a new 10-member group) and maintain regular monthly thrift savings for 3–6 months.',
        'Apply through your VO/TLF resolution for Bank Linkage Loans (under Vaddi Leni Runalu) or Stree Nidhi quick credit—no property collateral is required.',
        'To bid for Indira Mahila Shakti Canteens, stitching units, or solar enterprises, submit a group resolution at the District Rural Development Agency (DRDA) or Municipal MEPMA office.'
      ],
      te: [
        'గ్రామాల్లో VOA / మండల సమాఖ్య (serp.telangana.gov.in) ను, పట్టణాల్లో/GHMC లో వార్డు MEPMA కమ్యూనిటీ ఆర్గనైజర్ (efms.serp.telangana.gov.in/MEPMATG/) ను కలవండి.',
        'ఆధార్, బ్యాంకు పాస్‌బుక్ & ఫోటోతో మహిళా సంఘంలో చేరి 3–6 నెలలు క్రమం తప్పకుండా పొదుపు చేయండి.',
        'VO / TLF తీర్మానం ద్వారా ఎటువంటి ఆస్తి తాకట్టు లేకుండానే వడ్డీ లేని బ్యాంకు రుణం లేదా స్త్రీ నిధి రుణానికి దరఖాస్తు చేయండి.',
        'మహిళా శక్తి క్యాంటీన్లు, కుట్టు యూనిట్లు లేదా సోలార్ వ్యాపారాల కోసం జిల్లా DRDA లేదా మున్సిపల్ MEPMA కార్యాలయంలో సంఘం తీర్మానం సమర్పించండి.'
      ]
    },
    tips: {
      en: 'Keep your SHG passbook and digital meeting/repayment register updated every month on the SERP/MEPMA portal—missing even one bank EMI can pause that quarter’s Vaddi Leni Runalu interest reimbursement.',
      te: 'ప్రతి నెలా సంఘం సమావేశం & బ్యాంకు కిస్తీ వివరాలు SERP/MEPMA పోర్టల్‌లో నమోదు చేయించండి—ఒక్క కిస్తీ ఆలస్యమైనా ఆ త్రైమాసిక వడ్డీ రీయింబర్స్‌మెంట్ ఆగిపోతుంది.'
    },
    officialLinks: [
      { label: 'SERP Telangana — Rural Indira Mahila Shakti & Stree Nidhi', url: 'https://serp.telangana.gov.in/' },
      { label: 'MEPMA Telangana — Urban Women SHGs Portal', url: 'https://efms.serp.telangana.gov.in/MEPMATG/' }
    ],
    related: ['indiramma-minority-mahila-yojana', 'white-ration-card', 'gruha-jyothi']
  },

  {
    id: 'indiramma-minority-mahila-yojana',
    category: 'social-welfare',
    subcategoryId: 'food-weavers-women',
    subcategory: { en: 'Ration Card, Handlooms & Women Welfare Grants', te: 'రేషన్ కార్డు, చేనేత & మహిళా సంక్షేమ పథకాలు' },
    deptId: 'minorities-welfare',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: {
      en: 'Indiramma Minority Mahila Yojana (₹50,000 Grant & Sewing Machines — TGMFC)',
      te: 'ఇందిరమ్మ మైనారిటీ మహిళా యోజన (₹50,000 గ్రాంట్ & కుట్టు మెషిన్లు — TGMFC)'
    },
    summary: {
      en: 'Vulnerable minority women—widows, divorcees, orphans, and destitute women—can receive a one-time ₹50,000 self-employment grant (100% subsidy, zero repayment) and free sewing machines through TGMFC.',
      te: 'నిరుపేద మైనారిటీ మహిళలు (వితంతువులు, విడాకులు పొందినవారు, అనాథలు & ఒంటరి మహిళలు) స్వయం ఉపాధి కోసం TGMFC ద్వారా తిరిగి చెల్లించాల్సిన అవసరం లేని ₹50,000 గ్రాంట్ & ఉచిత కుట్టు మెషిన్లు పొందవచ్చు.'
    },
    facts: {
      en: [
        { label: 'Financial Grant', value: '₹50,000 (100% Grant — No Loan)' },
        { label: 'Additional Support', value: 'Free Sewing Machines (Notified drives)' },
        { label: 'Income Ceiling', value: '₹1.5L (Rural) · ₹2.0L (Urban)' },
        { label: 'Official Portal', value: 'tgmfc.com (TGMFC)' }
      ],
      te: [
        { label: 'ఆర్థిక గ్రాంట్', value: '₹50,000 (100% సబ్సిడీ — రుణం కాదు)' },
        { label: 'అదనపు సహాయం', value: 'ఉచిత కుట్టు మెషిన్లు (నోటిఫైడ్ డ్రైవ్స్)' },
        { label: 'ఆదాయ పరిమితి', value: '₹1.5 లక్షలు (గ్రామీణ) · ₹2.0 లక్షలు (పట్టణ)' },
        { label: 'అధికారిక పోర్టల్', value: 'tgmfc.com (TGMFC)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['TGMFC Women Welfare Support', 'Subsidy / Value', 'Priority Beneficiary Group'],
        te: ['TGMFC మహిళా సంక్షేమ సహాయం', 'సబ్సిడీ / విలువ', 'ప్రాధాన్యత గల లబ్ధిదారులు']
      },
      rows: {
        en: [
          ['Indiramma Minority Mahila Yojana', '₹50,000 one-time grant (100% subsidy)', 'Minority widows, divorcees, orphans, unmarried/destitute women'],
          ['Free Sewing Machine Distribution', '100% free foot/motorised sewing machine', 'Minority women trained or working in tailoring'],
          ['Eligible Age & Income Band', 'Age 21–55 yrs · Income ≤ ₹1.5L (R) / ₹2L (U)', 'White Ration Card / BPL minority households'],
          ['Application & Processing Fee', '₹0 (No middlemen / No bank loan required)', 'Direct District Minority Welfare Officer verification']
        ],
        te: [
          ['ఇందిరమ్మ మైనారిటీ మహిళా యోజన', '₹50,000 ఒకేసారి గ్రాంట్ (100% సబ్సిడీ)', 'మైనారిటీ వితంతువులు, విడాకులు పొందినవారు, అనాథ & ఒంటరి మహిళలు'],
          ['ఉచిత కుట్టు మెషిన్ పంపిణీ', '100% ఉచిత కుట్టు మెషిన్', 'టైలరింగ్ శిక్షణ పొందిన / పనిచేసే మైనారిటీ మహిళలు'],
          ['వయస్సు & ఆదాయ పరిమితి', '21–55 ఏళ్లు · ఆదాయం ≤ ₹1.5L (గ్రా) / ₹2L (ప)', 'తెల్ల రేషన్ కార్డు / BPL మైనారిటీ కుటుంబాలు'],
          ['దరఖాస్తు ఫీజు', '₹0 (బ్యాంకు రుణం లేదా మధ్యవర్తులు లేరు)', 'జిల్లా మైనారిటీ సంక్షేమ అధికారి (DMWO) పరిశీలన']
        ]
      }
    },
    eligibility: {
      en: [
        'Notified Minority Women Only: Open to Telangana resident women from Muslim, Christian, Sikh, Buddhist, Jain, and Parsi communities aged 21–55 years.',
        'Vulnerable Category Priority: Specifically designed for widows, divorced women, abandoned/destitute women, unmarried women above age 30, and adult orphans starting small petty businesses (tailoring, bangles, kirana, tiffin, handicrafts).',
        'Income & Family Cap: Annual family income must be ≤ ₹1,50,000 (rural) or ≤ ₹2,00,000 (urban), holding a White Ration Card / Food Security Card; only ONE beneficiary per family.',
        '100% Non-Refundable Grant: Unlike bank-linked loans, the ₹50,000 Indiramma Minority Mahila Yojana is a direct 100% state subsidy—beneficiaries do NOT have to repay it.'
      ],
      te: [
        'మైనారిటీ మహిళలకు మాత్రమే: ముస్లిం, క్రిస్టియన్, సిక్కు, బౌద్ధ, జైన & పార్సీ వర్గాలకు చెందిన 21–55 ఏళ్ల తెలంగాణ మహిళలు అర్హులు.',
        'ఒంటరి & నిరుపేద మహిళలకు ప్రాధాన్యత: వితంతువులు, విడాకులు పొందినవారు, భర్త వదిలేసినవారు, అనాథలు & నిరుపేద మహిళలు చిన్న వ్యాపారాలు (టైలరింగ్, కిరాణా, గాజులు, టిఫిన్ సెంటర్) ప్రారంభించడానికి ఉద్దేశించిన పథకం.',
        'ఆదాయ & కుటుంబ పరిమితి: గ్రామీణ ఆదాయం ₹1.5 లక్షలు, పట్టణ ఆదాయం ₹2 లక్షల లోపు (తెల్ల రేషన్ కార్డు) ఉండాలి; కుటుంబానికి ఒకరికి మాత్రమే వర్తిస్తుంది.',
        '100% ఉచిత గ్రాంట్: ఇది బ్యాంకు రుణం కాదు—₹50,000 పూర్తిగా ప్రభుత్వ సబ్సిడీ, తిరిగి చెల్లించాల్సిన అవసరం లేదు.'
      ]
    },
    steps: {
      en: [
        'Keep ready your Aadhaar Card, White Ration Card, fresh MeeSeva Income Certificate, Bank Passbook (Aadhaar-seeded), and vulnerable-status proof (Husband’s Death Certificate / Divorce Decree / Single-Woman certificate).',
        'Check open application windows on Telangana Minorities Finance Corporation (tgmfc.com) and submit the online application (or submit through your District Minorities Welfare Officer / Praja Palana helpdesk when offline drives open).',
        'Attend physical field verification conducted by the Mandal / Municipal screening committee confirming your petty-business plan or tailoring skill.',
        'Once approved by the District Collector-chaired selection committee, receive the ₹50,000 DBT directly into your bank account (or collect the free sewing machine at the district distribution camp).'
      ],
      te: [
        'ఆధార్, తెల్ల రేషన్ కార్డు, మీసేవ ఆదాయ పత్రం, బ్యాంకు పాస్‌బుక్ & వితంతు/విడాకుల/ఒంటరి మహిళా ధృవపత్రం సిద్ధం చేసుకోండి.',
        'tgmfc.com లో నోటిఫికేషన్ విడుదలైనప్పుడు ఆన్‌లైన్‌లో దరఖాస్తు చేయండి (లేదా జిల్లా మైనారిటీ సంక్షేమ అధికారి / ప్రజా పాలన కేంద్రంలో సమర్పించండి).',
        'మండల/మున్సిపల్ స్క్రీనింగ్ కమిటీ నిర్వహించే క్షేత్రస్థాయి పరిశీలనకు హాజరవ్వండి.',
        'జిల్లా కలెక్టర్ కమిటీ ఆమోదం తర్వాత ₹50,000 నేరుగా మీ బ్యాంకు ఖాతాలో జమ అవుతుంది (లేదా జిల్లా క్యాంపులో ఉచిత కుట్టు మెషిన్ అందజేస్తారు).'
      ]
    },
    tips: {
      en: 'Never pay any agent or broker to “guarantee” TGMFC selection—beneficiaries are verified directly by Mandal/Municipal officials and sanctioned by the District Collector.',
      te: 'TGMFC గ్రాంట్ ఇప్పిస్తామనే దళారులకు ఒక్క రూపాయి ఇవ్వొద్దు—ఎంపిక పూర్తిగా మండల అధికారుల పరిశీలన & జిల్లా కలెక్టర్ ఆమోదంతోనే జరుగుతుంది.'
    },
    officialLinks: [
      { label: 'TGMFC — Telangana Minorities Finance Corporation', url: 'https://www.tgmfc.com' },
      { label: 'Telangana MeeSeva Portal (Income & Death Certificates)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['indira-mahila-shakti-shg', 'white-ration-card', 'cheyutha-pension']
  },

  {
    id: 'sadarem-disability-certificate',
    category: 'social-welfare',
    subcategoryId: 'pensions-seniors-disability',
    subcategory: { en: 'Cheyutha Pensions, SADAREM & Senior Rights', te: 'చేయూత పెన్షన్లు, సదరం & వృద్ధుల హక్కులు' },
    deptId: 'wcdsc',
    officeType: 'hospital',
    checklistId: 'cheyutha-pension',
    lastEdited: '23 December 2026',
    title: {
      en: 'SADAREM Disability Certificate (Medical Board) & ₹4,016 Cheyutha Pension',
      te: 'సదరం (SADAREM) దివ్యాంగ సర్టిఫికెట్ (మెడికల్ బోర్డు) & ₹4,016 చేయూత పెన్షన్'
    },
    summary: {
      en: 'Book a SADAREM Medical Board slot at MeeSeva for a free District Hospital disability assessment (≥ 40% benchmark). Your SADAREM certificate unlocks the ₹4,016/month Cheyutha pension, free assistive aids, and state quotas.',
      te: 'మీసేవలో సదరం (SADAREM) మెడికల్ బోర్డు స్లాట్ బుక్ చేసుకుని జిల్లా ఆసుపత్రిలో ఉచిత వైకల్య పరీక్ష (≥ 40%) పూర్తి చేయండి. సదరం సర్టిఫికెట్ ద్వారా నెలకు ₹4,016 చేయూత పెన్షన్, ఉచిత పరికరాలు & రాష్ట్ర రిజర్వేషన్లు లభిస్తాయి.'
    },
    facts: {
      en: [
        { label: 'SADAREM Portal', value: 'sadarem.telangana.gov.in' },
        { label: 'Monthly PwD Pension', value: '₹4,016 / month (≥ 40% Disability)' },
        { label: 'Slot Booking', value: 'Any MeeSeva Centre (₹62/₹80)' },
        { label: 'Board Assessment Fee', value: '₹0 (Free Govt Medical Board)' }
      ],
      te: [
        { label: 'సదరం పోర్టల్', value: 'sadarem.telangana.gov.in' },
        { label: 'నెలవారీ దివ్యాంగ పెన్షన్', value: 'నెలకు ₹4,016 (≥ 40% వైకల్యం)' },
        { label: 'స్లాట్ బుకింగ్', value: 'సమీప మీసేవ కేంద్రం' },
        { label: 'మెడికల్ బోర్డు పరీక్ష', value: '₹0 (ప్రభుత్వ ఆసుపత్రిలో ఉచితం)' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['SADAREM Stage / Benefit', 'Official Fee / Amount', 'Eligibility & Condition'],
        te: ['సదరం దశ / ప్రయోజనం', 'అధికారిక ఫీజు / మొత్తం', 'అర్హత & నిబంధన']
      },
      rows: {
        en: [
          ['MeeSeva SADAREM Slot Booking', '₹62 / ₹80 MeeSeva statutory fee', 'Requires Aadhaar + 2 photos + past medical records'],
          ['District Hospital Medical Board', '₹0 (100% Free specialist exam)', 'Specialist assesses permanent/temporary % across 21 RPwD conditions'],
          ['Cheyutha PwD Monthly Pension', '₹4,016 / month (No minimum age limit)', 'Disability ≥ 40% + BPL / White Ration Card'],
          ['State Free Aids & Quotas', 'Free tricycles, hearing aids, laptops, 4% govt jobs', 'Valid SADAREM ID + WCD&SC / Disabled Welfare enrolment']
        ],
        te: [
          ['మీసేవ సదరం స్లాట్ బుకింగ్', '₹62 / ₹80 మీసేవ అధికారిక ఫీజు', 'ఆధార్ + 2 ఫోటోలు + పాత వైద్య నివేదికలు అవసరం'],
          ['జిల్లా ఆసుపత్రి మెడికల్ బోర్డు', '₹0 (పూర్తిగా ఉచిత పరీక్ష)', '21 రకాల వైకల్యాలపై స్పెషలిస్ట్ డాక్టర్ల పరీక్ష'],
          ['చేయూత దివ్యాంగ నెలవారీ పెన్షన్', 'నెలకు ₹4,016 (వయస్సు పరిమితి లేదు)', 'వైకల్యం ≥ 40% + తెల్ల రేషన్ కార్డు (BPL)'],
          ['ఉచిత పరికరాలు & రిజర్వేషన్', 'ఉచిత ట్రైసైకిళ్లు, హియరింగ్ ఎయిడ్స్ & 4% ఉద్యోగ కోటా', 'చెల్లుబాటు అయ్యే సదరం ID అవసరం']
        ]
      }
    },
    eligibility: {
      en: [
        '21 RPwD Benchmark Disabilities Covered: Includes locomotor, visual, hearing, speech, intellectual, cerebral palsy, autism, mental illness, thalassemia, haemophilia, sickle cell, and multiple disabilities.',
        '40% Benchmark Unlocks State Benefits: Certified disability of 40%+ qualifies BPL residents (any age, including children) for ₹4,016/month Cheyutha pension, TGSRTC passes, free aids, and 4% state job / 5% college quotas.',
        'Permanent vs. Temporary Certificate: Permanent disabilities receive a lifelong SADAREM ID; temporary/progressive conditions carry a validity period (typically 3–5 years) requiring re-assessment before expiry.',
        'Right to Appellate Medical Board: If your disability was assessed below 40% or rejected unfairly, you can apply through MeeSeva / District Collector for re-assessment by the Appellate Medical Board.'
      ],
      te: [
        '21 రకాల వైకల్యాలకు వర్తిస్తుంది: అంగవైకల్యం, దృష్టి లోపం, వినికిడి లోపం, మానసిక వైకల్యం, సెరిబ్రల్ పాల్సీ, ఆటిజం, తలసేమియా, హిమోఫీలియా & బహుళ వైకల్యాలు.',
        '≥ 40% వైకల్యంతో రాష్ట్ర ప్రయోజనాలు: కనీసం 40% వైకల్యం ఉన్న BPL కుటుంబాల వారికి (పిల్లలతో సహా ఏ వయస్సు వారికైనా) నెలకు ₹4,016 చేయూత పెన్షన్, ఉచిత ట్రైసైకిళ్లు/పరికరాలు & 4% ఉద్యోగ/5% విద్యా రిజర్వేషన్ లభిస్తుంది.',
        'శాశ్వత vs తాత్కాలిక సర్టిఫికెట్: శాశ్వత వైకల్యానికి జీవితకాల సదరం ID ఇస్తారు; తాత్కాలిక సర్టిఫికెట్‌ను గడువు ముగిసేలోపు మళ్లీ పరీక్ష చేయించుకోవాలి.',
        'అప్పిలేట్ మెడికల్ బోర్డు హక్కు: మొదటి బోర్డులో 40% కంటే తక్కువ వేసినా లేదా తిరస్కరించినా మీసేవ/కలెక్టర్ ద్వారా అప్పిలేట్ బోర్డు రీ-అసెస్‌మెంట్ కోరవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Visit any MeeSeva centre (ts.meeseva.telangana.gov.in/meeseva/home.htm) with Aadhaar, 2 passport photos, and previous hospital X-rays/audiogram/doctor records to book a SADAREM Medical Board slot at your District Government Hospital.',
        'Attend the District Hospital Medical Board camp on your exact allotted date and time with the MeeSeva slot slip and all original medical reports.',
        'Once the specialist doctors upload your assessment (usually within 15–30 days), search and download your SADAREM Certificate & ID from sadarem.telangana.gov.in (or collect a signed copy via MeeSeva).',
        'Apply for the ₹4,016/month Cheyutha PwD pension at your Gram Panchayat / Municipal Office / Praja Palana centre with your SADAREM ID and White Ration Card, and track pension status on cheyutha.telangana.gov.in.'
      ],
      te: [
        'ఆధార్, 2 ఫోటోలు & పాత వైద్య నివేదికలు (X-రే/ఆడియోగ్రామ్) తో మీసేవ కేంద్రంలో జిల్లా ప్రభుత్వ ఆసుపత్రి సదరం మెడికల్ బోర్డు స్లాట్ బుక్ చేయండి.',
        'కేటాయించిన తేదీన మీసేవ స్లాట్ స్లిప్ & ఒరిజినల్ మెడికల్ రిపోర్టులతో జిల్లా ఆసుపత్రి మెడికల్ బోర్డు పరీక్షకు హాజరవ్వండి.',
        '15–30 రోజుల్లో డాక్టర్లు రిపోర్ట్ అప్‌లోడ్ చేశాక sadarem.telangana.gov.in నుండి మీ సదరం సర్టిఫికెట్ & ID డౌన్‌లోడ్ చేసుకోండి.',
        'సదరం ID & తెల్ల రేషన్ కార్డుతో గ్రామ పంచాయతీ / మున్సిపల్ / ప్రజా పాలన కేంద్రంలో ₹4,016 చేయూత పెన్షన్‌కు దరఖాస్తు చేసి cheyutha.telangana.gov.in లో స్థితి చూడండి.'
      ]
    },
    tips: {
      en: 'Carry recent specialist test reports (like pure-tone audiometry for hearing loss or X-rays/MRI for orthopaedic conditions) to the Medical Board—it prevents unnecessary repeat hospital visits.',
      te: 'మెడికల్ బోర్డుకు వెళ్లేటప్పుడు ఇటీవలి స్పెషలిస్ట్ పరీక్షా నివేదికలు (ఆడియోగ్రామ్, X-రే/MRI) వెంట తీసుకెళ్లండి—మళ్లీ మళ్లీ ఆసుపత్రికి తిరిగే శ్రమ తప్పుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana SADAREM — Official Disability Portal', url: 'https://sadarem.telangana.gov.in/' },
      { label: 'Cheyutha Pensions — Beneficiary Status Search', url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx' },
      { label: 'Telangana MeeSeva Portal (Slot Booking)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['national-udid-card-telangana', 'cheyutha-pension', 'rajiv-aarogyasri']
  },

  {
    id: 'national-udid-card-telangana',
    category: 'social-welfare',
    subcategoryId: 'pensions-seniors-disability',
    subcategory: { en: 'Cheyutha Pensions, SADAREM & Senior Rights', te: 'చేయూత పెన్షన్లు, సదరం & వృద్ధుల హక్కులు' },
    deptId: 'wcdsc',
    officeType: 'hospital',
    checklistId: 'cheyutha-pension',
    lastEdited: '23 December 2026',
    title: {
      en: 'National UDID (Swavlamban) Card for Travel, Rail & Central Benefits',
      te: 'జాతీయ UDID (స్వావలంబన్) కార్డు: రైలు ప్రయాణం & కేంద్ర ప్రయోజనాలు'
    },
    summary: {
      en: 'Link your Telangana SADAREM certificate free online on Swavlamban (swavlambancard.gov.in/pwd/apply) to receive a nationwide PVC Unique Disability ID (UDID) card. It is required for Indian Railways concessions, NSP scholarships, and central PwD quotas.',
      te: 'మీ తెలంగాణ సదరం సర్టిఫికెట్‌ను స్వావలంబన్ (swavlambancard.gov.in/pwd/apply) లో ఉచితంగా లింక్ చేసి దేశవ్యాప్తంగా చెల్లుబాటు అయ్యే PVC UDID కార్డు పొందండి. రైల్వే రాయితీలు, కేంద్ర స్కాలర్‌షిప్‌లు & ఆల్-ఇండియా కోటాలకు ఇది తప్పనిసరి.'
    },
    facts: {
      en: [
        { label: 'Official Apply Link', value: 'swavlambancard.gov.in/pwd/apply' },
        { label: 'Application Fee', value: '₹0 (100% Free Online + PVC Card)' },
        { label: 'State Link Required', value: 'Existing Telangana SADAREM Cert' },
        { label: 'Key Uses', value: 'Rail Concessions · UPSC/SSC · NSP' }
      ],
      te: [
        { label: 'అధికారిక దరఖాస్తు', value: 'swavlambancard.gov.in/pwd/apply' },
        { label: 'దరఖాస్తు ఫీజు', value: '₹0 (ఆన్‌లైన్ & PVC కార్డు ఉచితం)' },
        { label: 'రాష్ట్ర ఆధారం', value: 'తెలంగాణ సదరం (SADAREM) సర్టిఫికెట్' },
        { label: 'ప్రధాన ఉపయోగాలు', value: 'రైల్వే రాయితీ · UPSC/SSC · కేంద్ర స్కాలర్‌షిప్‌లు' }
      ]
    },
    ratesTable: {
      headers: {
        en: ['UDID Card Feature / Benefit', 'What It Unlocks', 'Important Note'],
        te: ['UDID కార్డు అంశం / ప్రయోజనం', 'అందే సదుపాయాలు', 'ముఖ్య గమనిక']
      },
      rows: {
        en: [
          ['SADAREM-to-UDID Conversion', 'No repeat medical test if SADAREM is valid', 'Select “Yes — Already have Disability Certificate” on portal'],
          ['Indian Railways Concession', '50%–75% fare concession + escort concession', 'Use UDID to obtain Railway Divyangjan Photo ID card'],
          ['Central Scholarships & Jobs', 'National Scholarship Portal (NSP), UPSC, SSC, Banking PwD quota', 'Mandatory across all Central Ministries & PSUs'],
          ['Card Format & Portability', 'Digital e-UDID PDF + Physical PVC card by post', 'Valid across all 28 States & 8 UTs (3 colour bands by %)']
        ],
        te: [
          ['సదరం నుండి UDID మార్పిడి', 'చెల్లుబాటు అయ్యే సదరం ఉంటే మళ్లీ మెడికల్ పరీక్ష అక్కర్లేదు', 'పోర్టల్‌లో “Already have Disability Certificate: Yes” ఎంచుకోండి'],
          ['భారతీయ రైల్వే రాయితీలు', '50%–75% టికెట్ రాయితీ + సహాయకుడి రాయితీ', 'UDID ద్వారా రైల్వే దివ్యాంగ ఫోటో ID కార్డు పొందవచ్చు'],
          ['కేంద్ర స్కాలర్‌షిప్‌లు & ఉద్యోగాలు', 'NSP స్కాలర్‌షిప్‌లు, UPSC, SSC & బ్యాంకింగ్ PwD కోటా', 'అన్ని కేంద్ర ప్రభుత్వ శాఖల్లో తప్పనిసరి'],
          ['కార్డు రూపం & చెల్లుబాటు', 'డిజిటల్ e-UDID PDF + పోస్ట్‌లో PVC కార్డు', 'దేశవ్యాప్తంగా అన్ని రాష్ట్రాల్లో చెల్లుతుంది']
        ]
      }
    },
    eligibility: {
      en: [
        'All Telangana SADAREM Holders: Link your valid SADAREM certificate on Swavlamban to get a single nationwide 18-digit UDID number—recognised across India where state SADAREM formats are not accepted.',
        'Fresh Applicants (No SADAREM Yet): Citizens without a SADAREM certificate can still apply directly on swavlambancard.gov.in/pwd/apply, which schedules a District Medical Authority (CMO / Superintendent) assessment.',
        'Colour-Coded Smart Card: UDID cards use colour bands indicating disability severity (White < 40%, Yellow 40%–79%, Blue ≥ 80%) so railway/airport/exam authorities verify benchmark status at a glance.',
        'Indian Railways & Air Travel: While UDID is your national identity proof, Indian Railways additionally issues a linked Divyangjan Railway Concession ID card (via Divisional Railway Office/online) for online IRCTC concessional e-ticket booking.'
      ],
      te: [
        'తెలంగాణ సదరం కార్డుదారులందరికీ: రాష్ట్ర సదరం సర్టిఫికెట్ ఉన్న ప్రతి ఒక్కరూ దేశవ్యాప్త గుర్తింపు కోసం 18 అంకెల UDID కార్డు తీసుకోవడం చాలా అవసరం—ఇతర రాష్ట్రాల్లో & కేంద్ర పథకాల్లో UDID నే ప్రామాణికం.',
        'కొత్త దరఖాస్తుదారులు: ఇంకా సదరం లేకపోయినా నేరుగా swavlambancard.gov.in/pwd/apply లో దరఖాస్తు చేస్తే జిల్లా మెడికల్ అథారిటీ పరీక్ష షెడ్యూల్ అవుతుంది.',
        'రంగు కోడ్ కార్డు: వైకల్య శాతాన్ని బట్టి (తెలుపు <40%, పసుపు 40%–79%, నీలం ≥80%) సులభంగా గుర్తించే PVC కార్డు పోస్ట్‌లో వస్తుంది.',
        'రైల్వే IRCTC రాయితీ: UDID కార్డు ఆధారంగా భారతీయ రైల్వే డివిజనల్ ఆఫీసు/ఆన్‌లైన్‌లో దివ్యాంగ రైల్వే కన్సెషన్ ID తీసుకుంటే IRCTC లోనే ఆన్‌లైన్ రాయితీ టికెట్లు బుక్ చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Keep scanned copies of your Telangana SADAREM Certificate, Aadhaar Card, passport photo, and signature/thumb impression ready.',
        'Open the National UDID Portal (swavlambancard.gov.in/pwd/apply) and fill Personal, Disability, Employment, and Identity details—select “Yes” for existing Disability Certificate and upload your SADAREM PDF.',
        'Select your Telangana District Medical Authority (District Hospital Superintendent / CMO) for online verification and submit the ₹0 application to receive your Enrolment Number.',
        'Track verification on the Swavlamban portal; once approved, immediately download your e-UDID Card & e-Disability Certificate PDF (and watch for the physical PVC card by India Post).'
      ],
      te: [
        'మీ తెలంగాణ సదరం సర్టిఫికెట్, ఆధార్, పాస్‌పోర్ట్ ఫోటో & సంతకం/వేలిముద్ర స్కాన్ కాపీలు సిద్ధం చేయండి.',
        'swavlambancard.gov.in/pwd/apply తెరిచి వ్యక్తిగత & వైకల్య వివరాలు నింపండి—“Already have Disability Certificate” వద్ద “Yes” ఎంచుకుని సదరం PDF అప్‌లోడ్ చేయండి.',
        'మీ తెలంగాణ జిల్లా మెడికల్ అథారిటీ (జిల్లా ఆసుపత్రి సూపరింటెండెంట్) ను ఎంచుకుని ఉచితంగా సబ్మిట్ చేసి ఎన్‌రోల్‌మెంట్ నంబర్ భద్రపరచండి.',
        'ఆమోదం పొందిన వెంటనే పోర్టల్ నుండి e-UDID కార్డు PDF డౌన్‌లోడ్ చేసుకోండి (కొన్ని రోజుల్లో పోస్ట్ ద్వారా PVC కార్డు ఇంటికి వస్తుంది).'
      ]
    },
    tips: {
      en: 'If your UDID application stays “Pending with CMO/Medical Authority” for more than 30 days, carry your Swavlamban Enrolment Slip and original SADAREM certificate once to the District Government Hospital’s SADAREM/UDID verification desk for instant approval.',
      te: 'మీ UDID దరఖాస్తు 30 రోజులకు పైగా “Pending with Medical Authority” లో ఉంటే, ఎన్‌రోల్‌మెంట్ స్లిప్ & ఒరిజినల్ సదరం సర్టిఫికెట్‌తో జిల్లా ఆసుపత్రి UDID డెస్క్‌ను సంప్రదిస్తే వెంటనే ఆమోదిస్తారు.'
    },
    officialLinks: [
      { label: 'National UDID (Swavlamban) — Direct Online Application', url: 'https://swavlambancard.gov.in/pwd/apply' },
      { label: 'Telangana SADAREM Official Portal', url: 'https://sadarem.telangana.gov.in/' }
    ],
    related: ['sadarem-disability-certificate', 'cheyutha-pension', 'senior-citizen-maintenance-tribunal']
  }
];

// =========================================================================
// VERIFIED OFFICIAL SOURCE GROUNDING REGISTRY (All 19 Atomic IDs)
// =========================================================================
export const ATOMIC_EHW_SOURCES = {
  'private-school-fee-complaints-pscms': [
    {
      type: 'act',
      title: { en: 'Telangana Education Act, 1982 & G.O. Ms. No. 1 (Private School Fee Regulation)', te: 'తెలంగాణ విద్యా చట్టం, 1982 & G.O. Ms. No. 1 (ప్రైవేట్ పాఠశాలల ఫీజు నియంత్రణ)' },
      citation: { en: 'Telangana Act No. 1 of 1982 · G.O. Ms. No. 1 (Edn., 1994) & School Education Fee Circulars', te: 'తెలంగాణ చట్టం నం. 1/1982 · G.O. Ms. No. 1 (విద్యా శాఖ, 1994) & ఫీజు పారదర్శకత నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Education+Act+1982',
      verify: { en: 'Verify private school recognition, fee disclosure mandates, and DEO enforcement powers under the Telangana Education Act, 1982.', te: 'తెలంగాణ విద్యా చట్టం, 1982 కింద ప్రైవేట్ పాఠశాలల గుర్తింపు, ఫీజు ప్రకటన & DEO అధికారాలను తనిఖీ చేయండి.' }
    },
    {
      type: 'act',
      title: { en: 'Right of Children to Free and Compulsory Education (RTE) Act, 2009', te: 'ఉచిత మరియు నిర్బంధ బాలల విద్యా హక్కు (RTE) చట్టం, 2009' },
      citation: { en: 'Central Act No. 35 of 2009 · Sec. 13 (No Capitation Fee) & Sec. 18 (School Recognition)', te: 'కేంద్ర చట్టం నం. 35/2009 · సెక్షన్ 13 (డొనేషన్ నిషేధం) & సెక్షన్ 18 (పాఠశాల గుర్తింపు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13682',
      verify: { en: 'Verify statutory ban on capitation fees and school recognition compliance conditions.', te: 'డొనేషన్ల నిషేధం & పాఠశాల గుర్తింపు చట్టపరమైన నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana School Education ISMS & Private School Fee Disclosure (PSCMS)', te: 'తెలంగాణ స్కూల్ ఎడ్యుకేషన్ ISMS & ప్రైవేట్ స్కూల్ ఫీజు ప్రకటన (PSCMS)' },
      url: 'https://schooledu.telangana.gov.in/ISMS/',
      verify: { en: 'Check private school UDISE recognition, uploaded class-wise fee structures, and lodge PSCMS parent fee complaints.', te: 'ప్రైవేట్ పాఠశాల గుర్తింపు, తరగతి వారీ ఫీజు వివరాలు తనిఖీ చేసి PSCMS లో ఫిర్యాదు చేయండి.' }
    }
  ],
  'rte-25-free-seats-no-capitation': [
    {
      type: 'act',
      title: { en: 'Right of Children to Free and Compulsory Education (RTE) Act, 2009', te: 'ఉచిత మరియు నిర్బంధ బాలల విద్యా హక్కు (RTE) చట్టం, 2009' },
      citation: { en: 'Central Act No. 35 of 2009 · Sec. 5 (TC), Sec. 12(1)(c), Sec. 13 (No Capitation) & Sec. 17', te: 'కేంద్ర చట్టం నం. 35/2009 · సెక్షన్ 5 (TC), సెక్షన్ 12(1)(c), సెక్షన్ 13 & సెక్షన్ 17' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13682',
      verify: { en: 'Verify Section 13 capitation/interview ban (10× fine), Section 5 right to TC, Section 16 no-expulsion, and Section 17 ban on corporal punishment.', te: 'సెక్షన్ 13 డొనేషన్ నిషేధం (10× జరిమానా), సెక్షన్ 5 TC హక్కు & సెక్షన్ 17 శారీరక శిక్ష నిషేధం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana School Education ISMS — DEO & School Grievance Portal', te: 'తెలంగాణ స్కూల్ ఎడ్యుకేషన్ ISMS — DEO ఫిర్యాదు పోర్టల్' },
      url: 'https://schooledu.telangana.gov.in/ISMS/',
      verify: { en: 'Report RTE violations, withheld Transfer Certificates, or capitation demands to District Educational Officers.', te: 'RTE ఉల్లంఘనలు, TC నిరాకరణ లేదా డొనేషన్లపై జిల్లా విద్యాశాఖ అధికారికి ఫిర్యాదు చేయండి.' }
    }
  ],
  'gurukul-schools-tg-cet': [
    {
      type: 'act',
      title: { en: 'Telangana School Education & Welfare Dept. G.O.s — Gurukul Societies & TG-CET Admissions', te: 'తెలంగాణ విద్యా & సంక్షేమ శాఖల G.O.లు — గురుకుల సొసైటీలు & TG-CET ప్రవేశాలు' },
      citation: { en: 'Telangana SC/ST/BC/Minorities Welfare Dept. G.O.s on GOIR · TG-CET & TMREIS Norms', te: 'తెలంగాణ SC/ST/BC/మైనారిటీ సంక్షేమ శాఖల G.O.లు (GOIR) · TG-CET & TMREIS నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana G.O.s governing TGSWREIS, TGTWREIS, MJPTBCWREIS, TREIS & TMREIS residential schools, income caps (₹1.5L/₹2L), and free hostel entitlements.', te: 'TGSWREIS, TGTWREIS, MJPTBCWREIS, TREIS & TMREIS గురుకులాల అర్హత, ఆదాయ పరిమితి & ఉచిత వసతి G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-CET — Telangana Gurukul Class 5 Common Entrance Portal', te: 'TG-CET — తెలంగాణ గురుకుల 5వ తరగతి ఉమ్మడి ప్రవేశ పరీక్ష' },
      url: 'https://tgcet.cgg.gov.in',
      verify: { en: 'Official notification, online application, hall tickets, and allotments for TGSWREIS, TGTWREIS, MJPTBCWREIS & TREIS Gurukuls.', te: 'SC, ST, BC & జనరల్ గురుకులాల 5వ తరగతి ప్రవేశ నోటిఫికేషన్, దరఖాస్తు & ఫలితాల అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'TMREIS — Telangana Minorities Residential Educational Institutions', te: 'TMREIS — తెలంగాణ మైనారిటీ రెసిడెన్షియల్ పాఠశాలలు' },
      url: 'https://www.telangana.gov.in/departments/minorities-welfare/',
      verify: { en: 'Official portal for 204 Minority Residential Schools & Junior Colleges (75% minority + 25% non-minority seats).', te: '204 మైనారిటీ గురుకుల పాఠశాలలు & జూనియర్ కాలేజీల ప్రవేశ పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana School Education ISMS', te: 'తెలంగాణ స్కూల్ ఎడ్యుకేషన్ ISMS' },
      url: 'https://schooledu.telangana.gov.in/ISMS/',
      verify: { en: 'Verify recognised school directories and academic schedules across Telangana.', te: 'తెలంగాణలోని గుర్తింపు పొందిన పాఠశాలల వివరాలను తనిఖీ చేయండి.' }
    }
  ],
  'govt-model-kgbv-schools': [
    {
      type: 'act',
      title: { en: 'Right of Children to Free and Compulsory Education (RTE) Act, 2009', te: 'ఉచిత మరియు నిర్బంధ బాలల విద్యా హక్కు (RTE) చట్టం, 2009' },
      citation: { en: 'Central Act No. 35 of 2009 · Sec. 3 (Free Schooling) & Sec. 15 (No Denial of Admission)', te: 'కేంద్ర చట్టం నం. 35/2009 · సెక్షన్ 3 (ఉచిత విద్య) & సెక్షన్ 15 (అడ్మిషన్ నిరాకరణ నిషేధం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13682',
      verify: { en: 'Verify statutory guarantee of zero-fee neighbourhood elementary schooling, free books/uniforms, and provisional admission even without TC or birth certificate.', te: 'ఉచిత ప్రాథమిక విద్య, ఉచిత పుస్తకాలు & TC/బర్త్ సర్టిఫికెట్ లేకపోయినా అడ్మిషన్ హక్కు చట్టపరమైన ఆధారం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana School Education ISMS (Govt, Model & KGBV Schools)', te: 'తెలంగాణ స్కూల్ ఎడ్యుకేషన్ ISMS (ప్రభుత్వ, మోడల్ & KGBV స్కూళ్లు)' },
      url: 'https://schooledu.telangana.gov.in/ISMS/',
      verify: { en: 'Check Government school directories, Telangana Model School admission updates, and KGBV notifications.', te: 'ప్రభుత్వ, తెలంగాణ మోడల్ & KGBV పాఠశాలల ప్రవేశ వివరాలు తనిఖీ చేయండి.' }
    }
  ],
  'ssc-10th-duplicate-correction': [
    {
      type: 'act',
      title: { en: 'Telangana Education Act, 1982 & School Education Dept. SSC Certificate Rules', te: 'తెలంగాణ విద్యా చట్టం, 1982 & విద్యా శాఖ SSC సర్టిఫికెట్ నిబంధనలు' },
      citation: { en: 'Telangana Act No. 1 of 1982 · BSE Telangana Duplicate Memo & 3-Year DOB Correction Rules', te: 'తెలంగాణ చట్టం నం. 1/1982 · BSE తెలంగాణ డూప్లికేట్ మెమో & 3 ఏళ్ల DOB సవరణ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Education+Act+1982',
      verify: { en: 'Verify statutory school examination authority under the Telangana Education Act, 1982 governing BSE Telangana SSC certificates, duplicates, and record corrections.', te: 'తెలంగాణ విద్యా చట్టం, 1982 కింద BSE తెలంగాణ SSC పరీక్షలు, డూప్లికేట్ మెమో & సవరణ అధికారాలను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'BSE Telangana — Directorate of Government Examinations (SSC)', te: 'BSE తెలంగాణ — ప్రభుత్వ పరీక్షల సంచాలనాలయం (SSC)' },
      url: 'https://bse.telangana.gov.in/',
      verify: { en: 'Official SSC board circulars for duplicate marks memos, 3-year Name/DOB correction rules, and migration certificates.', te: 'డూప్లికేట్ SSC మెమో, పేరు/పుట్టిన తేదీ సవరణ & మైగ్రేషన్ అధికారిక నిబంధనలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva Official Portal (SSC Services & Police Lost Report)', te: 'తెలంగాణ మీసేవ అధికారిక పోర్టల్ (SSC సేవలు & లాస్ట్ రిపోర్ట్)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Initiate digital HM → MEO → DEO → BSE Telangana SSC duplicate/correction routing and Police Lost Reports.', te: 'మీసేవ ద్వారా SSC డూప్లికేట్/సవరణ దరఖాస్తు & పోలీస్ లాస్ట్ రిపోర్ట్ పొందండి.' }
    }
  ],
  'intermediate-tgbie-certificates': [
    {
      type: 'act',
      title: { en: 'Telangana Intermediate Education Act, 1971', te: 'తెలంగాణ ఇంటర్మీడియట్ విద్యా చట్టం, 1971' },
      citation: { en: 'Telangana Act No. 2 of 1971 · TGBIE Certificate, Migration & Equivalency Regulations', te: 'తెలంగాణ చట్టం నం. 2/1971 · TGBIE సర్టిఫికెట్, మైగ్రేషన్ & ఈక్వివలెన్సీ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Intermediate+Education+Act+1971',
      verify: { en: 'Verify the statutory authority of TGBIE to conduct Intermediate examinations and issue pass memos, migration, equivalency, and sealed overseas transcripts.', te: 'ఇంటర్మీడియట్ పరీక్షలు నిర్వహించి మెమోలు, మైగ్రేషన్, ఈక్వివలెన్సీ & విదేశీ ట్రాన్స్‌క్రిప్ట్స్ జారీ చేసే TGBIE చట్టపరమైన అధికారాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGBIE — Telangana Board of Intermediate Education (Student Online Services)', te: 'TGBIE — తెలంగాణ ఇంటర్మీడియట్ బోర్డు (స్టూడెంట్ ఆన్‌లైన్ సర్వీసెస్)' },
      url: 'https://tgbie.cgg.gov.in/',
      verify: { en: 'Apply directly online for Duplicate Inter Memo, Migration, Equivalency/Eligibility, and sealed WES/overseas transcripts.', te: 'డూప్లికేట్ ఇంటర్ మెమో, మైగ్రేషన్, ఈక్వివలెన్సీ & WES విదేశీ ట్రాన్స్‌క్రిప్ట్స్ కోసం ఆన్‌లైన్ దరఖాస్తు.' }
    },
    {
      type: 'portal',
      title: { en: 'BSE Telangana — SSC Reference Verification', te: 'BSE తెలంగాణ — SSC రిఫరెన్స్ పోర్టల్' },
      url: 'https://bse.telangana.gov.in/',
      verify: { en: 'Verify SSC name/DOB alignment required before requesting Intermediate certificate corrections.', te: 'ఇంటర్ మెమో సవరణకు ముందు SSC రికార్డుల సరిపోలిక కోసం చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva Official Portal (Lost Document Report)', te: 'తెలంగాణ మీసేవ (పోయిన పత్రాల నివేదిక)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain the digital Police Lost Document Report required for duplicate Intermediate pass certificates.', te: 'డూప్లికేట్ ఇంటర్ మెమోకు అవసరమైన పోలీస్ లాస్ట్ రిపోర్ట్ పొందండి.' }
    }
  ],
  'overseas-vidya-nidhi': [
    {
      type: 'act',
      title: { en: 'Telangana Welfare Departments G.O.s — Overseas Vidya Nidhi Scholarships (GOIR)', te: 'తెలంగాణ సంక్షేమ శాఖల G.O.లు — విదేశీ విద్యా నిధి స్కాలర్‌షిప్‌లు (GOIR)' },
      citation: { en: 'Telangana SC/ST/BC/Minorities Welfare Dept. G.O.s on GOIR · ₹20L Overseas Grant Guidelines', te: 'తెలంగాణ SC/ST/BC/మైనారిటీ సంక్షేమ శాఖల G.O.లు (GOIR) · ₹20 లక్షల విదేశీ విద్యా నిధి మార్గదర్శకాలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana G.O.s governing the ₹20 Lakh tuition grant, ≤ ₹5 Lakh income limit, 10 approved countries, and 2-instalment release rules.', te: '₹20 లక్షల గ్రాంట్, ≤ ₹5 లక్షల ఆదాయ పరిమితి, 10 అనుమతించిన దేశాలు & 2 విడతల విడుదల నిబంధనల G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePASS — ₹20 Lakh Overseas Vidya Nidhi Scholarships Portal', te: 'తెలంగాణ ePASS — ₹20 లక్షల విదేశీ విద్యా నిధి పోర్టల్' },
      url: 'https://telanganaepass.cgg.gov.in/OverseasLinks.jsp',
      verify: { en: 'Apply online for Ambedkar (SC/ST), Mahatma Jyotiba Phule (BC/EBC), and Chief Minister’s (Minority) ₹20L Overseas grants.', te: 'SC, ST, BC, EBC & మైనారిటీ ₹20 లక్షల విదేశీ విద్యా నిధికి నేరుగా దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva Official Portal (Caste, Income & Nativity Certs)', te: 'తెలంగాణ మీసేవ (కుల, ఆదాయ & నివాస పత్రాలు)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain verified MeeSeva Caste and ≤ ₹5 Lakh Income certificates mandatory for ePASS Overseas applications.', te: 'విదేశీ విద్యా నిధికి తప్పనిసరి అయిన మీసేవ కుల & ≤ ₹5L ఆదాయ పత్రాలు పొందండి.' }
    }
  ],
  'bc-sc-minority-study-circles': [
    {
      type: 'act',
      title: { en: 'Telangana Welfare Departments G.O.s — State & District Study Circles (GOIR)', te: 'తెలంగాణ సంక్షేమ శాఖల G.O.లు — రాష్ట్ర & జిల్లా స్టడీ సర్కిల్స్ (GOIR)' },
      citation: { en: 'Telangana BC/SC/ST/Minorities Welfare Dept. G.O.s on GOIR · Free UPSC/TGPSC Coaching & Stipends', te: 'తెలంగాణ BC/SC/ST/మైనారిటీ సంక్షేమ శాఖల G.O.లు (GOIR) · ఉచిత UPSC/TGPSC కోచింగ్ & స్టైపెండ్' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana Government Orders governing Study Circle eligibility, income limits, screening exams, and monthly living/book stipends.', te: 'స్టడీ సర్కిల్ అర్హత, ఆదాయ పరిమితులు, స్క్రీనింగ్ పరీక్ష & నెలవారీ స్టైపెండ్ G.O.లను GOIR లో తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana BC Study Circles — Free UPSC, TGPSC & Banking Coaching', te: 'తెలంగాణ BC స్టడీ సర్కిల్స్ — ఉచిత UPSC, TGPSC & బ్యాంకింగ్ కోచింగ్' },
      url: 'https://tgbcstudycircle.cgg.gov.in',
      verify: { en: 'Official portal for free Civil Services, Group 1/2/3/4 & Banking screening exam notifications, hall tickets, and stipends.', te: 'ఉచిత సివిల్స్, గ్రూప్స్ & బ్యాంకింగ్ స్క్రీనింగ్ పరీక్ష నోటిఫికేషన్లు & స్టైపెండ్ వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePASS Student Welfare & Overseas Portal', te: 'తెలంగాణ ePASS విద్యార్థి సంక్షేమ పోర్టల్' },
      url: 'https://telanganaepass.cgg.gov.in/OverseasLinks.jsp',
      verify: { en: 'Check companion Telangana higher-education and competitive coaching welfare links.', te: 'తెలంగాణ ఉన్నత విద్యా & సంక్షేమ పథకాల వివరాలు తనిఖీ చేయండి.' }
    }
  ],
  'basti-palle-dawakhanas-diagnostics': [
    {
      type: 'act',
      title: { en: 'Telangana HM&FW Dept. G.O.s — Basti/Palle Dawakhanas & T-Diagnostics Hubs (GOIR)', te: 'తెలంగాణ వైద్య ఆరోగ్య శాఖ (HM&FW) G.O.లు — బస్తీ/పల్లె దవాఖానాలు & T-డయాగ్నస్టిక్స్ (GOIR)' },
      citation: { en: 'Telangana Health, Medical & Family Welfare Dept. G.O.s on GOIR · Free Primary Care & 130+ Lab Tests', te: 'తెలంగాణ HM&FW శాఖ G.O.లు (GOIR) · ఉచిత ప్రాథమిక వైద్యం & 130+ ల్యాబ్ పరీక్షలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana HM&FW Government Orders establishing zero-fee urban Basti Dawakhanas, rural Palle Dawakhanas, and hub-and-spoke T-Diagnostics labs.', te: 'బస్తీ/పల్లె దవాఖానాలు & T-డయాగ్నస్టిక్స్ ఉచిత సేవల తెలంగాణ HM&FW శాఖ G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Rajiv Aarogyasri & Telangana Public Health Network (ASRI 2.0)', te: 'రాజీవ్ ఆరోగ్యశ్రీ & తెలంగాణ ప్రభుత్వ ఆరోగ్య నెట్‌వర్క్ (ASRI 2.0)' },
      url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/',
      verify: { en: 'Locate linked Telangana Government hospitals and referral care pathways connected to Basti/Palle Dawakhanas.', te: 'బస్తీ/పల్లె దవాఖానాలకు అనుసంధానమైన ప్రభుత్వ & నెట్‌వర్క్ ఆసుపత్రులను చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'e-RaktKosh — Telangana Government Hospital Blood Banks', te: 'e-RaktKosh — తెలంగాణ ప్రభుత్వ ఆసుపత్రి బ్లడ్ బ్యాంకులు' },
      url: 'https://eraktkosh.mohfw.gov.in',
      verify: { en: 'Check associated Government Area/District Hospital blood & diagnostic hubs across Telangana.', te: 'తెలంగాణ జిల్లా/ఏరియా ఆసుపత్రి బ్లడ్ బ్యాంకుల వివరాలు తనిఖీ చేయండి.' }
    }
  ],
  'emergency-108-102-ambulances': [
    {
      type: 'act',
      title: { en: 'Telangana HM&FW Dept. G.O.s — 108 Emergency, 102 Amma Vodi & 104 Helpline (GOIR)', te: 'తెలంగాణ HM&FW శాఖ G.O.లు — 108 అత్యవసర, 102 అమ్మ ఒడి & 104 హెల్ప్‌లైన్ (GOIR)' },
      citation: { en: 'Telangana HM&FW Dept. G.O.s on GOIR · Free 24×7 Ambulance & Maternal Transport Norms', te: 'తెలంగాణ HM&FW శాఖ G.O.లు (GOIR) · 24×7 ఉచిత అంబులెన్స్ & గర్భిణీల రవాణా నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana HM&FW Government Orders governing free 24×7 108 trauma ambulances, 102 Amma Vodi pickup/drop, and 104 medical grievance services.', te: 'ఉచిత 108 అంబులెన్స్, 102 అమ్మ ఒడి & 104 హెల్ప్‌లైన్ తెలంగాణ HM&FW G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 — Protection of Good Samaritans (Section 134A)', te: 'మోటారు వాహనాల చట్టం, 1988 — గుడ్ సమారిటన్ (సహాయకుల) రక్షణ (సెక్షన్ 134A)' },
      citation: { en: 'Central Act No. 59 of 1988 · Sec. 134A (Good Samaritan Legal Immunity)', te: 'కేంద్ర చట్టం నం. 59/1988 · సెక్షన్ 134A (ప్రమాద సహాయకులకు చట్టపరమైన రక్షణ)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Verify Section 134A statutory immunity protecting bystanders who call 108 or rush road accident victims to hospitals from police harassment or civil/criminal liability.', te: 'ప్రమాద బాధితులకు సహాయం చేసే పౌరులకు పోలీసు వేధింపుల నుండి రక్షణ కల్పించే సెక్షన్ 134A చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Rajiv Aarogyasri ASRI 2.0 — Emergency Empanelled Hospitals Search', te: 'రాజీవ్ ఆరోగ్యశ్రీ ASRI 2.0 — అత్యవసర నెట్‌వర్క్ ఆసుపత్రులు' },
      url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/',
      verify: { en: 'Locate nearest cashless trauma, cardiac, and maternity empanelled hospitals reachable by 108 & 102 ambulances.', te: '108 & 102 అంబులెన్స్ ద్వారా చేరుకునే సమీప నగదు రహిత ఆసుపత్రులను శోధించండి.' }
    },
    {
      type: 'national',
      title: { en: 'e-RaktKosh — Live Emergency Blood Availability', te: 'e-RaktKosh — అత్యవసర రక్త నిల్వల లైవ్ శోధన' },
      url: 'https://eraktkosh.mohfw.gov.in',
      verify: { en: 'Check real-time blood group availability during trauma or obstetric emergencies in Telangana.', te: 'ప్రమాదాలు లేదా ప్రసవ అత్యవసర సమయాల్లో రక్త నిల్వలను లైవ్‌లో తనిఖీ చేయండి.' }
    }
  ],
  'blood-banks-eraktkosh': [
    {
      type: 'act',
      title: { en: 'Drugs and Cosmetics Act, 1940 & Blood Centre Licensing Rules (NBTC Fee Caps)', te: 'డ్రగ్స్ అండ్ కాస్మెటిక్స్ చట్టం, 1940 & బ్లడ్ సెంటర్ లైసెన్సింగ్ నిబంధనలు (NBTC)' },
      citation: { en: 'Central Act No. 23 of 1940 · Drugs Rules, 1945 (Part XII-B) & NBTC Processing Fee Caps', te: 'కేంద్ర చట్టం నం. 23/1940 · డ్రగ్స్ నిబంధనలు, 1945 (పార్ట్ XII-B) & NBTC ఫీజు పరిమితులు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Drugs+and+Cosmetics+Act+1940',
      verify: { en: 'Verify statutory blood bank licensing, ban on sale of blood, mandatory screening standards, and Drugs Control Administration (DCA) enforcement powers.', te: 'బ్లడ్ బ్యాంకుల లైసెన్సింగ్, రక్త విక్రయ నిషేధం, తప్పనిసరి పరీక్షా ప్రమాణాలు & DCA అధికారాలను తనిఖీ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'e-RaktKosh (MoHFW) — Real-Time Blood & Platelet Stock in Telangana', te: 'e-RaktKosh (కేంద్ర ఆరోగ్య శాఖ) — తెలంగాణ లైవ్ బ్లడ్ & ప్లేట్‌లెట్ స్టాక్' },
      url: 'https://eraktkosh.mohfw.gov.in',
      verify: { en: 'Search live unit-by-unit stock of Whole Blood, PRBC, RDP, SDP & FFP across Government, Red Cross & licensed blood banks.', te: 'ప్రభుత్వ, రెడ్ క్రాస్ & గుర్తింపు పొందిన బ్లడ్ బ్యాంకుల్లో లైవ్ రక్తం & ప్లేట్‌లెట్ నిల్వలను శోధించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Rajiv Aarogyasri ASRI 2.0 — Telangana Empanelled Hospitals', te: 'రాజీవ్ ఆరోగ్యశ్రీ ASRI 2.0 — నెట్‌వర్క్ ఆసుపత్రులు' },
      url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/',
      verify: { en: 'Verify Telangana network hospitals where government inpatients & Aarogyasri beneficiaries receive blood support.', te: 'తెలంగాణ నెట్‌వర్క్ ఆసుపత్రుల వివరాలను తనిఖీ చేయండి.' }
    }
  ],
  'employees-health-scheme-nehs': [
    {
      type: 'act',
      title: { en: 'Telangana HM&FW Dept. G.O.s — Employees Health Scheme (NEHS) & Journalists Health Scheme (JHS)', te: 'తెలంగాణ HM&FW శాఖ G.O.లు — ఉద్యోగుల ఆరోగ్య పథకం (NEHS) & జర్నలిస్ట్ హెల్త్ స్కీమ్ (JHS)' },
      citation: { en: 'Telangana HM&FW Dept. G.O.s on GOIR · AHCT Cashless Medical Attendance Rules', te: 'తెలంగాణ HM&FW శాఖ G.O.లు (GOIR) · AHCT నగదు రహిత వైద్య నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana HM&FW Government Orders prescribing NEHS/JHS cashless packages, chronic OP therapies, dependent definitions, and DDO/STO verification rules.', te: 'NEHS/JHS నగదు రహిత ప్యాకేజీలు, దీర్ఘకాలిక OP చికిత్సలు, కుటుంబ సభ్యుల అర్హత & DDO/STO నిబంధనల G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana New Employees Health Scheme (NEHS) Official Portal', te: 'తెలంగాణ ఉద్యోగుల ఆరోగ్య పథకం (NEHS) అధికారిక పోర్టల్' },
      url: 'https://nehs.telangana.gov.in/',
      verify: { en: 'Download NEHS digital health cards, check empanelled hospitals, and submit DDO/STO dependent updates.', te: 'NEHS హెల్త్ కార్డు డౌన్‌లోడ్, నెట్‌వర్క్ ఆసుపత్రులు & కుటుంబ సభ్యుల అప్‌డేట్ కోసం లాగిన్ అవ్వండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Journalists Health Scheme (JHS) Official Portal', te: 'తెలంగాణ జర్నలిస్ట్ హెల్త్ స్కీమ్ (JHS) అధికారిక పోర్టల్' },
      url: 'https://jhs.telangana.gov.in',
      verify: { en: 'Official cashless health card download and hospital search for accredited Telangana journalists.', te: 'గుర్తింపు పొందిన జర్నలిస్టుల హెల్త్ కార్డు & ఆసుపత్రుల శోధన పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Aarogyasri Health Care Trust (ASRI 2.0)', te: 'ఆరోగ్యశ్రీ హెల్త్ కేర్ ట్రస్ట్ (ASRI 2.0)' },
      url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/',
      verify: { en: 'Verify AHCT administering policies and network hospital specialties across Telangana.', te: 'ఆరోగ్యశ్రీ హెల్త్ కేర్ ట్రస్ట్ నెట్‌వర్క్ ఆసుపత్రుల వివరాలను చూడండి.' }
    }
  ],
  'pensioner-digital-life-certificate': [
    {
      type: 'act',
      title: { en: 'Telangana Finance Dept. G.O.s — Pensioner Annual Digital Life Certificate (DLC) & Treasury Rules', te: 'తెలంగాణ ఆర్థిక శాఖ G.O.లు — పెన్షనర్ల వార్షిక డిజిటల్ లైఫ్ సర్టిఫికెట్ (DLC) & ట్రెజరీ నిబంధనలు' },
      citation: { en: 'Telangana Finance (Pension) Dept. G.O.s on GOIR · Annual Nov 1–30 Verification Norms', te: 'తెలంగాణ ఆర్థిక (పెన్షన్) శాఖ G.O.లు (GOIR) · నవంబర్ 1–30 వార్షిక ధృవీకరణ నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana Finance Department orders approving Aadhaar FaceRD / Jeevan Pramaan / T-App Folio life certificates and the Oct 1 super-senior window.', te: 'ఆధార్ ఫేస్ స్కాన్ / జీవన్ ప్రమాణ్ / T-App ఫోలియో ద్వారా లైఫ్ సర్టిఫికెట్ & 80+ వృద్ధులకు అక్టోబర్ 1 వెసులుబాటు G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'Jeevan Pramaan — Official Digital Life Certificate (FaceRD) Portal', te: 'జీవన్ ప్రమాణ్ — అధికారిక డిజిటల్ లైఫ్ సర్టిఫికెట్ పోర్టల్' },
      url: 'https://jeevanpramaan.gov.in/',
      verify: { en: 'Download official Jeevan Pramaan / FaceRD guides, locate Citizen Centres, and check Pramaan ID status.', te: 'జీవన్ ప్రమాణ్ ఫేస్ ఆథెంటికేషన్ గైడ్లు & Pramaan ID స్థితి తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana IFMIS — Treasuries & Pensioner Payslips Portal', te: 'తెలంగాణ IFMIS — ట్రెజరీ & పెన్షనర్ పేస్లిప్ పోర్టల్' },
      url: 'https://ifmis.telangana.gov.in',
      verify: { en: 'Check Telangana pensioner Life Certificate acceptance status, monthly pension payslips, and Form-16.', te: 'తెలంగాణ పెన్షనర్ల లైఫ్ సర్టిఫికెట్ ఆమోదం & నెలవారీ పెన్షన్ స్లిప్లు డౌన్‌లోడ్ చేసుకోండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva Official Portal', te: 'తెలంగాణ మీసేవ అధికారిక పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Assisted biometric Digital Life Certificate filing at neighbourhood MeeSeva centres.', te: 'సమీప మీసేవ కేంద్రంలో బయోమెట్రిక్ డిజిటల్ లైఫ్ సర్టిఫికెట్ సమర్పించండి.' }
    }
  ],
  'nethanna-bima-insurance': [
    {
      type: 'act',
      title: { en: 'Telangana Handlooms & Textiles Dept. G.O.s — Nethanna Bima ₹5 Lakh Weaver Life Insurance (GOIR)', te: 'తెలంగాణ చేనేత & జౌళి శాఖ G.O.లు — నేతన్న బీమా ₹5 లక్షల జీవిత బీమా (GOIR)' },
      citation: { en: 'Telangana Industries & Commerce (Handlooms & Textiles) G.O.s on GOIR · LIC Group Cover', te: 'తెలంగాణ పరిశ్రమలు & చేనేత శాఖ G.O.లు (GOIR) · LIC గ్రూప్ బీమా నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana G.O.s sanctioning ₹5 Lakh free LIC insurance for 18–59 weavers, August policy cycle, and 10-day nominee payout norms.', te: '18–59 ఏళ్ల చేనేత కార్మికులకు ₹5 లక్షల ఉచిత LIC బీమా, ఆగస్టు పాలసీ కాలం & 10 రోజుల్లో నామినీ చెల్లింపు G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Handlooms & Textiles (Nethanna Bima)', te: 'తెలంగాణ చేనేత & జౌళి శాఖ (నేతన్న బీమా)' },
      url: 'http://handtex.telangana.gov.in/',
      verify: { en: 'Official department notifications for ₹5 Lakh LIC Nethanna Bima weaver enrolment, annual renewal, and nominee claims.', te: '₹5 లక్షల LIC నేతన్న బీమా నమోదు, వార్షిక పునరుద్ధరణ & నామినీ క్లెయిమ్ వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSCO — Telangana State Handloom Weavers Cooperative Society', te: 'TGSCO — తెలంగాణ రాష్ట్ర చేనేత సహకార సంఘం' },
      url: 'https://tgsco.co.in',
      verify: { en: 'Official cooperative network supporting registered Telangana handloom weaver societies.', te: 'నమోదైన చేనేత సహకార సంఘాల అధికారిక పోర్టల్.' }
    }
  ],
  'nethanna-bharosa-thrift': [
    {
      type: 'act',
      title: { en: 'Telangana Handlooms & Textiles Dept. G.O.s — Nethanna Bharosa, Thrift Fund & Yarn Subsidy (GOIR)', te: 'తెలంగాణ చేనేత & జౌళి శాఖ G.O.లు — నేతన్న భరోసా, పొదుపు నిధి & నూలు సబ్సిడీ (GOIR)' },
      citation: { en: 'Telangana Industries & Commerce (Handlooms & Textiles) G.O.s on GOIR · T-Nethanna Norms', te: 'తెలంగాణ పరిశ్రమలు & చేనేత శాఖ G.O.లు (GOIR) · T-నేతన్న మార్గదర్శకాలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana G.O.s for ₹18,000/yr Nethanna Bharosa (₹6,000 allied), 8%+16% Thrift Fund matching, and 40% yarn & dye input subsidy.', te: '₹18,000 నేతన్న భరోసా (₹6,000 అనుబంధ), 8%+16% పొదుపు నిధి & 40% నూలు సబ్సిడీ G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Handlooms & Textiles (Nethanna Bharosa & Thrift)', te: 'తెలంగాణ చేనేత & జౌళి శాఖ (నేతన్న భరోసా & పొదుపు నిధి)' },
      url: 'http://handtex.telangana.gov.in/',
      verify: { en: 'Official circulars for ₹18,000/yr Nethanna Bharosa, geo-tagged loom census, and 8%+16% Nethannaku Cheyutha Thrift Fund.', te: '₹18,000 నేతన్న భరోసా, జియో-ట్యాగ్ మగ్గం & 8%+16% పొదుపు నిధి అధికారిక వివరాలు.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSCO — Yarn Passbook & 40% Input Subsidy', te: 'TGSCO — యార్న్ పాస్‌బుక్ & 40% నూలు సబ్సిడీ' },
      url: 'https://tgsco.co.in',
      verify: { en: 'Official TGSCO portal for weaver cooperative marketing and 40% yarn/dye subsidy channels.', te: 'చేనేత సహకార సంఘాలు & 40% నూలు/రంగుల సబ్సిడీ వివరాలు.' }
    }
  ],
  'indira-mahila-shakti-shg': [
    {
      type: 'act',
      title: { en: 'Telangana PR&RD and MA&UD Dept. G.O.s — Indira Mahila Shakti & Vaddi Leni Runalu (GOIR)', te: 'తెలంగాణ PR&RD & MA&UD శాఖల G.O.లు — ఇందిర మహిళా శక్తి & వడ్డీ లేని రుణాలు (GOIR)' },
      citation: { en: 'Telangana PR&RD (SERP) & MA&UD (MEPMA) G.O.s on GOIR · SHG 0% Interest & Insurance Norms', te: 'తెలంగాణ PR&RD (SERP) & MA&UD (MEPMA) G.O.లు (GOIR) · SHG వడ్డీ లేని రుణ & బీమా నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana G.O.s governing 0% Vaddi Leni Runalu reimbursement, ₹10L accident + ₹2L loan insurance, and SHG micro-enterprise allocations.', te: 'వడ్డీ లేని రుణాలు (VLR), ₹10L ప్రమాద బీమా + ₹2L రుణ మాఫీ & మహిళా శక్తి వ్యాపార యూనిట్ల G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'SERP Telangana — Rural Women SHGs, Vaddi Leni Runalu & Stree Nidhi', te: 'SERP తెలంగాణ — గ్రామీణ మహిళా సంఘాలు, వడ్డీ లేని రుణాలు & స్త్రీ నిధి' },
      url: 'https://serp.telangana.gov.in/',
      verify: { en: 'Official rural Indira Mahila Shakti portal for Village Organizations, bank linkage loans, and SHG insurance.', te: 'గ్రామీణ మహిళా సంఘాలు, వడ్డీ లేని బ్యాంకు రుణాలు & బీమా అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'MEPMA Telangana — Urban Women SHGs & Enterprise Portal', te: 'MEPMA తెలంగాణ — పట్టణ మహిళా సంఘాలు & వ్యాపార పోర్టల్' },
      url: 'https://efms.serp.telangana.gov.in/MEPMATG/',
      verify: { en: 'Official urban SHG portal for GHMC and municipal Town-Level Federations, interest-free loans, and micro-enterprises.', te: 'GHMC & మున్సిపల్ పట్టణ మహిళా సంఘాల రుణాలు & ఉపాధి పథకాల పోర్టల్.' }
    }
  ],
  'indiramma-minority-mahila-yojana': [
    {
      type: 'act',
      title: { en: 'Telangana Minorities Welfare Dept. G.O.s — Indiramma Minority Mahila Yojana (GOIR)', te: 'తెలంగాణ మైనారిటీ సంక్షేమ శాఖ G.O.లు — ఇందిరమ్మ మైనారిటీ మహిళా యోజన (GOIR)' },
      citation: { en: 'Telangana Minorities Welfare Dept. G.O.s on GOIR · TGMFC ₹50,000 Grant & Sewing Machine Scheme', te: 'తెలంగాణ మైనారిటీ సంక్షేమ శాఖ G.O.లు (GOIR) · TGMFC ₹50,000 గ్రాంట్ & కుట్టు మెషిన్ల పథకం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana G.O.s defining 100% subsidy ₹50,000 grant eligibility, income ceiling (₹1.5L/₹2L), and District Collector selection norms.', te: '₹50,000 100% సబ్సిడీ గ్రాంట్ అర్హత, ఆదాయ పరిమితి & జిల్లా కలెక్టర్ ఎంపిక నిబంధనల G.O.లను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGMFC — Telangana Minorities Finance Corporation (Indiramma Mahila Yojana)', te: 'TGMFC — తెలంగాణ మైనారిటీ ఫైనాన్స్ కార్పొరేషన్ (ఇందిరమ్మ మహిళా యోజన)' },
      url: 'https://www.tgmfc.com',
      verify: { en: 'Official portal for ₹50,000 Indiramma Minority Mahila Yojana grants and free sewing machine notifications.', te: '₹50,000 ఇందిరమ్మ మైనారిటీ మహిళా గ్రాంట్ & ఉచిత కుట్టు మెషిన్ల అధికారిక పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva Official Portal (Income & Supporting Certificates)', te: 'తెలంగాణ మీసేవ పోర్టల్ (ఆదాయ & మరణ ధృవపత్రాలు)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain MeeSeva Income Certificate and Death Certificate required for vulnerable minority women grants.', te: 'దరఖాస్తుకు అవసరమైన మీసేవ ఆదాయ & మరణ ధృవపత్రాలు పొందండి.' }
    }
  ],
  'sadarem-disability-certificate': [
    {
      type: 'act',
      title: { en: 'Rights of Persons with Disabilities (RPwD) Act, 2016', te: 'దివ్యాంగుల హక్కుల చట్టం (RPwD Act), 2016' },
      citation: { en: 'Central Act No. 49 of 2016 · Sec. 57–59 (Certification & Appeal) & Sec. 32/34 (Reservations)', te: 'కేంద్ర చట్టం నం. 49/2016 · సెక్షన్ 57–59 (ధృవీకరణ & అప్పీల్) & సెక్షన్ 32/34 (రిజర్వేషన్లు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13684',
      verify: { en: 'Verify the 21 benchmark disabilities (≥ 40%), Medical Board certification rules, Appellate Board appeal right (Sec. 59), and 4% job / 5% college quotas.', te: '21 రకాల వైకల్యాలు (≥ 40%), మెడికల్ బోర్డు ధృవీకరణ, సెక్షన్ 59 అప్పీల్ హక్కు & 4% ఉద్యోగ / 5% విద్యా రిజర్వేషన్లను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana SADAREM — Official Disability Assessment & Certificate Portal', te: 'తెలంగాణ సదరం (SADAREM) — అధికారిక దివ్యాంగ ధృవీకరణ పోర్టల్' },
      url: 'https://sadarem.telangana.gov.in/',
      verify: { en: 'Verify Medical Board camp schedules, track SADAREM assessment status, and download your disability certificate.', te: 'మెడికల్ బోర్డు క్యాంపు వివరాలు, సదరం స్థితి & సర్టిఫికెట్ డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Cheyutha Social Security Pensions — Beneficiary Status Search', te: 'చేయూత సామాజిక భద్రతా పెన్షన్లు — లబ్ధిదారుల స్థితి శోధన' },
      url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx',
      verify: { en: 'Search your ₹4,016/month Cheyutha PwD pension sanction and monthly disbursement record.', te: 'నెలకు ₹4,016 చేయూత దివ్యాంగ పెన్షన్ మంజూరు & చెల్లింపు స్థితి తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'Telangana MeeSeva Portal (SADAREM Medical Board Slot Booking)', te: 'తెలంగాణ మీసేవ (సదరం మెడికల్ బోర్డు స్లాట్ బుకింగ్)' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Book District Government Hospital SADAREM assessment slots and appellate re-assessment requests.', te: 'జిల్లా ఆసుపత్రి సదరం స్లాట్ బుకింగ్ & అప్పిలేట్ బోర్డు దరఖాస్తు కోసం.' }
    }
  ],
  'national-udid-card-telangana': [
    {
      type: 'act',
      title: { en: 'Rights of Persons with Disabilities (RPwD) Act, 2016 & RPwD Rules, 2017 (National UDID)', te: 'దివ్యాంగుల హక్కుల చట్టం (RPwD Act), 2016 & నిబంధనలు, 2017 (జాతీయ UDID)' },
      citation: { en: 'Central Act No. 49 of 2016 · Sec. 58(3) (All-India Validity) & RPwD Rules, 2017 (Rule 18)', te: 'కేంద్ర చట్టం నం. 49/2016 · సెక్షన్ 58(3) (దేశవ్యాప్త చెల్లుబాటు) & RPwD నిబంధనలు, 2017' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13684',
      verify: { en: 'Verify statutory all-India validity of the Unique Disability ID (UDID) certificate across all States and UTs for railway concessions and central benefits.', te: 'దేశవ్యాప్తంగా అన్ని రాష్ట్రాల్లో UDID సర్టిఫికెట్ చెల్లుబాటు (సెక్షన్ 58(3)) & కేంద్ర ప్రయోజనాల చట్టపరమైన ఆధారం చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'Swavlamban (DEPwD) — National UDID Card Direct Online Application', te: 'స్వావలంబన్ — జాతీయ UDID కార్డు నేరుగా ఆన్‌లైన్ దరఖాస్తు' },
      url: 'https://swavlambancard.gov.in/pwd/apply',
      verify: { en: 'Apply free online to link your Telangana SADAREM certificate, track CMO verification, and download e-UDID.', te: 'మీ సదరం సర్టిఫికెట్‌ను లింక్ చేసి ఉచిత జాతీయ UDID కార్డు పొందడానికి దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana SADAREM Official Portal (Source Disability Record)', te: 'తెలంగాణ సదరం అధికారిక పోర్టల్ (మూల వైకల్య రికార్డు)' },
      url: 'https://sadarem.telangana.gov.in/',
      verify: { en: 'Download your existing Telangana SADAREM certificate required for seamless UDID conversion.', te: 'UDID మార్పిడికి అవసరమైన తెలంగాణ సదరం సర్టిఫికెట్ డౌన్‌లోడ్ చేసుకోండి.' }
    }
  ]
};
