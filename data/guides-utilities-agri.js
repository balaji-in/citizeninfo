// Dedicated Single-Topic Guides: Mahalakshmi LPG, Electricity Connections, PM Surya Ghar Solar,
// HMWSSB Water Supply, Rythu Bharosa, Rythu Bima Insurance, 1962 Vet/Dairy/Fisheries, and Marriage Registration.

export const UTILITY_AGRI_GUIDES = [
  {
    id: 'mahalakshmi-lpg',
    category: 'social-welfare',
    subcategoryId: 'six-guarantees',
    subcategory: { en: 'Gruha Jyothi & Mahalakshmi Guarantees', te: 'గృహ జ్యోతి & మహాలక్ష్మి గ్యారెంటీలు' },
    deptId: 'civil-supplies',
    officeType: 'praja-palana',
    checklistId: 'gruha-jyothi-lpg',
    lastEdited: '23 December 2026',
    title: { en: 'Mahalakshmi ₹500 LPG Gas Cylinder Subsidy', te: 'మహాలక్ష్మి ₹500 గ్యాస్ సిలిండర్ సబ్సిడీ పథకం' },
    summary: {
      en: 'How eligible Telangana White Ration Card households receive domestic LPG cylinders at an effective cost of ₹500 through Direct Benefit Transfer (DBT) bank subsidy.',
      te: 'తెల్ల రేషన్ కార్డు ఉన్న అర్హులైన తెలంగాణ కుటుంబాలు DBT సబ్సిడీ ద్వారా ₹500కే గృహ వినియోగ గ్యాస్ సిలిండర్ పొందే పూర్తి విధానం.'
    },
    facts: {
      en: [
        { label: 'Effective Cost', value: '₹500 per domestic cylinder' },
        { label: 'Payout Method', value: 'DBT to Aadhaar-seeded bank account' },
        { label: 'Who Qualifies', value: 'White Ration Card (FSC) + Active LPG' },
        { label: 'Gas Companies', value: 'Indane · HP Gas · Bharatgas' }
      ],
      te: [
        { label: 'అంతిమ ధర', value: 'సిలిండర్ ₹500 మాత్రమే' },
        { label: 'చెల్లింపు విధానం', value: 'ఆధార్ లింక్ బ్యాంకు ఖాతాకు DBT' },
        { label: 'అర్హత', value: 'తెల్ల రేషన్ కార్డు (FSC) + యాక్టివ్ గ్యాస్' },
        { label: 'గ్యాస్ సంస్థలు', value: 'ఇండేన్ · హెచ్‌పీ · భారత్‌గ్యాస్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Subsidy Component', 'Amount / Rule', 'How It Works'], te: ['సబ్సిడీ అంశం', 'మొత్తం / నియమం', 'అమలు విధానం'] },
      rows: {
        en: [
          ['Effective Cost per Domestic Cylinder', '₹500 (14.2 kg refill)', 'Pay full refill price at delivery; subsidy is refunded via DBT'],
          ['State DBT Subsidy Credit', 'Market price minus ₹500 (after Central subsidy)', 'Auto-credited to Aadhaar-seeded bank account within ~3–7 days'],
          ['Annual Subsidised Cylinder Quota', 'Based on past 3-year household average', 'Matched automatically with Indane, HP Gas, or Bharatgas'],
          ['Praja Palana Linkage / Correction', '₹0 (Free at MPDO / Municipal / GHMC desk)', 'Submit FSC, Aadhaar & LPG Passbook if unlinked']
        ],
        te: [
          ['గృహ గ్యాస్ సిలిండర్ అంతిమ ధర', '₹500 (14.2 కిలోల సిలిండర్)', 'డెలివరీ వద్ద పూర్తి ధర చెల్లించండి; మిగిలినది DBT లో వస్తుంది'],
          ['రాష్ట్ర DBT సబ్సిడీ జమ', 'మార్కెట్ ధర మైనస్ ₹500 (కేంద్ర సబ్సిడీ పోను)', 'ఆధార్ లింక్ బ్యాంకు ఖాతాలో ~3–7 రోజుల్లో జమ అవుతుంది'],
          ['వార్షిక సబ్సిడీ సిలిండర్ల పరిమితి', 'గత 3 ఏళ్ల సగటు వినియోగం ఆధారంగా', 'ఇండేన్, హెచ్‌పీ లేదా భారత్‌గ్యాస్ రికార్డులతో సరిపోల్చుతారు'],
          ['ప్రజా పాలన లింక్ / సవరణ ఫీజు', '₹0 (MPDO / మున్సిపల్ / GHMC లో ఉచితం)', 'లింక్ కాకపోతే FSC, ఆధార్ & గ్యాస్ పాస్‌బుక్ సమర్పించండి']
        ]
      }
    },
    eligibility: {
      en: [
        'White Ration Card & Active LPG: Household must hold a valid Telangana White Ration Card (Food Security Card) and an active domestic LPG connection (Indane, HP Gas, or Bharatgas) in a family member’s name.',
        'Annual Cylinder Quota: Eligible annual subsidised cylinder count is calculated from your household’s past 3-year average LPG refill usage.',
        'Mandatory eKYC & NPCI Seeding: Biometric eKYC at your LPG distributor and active NPCI Aadhaar seeding on your bank account are required for subsidy credit.'
      ],
      te: [
        'తెల్ల రేషన్ కార్డు & యాక్టివ్ గ్యాస్: తెలంగాణ తెల్ల రేషన్ కార్డు (FSC) మరియు కుటుంబ సభ్యుల పేరుపై యాక్టివ్ గృహ గ్యాస్ కనెక్షన్ (ఇండేన్/హెచ్‌పీ/భారత్‌గ్యాస్) ఉండాలి.',
        'వార్షిక సిలిండర్ల పరిమితి: గత 3 ఏళ్ల సగటు వినియోగం ఆధారంగా ఏడాదికి సబ్సిడీ సిలిండర్ల సంఖ్య నిర్ణయించబడుతుంది.',
        'తప్పనిసరి eKYC & NPCI సీడింగ్: గ్యాస్ ఏజెన్సీలో eKYC మరియు బ్యాంకులో NPCI ఆధార్ సీడింగ్ పూర్తి చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Check your Praja Palana application status online at prajapalana.telangana.gov.in/Applicationstatus.',
        'If your LPG Consumer Number was missing or incorrect during Praja Palana, visit your nearest MPDO Office or Municipal / GHMC Circle Praja Palana Seva Kendra (see Nearest Office card below) with your FSC, Aadhaar, and Gas Passbook.',
        'Pay the full market price when the cylinder is delivered—the subsidy amount above ₹500 is automatically credited directly to your Aadhaar-seeded bank account within a few days.'
      ],
      te: [
        'prajapalana.telangana.gov.in/Applicationstatus లో మీ ప్రజా పాలన స్థితిని తనిఖీ చేయండి.',
        'గ్యాస్ కన్జ్యూమర్ నంబర్ తప్పుగా నమోదైతే సమీప MPDO లేదా GHMC ప్రజా పాలన సేవా కేంద్రంలో సరిచేయించుకోండి.',
        'సిలిండర్ డెలివరీ సమయంలో పూర్తి ధర చెల్లించండి—₹500 పైబడిన సబ్సిడీ నేరుగా మీ బ్యాంకు ఖాతాలో జమ అవుతుంది.'
      ]
    },
    tips: {
      en: 'If subsidy fails to credit after 10 days, verify your LPG distributor eKYC first and ask your bank branch to confirm “NPCI Aadhaar Mapper” is active.',
      te: '10 రోజుల్లో సబ్సిడీ రాకపోతే గ్యాస్ ఏజెన్సీలో eKYC మరియు బ్యాంకులో NPCI ఆధార్ సీడింగ్ తనిఖీ చేయించుకోండి.'
    },
    officialLinks: [
      { label: 'Praja Palana Application Status', url: 'https://prajapalana.telangana.gov.in/Applicationstatus' },
      { label: 'Telangana EPDS — Check White Ration Card', url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch' }
    ],
    related: ['gruha-jyothi', 'tgsrtc-free-bus', 'white-ration-card']
  },
  {
    id: 'electricity-connections',
    category: 'utilities-civic',
    subcategoryId: 'electricity-solar',
    subcategory: { en: 'Electricity Connections & Rooftop Solar', te: 'విద్యుత్ కనెక్షన్లు & రూఫ్‌టాప్ సోలార్' },
    deptId: 'energy',
    officeType: 'praja-palana',
    checklistId: 'gruha-jyothi-lpg',
    lastEdited: '23 December 2026',
    title: { en: 'Electricity New Connection, Title Transfer & Billing (TGSPDCL / TGNPDCL)', te: 'కొత్త విద్యుత్ కనెక్షన్, మీటర్ పేరు మార్పు & బిల్లు చెల్లింపు (TGSPDCL / TGNPDCL)' },
    summary: {
      en: 'Applying for a new LT domestic or commercial electricity connection under fixed-charge rules, transferring meter ownership after buying a property, paying bills online, and reporting outages on 1912.',
      te: 'TGSPDCL & TGNPDCL లో కొత్త విద్యుత్ మీటర్, ఇల్లు కొన్న తర్వాత మీటర్ పేరు మార్పు (Title Transfer), ఆన్‌లైన్ బిల్లు చెల్లింపు & 1912 విద్యుత్ ఫిర్యాదులు.'
    },
    facts: {
      en: [
        { label: '24×7 Power Helpline', value: '1912 (Outages, Fuse & Billing)' },
        { label: 'South / Hyderabad', value: 'TGSPDCL (tgsouthernpower.org)' },
        { label: 'North / East TG', value: 'TGNPDCL (tgnpdcl.com)' },
        { label: 'Title Transfer Proof', value: 'Sale Deed + ₹100 Indemnity Bond' }
      ],
      te: [
        { label: '24×7 విద్యుత్ హెల్ప్‌లైన్', value: '1912 (ఫ్యూజ్ & బిల్లు ఫిర్యాదులు)' },
        { label: 'దక్షిణ / హైదరాబాద్', value: 'TGSPDCL (tgsouthernpower.org)' },
        { label: 'ఉత్తర / తూర్పు జిల్లాలకు', value: 'TGNPDCL (tgnpdcl.com)' },
        { label: 'పేరు మార్పు పత్రం', value: 'సేల్ డీడ్ + ₹100 ఇండెమ్నిటీ బాండ్' }
      ]
    },
    eligibility: {
      en: [
        'Which Utility Serves Your District: Greater Hyderabad, Rangareddy, Medchal, Sangareddy, Mahabubnagar, Nalgonda, Suryapet, Vikarabad, Siddipet, Nagarkurnool, Gadwal, Wanaparthy, Narayanpet, Yadadri, Medak = TGSPDCL. Warangal, Hanumakonda, Karimnagar, Khammam, Nizamabad, Adilabad, Mancherial, Peddapalli, Jagtial, Kamareddy & northern districts = TGNPDCL.',
        'Fixed-Charge New Connection Reform: Standard LT domestic connections near existing poles follow transparent TGERC fixed slabs (~₹500 up to 1 kW; slab rates up to 5 kW) rather than arbitrary line estimates.',
        'Meter Title Transfer (Name Change): New homeowners can transfer the USC electricity meter into their name online using their Registered Sale Deed, Property Tax receipt, and a ₹100 Non-Judicial Stamp Paper Indemnity Bond.'
      ],
      te: [
        'మీ విద్యుత్ సంస్థ: హైదరాబాద్, రంగారెడ్డి, మేడ్చల్, నల్గొండ, మహబూబ్‌నగర్ & దక్షిణ జిల్లాలకు TGSPDCL; వరంగల్, కరీంనగర్, ఖమ్మం, నిజామాబాద్, ఆదిలాబాద్ & ఉత్తర జిల్లాలకు TGNPDCL.',
        'స్థిర ఛార్జీల విధానం: సమీప స్తంభం వద్ద కొత్త గృహ కనెక్షన్లకు TGERC స్థిర రుసుములు వర్తిస్తాయి.',
        'మీటర్ పేరు మార్పు: ఆస్తి కొనుగోలు తర్వాత సేల్ డీడ్, ఇంటి పన్ను రసీదు & ₹100 ఇండెమ్నిటీ బాండ్‌తో ఆన్‌లైన్‌లో పేరు మార్చుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For Online Bill Payment: Pay directly on TGSPDCL (tgsouthernpower.org/pay-your-bill) or TGNPDCL (tgnpdcl.com/Menu/OnlinePayBIll) using your 9-digit USC Number.',
        'For New Connection, Load Enhancement, Category Change (LT-II to LT-I), or Name Transfer: Submit online on the TGSPDCL Online CSC Portal (webportal.tgsouthernpower.org/onlinecsc/) or TGNPDCL Consumer Portal / MeeSeva.',
        'For faulty meters, high-bill disputes, or transformer outages: Call 1912 (24×7) and save your Complaint Docket Number.'
      ],
      te: [
        'ఆన్‌లైన్ బిల్లు చెల్లింపు కోసం మీ 9 అంకెల USC నంబర్‌తో TGSPDCL లేదా TGNPDCL పోర్టల్ ఉపయోగించండి.',
        'కొత్త కనెక్షన్, లోడ్ పెంపు లేదా పేరు మార్పు కోసం TGSPDCL Online CSC పోర్టల్ లేదా మీసేవలో దరఖాస్తు చేయండి.',
        'మీటర్ లోపం లేదా కరెంటు అంతరాయంపై 24×7 హెల్ప్‌లైన్ 1912కు కాల్ చేయండి.'
      ]
    },
    tips: {
      en: 'High-rise apartments (>15m/18m) and commercial complexes with heavy transformers require statutory Chief Electrical Inspectorate (CEIG) safety approval before energization.',
      te: 'బహుళ అంతస్తుల భవనాలు (>15మీ/18మీ) మరియు పెద్ద ట్రాన్స్‌ఫార్మర్లకు CEIG విద్యుత్ భద్రతా అనుమతి తప్పనిసరి.'
    },
    officialLinks: [
      { label: 'TGSPDCL Online CSC (New Connection & Title Transfer)', url: 'https://webportal.tgsouthernpower.org/onlinecsc/' },
      { label: 'TGSPDCL Online Bill Payment', url: 'https://tgsouthernpower.org/pay-your-bill' },
      { label: 'TGNPDCL Online Bill Payment (Northern Districts)', url: 'https://tgnpdcl.com/Menu/OnlinePayBIll' },
      { label: 'TGNPDCL Know Your LT Bill', url: 'https://tgnpdcl.com/Menu/KnowYourBillLT' }
    ],
    related: ['pm-surya-ghar-solar', 'gruha-jyothi', 'hmwssb-water-supply']
  },
  {
    id: 'pm-surya-ghar-solar',
    category: 'utilities-civic',
    subcategoryId: 'electricity-solar',
    subcategory: { en: 'Electricity Connections & Rooftop Solar', te: 'విద్యుత్ కనెక్షన్లు & రూఫ్‌టాప్ సోలార్' },
    deptId: 'energy',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'PM Surya Ghar Rooftop Solar Subsidy (₹78,000) & Net Metering', te: 'పీఎం సూర్య ఘర్ రూఫ్‌టాప్ సోలార్ సబ్సిడీ (₹78,000) & నెట్ మీటరింగ్' },
    summary: {
      en: 'Claim ₹30,000 to ₹78,000 direct central subsidy to install rooftop solar on your Telangana home (plus ₹18,000/kW for apartment RWA common areas) with TGSPDCL/TGNPDCL bi-directional net metering.',
      te: 'తెలంగాణలోని ఇళ్లపై రూఫ్‌టాప్ సోలార్ ఏర్పాటుకు ₹30,000 నుండి ₹78,000 వరకు సబ్సిడీ (అపార్ట్‌మెంట్ RWAలకు kWకు ₹18,000) మరియు నెట్ మీటరింగ్ పూర్తి విధానం.'
    },
    facts: {
      en: [
        { label: '1 kW / 2 kW Subsidy', value: '₹30,000 (1 kW) · ₹60,000 (2 kW)' },
        { label: '3 kW & Above', value: '₹78,000 (Maximum Residential Subsidy)' },
        { label: 'RWA Common Areas', value: '₹18,000 / kW (up to 500 kW)' },
        { label: 'Official Portal', value: 'pmsuryaghar.gov.in' }
      ],
      te: [
        { label: '1 kW / 2 kW సబ్సిడీ', value: '₹30,000 (1 kW) · ₹60,000 (2 kW)' },
        { label: '3 kW & పైబడి', value: '₹78,000 (గరిష్ట గృహ సబ్సిడీ)' },
        { label: 'RWA కామన్ ఏరియా', value: 'kWకు ₹18,000 (500 kW వరకు)' },
        { label: 'అధికారిక పోర్టల్', value: 'pmsuryaghar.gov.in' }
      ]
    },
    ratesTable: {
      headers: { en: ['Solar System Capacity', 'Central DBT Subsidy', 'Typical Monthly Generation'], te: ['సోలార్ ప్లాంట్ సామర్థ్యం', 'కేంద్ర DBT సబ్సిడీ', 'అంచనా నెలవారీ విద్యుత్'] },
      rows: {
        en: [
          ['1 kW Residential Rooftop', '₹30,000', '~110–125 units/month (small homes)'],
          ['2 kW Residential Rooftop', '₹60,000', '~220–250 units/month (medium homes)'],
          ['3 kW & Above (Residential Cap)', '₹78,000 (max subsidy)', '~330–375+ units/month (with net metering)'],
          ['RWA / Group Housing Common Area', '₹18,000 / kW (up to 500 kW)', 'Covers apartment lifts, corridors & EV charging']
        ],
        te: [
          ['1 kW గృహ రూఫ్‌టాప్', '₹30,000', 'నెలకు ~110–125 యూనిట్లు (చిన్న ఇళ్లు)'],
          ['2 kW గృహ రూఫ్‌టాప్', '₹60,000', 'నెలకు ~220–250 యూనిట్లు (మధ్యస్థ ఇళ్లు)'],
          ['3 kW & పైబడి (గరిష్ట పరిమితి)', '₹78,000 (గరిష్ట సబ్సిడీ)', 'నెలకు ~330–375+ యూనిట్లు (నెట్ మీటరింగ్‌తో)'],
          ['RWA / అపార్ట్‌మెంట్ కామన్ ఏరియా', 'kWకు ₹18,000 (500 kW వరకు)', 'లిఫ్టులు, కారిడార్ లైట్లు & EV ఛార్జింగ్ కోసం']
        ]
      }
    },
    eligibility: {
      en: [
        'Eligible Rooftop Homes: Any Indian citizen owning a house with a shadow-free roof and an active domestic LT-I electricity connection (TGSPDCL or TGNPDCL) in Telangana.',
        'Net Metering Credit: Excess solar electricity exported to the grid during daytime offsets your night-time consumption on your monthly DISCOM bill.',
        'Empanelled Vendor & DCR Panels: To claim the ₹30,000–₹78,000 subsidy, you MUST install Made-in-India DCR solar panels through a DISCOM-empanelled vendor listed on pmsuryaghar.gov.in.'
      ],
      te: [
        'అర్హత గల ఇళ్లు: నీడ పడని టెర్రస్ ఉన్న సొంత ఇల్లు మరియు యాక్టివ్ TGSPDCL / TGNPDCL గృహ విద్యుత్ కనెక్షన్ ఉన్న తెలంగాణ నివాసి ఎవరైనా అర్హులు.',
        'నెట్ మీటరింగ్: పగలు ఉత్పత్తి అయిన అదనపు విద్యుత్ గ్రిడ్‌కు వెళ్లి మీ నెలవారీ బిల్లులో సర్దుబాటు అవుతుంది.',
        'ఎంప్యానెల్ విక్రేత & DCR ప్యానెళ్లు: సబ్సిడీ పొందడానికి pmsuryaghar.gov.in లో నమోదైన విక్రేత ద్వారా DCR సోలార్ ప్యానెళ్లు మాత్రమే అమర్చాలి.'
      ]
    },
    steps: {
      en: [
        'Register on pmsuryaghar.gov.in selecting State = Telangana, your DISCOM (TGSPDCL or TGNPDCL), and your 9-digit Electricity USC Number.',
        'Submit the online Rooftop Solar application and await online Technical Feasibility approval from your DISCOM.',
        'Choose an empanelled vendor from the portal list, complete installation using DCR modules, and upload plant details to request Net Meter installation.',
        'After TGSPDCL/TGNPDCL installs the bi-directional net meter and issues the Commissioning Certificate, submit your bank details on the portal—the ₹30k–₹78k subsidy credits directly within ~30 days.'
      ],
      te: [
        'pmsuryaghar.gov.in లో తెలంగాణ, మీ DISCOM & 9 అంకెల USC నంబర్‌తో రిజిస్టర్ చేయండి.',
        'ఆన్‌లైన్ ఫీజిబిలిటీ ఆమోదం పొందండి.',
        'పోర్టల్‌లోని ఎంప్యానెల్ విక్రేత ద్వారా DCR సోలార్ ప్లాంట్ అమర్చి నెట్ మీటర్ కోసం దరఖాస్తు చేయండి.',
        'నెట్ మీటర్ కమిషనింగ్ తర్వాత బ్యాంకు వివరాలు నమోదు చేస్తే ~30 రోజుల్లో ₹30k–₹78k సబ్సిడీ ఖాతాలో జమ అవుతుంది.'
      ]
    },
    tips: {
      en: 'Low-interest collateral-free solar loans (~7% p.a.) up to ₹2 Lakh are available from PSU banks directly through the JanSamarth integration on pmsuryaghar.gov.in.',
      te: 'pmsuryaghar.gov.in ద్వారా ప్రభుత్వ బ్యాంకుల నుండి తక్కువ వడ్డీకి (సుమారు 7%) ₹2 లక్షల వరకు తనఖా లేని సోలార్ రుణాలు అందుబాటులో ఉన్నాయి.'
    },
    officialLinks: [
      { label: 'PM Surya Ghar Official National Portal', url: 'https://pmsuryaghar.gov.in' },
      { label: 'TGSPDCL Consumer Portal', url: 'https://webportal.tgsouthernpower.org/onlinecsc/' },
      { label: 'TGNPDCL Consumer Portal', url: 'https://tgnpdcl.com/Menu/OnlinePayBIll' }
    ],
    related: ['electricity-connections', 'gruha-jyothi', 'rwa-resident-welfare']
  },
  {
    id: 'hmwssb-water-supply',
    category: 'utilities-civic',
    subcategoryId: 'water-supply',
    subcategory: { en: 'Drinking Water & Sewerage (HMWSSB)', te: 'తాగునీరు & డ్రైనేజీ (HMWSSB)' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'gruha-jyothi-lpg',
    lastEdited: '23 December 2026',
    title: { en: 'HMWSSB Water Connection, Tankers & 20,000L Free Drinking Water', te: 'HMWSSB నల్లా కనెక్షన్, ట్యాంకర్లు & 20,000 లీటర్ల ఉచిత తాగునీరు' },
    summary: {
      en: 'How Greater Hyderabad residents get 20,000 litres/month free drinking water via CAN–Aadhaar linkage, apply for a new Single Window water & sewerage connection, pay bills, or book HMWSSB tankers on 155313.',
      te: 'హైదరాబాద్ నివాసితులు నెలకు 20,000 లీటర్ల ఉచిత తాగునీటి కోసం CAN–ఆధార్ లింక్ చేయడం, కొత్త నల్లా & డ్రైనేజీ కనెక్షన్, ఆన్‌లైన్ బిల్లు చెల్లింపు & 155313 ట్యాంకర్ బుకింగ్.'
    },
    facts: {
      en: [
        { label: '24×7 Water Helpline', value: '155313 (Metro Customer Care)' },
        { label: 'Free Water Limit', value: '20,000 litres/month (Domestic)' },
        { label: 'Key Prerequisite', value: 'Working water meter + CAN–Aadhaar' },
        { label: 'Rural Water Helpline', value: '1800-599-4007 (Mission Bhagiratha)' }
      ],
      te: [
        { label: '24×7 నీటి హెల్ప్‌లైన్', value: '155313 (HMWSSB)' },
        { label: 'ఉచిత నీటి పరిమితి', value: 'నెలకు 20,000 లీటర్లు (గృహ)' },
        { label: 'తప్పనిసరి నిబంధన', value: 'పనిచేసే మీటర్ + CAN–ఆధార్ లింక్' },
        { label: 'గ్రామీణ తాగునీరు', value: '1800-599-4007 (మిషన్ భగీరథ)' }
      ]
    },
    eligibility: {
      en: [
        '20,000L Free Water Scheme (GHMC / HMWSSB): Applies to all domestic residential connections (independent homes and individual apartment flats via bulk-meter Aadhaar mapping) that have a functional water meter and complete CAN–Aadhaar verification.',
        'Slum Domestic Connections: Exempt from meter installation—automatically receive 20,000 litres free.',
        'Outside Hyderabad: Non-GHMC municipalities manage tap connections via CDMA eMunicipal (emunicipal.telangana.gov.in), while rural villages receive Mission Bhagiratha piped water (helpline 1800-599-4007).'
      ],
      te: [
        '20,000L ఉచిత నీటి పథకం (HMWSSB): పనిచేసే వాటర్ మీటర్ కలిగి ఉండి CAN–ఆధార్ వెరిఫికేషన్ పూర్తి చేసిన హైదరాబాద్ గృహ వినియోగదారులకు నెలకు 20,000 లీటర్లు ఉచితం.',
        'బస్తీ నివాసాలకు మీటర్ లేకుండానే 20,000 లీటర్ల ఉచిత నీరు వర్తిస్తుంది.',
        'హైదరాబాద్ వెలుపల మున్సిపాలిటీలకు CDMA eMunicipal, గ్రామాలకు మిషన్ భగీరథ (1800-599-4007) సేవలు అందిస్తాయి.'
      ]
    },
    steps: {
      en: [
        'To activate 20,000L Free Water: Open HMWSSB Aadhaar Verification (bms.hyderabadwater.gov.in/20kl/AadharVerification), enter your 9-digit CAN number, and complete Aadhaar OTP linkage (ensure a working meter is fitted).',
        'For a New Water & Sewerage Connection: Apply online via HMWSSB Single Window Cell (hyderabadwater.gov.in) uploading your registered Sale Deed, Property Tax PTIN, and site plan.',
        'To pay bills or book a subsidized HMWSSB water tanker (5,000L / 10,000L) or report sewage overflow: Call 155313 or use the HMWSSB Bill Pay link below.'
      ],
      te: [
        '20,000L ఉచిత నీటి కోసం bms.hyderabadwater.gov.in/20kl/AadharVerification లో మీ 9 అంకెల CAN నంబర్‌తో ఆధార్ లింక్ చేయండి.',
        'కొత్త నల్లా & డ్రైనేజీ కనెక్షన్ కోసం HMWSSB సింగిల్ విండో పోర్టల్‌లో సేల్ డీడ్ & PTIN తో దరఖాస్తు చేయండి.',
        'బిల్లు చెల్లింపు, ట్యాంకర్ బుకింగ్ లేదా డ్రైనేజీ పొంగిపొర్లుతున్న ఫిర్యాదులకు 155313కు కాల్ చేయండి.'
      ]
    },
    tips: {
      en: 'Apartment complexes with a single bulk CAN can still claim 20,000L × number of flats free by registering each flat owner/tenant’s Aadhaar against the building CAN on the HMWSSB 20KL portal.',
      te: 'ఒకే బల్క్ CAN ఉన్న అపార్ట్‌మెంట్లు ప్రతి ఫ్లాట్ ఆధార్‌ను లింక్ చేయడం ద్వారా ఫ్లాట్‌కు 20,000 లీటర్ల చొప్పున ఉచిత నీరు పొందవచ్చు.'
    },
    officialLinks: [
      { label: 'HMWSSB 20,000L Free Water Aadhaar Verification', url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification' },
      { label: 'HMWSSB Apply for New Water & Sewerage Connection', url: 'https://www.hyderabadwater.gov.in/en/' },
      { label: 'HMWSSB Online Water Bill Payment', url: 'https://www.hyderabadwater.gov.in/en/index.php/services/customers-services/pay-bill-billdesk' }
    ],
    related: ['electricity-connections', 'property-tax-ghmc', 'environment-water-walta']
  },
  {
    id: 'rythu-bharosa',
    category: 'land-agriculture',
    subcategoryId: 'farmer-support',
    subcategory: { en: 'Rythu Bharosa & Rythu Bima Insurance', te: 'రైతు భరోసా & రైతు బీమా' },
    deptId: 'agriculture',
    officeType: 'agriculture',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'Rythu Bharosa (₹12,000/Acre) & Indiramma Atma Bharosa', te: 'రైతు భరోసా (ఎకరానికి ₹12,000) & ఇందిరమ్మ ఆత్మీయ భరోసా' },
    summary: {
      en: 'Seasonal investment support of ₹12,000/acre/year for cultivable agricultural land recorded on Bhu Bharati, plus ₹12,000/year Indiramma Atma Bharosa for landless agricultural labour families.',
      te: 'భూ భారతిలో నమోదైన సాగు భూమికి ఏటా ఎకరానికి ₹12,000 రైతు భరోసా మరియు భూమి లేని వ్యవసాయ కూలీ కుటుంబాలకు ఏటా ₹12,000 ఇందిరమ్మ ఆత్మీయ భరోసా.'
    },
    facts: {
      en: [
        { label: 'Farmer Grant', value: '₹12,000/acre/yr (₹6,000 × 2 seasons)' },
        { label: 'Landless Agri Worker', value: '₹12,000/yr (Indiramma Atma Bharosa)' },
        { label: 'Disbursement', value: 'Direct Bank Transfer (NPCI DBT)' },
        { label: 'Kisan Helpline', value: '1800-180-1551 · 040-23383520' }
      ],
      te: [
        { label: 'రైతు సహాయం', value: 'ఎకరానికి ఏటా ₹12,000 (సీజన్‌కు ₹6,000)' },
        { label: 'వ్యవసాయ కూలీలకు', value: 'ఏటా ₹12,000 (ఆత్మీయ భరోసా)' },
        { label: 'చెల్లింపు విధానం', value: 'నేరుగా బ్యాంకు ఖాతాకు (NPCI DBT)' },
        { label: 'కిసాన్ హెల్ప్‌లైన్', value: '1800-180-1551 · 040-23383520' }
      ]
    },
    eligibility: {
      en: [
        'Rythu Bharosa: Pattadar farmers owning cultivable agricultural land (including RoFR tribal pattas) recorded on Bhu Bharati. Non-agricultural plots, real-estate layouts, hillocks, and mining land are excluded.',
        'Indiramma Atma Bharosa: Landless rural agricultural labourer households (owning zero agricultural land and having worked ≥20 days under MGNREGS) receive ₹12,000/year in two ₹6,000 instalments.',
        'Quality Seed & Fertilizer Protection: Always obtain a printed GST bill showing batch/lot number; report spurious seeds to your Mandal Agriculture Officer (MAO) or 040-23383520.'
      ],
      te: [
        'రైతు భరోసా: భూ భారతిలో నమోదైన సాగుకు యోగ్యమైన వ్యవసాయ భూమి (RoFR పట్టాలు సహా) ఉన్న రైతులు అర్హులు. రియల్ ఎస్టేట్ ప్లాట్లు & సాగు కాని భూములకు వర్తించదు.',
        'ఇందిరమ్మ ఆత్మీయ భరోసా: వ్యవసాయ భూమి లేని, MGNREGS లో కనీసం 20 రోజులు పనిచేసిన గ్రామీణ కూలీ కుటుంబాలకు ఏటా ₹12,000.',
        'విత్తన భద్రత: విత్తనాలు కొన్నప్పుడు బ్యాచ్ నంబర్ ఉన్న బిల్లు తప్పక తీసుకోండి.'
      ]
    },
    steps: {
      en: [
        'Verify your Pattadar Passbook and cultivable survey numbers on Bhu Bharati (bhubharati.telangana.gov.in/homePage?lang=en).',
        'Meet your village Agriculture Extension Officer (AEO) at your cluster Rythu Vedika with Pattadar Passbook, Aadhaar, and NPCI-seeded bank passbook to confirm beneficiary enrollment.',
        'For Indiramma Atma Bharosa: Confirm inclusion in the Gram Sabha verified landless MGNREGS worker list with your Panchayat Secretary / MPDO.'
      ],
      te: [
        'భూ భారతి పోర్టల్‌లో మీ పట్టాదార్ పాస్‌బుక్ & సర్వే నంబర్లను సరిచూసుకోండి.',
        'మీ గ్రామ రైతు వేదికలో AEO ను కలిసి పాస్‌బుక్, ఆధార్ & NPCI బ్యాంకు ఖాతా నమోదు నిర్ధారించుకోండి.',
        'ఆత్మీయ భరోసా కోసం గ్రామ సభ / పంచాయతీ సెక్రటరీ వద్ద జాబితా తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'If your Rythu Bharosa payout fails even though your land is eligible, check if your bank account lost NPCI Aadhaar mapping or was frozen for KYC inactivity.',
      te: 'అర్హత ఉన్నా డబ్బులు పడకపోతే బ్యాంకు ఖాతాలో NPCI ఆధార్ సీడింగ్ లేదా KYC స్థితిని తనిఖీ చేయించుకోండి.'
    },
    officialLinks: [
      { label: 'Rythu Bharosa Official Portal', url: 'https://rythubharosa.telangana.gov.in' },
      { label: 'Telangana Agriculture Department', url: 'https://agri.telangana.gov.in' },
      { label: 'Bhu Bharati Land Records Portal', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' }
    ],
    related: ['rythu-bima-insurance', 'bhu-bharati-land-records', 'livestock-vet-dairy-fisheries']
  },
  {
    id: 'rythu-bima-insurance',
    category: 'land-agriculture',
    subcategoryId: 'farmer-support',
    subcategory: { en: 'Rythu Bharosa & Rythu Bima Insurance', te: 'రైతు భరోసా & రైతు బీమా' },
    deptId: 'agriculture',
    officeType: 'agriculture',
    checklistId: 'death-legal-heir',
    lastEdited: '23 December 2026',
    title: { en: 'Rythu Bima: ₹5 Lakh Free Farmer Life Insurance & Claim Process', te: 'రైతు బీమా: రైతులకు ₹5 లక్షల ఉచిత జీవిత బీమా & క్లెయిమ్ విధానం' },
    summary: {
      en: '100% state-paid ₹5,00,000 LIC group life insurance cover for Telangana pattadar farmers aged 18–59 (covering both natural and accidental death), annual August enrolment, and 10-day nominee payout.',
      te: '18–59 ఏళ్ల తెలంగాణ పట్టాదారు రైతులకు ప్రభుత్వమే పూర్తి ప్రీమియం చెల్లించే ₹5,00,000 LIC జీవిత బీమా (సహజ లేదా ప్రమాద మరణం), నామినీ నమోదు & 10 రోజుల్లో క్లెయిమ్ విధానం.'
    },
    facts: {
      en: [
        { label: 'Sum Assured', value: '₹5,00,000 (Natural or Accidental Death)' },
        { label: 'Farmer Premium', value: '₹0 (100% paid by Telangana Govt)' },
        { label: 'Age Eligibility', value: '18 to 59 years (as per Aadhaar)' },
        { label: 'Claim Settlement', value: 'Within ~10 days to Nominee Bank' }
      ],
      te: [
        { label: 'బీమా మొత్తం', value: '₹5,00,000 (సహజ లేదా ప్రమాద మరణం)' },
        { label: 'రైతు చెల్లించే ప్రీమియం', value: '₹0 (పూర్తిగా ప్రభుత్వమే చెల్లిస్తుంది)' },
        { label: 'వయోపరిమితి', value: '18 నుండి 59 ఏళ్లు (ఆధార్ ప్రకారం)' },
        { label: 'క్లెయిమ్ గడువు', value: 'సుమారు 10 రోజుల్లో నామినీ ఖాతాకు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Rythu Bima Parameter', 'Statutory Benefit / Limit', 'Key Rule'], te: ['రైతు బీమా అంశం', 'అధికారిక ప్రయోజనం / పరిమితి', 'ముఖ్య నిబంధన'] },
      rows: {
        en: [
          ['Life Insurance Sum Assured', '₹5,00,000 (lump sum to nominee)', 'Covers both natural and accidental death'],
          ['Annual Premium Paid by Farmer', '₹0 (100% state-funded LIC policy)', 'Zero deductions from farmer’s bank account'],
          ['Eligible Age Band (Aadhaar DOB)', '18 to 59 years', 'Requires digital Bhu Bharati Passbook or RoFR patta'],
          ['Policy Year & Claim SLA', 'Aug 14 – Aug 13 · ~10-day payout', 'New pattadars must enrol with AEO before August cutoff']
        ],
        te: [
          ['జీవిత బీమా మొత్తం', '₹5,00,000 (నామినీ ఖాతాకు ఒకేసారి)', 'సహజ మరణం & ప్రమాద మరణం రెండింటికీ వర్తిస్తుంది'],
          ['రైతు చెల్లించే ప్రీమియం', '₹0 (100% ప్రభుత్వమే LIC కి చెల్లిస్తుంది)', 'రైతు ఖాతా నుండి ఎటువంటి కోత ఉండదు'],
          ['అర్హత వయస్సు (ఆధార్ ప్రకారం)', '18 నుండి 59 ఏళ్లు', 'భూ భారతి పాస్‌బుక్ లేదా RoFR పట్టా తప్పనిసరి'],
          ['పాలసీ కాలం & క్లెయిమ్ గడువు', 'ఆగస్టు 14 – ఆగస్టు 13 · ~10 రోజుల్లో జమ', 'కొత్త పట్టాదారులు ఆగస్టు గడువుకు ముందే AEO వద్ద నమోదు చేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Eligible Pattadar Farmers: Any Telangana farmer aged 18 to 59 years holding a valid digital Pattadar Passbook (or RoFR forest patta) recorded on Bhu Bharati.',
        'Annual August Policy Cycle: Policy coverage runs August 14 to August 13 every year—newly registered pattadars must submit their nominee form to their village AEO BEFORE the August cutoff.',
        'All-Cause Death Cover: Covers death from ANY cause (natural illness, heart attack, or accident)—no hospital or post-mortem report is needed for natural death.'
      ],
      te: [
        'అర్హులైన పట్టాదారు రైతులు: భూ భారతి పట్టాదార్ పాస్‌బుక్ (లేదా RoFR పట్టా) కలిగి ఉన్న 18–59 ఏళ్ల తెలంగాణ రైతులందరూ అర్హులు.',
        'వార్షిక ఆగస్టు పాలసీ గడువు: ప్రతి ఏటా ఆగస్టు 14న పాలసీ పునరుద్ధరణ జరుగుతుంది—కొత్త పట్టాదారులు ఆగస్టు గడువుకు ముందే AEO వద్ద నామినీ నమోదు చేయాలి.',
        'అన్ని రకాల మరణాలకు కవరేజ్: సహజ మరణం లేదా ప్రమాద మరణం—ఏ కారణంతో మరణించినా ₹5 లక్షలు నామినీకి అందుతాయి.'
      ]
    },
    steps: {
      en: [
        'For Enrolment / Nominee Update: Submit Pattadar Passbook copy, Farmer’s Aadhaar, and Nominee’s Aadhaar + Bank Passbook to your village AEO at your Rythu Vedika ahead of August.',
        'To Claim After a Farmer’s Death: Notify your village AEO immediately and hand over the official Death Certificate, Farmer’s & Nominee’s Aadhaar copies, LIC claim form, and Nominee Bank Passbook.',
        'The AEO & Mandal Agriculture Officer (MAO) upload the claim directly onto the Rythu Bima LIC portal—₹5,00,000 is transferred directly to the nominee’s bank account within ~10 days.'
      ],
      te: [
        'నమోదు కోసం: ఆగస్టుకు ముందే పాస్‌బుక్, రైతు ఆధార్ & నామినీ ఆధార్/బ్యాంకు పాస్‌బుక్‌ను గ్రామ AEO కు ఇవ్వండి.',
        'క్లెయిమ్ కోసం: రైతు మరణించిన వెంటనే AEO కు తెలియజేసి మరణ ధృవపత్రం, రైతు & నామినీ ఆధార్ & బ్యాంకు పాస్‌బుక్ సమర్పించండి.',
        'AEO & MAO ఆన్‌లైన్‌లో అప్‌లోడ్ చేసిన సుమారు 10 రోజుల్లో ₹5 లక్షలు నేరుగా నామినీ ఖాతాలో జమ అవుతాయి.'
      ]
    },
    tips: {
      en: 'Keep the farmer’s date of birth accurate on Aadhaar and verify that the nominee’s bank account is active—Aadhaar age discrepancies are the #1 reason Rythu Bima enrolments get rejected.',
      te: 'ఆధార్‌లో పుట్టిన తేదీ సరిగ్గా ఉందో లేదో ముందే చూసుకోండి—వయస్సు తేడా వల్ల నమోదు తిరస్కరణకు గురయ్యే అవకాశం ఉంటుంది.'
    },
    officialLinks: [
      { label: 'Telangana Agriculture Dept (Rythu Bima)', url: 'https://agri.telangana.gov.in' },
      { label: 'Bhu Bharati Pattadar Verification', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' }
    ],
    related: ['rythu-bharosa', 'death-legal-heir-virasath', 'birth-death-certificates']
  },
  {
    id: 'livestock-vet-dairy-fisheries',
    category: 'land-agriculture',
    subcategoryId: 'livestock-fisheries',
    subcategory: { en: '1962 Mobile Vet, Vijaya Dairy & Fisheries', te: '1962 పశువైద్యం, విజయ డెయిరీ & మత్స్య శాఖ' },
    deptId: 'animal-husbandry',
    officeType: 'agriculture',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: '1962 Mobile Vet Clinics, Vijaya Dairy Incentive & Fisheries Welfare', te: '1962 మొబైల్ పశువైద్యం, విజయ డెయిరీ ప్రోత్సాహకం & మత్స్య శాఖ సేవలు' },
    summary: {
      en: 'Free doorstep veterinary ambulances (dial 1962), free livestock vaccination & ear-tag insurance, ₹4/litre cash incentive for Vijaya Dairy farmers, free fish seed stocking, and ₹5 Lakh fishermen accident insurance.',
      te: 'పొలం వద్దకే వచ్చే ఉచిత 1962 పశువైద్య అంబులెన్స్, పశువుల టీకాలు & బీమా, విజయ డెయిరీకి లీటరుకు ₹4 ప్రోత్సాహకం మరియు మత్స్యకారులకు ఉచిత చేప పిల్లలు & ₹5 లక్షల బీమా.'
    },
    facts: {
      en: [
        { label: 'Doorstep Vet Ambulance', value: '1962 (Free Farm/Home Treatment)' },
        { label: 'Vijaya Dairy Bonus', value: '₹4 / litre cash incentive (DBT)' },
        { label: 'Fishermen Cover', value: '₹5,00,000 accidental death (GAIS)' },
        { label: 'Insurance Rule', value: 'Mandatory digital ear-tag' }
      ],
      te: [
        { label: 'మొబైల్ పశువైద్యం', value: '1962 (ఉచితంగా ఇంటి/పొలం వద్దకే)' },
        { label: 'విజయ డెయిరీ ప్రోత్సాహకం', value: 'లీటరుకు ₹4 (DBT)' },
        { label: 'మత్స్యకారుల బీమా', value: '₹5,00,000 ప్రమాద బీమా' },
        { label: 'పశువుల బీమా నియమం', value: 'డిజిటల్ చెవి ట్యాగ్ తప్పనిసరి' }
      ]
    },
    eligibility: {
      en: [
        '1962 Mobile Veterinary Clinics: Every livestock rearer and pet/dairy farmer across Telangana can summon a fully equipped Mobile Vet Ambulance with a qualified veterinarian and free medicines.',
        'Vijaya Dairy Cooperative Farmers: Members pouring milk to Telangana State Dairy Development Cooperative Federation (Vijaya Dairy) societies receive ₹4/litre additional state cash incentive.',
        'Fisheries Welfare: Registered members of Fishermen Cooperative Societies (aged 18–70) receive free annual fish/prawn fingerling stocking in village tanks plus ₹5,00,000 Group Accidental Insurance (GAIS) cover.'
      ],
      te: [
        '1962 మొబైల్ వెటర్నరీ క్లినిక్: తెలంగాణలోని ప్రతి పాడి/పశుపోషక రైతు ఉచితంగా పశువైద్య అంబులెన్స్ & మందులు పొందవచ్చు.',
        'విజయ డెయిరీ: సహకార సంఘాలకు పాలు పోసే రైతులకు లీటరుకు ₹4 అదనపు ప్రభుత్వ ప్రోత్సాహకం.',
        'మత్స్యకారులు: రిజిస్టర్డ్ మత్స్యకార సంఘ సభ్యులకు (18–70 ఏళ్లు) చెరువుల్లో ఉచిత చేప పిల్లలు & ₹5 లక్షల ప్రమాద బీమా.'
      ]
    },
    steps: {
      en: [
        'For any animal illness, calving emergency, or vaccination: Dial 1962 toll-free and share your village/mandal location.',
        'For Livestock Insurance: Register through your Mandal Veterinary Dispensary and make sure the 12-digit Bharat Pashudhan ear-tag stays intact (“No Tag, No Claim”).',
        'For Fishermen Cooperative Membership & Insurance: Enrol via your District Fisheries Officer (DFO) or fisheries.telangana.gov.in.'
      ],
      te: [
        'పశువుల అనారోగ్యం లేదా ఈత సమయంలో అత్యవసర చికిత్సకు 1962కు కాల్ చేయండి.',
        'పశువుల బీమా కోసం మండల పశువైద్యశాలలో 12 అంకెల చెవి ట్యాగ్ నమోదు చేయించుకోండి.',
        'మత్స్యకార సంఘం సభ్యత్వం & బీమా కోసం జిల్లా మత్స్య అధికారి (DFO) లేదా fisheries.telangana.gov.in ను సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'Ensure seasonal FMD (Foot & Mouth Disease) and Brucellosis vaccinations are given free during Veterinary Dept village drives to protect milk yield and herd health.',
      te: 'పశుసంవర్ధక శాఖ నిర్వహించే ఉచిత గాలికుంటు (FMD) టీకాలను తప్పక వేయించండి.'
    },
    officialLinks: [
      { label: 'Telangana Veterinary & Animal Husbandry (VAHD)', url: 'https://vahd.telangana.gov.in' },
      { label: 'Department of Fisheries Telangana', url: 'https://fisheries.telangana.gov.in' }
    ],
    related: ['rythu-bharosa', 'rythu-bima-insurance', 'rural-gram-panchayat']
  },
  {
    id: 'marriage-registration',
    category: 'family-women-seniors',
    subcategoryId: 'marriage-grants-registration',
    subcategory: { en: 'Marriage Registration & Financial Grants', te: 'వివాహ రిజిస్ట్రేషన్ & ఆర్థిక సహాయం' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'marriage-registration',
    lastEdited: '23 December 2026',
    title: { en: 'Marriage Registration in Telangana (Hindu, Special, Christian & Muslim)', te: 'తెలంగాణలో వివాహ రిజిస్ట్రేషన్ (హిందూ, స్పెషల్, క్రైస్తవ & ముస్లిం)' },
    summary: {
      en: 'Compulsory legal marriage registration rules in Telangana across Hindu Marriage Act (₹200), Special Marriage Act (inter-faith / 30-day notice), Christian Marriage Act, and Muslim marriages (Waqf Board e-Qazzath / SRO).',
      te: 'తెలంగాణలో తప్పనిసరి వివాహ రిజిస్ట్రేషన్ విధానం—హిందూ వివాహ చట్టం (₹200), స్పెషల్ మ్యారేజ్ చట్టం (30 రోజుల నోటీసు), క్రైస్తవ & ముస్లిం (e-Qazzath / SRO) వివాహ నమోదు.'
    },
    facts: {
      en: [
        { label: 'Minimum Legal Age', value: 'Bride 18+ yrs · Groom 21+ yrs' },
        { label: 'Hindu Marriage Fee', value: '₹200 (Same-day SRO slot)' },
        { label: 'Special Marriage Fee', value: '₹150 + 30-day statutory notice' },
        { label: 'Witnesses Needed', value: '3 adult witnesses with Aadhaar' }
      ],
      te: [
        { label: 'కనీస చట్టబద్ధ వయస్సు', value: 'వధువు 18+ · వరుడు 21+ ఏళ్లు' },
        { label: 'హిందూ వివాహ ఫీజు', value: '₹200 (SRO స్లాట్)' },
        { label: 'స్పెషల్ మ్యారేజ్ ఫీజు', value: '₹150 + 30 రోజుల నోటీసు' },
        { label: 'సాక్షులు', value: 'ఆధార్ గల 3 వయోజన సాక్షులు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Marriage Act / Channel', 'Applies To', 'Fee & Timeline'], te: ['వివాహ చట్టం', 'ఎవరికి వర్తిస్తుంది', 'ఫీజు & సమయం'] },
      rows: {
        en: [
          ['Hindu Marriage Act, 1955 (IGRS SRO)', 'Hindu, Buddhist, Jain, Sikh couples already married', '₹200; issued at SRO after slot & 3 witnesses'],
          ['Special Marriage Act, 1954 (IGRS SRO)', 'Inter-faith / secular civil marriages (any religion)', '₹150; mandatory 30-day public notice before solemnization'],
          ['Muslim Marriage (TG Waqf Board e-Qazzath)', 'Muslim couples via Government-appointed Qazi', 'Nikahnama issued & digitally verified via e-Qazzath / SRO'],
          ['Christian Marriage Act, 1872', 'Christian couples married in licensed church/registrar', 'Registered by Marriage Registrar / SRO']
        ],
        te: [
          ['హిందూ వివాహ చట్టం (IGRS SRO)', 'వివాహం జరిగిన హిందూ, బౌద్ధ, జైన, సిక్కు దంపతులు', '₹200; 3 సాక్షులతో SRO లో జారీ'],
          ['స్పెషల్ మ్యారేజ్ చట్టం (IGRS SRO)', 'మతాంతర / సివిల్ వివాహాలు (ఏ మతమైనా)', '₹150; 30 రోజుల నోటీసు తప్పనిసరి'],
          ['ముస్లిం వివాహం (వక్ఫ్ e-Qazzath)', 'ప్రభుత్వ ఖాజీ ద్వారా నికాహ్ జరిగిన దంపతులు', 'e-Qazzath / SRO ద్వారా ధృవీకరణ'],
          ['క్రైస్తవ వివాహ చట్టం', 'చర్చి / రిజిస్ట్రార్ ద్వారా జరిగిన వివాహాలు', 'మ్యారేజ్ రిజిస్ట్రార్ / SRO నమోదు']
        ]
      }
    },
    eligibility: {
      en: [
        'Compulsory Under Telangana Law: Registering your marriage protects inheritance, visa/passport spouse endorsement, joint bank/home loans, and health insurance claims.',
        'Jurisdiction Rule: You may register at the Sub-Registrar Office (SRO) having jurisdiction over either spouse’s residential address OR the wedding venue.',
        'No Broker Required: Slot booking and document upload happen directly on IGRS Telangana Marriage Registration (registration.telangana.gov.in/marriageRegistration.htm).'
      ],
      te: [
        'తప్పనిసరి నమోదు: వీసా, పాస్‌పోర్ట్, జాయింట్ హోమ్ లోన్, బీమా మరియు వారసత్వ హక్కులకు అధికారిక వివాహ ధృవపత్రం అత్యవసరం.',
        'SRO పరిధి: వధువు లేదా వరుడి నివాస చిరునామా లేదా వివాహం జరిగిన ప్రాంతపు సబ్-రిజిస్ట్రార్ ఆఫీసులో నమోదు చేయించుకోవచ్చు.',
        'మధ్యవర్తులు అక్కర్లేదు: registration.telangana.gov.in/marriageRegistration.htm లో నేరుగా స్లాట్ బుక్ చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Visit IGRS Telangana Marriage Registration (registration.telangana.gov.in/marriageRegistration.htm) or MeeSeva and fill the bride, groom, parent, and wedding details.',
        'Upload/carry original Aadhaar + SSC Memo/Birth Certificate (age proof for both), wedding invitation card, 2 ceremony photographs, and Aadhaar of 3 adult witnesses.',
        'Book an SRO slot online, appear together with your 3 witnesses at the Sub-Registrar Office (see Nearest Office card below) for biometric photo capture, and collect your digitally signed Marriage Certificate.'
      ],
      te: [
        'registration.telangana.gov.in/marriageRegistration.htm లేదా మీసేవలో వధూవరుల వివరాలు నమోదు చేయండి.',
        'ఇద్దరి ఆధార్ & SSC మెమో/జనన పత్రం, పెళ్లి పత్రిక, వివాహ ఫోటోలు & 3 సాక్షుల ఆధార్ సిద్ధం చేయండి.',
        'SRO స్లాట్ రోజున 3 సాక్షులతో హాజరై బయోమెట్రిక్ పూర్తి చేసి డిజిటల్ వివాహ ధృవపత్రం పొందండి.'
      ]
    },
    tips: {
      en: 'If you are applying for a foreign spouse visa (US/UK/EU/Australia), make sure both names on the Marriage Certificate match your Passports character-for-character.',
      te: 'విదేశీ వీసా కోసం దరఖాస్తు చేసేవారు వివాహ పత్రంలోని పేర్లు పాస్‌పోర్ట్‌లో ఉన్నట్లే అక్షరం తేడా లేకుండా చూసుకోండి.'
    },
    officialLinks: [
      { label: 'IGRS Telangana — Online Marriage Registration', url: 'https://registration.telangana.gov.in/marriageRegistration.htm' },
      { label: 'Telangana State Waqf Board (e-Qazzath)', url: 'https://waqf.telangana.gov.in' }
    ],
    related: ['kalyana-lakshmi', 'shaadi-mubarak-marriage-grant', 'egazette-name-change']
  }
];
