// Atomic Single-Requirement Guides: Justice, Police, Fire, Environment & Government/Rural (20 Focused Leaf Pages)
// Complements existing atomic pages (rti-telangana, anti-corruption-acb-1064, disaster-relief-sdrf-exgratia,
// walta-borewell-permission, tgpcb-pollution-complaints, praja-vani-grievance, voter-id-telangana,
// rural-gram-panchayat, endowments-temple-sevas) without duplication.

export const ATOMIC_JEG_GUIDES = [
  // =========================================================================
  // 1. JUSTICE, POLICE, EXCISE & FIRE (13 Atomic Pages)
  // =========================================================================
  {
    id: 'police-fir-zero-fir',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Filing a Police FIR & e-FIR (BNSS Section 173)', te: 'పోలీస్ FIR & e-FIR దాఖలు విధానం (BNSS సెక్షన్ 173)' },
    summary: {
      en: 'How to file a Police FIR at your local station or submit an online e-FIR under BNSS Section 173, claim your free signed copy immediately, and escalate illegal refusal to the SP/DCP or Magistrate.',
      te: 'BNSS సెక్షన్ 173 ప్రకారం స్థానిక పోలీస్ స్టేషన్‌లో FIR లేదా ఆన్‌లైన్ e-FIR దాఖలు చేయడం, వెంటనే ఉచిత FIR కాపీ పొందడం & పోలీసులు నిరాకరిస్తే SP/DCP లేదా మేజిస్ట్రేట్‌కు అప్పీల్ చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'Emergency Helpline', value: 'Dial 100 / 112 (24×7 Telangana Police)' },
        { label: 'Statutory Law', value: 'BNSS Section 173 (Replaced CrPC 154)' },
        { label: 'FIR Copy Fee', value: '₹0 (Free signed copy forthwith)' },
        { label: 'e-FIR Signature', value: 'Sign within 3 days to take on record' }
      ],
      te: [
        { label: 'అత్యవసర హెల్ప్‌లైన్', value: 'డయల్ 100 / 112 (24×7 తెలంగాణ పోలీస్)' },
        { label: 'చట్టపరమైన సెక్షన్', value: 'BNSS సెక్షన్ 173 (గత CrPC 154)' },
        { label: 'FIR కాపీ ఫీజు', value: '₹0 (వెంటనే ఉచిత సంతకం చేసిన కాపీ)' },
        { label: 'e-FIR సంతకం గడువు', value: '3 రోజుల్లో సంతకం చేస్తే రికార్డులో నమోదు' }
      ]
    },
    ratesTable: {
      headers: { en: ['FIR Stage / Escalation', 'Statutory Rule (BNSS 2023)', 'Fee & Timeline'], te: ['FIR దశ / అప్పీల్', 'చట్టపరమైన నిబంధన (BNSS 2023)', 'ఫీజు & గడువు'] },
      rows: {
        en: [
          ['Regular FIR (Cognizable Offence)', 'BNSS Sec 173(1) — Oral or written complaint at local PS', '₹0 · Registered forthwith in FIR book'],
          ['e-FIR (Electronic Complaint)', 'BNSS Sec 173(1)(ii) — Filed online via Police Portal', '₹0 · Informant must sign within 3 days'],
          ['Free Copy of FIR to Informant / Victim', 'BNSS Sec 173(2) — Mandatory statutory right', '₹0 · Handed over immediately on registration'],
          ['Escalation on FIR Refusal (SP/DCP → Court)', 'BNSS Sec 173(4) to SP/DCP; Sec 175(3) to Magistrate', '₹0 to SP/DCP · Free lawyer via TSLSA 15100']
        ],
        te: [
          ['సాధారణ FIR (కాగ్నిజబుల్ నేరం)', 'BNSS Sec 173(1) — స్థానిక PSలో మౌఖిక/రాతపూర్వక ఫిర్యాదు', '₹0 · వెంటనే FIR బుక్‌లో నమోదు'],
          ['e-FIR (ఆన్‌లైన్ ఫిర్యాదు)', 'BNSS Sec 173(1)(ii) — పోలీస్ పోర్టల్ ద్వారా', '₹0 · 3 రోజుల్లో సంతకం చేయడం తప్పనిసరి'],
          ['ఫిర్యాదుదారుకు ఉచిత FIR కాపీ', 'BNSS Sec 173(2) — తప్పనిసరి చట్టబద్ధ హక్కు', '₹0 · నమోదు చేసిన వెంటనే ఉచితంగా ఇవ్వాలి'],
          ['FIR నిరాకరిస్తే అప్పీల్ (SP/DCP → కోర్టు)', 'SP/DCPకి Sec 173(4); మేజిస్ట్రేట్‌కు Sec 175(3)', 'SPకి ₹0 · TSLSA 15100 ద్వారా ఉచిత లాయర్']
        ]
      }
    },
    eligibility: {
      en: [
        'Who Can File an FIR: Any citizen—victim, eyewitness, family member, or informed bystander—can report a cognizable offence (theft, assault, robbery, cheating, domestic violence, accident, kidnapping) orally or in writing at the local police station.',
        'e-FIR Electronic Filing: Under BNSS Sec 173(1)(ii), you can report a cognizable offence online via the Telangana Police Citizen Portal. Sign the recorded e-FIR within 3 days to place it formally on record.',
        'Special Safeguards for Women & PwD: Offences against women must be recorded by a woman officer. Victims with disabilities have the right to home recording with an interpreter/special educator and video.'
      ],
      te: [
        'ఎవరు FIR దాఖలు చేయవచ్చు: బాధితులు, ప్రత్యక్ష సాక్షులు, కుటుంబ సభ్యులు లేదా సమాచారం తెలిసిన ఎవరైనా కాగ్నిజబుల్ నేరంపై (దొంగతనం, దాడి, మోసం, గృహహింస, ప్రమాదం) స్థానిక పోలీస్ స్టేషన్‌లో మౌఖికంగా లేదా రాతపూర్వకంగా FIR నమోదు చేయవచ్చు.',
        'e-FIR ఆన్‌లైన్ సౌకర్యం: BNSS సెక్షన్ 173(1)(ii) ప్రకారం తెలంగాణ పోలీస్ సిటిజన్ పోర్టల్ ద్వారా ఆన్‌లైన్ ఫిర్యాదు పంపి, 3 రోజుల్లో సంతకం చేస్తే అది అధికారిక FIR గా రికార్డు అవుతుంది.',
        'మహిళలు & దివ్యాంగులకు ప్రత్యేక రక్షణ: మహిళలపై నేరాల ఫిర్యాదును మహిళా పోలీస్ అధికారి మాత్రమే నమోదు చేయాలి; దివ్యాంగ బాధితుల వాంగ్మూలాన్ని వారి ఇంటి వద్దే వీడియో రికార్డింగ్‌తో తీసుకోవాలి.'
      ]
    },
    steps: {
      en: [
        'Visit your local Telangana Police Station (or submit an electronic complaint via Telangana Police Citizen Login / Hawk Eye) with clear chronological details: date, time, location, suspect description, witnesses, and losses/injuries.',
        'Read the recorded FIR word-for-word before signing—verify every allegation and section is accurate—and immediately collect your FREE signed copy bearing the Crime / FIR Number under BNSS Sec 173(2).',
        'If you submitted an e-FIR online, visit the station within 3 days to sign it so formal investigation begins without delay.',
        'If the SHO refuses to register your FIR, send your complaint in person or by Registered Post to the SP/DCP under BNSS Sec 173(4). If still unresolved, petition the Judicial Magistrate under Sec 175(3).'
      ],
      te: [
        'మీ స్థానిక తెలంగాణ పోలీస్ స్టేషన్‌కు వెళ్లి (లేదా TG పోలీస్ సిటిజన్ పోర్టల్ / Hawk Eye ద్వారా) తేదీ, సమయం, స్థలం, నిందితుల వివరాలు & నష్టంతో స్పష్టంగా ఫిర్యాదు ఇవ్వండి.',
        'పోలీసులు రాసిన FIR ను పూర్తిగా చదివిన తర్వాతే సంతకం చేయండి మరియు BNSS Sec 173(2) ప్రకారం క్రైమ్/FIR నంబర్ గల ఉచిత కాపీని వెంటనే తీసుకోండి.',
        'ఆన్‌లైన్ e-FIR దాఖలు చేసినట్లయితే 3 రోజుల్లోగా స్టేషన్‌కు వెళ్లి సంతకం చేయండి.',
        'SHO FIR నమోదు చేయడానికి నిరాకరిస్తే BNSS Sec 173(4) కింద SP లేదా DCPకి రిజిస్టర్డ్ పోస్ట్/నేరుగా ఫిర్యాదు పంపండి; అప్పటికీ చర్య లేకపోతే Sec 175(3) కింద మేజిస్ట్రేట్ కోర్టును ఆశ్రయించండి.'
      ]
    },
    tips: {
      en: 'For non-cognizable disputes or lost papers, insist on a stamped Petition Receipt or GD entry number before leaving. If the crime occurred outside your local station’s limits, file a Zero FIR instead.',
      te: 'చిన్న గొడవలు లేదా పోయిన పత్రాల వంటి నాన్-కాగ్నిజబుల్ ఫిర్యాదులకు స్టాంప్ వేసిన రసీదు లేదా GD నంబర్ తప్పకుండా తీసుకోండి—నేరం వేరే స్టేషన్ పరిధిలో జరిగినా మీరు జీరో FIR హక్కును వినియోగించుకోవచ్చు.'
    },
    officialLinks: [
      { label: 'Telangana Police Citizen Login (e-FIR, Complaint & Status)', url: 'https://www.tspolice.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye App & SOS', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'TSLSA — Free Legal Aid for Magistrate Escalation (15100)', url: 'https://tslsa.telangana.gov.in' }
    ],
    related: ['zero-fir-rights', 'tslsa-free-legal-aid-15100', 'telangana-human-rights-tshrc']
  },
  {
    id: 'zero-fir-rights',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Zero FIR: Filing a Criminal Complaint at ANY Police Station Regardless of Jurisdiction', te: 'జీరో FIR: పరిధితో సంబంధం లేకుండా ఏ పోలీస్ స్టేషన్‌లోనైనా ఫిర్యాదు చేసే హక్కు' },
    summary: {
      en: 'Your right under BNSS Section 173(1) to lodge a Zero FIR at ANY police station in Telangana or India regardless of where the crime occurred—with immediate medical/evidence preservation and official transfer.',
      te: 'నేరం ఎక్కడ జరిగినా పరిధితో సంబంధం లేకుండా తెలంగాణ లేదా భారతదేశంలోని ఏ పోలీస్ స్టేషన్‌లోనైనా BNSS సెక్షన్ 173(1) కింద జీరో FIR నమోదు చేసే హక్కు, తక్షణ వైద్య/ఆధారాల పరిరక్షణ & స్టేషన్ బదిలీ విధానం.'
    },
    facts: {
      en: [
        { label: 'Statutory Right', value: 'BNSS Sec 173(1) (“Irrespective of Area”)' },
        { label: 'Where You Can File', value: 'ANY Police Station in Telangana / India' },
        { label: 'Cost & Copy', value: '₹0 · Free signed Zero FIR copy forthwith' },
        { label: 'Officer Refusal Risk', value: 'Punishable under BNS Sec 199 (specified offences)' }
      ],
      te: [
        { label: 'చట్టబద్ధ హక్కు', value: 'BNSS Sec 173(1) (“పరిధితో సంబంధం లేకుండా”)' },
        { label: 'ఎక్కడ ఫిర్యాదు చేయవచ్చు', value: 'తెలంగాణ / దేశంలోని ఏ పోలీస్ స్టేషన్‌లోనైనా' },
        { label: 'ఫీజు & కాపీ', value: '₹0 · వెంటనే ఉచిత జీరో FIR కాపీ' },
        { label: 'నిరాకరిస్తే శిక్ష', value: 'కొన్ని నేరాల్లో BNS Sec 199 కింద అధికారిపై చర్య' }
      ]
    },
    ratesTable: {
      headers: { en: ['Zero FIR Situation', 'Mandatory Police Duty (BNSS 173)', 'Citizen Protection'], te: ['జీరో FIR సందర్భం', 'పోలీసుల తప్పనిసరి బాధ్యత (BNSS 173)', 'పౌరునికి రక్షణ'] },
      rows: {
        en: [
          ['Crime During Travel / Highway / Train / Another District', 'Nearest PS must register Zero FIR immediately (Serial “0”)', 'Zero bouncing between stations; prevents evidence loss'],
          ['Assault / Sexual Offence / Injury Outside Home Area', 'Immediate medical exam (MLC) & forensic preservation first', 'Woman officer records statement; transferred AFTER safety'],
          ['Official Transfer to Jurisdictional Station', 'Receiving PS forwards Zero FIR + docs to competent PS', 'Competent PS re-numbers FIR & starts full investigation'],
          ['Police Officer Refuses to Register Zero FIR', 'Escalate to SP/DCP (BNSS 173(4)) / BNS Sec 199 action', 'Departmental & criminal liability (6m–2y) in notified crimes']
        ],
        te: [
          ['ప్రయాణం / హైవే / రైలు / ఇతర జిల్లాలో నేరం', 'సమీప పోలీస్ స్టేషన్ వెంటనే “0” నంబర్‌తో జీరో FIR రాయాలి', 'స్టేషన్ల చుట్టూ తిప్పకుండా తక్షణ కేసు నమోదు'],
          ['బయటి ప్రాంతంలో దాడి / మహిళలపై నేరం / గాయం', 'బదిలీకి ముందే తక్షణ వైద్య పరీక్ష (MLC) & ఆధారాల సేకరణ', 'మహిళా అధికారి వాంగ్మూలం; భద్రతకు మొదటి ప్రాధాన్యత'],
          ['సంబంధిత పోలీస్ స్టేషన్‌కు అధికారిక బదిలీ', 'జీరో FIR & పత్రాలను అసలు పరిధి PSకు పోలీసులే పంపుతారు', 'ఆ PS కొత్త FIR నంబర్ ఇచ్చి పూర్తి దర్యాప్తు చేస్తుంది'],
          ['పోలీసులు జీరో FIR నమోదు చేయడానికి నిరాకరిస్తే', 'SP/DCP (BNSS 173(4)) / BNS Sec 199 కింద ఫిర్యాదు', 'నిర్దిష్ట నేరాల్లో అధికారిపై క్రమశిక్షణ & క్రిమినల్ చర్య']
        ]
      }
    },
    eligibility: {
      en: [
        'Explicitly Codified in BNSS Sec 173(1): Every Station House Officer must record information of a cognizable offence “irrespective of the area where the offence is committed”—no station can turn you away.',
        'Urgent & Cross-Border Protection: Vital for crimes on highways, trains, buses, across Hyderabad–Cyberabad–Rachakonda borders, or when a traumatised victim reaches home in another district before reporting.',
        'Criminal Penalty for Refusal (BNS Sec 199): Refusing an FIR/Zero FIR for specified serious offences against women, acid attacks, or trafficking carries 6 months–2 years jail + fine and departmental action.'
      ],
      te: [
        'BNSS సెక్షన్ 173(1)లో స్పష్టమైన చట్టం: నేరం ఏ ప్రాంతంలో జరిగినా సరే, ఏ పోలీస్ స్టేషన్ అధికారి అయినా కాగ్నిజబుల్ నేర సమాచారాన్ని తప్పనిసరిగా నమోదు చేయాలని BNSS సెక్షన్ 173(1) స్పష్టంగా ఆదేశిస్తుంది.',
        'ప్రయాణాలు & సరిహద్దు కేసుల్లో ఎంతో కీలకం: హైవే/రైలు/బస్సు ప్రయాణాల్లో, హైదరాబాద్–సైబరాబాద్–రాచకొండ కమిషనరేట్ల సరిహద్దుల్లో లేదా వేరే రాష్ట్రంలో నేరం జరిగి బాధితులు సొంత ఊరికి చేరుకున్నప్పుడు జీరో FIR తక్షణ రక్షణ ఇస్తుంది.',
        'నిరాకరించిన అధికారిపై కఠిన చర్య (BNS Sec 199): మహిళలపై తీవ్ర నేరాలు, యాసిడ్ దాడి, మానవ అక్రమ రవాణా వంటి నిర్దిష్ట కేసుల్లో జీరో FIR నిరాకరించే పోలీస్ అధికారిపై BNS సెక్షన్ 199 కింద 6 నెలల నుండి 2 ఏళ్ల జైలు శిక్ష & శాఖాపరమైన చర్యలు ఉంటాయి.'
      ]
    },
    steps: {
      en: [
        'Walk into the NEAREST police station (or dial 100/112) as soon as you are safe—state clearly that you are requesting a “Zero FIR under BNSS Section 173(1)” even though the offence occurred in another station’s or state’s limits.',
        'If there is physical injury or assault, insist on immediate police referral to the nearest Government Hospital for a Medico-Legal Certificate (MLC) and forensic preservation BEFORE the file is transferred.',
        'Read the recorded Zero FIR, sign it, and collect your FREE stamped Zero FIR copy immediately—note the Zero FIR number and the name of the receiving Sub-Inspector/SHO.',
        'The receiving station transfers the Zero FIR to the jurisdictional station to assign a regular Crime Number. If refused, dial 100/112 or escalate in writing to the SP/DCP (BNSS Sec 173(4)) and TSHRC (nhrc.nic.in).'
      ],
      te: [
        'మీరు సురక్షితంగా ఉన్న వెంటనే సమీపంలోని ఏ పోలీస్ స్టేషన్‌కైనా వెళ్లి (లేదా 100/112కు కాల్ చేసి) “BNSS సెక్షన్ 173(1) కింద జీరో FIR నమోదు చేయండి” అని స్పష్టంగా కోరండి.',
        'గాయాలు లేదా దాడి జరిగినట్లయితే, ఫైల్ బదిలీ కాకముందే సమీప ప్రభుత్వ ఆసుపత్రిలో తక్షణ వైద్య పరీక్ష (MLC) & ఆధారాల సేకరణ జరిపించాలని కోరండి.',
        'నమోదు చేసిన జీరో FIR ను చదివి సంతకం చేసి, స్టాంప్ వేసిన ఉచిత జీరో FIR కాపీని వెంటనే తీసుకోండి.',
        'ఆ స్టేషన్ వారే జీరో FIR ను అసలు పరిధి గల పోలీస్ స్టేషన్‌కు పంపి రెగ్యులర్ క్రైమ్ నంబర్ నమోదు చేయిస్తారు. “ఆ స్టేషన్‌కు వెళ్లండి” అని ఎవరైనా నిరాకరిస్తే వెంటనే 100/112కు కాల్ చేయండి లేదా SP/DCP (BNSS Sec 173(4)) & TSHRC (nhrc.nic.in)కు ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'Always ask the receiving station for the exact name and contact details of the jurisdictional Police Station to which your Zero FIR is being transferred, and track the re-numbered FIR online via Telangana Police Citizen Login.',
      te: 'మీ జీరో FIR ను ఏ పోలీస్ స్టేషన్‌కు బదిలీ చేస్తున్నారో ఆ స్టేషన్ పేరు & వివరాలను అడిగి రాసుకోండి, ఆపై TG పోలీస్ సిటిజన్ పోర్టల్‌లో కొత్త FIR నంబర్ స్థితిని ట్రాక్ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Citizen Login (Track FIR & Lodge Complaint)', url: 'https://www.tspolice.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye Emergency SOS', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'HRCNet — Report Illegal FIR Refusal / Police Excess to TSHRC', url: 'https://nhrc.nic.in' }
    ],
    related: ['police-fir-zero-fir', 'telangana-human-rights-tshrc', 'tslsa-free-legal-aid-15100']
  },
  {
    id: 'tenant-domestic-help-police-verification',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: 'tenant-checklist',
    lastEdited: '23 December 2026',
    title: { en: 'Tenant, PG & Domestic Help Police Verification (Hawk Eye / Cyberabad)', te: 'అద్దెదారులు, PG & గృహ సహాయకుల పోలీస్ వెరిఫికేషన్ (Hawk Eye / సైబరాబాద్)' },
    summary: {
      en: 'How landlords, flat owners, PG/hostel operators, and employers complete mandatory police verification for tenants, paying guests, drivers, watchmen, and domestic staff in Hyderabad, Cyberabad, Rachakonda & Telangana districts.',
      te: 'హైదరాబాద్, సైబరాబాద్, రాచకొండ & తెలంగాణ జిల్లాల్లో అద్దెదారులు, PG/హాస్టల్ విద్యార్థులు, డ్రైవర్లు, వాచ్‌మెన్ & ఇంట్లో పనిచేసే సిబ్బందికి తప్పనిసరి పోలీస్ వెరిఫికేషన్ చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'Hyderabad City', value: 'Hawk Eye App / hyderabadpolice.gov.in' },
        { label: 'Cyberabad IT Corridor', value: 'Official Forms at cyberabadpolice.gov.in' },
        { label: 'Statewide Portal', value: 'Telangana Police Citizen Login' },
        { label: 'Verification Fee', value: '₹0 (Free Citizen Safety Service)' }
      ],
      te: [
        { label: 'హైదరాబాద్ సిటీ', value: 'Hawk Eye యాప్ / hyderabadpolice.gov.in' },
        { label: 'సైబరాబాద్ పరిధి', value: 'cyberabadpolice.gov.in అధికారిక ఫారాలు' },
        { label: 'రాష్ట్రవ్యాప్త పోర్టల్', value: 'తెలంగాణ పోలీస్ సిటిజన్ లాగిన్' },
        { label: 'వెరిఫికేషన్ ఫీజు', value: '₹0 (ఉచిత పౌర భద్రతా సేవ)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Verification Category', 'Who Must Submit', 'Channel & Legal Basis'], te: ['వెరిఫికేషన్ రకం', 'ఎవరు సమర్పించాలి', 'మార్గం & చట్టపరమైన ఆధారం'] },
      rows: {
        en: [
          ['Residential Flat / House Tenant', 'Landlord / Property Owner / Agent', 'Hawk Eye / Cyberabad Form / Local PS (Free)'],
          ['PG / Hostel / Shared Co-Living Guests', 'PG Owner / Hostel Warden (within 24–48 hrs)', 'Police Citizen Portal + Guest Register'],
          ['Domestic Help, Driver, Nanny, Watchman', 'Employer / Apartment RWA Management', 'Hawk Eye “Enroll Domestic Help” / Local PS'],
          ['Non-Compliance Penalty Risk', 'Landlord failing to report tenant details', 'Prosecution under BNS Sec 223 (ex-IPC 188) orders']
        ],
        te: [
          ['అద్దె ఫ్లాట్ / ఇంటి అద్దెదారులు', 'ఇంటి యజమాని / ప్రాపర్టీ ఓనర్', 'Hawk Eye / సైబరాబాద్ ఫారమ్ / స్థానిక PS (ఉచితం)'],
          ['PG / హాస్టల్ / కో-లివింగ్ అతిథులు', 'PG యజమాని / వార్డెన్ (24–48 గంటల్లో)', 'పోలీస్ సిటిజన్ పోర్టల్ + రిజిస్టర్'],
          ['గృహ సహాయకులు, డ్రైవర్, వాచ్‌మెన్', 'యజమాని / అపార్ట్‌మెంట్ RWA కమిటీ', 'Hawk Eye యాప్ / స్థానిక పోలీస్ స్టేషన్'],
          ['నమోదు చేయకపోతే చట్టపరమైన రిస్క్', 'అద్దెదారు వివరాలు ఇవ్వని యజమానులు', 'BNS Sec 223 (గత IPC 188) కింద చర్యలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Civic Duty: Under Commissionerate safety orders (BNSS Sec 163 / BNS Sec 223 & Hyderabad City Police Act), every landlord and PG/hostel operator MUST submit tenant ID and address to the local police.',
        'Domestic & Security Staff: Families hiring full-time/part-time maids, cooks, nannies, personal drivers, and RWAs hiring security guards should register their details via Hawk Eye or the local police station before granting keys or building access.',
        'Foreign National Tenants: Landlords hosting any foreign citizen must additionally file statutory Form C with FRRO within 24 hours of arrival.'
      ],
      te: [
        'యజమానుల చట్టపరమైన బాధ్యత: కమిషనరేట్ భద్రతా ఆదేశాల ప్రకారం (BNSS Sec 163 / BNS Sec 223), ఇల్లు/ఫ్లాట్ లేదా PG అద్దెకు ఇచ్చే ప్రతి యజమాని అద్దెదారు గుర్తింపు & శాశ్వత చిరునామాను స్థానిక పోలీసులకు తప్పనిసరిగా సమర్పించాలి.',
        'ఇంటి సిబ్బంది & వాచ్‌మెన్: ఇంట్లో పనిచేసేవారు, డ్రైవర్లు, నానీలు & అపార్ట్‌మెంట్ సెక్యూరిటీ గార్డుల వివరాలను Hawk Eye లేదా స్థానిక పోలీస్ స్టేషన్‌లో నమోదు చేయించాలి.',
        'విదేశీ అద్దెదారులు: విదేశీ పౌరులకు అద్దెకు ఇస్తే 24 గంటల్లోగా FRRO ఫారమ్-C కూడా తప్పనిసరిగా దాఖలు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Collect clear copies of the tenant’s or employee’s Aadhaar/Passport/Voter ID, 2 passport photos, mobile number, permanent home address, employer/college ID, and previous landlord or local reference.',
        'In Hyderabad City Police limits: Open the official Hawk Eye app (hyderabadpolice.gov.in/HawkEye.html) → “Enroll for Tenant / Domestic Help Verification” and upload details + photos.',
        'In Cyberabad limits (Gachibowli, Madhapur, Kondapur, Kukatpally, Miyapur, Shamshabad): Download the verification form from cyberabadpolice.gov.in/information/forms.html, submit at the local PS, and keep the stamped receipt.',
        'In Rachakonda and all other Telangana districts: Submit online via Telangana Police Citizen Login (tspolice.gov.in) or hand over the signed form at the local Police Station.'
      ],
      te: [
        'అద్దెదారు లేదా సిబ్బంది ఆధార్/పాస్‌పోర్ట్/ఓటరు ID, 2 పాస్‌పోర్ట్ ఫోటోలు, మొబైల్ నంబర్, శాశ్వత చిరునామా & ఉద్యోగ/కాలేజీ ID కాపీలు సేకరించండి.',
        'హైదరాబాద్ సిటీ పోలీస్ పరిధిలో: Hawk Eye యాప్‌లో “Tenant / Domestic Help Verification” ద్వారా వివరాలు & ఫోటోలు అప్‌లోడ్ చేయండి.',
        'సైబరాబాద్ పరిధిలో (గచ్చిబౌలి, మాదాపూర్, కొండాపూర్, కూకట్‌పల్లి మొదలైనవి): cyberabadpolice.gov.in/information/forms.html నుండి ఫారమ్ డౌన్‌లోడ్ చేసి స్థానిక పోలీస్ స్టేషన్‌లో సమర్పించి స్టాంప్ రసీదు తీసుకోండి.',
        'రాచకొండ & ఇతర తెలంగాణ జిల్లాల్లో: TG పోలీస్ సిటిజన్ పోర్టల్ (tspolice.gov.in) లేదా స్థానిక పోలీస్ స్టేషన్‌లో సమర్పించండి.'
      ]
    },
    tips: {
      en: 'Keep a digital photo of your stamped police verification acknowledgement alongside your signed rental agreement—it protects landlords completely if a tenant is later linked to an offence.',
      te: 'పోలీస్ స్టేషన్ స్టాంప్ వేసిన వెరిఫికేషన్ రసీదును అద్దె ఒప్పందంతో పాటు భద్రపరచుకోండి—భవిష్యత్తులో ఏదైనా సమస్య తలెత్తితే యజమానికి ఇది పూర్తి చట్టపరమైన రక్షణ ఇస్తుంది.'
    },
    officialLinks: [
      { label: 'Hyderabad City Police — Hawk Eye Tenant & Staff Verification', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'Cyberabad Police — Official Tenant & Domestic Help Forms', url: 'https://www.cyberabadpolice.gov.in/information/forms.html' },
      { label: 'Telangana Police Citizen Login (Statewide Verification)', url: 'https://www.tspolice.gov.in' }
    ],
    related: ['tenant-rights-renting', 'rwa-resident-welfare', 'police-fir-zero-fir']
  },
  {
    id: 'police-event-loudspeaker-permit',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Police Event, Procession, Ganesh/Festival Pandal & Loudspeaker Permissions', te: 'పోలీస్ ఈవెంట్, ఊరేగింపు, గణేష్/ఉత్సవ పండల్ & లౌడ్‌స్పీకర్ అనుమతులు' },
    summary: {
      en: 'How event organisers, colony associations, and festival committees obtain mandatory Telangana Police permission 5–7 days in advance for public meetings, processions, Ganesh/Durga pandals, and loudspeakers under the strict 10:00 PM – 6:00 AM outdoor noise ban.',
      te: 'సభలు, ఊరేగింపులు, గణేష్/దుర్గా పండల్స్ & లౌడ్‌స్పీకర్ల కోసం 5–7 రోజుల ముందే తెలంగాణ పోలీస్ అనుమతి పొందే విధానం, రాత్రి 10 – ఉదయం 6 గంటల నిషేధం & DJ శబ్ద పరిమితులు.'
    },
    facts: {
      en: [
        { label: 'Apply Ahead', value: 'At least 5–7 days before event' },
        { label: 'Outdoor Cutoff', value: 'Strictly banned 10:00 PM – 6:00 AM' },
        { label: 'Online Portal', value: 'Telangana Police Citizen Login / MeeSeva' },
        { label: 'Noise Complaint', value: 'Dial 100 / 112 (Immediate Patrol Stop)' }
      ],
      te: [
        { label: 'ముందస్తు దరఖాస్తు', value: 'ఈవెంట్‌కు కనీసం 5–7 రోజుల ముందు' },
        { label: 'లౌడ్‌స్పీకర్ నిషేధం', value: 'రాత్రి 10:00 – ఉదయం 6:00 (కఠినం)' },
        { label: 'ఆన్‌లైన్ పోర్టల్', value: 'TG పోలీస్ సిటిజన్ లాగిన్ / మీసేవ' },
        { label: 'శబ్ద ఫిర్యాదు', value: 'డయల్ 100 / 112 (తక్షణ చర్య)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Zone / Event Type', 'Statutory Noise / Time Limit', 'Mandatory NOCs'], te: ['ప్రాంతం / ఈవెంట్ రకం', 'శబ్ద / సమయ పరిమితి', 'తప్పనిసరి NOCలు'] },
      rows: {
        en: [
          ['Residential Area (Day / Night)', '55 dB(A) Day · 45 dB(A) Night (No outdoor mic 10 PM–6 AM)', 'Local Police Station + ACP/DCP Permit'],
          ['Silence Zone (100m of Hospital/School/Court)', '50 dB(A) Day · 40 dB(A) Night (No loudspeakers/DJ)', 'Loudspeakers strictly prohibited'],
          ['Festival / Ganesh Pandal & Immersion Route', 'Mandatory online registration + prescribed route/time', 'Police + Traffic + Electricity + Fire NOC'],
          ['Public Meeting / Rally / Commercial Concert', 'Exact crowd cap, entry/exit & parking plan required', 'Venue NOC + Traffic Police + DCP Law & Order']
        ],
        te: [
          ['నివాస ప్రాంతం (పగలు / రాత్రి)', 'పగలు 55 dB · రాత్రి 45 dB (రాత్రి 10 తర్వాత మైక్ బంద్)', 'స్థానిక PS + ACP/DCP అనుమతి'],
          ['సైలెన్స్ జోన్ (ఆసుపత్రి/స్కూల్/కోర్టు 100మీ)', 'పగలు 50 dB · రాత్రి 40 dB (లౌడ్‌స్పీకర్ నిషేధం)', 'మైకులు/DJ పూర్తిగా నిషేధం'],
          ['గణేష్ / ఉత్సవ పండల్ & నిమజ్జన ఊరేగింపు', 'ఆన్‌లైన్ పండల్ రిజిస్ట్రేషన్ & నిర్దిష్ట మార్గం తప్పనిసరి', 'పోలీస్ + ట్రాఫిక్ + విద్యుత్ + ఫైర్ NOC'],
          ['బహిరంగ సభ / ర్యాలీ / కన్సర్ట్', 'ప్రేక్షకుల సంఖ్య, పార్కింగ్ & ఎగ్జిట్ ప్లాన్ అవసరం', 'వేదిక NOC + ట్రాఫిక్ + DCP అనుమతి']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Prior Permission: Any public meeting, dharna/rally, road procession, music concert, religious/festival pandal, or outdoor amplifier/DJ system in Telangana requires prior written Police permission.',
        'Strict 10:00 PM Cutoff: Under Noise Pollution Rules, 2000 and Supreme Court orders, outdoor loudspeakers/DJs are strictly banned from 10:00 PM to 6:00 AM (except closed sound-proof halls or notified festival nights up to midnight).',
        'High-Decibel DJ & Firecracker Restriction: High-powered DJ sound trucks and laser beams during processions are restricted by Telangana Police due to public health and cardiac-safety advisories.'
      ],
      te: [
        'ముందస్తు అనుమతి తప్పనిసరి: తెలంగాణలో బహిరంగ సభలు, ర్యాలీలు, ఊరేగింపులు, సంగీత కచేరీలు, ఉత్సవ పండల్స్ లేదా బయట మైక్/DJ పెట్టాలంటే ముందస్తు పోలీస్ అనుమతి తీసుకోవాలి.',
        'రాత్రి 10 గంటల నిబంధన: శబ్ద కాలుష్య నియంత్రణ నిబంధనలు & సుప్రీంకోర్టు ఆదేశాల ప్రకారం రాత్రి 10:00 నుండి ఉదయం 6:00 వరకు బయట లౌడ్‌స్పీకర్లు/DJ పూర్తిగా నిషేధం.',
        'DJ వాహనాల నియంత్రణ: ఊరేగింపుల్లో అధిక శబ్దం గల DJ సౌండ్ సిస్టమ్స్ & లేజర్ లైట్లపై తెలంగాణ పోలీస్ కఠిన ఆంక్షలు అమలు చేస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Apply online at least 5–7 days before your event via Telangana Police Citizen Login (tspolice.gov.in) or MeeSeva (and via Police Ganesh Pandal registration during Vinayaka Chavithi).',
        'Attach Venue Owner / Municipal Ground NOC, organiser Aadhaar/ID, exact date & timings, expected crowd size, loudspeaker count/wattage, and route map (for processions).',
        'Obtain Traffic Police NOC (for road events/processions) and Temporary Fire NOC (for large pandals/exhibitions).',
        'Download or collect the signed Police Permission Order and display a copy at the venue/pandal during the entire event.'
      ],
      te: [
        'ఈవెంట్‌కు కనీసం 5–7 రోజుల ముందే TG పోలీస్ సిటిజన్ పోర్టల్ (tspolice.gov.in) లేదా మీసేవ ద్వారా ఆన్‌లైన్ దరఖాస్తు చేయండి.',
        'వేదిక/గ్రౌండ్ యజమాని NOC, నిర్వాహకుల ఆధార్, తేదీ-సమయాలు, అంచనా జనసంఖ్య, స్పీకర్ల వివరాలు & ఊరేగింపు రూట్ మ్యాప్ జత చేయండి.',
        'రోడ్డు ఊరేగింపులకు ట్రాఫిక్ పోలీస్ NOC మరియు పెద్ద పండల్స్‌కు తాత్కాలిక ఫైర్ NOC పొందండి.',
        'మంజూరైన పోలీస్ అనుమతి పత్రాన్ని డౌన్‌లోడ్ చేసి ఈవెంట్ జరుగుతున్నంత సేపు వేదిక వద్ద అందుబాటులో ఉంచండి.'
      ]
    },
    tips: {
      en: 'If a neighbouring wedding hall, pub, or event blasts outdoor loudspeakers past 10:00 PM, call Dial 100/112—patrol police can stop the sound system immediately and seize unlicensed equipment.',
      te: 'మీ ప్రాంతంలో రాత్రి 10 గంటల తర్వాత ఫంక్షన్ హాల్ లేదా ఈవెంట్‌లో లౌడ్‌స్పీకర్లు/DJ మోగిస్తుంటే వెంటనే 100/112కు కాల్ చేయండి—పెట్రోల్ పోలీసులు తక్షణమే ఆపివేస్తారు.'
    },
    officialLinks: [
      { label: 'Telangana Police Citizen Login (Event & Bandobast Permissions)', url: 'https://www.tspolice.gov.in' },
      { label: 'Cyberabad Police — Official Citizen Forms & Event NOCs', url: 'https://www.cyberabadpolice.gov.in/information/forms.html' },
      { label: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['firecracker-pandal-temp-fire-noc', 'excise-one-day-liquor-permit', 'tgpcb-pollution-complaints']
  },
  {
    id: 'arms-licence-ndal-alis',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Arms Licence Application, Renewal & UIN Verification (NDAL-ALIS)', te: 'ఆర్మ్స్ లైసెన్స్ దరఖాస్తు, రెన్యువల్ & UIN వెరిఫికేషన్ (NDAL-ALIS)' },
    summary: {
      en: 'Complete Telangana procedure under Arms Act 1959 & Rules 2016 to apply for a new non-prohibited bore Arms Licence (Form A-1), renew every 5 years (Form A-3), verify your 18-digit UIN on NDAL-ALIS, and comply with Election MCC weapon deposit rules.',
      te: 'ఆర్మ్స్ యాక్ట్ 1959 & రూల్స్ 2016 ప్రకారం NDAL-ALIS పోర్టల్‌లో కొత్త ఆర్మ్స్ లైసెన్స్ (ఫారమ్ A-1), 5 ఏళ్ల రెన్యువల్ (ఫారమ్ A-3), 18 అంకెల UIN తనిఖీ & ఎన్నికల కోడ్ (MCC) ఆయుధ డిపాజిట్ నిబంధనలు.'
    },
    facts: {
      en: [
        { label: 'National Portal', value: 'ndal-alis.gov.in (MHA NDAL-ALIS)' },
        { label: 'Licensing Authority', value: 'Commissioner of Police / District Collector' },
        { label: 'Firearm Cap / Validity', value: 'Max 2 firearms · Valid 5 years' },
        { label: 'Mandatory ID', value: '18-Digit UIN (Invalid without UIN)' }
      ],
      te: [
        { label: 'జాతీయ పోర్టల్', value: 'ndal-alis.gov.in (MHA NDAL-ALIS)' },
        { label: 'లైసెన్సింగ్ అధికారి', value: 'పోలీస్ కమిషనర్ / జిల్లా కలెక్టర్' },
        { label: 'పరిమితి / కాలపరిమితి', value: 'గరిష్ఠం 2 ఆయుధాలు · 5 ఏళ్ల చెల్లుబాటు' },
        { label: 'తప్పనిసరి గుర్తింపు', value: '18 అంకెల UIN (UIN లేకపోతే చెల్లదు)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Arms Licence Service', 'Statutory Form / Rule', 'Validity / Requirement'], te: ['ఆర్మ్స్ లైసెన్స్ సేవ', 'అధికారిక ఫారమ్ / నిబంధన', 'చెల్లుబాటు / నియమం'] },
      rows: {
        en: [
          ['New Individual Arms Licence (NPB)', 'Form A-1 on NDAL-ALIS + Form S-1/S-2/S-3', 'Requires threat perception + safety training'],
          ['Arms Licence Renewal', 'Form A-3 (Apply 60 days before expiry)', 'Renewed for 5 years · Late fee if delayed'],
          ['UIN (Unique Identification Number)', 'Mandatory MHA NDAL-ALIS electronic entry', 'Any booklet without 18-digit UIN is invalid'],
          ['Election MCC Weapon Deposit', 'District Screening Committee / ECI Directive', 'Deposit at local PS or authorised arms dealer']
        ],
        te: [
          ['కొత్త వ్యక్తిగత ఆర్మ్స్ లైసెన్స్ (NPB)', 'NDAL-ALIS ఫారమ్ A-1 + ఫారమ్ S-1/S-2/S-3', 'ముప్పు నివేదిక + ఆయుధ భద్రతా శిక్షణ తప్పనిసరి'],
          ['ఆర్మ్స్ లైసెన్స్ రెన్యువల్', 'ఫారమ్ A-3 (గడువుకు 60 రోజుల ముందే)', '5 ఏళ్లకు రెన్యువల్ · ఆలస్యమైతే అపరాధ రుసుము'],
          ['UIN (యూనిక్ ఐడెంటిఫికేషన్ నంబర్)', 'MHA NDAL-ALIS లో ఎలక్ట్రానిక్ నమోదు', '18 అంకెల UIN లేని ఏ లైసెన్స్ అయినా చెల్లదు'],
          ['ఎన్నికల కోడ్ (MCC) ఆయుధ డిపాజిట్', 'జిల్లా స్క్రీనింగ్ కమిటీ / ECI ఆదేశం', 'స్థానిక PS లేదా అధీకృత డీలర్ వద్ద డిపాజిట్']
        ]
      }
    },
    eligibility: {
      en: [
        'Eligible Grounds: Citizens aged 21+ with a clean record may apply for a Non-Prohibited Bore (NPB) licence strictly for genuine threat-to-life self-defence, rural crop protection, or certified sports shooting (NRAI/TRA).',
        'Strict 2-Firearm Cap (2019 Amendment): An individual can possess a maximum of 2 firearms nationwide (except renowned sports shooters). Holding a licence without an 18-digit NDAL-ALIS UIN is legally invalid.',
        'Mandatory Safety & Medical Checks: Applicants must attach Form S-1 (Accredited Firearm Safety Training Certificate), Form S-2 (Safe Custody/Storage Undertaking), and Form S-3 (Medical & Mental Fitness Certificate).'
      ],
      te: [
        'అర్హత కారణాలు: 21+ ఏళ్లు ఉండి నేర చరిత్ర లేని భారతీయ పౌరులు నిజమైన ప్రాణహాని స్వీయ రక్షణ, పంట రక్షణ లేదా గుర్తింపు పొందిన స్పోర్ట్స్ షూటింగ్ కోసం నాన్-ప్రొహిబిటెడ్ బోర్ (NPB) లైసెన్స్‌కు దరఖాస్తు చేయవచ్చు.',
        '2 ఆయుధాల పరిమితి: ఒక వ్యక్తి గరిష్ఠంగా 2 ఆయుధాలు మాత్రమే కలిగి ఉండవచ్చు. 18 అంకెల UIN లేని ఏ లైసెన్స్ అయినా చట్టబద్ధంగా చెల్లదు.',
        'భద్రత & వైద్య ధ్రువీకరణ: ఫారమ్ S-1 (ఆయుధ భద్రతా శిక్షణ), ఫారమ్ S-2 (సురక్షిత నిల్వ హామీ) & ఫారమ్ S-3 (వైద్య/మానసిక ఆరోగ్య పత్రం) జత చేయడం తప్పనిసరి.'
      ]
    },
    steps: {
      en: [
        'Register and fill Form A-1 (new licence) or Form A-3 (renewal) online on the Ministry of Home Affairs NDAL-ALIS portal (ndal-alis.gov.in) and print the application with generated reference number.',
        'Submit the signed docket with Aadhaar/PAN, address & 3-year ITR proofs, Forms S-1/S-2/S-3, and threat evidence at the Commissioner of Police Arms Branch (commissionerates) or District Collectorate.',
        'Local Police & Special Branch conduct thorough background, antecedents, and threat-perception verification (statutory 60-day verification report window).',
        'Once approved with an 18-digit UIN, buy the weapon only from an authorised dealer and get it endorsed. During Election MCC, deposit your firearm promptly at the local PS/dealer unless officially exempted.'
      ],
      te: [
        'కేంద్ర హోం శాఖ NDAL-ALIS పోర్టల్ (ndal-alis.gov.in) లో ఫారమ్ A-1 (కొత్తది) లేదా ఫారమ్ A-3 (రెన్యువల్) ఆన్‌లైన్ నింపి ప్రింట్ తీసుకోండి.',
        'ఆధార్/పాన్, చిరునామా, 3 ఏళ్ల ITR, ఫారమ్ S-1/S-2/S-3 & ముప్పు ఆధారాలతో పోలీస్ కమిషనర్ (CP) లేదా జిల్లా కలెక్టర్ ఆర్మ్స్ బ్రాంచ్‌లో సమర్పించండి.',
        'స్థానిక పోలీస్ & స్పెషల్ బ్రాంచ్ అధికారులు పూర్వాపరాలు మరియు ముప్పు అంచనా వెరిఫికేషన్ నివేదిక సమర్పిస్తారు.',
        '18 అంకెల UIN తో లైసెన్స్ మంజూరైన తర్వాత అధీకృత డీలర్ వద్ద మాత్రమే ఆయుధం కొని లైసెన్స్‌లో నమోదు చేయించండి. ఎన్నికల కోడ్ సమయంలో మినహాయింపు లేకపోతే ఆయుధాన్ని పోలీస్ స్టేషన్/డీలర్ వద్ద తప్పనిసరిగా డిపాజిట్ చేయండి.'
      ]
    },
    tips: {
      en: 'Apply for Arms Licence renewal at least 60 days BEFORE expiry—possessing a firearm or ammunition after licence expiry without timely renewal attracts criminal liability under the Arms Act.',
      te: 'ఆర్మ్స్ లైసెన్స్ గడువు ముగియడానికి కనీసం 60 రోజుల ముందే రెన్యువల్‌కు దరఖాస్తు చేయండి—గడువు దాటిన ఆయుధాన్ని కలిగి ఉండటం ఆర్మ్స్ చట్టం కింద తీవ్ర నేరం.'
    },
    officialLinks: [
      { label: 'NDAL-ALIS National Arms Licence Portal (Form A-1, A-3 & UIN)', url: 'https://ndal-alis.gov.in' },
      { label: 'Telangana Police Citizen Login', url: 'https://www.tspolice.gov.in' },
      { label: 'Cyberabad Police — Official Arms & Citizen Forms', url: 'https://www.cyberabadpolice.gov.in/information/forms.html' }
    ],
    related: ['police-fir-zero-fir', 'police-event-loudspeaker-permit', 'telangana-lokayukta-complaints']
  },
  {
    id: 'excise-one-day-liquor-permit',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'revenue',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'One-Day Liquor Event Permit (Form EP-1) & Excise MRP Complaints', te: 'వన్-డే మద్యం ఈవెంట్ పర్మిట్ (ఫారమ్ EP-1) & ఎక్సైజ్ MRP ఫిర్యాదులు' },
    summary: {
      en: 'How to legally serve liquor at private parties, weddings, farmhouses, and corporate events in Telangana using an online Form EP-1 Event Permit (₹9,000–₹11,000+ slab), plus reporting illicit/spurious liquor or wine-shop MRP overcharging on 1800-425-2523.',
      te: 'తెలంగాణలో వివాహాలు, పార్టీలు, ఫామ్‌హౌస్‌లు & కార్పొరేట్ ఈవెంట్లలో చట్టబద్ధంగా మద్యం వడ్డించడానికి ఆన్‌లైన్ ఫారమ్ EP-1 పర్మిట్ (₹9,000–₹11,000+ శ్లాబ్) మరియు అధిక MRP / కల్తీ మద్యంపై 1800-425-2523 ఫిర్యాదు విధానం.'
    },
    facts: {
      en: [
        { label: 'Permit Form', value: 'Form EP-1 (excise.telangana.gov.in)' },
        { label: 'Permit Fee Slab', value: '₹9,000 – ₹11,000+ (by area/guest slab)' },
        { label: 'Excise Toll-Free', value: '1800-425-2523 (MRP & Illicit Liquor)' },
        { label: 'Trigger Limit', value: 'Mandatory if > 6 bottles at party/venue' }
      ],
      te: [
        { label: 'పర్మిట్ ఫారమ్', value: 'ఫారమ్ EP-1 (excise.telangana.gov.in)' },
        { label: 'పర్మిట్ ఫీజు శ్లాబ్', value: '₹9,000 – ₹11,000+ (ప్రాంతం/అతిథుల బట్టి)' },
        { label: 'ఎక్సైజ్ టోల్-ఫ్రీ', value: '1800-425-2523 (MRP & కల్తీ ఫిర్యాదులు)' },
        { label: 'తప్పనిసరి పరిమితి', value: 'పార్టీలో 6 బాటిళ్లు దాటితే తప్పనిసరి' }
      ]
    },
    ratesTable: {
      headers: { en: ['Venue / Guest Slab (Form EP-1)', 'Indicative Permit Fee', 'Key Excise Condition'], te: ['వేదిక / అతిథుల శ్లాబ్ (ఫారమ్ EP-1)', 'అంచనా పర్మిట్ ఫీజు', 'ముఖ్య ఎక్సైజ్ నిబంధన'] },
      rows: {
        en: [
          ['Private Venue / Farmhouse (Non-GHMC / Smaller Slab)', '₹9,000 per day', 'Apply 2–3 days ahead; closed private guest list'],
          ['GHMC / Municipal Corporation Standard Event Slab', '₹11,000 – ₹12,000 per day', 'Valid for single notified date & licensed hours'],
          ['Large Gathering (>500 Guests) / Star Hotel / Commercial', 'Higher tiered slab (₹20,000+)', 'Separate Police & venue management NOC needed'],
          ['Wine Shop MRP Overcharging / NDPL Complaint', '₹0 Fee · Call 1800-425-2523', 'Keep printed bill/photo of bottle & shop name']
        ],
        te: [
          ['ప్రైవేట్ వేదిక / ఫామ్‌హౌస్ (నాన్-GHMC / చిన్న శ్లాబ్)', 'రోజుకు ₹9,000', '2–3 రోజుల ముందే దరఖాస్తు; ఆహ్వానితులకు మాత్రమే'],
          ['GHMC / మున్సిపల్ కార్పొరేషన్ సాధారణ ఈవెంట్', 'రోజుకు ₹11,000 – ₹12,000', 'నిర్దిష్ట తేదీ & అనుమతించిన వేళలకు మాత్రమే'],
          ['పెద్ద వేడుక (>500 మంది) / స్టార్ హోటల్ / కమర్షియల్', 'అధిక శ్లాబ్ (₹20,000+)', 'వేదిక NOC & పోలీస్ అనుమతి అదనంగా అవసరం'],
          ['వైన్ షాప్ అధిక MRP / నకిలీ మద్యం ఫిర్యాదు', '₹0 ఫీజు · 1800-425-2523కు కాల్', 'బిల్లు లేదా దుకాణం పేరు & ఫోటో ఉంచండి']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory One-Day Permit (Form EP-1): Under the Telangana Excise Act, 1968, serving over 6 bottles of liquor/beer at any wedding, farmhouse, or private party without Form EP-1 invites raid, seizure, and prosecution.',
        'Telangana Duty-Paid Liquor Only: Even with an EP-1 permit, serve ONLY liquor bought from licensed Telangana A4 retail shops (with intact TGBCL hologram seals). Bringing other-state or duty-free bottles is illegal NDPL.',
        'Citizen MRP & Anti-Adulteration Rights: Every Telangana wine shop must sell strictly at government-notified MRP and display the price list. Report overcharging, fake seals, or illicit/spurious toddy & liquor immediately on 1800-425-2523.'
      ],
      te: [
        'తప్పనిసరి ఫారమ్ EP-1: తెలంగాణ ఎక్సైజ్ చట్టం 1968 ప్రకారం ఫంక్షన్ హాల్, ఫామ్‌హౌస్ లేదా పార్టీలో 6 బాటిళ్లకు మించి మద్యం వడ్డించాలంటే వన్-డే ఈవెంట్ పర్మిట్ (EP-1) తప్పనిసరి; లేకపోతే రైడ్ & కేసు నమోదవుతుంది.',
        'తెలంగాణ మద్యం మాత్రమే: EP-1 పర్మిట్ ఉన్నా తెలంగాణ లైసెన్స్‌డ్ వైన్ షాపుల్లో కొన్న (TGBCL హోలోగ్రామ్ గల) మద్యాన్ని మాత్రమే వడ్డించాలి—ఇతర రాష్ట్రాల లేదా డ్యూటీ-ఫ్రీ బాటిళ్లు వాడటం నేరం.',
        'MRP & కల్తీ నిరోధక హక్కు: ఏ వైన్ షాపు అయినా ప్రభుత్వ MRP కంటే ఎక్కువ వసూలు చేసినా లేదా కల్తీ/నకిలీ మద్యం అమ్మినా 1800-425-2523కు వెంటనే ఫిర్యాదు చేయండి.'
      ]
    },
    steps: {
      en: [
        'Visit the Telangana Prohibition & Excise Department portal (excise.telangana.gov.in) at least 2–3 working days before your event and select “Apply for Event Permit (EP-1)”.',
        'Enter event date, exact venue address, expected guest count, host Aadhaar/PAN, and upload the Venue Owner / Banquet Hall NOC letter.',
        'Pay the applicable EP-1 challan fee online (₹9,000–₹11,000+ depending on venue jurisdiction and guest slab).',
        'Download the approved Event Permit signed by the District Prohibition & Excise Officer (DPEO), print it, and keep both the permit and Telangana retail purchase bills at the bar counter throughout the event.'
      ],
      te: [
        'వేడుకకు కనీసం 2–3 పని రోజుల ముందే excise.telangana.gov.in పోర్టల్‌లో “Event Permit (EP-1)” ఎంపికను తెరవండి.',
        'వేడుక తేదీ, వేదిక చిరునామా, అతిథుల సంఖ్య, హోస్ట్ ఆధార్/పాన్ & వేదిక యజమాని NOC అప్‌లోడ్ చేయండి.',
        'వర్తించే EP-1 ఫీజును (ప్రాంతం & అతిథుల శ్లాబ్ ప్రకారం ₹9,000–₹11,000+) ఆన్‌లైన్‌లో చెల్లించండి.',
        'DPEO మంజూరు చేసిన ఈవెంట్ పర్మిట్ ప్రింట్ & తెలంగాణ వైన్ షాప్ కొనుగోలు బిల్లులను ఈవెంట్ జరుగుతున్నంత సేపు వేదిక వద్ద ఉంచండి.'
      ]
    },
    tips: {
      en: 'Never serve alcohol to anyone below 21 years of age (Telangana legal drinking age) and never host unpermitted ticketed/paid-entry liquor parties—Form EP-1 covers private invitation events, not commercial liquor sales.',
      te: 'తెలంగాణలో 21 ఏళ్ల లోపు వారికి మద్యం వడ్డించడం నేరం. అలాగే ఫారమ్ EP-1 కేవలం ప్రైవేట్ ఆహ్వాన వేడుకలకు మాత్రమే—టికెట్ పెట్టి వాణిజ్యపరంగా మద్యం అమ్మడం నిషేధం.'
    },
    officialLinks: [
      { label: 'Telangana Prohibition & Excise Dept (Online Form EP-1 & Complaints)', url: 'https://excise.telangana.gov.in/' },
      { label: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['police-event-loudspeaker-permit', 'anti-narcotics-tganb-1908', 'anti-corruption-acb-1064']
  },
  {
    id: 'anti-narcotics-tganb-1908',
    category: 'justice-police',
    subcategoryId: 'police-fir-excise',
    subcategory: { en: 'Police FIR, Event Permits, Excise & Anti-Narcotics', te: 'పోలీస్ FIR, అనుమతులు, ఎక్సైజ్ & యాంటీ నార్కోటిక్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Anti-Narcotics Reporting (TGANB / EAGLE Force — 1908 Drug-Free Telangana)', te: 'యాంటీ నార్కోటిక్స్ ఫిర్యాదు (TGANB / EAGLE ఫోర్స్ — 1908 డ్రగ్స్ రహిత తెలంగాణ)' },
    summary: {
      en: 'How parents, students, and citizens can 100% confidentially report ganja, MDMA, hash oil, or drug peddling near schools, hostels, and pubs via 1908 or WhatsApp 8712671111, with strict informant protection and free de-addiction help.',
      te: 'పాఠశాలలు, హాస్టళ్లు, కాలేజీలు & పబ్స్ సమీపంలో గంజాయి, MDMA లేదా డ్రగ్స్ విక్రయాలపై 1908 లేదా వాట్సాప్ 8712671111 లో 100% గోప్యంగా ఫిర్యాదు చేయడం & ఉచిత డి-అడిక్షన్ పునరావాస సహాయం.'
    },
    facts: {
      en: [
        { label: '24×7 Drug Helpline', value: '1908 (Toll-Free · TGANB / EAGLE)' },
        { label: 'Confidential WhatsApp', value: '+91 87126 71111 (Photo / Location)' },
        { label: 'Official Portal', value: 'eagleforce.tspolice.gov.in' },
        { label: 'Privacy Guarantee', value: '100% Anonymous · Informant Protected' }
      ],
      te: [
        { label: '24×7 డ్రగ్స్ హెల్ప్‌లైన్', value: '1908 (టోల్-ఫ్రీ · TGANB / EAGLE)' },
        { label: 'గోప్య వాట్సాప్ నంబర్', value: '+91 87126 71111 (ఫోటో / లొకేషన్)' },
        { label: 'అధికారిక పోర్టల్', value: 'eagleforce.tspolice.gov.in' },
        { label: 'గోప్యతా హామీ', value: '100% అజ్ఞాత ఫిర్యాదు · పూర్తి రక్షణ' }
      ]
    },
    ratesTable: {
      headers: { en: ['Reporting / Support Channel', 'Contact / Access Point', 'Confidentiality & Outcome'], te: ['ఫిర్యాదు / సహాయ మార్గం', 'సంప్రదింపు వివరాలు', 'గోప్యత & ఫలితం'] },
      rows: {
        en: [
          ['TGANB / EAGLE Force Toll-Free', 'Dial 1908 (24×7 Statewide)', 'Caller identity never disclosed; rapid raid task force'],
          ['TGANB Confidential WhatsApp', '+91 87126 71111 (Text / Pin / Photo)', 'Zero name required; share landmark & time patterns'],
          ['Online Anonymous Tip Portal', 'eagleforce.tspolice.gov.in', 'Direct intelligence intake to Telangana Anti-Narcotics'],
          ['Voluntary De-Addiction & Counselling', 'NDPS Sec 64A Immunity · Govt Centres / 14416', 'Voluntary medical treatment protected from prosecution']
        ],
        te: [
          ['TGANB / EAGLE ఫోర్స్ టోల్-ఫ్రీ', 'డయల్ 1908 (24×7 రాష్ట్రవ్యాప్తం)', 'ఫిర్యాదుదారు పేరు ఎప్పటికీ వెల్లడించరు; తక్షణ రైడ్స్'],
          ['TGANB గోప్య వాట్సాప్', '+91 87126 71111 (మెసేజ్ / లొకేషన్)', 'పేరు చెప్పనక్కర్లేదు; స్థలం & సమయం పంపండి'],
          ['ఆన్‌లైన్ అజ్ఞాత సమాచార పోర్టల్', 'eagleforce.tspolice.gov.in', 'నేరుగా తెలంగాణ యాంటీ నార్కోటిక్స్ బ్యూరోకు చేరుతుంది'],
          ['స్వచ్ఛంద డి-అడిక్షన్ & కౌన్సెలింగ్', 'NDPS Sec 64A రక్షణ · ప్రభుత్వ కేంద్రాలు / 14416', 'చికిత్సకు ముందుకు వచ్చే బాధితులకు చట్టపరమైన రక్షణ']
        ]
      }
    },
    eligibility: {
      en: [
        '100% Confidential Reporting: Parents, students, hostel wardens, or citizens can tip off TGANB / EAGLE Force on ganja, hash oil, MDMA, or drug peddling near colleges, PGs, or pubs—anonymously and without court appearances.',
        'Campus Prahari Clubs: Every college and high school in Telangana maintains an Anti-Drug Committee (Prahari Club) linked to TGANB for early prevention and safe student reporting.',
        'Treatment Over Stigma (NDPS Sec 64A): Under NDPS Act Section 64A, a person caught with a small personal-use quantity who voluntarily enters a recognised de-addiction centre gets one-time immunity from prosecution.'
      ],
      te: [
        '100% గోప్య సమాచారం: తల్లిదండ్రులు, విద్యార్థులు, హాస్టల్ వార్డెన్లు లేదా ఎవరైనా కాలేజీలు, PGలు, టీ స్టాల్స్ లేదా పబ్స్ వద్ద గంజాయి, హాష్ ఆయిల్, MDMA లేదా డ్రగ్స్ విక్రయాలపై పేరు చెప్పకుండానే TGANBకి సమాచారం ఇవ్వవచ్చు.',
        'క్యాంపస్ ప్రహరీ క్లబ్స్: ప్రతి తెలంగాణ కాలేజీ & పాఠశాలలో విద్యార్థుల భద్రత కోసం TGANBతో అనుసంధానమైన యాంటీ-డ్రగ్ కమిటీ (ప్రహరీ క్లబ్) పనిచేస్తుంది.',
        'చికిత్సకు చట్టపరమైన రక్షణ (NDPS Sec 64A): డ్రగ్స్ వ్యసనానికి లోనైన యువత స్వచ్ఛందంగా ప్రభుత్వ గుర్తింపు పొందిన డి-అడిక్షన్ కేంద్రంలో చికిత్స పొందితే కేసు నుండి రక్షణ లభిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Never confront drug peddlers personally—note the exact spot/landmark, vehicle registration number, timing pattern, and suspect description safely from a distance.',
        'Call 1908 toll-free, send a WhatsApp tip to +91 87126 71111, or submit an anonymous report on eagleforce.tspolice.gov.in.',
        'TGANB / EAGLE Force intelligence units verify the tip discreetly and execute enforcement raids without ever exposing the informant.',
        'For free confidential de-addiction help for a student or family member, contact TGANB counselling via 1908, Government Hospital De-addiction Centres (IMH Erragadda / District Hospitals), or Tele-MANAS 14416.'
      ],
      te: [
        'డ్రగ్స్ విక్రేతలతో నేరుగా గొడవకు దిగకండి—దూరం నుండే స్థలం, వాహనం నంబర్, సమయం & అనుమానితుల వివరాలను గమనించండి.',
        'వెంటనే 1908కు కాల్ చేయండి లేదా వాట్సాప్ +91 87126 71111 లో లేదా eagleforce.tspolice.gov.in లో గోప్యంగా తెలియజేయండి.',
        'TGANB / EAGLE బృందాలు మీ వివరాలు బయటకు రాకుండానే నిఘా పెట్టి దాడులు నిర్వహిస్తాయి.',
        'మీ కుటుంబంలో లేదా స్నేహితుల్లో ఎవరైనా వ్యసనానికి లోనైతే 1908 కౌన్సెలింగ్, ఎర్రగడ్డ మానసిక వైద్యశాల/జిల్లా ఆసుపత్రి డి-అడిక్షన్ కేంద్రం లేదా Tele-MANAS 14416 లో ఉచిత గోప్య చికిత్స పొందండి.'
      ]
    },
    tips: {
      en: 'Informants whose tips lead to major narcotics seizures are also eligible for confidential government cash rewards under the NDPS Informant Reward Policy—while remaining strictly anonymous.',
      te: 'భారీ డ్రగ్స్ పట్టివేతకు దోహదపడే ఖచ్చితమైన సమాచారం ఇచ్చిన పౌరులకు పేరు గోప్యంగా ఉంచుతూనే ప్రభుత్వ రివార్డు పాలసీ కింద నగదు బహుమతి అందించే అవకాశం ఉంది.'
    },
    officialLinks: [
      { label: 'TGANB / EAGLE Force Official Anti-Narcotics Portal (1908)', url: 'https://eagleforce.tspolice.gov.in/' },
      { label: 'Telangana Police Citizen Login', url: 'https://www.tspolice.gov.in' },
      { label: 'Hyderabad City Police — Hawk Eye App', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' }
    ],
    related: ['excise-one-day-liquor-permit', 'police-fir-zero-fir', 'tslsa-free-legal-aid-15100']
  },
  {
    id: 'tslsa-free-legal-aid-15100',
    category: 'justice-police',
    subcategoryId: 'legal-aid-rti-acb',
    subcategory: { en: 'Free Legal Aid, RTI & Anti-Corruption (ACB 1064)', te: 'ఉచిత న్యాయ సహాయం, RTI & అవినీతి నిరోధక (ACB 1064)' },
    deptId: 'law',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Free Legal Aid & Free Court Lawyers (TSLSA — 15100, Section 12)', te: 'ఉచిత న్యాయ సహాయం & ఉచిత కోర్టు లాయర్లు (TSLSA — 15100, సెక్షన్ 12)' },
    summary: {
      en: 'How eligible Telangana citizens get 100% free experienced court advocates, zero court fees, free drafting, and appeal representation from Mandal Court to Telangana High Court under Section 12 of the Legal Services Authorities Act.',
      te: 'లీగల్ సర్వీసెస్ అథారిటీస్ చట్టం సెక్షన్ 12 ప్రకారం అర్హులైన తెలంగాణ పౌరులకు మండల కోర్టు నుండి తెలంగాణ హైకోర్టు వరకు 100% ఉచిత లాయర్లు, కోర్టు ఫీజుల మినహాయింపు & అప్పీల్ సేవలు.'
    },
    facts: {
      en: [
        { label: 'National Legal Aid', value: '15100 (Toll-Free · NALSA / TSLSA)' },
        { label: 'Income Ceiling (TG)', value: 'Below ₹3,00,000/yr (General category)' },
        { label: 'No Income Limit For', value: 'ALL Women, Children, SC/ST & PwD' },
        { label: 'Cost to Citizen', value: '₹0 (Lawyer, Court Fee & Copies Free)' }
      ],
      te: [
        { label: 'న్యాయ సహాయ హెల్ప్‌లైన్', value: '15100 (టోల్-ఫ్రీ · NALSA / TSLSA)' },
        { label: 'ఆదాయ పరిమితి (TG)', value: 'ఏడాదికి ₹3,00,000 లోపు (సాధారణ)' },
        { label: 'ఆదాయ పరిమితి లేనివారు', value: 'అందరు మహిళలు, పిల్లలు, SC/ST & దివ్యాంగులు' },
        { label: 'పౌరునికి ఖర్చు', value: '₹0 (లాయర్, కోర్టు ఫీజు & కాపీలు ఉచితం)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Eligible Category (Sec 12)', 'Income Limit Applied', 'What Is Covered 100% Free'], te: ['అర్హత వర్గం (సెక్షన్ 12)', 'ఆదాయ పరిమితి', '100% ఉచితంగా లభించే సేవలు'] },
      rows: {
        en: [
          ['ALL Women & ALL Children (<18 yrs)', 'NONE (Irrespective of income)', 'Civil, Family, Maintenance, Domestic Violence & Criminal'],
          ['SC / ST Citizens & Persons with Disability', 'NONE (Irrespective of income)', 'Panel Advocate + Court Fee + Drafting + Certified Copies'],
          ['Industrial Workmen & Persons in Custody', 'NONE (Irrespective of income)', 'Labour Court, Bail, Trial & High Court Appeal Defence'],
          ['General Category Citizens (Telangana)', 'Annual Income < ₹3,00,000', 'Full representation at MLSC, DLSA & TG High Court']
        ],
        te: [
          ['అందరు మహిళలు & పిల్లలు (<18 ఏళ్లు)', 'ఏ పరిమితీ లేదు (ఆదాయంతో సంబంధం లేదు)', 'సివిల్, ఫ్యామిలీ, భరణం, గృహహింస & క్రిమినల్ కేసులు'],
          ['SC / ST పౌరులు & దివ్యాంగులు (PwD)', 'ఏ పరిమితీ లేదు (ఆదాయంతో సంబంధం లేదు)', 'ప్యానెల్ లాయర్ + కోర్టు ఫీజు + డ్రాఫ్టింగ్ + కాపీలు'],
          ['పారిశ్రామిక కార్మికులు & కస్టడీలో ఉన్నవారు', 'ఏ పరిమితీ లేదు (ఆదాయంతో సంబంధం లేదు)', 'లేబర్ కోర్టు, బెయిల్, విచారణ & హైకోర్టు అప్పీల్'],
          ['సాధారణ వర్గ పౌరులు (తెలంగాణ)', 'వార్షిక ఆదాయం ₹3,00,000 లోపు', 'మండల, జిల్లా & తెలంగాణ హైకోర్టులో పూర్తి ఉచిత సేవ']
        ]
      }
    },
    eligibility: {
      en: [
        'Zero Income Limit (Sec 12, LSA Act 1987): ALL women, children (<18), SC/ST citizens, Persons with Disability (PwD), industrial workmen, disaster/trafficking victims, and persons in custody qualify automatically regardless of income.',
        'General Category Income Limit: In Telangana, any other citizen whose annual income is below ₹3,00,000 (₹5,00,000 for Supreme Court legal aid) qualifies via a simple income certificate or self-declaration affidavit.',
        'All-Inclusive Free Coverage: TSLSA pays the panel advocate’s fee, court fees, process fees, typing/drafting charges, and certified copy expenses for filing, defending, or appealing cases.'
      ],
      te: [
        'ఆదాయ పరిమితి లేని వర్గాలు (సెక్షన్ 12): ప్రతి మహిళ, 18 ఏళ్ల లోపు ప్రతి చిన్నారి, SC/ST పౌరులు, దివ్యాంగులు, పారిశ్రామిక కార్మికులు, విపత్తు/అత్యాచార బాధితులు & జైలు/కస్టడీలో ఉన్నవారు ఆదాయంతో సంబంధం లేకుండా ఉచిత న్యాయ సహాయానికి అర్హులు.',
        'సాధారణ వర్గ ఆదాయ పరిమితి: తెలంగాణలో వార్షిక ఆదాయం ₹3,00,000 లోపు ఉన్న ఏ పౌరుడైనా ఆదాయ ధ్రువీకరణ పత్రం లేదా అఫిడవిట్‌తో ఉచిత లాయర్‌ను పొందవచ్చు.',
        'పూర్తి ఖర్చు ఉచితం: ప్యానెల్ లాయర్ ఫీజు, కోర్టు ఫీజు, టైపింగ్, డ్రాఫ్టింగ్ & సర్టిఫైడ్ కాపీల ఖర్చులన్నీ TSLSA భరిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Apply online in 5 minutes via the NALSA Legal Services Portal (nalsa.gov.in) selecting “Telangana”, your District Legal Services Authority (DLSA), and nature of dispute.',
        'Or walk directly into the Legal Aid Clinic / Front Office located inside every District Court Complex (DLSA), Mandal Court (MLSC), or the Telangana High Court Legal Services Committee (HCLSC), Hyderabad.',
        'Attach your Aadhaar and eligibility proof (Caste/PwD/Income certificate or simple affidavit; women/children need only ID proof) along with copies of FIR, legal notice, or court papers.',
        'A Panel Advocate (or Legal Aid Defense Counsel for criminal cases) is allotted promptly—you can also dial 15100 for instant tele-legal advice and application status.'
      ],
      te: [
        'NALSA ఆన్‌లైన్ పోర్టల్ (nalsa.gov.in) లో “Telangana” & మీ జిల్లా DLSA ఎంచుకుని 5 నిమిషాల్లో దరఖాస్తు చేయండి.',
        'లేదా మీ జిల్లా కోర్టు (DLSA), మండల కోర్టు (MLSC) లేదా తెలంగాణ హైకోర్టు లీగల్ సర్వీసెస్ ఫ్రంట్ ఆఫీస్‌కు నేరుగా వెళ్లండి.',
        'ఆధార్, అర్హత ఆధారం (కుల/దివ్యాంగ/ఆదాయ పత్రం; మహిళలకు కేవలం ID చాలు) మరియు FIR/నోటీసు కాపీలు జత చేయండి.',
        'వెంటనే అనుభవజ్ఞుడైన ప్యానెల్ లాయర్‌ను కేటాయిస్తారు—సందేహాలకు లేదా స్టేటస్ కోసం 15100కు ఉచితంగా కాల్ చేయండి.'
      ]
    },
    tips: {
      en: 'If a TSLSA-assigned panel lawyer ever asks you for money or neglects your case, report it immediately to the DLSA Secretary (Senior Civil Judge) at your District Court—a fresh lawyer will be reassigned at zero cost.',
      te: 'TSLSA కేటాయించిన ఉచిత లాయర్ ఎప్పుడైనా డబ్బు అడిగినా లేదా కేసును పట్టించుకోకపోయినా వెంటనే జిల్లా కోర్టులోని DLSA సెక్రటరీ (సీనియర్ సివిల్ జడ్జి)కి ఫిర్యాదు చేయండి—వెంటనే మరో లాయర్‌ను నియమిస్తారు.'
    },
    officialLinks: [
      { label: 'NALSA LSAMS — Direct Online Free Legal Aid Application', url: 'https://nalsa.gov.in' },
      { label: 'Telangana State Legal Services Authority (TSLSA — 15100)', url: 'https://tslsa.telangana.gov.in' }
    ],
    related: ['lok-adalat-permanent-lok-adalat', 'police-fir-zero-fir', 'telangana-human-rights-tshrc']
  },
  {
    id: 'lok-adalat-permanent-lok-adalat',
    category: 'justice-police',
    subcategoryId: 'legal-aid-rti-acb',
    subcategory: { en: 'Free Legal Aid, RTI & Anti-Corruption (ACB 1064)', te: 'ఉచిత న్యాయ సహాయం, RTI & అవినీతి నిరోధక (ACB 1064)' },
    deptId: 'law',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Lok Adalat & Permanent Lok Adalat (Zero-Fee Binding Settlements)', te: 'లోక్ అదాలత్ & పర్మనెంట్ లోక్ అదాలత్ (జీరో-ఫీజు తుది రాజీ పరిష్కారాలు)' },
    summary: {
      en: 'Settle motor accident, cheque bounce (NI Act 138), bank loan, family, traffic challan, and public utility disputes (up to ₹1 Cr in Permanent Lok Adalat) with zero fee, 100% court-fee refund, and a binding award.',
      te: 'మోటార్ ప్రమాదాలు, చెక్ బౌన్స్ (Sec 138), బ్యాంకు లోన్, కుటుంబ వివాదాలు, ట్రాఫిక్ చలాన్లు & ప్రజా సేవల కేసులను (₹1 కోటి వరకు) జీరో ఫీజు, 100% కోర్టు ఫీజు రీఫండ్ & తుది తీర్పుతో వేగంగా పరిష్కరించుకునే విధానం.'
    },
    facts: {
      en: [
        { label: 'Filing / Settlement Fee', value: '₹0 (Plus 100% refund of paid court fee)' },
        { label: 'PLA Utility Limit', value: 'Up to ₹1 Crore (Pre-litigation disputes)' },
        { label: 'Award Legal Force', value: 'Binding Civil Decree · No Appeal' },
        { label: 'Authority / Helpline', value: 'TSLSA / District Courts · Dial 15100' }
      ],
      te: [
        { label: 'దాఖలు / రాజీ ఫీజు', value: '₹0 (కట్టిన కోర్టు ఫీజు 100% వెనక్కి)' },
        { label: 'PLA ప్రజా సేవల పరిమితి', value: '₹1 కోటి వరకు (కోర్టుకు ముందే పరిష్కారం)' },
        { label: 'తీర్పు చట్టబద్ధత', value: 'సివిల్ డిక్రీ సమానం · అప్పీల్ ఉండదు' },
        { label: 'అధికారిక సంస్థ', value: 'TSLSA / జిల్లా కోర్టులు · డయల్ 15100' }
      ]
    },
    ratesTable: {
      headers: { en: ['Forum Type', 'Disputes Covered', 'Key Advantage & Binding Force'], te: ['ఫోరం రకం', 'పరిష్కరించే వివాదాలు', 'ప్రధాన ప్రయోజనం & తీర్పు బలం'] },
      rows: {
        en: [
          ['National / Regular Lok Adalat', 'MACT accidents, NI Act 138 cheque bounce, compoundable criminal, family, bank recovery, civil', '₹0 fee · 100% court-fee refund · Mutual consent decree'],
          ['Special Traffic Challan Lok Adalat', 'Pending Telangana police e-challans (during notified benches)', 'Quick single-sitting disposal & concession when notified'],
          ['Permanent Lok Adalat (PLA-PUS)', 'Pre-litigation power, water, hospital, insurance, telecom, transport, banking/housing up to ₹1 Cr', '₹0 fee · Conciliates first, then decides on merits if needed'],
          ['Pre-Litigation Bank / Loan Settlement', 'NPA education, MSME, or personal loans before suit', 'Direct one-time settlement (OTS) waivers without lawyer cost']
        ],
        te: [
          ['జాతీయ / సాధారణ లోక్ అదాలత్', 'MACT ప్రమాదాలు, Sec 138 చెక్ బౌన్స్, కుటుంబ, సివిల్, బ్యాంకు & రాజీపడే క్రిమినల్ కేసులు', '₹0 ఫీజు · కట్టిన కోర్టు ఫీజు 100% రీఫండ్ · తుది తీర్పు'],
          ['ప్రత్యేక ట్రాఫిక్ చలాన్ లోక్ అదాలత్', 'పెండింగ్ తెలంగాణ పోలీస్ ఇ-చలాన్లు (నోటిఫై చేసినప్పుడు)', 'ఒకే సిట్టింగ్‌లో వేగవంతమైన పరిష్కారం'],
          ['పర్మనెంట్ లోక్ అదాలత్ (PLA-PUS)', '₹1 కోటి వరకు విద్యుత్, నీరు, ఆసుపత్రి, ఇన్సూరెన్స్, బ్యాంకింగ్, ట్రాన్స్‌పోర్ట్ సేవలు', '₹0 ఫీజు · రాజీ కుదరకపోయినా మెరిట్‌పై తీర్పు ఇస్తుంది'],
          ['కోర్టుకు ముందే బ్యాంకు లోన్ రాజీ', 'NPA విద్యా, MSME లేదా పర్సనల్ లోన్ వివాదాలు', 'లాయర్ ఖర్చు లేకుండానే వన్-టైమ్ సెటిల్‌మెంట్ (OTS)']
        ]
      }
    },
    eligibility: {
      en: [
        'Regular & National Lok Adalat: Available to ANY citizen (no income limit) for both pre-litigation disputes and pending court cases—except non-compoundable serious criminal offences (e.g., murder, rape) or contested divorce where mutual consent is absent.',
        'Permanent Lok Adalat (Sec 22A–22E, LSA Act): Pre-litigation forum for disputes up to ₹1 Cr involving power (TGSPDCL/TGNPDCL), water (HMWSSB), hospitals, insurance, telecom, transport, or banking—must be filed BEFORE civil court.',
        'Finality & Court-Fee Refund: Under Section 21 of the Legal Services Authorities Act, a Lok Adalat award is equivalent to a final civil court decree with NO further appeal, and any court fee already paid in a settled pending civil suit is refunded in full.'
      ],
      te: [
        'సాధారణ / జాతీయ లోక్ అదాలత్: ఆదాయ పరిమితి లేకుండా ఏ పౌరుడైనా కోర్టులో పెండింగ్‌లో ఉన్న లేదా కోర్టుకు వెళ్లని రాజీపడే వివాదాలను (తీవ్ర నాన్-కాంపౌండబుల్ నేరాలు మినహా) ఇక్కడ పరిష్కరించుకోవచ్చు.',
        'పర్మనెంట్ లోక్ అదాలత్ (PLA-PUS): విద్యుత్, తాగునీరు, ఆసుపత్రి, ఇన్సూరెన్స్, టెలికాం, రవాణా, బ్యాంకింగ్ & హౌసింగ్ సేవలకు సంబంధించిన ₹1 కోటి లోపు వివాదాలకు కోర్టుకు వెళ్లకముందే నేరుగా ఇక్కడ దరఖాస్తు చేయాలి.',
        'తుది తీర్పు & కోర్టు ఫీజు రీఫండ్: సెక్షన్ 21 ప్రకారం లోక్ అదాలత్ తీర్పు సివిల్ కోర్టు డిక్రీతో సమానం (అప్పీల్ ఉండదు) మరియు పెండింగ్ సివిల్ కేసు రాజీ పడితే కట్టిన కోర్టు ఫీజు మొత్తం తిరిగి వస్తుంది.'
      ]
    },
    steps: {
      en: [
        'For a Pending Court Case: Submit a simple memo to the presiding Judge (or inform the District Legal Services Authority — DLSA) requesting referral to the upcoming National/Monthly Lok Adalat.',
        'For a Pre-Litigation Public Utility Dispute (up to ₹1 Cr — Power, Water, Insurance, Hospital): File a plain-paper petition with bills/policies at your District Court’s Permanent Lok Adalat (₹0 court fee, lawyer optional).',
        'Attend the scheduled Lok Adalat bench with your Aadhaar and original documents; the judicial officer and panel members help both parties negotiate fair terms.',
        'Once signed, collect your official Lok Adalat Award copy immediately (and submit the award to the trial court for 100% court-fee refund if it was a pending civil suit).'
      ],
      te: [
        'పెండింగ్ కోర్టు కేసు కోసం: సంబంధిత జడ్జికి ఒక సాధారణ మెమో ఇచ్చి (లేదా DLSA లో తెలిపి) రాబోయే జాతీయ/నెలవారీ లోక్ అదాలత్‌కు కేసును రిఫర్ చేయించుకోండి.',
        'ప్రజా సేవల వివాదానికి (ఇన్సూరెన్స్, విద్యుత్, ఆసుపత్రి ₹1 కోటి లోపు): మీ జిల్లా కోర్టు కాంప్లెక్స్‌లోని పర్మనెంట్ లోక్ అదాలత్‌లో బిల్లులు/పాలసీ కాపీలతో సాధారణ కాగితంపై జీరో ఫీజుతో దరఖాస్తు చేయండి.',
        'నిర్ణయించిన తేదీన ఆధార్ & అసలు పత్రాలతో హాజరై జడ్జి సమక్షంలో ఇరుపక్షాల అంగీకారంతో రాజీ కుదుర్చుకోండి.',
        'సంతకం చేసిన వెంటనే అధికారిక లోక్ అదాలత్ అవార్డు కాపీ పొందండి (పెండింగ్ సివిల్ కేసు అయితే కోర్టు ఫీజు 100% రీఫండ్ క్లెయిమ్ చేయండి).'
      ]
    },
    tips: {
      en: 'Check the quarterly National Lok Adalat calendar on tslsa.telangana.gov.in—insurance companies and banks routinely authorise generous motor-accident payouts and loan interest waivers specifically on National Lok Adalat days.',
      te: 'tslsa.telangana.gov.in లో త్రైమాసిక జాతీయ లోక్ అదాలత్ తేదీలను గమనించండి—ఆ రోజుల్లో ఇన్సూరెన్స్ కంపెనీలు & బ్యాంకులు ప్రత్యేక రాయితీలతో వేగంగా పరిహారాలు/లోన్ సెటిల్‌మెంట్లు మంజూరు చేస్తాయి.'
    },
    officialLinks: [
      { label: 'Telangana State Legal Services Authority (Lok Adalat Calendar & PLA)', url: 'https://tslsa.telangana.gov.in' },
      { label: 'NALSA Online Application & Legal Services Portal', url: 'https://nalsa.gov.in' }
    ],
    related: ['tslsa-free-legal-aid-15100', 'rti-telangana', 'praja-vani-grievance']
  },
  {
    id: 'telangana-lokayukta-complaints',
    category: 'justice-police',
    subcategoryId: 'legal-aid-rti-acb',
    subcategory: { en: 'Free Legal Aid, RTI & Anti-Corruption (ACB 1064)', te: 'ఉచిత న్యాయ సహాయం, RTI & అవినీతి నిరోధక (ACB 1064)' },
    deptId: 'law',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Telangana Lokayukta: Complaints Against Maladministration & Abuse of Power', te: 'తెలంగాణ లోకాయుక్త: ప్రభుత్వ అధికారుల పరిపాలనా లోపాలు & అధికార దుర్వినియోగంపై ఫిర్యాదు' },
    summary: {
      en: 'How citizens file a formal complaint with the Institution of Telangana Lokayukta & Upa-Lokayukta (Basheerbagh, Hyderabad) against state public servants or elected officials for maladministration, wilful file delay, nepotism, or abuse of official position.',
      te: 'రాష్ట్ర ప్రభుత్వ ఉద్యోగులు లేదా ప్రజాప్రతినిధుల పరిపాలనా లోపాలు, ఉద్దేశపూర్వక ఫైళ్ల జాప్యం, పక్షపాతం లేదా అధికార దుర్వినియోగంపై తెలంగాణ లోకాయుక్త (బషీర్‌బాగ్, హైదరాబాద్) లో ఫిర్యాదు దాఖలు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Portal', value: 'lokayukta.telangana.gov.in' },
        { label: 'Office Location', value: 'Basheerbagh, Hyderabad (Telangana)' },
        { label: 'Filing Format', value: 'Form I + Notarised Affidavit (Form II)' },
        { label: 'Live Bribe Demand?', value: 'Call ACB 1064 first for immediate trap' }
      ],
      te: [
        { label: 'అధికారిక పోర్టల్', value: 'lokayukta.telangana.gov.in' },
        { label: 'కార్యాలయ చిరునామా', value: 'బషీర్‌బాగ్, హైదరాబాద్ (తెలంగాణ)' },
        { label: 'దాఖలు విధానం', value: 'ఫారమ్-I + నోటరీ అఫిడవిట్ (ఫారమ్-II)' },
        { label: 'లంచం అడుగుతున్నారా?', value: 'తక్షణ ట్రాప్ కోసం ముందు ACB 1064కు కాల్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Lokayukta Category', 'Who / What Is Covered', 'Key Requirement / Exclusion'], te: ['లోకాయుక్త విభాగం', 'ఎవరిపై / దేనిపై ఫిర్యాదు', 'ముఖ్య నిబంధన / మినహాయింపు'] },
      rows: {
        en: [
          ['Grievance (Maladministration)', 'Wilful delay, unreasonable refusal, unjust administrative order causing citizen hardship', 'Must attach proof of prior representation/application'],
          ['Allegation (Abuse / Corruption)', 'State ministers, MLAs, IAS/IPS, Tahsildars, Municipal/PSU officials abusing position', 'Form I + sworn notarised affidavit + documentary proof'],
          ['Limitation Period (Act of 1983)', 'Grievances: within 1 year · Allegations: within 6 years of act', 'Delayed complaints require written condonation cause'],
          ['Outside Lokayukta Jurisdiction', 'Active court/sub-judice cases, private disputes, central govt staff', 'Use Courts / CBI / TSHRC (for human rights) instead']
        ],
        te: [
          ['గ్రీవెన్స్ (పరిపాలనా లోపం)', 'ఉద్దేశపూర్వక జాప్యం, అన్యాయమైన అధికారుల నిర్ణయం, వేధింపు', 'ముందుగా అధికారులకు ఇచ్చిన దరఖాస్తు/రసీదు జత చేయాలి'],
          ['అలిగేషన్ (అధికార దుర్వినియోగం)', 'మంత్రులు, MLAలు, IAS/IPS, తహసీల్దార్, మున్సిపల్/కార్పొరేషన్ అధికారులు', 'ఫారమ్-I + నోటరీ అఫిడవిట్ + రాతపూర్వక ఆధారాలు'],
          ['కాలపరిమితి (1983 చట్టం)', 'గ్రీవెన్స్: 1 ఏడాదిలోపు · ఆరోపణలు: 6 ఏళ్లలోపు', 'ఆలస్యానికి తగిన కారణం రాతపూర్వకంగా చూపాలి'],
          ['లోకాయుక్త పరిధిలోకి రానివి', 'కోర్టులో పెండింగ్ కేసులు, ప్రైవేట్ తగాదాలు, కేంద్ర ఉద్యోగులు', 'వీటికి కోర్టులు / CBI / TSHRC ను ఆశ్రయించాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Statutory Ombudsman (Lokayukta Act, 1983): Any citizen facing maladministration, wilful file/pension delay, nepotism, or abuse of office by Telangana ministers, legislators, IAS/IPS, municipal/panchayat heads, or state staff can complain.',
        'Lokayukta vs ACB (1064): If an official is demanding a cash bribe RIGHT NOW, call Anti-Corruption Bureau (ACB) 1064 for a red-handed trap. Use Lokayukta for systemic maladministration, unjust orders, or abuse of power.',
        'Excluded Matters: Purely private land/neighbour disputes, service matters of central government employees (Railways/Banks/Income Tax), and disputes already sub-judice before any court or tribunal are outside Lokayukta jurisdiction.'
      ],
      te: [
        'రాష్ట్ర ప్రభుత్వ అధికారులపై ఓంబుడ్స్‌మన్ (1983 చట్టం): మంత్రులు, ఎమ్మెల్యేలు, మున్సిపల్/పంచాయతీ ప్రతినిధులు, తహసీల్దార్లు లేదా రాష్ట్ర ఉద్యోగుల పరిపాలనా లోపాలు, ఫైళ్ల జాప్యం లేదా అధికార దుర్వినియోగంపై ఫిర్యాదు చేయవచ్చు.',
        'లోకాయుక్త vs ACB (1064): ఏదైనా అధికారి ప్రస్తుతం నేరుగా లంచం డిమాండ్ చేస్తుంటే రెడ్-హ్యాండెడ్ ట్రాప్ కోసం వెంటనే ACB 1064కు కాల్ చేయండి. పరిపాలనా అన్యాయాలు & అధికారుల నిర్లక్ష్యంపై లోకాయుక్తను ఆశ్రయించండి.',
        'మినహాయింపులు: ప్రైవేట్ ఆస్తి తగాదాలు, కేంద్ర ప్రభుత్వ ఉద్యోగుల సమస్యలు & ఇప్పటికే కోర్టులో ఉన్న కేసులను లోకాయుక్త విచారించదు.'
      ]
    },
    steps: {
      en: [
        'First assemble a clean paper trail: copies of your original application/MeeSeva/Praja Vani receipt, RTI reply (if any), and the specific officer’s name, designation, and office address.',
        'Download Form I (Complaint Format) and Form II (Sworn Affidavit) from lokayukta.telangana.gov.in.',
        'Fill in exact chronological facts, attach self-attested documentary evidence in duplicate, and get the Affidavit signed before a Notary Public / Oath Commissioner.',
        'Submit in person or send via Registered Post to The Registrar, Institution of Telangana Lokayukta, 5-9-49, Basheerbagh, Hyderabad – 500063, and track your complaint/case number online at lokayukta.telangana.gov.in.'
      ],
      te: [
        'ముందుగా రాతపూర్వక ఆధారాలు సిద్ధం చేసుకోండి: మీ దరఖాస్తు/మీసేవ/ప్రజా వాణి రసీదు, RTI జవాబు (ఉంటే) & సంబంధిత అధికారి పేరు, హోదా మరియు కార్యాలయ చిరునామా.',
        'lokayukta.telangana.gov.in పోర్టల్ నుండి ఫారమ్-I (ఫిర్యాదు) & ఫారమ్-II (అఫిడవిట్) డౌన్‌లోడ్ చేసుకోండి.',
        'జరిగిన అన్యాయాన్ని తేదీల వారీగా స్పష్టంగా రాసి, ఆధారాల జిరాక్స్ కాపీలను జత చేసి అఫిడవిట్‌పై నోటరీ పబ్లిక్ సంతకం చేయించండి.',
        'రిజిస్ట్రార్, తెలంగాణ లోకాయుక్త సంస్థ, 5-9-49, బషీర్‌బాగ్, హైదరాబాద్ – 500063 కు నేరుగా లేదా రిజిస్టర్డ్ పోస్ట్ ద్వారా సమర్పించి lokayukta.telangana.gov.in లో కేసు స్థితిని ట్రాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'Attach a Praja Vani acknowledgement or RTI reply proving the department failed to act—well-documented complaints promptly trigger Lokayukta inquiry notices to the District Collector or Head of Department.',
      te: 'సంబంధిత శాఖ చర్య తీసుకోలేదని నిరూపించే ప్రజా వాణి రసీదు లేదా RTI జవాబును జత చేస్తే లోకాయుక్త వెంటనే జిల్లా కలెక్టర్ లేదా శాఖాధిపతికి విచారణ నోటీసులు జారీ చేస్తుంది.'
    },
    officialLinks: [
      { label: 'Institution of Telangana Lokayukta (Form I, Affidavit & Case Status)', url: 'https://lokayukta.telangana.gov.in' },
      { label: 'TSLSA — Free Legal Aid & Drafting Guidance (15100)', url: 'https://tslsa.telangana.gov.in' }
    ],
    related: ['telangana-human-rights-tshrc', 'anti-corruption-acb-1064', 'rti-telangana']
  },
  {
    id: 'telangana-human-rights-tshrc',
    category: 'justice-police',
    subcategoryId: 'legal-aid-rti-acb',
    subcategory: { en: 'Free Legal Aid, RTI & Anti-Corruption (ACB 1064)', te: 'ఉచిత న్యాయ సహాయం, RTI & అవినీతి నిరోధక (ACB 1064)' },
    deptId: 'law',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Telangana State Human Rights Commission (TSHRC): Custodial Violence & Rights Violations', te: 'తెలంగాణ రాష్ట్ర మానవ హక్కుల కమిషన్ (TSHRC): కస్టడీ హింస & మానవ హక్కుల ఉల్లంఘన ఫిర్యాదులు' },
    summary: {
      en: 'File a zero-fee online complaint via HRCNet (nhrc.nic.in) to the Telangana State Human Rights Commission (Nampally) within 1 year for custodial violence, illegal detention, police excess, or state institutional neglect.',
      te: 'కస్టడీ హింస, అక్రమ నిర్బంధం, పోలీసుల అతిక్రమణలు లేదా ప్రభుత్వ ఆసుపత్రులు/హాస్టళ్ల నిర్లక్ష్యంపై 1 ఏడాదిలోపు HRCNet (nhrc.nic.in) ద్వారా జీరో ఫీజుతో TSHRC (నాంపల్లి) కు ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'Online Filing Portal', value: 'nhrc.nic.in (Select Telangana SHRC)' },
        { label: 'Commission Office', value: 'Gruhakalpa, M.J. Road, Nampally, Hyd' },
        { label: 'Filing Fee & Lawyer', value: '₹0 Fee · No lawyer required' },
        { label: 'Strict Time Limit', value: 'Within 1 year of incident (Sec 36(2))' }
      ],
      te: [
        { label: 'ఆన్‌లైన్ ఫిర్యాదు పోర్టల్', value: 'nhrc.nic.in (Telangana SHRC)' },
        { label: 'కమిషన్ కార్యాలయం', value: 'గృహకల్ప, M.J. రోడ్, నాంపల్లి, హైదరాబాద్' },
        { label: 'ఫీజు & లాయర్', value: '₹0 ఫీజు · లాయర్ అవసరం లేదు' },
        { label: 'కఠిన కాలపరిమితి', value: 'ఘటన జరిగిన 1 ఏడాదిలోపు (Sec 36(2))' }
      ]
    },
    ratesTable: {
      headers: { en: ['Human Rights Violation Type', 'Examples Covered by TSHRC', 'TSHRC Relief / Action'], te: ['మానవ హక్కుల ఉల్లంఘన రకం', 'TSHRC పరిధిలోని ఉదాహరణలు', 'TSHRC చర్య / పరిహారం'] },
      rows: {
        en: [
          ['Police Excess & Illegal Detention', 'Third-degree torture, unlawful lock-up >24 hrs without Magistrate, refusal to register FIR causing harm', 'Summons SP/DCP report, recommends compensation & prosecution'],
          ['Custodial Death / Encounter / Prison Abuse', 'Death or medical neglect inside police lock-up, jail, or juvenile home', 'Independent inquiry & interim family relief recommendation'],
          ['Public Institution / Welfare Negligence', 'Severe neglect in govt hospitals, SC/ST/BC residential hostels, food poisoning, manual scavenging', 'Directs District Collector/Dept remedial orders & ex-gratia'],
          ['Limitation & Court Bar (Sec 36)', 'Incident older than 1 year OR already pending before NHRC/Court', 'Statutorily barred — file promptly within 1 year']
        ],
        te: [
          ['పోలీస్ అతిక్రమణ & అక్రమ నిర్బంధం', 'కస్టడీ హింస, మేజిస్ట్రేట్ ముందు హాజరుపరచకుండా 24గం దాటి నిర్బంధం, FIR నిరాకరణ', 'SP/DCP నుండి నివేదిక కోరి పరిహారం & క్రమశిక్షణ చర్య సిఫార్సు'],
          ['కస్టడీ మరణం / జైలు వేధింపులు', 'పోలీస్ లాకప్, జైలు లేదా జువైనల్ హోమ్‌లో మరణం/వైద్య నిర్లక్ష్యం', 'స్వతంత్ర విచారణ & బాధిత కుటుంబానికి ఆర్థిక పరిహార సిఫార్సు'],
          ['ప్రభుత్వ ఆసుపత్రి / హాస్టల్ నిర్లక్ష్యం', 'ప్రభుత్వ ఆసుపత్రులు, సంక్షేమ హాస్టళ్లలో తీవ్ర నిర్లక్ష్యం, ఫుడ్ పాయిజనింగ్', 'జిల్లా కలెక్టర్/శాఖకు దిద్దుబాటు ఆదేశాలు & పరిహారం'],
          ['కాలపరిమితి నిబంధన (Sec 36)', 'ఘటన జరిగి 1 ఏడాది దాటినవి లేదా NHRC/కోర్టులో ఉన్న కేసులు', 'చట్టపరంగా స్వీకరించరు — 1 ఏడాదిలోపే దాఖలు చేయండి']
        ]
      }
    },
    eligibility: {
      en: [
        'Protection of Human Rights Act, 1993: Any victim, family member, NGO, or witness can complain—in English, Telugu, or Hindi—against violation of life, liberty, or dignity by Telangana police/public servants or official failure to prevent it.',
        'Strict 1-Year Statutory Limitation (Section 36(2)): TSHRC CANNOT inquire into any matter after the expiry of 1 year from the date on which the act constituting violation of human rights is alleged to have been committed—file immediately without waiting.',
        'No Overlap with NHRC / Armed Forces: Matters already taken up by the National Human Rights Commission (NHRC) or involving Central Armed Forces are handled by NHRC rather than TSHRC.'
      ],
      te: [
        'మానవ హక్కుల పరిరక్షణ చట్టం 1993: తెలంగాణ పోలీస్ లేదా రాష్ట్ర ప్రభుత్వ ఉద్యోగులు ప్రాథమిక మానవ హక్కులను ఉల్లంఘించినా లేదా అడ్డుకోవడంలో విఫలమైనా బాధితులు, కుటుంబ సభ్యులు లేదా సాక్షులు తెలుగు/ఇంగ్లీష్‌లో ఆన్‌లైన్/కాగితంపై ఫిర్యాదు చేయవచ్చు.',
        '1 ఏడాది కాలపరిమితి (సెక్షన్ 36(2)): ఘటన జరిగిన 1 ఏడాది దాటితే TSHRC ఆ ఫిర్యాదును విచారించదు—కాబట్టి ఆలస్యం చేయకుండా వెంటనే దాఖలు చేయండి.',
        'NHRC / కేంద్ర బలగాలు: ఇప్పటికే జాతీయ మానవ హక్కుల కమిషన్ (NHRC)లో ఉన్న కేసులు లేదా కేంద్ర సాయుధ బలగాల అంశాలను NHRC విచారిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Preserve immediate evidence: Government Hospital Medico-Legal / injury report, time-stamped photos/videos, CCTV preservation request, witness contacts, and any police GD/FIR receipt.',
        'Open the official HRCNet portal (nhrc.nic.in) → “Lodge Complaint” → select “Telangana State Human Rights Commission (TSHRC)” and submit victim details, incident date/place, erring official details, and PDF/photo attachments (₹0 fee).',
        'Alternatively, submit a signed plain-paper petition in person or by Registered Post to the Secretary, Telangana State Human Rights Commission, Gruhakalpa Complex, M.J. Road, Nampally, Hyderabad – 500001.',
        'Note your HRCNet Diary / Case Number to track official notices calling for reports from the DGP, SP/DCP, or District Collector, and final TSHRC compensation or disciplinary recommendations online.'
      ],
      te: [
        'ముందుగా ఆధారాలను భద్రపరచండి: ప్రభుత్వ ఆసుపత్రి గాయాల/MLC నివేదిక, ఫోటోలు/వీడియోలు, సాక్షుల వివరాలు & పోలీస్ రసీదు/FIR కాపీ.',
        'అధికారిక HRCNet పోర్టల్ (nhrc.nic.in) లో “Lodge Complaint” → “Telangana State Human Rights Commission (TSHRC)” ఎంచుకుని సంఘటన వివరాలు & ఆధారాలు అప్‌లోడ్ చేయండి (₹0 ఫీజు).',
        'లేదా గృహకల్ప కాంప్లెక్స్, M.J. రోడ్, నాంపల్లి, హైదరాబాద్ – 500001 లోని TSHRC కార్యదర్శికి నేరుగా లేదా రిజిస్టర్డ్ పోస్ట్‌లో సాధారణ కాగితంపై ఫిర్యాదు పంపండి.',
        'మీ HRCNet డైరీ/కేస్ నంబర్ ద్వారా DGP/SP/జిల్లా కలెక్టర్ నుండి కోరిన నివేదికలు & కమిషన్ తుది ఆదేశాలను ఆన్‌లైన్‌లో ట్రాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'For illegal detention (>24 hrs without Magistrate production), families should ALSO file a Habeas Corpus petition in Telangana High Court (with free TSLSA 15100 help if eligible) alongside a TSHRC complaint.',
      te: 'ఎవరినైనా మేజిస్ట్రేట్ ముందు హాజరుపరచకుండా 24 గంటలకు మించి అక్రమంగా పోలీస్ కస్టడీలో ఉంచితే, TSHRC ఫిర్యాదుతో పాటు వెంటనే తెలంగాణ హైకోర్టులో హెబియస్ కార్పస్ పిటిషన్ (అవసరమైతే TSLSA 15100 ఉచిత లాయర్ ద్వారా) దాఖలు చేయండి.'
    },
    officialLinks: [
      { label: 'HRCNet — Lodge & Track Online Complaint to Telangana SHRC (TSHRC)', url: 'https://nhrc.nic.in' },
      { label: 'TSLSA — Free Legal Aid & Habeas Corpus Support (15100)', url: 'https://tslsa.telangana.gov.in' },
      { label: 'Institution of Telangana Lokayukta (For Maladministration)', url: 'https://lokayukta.telangana.gov.in' }
    ],
    related: ['telangana-lokayukta-complaints', 'zero-fir-rights', 'police-fir-zero-fir']
  },
  {
    id: 'building-fire-noc',
    category: 'justice-police',
    subcategoryId: 'fire-safety',
    subcategory: { en: 'Fire Safety NOC & Disaster Ex-Gratia Relief', te: 'ఫైర్ NOC & విపత్తు పరిహారం' },
    deptId: 'home',
    officeType: 'labour-business',
    checklistId: 'fire-noc',
    lastEdited: '23 December 2026',
    title: { en: 'Building Fire Safety NOC (Provisional, Final Occupancy & Annual Renewal)', te: 'భవన ఫైర్ సేఫ్టీ NOC (ప్రొవిజనల్, ఫైనల్ ఆక్యుపెన్సీ & వార్షిక రెన్యువల్)' },
    summary: {
      en: 'Mandatory Telangana Fire Safety NOC height/area thresholds under the Telangana Fire Services Act, 1999 (residential ≥18m, commercial ≥15m, schools/hospitals/assembly halls ≥6m/500 sqm), online TG-bPASS / fire.telangana.gov.in filing, and Form 13 renewal rules.',
      te: 'తెలంగాణ ఫైర్ సర్వీసెస్ చట్టం 1999 ప్రకారం అపార్ట్‌మెంట్లు (≥18మీ), కమర్షియల్ భవనాలు (≥15మీ), స్కూళ్లు/ఆసుపత్రులు/ఫంక్షన్ హాళ్లకు (≥6మీ/500 చ.మీ) తప్పనిసరి ఫైర్ NOC & ఫారమ్-13 రెన్యువల్ విధానం.'
    },
    facts: {
      en: [
        { label: 'Fire Emergency', value: 'Dial 101 / 112 (24×7 Fire Control)' },
        { label: 'Official Portal', value: 'fire.telangana.gov.in · TG-bPASS' },
        { label: 'Residential Cutoff', value: 'Mandatory if height ≥ 18 metres' },
        { label: 'School / Hospital', value: 'Mandatory if ≥ 6m or ≥ 500 sqm' }
      ],
      te: [
        { label: 'ఫైర్ అత్యవసర నంబర్', value: 'డయల్ 101 / 112 (24×7 కంట్రోల్ రూమ్)' },
        { label: 'అధికారిక పోర్టల్', value: 'fire.telangana.gov.in · TG-bPASS' },
        { label: 'నివాస అపార్ట్‌మెంట్లు', value: 'ఎత్తు ≥ 18 మీటర్లు ఉంటే తప్పనిసరి' },
        { label: 'స్కూళ్లు / ఆసుపత్రులు', value: '≥ 6మీ లేదా ≥ 500 చ.మీ ఉంటే తప్పనిసరి' }
      ]
    },
    ratesTable: {
      headers: { en: ['Building Occupancy Type', 'Mandatory Fire NOC Trigger', 'Renewal Cycle (Form 13)'], te: ['భవన వినియోగ రకం', 'తప్పనిసరి ఫైర్ NOC పరిమితి', 'రెన్యువల్ గడువు (ఫారమ్ 13)'] },
      rows: {
        en: [
          ['Residential High-Rise Apartments', 'Height ≥ 18 metres (excluding stilt/parking rules per NBC)', '5-year renewal cycle (RWA responsible post-handover)'],
          ['Commercial / Business / Office / Retail', 'Height ≥ 15 metres', 'Annual / 1–3 year renewal as notified via Form 13'],
          ['Schools, Hospitals, Hotels, Assembly / Function Halls', 'Height ≥ 6 metres OR built-up area ≥ 500 sq. m', 'Strict periodic renewal + mock drill compliance'],
          ['Industrial / Hazardous Warehouses', 'All hazardous occupancies / ≥ 500 sq. m (via TG-iPASS)', 'Periodic renewal & third-party fire audit']
        ],
        te: [
          ['నివాస హై-రైజ్ అపార్ట్‌మెంట్లు', 'ఎత్తు ≥ 18 మీటర్లు (NBC నిబంధనల ప్రకారం)', '5 ఏళ్ల రెన్యువల్ (హ్యాండోవర్ తర్వాత RWA బాధ్యత)'],
          ['కమర్షియల్ / ఆఫీస్ / బిజినెస్ భవనాలు', 'ఎత్తు ≥ 15 మీటర్లు', 'ఫారమ్-13 ద్వారా వార్షిక / నోటిఫైడ్ రెన్యువల్'],
          ['స్కూళ్లు, ఆసుపత్రులు, హోటళ్లు, ఫంక్షన్ హాళ్లు', 'ఎత్తు ≥ 6 మీటర్లు లేదా విస్తీర్ణం ≥ 500 చ.మీ', 'కఠినమైన గడువు రెన్యువల్ & మాక్ డ్రిల్'],
          ['పరిశ్రమలు / ప్రమాదకర గోడౌన్లు', 'అన్ని ప్రమాదకర యూనిట్లు / ≥ 500 చ.మీ', 'నిరంతర రెన్యువల్ & ఫైర్ సేఫ్టీ ఆడిట్']
        ]
      }
    },
    eligibility: {
      en: [
        'Three Mandatory Stages (TG Fire Act 1999, Sec 13): (1) Provisional NOC before building sanction; (2) Final Occupancy NOC after testing hydrants, sprinklers, pumps & access road; (3) Periodic Renewal NOC via Form 13.',
        'Apartment RWA Liability: After handover of a ≥18m society, the RWA is legally responsible for maintaining wet risers, pumps, extinguishers, clear fire staircases, and timely Form 13 Fire NOC renewal.',
        'Municipal Occupancy & Trade Licence Link: Without a valid Final Fire NOC, municipalities cannot legally issue an Occupancy Certificate (OC) or renew hospital/school/hotel Trade Licences.'
      ],
      te: [
        'మూడు దశలు (ఫైర్ చట్టం 1999, Sec 13): (1) నిర్మాణానికి ముందు ప్రొవిజనల్ NOC; (2) నిర్మాణం తర్వాత పంపులు, స్ప్రింక్లర్లు & ఫైర్ దారి తనిఖీ అనంతరం ఫైనల్ NOC; (3) ఫారమ్-13 ద్వారా క్రమం తప్పని రెన్యువల్ NOC.',
        'RWA చట్టపరమైన బాధ్యత: ≥18 మీటర్ల అపార్ట్‌మెంట్‌ను బిల్డర్ హ్యాండోవర్ చేసిన తర్వాత అగ్నిమాపక పంపులు, ఎక్స్‌టింగ్విషర్లు పనిచేసేలా చూసి ఫైర్ NOC రెన్యువల్ చేయించడం RWA బాధ్యత.',
        'ఆక్యుపెన్సీ & ట్రేడ్ లైసెన్స్ లింక్: చెల్లుబాటు అయ్యే ఫైనల్ ఫైర్ NOC లేకుండా మున్సిపల్ ఆక్యుపెన్సీ సర్టిఫికెట్ (OC) లేదా ఆసుపత్రి/స్కూల్/హోటల్ ట్రేడ్ లైసెన్సులు జారీ కావు.'
      ]
    },
    steps: {
      en: [
        'For New Construction (Provisional NOC): Apply via TG-bPASS (tgbpass.telangana.gov.in) or fire.telangana.gov.in with NBC-compliant floor plans, setbacks, and fire-fighting layout.',
        'After Completing Construction (Final Occupancy NOC): Upload as-built drawings, pump/hydrant commissioning certificates, and photos on fire.telangana.gov.in and pay the statutory scrutiny fee.',
        'The District Fire Officer (DFO) / Regional Fire Officer inspection committee conducts a live water-pressure and alarm test at your site before issuing the digitally signed Final Fire NOC.',
        'For Renewal (Form 13): Submit Form 13 online on fire.telangana.gov.in before expiry along with a third-party/licensed agency fire-equipment fitness certificate to renew your NOC smoothly.'
      ],
      te: [
        'కొత్త నిర్మాణానికి (ప్రొవిజనల్ NOC): TG-bPASS పోర్టల్ (tgbpass.telangana.gov.in) లేదా fire.telangana.gov.in లో NBC నిబంధనలకు అనుగుణమైన భవన ప్లాన్ & ఫైర్ లేఅవుట్‌తో దరఖాస్తు చేయండి.',
        'నిర్మాణం పూర్తయ్యాక (ఫైనల్ NOC): fire.telangana.gov.in లో అగ్నిమాపక పరికరాల ఇన్‌స్టాలేషన్ పత్రాలు, ఫోటోలు అప్‌లోడ్ చేసి ఫీజు చెల్లించండి.',
        'జిల్లా/ప్రాంతీయ ఫైర్ అధికారుల కమిటీ స్వయంగా భవనాన్ని తనిఖీ చేసి పంపుల ప్రెజర్ & అలారం పరీక్షించిన తర్వాత డిజిటల్ ఫైనల్ ఫైర్ NOC జారీ చేస్తుంది.',
        'రెన్యువల్ కోసం (ఫారమ్ 13): గడువు ముగియకముందే fire.telangana.gov.in లో ఫారమ్-13 & పరికరాల ఫిట్‌నెస్ సర్టిఫికెట్ అప్‌లోడ్ చేయండి.'
      ]
    },
    tips: {
      en: 'Before buying a flat in a high-rise or admitting your child to a multi-storey school, ask to see the building’s digitally signed Final Fire NOC & latest Form 13 renewal on fire.telangana.gov.in.',
      te: 'హై-రైజ్ ఫ్లాట్ కొనే ముందు లేదా బహుళ అంతస్తుల పాఠశాలలో పిల్లలను చేర్పించే ముందు ఆ భవనానికి చెల్లుబాటు అయ్యే ఫైనల్ ఫైర్ NOC & ఫారమ్-13 రెన్యువల్ ఉందో లేదో తప్పకుండా తనిఖీ చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana State Disaster Response & Fire Services (NOC & Form 13)', url: 'https://fire.telangana.gov.in' },
      { label: 'TG-bPASS Integrated Building & Fire NOC Portal', url: 'https://tgbpass.telangana.gov.in/' },
      { label: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['firecracker-pandal-temp-fire-noc', 'disaster-relief-sdrf-exgratia', 'rwa-resident-welfare']
  },
  {
    id: 'firecracker-pandal-temp-fire-noc',
    category: 'justice-police',
    subcategoryId: 'fire-safety',
    subcategory: { en: 'Fire Safety NOC & Disaster Ex-Gratia Relief', te: 'ఫైర్ NOC & విపత్తు పరిహారం' },
    deptId: 'home',
    officeType: 'labour-business',
    checklistId: 'fire-noc',
    lastEdited: '23 December 2026',
    title: { en: 'Temporary Firecracker Stall & Festival Pandal Fire Safety Permits', te: 'తాత్కాలిక పటాసుల దుకాణం & ఉత్సవ పండల్ ఫైర్ సేఫ్టీ అనుమతులు' },
    summary: {
      en: 'Mandatory Telangana Fire Services & Police temporary safety NOCs for Diwali firecracker stalls (open-ground spacing, non-combustible tin shed, sand buckets & extinguishers) and large exhibition, marriage, or Ganesh/festival pandals.',
      te: 'దీపావళి తాత్కాలిక పటాసుల దుకాణాలు (దూర నిబంధనలు, రేకుల షెడ్, ఇసుక బకెట్లు & ఫైర్ ఎక్స్‌టింగ్విషర్లు) మరియు పెద్ద ప్రదర్శన/ఉత్సవ/గణేష్ పండల్స్‌కు తప్పనిసరి తాత్కాలిక ఫైర్ సేఫ్టీ NOC విధానం.'
    },
    facts: {
      en: [
        { label: 'Online Fire NOC', value: 'fire.telangana.gov.in (Temporary NOC)' },
        { label: 'Dual Permit Needed', value: 'Fire Safety NOC + Police Licence' },
        { label: 'Stall Gap Rule', value: 'Min 3m between stalls · 15m from houses' },
        { label: 'Fire Emergency', value: 'Dial 101 / 112 (24×7)' }
      ],
      te: [
        { label: 'ఆన్‌లైన్ ఫైర్ NOC', value: 'fire.telangana.gov.in (తాత్కాలిక NOC)' },
        { label: 'రెండు అనుమతులు', value: 'ఫైర్ సేఫ్టీ NOC + పోలీస్ లైసెన్స్' },
        { label: 'దుకాణాల దూరం', value: 'షాపుల మధ్య 3మీ · ఇళ్లకు 15మీ దూరం' },
        { label: 'అత్యవసర నంబర్', value: 'డయల్ 101 / 112 (24×7)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Temporary Structure Type', 'Mandatory Safety Standard', 'Issuing Authorities'], te: ['తాత్కాలిక నిర్మాణ రకం', 'తప్పనిసరి భద్రతా నిబంధన', 'అనుమతి ఇచ్చే శాఖలు'] },
      rows: {
        en: [
          ['Diwali Temporary Firecracker Stall', 'Open ground, non-combustible GI tin shed, 3m gap between stalls, no residential flats above', 'Telangana Fire Dept NOC + Police (Form LE-5) Licence'],
          ['Cracker Stall On-Site Fire Gear', '2 ABC/DCP fire extinguishers, 200L water drum, 4 dry sand buckets, safe concealed wiring', 'Inspected by Fire Station Officer before licence'],
          ['Large Festival / Ganesh / Marriage Pandal', 'Min 2–3 wide unobstructed exits, 4.5m–6m fire tender access, flame-retardant canvas, no LPG near stage', 'Telangana Fire Dept + Local Police + Electricity'],
          ['Public Exhibition / Trade Fair / Circus', 'Dedicated water tanker/standby fire tender if crowd > threshold, emergency signage', 'Fire Dept Temporary NOC + Municipal/Police']
        ],
        te: [
          ['దీపావళి తాత్కాలిక పటాసుల దుకాణం', 'ఖాళీ మైదానం, రేకుల షెడ్, షాపుల మధ్య 3మీ దూరం, పైన నివాస గృహాలు ఉండకూడదు', 'తెలంగాణ ఫైర్ NOC + పోలీస్ (Form LE-5) లైసెన్స్'],
          ['పటాసుల షాపులో తప్పనిసరి పరికరాలు', '2 ABC/DCP ఎక్స్‌టింగ్విషర్లు, 200L నీటి డ్రమ్, 4 ఇసుక బకెట్లు, సురక్షిత వైరింగ్', 'లైసెన్స్‌కు ముందు ఫైర్ అధికారి తనిఖీ చేస్తారు'],
          ['పెద్ద ఉత్సవ / గణేష్ / వివాహ పండల్', 'కనీసం 2–3 విశాలమైన ఎగ్జిట్లు, 4.5–6మీ ఫైర్ ఇంజిన్ దారి, స్టేజ్ వద్ద గ్యాస్ సిలిండర్లు నిషేధం', 'ఫైర్ శాఖ + స్థానిక పోలీస్ + విద్యుత్ శాఖ'],
          ['ప్రదర్శనలు / ఎగ్జిబిషన్ / ట్రేడ్ ఫెయిర్', 'ప్రత్యేక నీటి నిల్వ / స్టాండ్‌బై ఫైర్ ఇంజిన్ & ఎగ్జిట్ బోర్డులు', 'ఫైర్ శాఖ తాత్కాలిక NOC + మున్సిపల్/పోలీస్']
        ]
      }
    },
    eligibility: {
      en: [
        'Diwali Cracker Shops (Explosives Rules 2008 & TG Fire Act): Selling crackers in basements, under flats, near petrol bunks, or without Fire NOC + Police LE-5 licence is illegal and invites stock seizure and arrest.',
        'Safe Construction & Spacing: Stalls must use non-combustible GI tin sheets (no thatch/tarpaulin), sit ≥3m apart and ≥15m from protected buildings/transformers, and never face opposite each other.',
        'Large Pandals & Exhibitions: Large temporary shamianas or festival pandals must use flame-resistant roofing, keep multiple clear exits, avoid loose overhead wiring, and place LPG kitchens ≥15m away.'
      ],
      te: [
        'దీపావళి పటాసుల షాపులు: నివాస అపార్ట్‌మెంట్ల కింద, సెల్లార్లలో లేదా పెట్రోల్ బంకుల సమీపంలో మరియు ఫైర్ NOC + పోలీస్ LE-5 లైసెన్స్ లేకుండా పటాసులు అమ్మడం తీవ్ర నేరం—సరుకు సీజ్ చేసి కేసు పెడతారు.',
        'నిర్మాణ & దూర నిబంధనలు: పటాసుల స్టాల్స్ తప్పనిసరిగా మంటలు అంటుకోని రేకులతో (గడ్డి/టార్పాలిన్ వద్దు) వేయాలి; షాపుల మధ్య 3 మీటర్లు, ఇళ్లు/ట్రాన్స్‌ఫార్మర్లకు 15 మీటర్ల దూరం ఉండాలి.',
        'పెద్ద పండల్స్ & ఎగ్జిబిషన్లు: ఎక్కువ మంది జనం చేరే పండల్స్‌లో కనీసం 2–3 విశాలమైన ఎగ్జిట్లు, సురక్షిత వైరింగ్ & వంట/గ్యాస్ సిలిండర్లు కనీసం 15 మీటర్ల దూరంలో ఉండాలి.'
      ]
    },
    steps: {
      en: [
        'Apply online 10–15 days ahead via Telangana Fire Services portal (fire.telangana.gov.in) under “Temporary NOC (Firecracker Stall / Pandal / Exhibition)”.',
        'Upload the site layout sketch (showing stall/pandal dimensions, setbacks, nearest road width, and distance to neighbouring buildings), landowner/ground permission letter, and applicant ID.',
        'Pay the prescribed temporary NOC scrutiny fee online; the local Station Fire Officer inspects your site for extinguishers, sand buckets, water drums, and safe electrical wiring.',
        'Download the Fire Safety NOC and submit it along with your application on Telangana Police Citizen Login (tspolice.gov.in) to obtain the final Police Temporary Fireworks / Event Licence before opening.'
      ],
      te: [
        '10–15 రోజుల ముందే fire.telangana.gov.in పోర్టల్‌లో “Temporary NOC (Firecracker Stall / Pandal / Exhibition)” కింద ఆన్‌లైన్ దరఖాస్తు చేయండి.',
        'సైట్ లేఅవుట్ మ్యాప్ (కొలతలు, రోడ్డు వెడల్పు & పక్క భవనాల దూరం), మైదాన యజమాని అనుమతి పత్రం & దరఖాస్తుదారు ID అప్‌లోడ్ చేయండి.',
        'ఆన్‌లైన్ ఫీజు చెల్లించాక స్థానిక ఫైర్ అధికారి ఇసుక బకెట్లు, నీటి డ్రమ్ములు, ఎక్స్‌టింగ్విషర్లు & వైరింగ్‌ను తనిఖీ చేసి ఫైర్ NOC జారీ చేస్తారు.',
        'ఆ ఫైర్ NOC ను జత చేసి TG పోలీస్ సిటిజన్ పోర్టల్ (tspolice.gov.in) ద్వారా తుది పోలీస్ లైసెన్స్ పొందిన తర్వాతే దుకాణం/పండల్ ప్రారంభించండి.'
      ]
    },
    tips: {
      en: 'Keep halogen lamps, incense sticks (agarbatti), oil diyas, mobile chargers, and loose extension boards strictly OUTSIDE temporary firecracker stalls—electrical short-circuits cause most Diwali stall fires.',
      te: 'పటాసుల దుకాణాల లోపల హాలోజన్ బల్బులు, అగరబత్తీలు, దీపాలు & లూజ్ ఎక్స్‌టెన్షన్ బోర్డులు ఎట్టి పరిస్థితుల్లోనూ పెట్టకండి—చాలా అగ్నిప్రమాదాలు షార్ట్ సర్క్యూట్ వల్లే జరుగుతాయి.'
    },
    officialLinks: [
      { label: 'Telangana Fire Services — Temporary Firecracker & Pandal NOC', url: 'https://fire.telangana.gov.in' },
      { label: 'Telangana Police Citizen Login (Police Fireworks / Event Licence)', url: 'https://www.tspolice.gov.in' },
      { label: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['building-fire-noc', 'police-event-loudspeaker-permit', 'disaster-relief-sdrf-exgratia']
  },

  // =========================================================================
  // 2. ENVIRONMENT & WILDLIFE (2 Atomic Pages)
  // =========================================================================
  {
    id: 'tree-felling-permission-saplings',
    category: 'environment-water',
    subcategoryId: 'walta-pollution',
    subcategory: { en: 'Borewells, Trees, Wildlife & Pollution Control', te: 'బోర్‌వెల్, చెట్లు, వన్యప్రాణి & కాలుష్య నియంత్రణ' },
    deptId: 'environment-forests',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Tree-Felling Permission (Form 13) & Free Nursery Saplings (WALTA)', te: 'చెట్ల నరికివేత అనుమతి (ఫారమ్ 13) & ఉచిత నర్సరీ మొక్కలు (WALTA)' },
    summary: {
      en: 'Cutting non-exempt trees on private plots or apartments without WALTA Form 13 permission carries ₹5,000+ fines per tree and 2× compensatory plantation—plus how to collect free saplings from Haritha Haram nurseries.',
      te: 'తెలంగాణలో ప్రైవేట్ ప్లాట్లు లేదా అపార్ట్‌మెంట్లలో WALTA ఫారమ్-13 అనుమతి లేకుండా చెట్లు నరికితే చెట్టుకు ₹5,000+ జరిమానా & రెట్టింపు మొక్కలు నాటాలి—అలాగే ప్రభుత్వ నర్సరీల్లో ఉచిత మొక్కలు పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Mandatory Permit', value: 'WALTA Form 13 (MeeSeva / Forest Dept)' },
        { label: 'Illegal Felling Fine', value: '₹5,000+ / tree (or 2× value) + seizure' },
        { label: 'Compensatory Rule', value: 'Min 2× saplings planted per tree felled' },
        { label: 'Free Saplings', value: 'Forest / Urban Nurseries (Vanamahotsavam)' }
      ],
      te: [
        { label: 'తప్పనిసరి అనుమతి', value: 'WALTA ఫారమ్ 13 (మీసేవ / అటవీ శాఖ)' },
        { label: 'అక్రమ నరికివేత జరిమానా', value: 'చెట్టుకు ₹5,000+ (లేదా రెట్టింపు విలువ)' },
        { label: 'ప్రత్యామ్నాయ నిబంధన', value: 'నరికిన ప్రతి చెట్టుకు కనీసం 2 మొక్కలు' },
        { label: 'ఉచిత మొక్కలు', value: 'అటవీ / హరితహారం నర్సరీల్లో ఉచితం' }
      ]
    },
    ratesTable: {
      headers: { en: ['Activity / Tree Category', 'Telangana WALTA Rule', 'Penalty / Compensatory Norm'], te: ['చర్య / చెట్ల రకం', 'తెలంగాణ WALTA నిబంధన', 'జరిమానా / ప్రత్యామ్నాయ నియమం'] },
      rows: {
        en: [
          ['Felling Non-Exempt Tree on Private Plot / RWA', 'Prior Form 13 Permit from Tree Officer / Forest Dept', 'Plant ≥ 2× saplings (or pay deposit) + translocation preferred'],
          ['Unauthorised Tree Cutting / Poisoning', 'Offence under Telangana WALTA Act, 2002 (Sec 28–31)', '₹5,000+ fine per tree (up to 2× timber value) & prosecution'],
          ['Dead / Dangerous Leaning Tree (Hazard)', 'Form 13 inspection (fast-tracked with hazard photos)', 'Local Forest Range Officer / Urban Forestry verifies'],
          ['Free Saplings (Vanamahotsavam / Haritha Haram)', 'Open to citizens, schools, RWAs & farmers', '₹0 Fee · Native shade, fruit & flowering seedlings']
        ],
        te: [
          ['ప్రైవేట్ ప్లాట్ / RWA లో చెట్టు నరికివేత', 'ట్రీ ఆఫీసర్ / అటవీ శాఖ నుండి ఫారమ్-13 అనుమతి', 'కనీసం 2 రెట్లు మొక్కలు నాటాలి (లేదా ట్రాన్స్‌లోకేషన్)'],
          ['అనుమతి లేకుండా చెట్లు నరకడం / ఎండించడం', 'తెలంగాణ WALTA చట్టం 2002 (Sec 28–31) నేరం', 'చెట్టుకు ₹5,000+ జరిమానా (లేదా రెట్టింపు విలువ) & కేసు'],
          ['ఎండిన / పడిపోయే ప్రమాదకర చెట్టు', 'ప్రమాద ఫోటోలతో ఫారమ్-13 తక్షణ పరిశీలన', 'ఫారెస్ట్ రేంజ్ ఆఫీసర్ / అర్బన్ ఫారెస్ట్రీ తనిఖీ'],
          ['ఉచిత మొక్కలు (వనమహోత్సవం / హరితహారం)', 'పౌరులు, స్కూళ్లు, RWAలు & రైతులందరికీ', '₹0 ఫీజు · నీడ, పండ్లు & పూల మొక్కలు ఉచితం']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Prior Permission (WALTA Act 2002 & G.O. Ms. No. 61): Even inside your own private plot or apartment, felling non-exempt trees (neem, peepal, banyan, mango, tamarind, teak, gulmohar) without a Form 13 permit is illegal.',
        '2× Compensatory Plantation / Translocation: When felling is allowed for construction or hazards, you must plant and nurture at least 2 saplings per felled tree (or translocate mature healthy trees).',
        'Free Nursery Saplings: Citizens, RWAs, schools, and farmers can collect free native saplings (neem, pongamia, jamun, guava, curry leaf) from Forest, GHMC, or Gram Panchayat nurseries during Vanamahotsavam.'
      ],
      te: [
        'ముందస్తు అనుమతి తప్పనిసరి (WALTA చట్టం 2002 & G.O. Ms. No. 61): మీ సొంత ఇంటి స్థలం లేదా అపార్ట్‌మెంట్ ఆవరణలో ఉన్న వేప, రావి, మర్రి, మామిడి, చింత, టేకు వంటి చెట్లను ఫారమ్-13 అనుమతి లేకుండా నరకడం చట్టవిరుద్ధం.',
        'రెట్టింపు మొక్కలు నాటడం: నిర్మాణం లేదా ప్రమాద కారణంగా అనుమతి ఇచ్చినా, నరికిన ప్రతి చెట్టుకు బదులుగా కనీసం 2 కొత్త మొక్కలు నాటి పెంచడం (లేదా పెద్ద చెట్టును మరోచోట ట్రాన్స్‌లోకేట్ చేయడం) తప్పనిసరి.',
        'ఉచిత నర్సరీ మొక్కలు: వర్షాకాలంలో తెలంగాణ అటవీ శాఖ, GHMC లేదా గ్రామ పంచాయతీ వనమహోత్సవం నర్సరీల నుండి పౌరులు, RWAలు, పాఠశాలలు & రైతులు ఉచితంగా మొక్కలు పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For Tree-Felling / Heavy Pruning Permission: Download WALTA Form 13 from MeeSeva Application Forms (ts.meeseva.telangana.gov.in/meeseva/home.htm) or apply via your MeeSeva centre / Telangana Forest Department portal (forests.telangana.gov.in).',
        'Attach property ownership proof (Sale Deed / House Tax receipt / Pattadar Passbook), clear photos of the tree(s) with girth/species details, building sanction plan (if construction-related), and an undertaking to plant 2× compensatory saplings.',
        'The designated Tree Officer / Forest Range Officer inspects the site and issues a formal Form 13 permission order (or directs safe pruning/translocation instead of felling).',
        'To Collect Free Saplings or Report Illegal Tree Cutting: Visit your nearest Forest Department / Gram Panchayat / Urban Forestry nursery (free with simple register entry) or call Forest Toll-Free 1926 / 1800-425-5364 to report illegal felling immediately.'
      ],
      te: [
        'చెట్ల నరికివేత అనుమతి కోసం: మీసేవ ఫారాల నుండి (ts.meeseva.telangana.gov.in) WALTA ఫారమ్-13 తీసుకుని మీసేవ కేంద్రం లేదా అటవీ శాఖ పోర్టల్ (forests.telangana.gov.in) ద్వారా దరఖాస్తు చేయండి.',
        'ఆస్తి యాజమాన్య పత్రం (సేల్ డీడ్ / ఇంటి పన్ను / పాస్‌బుక్), చెట్టు ఫోటోలు, భవన అనుమతి ప్లాన్ & రెట్టింపు మొక్కలు నాటే హామీ పత్రం జత చేయండి.',
        'ట్రీ ఆఫీసర్ / ఫారెస్ట్ రేంజ్ ఆఫీసర్ స్థలాన్ని తనిఖీ చేసి ఫారమ్-13 అనుమతి (లేదా కొమ్మల కత్తిరింపు / ట్రాన్స్‌లోకేషన్ సూచన) జారీ చేస్తారు.',
        'ఉచిత మొక్కల కోసం సమీప అటవీ/గ్రామ నర్సరీని సందర్శించండి; అక్రమంగా చెట్లు నరుకుతుంటే వెంటనే 1926 / 1800-425-5364కు ఫిర్యాదు చేయండి.'
      ]
    },
    tips: {
      en: 'If only overhanging branches are touching power lines or balconies, ask for simple scientific pruning rather than felling—and never pour acid/salt around tree roots to kill a tree, as WALTA penalises deliberate tree destruction identically to illegal felling.',
      te: 'కొమ్మలు మాత్రమే కరెంటు తీగలకు లేదా బాల్కనీకి తగులుతుంటే చెట్టును పూర్తిగా నరకకుండా కొమ్మల కత్తిరింపు (ప్రూనింగ్) చేయించుకోండి—చెట్టు వేర్లలో రసాయనాలు పోసి ఎండించడం కూడా అక్రమ నరికివేతతో సమానమైన నేరం.'
    },
    officialLinks: [
      { label: 'Telangana Forest Department (Tree Permits & Free Nurseries)', url: 'https://forests.telangana.gov.in' },
      { label: 'Telangana WALTA Act, 2002 (India Code Statutory Text)', url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Water+Land+and+Trees+Act+2002' },
      { label: 'TG MeeSeva Official Application Forms (WALTA Form 13)', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' }
    ],
    related: ['walta-borewell-permission', 'wildlife-snake-rescue-1926', 'tgpcb-pollution-complaints']
  },
  {
    id: 'wildlife-snake-rescue-1926',
    category: 'environment-water',
    subcategoryId: 'walta-pollution',
    subcategory: { en: 'Borewells, Trees, Wildlife & Pollution Control', te: 'బోర్‌వెల్, చెట్లు, వన్యప్రాణి & కాలుష్య నియంత్రణ' },
    deptId: 'environment-forests',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: '1926 Wildlife Distress, Snake Rescue & Human-Wildlife Conflict Relief', te: '1926 వన్యప్రాణి & పాముల రక్షణ మరియు వన్యప్రాణి నష్ట పరిహారం' },
    summary: {
      en: '24×7 toll-free Telangana Forest Helpline 1926 for safe urban snake, monkey, peacock, and deer rescue, reporting poaching or forest fires, and claiming statutory ex-gratia compensation for wildlife-caused human injury, livestock loss, or crop damage.',
      te: 'పట్టణాలు/గ్రామాల్లో పాములు, కోతులు, నెమళ్లు & జింకల సురక్షిత రక్షణకు 24×7 అటవీ హెల్ప్‌లైన్ 1926, వేట/అటవీ మంటల ఫిర్యాదులు & వన్యప్రాణుల వల్ల ప్రాణ, పశువుల లేదా పంట నష్టానికి ప్రభుత్వ పరిహారం.'
    },
    facts: {
      en: [
        { label: '24×7 Forest Helpline', value: '1926 · 1800-425-5364 (Toll-Free)' },
        { label: 'Official Portal', value: 'forests.telangana.gov.in' },
        { label: 'Wildlife Protection', value: 'Illegal to kill/trap Schedule I–II species' },
        { label: 'Human-Loss Relief', value: 'Ex-gratia via Forest Range Officer / DFO' }
      ],
      te: [
        { label: '24×7 అటవీ హెల్ప్‌లైన్', value: '1926 · 1800-425-5364 (టోల్-ఫ్రీ)' },
        { label: 'అధికారిక పోర్టల్', value: 'forests.telangana.gov.in' },
        { label: 'వన్యప్రాణి రక్షణ చట్టం', value: 'షెడ్యూల్ I–II జంతువులను చంపడం నేరం' },
        { label: 'నష్ట పరిహారం', value: 'ఫారెస్ట్ రేంజ్ ఆఫీసర్ / DFO ద్వారా మంజూరు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Wildlife Emergency / Loss', 'Immediate Action', 'Legal Rule / Relief Norm'], te: ['వన్యప్రాణి అత్యవసరం / నష్టం', 'తక్షణ చర్య', 'చట్టపరమైన నిబంధన / పరిహారం'] },
      rows: {
        en: [
          ['Snake Inside Home / Apartment / Office', 'Keep 6 ft distance, watch safely & call 1926', 'Trained rescue team relocates safely (Never kill snakes)'],
          ['Injured Peacock, Owl, Monkey or Spotted Deer', 'Keep pets/crowds away & dial 1926 / 1800-425-5364', 'Protected under Wildlife (Protection) Act, 1972'],
          ['Poaching, Illegal Pet Trade or Forest Fire', 'Report location confidentially on 1926', '3–7 yrs jail under Wildlife Act for Schedule I–II offences'],
          ['Wildlife Human Injury / Livestock / Crop Loss', 'Report within 24–48 hrs to Forest Range Officer', 'State ex-gratia & crop/cattle relief after joint panchnama']
        ],
        te: [
          ['ఇల్లు / అపార్ట్‌మెంట్‌లో పాము కనిపిస్తే', '6 అడుగుల దూరం ఉండి గమనిస్తూ 1926కు కాల్ చేయండి', 'శిక్షణ పొందిన బృందం సురక్షితంగా తరలిస్తుంది (చంపకూడదు)'],
          ['గాయపడిన నెమలి, గుడ్లగూబ, కోతి లేదా జింక', 'జనం/కుక్కలను దూరంగా ఉంచి 1926కు కాల్ చేయండి', 'వన్యప్రాణి రక్షణ చట్టం 1972 కింద రక్షిత జీవులు'],
          ['అక్రమ వేట, వన్యప్రాణి విక్రయం / అడవి మంటలు', '1926లో గోప్యంగా స్థలం వివరాలు తెలియజేయండి', 'షెడ్యూల్ I–II నేరాలకు 3–7 ఏళ్ల జైలు శిక్ష'],
          ['వన్యప్రాణి దాడి / పశువుల & పంట నష్టం', '24–48 గంటల్లో ఫారెస్ట్ రేంజ్ ఆఫీసర్‌కు తెలపండి', 'ఉమ్మడి పంచనామా అనంతరం ప్రభుత్వ పరిహారం']
        ]
      }
    },
    eligibility: {
      en: [
        'Free 24×7 Rescue Support: Any resident, RWA, office, or farmer across Telangana can call 1926 (or 1800-425-5364) for trained Forest rescue teams to relocate snakes, rescued birds, monkeys, or stray deer safely.',
        'Strict Legal Ban (Wild Life Protection Act, 1972): Killing, trapping, injuring, or keeping Schedule I & II wildlife—including cobras, rat snakes, pythons, star tortoises, parakeets, owls, and peacocks—is a non-bailable offence.',
        'Conflict Compensation: Families facing human death (up to ₹10 Lakh Telangana Forest ex-gratia), grievous injury, carnivore livestock kill, or wild-herbivore crop damage qualify for relief after timely panchnama.'
      ],
      te: [
        '24×7 ఉచిత రక్షణ సేవ: తెలంగాణలో ఎక్కడైనా పాములు (నాగుపాము, కట్లపాము, రక్తపింజర, కొండచిలువ), పక్షులు, కోతులు లేదా జింకలు జనావాసాల్లోకి వస్తే 1926 లేదా 1800-425-5364కు కాల్ చేసి ఉచితంగా సురక్షితంగా తరలించవచ్చు.',
        'వన్యప్రాణులను చంపడం / పెంచడం నేరం: వన్యప్రాణి రక్షణ చట్టం 1972 ప్రకారం పాములు, నెమళ్లు, గుడ్లగూబలు, నక్షత్ర తాబేళ్లు, చిలుకలు వంటి రక్షిత జీవులను చంపడం లేదా ఇంట్లో బంధించడం తీవ్ర నేరం.',
        'మానవ-వన్యప్రాణి సంఘర్షణ పరిహారం: పులి, చిరుత, ఎలుగుబంటి లేదా అడవి పందుల దాడిలో ప్రాణనష్టం (₹10 లక్షల వరకు రాష్ట్ర పరిహారం), గాయాలు, పశువుల మృతి లేదా పంట నష్టం జరిగితే అటవీ శాఖ పరిహారం అందిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'For Snake or Urban Wildlife Sighting: Clear children and pets from the room, do NOT throw stones or poke the animal, keep visual track from a safe distance, and dial 1926 (or 1800-425-5364) with your exact address and landmark.',
        'For Injured Birds (especially kite-manja injuries during Sankranti): Gently place the bird in a ventilated cardboard box in a quiet dark corner (do NOT force-feed water) and call 1926 for wildlife veterinary pickup.',
        'For Human-Wildlife Conflict Compensation (Crop / Cattle / Injury): Report immediately (within 24–48 hours) to your local Forest Beat Officer / Forest Range Officer (FRO) and village Revenue/Veterinary officer for on-spot photo inspection and panchnama.',
        'Submit the panchnama, Post-Mortem / Medical / Veterinary report, Aadhaar, and bank passbook to the District Forest Officer (DFO) for DBT ex-gratia release.'
      ],
      te: [
        'పాము లేదా వన్యప్రాణి కనిపించినప్పుడు: పిల్లలు & పెంపుడు జంతువులను దూరంగా ఉంచి, రాళ్లు వేయకుండా సురక్షిత దూరం నుండి గమనిస్తూ 1926 / 1800-425-5364కు మీ చిరునామా తెలపండి.',
        'గాయపడిన పక్షుల కోసం (సంక్రాంతి మాంజా గాయాలు): పక్షిని గాలి ఆడే అట్టపెట్టెలో ప్రశాంతంగా ఉంచి (బలవంతంగా నీరు పోయకండి) 1926కు కాల్ చేయండి.',
        'పంట/పశువుల/మానవ నష్ట పరిహారం కోసం: 24–48 గంటల్లో స్థానిక ఫారెస్ట్ బీట్/రేంజ్ ఆఫీసర్ (FRO) & పశువైద్య/రెవెన్యూ అధికారులకు తెలియజేసి ఫోటో పంచనామా చేయించండి.',
        'పంచనామా, మెడికల్/వెటర్నరీ నివేదిక, ఆధార్ & బ్యాంకు పాస్‌బుక్‌ను జిల్లా అటవీ అధికారి (DFO)కి సమర్పించి నేరుగా బ్యాంకు ఖాతాలో పరిహారం పొందండి.'
      ]
    },
    tips: {
      en: 'In case of a snakebite, rush IMMEDIATELY to the nearest Government Area/District Hospital for free Anti-Snake Venom (ASV)—never waste critical minutes on traditional remedies; notified snakebite deaths also qualify for ₹5 Lakh Telangana SDRF ex-gratia.',
      te: 'పాముకాటు జరిగితే నాటువైద్యంతో సమయం వృథా చేయకుండా వెంటనే సమీప ప్రభుత్వ ఆసుపత్రికి వెళ్లి ఉచిత యాంటీ-స్నేక్ వెనమ్ (ASV) ఇంజెక్షన్ వేయించుకోండి—పాముకాటు మరణానికి ₹5 లక్షల SDRF పరిహారం కూడా వర్తిస్తుంది.'
    },
    officialLinks: [
      { label: 'Telangana Forest Department (1926 Wildlife Helpline & Compensation)', url: 'https://forests.telangana.gov.in' },
      { label: 'Wild Life (Protection) Act, 1972 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Wild+Life+Protection+Act+1972' }
    ],
    related: ['tree-felling-permission-saplings', 'disaster-relief-sdrf-exgratia', 'tgpcb-pollution-complaints']
  },

  // =========================================================================
  // 3. GOVERNMENT, CULTURE & RURAL (5 Atomic Pages)
  // =========================================================================
  {
    id: 'mgnregs-100-day-work',
    category: 'government-rural',
    subcategoryId: 'rural-panchayat',
    subcategory: { en: 'Gram Panchayat, MGNREGS & Mission Bhagiratha', te: 'గ్రామ పంచాయతీ, ఉపాధి హామీ & మిషన్ భగీరథ' },
    deptId: 'prrd',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'MGNREGS: 100-Day Guaranteed Rural Wage Work & Job Cards', te: 'MGNREGS: 100 రోజుల గ్రామీణ ఉపాధి హామీ పని & జాబ్ కార్డులు' },
    summary: {
      en: 'Your statutory legal right in rural Telangana to a free Gram Panchayat Job Card within 15 days, 100 days/year of demand-based unskilled wage work (₹300/day Telangana notified wage), unemployment allowance if work is delayed, and 15-day DBT wage payouts.',
      te: 'తెలంగాణ గ్రామీణ కుటుంబాలకు 15 రోజుల్లో ఉచిత జాబ్ కార్డు, ఏటా 100 రోజుల చట్టబద్ధ ఉపాధి హామీ పని (తెలంగాణ నోటిఫైడ్ వేతనం ₹300/రోజు), పని ఆలస్యమైతే నిరుద్యోగ భృతి & 15 రోజుల్లో DBT వేతన చెల్లింపు హక్కు.'
    },
    facts: {
      en: [
        { label: 'Work Guarantee', value: '100 days / financial year per household' },
        { label: 'Notified Wage (TG)', value: '₹300 / day (Telangana notified rate)' },
        { label: 'Wage Payout SLA', value: 'Within 15 days via Aadhaar DBT' },
        { label: 'Toll-Free Helpline', value: '1800-200-1001 · nrega.telangana.gov.in' }
      ],
      te: [
        { label: 'పని హామీ హక్కు', value: 'కుటుంబానికి ఏడాదికి 100 రోజులు' },
        { label: 'నోటిఫైడ్ వేతనం (TG)', value: 'రోజుకు ₹300 (తెలంగాణ అధికారిక రేటు)' },
        { label: 'వేతన చెల్లింపు గడువు', value: '15 రోజుల్లోగా బ్యాంకు ఖాతాలో DBT' },
        { label: 'టోల్-ఫ్రీ హెల్ప్‌లైన్', value: '1800-200-1001 · nrega.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: { en: ['Statutory Entitlement', 'Legal Timeline / Rate', 'Remedy if Violated'], te: ['చట్టబద్ధ హక్కు', 'గడువు / వేతన రేటు', 'ఉల్లంఘన జరిగితే పరిష్కారం'] },
      rows: {
        en: [
          ['Free Rural Job Card Issue', '₹0 Fee · Issued within 15 days at Gram Panchayat', 'Escalate to MPDO or call 1800-200-1001'],
          ['Demand-Based Wage Employment', '100 days/yr · ₹300/day notified TG wage (piece-rate)', '10% extra travel allowance if worksite > 5 km away'],
          ['Unemployment Allowance Right', 'Triggered if work not allotted within 15 days of demand', 'Always collect dated written Work Demand Receipt'],
          ['Timely Wage Payment (DBT)', 'Within 15 days of muster roll closure', '0.05%/day statutory delay compensation']
        ],
        te: [
          ['ఉచిత గ్రామీణ జాబ్ కార్డు జారీ', '₹0 ఫీజు · గ్రామ పంచాయతీలో 15 రోజుల్లో', 'MPDOకు లేదా 1800-200-1001కు ఫిర్యాదు'],
          ['డిమాండ్ ఆధారిత ఉపాధి పని', 'ఏటా 100 రోజులు · ₹300/రోజు (తెలంగాణ రేటు)', 'పని స్థలం 5 కి.మీ దాటితే 10% అదనపు భత్యం'],
          ['నిరుద్యోగ భృతి హక్కు', 'రాతపూర్వక డిమాండ్ తర్వాత 15 రోజుల్లో పని ఇవ్వకపోతే', 'తేదీ గల పని డిమాండ్ రసీదు తప్పనిసరిగా తీసుకోండి'],
          ['సకాలంలో వేతన చెల్లింపు (DBT)', 'మస్టర్ రోల్ ముగిసిన 15 రోజుల్లో', 'ఆలస్యమైతే రోజుకు 0.05% పరిహారం']
        ]
      }
    },
    eligibility: {
      en: [
        'Universal Rural Eligibility: Every adult (18+) of ANY rural Telangana household willing to do unskilled manual work (desilting, bunds, farm ponds, plantation, rural roads) has a legal right to a free Job Card regardless of caste or BPL status.',
        'Equal Pay & Worksite Rights: Men and women get equal notified wages (₹300/day Telangana MoRD rate, paid by task measurement), plus drinking water, shade, first-aid, and crèche (if ≥5 children under 6 accompany workers).',
        'Job Card Custody: Your physical Job Card MUST remain in YOUR own custody—no Field Assistant, Mate, or Sarpanch can legally confiscate or hold workers’ Job Cards.'
      ],
      te: [
        'అన్ని గ్రామీణ కుటుంబాలకు అర్హత: కులం, భూమి లేదా BPL/APL తో సంబంధం లేకుండా శారీరక శ్రమ చేయడానికి సిద్ధంగా ఉన్న ప్రతి గ్రామీణ కుటుంబంలోని 18+ వయోజనులకు ఉచిత జాబ్ కార్డు హక్కు ఉంది.',
        'సమాన వేతనం & పని స్థల సదుపాయాలు: స్త్రీ, పురుషులకు సమాన వేతనం (తెలంగాణ నోటిఫైడ్ రేటు ₹300/రోజు; చేసిన పని కొలత ప్రకారం చెల్లింపు), తాగునీరు, నీడ, ప్రథమ చికిత్స & చిన్న పిల్లల సంరక్షణ సౌకర్యాలు ఉండాలి.',
        'జాబ్ కార్డు మీ వద్దే ఉండాలి: మీ అసలు జాబ్ కార్డు ఎల్లప్పుడూ మీ వద్దే ఉంచుకోవాలి—ఫీల్డ్ అసిస్టెంట్ లేదా మేట్ వద్ద ఇవ్వకూడదు.'
      ]
    },
    steps: {
      en: [
        'Apply for a Free Job Card: Submit adult family members’ names, ages, photographs, Aadhaar, and active bank/post-office account details at your Gram Panchayat office (Panchayat Secretary / Field Assistant); the free Job Card must be issued within 15 days.',
        'Submit a Written Work Demand: Apply in writing at your Gram Panchayat / Field Assistant (for ≥14 continuous days) and ALWAYS take a dated receipt—essential to claim unemployment allowance if work is delayed beyond 15 days.',
        'Verify Attendance & Payments Online: Check your Job Card muster rolls, days worked, and DBT wage credits directly on the Telangana MGNREGS portal (nrega.telangana.gov.in).',
        'Report Missing Wages or Fake Entries: Call the Telangana Rural Development / MGNREGS toll-free helpline 1800-200-1001 or raise the issue during your village’s mandatory Social Audit Gram Sabha.'
      ],
      te: [
        'ఉచిత జాబ్ కార్డు కోసం: గ్రామ పంచాయతీ సెక్రటరీ / ఫీల్డ్ అసిస్టెంట్‌కు కుటుంబంలోని వయోజనుల పేర్లు, ఫోటోలు, ఆధార్ & బ్యాంకు/పోస్టాఫీసు ఖాతా వివరాలు ఇవ్వండి—15 రోజుల్లో ఉచిత కార్డు ఇస్తారు.',
        'పని కోసం రాతపూర్వక డిమాండ్: పని కావలసినప్పుడు రాతపూర్వకంగా దరఖాస్తు ఇచ్చి తేదీ గల రసీదు తప్పనిసరిగా తీసుకోండి (15 రోజుల్లో పని ఇవ్వకపోతే నిరుద్యోగ భృతికి ఇదే ఆధారం).',
        'ఆన్‌లైన్ తనిఖీ: nrega.telangana.gov.in పోర్టల్‌లో మీ జాబ్ కార్డు నంబర్‌తో హాజరు (మస్టర్ రోల్) & బ్యాంకు ఖాతాలో జమ అయిన వేతనాలను ఎప్పుడైనా చూసుకోండి.',
        'ఫిర్యాదులు: వేతనం రాకపోయినా లేదా నకిలీ మస్టర్లు నమోదైనా టోల్-ఫ్రీ 1800-200-1001కు కాల్ చేయండి లేదా గ్రామ సోషల్ ఆడిట్ గ్రామసభలో తెలపండి.'
      ]
    },
    tips: {
      en: 'Keep your Aadhaar seeded and NPCI-mapped to ONE active bank account (ABPS) so MGNREGS DBT wages never bounce—and remember that working ≥20 days under MGNREGS also helps landless agricultural labour families prove eligibility for state rural labour schemes.',
      te: 'MGNREGS వేతనాలు ఆగకుండా జమ కావాలంటే మీ బ్యాంకు ఖాతాకు ఆధార్ NPCI (ABPS) లింక్ అయి ఉండేలా చూసుకోండి—భూమి లేని కూలీలు ఏటా 20+ రోజులు పనిచేయడం రాష్ట్ర కూలీల పథకాల అర్హతకూ ఉపయోగపడుతుంది.'
    },
    officialLinks: [
      { label: 'Telangana MGNREGS Portal (Job Card, Muster Rolls & Payments)', url: 'https://nrega.telangana.gov.in' },
      { label: 'Telangana e-Panchayat Portal (Gram Panchayat Services)', url: 'https://epanchayat.telangana.gov.in' }
    ],
    related: ['rural-gram-panchayat', 'mission-bhagiratha-rural-water', 'praja-vani-grievance']
  },
  {
    id: 'mission-bhagiratha-rural-water',
    category: 'government-rural',
    subcategoryId: 'rural-panchayat',
    subcategory: { en: 'Gram Panchayat, MGNREGS & Mission Bhagiratha', te: 'గ్రామ పంచాయతీ, ఉపాధి హామీ & మిషన్ భగీరథ' },
    deptId: 'prrd',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Mission Bhagiratha: Rural Piped Drinking Water Tap Connections & Complaints', te: 'మిషన్ భగీరథ: గ్రామీణ ఇంటింటి తాగునీటి నల్లా కనెక్షన్లు & ఫిర్యాదులు' },
    summary: {
      en: 'How rural Telangana households get a free Mission Bhagiratha treated piped drinking water tap connection (100 LPCD standard) and resolve pipeline leaks, low pressure, missed supply, or chlorination/water quality issues via 1800-599-4007.',
      te: 'తెలంగాణ గ్రామాల్లో ప్రతి ఇంటికి శుద్ధి చేసిన తాగునీటిని (100 LPCD) అందించే ఉచిత మిషన్ భగీరథ నల్లా కనెక్షన్ పొందడం & పైపులైన్ లీకేజీలు, లో-ప్రెజర్ లేదా నీటి నాణ్యత ఫిర్యాదులు (1800-599-4007).'
    },
    facts: {
      en: [
        { label: '24×7 Toll-Free', value: '1800-599-4007 (Mission Bhagiratha)' },
        { label: 'Rural Supply Norm', value: '100 LPCD treated safe drinking water' },
        { label: 'Tap Connection Fee', value: '₹0 Free FHTC for rural households' },
        { label: 'Official Portal', value: 'missionbhagiratha.telangana.gov.in' }
      ],
      te: [
        { label: '24×7 టోల్-ఫ్రీ', value: '1800-599-4007 (మిషన్ భగీరథ)' },
        { label: 'గ్రామీణ సరఫరా ప్రమాణం', value: 'రోజుకు వ్యక్తికి 100 లీటర్ల శుద్ధి నీరు' },
        { label: 'నల్లా కనెక్షన్ ఫీజు', value: 'గ్రామీణ ఇళ్లకు ₹0 ఉచిత కనెక్షన్' },
        { label: 'అధికారిక పోర్టల్', value: 'missionbhagiratha.telangana.gov.in' }
      ]
    },
    ratesTable: {
      headers: { en: ['Rural Water Need / Issue', 'Responsible Authority', 'Service Standard / Contact'], te: ['గ్రామీణ నీటి అవసరం / సమస్య', 'బాధ్యత గల అధికారి', 'సేవా ప్రమాణం / సంప్రదింపు'] },
      rows: {
        en: [
          ['New House Tap Connection (FHTC)', 'Gram Panchayat Secretary + RWS&S AE', 'Free functional household tap connection for new houses'],
          ['Street Valve / Timing / Low Pressure', 'Village Waterman & Gram Panchayat', 'Daily intra-village distribution from OHSR tank'],
          ['Main Pipeline Burst / No Bulk Water', 'Mission Bhagiratha (RWS&S) Mandal AE', 'Log 24×7 complaint on 1800-599-4007'],
          ['Muddy / Un-Chlorinated / Foul Water', 'RWS&S Water Quality Lab / GP', 'Free Field Test Kit (FTK) & lab chlorine/bacteria check']
        ],
        te: [
          ['కొత్త ఇంటికి నల్లా కనెక్షన్ (FHTC)', 'గ్రామ పంచాయతీ సెక్రటరీ + RWS&S AE', 'కొత్తగా కట్టిన గ్రామీణ ఇళ్లకు ఉచిత నల్లా కనెక్షన్'],
          ['వీధి వాల్వ్ / సమయం / తక్కువ ప్రెజర్', 'గ్రామ వాటర్‌మ్యాన్ & గ్రామ పంచాయతీ', 'OHSR ట్యాంక్ నుండి రోజువారీ వీధి సరఫరా'],
          ['మెయిన్ పైపులైన్ లీకేజీ / నీరు రాకపోవడం', 'మిషన్ భగీరథ (RWS&S) మండల AE', '24×7 టోల్-ఫ్రీ 1800-599-4007లో ఫిర్యాదు'],
          ['మట్టి / దుర్వాసన / క్లోరినేషన్ లోపం', 'RWS&S వాటర్ క్వాలిటీ ల్యాబ్ / GP', 'ఉచిత ఫీల్డ్ టెస్ట్ కిట్ (FTK) & ల్యాబ్ పరీక్ష']
        ]
      }
    },
    eligibility: {
      en: [
        'Every Rural Habitation & New House: Mission Bhagiratha delivers treated Krishna/Godavari drinking water to every village at 100 LPCD. Newly built village houses can claim a free Functional Household Tap Connection (FHTC) via the Gram Panchayat.',
        'Two-Tier Maintenance: RWS&S / Mission Bhagiratha maintains bulk trunk pipelines up to the village Overhead Tank (OHSR), while the Gram Panchayat handles street pipelines, gate valves, and daily tank chlorination.',
        'Right to Water Quality Testing: Village Water & Sanitation Committees (VWSC) and citizens can demand free water-quality testing (residual chlorine, fluoride, turbidity, E. coli) if tap water looks turbid or smells unusual.'
      ],
      te: [
        'ప్రతి గ్రామానికి & కొత్త ఇంటికి హక్కు: కృష్ణా, గోదావరి జలాలను శుద్ధి చేసి తెలంగాణలోని ప్రతి గ్రామానికి రోజుకు మనిషికి 100 లీటర్ల (100 LPCD) సురక్షిత తాగునీటిని అందిస్తారు. కొత్తగా నిర్మించిన గ్రామీణ ఇళ్లకు పంచాయతీ ద్వారా ఉచిత నల్లా కనెక్షన్ పొందవచ్చు.',
        'రెండంచెల నిర్వహణ: గ్రామ ఓవర్‌హెడ్ ట్యాంక్ (OHSR) వరకు ప్రధాన పైపులైన్ నిర్వహణ మిషన్ భగీరథ (RWS&S) శాఖది; ట్యాంక్ నుండి వీధులు & ఇళ్లకు సరఫరా, వాల్వ్‌ల మరమ్మత్తు గ్రామ పంచాయతీ బాధ్యత.',
        'నీటి నాణ్యత పరీక్ష హక్కు: నల్లా నీరు మట్టిగా ఉన్నా లేదా వాసన వస్తున్నా గ్రామ నీటి కమిటీ / RWS&S ల్యాబ్ ద్వారా ఉచిత నాణ్యత పరీక్ష చేయించుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'For a New Rural Household Tap Connection: Submit a simple application with your Gram Panchayat House Number/Tax receipt and Aadhaar to the Panchayat Secretary for connection to the street distribution line.',
        'For Low Pressure, Irregular Timing, or Street Leaks: First notify your Village Waterman and Panchayat Secretary (and verify OHSR cleaning/chlorination schedules).',
        'For Bulk Outages or Pipeline Bursts: Call 24×7 Mission Bhagiratha Toll-Free 1800-599-4007 or log your grievance on missionbhagiratha.telangana.gov.in with your District, Mandal, Village, and Habitation name.',
        'Note your Complaint Ticket ID—if water quality is suspect, ask the RWS&S Assistant Engineer (AE) for a documented water-sample lab report.'
      ],
      te: [
        'కొత్త గ్రామీణ నల్లా కనెక్షన్ కోసం: ఇంటి నంబర్/పన్ను రసీదు & ఆధార్‌తో గ్రామ పంచాయతీ సెక్రటరీకి దరఖాస్తు ఇవ్వండి.',
        'లో-ప్రెజర్, టైమింగ్ లేదా వీధి లీకేజీల కోసం: ముందుగా గ్రామ వాటర్‌మ్యాన్ & పంచాయతీ సెక్రటరీకి తెలియజేయండి.',
        'ప్రధాన పైపులైన్ పగిలిపోయినా లేదా గ్రామానికి నీరు రాకపోయినా: 24×7 మిషన్ భగీరథ టోల్-ఫ్రీ 1800-599-4007కు కాల్ చేయండి లేదా missionbhagiratha.telangana.gov.in లో మీ జిల్లా, మండలం & గ్రామం పేరుతో ఫిర్యాదు చేయండి.',
        'మీ కంప్లైంట్ నంబర్ నోట్ చేసుకోండి—నీటి నాణ్యతపై అనుమానం ఉంటే మండల RWS&S AE ద్వారా ల్యాబ్ పరీక్ష నివేదిక కోరండి.'
      ]
    },
    tips: {
      en: 'Never attach an electric suction booster motor directly to a rural Mission Bhagiratha street tap line—it contaminates drinking water for neighbours by pulling sewage/mud into the pipeline and invites disconnection.',
      te: 'మిషన్ భగీరథ తాగునీటి నల్లాకు నేరుగా కరెంటు మోటార్ పెట్టి నీరు లాగకండి—దీనివల్ల పైపుల్లోకి మురుగు నీరు చేరి వీధి అంతా కలుషితమవుతుంది మరియు కనెక్షన్ కట్ చేస్తారు.'
    },
    officialLinks: [
      { label: 'Mission Bhagiratha Official Portal (Rural Drinking Water & Status)', url: 'https://missionbhagiratha.telangana.gov.in/' },
      { label: 'Telangana e-Panchayat Portal (Gram Panchayat Services)', url: 'https://epanchayat.telangana.gov.in' }
    ],
    related: ['rural-gram-panchayat', 'mgnregs-100-day-work', 'walta-borewell-permission']
  },
  {
    id: 'telangana-tourism-tgtdc',
    category: 'government-rural',
    subcategoryId: 'temples-tourism-culture',
    subcategory: { en: 'Endowments Temples, Tourism & Artist Welfare', te: 'దేవాదాయ ఆలయాలు, పర్యాటకం & కళాకారుల సంక్షేమం' },
    deptId: 'yatc',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Telangana Tourism: TGTDC Haritha Hotels, Temple & Heritage Package Tours', te: 'తెలంగాణ పర్యాటకం: TGTDC హరిత హోటళ్లు, ఆలయ & హెరిటేజ్ ప్యాకేజీ టూర్లు' },
    summary: {
      en: 'How to safely book official TGTDC Haritha Hotels & Resorts (Nagarjuna Sagar, Warangal, Ananthagiri, Bhadrachalam, Laknavaram), AC weekend Hyderabad/Temple/Ramoji package buses, and boating directly on tgtdc.in without falling for fake booking websites.',
      te: 'నాగార్జునసాగర్, వరంగల్, అనంతగిరి, భద్రాచలం & లక్నవరం TGTDC హరిత రిసార్టులు, హైదరాబాద్/ఆలయ/రామోజీ AC ప్యాకేజీ బస్సులు & బోటింగ్‌ను నకిలీ వెబ్‌సైట్ల బారిన పడకుండా నేరుగా tgtdc.in లో బుక్ చేసుకునే విధానం.'
    },
    facts: {
      en: [
        { label: 'Official Booking', value: 'tgtdc.in (Only Official TGTDC Site)' },
        { label: 'Tourism Info Portal', value: 'tourism.telangana.gov.in' },
        { label: '24×7 Toll-Free', value: '1800-425-46464 (TGTDC Helpline)' },
        { label: 'Popular Circuits', value: 'Haritha Resorts, Temples, Ramappa & Boating' }
      ],
      te: [
        { label: 'అధికారిక బుకింగ్', value: 'tgtdc.in (ఏకైక అధికారిక TGTDC సైట్)' },
        { label: 'పర్యాటక సమాచారం', value: 'tourism.telangana.gov.in' },
        { label: '24×7 టోల్-ఫ్రీ', value: '1800-425-46464 (TGTDC హెల్ప్‌లైన్)' },
        { label: 'ప్రధాన సేవలు', value: 'హరిత రిసార్టులు, ఆలయ టూర్లు & బోటింగ్' }
      ]
    },
    ratesTable: {
      headers: { en: ['TGTDC Service', 'Popular Telangana Destinations', 'Booking & Cancellation Note'], te: ['TGTDC సేవ', 'ప్రసిద్ధ తెలంగాణ పర్యాటక ప్రాంతాలు', 'బుకింగ్ & రద్దు నిబంధన'] },
      rows: {
        en: [
          ['Haritha Hotels & Resorts', 'Nagarjuna Sagar, Ananthagiri Hills, Laknavaram, Warangal, Bhadrachalam, Somasila, Basara', 'Book ONLY on tgtdc.in · Carry original govt ID at check-in'],
          ['Hyderabad & Ramoji Day Packages', 'Hyderabad City Sightseeing, Ramoji Film City, Yadadri One-Day AC Coach', 'Fixed boarding points (Yatri Nivas, Basheerbagh, Tank Bund)'],
          ['Temple & Heritage Multi-Day Tours', 'Srisailam, Tirupati (with Darshan), Warangal–Ramappa UNESCO, Papikondalu', 'Includes AC Volvo/bus + guide/stay per package'],
          ['Boating & Sound-and-Light Shows', 'Hussain Sagar, Nagarjuna Sagar Cruise, Laknavaram, Golconda Fort Show', 'Online tickets / authorised TGTDC boat counters only']
        ],
        te: [
          ['హరిత హోటళ్లు & రిసార్టులు', 'నాగార్జునసాగర్, అనంతగిరి, లక్నవరం, వరంగల్, భద్రాచలం, సోమశిల, బాసర', 'tgtdc.in లో మాత్రమే బుక్ చేయండి · అసలు ID తప్పనిసరి'],
          ['హైదరాబాద్ & రామోజీ వన్-డే టూర్లు', 'హైదరాబాద్ సిటీ టూర్, రామోజీ ఫిల్మ్ సిటీ, యాదాద్రి AC బస్సు', 'యాత్రి నివాస్, బషీర్‌బాగ్ & ట్యాంక్ బండ్ నుండి బయలుదేరుతాయి'],
          ['ఆలయ & హెరిటేజ్ ప్యాకేజీలు', 'శ్రీశైలం, తిరుపతి (దర్శనంతో), వరంగల్–రామప్ప, పాపికొండలు', 'AC బస్సు + వసతి/గైడ్ వివరాలు ప్యాకేజీలో ఉంటాయి'],
          ['బోటింగ్ & సౌండ్-అండ్-లైట్ షో', 'హుస్సేన్ సాగర్, నాగార్జునసాగర్ క్రూయిజ్, లక్నవరం, గోల్కొండ కోట', 'ఆన్‌లైన్ లేదా అధికారిక TGTDC కౌంటర్లలో మాత్రమే టికెట్లు']
        ]
      }
    },
    eligibility: {
      en: [
        'Open to All Domestic & Foreign Tourists: Any citizen or tourist can book official Telangana Tourism Development Corporation (TGTDC) Haritha Resorts, package buses, and boating directly online at transparent government tariff rates.',
        'Beware of Lookalike Fake Sites: Scammers run fake ads posing as “Haritha Resort Ananthagiri / Laknavaram / Bhadrachalam” asking for personal UPI transfers. Verify the domain is strictly tgtdc.in or tourism.telangana.gov.in before paying.',
        'Senior Citizen & Group Rules: Carry original Aadhaar/Passport/Driving Licence for every adult guest at check-in; refund percentages on cancellations depend on hours prior to check-in/departure as printed on your TGTDC e-voucher.'
      ],
      te: [
        'అందరు పర్యాటకులకు అవకాశం: దేశీయ & విదేశీ పర్యాటకులందరూ పారదర్శక ప్రభుత్వ ధరలకు TGTDC హరిత రిసార్టులు, ప్యాకేజీ బస్సులు & బోటింగ్‌ను ఆన్‌లైన్‌లో బుక్ చేసుకోవచ్చు.',
        'నకిలీ వెబ్‌సైట్ల పట్ల జాగ్రత్త: “హరిత రిసార్ట్ అనంతగిరి / లక్నవరం / భద్రాచలం” పేరుతో నకిలీ సైట్లు గూగుల్ యాడ్స్‌లో కనిపిస్తూ వ్యక్తిగత UPI చెల్లింపులు అడుగుతుంటాయి—ఎల్లప్పుడూ tgtdc.in లో మాత్రమే చెల్లించండి.',
        'చెక్-ఇన్ నిబంధనలు: హోటల్ చెక్-ఇన్ లేదా టూర్ బస్సు ఎక్కేటప్పుడు ప్రతి పెద్దవారి అసలు ప్రభుత్వ ID కార్డు (ఆధార్/DL/పాస్‌పోర్ట్) తప్పనిసరిగా చూపించాలి.'
      ]
    },
    steps: {
      en: [
        'Open the official booking portal tgtdc.in (or browse destinations & itineraries first at tourism.telangana.gov.in).',
        'Choose “Hotels” (select property, room type, check-in/out dates) OR “Tour Packages” (select departure city, tour circuit, seat count, and boarding point).',
        'Log in with your mobile/email, verify total tariff including GST, and pay strictly through the official TGTDC payment gateway (never transfer money to an individual’s UPI/WhatsApp number).',
        'Download the confirmed e-Voucher PDF and carry it along with your original photo ID; for support or package availability, call 1800-425-46464.'
      ],
      te: [
        'అధికారిక బుకింగ్ పోర్టల్ tgtdc.in ను తెరవండి (లేదా ముందుగా tourism.telangana.gov.in లో పర్యాటక ప్రదేశాలు చూడండి).',
        '“Hotels” (రిసార్ట్, రూమ్ & తేదీలు) లేదా “Tour Packages” (టూర్ సర్క్యూట్, సీట్లు & బోర్డింగ్ పాయింట్) ఎంచుకోండి.',
        'మొబైల్/ఇమెయిల్‌తో లాగిన్ అయి GST తో కూడిన పూర్తి ధర చూసి అధికారిక TGTDC పేమెంట్ గేట్‌వే ద్వారా మాత్రమే చెల్లించండి.',
        'కన్ఫర్మ్ అయిన ఇ-వౌచర్ PDF డౌన్‌లోడ్ చేసుకుని అసలు ID తో తీసుకెళ్లండి; సందేహాలకు 1800-425-46464కు కాల్ చేయండి.'
      ]
    },
    tips: {
      en: 'Weekend rooms at Haritha Ananthagiri, Laknavaram Island, and Nagarjuna Sagar sell out 2–3 weeks early—book early on tgtdc.in, and if you need Yadadri or Bhadrachalam temple Darshan/Seva tickets too, book them separately on the Endowments portal.',
      te: 'అనంతగిరి, లక్నవరం & నాగార్జునసాగర్ హరిత రిసార్టులలో వారాంతపు గదులు 2–3 వారాల ముందే నిండిపోతాయి—tgtdc.in లో ముందే బుక్ చేసుకోండి. యాదాద్రి లేదా భద్రాచలం దర్శన టికెట్లు మాత్రం దేవాదాయ శాఖ పోర్టల్‌లో విడిగా బుక్ చేసుకోవాలి.'
    },
    officialLinks: [
      { label: 'TGTDC Official Online Booking (Haritha Hotels & Package Tours)', url: 'https://www.tgtdc.in/' },
      { label: 'Telangana Tourism Official Portal (Destinations & Heritage)', url: 'https://www.tourism.telangana.gov.in/' }
    ],
    related: ['endowments-temple-sevas', 'artist-id-pension-culture', 'rural-gram-panchayat']
  },
  {
    id: 'artist-id-pension-culture',
    category: 'government-rural',
    subcategoryId: 'temples-tourism-culture',
    subcategory: { en: 'Endowments Temples, Tourism & Artist Welfare', te: 'దేవాదాయ ఆలయాలు, పర్యాటకం & కళాకారుల సంక్షేమం' },
    deptId: 'yatc',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Telangana Artist ID Cards, Cultural Grants & Senior Artist Pension', te: 'తెలంగాణ కళాకారుల గుర్తింపు కార్డులు, సాంస్కృతిక గ్రాంట్లు & సీనియర్ కళాకారుల పెన్షన్' },
    summary: {
      en: 'How Telangana folk, classical, literary, theatre, and visual artists register with the Department of Language & Culture for official Artist ID cards, troupe empanelment, Ravindra Bharathi booking, and Indigent Senior Artist Monthly Pension.',
      te: 'తెలంగాణ జానపద, శాస్త్రీయ, సాహిత్య, నాటక & చిత్రకళాకారులు భాషా సాంస్కృతిక శాఖ ద్వారా అధికారిక కళాకారుల ID కార్డులు, బృందాల నమోదు, రవీంద్రభారతి బుకింగ్ & వృద్ధ కళాకారుల నెలవారీ పెన్షన్ పొందే విధానం.'
    },
    facts: {
      en: [
        { label: 'Department', value: 'Dept of Language & Culture (Telangana)' },
        { label: 'Official Portal', value: 'tgdtculture.com (Ravindra Bharathi HQ)' },
        { label: 'Key Benefits', value: 'Artist ID · Empanelment · Senior Pension' },
        { label: 'Eligible Forms', value: 'Folk, Classical, Theatre, Literature & Fine Arts' }
      ],
      te: [
        { label: 'నిర్వహణ శాఖ', value: 'తెలంగాణ భాషా సాంస్కృతిక శాఖ' },
        { label: 'అధికారిక పోర్టల్', value: 'tgdtculture.com (రవీంద్రభారతి, హైదరాబాద్)' },
        { label: 'ప్రధాన ప్రయోజనాలు', value: 'కళాకారుల ID · బృందం నమోదు · వృద్ధాప్య పెన్షన్' },
        { label: 'అర్హత గల కళలు', value: 'జానపద, శాస్త్రీయ, నాటక, సాహిత్య & లలిత కళలు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Cultural Service / Scheme', 'Who Can Apply', 'Key Support Provided'], te: ['సాంస్కృతిక సేవ / పథకం', 'ఎవరు దరఖాస్తు చేయవచ్చు', 'లభించే ప్రధాన సహాయం'] },
      rows: {
        en: [
          ['Official Telangana Artist ID Card', 'Practising folk, classical, theatre, literary & fine artists', 'Government-recognised Artist Identity & festival invites'],
          ['Cultural Troupe Empanelment', 'Oggu Katha, Perini, Bonalu, Burra Katha, classical/folk troupes', 'Paid state/district festival bookings & honorarium'],
          ['Ravindra Bharathi / Kalabharathi Booking', 'Registered cultural organisations & empanelled artists', 'Subsidised auditorium slots for cultural programmes'],
          ['Indigent Senior Artist Monthly Pension', 'Senior artists (typically 58–60+ yrs, 10+ yrs service, low income)', 'Monthly financial assistance / state & central Kalakar pension']
        ],
        te: [
          ['అధికారిక తెలంగాణ కళాకారుల ID కార్డు', 'జానపద, శాస్త్రీయ, నాటక, సాహిత్య & చిత్రకళాకారులు', 'ప్రభుత్వ గుర్తింపు కార్డు & ఉత్సవ ఆహ్వానాలు'],
          ['సాంస్కృతిక బృందాల ఎంప్యానెల్‌మెంట్', 'ఒగ్గుకథ, పేరిణి, బోనాలు, బుర్రకథ, జానపద/శాస్త్రీయ బృందాలు', 'రాష్ట్ర/జిల్లా ఉత్సవాల్లో గౌరవ వేతనంతో ప్రదర్శనలు'],
          ['రవీంద్రభారతి / కళాభారతి బుకింగ్', 'నమోదైన సాంస్కృతిక సంస్థలు & కళాకారులు', 'సాంస్కృతిక కార్యక్రమాలకు రాయితీతో ఆడిటోరియం'],
          ['నిరుపేద సీనియర్ కళాకారుల పెన్షన్', 'సీనియర్ కళాకారులు (58–60+ ఏళ్లు, 10+ ఏళ్ల కళాసేవ, తక్కువ ఆదాయం)', 'నెలవారీ ఆర్థిక సహాయం / రాష్ట్ర & కేంద్ర కళాకార్ పెన్షన్']
        ]
      }
    },
    eligibility: {
      en: [
        'Artist ID & Troupe Empanelment: Practising Telangana artists across folk forms (Oggu Katha, Perini, Gussadi, Lambadi, Chindu Yakshaganam, Burra Katha), classical music/dance, theatre, fine arts, and literature with stage proof.',
        'Indigent Senior Artist Pension: Economically weaker senior artists (aged 58–60+ with ≥10 years documented art service within notified income limits) qualify for state or state-forwarded Central Ministry of Culture pension.',
        'Cultural Grants & Venues: Registered non-profit cultural societies (Telangana Societies Act, 2001) can apply for annual grants and subsidised booking at Ravindra Bharathi (Hyderabad) and District Kalabharathi halls.'
      ],
      te: [
        'కళాకారుల ID & బృందం నమోదు: ఒగ్గుకథ, పేరిణి, గుస్సాడీ, చిందు యక్షగానం, బుర్రకథ, జానపద, శాస్త్రీయ సంగీతం/నృత్యం, రంగస్థలం, సాహిత్యం & చిత్రకళల్లో ప్రదర్శనల అనుభవం ఉన్న తెలంగాణ కళాకారులు అర్హులు.',
        'నిరుపేద వృద్ధ కళాకారుల పెన్షన్: కనీసం 10+ ఏళ్లు కళారంగానికి సేవ చేసి, ఆర్థికంగా వెనుకబడిన సీనియర్ కళాకారులు (58–60+ ఏళ్లు) రాష్ట్ర వృద్ధ కళాకారుల పెన్షన్ లేదా కేంద్ర సాంస్కృతిక శాఖ కళాకార్ పెన్షన్‌కు దరఖాస్తు చేయవచ్చు.',
        'సాంస్కృతిక సంస్థల గ్రాంట్లు & వేదికలు: నమోదైన సాంస్కృతిక సంస్థలు రవీంద్రభారతి (హైదరాబాద్) & జిల్లా కళాభారతి హాళ్లను రాయితీ ధరలకు బుక్ చేసుకోవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Visit the official Department of Language & Culture portal (tgdtculture.com) or the Directorate of Language & Culture office at Ravindra Bharathi, Saifabad, Hyderabad (or your District Cultural Officer / Collectorate).',
        'For Artist ID / Troupe Registration: Submit Aadhaar, Telangana residence proof, passport photos, art-form biography, and performance evidence (press clippings, event certificates, photos/videos) for expert committee scrutiny.',
        'For Senior Artist Pension: Submit the application with Age Proof, Income/Ration Card, Bank Passbook, and 10+ years of artistic contribution proof (endorsed by recognised bodies/officials) when notified or at the District Collectorate.',
        'For Ravindra Bharathi Hall Booking: Apply online/at the Ravindra Bharathi booking office well ahead of your event date with your registered cultural society certificate and programme details.'
      ],
      te: [
        'తెలంగాణ భాషా సాంస్కృతిక శాఖ అధికారిక పోర్టల్ (tgdtculture.com) లేదా హైదరాబాద్ సైఫాబాద్‌లోని రవీంద్రభారతి కార్యాలయాన్ని (లేదా జిల్లా కలెక్టరేట్‌లోని సాంస్కృతిక అధికారిని) సంప్రదించండి.',
        'కళాకారుల ID / బృందం నమోదుకు: ఆధార్, నివాస ఆధారం, ఫోటోలు & మీ కళా ప్రదర్శనల ఆధారాలు (సర్టిఫికెట్లు, పత్రికా కటింగ్స్, ఫోటోలు) జత చేసి నిపుణుల కమిటీ పరిశీలనకు సమర్పించండి.',
        'సీనియర్ కళాకారుల పెన్షన్ కోసం: వయస్సు ఆధారం, ఆదాయ/రేషన్ కార్డు, బ్యాంకు పాస్‌బుక్ & 10+ ఏళ్ల కళాసేవ ఆధారాలతో ప్రకటన వెలువడినప్పుడు లేదా జిల్లా కలెక్టరేట్‌లో దరఖాస్తు చేయండి.',
        'రవీంద్రభారతి బుకింగ్ కోసం: మీ నమోదైన సాంస్కృతిక సంస్థ పత్రం & కార్యక్రమ వివరాలతో ముందే ఆన్‌లైన్/కార్యాలయంలో స్లాట్ బుక్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Always preserve printed event invitations, certificates, and newspaper clippings of your performances—documented proof of 10+ years in your art form is the most important requirement for both state awards and Senior Artist Pension.',
      te: 'మీరు ఇచ్చిన ప్రదర్శనల ఆహ్వాన పత్రికలు, ప్రశంసా పత్రాలు & పత్రికా వార్తలను ఎప్పటికప్పుడు భద్రపరచుకోండి—రాష్ట్ర పురస్కారాలకు & వృద్ధ కళాకారుల పెన్షన్‌కు ఇవే కీలక ఆధారాలు.'
    },
    officialLinks: [
      { label: 'Telangana Department of Language & Culture (Artist ID, Grants & Ravindra Bharathi)', url: 'https://www.tgdtculture.com' },
      { label: 'Telangana Tourism & Culture Portal', url: 'https://www.tourism.telangana.gov.in/' }
    ],
    related: ['telangana-tourism-tgtdc', 'endowments-temple-sevas', 'praja-vani-grievance']
  },
  {
    id: 'cooperative-macs-society-registration',
    category: 'government-rural',
    subcategoryId: 'rural-panchayat',
    subcategory: { en: 'Gram Panchayat, MGNREGS & Mission Bhagiratha', te: 'గ్రామ పంచాయతీ, ఉపాధి హామీ & మిషన్ భగీరథ' },
    deptId: 'agriculture',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Registering a Cooperative or MACS Society (Telangana Cooperation Dept)', te: 'సహకార సంఘం లేదా MACS సొసైటీ రిజిస్ట్రేషన్ (తెలంగాణ సహకార శాఖ)' },
    summary: {
      en: 'Compare Telangana’s three society laws—Societies Act 2001 (RWAs/NGOs at IGRS), Cooperative Act 1964 (state-aided PACS/housing/dairy), and MACS Act 1995 (autonomous FPOs/thrift)—and register at the DCO.',
      te: 'తెలంగాణలోని మూడు సొసైటీ చట్టాల తేడా—సొసైటీస్ చట్టం 2001 (RWA/NGO — IGRS), సహకార చట్టం 1964 (ప్రభుత్వ ఆధారిత PACS/డెయిరీ/హౌసింగ్) & MACS చట్టం 1995 (స్వయం ప్రతిపత్తి FPO/పొదుపు) — మరియు DCO వద్ద రిజిస్ట్రేషన్.'
    },
    facts: {
      en: [
        { label: 'Registering Authority', value: 'District Cooperative Officer (DCO) / RCS' },
        { label: 'Minimum Promoters', value: '10 individuals (or 2 societies for MACS)' },
        { label: 'MACS Approval SLA', value: '60 days (Statutory deemed registration)' },
        { label: 'RWA / NGOs Instead?', value: 'Use IGRS Societies Act 2001 (Not DCO)' }
      ],
      te: [
        { label: 'రిజిస్ట్రేషన్ అధికారి', value: 'జిల్లా సహకార అధికారి (DCO) / RCS' },
        { label: 'కనీస సభ్యులు', value: '10 మంది వ్యక్తులు (MACS ఫెడరేషన్‌కు 2 సంఘాలు)' },
        { label: 'MACS ఆమోద గడువు', value: '60 రోజులు (చట్టబద్ధ రిజిస్ట్రేషన్ గడువు)' },
        { label: 'RWA / NGO అయితే?', value: 'IGRS సొసైటీస్ చట్టం 2001 (DCO కాదు)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Telangana Statute', 'Best Suited For', 'Authority & Govt Control'], te: ['తెలంగాణ చట్టం', 'ఎవరికి అనుకూలం', 'అధికారి & ప్రభుత్వ నియంత్రణ'] },
      rows: {
        en: [
          ['Telangana Societies Registration Act, 2001', 'Apartment RWAs, Charities, Cultural/Sports Clubs, NGOs (non-profit)', 'IGRS (District Registrar) · Min 7 members · No profit sharing'],
          ['Telangana Cooperative Societies Act, 1964', 'PACS, Employee Credit, Housing, Dairy, Weavers seeking govt share/subsidies', 'DCO / Registrar of Cooperative Societies · Min 10 · Dept Audit'],
          ['Telangana MACS Act, 1995 (Mutually Aided)', 'Autonomous FPOs, SHG Federations, Thrift/Credit, Artisan & Dairy co-ops', 'DCO / Registrar of MACS · Min 10 · Zero govt equity · CA Audit'],
          ['Multi-State Cooperative (MSCS Act 2002)', 'Cooperatives operating across 2+ Indian states', 'Central Registrar (Ministry of Cooperation, Govt of India)']
        ],
        te: [
          ['తెలంగాణ సొసైటీస్ రిజిస్ట్రేషన్ చట్టం, 2001', 'అపార్ట్‌మెంట్ RWAలు, సేవా సంస్థలు, సాంస్కృతిక క్లబ్స్ & NGOలు', 'IGRS (జిల్లా రిజిస్ట్రార్) · కనీసం 7 గురు · లాభాపేక్ష రహితం'],
          ['తెలంగాణ సహకార సంఘాల చట్టం, 1964', 'PACS, ఉద్యోగుల క్రెడిట్, హౌసింగ్, డెయిరీ, నేతన్నల సహకార సంఘాలు', 'DCO / రిజిస్ట్రార్ ఆఫ్ కో-ఆపరేటివ్స్ · కనీసం 10 మంది · శాఖ ఆడిట్'],
          ['తెలంగాణ MACS చట్టం, 1995 (పరస్పర సహాయ)', 'స్వయం ప్రతిపత్తి FPOలు, SHG ఫెడరేషన్లు, పొదుపు & రైతు/డెయిరీ సంఘాలు', 'DCO / MACS రిజిస్ట్రార్ · ప్రభుత్వ వాటా ఉండదు · స్వతంత్ర CA ఆడిట్'],
          ['మల్టీ-స్టేట్ కో-ఆపరేటివ్ (MSCS 2002)', 'రెండు లేదా అంతకంటే ఎక్కువ రాష్ట్రాల్లో పనిచేసే సహకార సంఘాలు', 'కేంద్ర సహకార రిజిస్ట్రార్ (భారత ప్రభుత్వం)']
        ]
      }
    },
    eligibility: {
      en: [
        'Choose the Right Law: For RWAs or charities, register at IGRS under the Societies Act, 2001. Use the 1964 Cooperative Act or 1995 MACS Act ONLY for member-owned economic enterprises (FPOs, dairy, weavers, housing, or thrift/credit).',
        '1964 Act vs 1995 MACS Act: 1964 Act societies can accept State share capital/subsidies with departmental audit and supervision. MACS Act (1995) societies take zero govt equity—retaining full autonomy, member elections, and CA audits.',
        'Minimum Promoters: At least 10 adult individuals from different families residing in the proposed area of operation (or 2 registered primary societies for a federation) with clean KYC and no prior disqualification.'
      ],
      te: [
        'ముందుగా సరైన చట్టం ఎంచుకోండి: అపార్ట్‌మెంట్ RWA లేదా NGO కోసం IGRS లో సొసైటీస్ చట్టం 2001 కింద నమోదు చేయాలి. రైతు ఉత్పత్తిదారుల సంఘాలు (FPO), డెయిరీ, మత్స్య, చేనేత, హౌసింగ్ లేదా పొదుపు-రుణ ఆర్థిక సంఘాలకే 1964 లేదా 1995 MACS చట్టాలు వర్తిస్తాయి.',
        '1964 చట్టం vs 1995 MACS చట్టం: 1964 చట్టం కింద ప్రభుత్వ వాటా/సబ్సిడీలు పొందవచ్చు కానీ సహకార శాఖ పర్యవేక్షణ & ఆడిట్ ఉంటుంది. MACS చట్టం 1995 కింద ప్రభుత్వ వాటా ఉండదు—సభ్యులకే పూర్తి స్వయం ప్రతిపత్తి, స్వతంత్ర ఎన్నికలు & CA ఆడిట్ అధికారం ఉంటుంది.',
        'కనీస సభ్యులు: ఆ ప్రాంతానికి చెందిన వేర్వేరు కుటుంబాల నుండి కనీసం 10 మంది వయోజనులు (లేదా ఫెడరేషన్‌కు 2 నమోదైన సంఘాలు) కలిసి ప్రమోటర్లుగా దరఖాస్తు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Hold a Promoters’ Meeting (≥10 eligible members), choose the 1964 Cooperative Act or 1995 MACS Act, elect a Chief Promoter, and draft Bye-Laws (objectives, area, share value, voting & audit rules).',
        'Open a proposed society bank account to deposit initial member share capital and obtain a bank balance certificate (for 1964 Act / credit societies, prepare an economic viability report).',
        'Submit the application, signed Bye-Laws (2–4 copies), Promoters’ Aadhaar/address list, Meeting Minutes, and fee challan (1% of authorised share capital within MACS cap) to the District Cooperative Officer (DCO).',
        'Under the MACS Act 1995, the Registrar must decide within 60 days (statutory deemed registration applies if no defects are communicated); collect your Registration Certificate and convene your first General Body Meeting within 90 days.'
      ],
      te: [
        'కనీసం 10 మంది సభ్యులతో ప్రమోటర్ల సమావేశం నిర్వహించి 1964 చట్టం లేదా 1995 MACS చట్టాన్ని ఎంచుకుని, చీఫ్ ప్రమోటర్‌ను నియమించి సంఘం బై-లాస్ (ఉద్దేశాలు, పరిధి, వాటా విలువ & ఆడిట్ నిబంధనలు) రూపొందించండి.',
        'ప్రతిపాదిత సంఘం పేరుతో బ్యాంకు ఖాతా తెరిచి ప్రాథమిక వాటా ధనం జమ చేసి బ్యాంకు బ్యాలెన్స్ సర్టిఫికెట్ తీసుకోండి.',
        'రిజిస్ట్రేషన్ దరఖాస్తు, సంతకాలు చేసిన బై-లాస్ కాపీలు, 10 మంది ప్రమోటర్ల ఆధార్/చిరునామాలు, సమావేశ మినిట్స్ & రిజిస్ట్రేషన్ ఫీజు చలాన్‌ను జిల్లా సహకార అధికారి (DCO) కార్యాలయంలో సమర్పించండి.',
        'MACS చట్టం 1995 ప్రకారం 60 రోజుల్లోగా రిజిస్ట్రార్ నిర్ణయం తీసుకోవాలి; రిజిస్ట్రేషన్ సర్టిఫికెట్ పొందిన 90 రోజుల్లోగా మొదటి జనరల్ బాడీ సమావేశం నిర్వహించండి.'
      ]
    },
    tips: {
      en: 'MACS thrift-and-credit societies may accept deposits ONLY from their own registered members—advertising public deposits or using the word “Bank” without an RBI licence is strictly illegal.',
      te: 'MACS పొదుపు & రుణ సంఘాలు తమ నమోదైన సభ్యుల నుండి మాత్రమే డిపాజిట్లు సేకరించాలి—RBI లైసెన్స్ లేకుండా సాధారణ ప్రజల నుండి డిపాజిట్లు సేకరించడం లేదా “బ్యాంక్” అనే పేరు వాడటం చట్టవిరుద్ధం.'
    },
    officialLinks: [
      { label: 'Telangana Agriculture & Cooperation Department', url: 'https://agri.telangana.gov.in' },
      { label: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'Telangana e-Panchayat Portal (Rural Institutions)', url: 'https://epanchayat.telangana.gov.in' }
    ],
    related: ['rwa-resident-welfare', 'rural-gram-panchayat', 'mgnregs-100-day-work']
  }
];

export const ATOMIC_JEG_SOURCES = {
  'police-fir-zero-fir': [
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023', te: 'భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023' },
      citation: { en: 'Central Act No. 46 of 2023 · Sec. 173 & Sec. 175(3)', te: 'కేంద్ర చట్టం నం. 46/2023 · సెక్షన్ 173 & సెక్షన్ 175(3)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Read Sec. 173(1)–(4) on regular FIR, e-FIR (3-day signature rule), free FIR copy, SP/DCP escalation, and Sec. 175(3) Magistrate orders.', te: 'సాధారణ FIR, e-FIR (3 రోజుల సంతకం), ఉచిత కాపీ, SP/DCP అప్పీల్ (Sec. 173) & మేజిస్ట్రేట్ ఆదేశాలు (Sec. 175(3)) ఇక్కడ చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login (e-FIR, Complaint & Status)', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్ (e-FIR, ఫిర్యాదు & స్థితి)' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Log in to lodge online e-FIR / citizen complaints, verify FIR status, and access Telangana Police digital services.', te: 'ఆన్‌లైన్ e-FIR, పోలీస్ ఫిర్యాదు & FIR స్థితి తనిఖీ కోసం లాగిన్ అవ్వండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Official Hawk Eye Portal', te: 'హైదరాబాద్ సిటీ పోలీస్ — అధికారిక Hawk Eye పోర్టల్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Access official Hawk Eye emergency SOS, women safety tracking, and citizen complaint reporting in Hyderabad.', te: 'హైదరాబాద్‌లో అత్యవసర SOS & పౌర ఫిర్యాదుల కోసం Hawk Eye పేజీ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TSLSA — Free Legal Aid for FIR Refusal Escalation (15100)', te: 'TSLSA — FIR నిరాకరణపై ఉచిత న్యాయ సహాయం (15100)' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Connect with District Legal Services Authorities for free legal help to file a BNSS Sec 175(3) Magistrate application if police refuse FIR.', te: 'పోలీసులు FIR నిరాకరిస్తే మేజిస్ట్రేట్ కోర్టును ఆశ్రయించేందుకు ఉచిత న్యాయ సహాయం పొందండి.' }
    }
  ],
  'zero-fir-rights': [
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023', te: 'భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023' },
      citation: { en: 'Central Act No. 46 of 2023 · Sec. 173(1) (“Irrespective of Area”) & BNS Sec. 199', te: 'కేంద్ర చట్టం నం. 46/2023 · సెక్షన్ 173(1) (జీరో FIR) & BNS సెక్షన్ 199' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Verify Sec. 173(1) mandating every police station to register a cognizable offence irrespective of where it occurred, and Sec. 173(4) escalation.', te: 'నేరం ఎక్కడ జరిగినా ఏ స్టేషన్‌లోనైనా జీరో FIR నమోదు చేయాలనే Sec. 173(1) & SP/DCP అప్పీల్ Sec. 173(4) ఇక్కడ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login (Zero FIR Transfer & Case Tracking)', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్ (జీరో FIR & కేసు స్థితి)' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Track your transferred FIR / regular crime number and submit electronic complaints across any Telangana police station.', te: 'బదిలీ అయిన జీరో FIR క్రైమ్ నంబర్ & ఆన్‌లైన్ ఫిర్యాదులను ట్రాక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Emergency & Jurisdiction-Free SOS', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye అత్యవసర SOS పోర్టల్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Use official Hawk Eye SOS and citizen reporting when emergencies occur outside your residential station limits.', te: 'మీ నివాస పరిధి బయట అత్యవసర పరిస్థితుల్లో Hawk Eye SOS & ఫిర్యాదు సేవలను వినియోగించండి.' }
    },
    {
      type: 'national',
      title: { en: 'HRCNet — Report Illegal Zero FIR Refusal to TSHRC', te: 'HRCNet — జీరో FIR నిరాకరణపై TSHRC లో ఆన్‌లైన్ ఫిర్యాదు' },
      url: 'https://nhrc.nic.in',
      verify: { en: 'Lodge a zero-fee human rights complaint if any police officer unlawfully refuses to register a Zero FIR under BNSS Sec 173(1).', te: 'BNSS Sec 173(1) కింద జీరో FIR నిరాకరించిన పోలీస్ అధికారిపై TSHRC లో ఉచితంగా ఫిర్యాదు చేయండి.' }
    }
  ],
  'tenant-domestic-help-police-verification': [
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 & Hyderabad City Police Act', te: 'భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023 & హైదరాబాద్ సిటీ పోలీస్ చట్టం' },
      citation: { en: 'Central Act No. 46 of 2023 · Sec. 163 (Preventive Orders) · Enforceable under BNS Sec. 223', te: 'కేంద్ర చట్టం నం. 46/2023 · సెక్షన్ 163 · BNS సెక్షన్ 223 కింద అమలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Read Sec. 163 (preventive public-safety orders by Commissioners/Magistrates) under which tenant, PG, and domestic staff verification is enforced.', te: 'అద్దెదారులు, PG & గృహ సహాయకుల పోలీస్ వెరిఫికేషన్ ఆదేశాలకు ఆధారమైన Sec. 163 (భద్రతా ఉత్తర్వులు) ఇక్కడ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Tenant & Domestic Help Verification', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye అద్దెదారు & సిబ్బంది వెరిఫికేషన్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hawk Eye page to register residential tenants, PG guests, drivers, and domestic workers in Hyderabad limits.', te: 'హైదరాబాద్ పరిధిలో అద్దెదారులు & గృహ సహాయకుల పోలీస్ వెరిఫికేషన్ కోసం అధికారిక పేజీ.' }
    },
    {
      type: 'portal',
      title: { en: 'Cyberabad Police — Official Tenant & Domestic Help Verification Forms', te: 'సైబరాబాద్ పోలీస్ — అద్దెదారు & సిబ్బంది వెరిఫికేషన్ ఫారాలు' },
      url: 'https://www.cyberabadpolice.gov.in/information/forms.html',
      verify: { en: 'Download official Cyberabad Commissionerate tenant and domestic staff police verification PDF forms.', te: 'సైబరాబాద్ పరిధి అద్దెదారు & గృహ సహాయకుల వెరిఫికేషన్ ఫారాలు డౌన్‌లోడ్ చేసుకోండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login (Statewide Verification)', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్ (రాష్ట్రవ్యాప్త వెరిఫికేషన్)' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Submit tenant/employee verification requests across Rachakonda and all Telangana district police jurisdictions.', te: 'రాచకొండ & అన్ని తెలంగాణ జిల్లాల్లో వెరిఫికేషన్ దరఖాస్తుల కోసం లాగిన్ అవ్వండి.' }
    }
  ],
  'police-event-loudspeaker-permit': [
    {
      type: 'act',
      title: { en: 'Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 & Noise Pollution Rules, 2000', te: 'భారతీయ నాగరిక్ సురక్షా సంహిత (BNSS), 2023 & శబ్ద కాలుష్య నిబంధనలు, 2000' },
      citation: { en: 'Central Act No. 46 of 2023 · Sec. 152 & Sec. 163 · Hyderabad City Police Act', te: 'కేంద్ర చట్టం నం. 46/2023 · సెక్షన్ 152, 163 & హైదరాబాద్ సిటీ పోలీస్ చట్టం' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21636',
      verify: { en: 'Verify Sec. 152 (removal of public nuisance) and Sec. 163 (urgent public-order regulations) alongside Telangana Police loudspeaker/event rules.', te: 'ప్రజా ఇబ్బందుల నివారణ (Sec. 152), శాంతిభద్రతల నియంత్రణ (Sec. 163) & తెలంగాణ పోలీస్ లౌడ్‌స్పీకర్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login (Event, Pandal & Loudspeaker Permits)', te: 'తెలంగాణ పోలీస్ — ఈవెంట్, పండల్ & లౌడ్‌స్పీకర్ అనుమతులు' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Apply online for Telangana Police event permissions, processions, festival pandals, and loudspeaker licences.', te: 'ఈవెంట్లు, ఊరేగింపులు, ఉత్సవ పండల్స్ & లౌడ్‌స్పీకర్ అనుమతులకు ఆన్‌లైన్ దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Cyberabad Police — Official Citizen Forms & Event NOCs', te: 'సైబరాబాద్ పోలీస్ — అధికారిక ఈవెంట్ & మైక్ అనుమతి ఫారాలు' },
      url: 'https://www.cyberabadpolice.gov.in/information/forms.html',
      verify: { en: 'Download official Commissionerate application formats for public events, loudspeakers, and processions.', te: 'పబ్లిక్ ఈవెంట్లు & లౌడ్‌స్పీకర్ అనుమతుల అధికారిక ఫారాలు పొందండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Application Forms (Police Permissions)', te: 'TG మీసేవ — అధికారిక దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access MeeSeva Home Department forms for loudspeaker and public event permissions.', te: 'పోలీస్ & ఈవెంట్ అనుమతుల మీసేవ ఫారాలను ఇక్కడ చూడండి.' }
    }
  ],
  'arms-licence-ndal-alis': [
    {
      type: 'act',
      title: { en: 'The Arms Act, 1959 & Arms Rules, 2016', te: 'ఆర్మ్స్ చట్టం, 1959 & ఆర్మ్స్ నిబంధనలు, 2016' },
      citation: { en: 'Central Act No. 54 of 1959 · Sec. 3, 13–15 (2-Firearm Cap, 5-Yr Validity & UIN)', te: 'కేంద్ర చట్టం నం. 54/1959 · సెక్షన్ 3, 13–15 (2 ఆయుధాల పరిమితి, 5 ఏళ్ల గడువు & UIN)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Arms+Act+1959',
      verify: { en: 'Read Sec. 3 (2-firearm cap), Sec. 13–15 (grant & 5-year renewal), and Arms Rules 2016 Forms A-1, A-3, S-1 to S-3 and mandatory 18-digit UIN.', te: '2 ఆయుధాల పరిమితి (Sec. 3), మంజూరు & 5 ఏళ్ల రెన్యువల్ (Sec. 13–15), ఫారాలు A-1/A-3 & UIN నిబంధనలు చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'MHA NDAL-ALIS — National Database of Arms Licences Portal', te: 'MHA NDAL-ALIS — జాతీయ ఆర్మ్స్ లైసెన్స్ పోర్టల్' },
      url: 'https://ndal-alis.gov.in',
      verify: { en: 'Submit Form A-1 (new arms licence), Form A-3 (5-year renewal), and verify your mandatory 18-digit UIN.', te: 'ఫారమ్ A-1, ఫారమ్ A-3 రెన్యువల్ & 18 అంకెల UIN వెరిఫికేషన్ కోసం అధికారిక జాతీయ పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Track police verification and licensing branch citizen services across Telangana.', te: 'పోలీస్ వెరిఫికేషన్ & లైసెన్సింగ్ సేవల కోసం తెలంగాణ పోలీస్ పోర్టల్ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Cyberabad Police — Official Citizen & Licensing Forms', te: 'సైబరాబాద్ పోలీస్ — అధికారిక లైసెన్సింగ్ ఫారాలు' },
      url: 'https://www.cyberabadpolice.gov.in/information/forms.html',
      verify: { en: 'Access official Commissionerate checklist and forms for arms licensing submissions.', te: 'కమిషనరేట్ ఆర్మ్స్ లైసెన్స్ సమర్పణ ఫారాలు & చెక్‌లిస్టులు చూడండి.' }
    }
  ],
  'excise-one-day-liquor-permit': [
    {
      type: 'act',
      title: { en: 'The Telangana Excise Act, 1968', te: 'తెలంగాణ ఎక్సైజ్ చట్టం, 1968' },
      citation: { en: 'Telangana Act No. 17 of 1968 · Event Permit (Form EP-1) & Retail MRP Rules', te: 'తెలంగాణ చట్టం నం. 17/1968 · ఈవెంట్ పర్మిట్ (ఫారమ్ EP-1) & MRP నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Excise+Act+1968',
      verify: { en: 'Verify statutory provisions governing possession limits, mandatory Event Permits (Form EP-1), NDPL prohibition, and licensed MRP sales.', te: 'మద్యం నిల్వ పరిమితులు, తప్పనిసరి ఈవెంట్ పర్మిట్ (EP-1), ఇతర రాష్ట్ర మద్యం నిషేధం & MRP నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Prohibition & Excise Department (Form EP-1 & 1800-425-2523)', te: 'తెలంగాణ ప్రొహిబిషన్ & ఎక్సైజ్ శాఖ (ఫారమ్ EP-1 & ఫిర్యాదులు)' },
      url: 'https://excise.telangana.gov.in/',
      verify: { en: 'Apply online for One-Day Event Liquor Permits (Form EP-1), verify fee slabs, and lodge MRP/illicit liquor complaints.', te: 'ఆన్‌లైన్ ఫారమ్ EP-1 పర్మిట్ దరఖాస్తు, ఫీజు శ్లాబులు & అధిక MRP ఫిర్యాదుల అధికారిక పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Application Forms', te: 'TG మీసేవ — అధికారిక దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Reference official Telangana citizen application forms and excise/revenue checklists.', te: 'తెలంగాణ అధికారిక దరఖాస్తు ఫారాలు & చెక్‌లిస్టుల కోసం చూడండి.' }
    }
  ],
  'anti-narcotics-tganb-1908': [
    {
      type: 'act',
      title: { en: 'Narcotic Drugs and Psychotropic Substances (NDPS) Act, 1985', te: 'నార్కోటిక్ డ్రగ్స్ & సైకోట్రోపిక్ సబ్‌స్టాన్సెస్ (NDPS) చట్టం, 1985' },
      citation: { en: 'Central Act No. 61 of 1985 · Sec. 8, 20–22 & Sec. 64A (De-Addiction Immunity)', te: 'కేంద్ర చట్టం నం. 61/1985 · సెక్షన్ 8, 20–22 & సెక్షన్ 64A (చికిత్సా రక్షణ)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Narcotic+Drugs+and+Psychotropic+Substances+Act+1985',
      verify: { en: 'Read statutory narcotics penalties and Sec. 64A granting one-time prosecution immunity for personal-use addicts volunteering for treatment.', te: 'డ్రగ్స్ నేరాల కఠిన శిక్షలు & స్వచ్ఛంద డి-అడిక్షన్ చికిత్సకు రక్షణ ఇచ్చే Sec. 64A ఇక్కడ చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGANB / EAGLE Force — Telangana Anti-Narcotics Portal (1908)', te: 'TGANB / EAGLE ఫోర్స్ — తెలంగాణ యాంటీ నార్కోటిక్స్ పోర్టల్ (1908)' },
      url: 'https://eagleforce.tspolice.gov.in/',
      verify: { en: 'Submit 100% confidential tips on drug peddling, check Prahari Club resources, and verify 1908 / WhatsApp 8712671111 contacts.', te: 'డ్రగ్స్ విక్రయాలపై 100% గోప్య సమాచారం, 1908 & వాట్సాప్ 8712671111 వివరాల కోసం అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Access Telangana State Police citizen reporting and safety portal.', te: 'తెలంగాణ పోలీస్ పౌర భద్రత & ఫిర్యాదుల పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Safety Portal', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye భద్రతా పోర్టల్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Report urgent neighbourhood safety and narcotics threats directly via Hyderabad Police Hawk Eye.', te: 'హైదరాబాద్ పరిధిలో తక్షణ భద్రతా ఫిర్యాదుల కోసం Hawk Eye పేజీ చూడండి.' }
    }
  ],
  'tslsa-free-legal-aid-15100': [
    {
      type: 'act',
      title: { en: 'The Legal Services Authorities Act, 1987', te: 'లీగల్ సర్వీసెస్ అథారిటీస్ చట్టం, 1987' },
      citation: { en: 'Central Act No. 39 of 1987 · Sec. 12 (Eligibility) & Sec. 13 (Free Legal Aid)', te: 'కేంద్ర చట్టం నం. 39/1987 · సెక్షన్ 12 (అర్హత) & సెక్షన్ 13 (ఉచిత న్యాయ సహాయం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1908',
      verify: { en: 'Read Sec. 12 establishing zero-income-limit free legal aid for all women, children, SC/ST, PwD, workmen, and custody detainees.', te: 'మహిళలు, పిల్లలు, SC/ST, దివ్యాంగులు & కార్మికులకు ఆదాయ పరిమితి లేని ఉచిత న్యాయ సహాయ హక్కు (Sec. 12) చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'NALSA LSAMS — Direct Online Free Legal Aid Filing', te: 'NALSA LSAMS — ఆన్‌లైన్ ఉచిత న్యాయ సహాయ దరఖాస్తు' },
      url: 'https://nalsa.gov.in',
      verify: { en: 'File an online application for a free court lawyer under Section 12 of the Legal Services Authorities Act (select Telangana).', te: 'సెక్షన్ 12 కింద ఉచిత కోర్టు లాయర్ కోసం నేరుగా ఆన్‌లైన్ దరఖాస్తు దాఖలు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Legal Services Authority (TSLSA — 15100)', te: 'తెలంగాణ రాష్ట్ర న్యాయ సేవాధికార సంస్థ (TSLSA — 15100)' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Verify Telangana’s ₹3 Lakh annual income limit, Section 12 zero-income-limit categories, and District Legal Services contacts.', te: 'తెలంగాణ ₹3 లక్షల ఆదాయ పరిమితి, సెక్షన్ 12 అర్హతలు & జిల్లా DLSA వివరాలను తనిఖీ చేయండి.' }
    }
  ],
  'lok-adalat-permanent-lok-adalat': [
    {
      type: 'act',
      title: { en: 'The Legal Services Authorities Act, 1987', te: 'లీగల్ సర్వీసెస్ అథారిటీస్ చట్టం, 1987' },
      citation: { en: 'Central Act No. 39 of 1987 · Sec. 19–21 (Lok Adalat) & Sec. 22A–22E (PLA-PUS)', te: 'కేంద్ర చట్టం నం. 39/1987 · సెక్షన్ 19–21 (లోక్ అదాలత్) & 22A–22E (PLA-PUS)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1908',
      verify: { en: 'Read Sec. 21 (final binding award + 100% court-fee refund) and Sec. 22A–22E governing Permanent Lok Adalats for public utility disputes.', te: 'తుది తీర్పు & కోర్టు ఫీజు రీఫండ్ (Sec. 21) మరియు ప్రజా సేవల పర్మనెంట్ లోక్ అదాలత్ నిబంధనలు (Sec. 22A–22E) చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TSLSA — National Lok Adalat Schedule & Permanent Lok Adalat (PLA-PUS)', te: 'TSLSA — జాతీయ లోక్ అదాలత్ షెడ్యూల్ & పర్మనెంట్ లోక్ అదాలత్' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Check upcoming Telangana Lok Adalat dates, district Permanent Lok Adalat benches (up to ₹1 Cr), and Section 21 court-fee refund rules.', te: 'రాబోయే లోక్ అదాలత్ తేదీలు, ₹1 కోటి లోపు పర్మనెంట్ లోక్ అదాలత్ & కోర్టు ఫీజు రీఫండ్ వివరాలు చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'NALSA Legal Services Portal (Online Legal Aid & Lok Adalat Intake)', te: 'NALSA లీగల్ సర్వీసెస్ పోర్టల్ (ఆన్‌లైన్ దరఖాస్తు)' },
      url: 'https://nalsa.gov.in',
      verify: { en: 'Apply online for pre-litigation conciliation or free legal representation before Telangana Lok Adalat benches.', te: 'కోర్టుకు ముందే రాజీ పరిష్కారం లేదా లోక్ అదాలత్ సహాయం కోసం ఆన్‌లైన్ దరఖాస్తు చేయండి.' }
    }
  ],
  'telangana-lokayukta-complaints': [
    {
      type: 'act',
      title: { en: 'The Telangana Lokayukta Act, 1983', te: 'తెలంగాణ లోకాయుక్త చట్టం, 1983' },
      citation: { en: 'Telangana Act No. 11 of 1983 · Sec. 7–10 (Jurisdiction, Form I/II & Limitation)', te: 'తెలంగాణ చట్టం నం. 11/1983 · సెక్షన్ 7–10 (పరిధి, ఫారమ్ I/II & కాలపరిమితి)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Lokayukta+Act+1983',
      verify: { en: 'Verify covered state public servants, 1-year grievance / 6-year allegation limitation periods, and excluded court/private matters.', te: 'లోకాయుక్త పరిధిలోని రాష్ట్ర అధికారులు, 1 ఏడాది/6 ఏళ్ల కాలపరిమితి & మినహాయింపు నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Institution of Telangana Lokayukta (Maladministration Complaints)', te: 'తెలంగాణ లోకాయుక్త సంస్థ (పరిపాలనా లోపాల ఫిర్యాదులు)' },
      url: 'https://lokayukta.telangana.gov.in',
      verify: { en: 'Download Form I & Form II Affidavit formats, check Lokayukta Act 1983 jurisdiction, and track registered complaint status.', te: 'ఫారమ్-I, ఫారమ్-II అఫిడవిట్ ఫారాలు, లోకాయుక్త పరిధి & కేసు స్థితి తనిఖీ కోసం అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'TSLSA — Free Legal Aid & Drafting Assistance (15100)', te: 'TSLSA — ఉచిత న్యాయ సలహా & డ్రాఫ్టింగ్ సహాయం (15100)' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Obtain free legal assistance for eligible citizens preparing affidavits or deciding between Lokayukta and court remedies.', te: 'అఫిడవిట్లు సిద్ధం చేయడానికి & న్యాయ సలహా కోసం TSLSA 15100 ఉచిత సేవలను పొందండి.' }
    }
  ],
  'telangana-human-rights-tshrc': [
    {
      type: 'act',
      title: { en: 'The Protection of Human Rights Act, 1993', te: 'మానవ హక్కుల పరిరక్షణ చట్టం, 1993' },
      citation: { en: 'Central Act No. 10 of 1994 · Sec. 21 (SHRC) & Sec. 36(2) (1-Year Limitation)', te: 'కేంద్ర చట్టం నం. 10/1994 · సెక్షన్ 21 (SHRC) & సెక్షన్ 36(2) (1 ఏడాది గడువు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Protection+of+Human+Rights+Act+1993',
      verify: { en: 'Read Sec. 12 & 21 (powers of State Human Rights Commission) and Sec. 36(2) barring inquiry into incidents older than 1 year.', te: 'రాష్ట్ర మానవ హక్కుల కమిషన్ అధికారాలు (Sec. 12, 21) & 1 ఏడాది కాలపరిమితి (Sec. 36(2)) ఇక్కడ చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'HRCNet — Online Human Rights Complaint Portal (Telangana SHRC)', te: 'HRCNet — ఆన్‌లైన్ మానవ హక్కుల ఫిర్యాదు పోర్టల్ (TSHRC)' },
      url: 'https://nhrc.nic.in',
      verify: { en: 'Lodge a zero-fee online complaint to Telangana State Human Rights Commission (TSHRC) within 1 year and track your diary number.', te: '1 ఏడాదిలోపు తెలంగాణ మానవ హక్కుల కమిషన్‌కు జీరో ఫీజుతో ఆన్‌లైన్ ఫిర్యాదు చేసి డైరీ నంబర్ ట్రాక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TSLSA — Free Legal Aid & Habeas Corpus Assistance (15100)', te: 'TSLSA — ఉచిత న్యాయ సహాయం & హెబియస్ కార్పస్ మద్దతు (15100)' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Access immediate free High Court / District Court legal aid in cases of illegal detention or custodial abuse.', te: 'అక్రమ నిర్బంధం లేదా కస్టడీ హింస కేసుల్లో వెంటనే ఉచిత హైకోర్టు/జిల్లా కోర్టు న్యాయ సహాయం పొందండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Institution of Telangana Lokayukta (For Administrative Abuse)', te: 'తెలంగాణ లోకాయుక్త (పరిపాలనా అతిక్రమణలకు)' },
      url: 'https://lokayukta.telangana.gov.in',
      verify: { en: 'Use Telangana Lokayukta when the grievance concerns administrative maladministration rather than human rights violations.', te: 'మానవ హక్కుల ఉల్లంఘన కాకుండా పరిపాలనా లోపాలకు తెలంగాణ లోకాయుక్తను ఆశ్రయించండి.' }
    }
  ],
  'building-fire-noc': [
    {
      type: 'act',
      title: { en: 'The Telangana Fire Service Act, 1999', te: 'తెలంగాణ ఫైర్ సర్వీస్ చట్టం, 1999' },
      citation: { en: 'Telangana Act No. 15 of 1999 · Sec. 13 (Mandatory Fire NOC & Form 13 Renewal)', te: 'తెలంగాణ చట్టం నం. 15/1999 · సెక్షన్ 13 (తప్పనిసరి ఫైర్ NOC & ఫారమ్ 13)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Fire+Service+Act+1999',
      verify: { en: 'Verify Section 13 height/area Fire NOC triggers, Provisional/Final NOC requirements, RWA compliance duties, and Form 13 renewal.', te: 'భవన ఎత్తు/విస్తీర్ణ పరిమితులు, ప్రొవిజనల్/ఫైనల్ NOC & ఫారమ్-13 రెన్యువల్ నిబంధనలు (Sec. 13) చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Disaster Response & Fire Services (NOC & Form 13)', te: 'తెలంగాణ ఫైర్ సర్వీసెస్ శాఖ (ఫైర్ NOC & ఫారమ్ 13)' },
      url: 'https://fire.telangana.gov.in',
      verify: { en: 'Apply online for Provisional Fire NOC, Final Occupancy Fire NOC, and Form 13 renewals under the Telangana Fire Services Act, 1999.', te: 'ప్రొవిజనల్, ఫైనల్ ఫైర్ NOC & ఫారమ్-13 రెన్యువల్ ఆన్‌లైన్ దరఖాస్తు కోసం అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-bPASS — Integrated Building Permission & Fire NOC Portal', te: 'TG-bPASS — సమీకృత భవన నిర్మాణ & ఫైర్ NOC పోర్టల్' },
      url: 'https://tgbpass.telangana.gov.in/',
      verify: { en: 'Single-window municipal building approval integrating Fire Department Provisional & Occupancy NOC clearances.', te: 'భవన నిర్మాణ అనుమతితో పాటు ఫైర్ NOC పొందే సింగిల్-విండో పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Application Forms', te: 'TG మీసేవ — అధికారిక దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Reference official citizen and building-compliance application forms across Telangana departments.', te: 'తెలంగాణ అధికారిక పౌర & భవన దరఖాస్తు ఫారాలను ఇక్కడ చూడండి.' }
    }
  ],
  'firecracker-pandal-temp-fire-noc': [
    {
      type: 'act',
      title: { en: 'The Explosives Act, 1884 (Explosives Rules, 2008) & Telangana Fire Service Act, 1999', te: 'పేలుడు పదార్థాల చట్టం, 1884 (రూల్స్ 2008) & తెలంగాణ ఫైర్ సర్వీస్ చట్టం, 1999' },
      citation: { en: 'Central Act No. 4 of 1884 · Form LE-5 (Temp Fireworks) & TG Fire Act Sec. 13', te: 'కేంద్ర చట్టం నం. 4/1884 · ఫారమ్ LE-5 & తెలంగాణ ఫైర్ చట్టం సెక్షన్ 13' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Explosives+Act+1884',
      verify: { en: 'Verify statutory temporary firecracker stall licensing (Form LE-5), safety spacing distances, and mandatory temporary Fire NOC rules.', te: 'తాత్కాలిక పటాసుల షాపు లైసెన్స్ (LE-5), దూర నిబంధనలు & తాత్కాలిక ఫైర్ NOC చట్టం చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Fire Services — Temporary Firecracker & Pandal NOC Portal', te: 'తెలంగాణ ఫైర్ సర్వీసెస్ — తాత్కాలిక పటాసుల షాపు & పండల్ NOC' },
      url: 'https://fire.telangana.gov.in',
      verify: { en: 'Apply online for Diwali temporary firecracker stall Fire NOCs and large exhibition/festival pandal safety clearances.', te: 'దీపావళి పటాసుల దుకాణాలు & పెద్ద ఉత్సవ పండల్స్ తాత్కాలిక ఫైర్ NOC కోసం అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login (Temporary Fireworks & Event Licence)', te: 'తెలంగాణ పోలీస్ — తాత్కాలిక పటాసుల & ఈవెంట్ లైసెన్స్' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Submit your Fire NOC to obtain the mandatory Police temporary fireworks (LE-5) or festival pandal licence.', te: 'ఫైర్ NOC తో పాటు తప్పనిసరి పోలీస్ లైసెన్స్ కోసం ఆన్‌లైన్ దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Application Forms', te: 'TG మీసేవ — అధికారిక దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Check MeeSeva Police & Fire temporary event/stall permit application formats.', te: 'తాత్కాలిక ఈవెంట్ & స్టాల్ అనుమతుల మీసేవ ఫారాలను చూడండి.' }
    }
  ],
  'tree-felling-permission-saplings': [
    {
      type: 'act',
      title: { en: 'The Telangana Water, Land and Trees Act (WALTA), 2002', te: 'తెలంగాణ నీరు, భూమి & చెట్ల చట్టం (WALTA), 2002' },
      citation: { en: 'Telangana Act No. 10 of 2002 · Sec. 28–31 (Form 13 Tree Permit & 2× Plantation)', te: 'తెలంగాణ చట్టం నం. 10/2002 · సెక్షన్ 28–31 (ఫారమ్ 13 & రెట్టింపు మొక్కలు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Water+Land+and+Trees+Act+2002',
      verify: { en: 'Read Sections 28–31 of the Telangana WALTA Act, 2002 governing Form 13 tree-felling permits, compensatory plantation, and fines.', te: 'ఫారమ్-13 చెట్ల నరికివేత అనుమతి, రెట్టింపు మొక్కలు నాటడం & జరిమానాలపై WALTA చట్టం Sec. 28–31 చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Forest Department (Tree Permits & Free Nurseries)', te: 'తెలంగాణ అటవీ శాఖ (చెట్ల అనుమతి & ఉచిత నర్సరీలు)' },
      url: 'https://forests.telangana.gov.in',
      verify: { en: 'Verify tree-felling rules, compensatory plantation norms, and locate free Vanamahotsavam / Haritha Haram nurseries.', te: 'చెట్ల నరికివేత నిబంధనలు & ఉచిత వనమహోత్సవం నర్సరీల వివరాల కోసం అధికారిక పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Application Forms (WALTA Form 13)', te: 'TG మీసేవ — WALTA ఫారమ్ 13 దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official WALTA Form 13 for tree-felling permission submission via MeeSeva.', te: 'మీసేవ ద్వారా సమర్పించే WALTA ఫారమ్-13 ఇక్కడ డౌన్‌లోడ్ చేసుకోండి.' }
    }
  ],
  'wildlife-snake-rescue-1926': [
    {
      type: 'act',
      title: { en: 'The Wild Life (Protection) Act, 1972', te: 'వన్యప్రాణి (రక్షణ) చట్టం, 1972' },
      citation: { en: 'Central Act No. 53 of 1972 (Amended 2022) · Sec. 9 & Sec. 51 (Protected Wildlife)', te: 'కేంద్ర చట్టం నం. 53/1972 (సవరణ 2022) · సెక్షన్ 9 & సెక్షన్ 51 (వన్యప్రాణి రక్షణ)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Wild+Life+Protection+Act+1972',
      verify: { en: 'Verify Sec. 9 (ban on hunting/killing Schedule I–II snakes, birds & mammals) and Sec. 51 penalties for poaching or illegal captivity.', te: 'షెడ్యూల్ I–II పాములు, పక్షులు & జంతువులను చంపడంపై నిషేధం (Sec. 9) & శిక్షలు (Sec. 51) ఇక్కడ చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Forest Department — 1926 Wildlife Helpline & Conflict Relief', te: 'తెలంగాణ అటవీ శాఖ — 1926 వన్యప్రాణి రక్షణ & పరిహారం' },
      url: 'https://forests.telangana.gov.in',
      verify: { en: 'Verify 24×7 Forest Helpline 1926 / 1800-425-5364 contacts, snake/wildlife rescue procedures, and human-wildlife conflict ex-gratia guidelines.', te: '24×7 అటవీ హెల్ప్‌లైన్ 1926, పాముల రక్షణ & వన్యప్రాణి నష్ట పరిహార మార్గదర్శకాలు చూడండి.' }
    }
  ],
  'mgnregs-100-day-work': [
    {
      type: 'act',
      title: { en: 'Mahatma Gandhi National Rural Employment Guarantee Act, 2005', te: 'మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ చట్టం (MGNREGA), 2005' },
      citation: { en: 'Central Act No. 42 of 2005 · Sec. 3, 7 & Schedule II (100 Days, 15-Day Wage SLA)', te: 'కేంద్ర చట్టం నం. 42/2005 · సెక్షన్ 3, 7 & షెడ్యూల్ II (100 రోజులు, 15 రోజుల వేతనం)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=National+Rural+Employment+Guarantee+Act+2005',
      verify: { en: 'Read Sec. 3 (100-day rural work guarantee), Sec. 7 (unemployment allowance after 15 days), and Schedule II job card & worksite rights.', te: '100 రోజుల పని హామీ (Sec. 3), 15 రోజుల తర్వాత నిరుద్యోగ భృతి (Sec. 7) & జాబ్ కార్డు హక్కులు (Schedule II) చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana MGNREGS Official Portal (Job Cards, Muster Rolls & DBT)', te: 'తెలంగాణ MGNREGS అధికారిక పోర్టల్ (జాబ్ కార్డులు & వేతనాలు)' },
      url: 'https://nrega.telangana.gov.in',
      verify: { en: 'Verify household Job Cards, 100-day work ledgers, daily muster rolls, notified Telangana wage rates, and DBT payments.', te: 'జాబ్ కార్డు, 100 రోజుల పని వివరాలు, మస్టర్ రోల్స్ & బ్యాంకు వేతన చెల్లింపులను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana e-Panchayat Portal (Gram Panchayat Citizen Services)', te: 'తెలంగాణ ఇ-పంచాయతీ పోర్టల్ (గ్రామ పంచాయతీ సేవలు)' },
      url: 'https://epanchayat.telangana.gov.in',
      verify: { en: 'Locate Gram Panchayat officials and rural civic service records linked with MGNREGS implementation.', te: 'గ్రామ పంచాయతీ సేవలు & అధికారుల వివరాల కోసం అధికారిక పోర్టల్ చూడండి.' }
    }
  ],
  'mission-bhagiratha-rural-water': [
    {
      type: 'act',
      title: { en: 'The Telangana Panchayat Raj Act, 2018 & PR&RD Mission Bhagiratha G.O.s', te: 'తెలంగాణ పంచాయతీ రాజ్ చట్టం, 2018 & PR&RD మిషన్ భగీరథ G.O.లు' },
      citation: { en: 'Telangana Act No. 5 of 2018 · Sec. 52 (GP Drinking Water Duty) & RWS&S Norms', te: 'తెలంగాణ చట్టం నం. 5/2018 · సెక్షన్ 52 (గ్రామ తాగునీటి బాధ్యత) & RWS&S నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21798',
      verify: { en: 'Read Sec. 52 outlining mandatory Gram Panchayat duties for safe village drinking water distribution, overhead tanks, and tap lines.', te: 'గ్రామాల్లో సురక్షిత తాగునీటి సరఫరా, ట్యాంకులు & నల్లా లైన్లపై గ్రామ పంచాయతీ తప్పనిసరి బాధ్యతలు (Sec. 52) చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Mission Bhagiratha Official Portal (RWS&S Telangana)', te: 'మిషన్ భగీరథ అధికారిక పోర్టల్ (RWS&S తెలంగాణ)' },
      url: 'https://missionbhagiratha.telangana.gov.in/',
      verify: { en: 'Verify village-wise rural piped drinking water coverage, 100 LPCD supply standards, and 1800-599-4007 grievance redressal.', te: 'గ్రామాల వారీగా తాగునీటి సరఫరా, 100 LPCD ప్రమాణం & 1800-599-4007 ఫిర్యాదు వివరాలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana e-Panchayat Portal (Intra-Village Water & GP Services)', te: 'తెలంగాణ ఇ-పంచాయతీ పోర్టల్ (గ్రామ నీటి సరఫరా & GP సేవలు)' },
      url: 'https://epanchayat.telangana.gov.in',
      verify: { en: 'Access Gram Panchayat services responsible for village tap connections, gate valves, and OHSR distribution.', te: 'గ్రామ నల్లా కనెక్షన్లు & ట్యాంక్ సరఫరా నిర్వహించే గ్రామ పంచాయతీ పోర్టల్.' }
    }
  ],
  'telangana-tourism-tgtdc': [
    {
      type: 'act',
      title: { en: 'Telangana Youth Advancement, Tourism & Culture Dept. G.O.s (TGTDC)', te: 'తెలంగాణ యువజన, పర్యాటక & సాంస్కృతిక శాఖ G.O.లు (TGTDC)' },
      citation: { en: 'Telangana YAT&C Dept. Tourism Policy & TGTDC Tariff Orders (GOIR)', te: 'తెలంగాణ YAT&C శాఖ పర్యాటక పాలసీ & TGTDC ఉత్తర్వులు (GOIR)' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana GOIR under Youth Advancement, Tourism & Culture (YAT&C) Dept. for official TGTDC tourism policies and notifications.', te: 'అధికారిక TGTDC పర్యాటక పాలసీ & ప్రభుత్వ ఉత్తర్వుల కోసం GOIR లో YAT&C శాఖను పరిశీలించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGTDC Official Online Booking Portal (Haritha Resorts & Package Tours)', te: 'TGTDC అధికారిక బుకింగ్ పోర్టల్ (హరిత రిసార్టులు & ప్యాకేజీ టూర్లు)' },
      url: 'https://www.tgtdc.in/',
      verify: { en: 'Book official Telangana Tourism Haritha Hotels, AC weekend temple/city buses, and boating directly at government tariffs.', te: 'అధికారిక ప్రభుత్వ ధరలకు హరిత హోటళ్లు, AC టూర్ బస్సులు & బోటింగ్ నేరుగా బుక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Tourism Department — Official Destinations & Heritage Portal', te: 'తెలంగాణ పర్యాటక శాఖ — అధికారిక ప్రదేశాలు & హెరిటేజ్ పోర్టల్' },
      url: 'https://www.tourism.telangana.gov.in/',
      verify: { en: 'Explore verified Telangana heritage sites, eco-tourism circuits, festival calendars, and 1800-425-46464 helpline info.', te: 'తెలంగాణ పర్యాటక ప్రదేశాలు, హెరిటేజ్ సర్క్యూట్లు & 1800-425-46464 వివరాలను చూడండి.' }
    }
  ],
  'artist-id-pension-culture': [
    {
      type: 'act',
      title: { en: 'Telangana Youth Advancement, Tourism & Culture Dept. G.O.s (Language & Culture)', te: 'తెలంగాణ యువజన, పర్యాటక & సాంస్కృతిక శాఖ G.O.లు (భాషా సాంస్కృతిక శాఖ)' },
      citation: { en: 'Telangana YAT&C Dept. Artist Welfare, ID Card & Senior Artist Pension G.O.s', te: 'తెలంగాణ YAT&C శాఖ కళాకారుల గుర్తింపు, గ్రాంట్లు & పెన్షన్ G.O.లు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Search Telangana GOIR under YAT&C Department for official Government Orders on Artist ID cards, cultural grants, and Senior Artist Pension.', te: 'కళాకారుల ID కార్డులు, సాంస్కృతిక గ్రాంట్లు & వృద్ధ కళాకారుల పెన్షన్ G.O.ల కోసం GOIR లో YAT&C శాఖను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Language & Culture (Artist ID, Pension & Venues)', te: 'తెలంగాణ భాషా సాంస్కృతిక శాఖ (కళాకారుల ID, పెన్షన్ & రవీంద్రభారతి)' },
      url: 'https://www.tgdtculture.com',
      verify: { en: 'Official portal for Telangana Artist ID registration, cultural troupe empanelment, Ravindra Bharathi booking, and Senior Artist Pension notices.', te: 'కళాకారుల ID నమోదు, బృందాల ఎంప్యానెల్‌మెంట్, రవీంద్రభారతి బుకింగ్ & పెన్షన్ నోటిఫికేషన్ల అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Tourism & Culture Portal (State Festivals & Events)', te: 'తెలంగాణ పర్యాటక & సాంస్కృతిక పోర్టల్ (రాష్ట్ర ఉత్సవాలు)' },
      url: 'https://www.tourism.telangana.gov.in/',
      verify: { en: 'View Telangana’s official Bathukamma, Bonalu, Sammakka Saralamma, and state cultural festival calendar.', te: 'తెలంగాణ అధికారిక బతుకమ్మ, బోనాలు & రాష్ట్ర సాంస్కృతిక ఉత్సవాల క్యాలెండర్ చూడండి.' }
    }
  ],
  'cooperative-macs-society-registration': [
    {
      type: 'act',
      title: { en: 'Telangana Mutually Aided Co-operative Societies (MACS) Act, 1995 & Co-operative Societies Act, 1964', te: 'తెలంగాణ పరస్పర సహాయ సహకార సంఘాల (MACS) చట్టం, 1995 & సహకార చట్టం, 1964' },
      citation: { en: 'Telangana Act No. 30 of 1995 (60-Day SLA) & Act No. 7 of 1964', te: 'తెలంగాణ చట్టం నం. 30/1995 (60 రోజుల గడువు) & చట్టం నం. 7/1964' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Mutually+Aided+Co-operative+Societies+Act+1995',
      verify: { en: 'Read the Telangana MACS Act, 1995 governing 10-member promoter requirements, 60-day deemed registration, bye-laws, and member autonomy.', te: '10 మంది ప్రమోటర్లు, 60 రోజుల రిజిస్ట్రేషన్ గడువు, బై-లాస్ & స్వయం ప్రతిపత్తికి సంబంధించిన MACS చట్టం 1995 చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Agriculture & Cooperation Department', te: 'తెలంగాణ వ్యవసాయ & సహకార శాఖ' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Official umbrella portal for Telangana Agriculture & Cooperation schemes, PACS, and farmer cooperative institutions.', te: 'తెలంగాణ వ్యవసాయ & సహకార శాఖ పథకాలు, PACS & రైతు సహకార సంఘాల అధికారిక పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Citizen & Departmental Application Forms', te: 'TG మీసేవ — అధికారిక దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Access official Telangana society/departmental forms and fee guidelines.', te: 'తెలంగాణ సొసైటీ & శాఖల అధికారిక దరఖాస్తు ఫారాలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana e-Panchayat Portal (Rural Local Bodies & Cooperatives)', te: 'తెలంగాణ ఇ-పంచాయతీ పోర్టల్ (గ్రామీణ సంస్థలు)' },
      url: 'https://epanchayat.telangana.gov.in',
      verify: { en: 'Reference rural local body directories and village-level institutional coordination.', te: 'గ్రామీణ స్థానిక సంస్థలు & సహకార సమన్వయ వివరాల కోసం చూడండి.' }
    }
  ]
};
