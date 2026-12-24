// Interactive Telangana Scheme Eligibility Checker Engine (12 Major Schemes)

export const SCHEMES = [
  {
    id: 'mahalakshmi-bus',
    title: { en: 'Mahalakshmi — Free TGSRTC Bus Travel', te: 'మహాలక్ష్మి — ఉచిత TGSRTC బస్సు ప్రయాణం' },
    benefit: { en: '100% free travel on Palle Velugu, Express, City Ordinary & Metro Express buses across Telangana', te: 'తెలంగాణ అంతటా పల్లె వెలుగు, ఎక్స్‌ప్రెస్, సిటీ ఆర్డినరీ & మెట్రో ఎక్స్‌ప్రెస్ బస్సుల్లో ఉచిత ప్రయాణం' },
    guideId: 'tgsrtc-free-bus',
    checklistId: null,
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Available only to residents domiciled in Telangana.', te: 'తెలంగాణ నివాసితులకు మాత్రమే అందుబాటులో ఉంది.' } };
      if (p.gender === 'female' || p.gender === 'transgender') {
        return { status: 'eligible', reason: { en: 'All women, girls, and transgender residents of Telangana qualify regardless of income—just carry a valid Telangana photo ID (e.g., Aadhaar) to receive a zero-ticket.', te: 'ఆదాయ పరిమితితో సంబంధం లేకుండా తెలంగాణ మహిళలు, బాలికలు మరియు ట్రాన్స్‌జెండర్లందరూ అర్హులు. ఆధార్ చూపి జీరో టికెట్ పొందవచ్చు.' } };
      }
      return { status: 'not', reason: { en: 'Applies to women, girls, and transgender residents of Telangana.', te: 'తెలంగాణ మహిళలు, బాలికలు మరియు ట్రాన్స్‌జెండర్లకు మాత్రమే.' } };
    }
  },
  {
    id: 'gruha-jyothi',
    title: { en: 'Gruha Jyothi — 200 Units Free Electricity', te: 'గృహ జ్యోతి — 200 యూనిట్ల ఉచిత విద్యుత్' },
    benefit: { en: 'Zero electricity bill for domestic consumption up to 200 units per month', te: 'నెలకు 200 యూనిట్ల లోపు గృహ విద్యుత్ వినియోగానికి జీరో బిల్లు' },
    guideId: 'gruha-jyothi',
    checklistId: 'gruha-jyothi-lpg',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Requires Telangana residence and a domestic TGSPDCL/TGNPDCL meter.', te: 'తెలంగాణ నివాసం మరియు గృహ విద్యుత్ మీటర్ అవసరం.' } };
      if (p.rationCard === 'white' && p.powerUnder200) {
        return { status: 'eligible', reason: { en: 'Your White Ration Card (FSC) and monthly usage under 200 units meet the core criteria. Ensure your Electricity USC No. is linked via Praja Palana.', te: 'తెల్ల రేషన్ కార్డు మరియు 200 యూనిట్ల లోపు వినియోగం ఉండటం వల్ల మీరు అర్హులు. ప్రజా పాలనలో USC నంబర్ లింక్ అయి ఉండాలి.' } };
      }
      if (p.powerUnder200 && p.rationCard === 'none') {
        return { status: 'maybe', reason: { en: 'Your electricity usage qualifies, but a White Ration Card (FSC) is required. Apply for an FSC first or update via Praja Palana.', te: 'విద్యుత్ వినియోగం సరిపోతుంది, కానీ తెల్ల రేషన్ కార్డు తప్పనిసరి. ముందుగా రేషన్ కార్డు పొందండి.' } };
      }
      return { status: 'not', reason: { en: 'Requires both a White Ration Card and monthly domestic usage of 200 units or less.', te: 'తెల్ల రేషన్ కార్డు మరియు నెలకు 200 యూనిట్ల లోపు వినియోగం అవసరం.' } };
    }
  },
  {
    id: 'mahalakshmi-lpg',
    title: { en: 'Mahalakshmi — ₹500 LPG Gas Cylinder Subsidy', te: 'మహాలక్ష్మి — ₹500 గ్యాస్ సిలిండర్ సబ్సిడీ' },
    benefit: { en: 'Subsidized domestic LPG cylinder at ₹500 (difference credited to Aadhaar-linked bank account)', te: '₹500కే గృహ వినియోగ గ్యాస్ సిలిండర్ (మిగిలిన మొత్తం బ్యాంకు ఖాతాలో జమ)' },
    guideId: 'mahalakshmi-lpg',
    checklistId: 'gruha-jyothi-lpg',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Requires Telangana residency.', te: 'తెలంగాణ నివాసం అవసరం.' } };
      if (p.rationCard === 'white' && p.hasLpg) {
        return { status: 'eligible', reason: { en: 'White Ration Card households with an active domestic LPG connection qualify based on average past 3-year consumption.', te: 'తెల్ల రేషన్ కార్డు మరియు యాక్టివ్ గ్యాస్ కనెక్షన్ ఉన్న కుటుంబాలు అర్హులు.' } };
      }
      if (p.hasLpg && p.rationCard === 'none') {
        return { status: 'maybe', reason: { en: 'You need an active White Ration Card linked to your LPG consumer number via Praja Palana.', te: 'మీ గ్యాస్ నంబర్‌కు తెల్ల రేషన్ కార్డు లింక్ అయి ఉండాలి.' } };
      }
      return { status: 'not', reason: { en: 'Requires a White Ration Card and an active domestic LPG connection.', te: 'తెల్ల రేషన్ కార్డు మరియు యాక్టివ్ గ్యాస్ కనెక్షన్ అవసరం.' } };
    }
  },
  {
    id: 'rajiv-aarogyasri',
    title: { en: 'Rajiv Aarogyasri — ₹10 Lakh Cashless Health Cover', te: 'రాజీవ్ ఆరోగ్యశ్రీ — ₹10 లక్షల నగదు రహిత వైద్యం' },
    benefit: { en: 'Up to ₹10,00,000 per family per year across 1,670+ treatments at empanelled hospitals', te: 'నెట్‌వర్క్ ఆసుపత్రుల్లో 1,670+ చికిత్సలకు ఏటా కుటుంబానికి ₹10 లక్షల వరకు ఉచిత వైద్యం' },
    guideId: 'rajiv-aarogyasri',
    checklistId: 'aarogyasri',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'For Telangana BPL / White Ration Card families.', te: 'తెలంగాణ తెల్ల రేషన్ కార్డు కుటుంబాలకు మాత్రమే.' } };
      if (p.rationCard === 'white') {
        return { status: 'eligible', reason: { en: 'Your White Ration Card (FSC) automatically entitles your family to Rajiv Aarogyasri cashless care—show it at the Aarogyamitra desk.', te: 'మీ తెల్ల రేషన్ కార్డుతో మీ కుటుంబానికి రాజీవ్ ఆరోగ్యశ్రీ వర్తిస్తుంది—ఆరోగ్యమిత్ర డెస్క్‌లో చూపించండి.' } };
      }
      if (p.income === 'low') {
        return { status: 'maybe', reason: { en: 'Your income falls in the eligible BPL range, but you need a White Ration Card (FSC) to avail cashless treatment.', te: 'మీ ఆదాయం అర్హత పరిధిలో ఉంది, కానీ నగదు రహిత చికిత్సకు తెల్ల రేషన్ కార్డు అవసరం.' } };
      }
      return { status: 'not', reason: { en: 'Requires a Telangana White Ration Card (BPL eligibility).', te: 'తెలంగాణ తెల్ల రేషన్ కార్డు తప్పనిసరి.' } };
    }
  },
  {
    id: 'indiramma-indlu',
    title: { en: 'Indiramma Indlu — Housing Financial Assistance', te: 'ఇందిరమ్మ ఇళ్లు — గృహ నిర్మాణ సహాయం' },
    benefit: { en: '₹5 Lakh grant to build a house on your own plot (L1) or house site + grant for landless homeless families (L2)', te: 'సొంత స్థలం ఉన్నవారికి ₹5 లక్షలు (L1) లేదా స్థలం లేనివారికి స్థలం + ఇంటి సహాయం (L2)' },
    guideId: 'indiramma-indlu',
    checklistId: 'indiramma-indlu',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Requires permanent residency in Telangana.', te: 'తెలంగాణ శాశ్వత నివాసం అవసరం.' } };
      if (p.ownsPuccaHouse) {
        return { status: 'not', reason: { en: 'Families who already own a pucca (RCC) house are not eligible.', te: 'ఇప్పటికే పక్కా ఇల్లు ఉన్న కుటుంబాలకు ఈ పథకం వర్తించదు.' } };
      }
      if (p.rationCard === 'white' && p.income === 'low') {
        return { status: 'eligible', reason: { en: 'Homeless / katcha-house BPL families with a White Ration Card qualify for Gram Sabha / Ward verification.', te: 'పక్కా ఇల్లు లేని తెల్ల రేషన్ కార్డు కుటుంబాలు గ్రామ సభ / వార్డు పరిశీలనకు అర్హులు.' } };
      }
      return { status: 'maybe', reason: { en: 'Priority goes to BPL White Ration Card families without a pucca house. Verify your eligibility during Gram Sabha / Ward verification.', te: 'పక్కా ఇల్లు లేని BPL కుటుంబాలకు ప్రాధాన్యత. గ్రామ సభలో వివరాలు నిర్ధారించుకోండి.' } };
    }
  },
  {
    id: 'rythu-bharosa',
    title: { en: 'Rythu Bharosa — Farmer Investment Support', te: 'రైతు భరోసా — రైతు పెట్టుబడి సహాయం' },
    benefit: { en: 'Direct per-acre seasonal investment assistance for cultivable agricultural land', te: 'సాగుకు యోగ్యమైన వ్యవసాయ భూమికి ఎకరానికి సీజన్ వారీ పెట్టుబడి సహాయం' },
    guideId: 'rythu-bharosa',
    checklistId: 'bhu-bharati',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Requires cultivable land recorded in Telangana.', te: 'తెలంగాణలో నమోదైన సాగు భూమి అవసరం.' } };
      if (p.ownsAgriLand) {
        return { status: 'eligible', reason: { en: 'Pattadar farmers with cultivable agricultural land recorded on Bhu Bharati / Dharani qualify for DBT support.', te: 'భూ భారతిలో నమోదైన సాగు భూమి ఉన్న పట్టాదారు రైతులు అర్హులు.' } };
      }
      if (p.occupation === 'farmer') {
        return { status: 'maybe', reason: { en: 'Landless agricultural labourers may qualify under Indiramma Athmeeya Bharosa—check with your village Agriculture Extension Officer (AEO).', te: 'భూమి లేని వ్యవసాయ కూలీలకు ఇందిరమ్మ ఆత్మీయ భరోసా వర్తించవచ్చు—స్థానిక AEO ను సంప్రదించండి.' } };
      }
      return { status: 'not', reason: { en: 'Applies to farmers owning cultivable land or registered agricultural labourers.', te: 'సాగు భూమి ఉన్న రైతులు లేదా వ్యవసాయ కూలీలకు మాత్రమే.' } };
    }
  },
  {
    id: 'rythu-bima',
    title: { en: 'Rythu Bima — ₹5 Lakh Farmer Life Insurance', te: 'రైతు బీమా — ₹5 లక్షల రైతు జీవిత బీమా' },
    benefit: { en: '₹5,00,000 life insurance cover with 100% premium paid by the State Government', te: 'ప్రభుత్వమే పూర్తి ప్రీమియం చెల్లించే ₹5,00,000 జీవిత బీమా రక్షణ' },
    guideId: 'rythu-bima-insurance',
    checklistId: 'death-legal-heir',
    evaluate(p) {
      if (!p.resident || !p.ownsAgriLand) return { status: 'not', reason: { en: 'Requires a Telangana Pattadar Passbook for agricultural land.', te: 'తెలంగాణ వ్యవసాయ భూమి పట్టాదార్ పాస్‌బుక్ అవసరం.' } };
      if (p.ageGroup === '18-56' || p.ageGroup === '57-59') {
        return { status: 'eligible', reason: { en: 'Pattadar farmers aged 18 to 59 years are eligible for free LIC coverage—enrol or update nominee through your local AEO.', te: '18 నుండి 59 ఏళ్ల మధ్య ఉన్న పట్టాదారు రైతులు ఉచిత బీమాకు అర్హులు—స్థానిక AEO వద్ద నామినీ నమోదు చేయండి.' } };
      }
      return { status: 'not', reason: { en: 'Age limit for Rythu Bima enrolment is 18 to 59 years.', te: 'రైతు బీమా వయోపరిమితి 18 నుండి 59 సంవత్సరాలు.' } };
    }
  },
  {
    id: 'cheyutha-pension',
    title: { en: 'Cheyutha Social Security Pension', te: 'చేయూత సామాజిక భద్రత పెన్షన్' },
    benefit: { en: 'Monthly financial security pension for senior citizens (57+), widows, persons with disability, and vulnerable workers', te: 'వృద్ధులు (57+), వితంతువులు, దివ్యాంగులు మరియు బలహీన వర్గాలకు నెలవారీ పెన్షన్' },
    guideId: 'cheyutha-pension',
    checklistId: 'cheyutha-pension',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Requires Telangana residence.', te: 'తెలంగాణ నివాసం అవసరం.' } };
      const qualifiesGroup = p.ageGroup === '57-59' || p.ageGroup === '60+' || p.hasDisability || p.isWidowOrSingleWoman;
      if (qualifiesGroup && (p.rationCard === 'white' || p.income === 'low')) {
        return { status: 'eligible', reason: { en: 'Your age/vulnerability category and BPL household profile match Cheyutha Pension eligibility.', te: 'మీ వయస్సు/విభాగం మరియు BPL ఆదాయ స్థితి చేయూత పెన్షన్‌కు సరిపోతాయి.' } };
      }
      if (qualifiesGroup) {
        return { status: 'maybe', reason: { en: 'You meet the age/category criterion, subject to BPL income limits (₹1.5L rural / ₹2L urban) and one-pension-per-family rules.', te: 'మీ విభాగం సరిపోతుంది, కానీ BPL ఆదాయ పరిమితి (గ్రామీణ ₹1.5L / పట్టణ ₹2L) వర్తిస్తుంది.' } };
      }
      return { status: 'not', reason: { en: 'Applies to eligible seniors (57+), widows, single women, persons with disability (≥40%), and specified traditional workers.', te: '57+ వృద్ధులు, వితంతువులు, ఒంటరి మహిళలు, దివ్యాంగులు మరియు నిర్దిష్ట కార్మికులకు మాత్రమే.' } };
    }
  },
  {
    id: 'telangana-epass',
    title: { en: 'Telangana ePASS Scholarships & Fee Reimbursement', te: 'తెలంగాణ ePASS స్కాలర్‌షిప్ & ఫీజు రీయింబర్స్‌మెంట్' },
    benefit: { en: 'Tuition fee reimbursement (RTF) and maintenance charges (MTF) for eligible Post-Matric & Pre-Matric students', te: 'అర్హులైన విద్యార్థులకు ట్యూషన్ ఫీజు రీయింబర్స్‌మెంట్ (RTF) మరియు నిర్వహణ భత్యం (MTF)' },
    guideId: 'telangana-epass',
    checklistId: 'epass-scholarship',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'For local students of Telangana.', te: 'తెలంగాణ స్థానిక విద్యార్థులకు మాత్రమే.' } };
      if (p.occupation === 'student' && p.income === 'low') {
        return { status: 'eligible', reason: { en: 'Students from SC/ST/BC/EBC/Minority/Disabled categories within the income limit (₹1.5L–₹2L) with ≥75% attendance qualify.', te: 'ఆదాయ పరిమితిలో ఉండి 75% హాజరు ఉన్న SC/ST/BC/EBC/మైనారిటీ విద్యార్థులు అర్హులు.' } };
      }
      if (p.occupation === 'student') {
        return { status: 'maybe', reason: { en: 'Verify your exact parental income ceiling (₹2L for SC/ST, ₹1.5L–₹2L for BC/EBC/Minority) and MeeSeva income certificate.', te: 'మీ విభాగం ప్రకారం తల్లిదండ్రుల ఆదాయ పరిమితిని సరిచూసుకోండి.' } };
      }
      return { status: 'not', reason: { en: 'Designed for enrolled school and college students in Telangana.', te: 'తెలంగాణలో చదువుతున్న విద్యార్థులకు మాత్రమే.' } };
    }
  },
  {
    id: 'kalyana-lakshmi',
    title: { en: 'Kalyana Lakshmi (SC, ST, BC & EBC)', te: 'కళ్యాణ లక్ష్మి (SC, ST, BC & EBC)' },
    benefit: { en: 'One-time ₹1,00,116 marriage financial assistance (₹1,25,145 PwD) for SC, ST, BC & EBC brides, credited to the bride’s mother’s account', te: 'SC, ST, BC & EBC వధువుల వివాహానికి ₹1,00,116 (దివ్యాంగ వధువుకు ₹1,25,145) తల్లి ఖాతాలో జమ' },
    guideId: 'kalyana-lakshmi',
    checklistId: 'kalyana-lakshmi',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Bride must be a Telangana resident.', te: 'వధువు తెలంగాణ నివాసి అయి ఉండాలి.' } };
      if (p.income === 'low' && (p.gender === 'female' || p.rationCard === 'white')) {
        return { status: 'maybe', reason: { en: 'If an unmarried woman (18+) in your SC, ST, BC, or EBC family is getting married and annual parental income is ≤ ₹2 Lakh, apply for Kalyana Lakshmi via ePASS.', te: 'మీ SC, ST, BC లేదా EBC కుటుంబంలో 18+ ఏళ్ల యువతి వివాహం జరిగి, ఆదాయం ₹2 లక్షల లోపు ఉంటే ePASS లో కళ్యాణ లక్ష్మికి దరఖాస్తు చేయండి.' } };
      }
      return { status: 'not', reason: { en: 'Applies to brides (18+) from Telangana SC, ST, BC, or EBC families with annual parental income ≤ ₹2 Lakh.', te: 'వార్షిక ఆదాయం ₹2 లక్షల లోపు ఉన్న తెలంగాణ SC, ST, BC, EBC కుటుంబాల వధువులకు (18+) వర్తిస్తుంది.' } };
    }
  },
  {
    id: 'shaadi-mubarak',
    title: { en: 'Shaadi Mubarak (Minorities)', te: 'షాదీ ముబారక్ (మైనారిటీలు)' },
    benefit: { en: 'One-time ₹1,00,116 marriage financial assistance for notified Minority brides (Muslim, Christian, Sikh, Buddhist, Jain, Parsi), credited to the bride’s mother’s account', te: 'మైనారిటీ వర్గాల వధువుల వివాహానికి ₹1,00,116 ఆర్థిక సహాయం వధువు తల్లి ఖాతాలో జమ' },
    guideId: 'shaadi-mubarak-marriage-grant',
    checklistId: 'shaadi-mubarak',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Bride must be a Telangana resident.', te: 'వధువు తెలంగాణ నివాసి అయి ఉండాలి.' } };
      if (p.income === 'low' && (p.gender === 'female' || p.rationCard === 'white')) {
        return { status: 'maybe', reason: { en: 'If an unmarried woman (18+) in your notified Minority family is getting married and annual parental income is ≤ ₹2 Lakh, apply for Shaadi Mubarak via ePASS.', te: 'మీ మైనారిటీ కుటుంబంలో 18+ ఏళ్ల యువతి వివాహం జరిగి, ఆదాయం ₹2 లక్షల లోపు ఉంటే ePASS లో షాదీ ముబారక్‌కు దరఖాస్తు చేయండి.' } };
      }
      return { status: 'not', reason: { en: 'Applies to brides (18+) from Telangana notified Minority families with annual parental income ≤ ₹2 Lakh.', te: 'వార్షిక ఆదాయం ₹2 లక్షల లోపు ఉన్న తెలంగాణ మైనారిటీ కుటుంబాల వధువులకు (18+) వర్తిస్తుంది.' } };
    }
  },
  {
    id: 'rajiv-yuva-vikasam',
    title: { en: 'Rajiv Yuva Vikasam — Youth Self-Employment', te: 'రాజీవ్ యువ వికాసం — యువత స్వయం ఉపాధి' },
    benefit: { en: 'Subsidized self-employment credit units (up to ₹4 Lakh) with 60%–80% subsidy for SC/ST/BC/Minority youth', te: 'SC/ST/BC/మైనారిటీ యువతకు 60%–80% సబ్సిడీతో ₹4 లక్షల వరకు స్వయం ఉపాధి రుణాలు' },
    guideId: 'rajiv-yuva-vikasam',
    checklistId: 'meeseva-certs',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'For unemployed youth domiciled in Telangana.', te: 'తెలంగాణ నిరుద్యోగ యువతకు మాత్రమే.' } };
      if ((p.ageGroup === '18-56') && p.income === 'low' && (p.occupation === 'unemployed' || p.occupation === 'student' || p.occupation === 'self-employed')) {
        return { status: 'eligible', reason: { en: 'Unemployed or self-employed youth in eligible income/community tiers can apply via the Telangana OBMMS portal with Caste & Income certificates.', te: 'అర్హత కలిగిన యువత కుల, ఆదాయ ధృవపత్రాలతో OBMMS పోర్టల్ ద్వారా దరఖాస్తు చేసుకోవచ్చు.' } };
      }
      return { status: 'maybe', reason: { en: 'Open to eligible unemployed youth (typically 21–55 years) from SC/ST/BC/Minority/EBC categories within income limits.', te: 'ఆదాయ పరిమితిలో ఉన్న నిరుద్యోగ యువతకు (21–55 ఏళ్లు) వర్తిస్తుంది.' } };
    }
  },
  {
    id: 'white-ration-card',
    title: { en: 'White Ration Card (Food Security Card — FSC)', te: 'తెల్ల రేషన్ కార్డు (ఫుడ్ సెక్యూరిటీ కార్డు)' },
    benefit: { en: 'Free monthly fine rice (6 kg/person) via PDS plus gateway eligibility for Gruha Jyothi, Aarogyasri & LPG subsidy', te: 'ప్రతి సభ్యునికి నెలకు 6 కిలోల ఉచిత సన్న బియ్యం మరియు ప్రధాన సంక్షేమ పథకాలకు అర్హత' },
    guideId: 'white-ration-card',
    checklistId: 'ration-card',
    evaluate(p) {
      if (!p.resident) return { status: 'not', reason: { en: 'Requires Telangana residence.', te: 'తెలంగాణ నివాసం అవసరం.' } };
      if (p.rationCard === 'white') {
        return { status: 'eligible', reason: { en: 'You already hold a White Ration Card! Ensure all family members have completed eKYC at your Fair Price Shop.', te: 'మీ వద్ద ఇప్పటికే తెల్ల రేషన్ కార్డు ఉంది! రేషన్ దుకాణంలో కుటుంబ సభ్యులందరి eKYC పూర్తయిందో సరిచూసుకోండి.' } };
      }
      if (p.income === 'low') {
        return { status: 'eligible', reason: { en: 'Your household income meets BPL thresholds (₹1.5L rural / ₹2L urban). Apply for a new FSC via MeeSeva or Praja Palana.', te: 'మీ ఆదాయం BPL పరిమితిలో ఉంది. మీసేవ లేదా ప్రజా పాలన ద్వారా కొత్త కార్డుకు దరఖాస్తు చేయండి.' } };
      }
      return { status: 'not', reason: { en: 'Issued to Telangana households within BPL income limits (₹1.5L rural / ₹2L urban).', te: 'BPL ఆదాయ పరిమితిలో (గ్రామీణ ₹1.5L / పట్టణ ₹2L) ఉన్న కుటుంబాలకు మాత్రమే.' } };
    }
  }
];
