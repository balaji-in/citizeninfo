// Combined Master Guide Catalog — 162 Atomic Single-Requirement Bilingual (EN + TE) Guides
// Modeled 3 levels deep on Citizens Information Ireland (Category -> Subcategory -> Atomic Leaf Page)

import { EXTENDED_GUIDES } from './guides-extended.js?v=34';
import { TRANSPORT_GUIDES } from './guides-transport.js?v=34';
import { SAFETY_CERT_GUIDES } from './guides-safety-certs.js?v=34';
import { UTILITY_AGRI_GUIDES } from './guides-utilities-agri.js?v=34';
import { HOUSING_BIZ_GUIDES } from './guides-housing-biz.js?v=34';
import { EDU_WELFARE_LABOUR_GUIDES } from './guides-edu-welfare-labour.js?v=34';
import { CIVIC_MISSING_GUIDES } from './guides-civic-missing.js?v=34';
import { AGRI_JUSTICE_MISSING_GUIDES } from './guides-agri-justice-missing.js?v=34';

import { ATOMIC_TRANSPORT_GUIDES } from './atomic-transport.js?v=34';
import { ATOMIC_CERTS_GUIDES } from './atomic-certs.js?v=34';
import { ATOMIC_LAND_AGRI_GUIDES } from './atomic-land-agri.js?v=34';
import { ATOMIC_HOUSING_BIZ_GUIDES } from './atomic-housing-biz.js?v=34';
import { ATOMIC_EHW_GUIDES } from './atomic-edu-health-welfare.js?v=34';
import { ATOMIC_UEFC_GUIDES } from './atomic-util-emp-fam-cons.js?v=34';
import { ATOMIC_JEG_GUIDES } from './atomic-justice-env-gov.js?v=34';
import { DEPT_NEW_GUIDES, EXISTING_GUIDE_UPGRADES } from './dept-catalog-compiled.js?v=34';

const CORE_GUIDES = [
  {
    id: 'gruha-jyothi',
    category: 'social-welfare',
    subcategoryId: 'six-guarantees',
    subcategory: { en: 'Gruha Jyothi & Mahalakshmi Guarantees', te: 'గృహ జ్యోతి & మహాలక్ష్మి గ్యారెంటీలు' },
    deptId: 'energy',
    officeType: 'praja-palana',
    checklistId: 'gruha-jyothi-lpg',
    lastEdited: '23 December 2026',
    title: { en: 'Gruha Jyothi: 200 Units Free Electricity', te: 'గృహ జ్యోతి: 200 యూనిట్ల ఉచిత విద్యుత్' },
    summary: {
      en: 'Eligible Telangana households with a White Ration Card receive a ₹0 monthly electricity bill when domestic consumption stays at or below 200 units.',
      te: 'తెల్ల రేషన్ కార్డు ఉన్న అర్హులైన తెలంగాణ కుటుంబాలు నెలకు 200 యూనిట్ల లోపు విద్యుత్ వాడితే ₹0 (జీరో) బిల్లు పొందుతాయి.'
    },
    facts: {
      en: [
        { label: 'Benefit', value: '₹0 bill up to 200 units/month' },
        { label: 'Who Qualifies', value: 'Telangana White Ration Card holders' },
        { label: 'Utilities', value: 'TGSPDCL & TGNPDCL' },
        { label: 'Helpline', value: '1912 (24×7)' }
      ],
      te: [
        { label: 'ప్రయోజనం', value: 'నెలకు 200 యూనిట్ల వరకు ₹0 బిల్లు' },
        { label: 'అర్హత', value: 'తెలంగాణ తెల్ల రేషన్ కార్డుదారులు' },
        { label: 'విద్యుత్ సంస్థలు', value: 'TGSPDCL & TGNPDCL' },
        { label: 'హెల్ప్‌లైన్', value: '1912 (24×7)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Monthly Usage Slab', 'Gruha Jyothi Benefit', 'Billing Rule'], te: ['నెలవారీ వినియోగ శ్లాబ్', 'గృహ జ్యోతి ప్రయోజనం', 'బిల్లింగ్ నియమం'] },
      rows: {
        en: [
          ['0 – 200 units/month (Eligible LT-I)', '₹0 Monthly Electricity Bill', 'Full energy & fixed charges subsidized by State Govt'],
          ['Above 200 units/month', 'No subsidy for that month', 'Standard TGSPDCL / TGNPDCL domestic tariff applies'],
          ['Tenants with White Ration Card', '₹0 up to 200 units/month', 'Link tenant FSC & Aadhaar to rented home’s USC meter'],
          ['Multiple Meters / One FSC', '1 Domestic Meter Only', 'Only one domestic USC per White Ration Card qualifies']
        ],
        te: [
          ['0 – 200 యూనిట్లు/నెల (అర్హులైన LT-I)', 'నెలవారీ విద్యుత్ బిల్లు ₹0', 'పూర్తి యూనిట్ & ఫిక్స్‌డ్ ఛార్జీలు రాష్ట్ర ప్రభుత్వం భరిస్తుంది'],
          ['200 యూనిట్ల కంటే ఎక్కువ', 'ఆ నెలకు సబ్సిడీ వర్తించదు', 'సాధారణ TGSPDCL / TGNPDCL గృహ టారిఫ్ వర్తిస్తుంది'],
          ['తెల్ల రేషన్ కార్డు ఉన్న అద్దెదారులు', '200 యూనిట్ల వరకు ₹0 బిల్లు', 'అద్దె ఇంటి USC నంబర్‌కు FSC & ఆధార్ లింక్ చేయాలి'],
          ['ఒకే కార్డుపై బహుళ మీటర్లు', 'ఒకే గృహ మీటర్‌కు వర్తింపు', 'ఒక తెల్ల రేషన్ కార్డుకు ఒకే USC మీటర్‌కు ప్రయోజనం']
        ]
      }
    },
    eligibility: {
      en: [
        'Residency & Ration Card: Permanent resident of Telangana holding a valid White Ration Card (Food Security Card).',
        'Domestic Meter Category: Active domestic electricity connection (LT-I category) under TGSPDCL or TGNPDCL.',
        '200-Unit Monthly Ceiling: Monthly usage must stay at or below 200 units; exceeding 200 units triggers normal billing for that month only.',
        'Tenant Eligibility: Tenants qualify by linking their own White Ration Card and Aadhaar to their rented home’s 9-digit USC number (one meter per card).'
      ],
      te: [
        'నివాసం & రేషన్ కార్డు: తెలంగాణ శాశ్వత నివాసి అయి ఉండి చెల్లుబాటు అయ్యే తెల్ల రేషన్ కార్డు (FSC) కలిగి ఉండాలి.',
        'గృహ విద్యుత్ మీటర్: TGSPDCL లేదా TGNPDCL కింద గృహ వినియోగ (LT-I) కనెక్షన్ అయి ఉండాలి.',
        '200 యూనిట్ల పరిమితి: నెలవారీ వినియోగం 200 యూనిట్ల లోపు ఉండాలి; 200 దాటితే ఆ నెలకు సాధారణ బిల్లు వర్తిస్తుంది.',
        'అద్దెదారుల అర్హత: అద్దె ఇంట్లో ఉండేవారు తమ రేషన్ కార్డు & ఆధార్‌ను ఆ మీటర్ USC నంబర్‌కు లింక్ చేసి ప్రయోజనం పొందవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Keep your White Ration Card, Aadhaar card, and latest electricity bill (showing your 9-digit USC Number) ready.',
        'Check your Praja Palana status online at prajapalana.telangana.gov.in/Applicationstatus.',
        'If not yet enrolled or if details have a typo, visit your Mandal Parishad (MPDO) Office or Municipal / GHMC Praja Palana Seva Kendra to link your USC, Aadhaar, and FSC.',
        'Verify on your next monthly spot-billing receipt that the “Gruha Jyothi Zero Bill” subsidy adjustment is printed.'
      ],
      te: [
        'మీ తెల్ల రేషన్ కార్డు, ఆధార్ కార్డు & 9 అంకెల USC నంబర్ ఉన్న తాజా విద్యుత్ బిల్లును సిద్ధం చేసుకోండి.',
        'prajapalana.telangana.gov.in/Applicationstatus లో మీ ప్రజా పాలన దరఖాస్తు స్థితిని తనిఖీ చేయండి.',
        'ఇంకా నమోదు కాకపోతే లేదా తప్పులు ఉంటే సమీప MPDO లేదా మున్సిపల్ / GHMC ప్రజా పాలన సేవా కేంద్రంలో USC, ఆధార్ & FSC లింక్ చేయించండి.',
        'తదుపరి నెల బిల్లులో “గృహ జ్యోతి జీరో బిల్లు” సబ్సిడీ చూపిస్తుందో లేదో సరిచూసుకోండి.'
      ]
    },
    tips: {
      en: 'If your bill did not become ₹0 even under 200 units, check for a digit mismatch in your Aadhaar or USC number at your local Praja Palana Seva Kendra or DISCOM Customer Service Centre.',
      te: '200 యూనిట్ల లోపు వాడినా జీరో బిల్లు రాకపోతే ఆధార్ లేదా USC నంబర్ తప్పుగా నమోదై ఉండవచ్చు—సమీప ప్రజా పాలన కౌంటర్‌లో సవరించుకోండి.'
    },
    officialLinks: [
      { label: 'Praja Palana Application Status', url: 'https://prajapalana.telangana.gov.in/Applicationstatus' },
      { label: 'TGSPDCL Online Bill Pay (Southern Power)', url: 'https://tgsouthernpower.org/pay-your-bill' },
      { label: 'TGNPDCL Online Bill Pay (Northern Power)', url: 'https://tgnpdcl.com/Menu/OnlinePayBIll' }
    ],
    related: ['mahalakshmi-lpg', 'white-ration-card', 'electricity-connections', 'tenant-rights-renting']
  },
  {
    id: 'white-ration-card',
    category: 'social-welfare',
    subcategoryId: 'food-security',
    subcategory: { en: 'White Ration Card (Food Security Card)', te: 'తెల్ల రేషన్ కార్డు (ఫుడ్ సెక్యూరిటీ కార్డు)' },
    deptId: 'civil-supplies',
    officeType: 'praja-palana',
    checklistId: 'ration-card',
    lastEdited: '23 December 2026',
    title: { en: 'White Ration Card (Food Security Card — FSC) & ONORC', te: 'తెల్ల రేషన్ కార్డు (ఫుడ్ సెక్యూరిటీ కార్డు) & ONORC' },
    summary: {
      en: 'How to apply for a new Food Security Card, add family members, draw 6 kg/person free fine rice anywhere via ONORC, and report Fair Price Shop complaints.',
      te: 'కొత్త తెల్ల రేషన్ కార్డు దరఖాస్తు, సభ్యుల చేర్పు, నెలకు 6 కిలోల ఉచిత సన్న బియ్యం మరియు రేషన్ దుకాణ ఫిర్యాదుల పూర్తి వివరాలు.'
    },
    facts: {
      en: [
        { label: 'Entitlement', value: '6 kg free fine rice/person/month' },
        { label: 'Income Limit', value: '₹1.5L (Rural) / ₹2L (Urban)' },
        { label: 'PDS Helpline', value: '1967 (Toll-Free)' },
        { label: 'Direct Search', value: 'EPDS FSC Search Portal' }
      ],
      te: [
        { label: 'నెలవారీ రేషన్', value: 'ఒక్కొక్కరికి 6 కిలోల ఉచిత సన్న బియ్యం' },
        { label: 'ఆదాయ పరిమితి', value: '₹1.5L (గ్రామీణ) / ₹2L (పట్టణ)' },
        { label: 'PDS హెల్ప్‌లైన్', value: '1967 (టోల్-ఫ్రీ)' },
        { label: 'పోర్టల్', value: 'EPDS FSC సెర్చ్' }
      ]
    },
    ratesTable: {
      headers: { en: ['Card / Criteria', 'Entitlement / Limit', 'Key Rule'], te: ['కార్డు / ప్రమాణం', 'ప్రయోజనం / పరిమితి', 'ముఖ్య నియమం'] },
      rows: {
        en: [
          ['Food Security Card (FSC / White)', '6 kg free fine rice / member / month', 'No upper cap on number of verified family members'],
          ['Antyodaya Anna Yojana (AAY)', '35 kg free fine rice / family / month', 'Poorest-of-the-poor households'],
          ['Income & Land Limit (Rural)', '≤ ₹1.5 Lakh/yr · ≤ 3.5 ac wet / 7.5 ac dry', 'Excludes 4-wheeler owners & income tax payers'],
          ['Income Limit (Urban)', '≤ ₹2.0 Lakh/yr', 'Verified by Civil Supplies & Revenue officers'],
          ['ONORC Portability', 'Any Fair Price Shop in India', 'Biometric Aadhaar eKYC required per member']
        ],
        te: [
          ['ఫుడ్ సెక్యూరిటీ కార్డు (తెల్ల కార్డు)', 'సభ్యుడికి నెలకు 6 కిలోల ఉచిత సన్న బియ్యం', 'కుటుంబ సభ్యుల సంఖ్యపై పరిమితి లేదు'],
          ['అంత్యోదయ అన్న యోజన (AAY)', 'కుటుంబానికి నెలకు 35 కిలోల ఉచిత సన్న బియ్యం', 'అత్యంత నిరుపేద కుటుంబాలకు'],
          ['గ్రామీణ ఆదాయ & భూమి పరిమితి', '≤ ₹1.5 లక్షలు/సం · ≤ 3.5 ఎ. మాగాణి / 7.5 ఎ. మెట్ట', 'ఫోర్-వీలర్ & ఆదాయపు పన్ను చెల్లింపుదారులు అనర్హులు'],
          ['పట్టణ ఆదాయ పరిమితి', '≤ ₹2.0 లక్షలు/సం', 'సివిల్ సప్లైస్ & రెవెన్యూ అధికారుల పరిశీలన'],
          ['ONORC పోర్టబిలిటీ', 'దేశంలో ఏ రేషన్ దుకాణంలోనైనా', 'ప్రతి సభ్యుడి ఆధార్ బయోమెట్రిక్ eKYC తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'Income & Residency: Permanent Telangana resident family within BPL limits (₹1.5 Lakh rural / ₹2 Lakh urban) without an active ration card in another state.',
        'Land & Asset Limits: Rural families must hold ≤3.5 acres wet land or ≤7.5 acres dry land; government employees, income-tax payers, and four-wheeler owners are generally excluded.',
        'Welfare Gateway: A single active White Ration Card automatically unlocks Rajiv Aarogyasri (₹10L), Gruha Jyothi, Mahalakshmi ₹500 LPG, and Indiramma Indlu.'
      ],
      te: [
        'ఆదాయం & నివాసం: మరో రాష్ట్రంలో కార్డు లేని BPL ఆదాయ పరిమితిలోని (గ్రామీణ ₹1.5L / పట్టణ ₹2L) తెలంగాణ కుటుంబాలు అర్హులు.',
        'భూమి & ఆస్తి పరిమితి: గ్రామాల్లో ≤3.5 ఎకరాల మాగాణి లేదా ≤7.5 ఎకరాల మెట్ట భూమి ఉండాలి; ఆదాయపు పన్ను చెల్లింపుదారులు & ఫోర్-వీలర్ యజమానులు అనర్హులు.',
        'సంక్షేమ పథకాల ఆధారం: తెల్ల రేషన్ కార్డు ద్వారా రాజీవ్ ఆరోగ్యశ్రీ, గృహ జ్యోతి, ₹500 గ్యాస్ & ఇందిరమ్మ ఇళ్లకు నేరుగా అర్హత లభిస్తుంది.'
      ]
    },
    steps: {
      en: [
        'Keep Aadhaar cards of all family members, Telangana address proof, and family income details ready.',
        'Apply for a new FSC or member addition/deletion at your nearest MeeSeva centre or MPDO / Municipal Praja Palana Seva Kendra.',
        'Track approval directly on EPDS FSC Search using your FSC number or MeeSeva Application ID.',
        'Complete Aadhaar biometric eKYC for every member at any Fair Price Shop so you can draw 6 kg/person free fine rice anywhere via ONORC.'
      ],
      te: [
        'కుటుంబ సభ్యులందరి ఆధార్ కార్డులు, చిరునామా ఆధారం & ఆదాయ వివరాలు సిద్ధం చేసుకోండి.',
        'కొత్త కార్డు లేదా సభ్యుల చేర్పు/తొలగింపు కోసం సమీప మీసేవ లేదా MPDO / మున్సిపల్ ప్రజా పాలన సేవా కేంద్రంలో దరఖాస్తు చేయండి.',
        'EPDS FSC Search పోర్టల్‌లో మీ FSC నంబర్ లేదా మీసేవ ID తో స్థితిని తనిఖీ చేయండి.',
        'ఏ రేషన్ దుకాణంలోనైనా ఆధార్ బయోమెట్రిక్ eKYC పూర్తి చేసి ONORC ద్వారా దేశంలో ఎక్కడి నుండైనా సన్న బియ్యం తీసుకోండి.'
      ]
    },
    tips: {
      en: 'Always verify your printed e-PoS receipt at the ration shop. Report shop closure, denial, or short-weighing immediately to 1967 or civilsupplies.telangana.gov.in.',
      te: 'రేషన్ దుకాణంలో e-PoS రసీదు తప్పక తీసుకోండి. తూకం మోసం లేదా దుకాణం మూసివేతపై వెంటనే 1967కు ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana EPDS — Direct FSC Status Search', url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch' },
      { label: 'TG MeeSeva Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'PDS Online Grievance Portal (1967)', url: 'https://civilsupplies.telangana.gov.in' }
    ],
    related: ['gruha-jyothi', 'mahalakshmi-lpg', 'rajiv-aarogyasri']
  },
  {
    id: 'cheyutha-pension',
    category: 'social-welfare',
    subcategoryId: 'pensions-seniors',
    subcategory: { en: 'Cheyutha Pensions, SADAREM & Senior Rights', te: 'చేయూత పెన్షన్లు, సదరం & వృద్ధుల హక్కులు' },
    deptId: 'wcdsc',
    officeType: 'praja-palana',
    checklistId: 'cheyutha-pension',
    lastEdited: '23 December 2026',
    title: { en: 'Cheyutha Social Security Pensions (Old Age, Widow, Single Women & Artisans)', te: 'చేయూత సామాజిక భద్రత పెన్షన్లు (వృద్ధాప్య, వితంతు, ఒంటరి మహిళలు & కార్మికులు)' },
    summary: {
      en: 'Monthly ₹2,016 social security pensions for Telangana BPL senior citizens (57+), widows, single women, weavers, toddy tappers, beedi workers, and dialysis/filaria patients.',
      te: 'తెలంగాణ BPL వృద్ధులు (57+), వితంతువులు, ఒంటరి మహిళలు, చేనేత, గీత, బీడీ కార్మికులు & డయాలసిస్ రోగులకు నెలవారీ ₹2,016 చేయూత పెన్షన్.'
    },
    facts: {
      en: [
        { label: 'Monthly Pension', value: '₹2,016 (Standard) · ₹4,016 (PwD)' },
        { label: 'Old Age Limit', value: '57 years and above' },
        { label: 'Disability Rule', value: 'SADAREM ≥ 40% + UDID Card' },
        { label: 'Grievance Channel', value: 'MPDO / Monday Praja Vani' }
      ],
      te: [
        { label: 'నెలవారీ పెన్షన్', value: '₹2,016 (సాధారణ) · ₹4,016 (దివ్యాంగ)' },
        { label: 'వృద్ధాప్య పరిమితి', value: '57 ఏళ్లు & పైబడిన వారు' },
        { label: 'దివ్యాంగ అర్హత', value: 'సదరం ≥ 40% + UDID కార్డు' },
        { label: 'ఫిర్యాదు వేదిక', value: 'MPDO / సోమవారం ప్రజా వాణి' }
      ]
    },
    ratesTable: {
      headers: { en: ['Pension Category', 'Monthly Amount', 'Key Age / Proof Rule'], te: ['పెన్షన్ విభాగం', 'నెలవారీ మొత్తం', 'వయస్సు / ఆధార నియమం'] },
      rows: {
        en: [
          ['Old Age Pension', '₹2,016 / month', 'Age 57+ years · White Ration Card / BPL'],
          ['Persons with Disability (PwD)', '₹4,016 / month', 'No age limit · SADAREM ≥ 40% disability'],
          ['Widow & Single Women Pension', '₹2,016 / month', 'Widows (18+) · Unmarried/abandoned single women (30+ rural / 35+ urban)'],
          ['Weavers, Toddy Tappers & Beedi Workers', '₹2,016 / month', 'Age 50+ (Weavers/Tappers) · Active PF/EPF or co-op proof'],
          ['Dialysis, Filaria & ART (HIV) Patients', '₹2,016 / month', 'Government hospital medical certification required']
        ],
        te: [
          ['వృద్ధాప్య పెన్షన్', 'నెలకు ₹2,016', '57+ ఏళ్లు · తెల్ల రేషన్ కార్డు / BPL'],
          ['దివ్యాంగుల పెన్షన్ (PwD)', 'నెలకు ₹4,016', 'వయస్సు పరిమితి లేదు · సదరం ≥ 40% వైకల్యం'],
          ['వితంతు & ఒంటరి మహిళల పెన్షన్', 'నెలకు ₹2,016', 'వితంతువులు (18+) · ఒంటరి మహిళలు (గ్రామీణ 30+ / పట్టణ 35+)'],
          ['చేనేత, గీత & బీడీ కార్మికులు', 'నెలకు ₹2,016', '50+ ఏళ్లు (చేనేత/గీత) · PF లేదా సహకార సంఘ ధృవీకరణ'],
          ['డయాలసిస్, ఫైలేరియా & ART (HIV) రోగులు', 'నెలకు ₹2,016', 'ప్రభుత్వ ఆసుపత్రి వైద్య ధృవీకరణ తప్పనిసరి']
        ]
      }
    },
    eligibility: {
      en: [
        'BPL Household Rule: Applicant must be a Telangana resident from a BPL / White Ration Card family within ₹1.5 Lakh (rural) or ₹2 Lakh (urban) annual income.',
        'One Pension Per Family Rule: Normally one pension is sanctioned per household, except Persons with Disability (PwD) who qualify independently.',
        'Category Proofs: Old Age (57+), Widows (death certificate), Single Women (marital/separation certificate), Artisans (cooperative/EPF ID), and Dialysis/Filaria patients (govt medical certificate).'
      ],
      te: [
        'BPL కుటుంబ నియమం: దరఖాస్తుదారు తెలంగాణ నివాసి అయి ఉండి BPL / తెల్ల రేషన్ కార్డు (గ్రామీణ ₹1.5L / పట్టణ ₹2L లోపు ఆదాయం) కలిగి ఉండాలి.',
        'కుటుంబానికి ఒకే పెన్షన్: సాధారణంగా కుటుంబానికి ఒక పెన్షన్ ఇస్తారు; అయితే దివ్యాంగులకు (PwD) ప్రత్యేకంగా అర్హత ఉంటుంది.',
        'విభాగ ఆధారాలు: వృద్ధాప్యం (57+), వితంతు (మరణ పత్రం), ఒంటరి మహిళలు, చేనేత/గీత/బీడీ కార్మికులు & డయాలసిస్ రోగులు తగిన ధృవీకరణ జత చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Gather Aadhaar, White Ration Card (FSC), NPCI-seeded bank or post-office passbook, and your category proof (age, death certificate, SADAREM ID, or medical certificate).',
        'Submit your application at your Gram Panchayat Secretary / MPDO Office (rural) or Municipal / GHMC Circle Praja Palana Seva Kendra (urban).',
        'Track approval and monthly disbursement on the Cheyutha SSP Beneficiary Search portal using your Pension ID or Aadhaar.',
        'If your pension stops due to bank or biometric eKYC errors, submit a rectification request at your MPDO office or Monday Praja Vani.'
      ],
      te: [
        'ఆధార్, తెల్ల రేషన్ కార్డు (FSC), NPCI లింక్ అయిన బ్యాంకు/పోస్టాఫీసు పాస్‌బుక్ & విభాగ ధృవీకరణ పత్రం సిద్ధం చేసుకోండి.',
        'గ్రామాల్లో పంచాయతీ కార్యదర్శి / MPDO కార్యాలయంలో, పట్టణాల్లో మున్సిపల్ / GHMC ప్రజా పాలన సేవా కేంద్రంలో దరఖాస్తు చేయండి.',
        'చేయూత SSP బెనిఫిషియరీ సెర్చ్ పోర్టల్‌లో మీ పెన్షన్ ID తో మంజూరు & నెలవారీ జమ స్థితిని తనిఖీ చేయండి.',
        'బ్యాంకు లేదా eKYC లోపాలతో పెన్షన్ ఆగిపోతే MPDO కార్యాలయంలో లేదా సోమవారం ప్రజా వాణిలో సవరణ కోరండి.'
      ]
    },
    tips: {
      en: 'Keep your bank account Aadhaar-NPCI seeded and avoid long account inactivity—most sudden Cheyutha pension holds happen due to dormant bank accounts or Aadhaar name mismatches.',
      te: 'మీ బ్యాంకు ఖాతా ఆధార్-NPCI సీడింగ్ మరియు యాక్టివ్‌గా ఉండేలా చూసుకోండి—చాలా పెన్షన్ ఆటంకాలకు డార్మంట్ ఖాతాలు లేదా పేరు తేడాలే కారణం.'
    },
    officialLinks: [
      { label: 'Cheyutha / Social Security Pensions Search', url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx' },
      { label: 'SADAREM Telangana Disability Portal', url: 'https://sadarem.telangana.gov.in' }
    ],
    related: ['senior-citizen-maintenance-tribunal', 'sadarem-disability-certificate', 'white-ration-card', 'praja-vani-grievance']
  },
  {
    id: 'rajiv-aarogyasri',
    category: 'health',
    subcategoryId: 'cashless-hospitals',
    subcategory: { en: 'Cashless Care, Clinics & Emergency Ambulances', te: 'నగదు రహిత వైద్యం, దవాఖానాలు & అంబులెన్స్' },
    deptId: 'health',
    officeType: 'hospital',
    checklistId: 'aarogyasri',
    lastEdited: '23 December 2026',
    title: { en: 'Rajiv Aarogyasri: ₹10 Lakh Cashless Hospital Care', te: 'రాజీవ్ ఆరోగ్యశ్రీ: ₹10 లక్షల నగదు రహిత ఆసుపత్రి వైద్యం' },
    summary: {
      en: 'Cashless hospitalization up to ₹10 Lakh per family per year across 1,670+ surgical and medical procedures at empanelled network hospitals—auto-linked to your White Ration Card.',
      te: 'నెట్‌వర్క్ ఆసుపత్రుల్లో 1,670+ శస్త్రచికిత్సలు & వైద్య సేవలకు కుటుంబానికి ఏటా ₹10 లక్షల వరకు నగదు రహిత చికిత్స—తెల్ల రేషన్ కార్డుతో నేరుగా అర్హత.'
    },
    facts: {
      en: [
        { label: 'Cashless Cover', value: '₹10,00,000 / family / year' },
        { label: 'Procedures', value: '1,670+ surgeries & therapies' },
        { label: 'Auto-Eligibility', value: 'White Ration Card (no extra card)' },
        { label: 'Helpline', value: '104 · 040-23547107' }
      ],
      te: [
        { label: 'నగదు రహిత కవరేజ్', value: 'కుటుంబానికి ఏటా ₹10,00,000' },
        { label: 'చికిత్స ప్యాకేజీలు', value: '1,670+ శస్త్రచికిత్సలు & చికిత్సలు' },
        { label: 'అర్హత ఆధారం', value: 'తెల్ల రేషన్ కార్డు (ప్రత్యేక కార్డు అక్కర్లేదు)' },
        { label: 'హెల్ప్‌లైన్', value: '104 · 040-23547107' }
      ]
    },
    ratesTable: {
      headers: { en: ['Benefit Component', 'Coverage / Limit', 'Patient Cost'], te: ['ప్రయోజన అంశం', 'కవరేజ్ / పరిమితి', 'రోగి చెల్లింపు'] },
      rows: {
        en: [
          ['Annual Family Floater', 'Up to ₹10,00,000 / family / year', '₹0 (100% cashless)'],
          ['Covered Procedures', '1,670+ surgical & medical packages', '₹0 at empanelled govt & private hospitals'],
          ['In-Patient Stay & Food', 'Diagnostics, surgery, ICU, ward & meals', '₹0 (included in package)'],
          ['Follow-Up Medicines', 'Up to 1 year for specified surgeries', '₹0 for notified follow-up packages']
        ],
        te: [
          ['వార్షిక కుటుంబ కవరేజ్', 'కుటుంబానికి ఏటా ₹10,00,000 వరకు', '₹0 (100% నగదు రహితం)'],
          ['కవర్ అయ్యే చికిత్సలు', '1,670+ శస్త్రచికిత్సలు & వైద్య ప్యాకేజీలు', 'నెట్‌వర్క్ ప్రభుత్వ & ప్రైవేట్ ఆసుపత్రుల్లో ₹0'],
          ['ఆసుపత్రి వసతి & భోజనం', 'పరీక్షలు, ఆపరేషన్, ICU, వార్డు & భోజనం', '₹0 (ప్యాకేజీలో భాగం)'],
          ['ఫాలో-అప్ మందులు', 'నిర్దిష్ట శస్త్రచికిత్సలకు ఏడాది వరకు', 'నోటిఫై చేసిన ప్యాకేజీలకు ₹0']
        ]
      }
    },
    eligibility: {
      en: [
        'Automatic FSC Eligibility: Every Telangana White Ration Card (FSC) family is automatically covered for up to ₹10 Lakh/year—no separate enrolment or premium is required.',
        'Major Specialties Covered: Cancer (oncology), cardiac, kidney/dialysis, neurosurgery, orthopaedics, burns, polytrauma, and neonatal critical care across empanelled private and government hospitals.',
        'End-to-End Cashless Scope: Covers pre-hospital diagnostics, surgery, ICU, medicines, hospital food, and follow-up medicines for covered packages.'
      ],
      te: [
        'తెల్ల రేషన్ కార్డుతో ఆటోమేటిక్ అర్హత: తెల్ల రేషన్ కార్డు ఉన్న ప్రతి తెలంగాణ కుటుంబానికి ఏటా ₹10 లక్షల వరకు కవరేజ్—ప్రత్యేక నమోదు లేదా ప్రీమియం అవసరం లేదు.',
        'ప్రధాన వైద్య విభాగాలు: క్యాన్సర్, గుండె, కిడ్నీ/డయాలసిస్, న్యూరోసర్జరీ, ఆర్థోపెడిక్స్, కాలిన గాయాలు & ట్రామా చికిత్సలు కవర్ అవుతాయి.',
        'సంపూర్ణ నగదు రహిత సేవ: పరీక్షలు, ఆపరేషన్, ICU, మందులు, ఆసుపత్రి భోజనం & ఫాలో-అప్ మందులు ప్యాకేజీలో ఉంటాయి.'
      ]
    },
    steps: {
      en: [
        'Search empanelled network hospitals and covered procedures on Rajiv Aarogyasri ASRI 2.0 (rajivaarogyasri.telangana.gov.in/ASRI2.0/) or call 104.',
        'Report straight to the Aarogyamitra Help Desk at the hospital with your White Ration Card and patient Aadhaar BEFORE paying any private advance.',
        'The Aarogyamitra uploads clinical details for online pre-authorization; in life-threatening emergencies, stabilization must begin immediately.',
        'Collect your free discharge summary and follow-up medicine schedule—do not sign blank cash-consent forms.'
      ],
      te: [
        'rajivaarogyasri.telangana.gov.in/ASRI2.0/ లో లేదా 104కు కాల్ చేసి నెట్‌వర్క్ ఆసుపత్రి & ప్యాకేజీని నిర్ధారించుకోండి.',
        'ఆసుపత్రిలో ప్రైవేట్ అడ్వాన్స్ చెల్లించే ముందే తెల్ల రేషన్ కార్డు & ఆధార్‌తో ఆరోగ్యమిత్ర డెస్క్‌ను సంప్రదించండి.',
        'ఆరోగ్యమిత్ర ఆన్‌లైన్ ప్రీ-ఆథరైజేషన్ పంపుతారు; ప్రాణాపాయ అత్యవసర పరిస్థితుల్లో వెంటనే చికిత్స ప్రారంభించాలి.',
        'డిశ్చార్జ్ సమ్మరీ & ఫాలో-అప్ మందుల వివరాలు తీసుకోండి—ఖాళీ నగదు అంగీకార పత్రాలపై సంతకం చేయవద్దు.'
      ]
    },
    tips: {
      en: 'If an empanelled hospital demands unauthorized cash deposits for a covered Aarogyasri procedure, call 104 or the Trust control room (040-23547107) immediately.',
      te: 'నెట్‌వర్క్ ఆసుపత్రి అక్రమంగా డబ్బు అడిగితే వెంటనే 104 లేదా 040-23547107కు ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'Rajiv Aarogyasri ASRI 2.0 (Hospital & Procedure Search)', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' },
      { label: 'Telangana EPDS — Verify White Ration Card', url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch' }
    ],
    related: ['basti-dawakhanas-ambulances', 'white-ration-card', 'drug-quality-dca']
  },
  {
    id: 'bhu-bharati-land-records',
    category: 'land-agriculture',
    subcategoryId: 'land-records-survey',
    subcategory: { en: 'Bhu Bharati, IGRS Registration & Survey', te: 'భూ భారతి, IGRS రిజిస్ట్రేషన్ & సర్వే' },
    deptId: 'revenue',
    officeType: 'sub-registrar',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'Bhu Bharati: Agricultural Land Records, ROR-1B, Bhudhar & Appeals', te: 'భూ భారతి: వ్యవసాయ భూ రికార్డులు, ROR-1B, భూధార్ & అప్పీళ్లు' },
    summary: {
      en: 'Searching ROR-1B, Pahani, and Bhudhar parcel IDs under the Bhu Bharati Act 2025, filing clerical corrections or Part-B disputes, and exercising restored Tahsildar → RDO → Collector land appeals.',
      te: 'భూ భారతి చట్టం 2025 కింద ROR-1B, పహాణీ & భూధార్ తనిఖీ, భూ లోపాల సవరణ మరియు పునరుద్ధరించిన తహసీల్దార్ → RDO → కలెక్టర్ అప్పీల్ విధానం.'
    },
    facts: {
      en: [
        { label: 'Land Portal', value: 'bhubharati.telangana.gov.in' },
        { label: 'Appeal Hierarchy', value: 'Tahsildar → RDO → Collector' },
        { label: 'Parcel ID', value: 'Bhudhar (ULPIN-linked)' },
        { label: 'Toll-Free Helpline', value: '1800-599-4788' }
      ],
      te: [
        { label: 'భూమి పోర్టల్', value: 'bhubharati.telangana.gov.in' },
        { label: 'అప్పీల్ విధానం', value: 'తహసీల్దార్ → RDO → కలెక్టర్' },
        { label: 'భూమి గుర్తింపు', value: 'భూధార్ (ULPIN ఆధారిత)' },
        { label: 'హెల్ప్‌లైన్', value: '1800-599-4788' }
      ]
    },
    ratesTable: {
      headers: { en: ['Service / Record Action', 'Competent Authority', 'Fee / Statutory Timeline'], te: ['సేవ / రికార్డు చర్య', 'బాధ్యత గల అధికారి', 'ఫీజు / గడువు'] },
      rows: {
        en: [
          ['Online ROR-1B / Pahani / Sec 22A View', 'Bhu Bharati Portal (Self-Service)', '₹0 (Free instant online lookup)'],
          ['Certified ROR-1B / Pahani Extract', 'MeeSeva / Bhu Bharati', '₹62–₹80 official MeeSeva charge'],
          ['Clerical / Passbook Correction & Part-B', 'Tahsildar → RDO Appeal', 'First appeal to RDO within 30 days of order'],
          ['Second Appeal / Revision', 'District Collector / Land Tribunal', 'Statutory review under Bhu Bharati Act 2025'],
          ['Mutation & e-Pattadar Passbook', 'Tahsildar (Agricultural Land)', 'Linked to registered deed / Virasath succession']
        ],
        te: [
          ['ఆన్‌లైన్ ROR-1B / పహాణీ / 22-A తనిఖీ', 'భూ భారతి పోర్టల్ (స్వీయ సేవ)', '₹0 (ఉచిత ఆన్‌లైన్ తనిఖీ)'],
          ['సర్టిఫైడ్ ROR-1B / పహాణీ కాపీ', 'మీసేవ / భూ భారతి', '₹62–₹80 అధికారిక మీసేవ ఫీజు'],
          ['క్లెరికల్ / పాస్‌బుక్ సవరణ & పార్ట్-B', 'తహసీల్దార్ → RDO అప్పీల్', 'ఉత్తర్వు నుండి 30 రోజుల్లో RDO కు మొదటి అప్పీల్'],
          ['రెండవ అప్పీల్ / రివిజన్', 'జిల్లా కలెక్టర్ / ల్యాండ్ ట్రిబ్యునల్', 'భూ భారతి చట్టం 2025 ప్రకారం సమీక్ష'],
          ['మ్యుటేషన్ & ఇ-పట్టాదార్ పాస్‌బుక్', 'తహసీల్దార్ (వ్యవసాయ భూమి)', 'రిజిస్టర్డ్ డీడ్ / విరాసత్ వారసత్వం ఆధారంగా']
        ]
      }
    },
    eligibility: {
      en: [
        'Restored Two-Tier Appeals: The Telangana Bhu Bharati (Record of Rights in Land) Act, 2025 restores statutory appeals (Tahsildar → RDO → District Collector) for clerical errors, missing extents, and Part-B disputes.',
        'Bhudhar Parcel Identity: Each surveyed agricultural parcel is assigned a unique Bhudhar ID with village map linkages to prevent overlapping registrations.',
        'Free Public Verification: Any citizen can freely check ROR-1B ownership, Pahani cultivation records, and Section 22A Prohibited Properties before buying agricultural land.'
      ],
      te: [
        'పునరుద్ధరించిన అప్పీల్ హక్కు: తెలంగాణ భూ భారతి చట్టం 2025 ద్వారా క్లెరికల్ లోపాలు, విస్తీర్ణ తేడాలు & పార్ట్-B వివాదాలకు తహసీల్దార్ → RDO → కలెక్టర్ అప్పీల్ హక్కు లభిస్తుంది.',
        'భూధార్ గుర్తింపు: ప్రతి సర్వే చేసిన వ్యవసాయ భూమికి ప్రత్యేక భూధార్ ID కేటాయించి నకిలీ రిజిస్ట్రేషన్లను నివారిస్తారు.',
        'ఉచిత ఆన్‌లైన్ తనిఖీ: వ్యవసాయ భూమి కొనే ముందు ఎవరైనా ఉచితంగా ROR-1B, పహాణీ & సెక్షన్ 22-A నిషేధిత జాబితాను పరిశీలించవచ్చు.'
      ]
    },
    steps: {
      en: [
        'Open Bhu Bharati (bhubharati.telangana.gov.in/homePage?lang=en) and search by District, Mandal, Village, Survey Number, or Khata Number to inspect ROR-1B and Pahani.',
        'Cross-check the same survey number on the IGRS Section 22A Prohibited List and pull a free Encumbrance Certificate (EC) view before paying any advance.',
        'For clerical corrections, missing survey numbers, or Part-B disputes, file an online Bhu Bharati grievance or submit a written appeal to the Tahsildar / RDO with link documents.',
        'For agricultural inheritance transfer (Virasath) or boundary demarcation (F-Line), apply through Bhu Bharati / MeeSeva using your death certificate and family member proof.'
      ],
      te: [
        'bhubharati.telangana.gov.in లో జిల్లా, మండలం, గ్రామం & సర్వే/ఖాతా నంబర్ నమోదు చేసి ROR-1B & పహాణీని ఉచితంగా పరిశీలించండి.',
        'భూమి కొనే ముందు అదే సర్వే నంబర్‌ను IGRS సెక్షన్ 22-A నిషేధిత జాబితా & ఫ్రీ EC లో తప్పక సరిచూసుకోండి.',
        'రికార్డు లోపాలు, విస్తీర్ణ సవరణ లేదా పార్ట్-B వివాదాల కోసం లింక్ డాక్యుమెంట్లతో భూ భారతిలో లేదా తహసీల్దార్/RDO వద్ద అప్పీల్ దాఖలు చేయండి.',
        'వారసత్వ బదిలీ (విరాసత్) లేదా F-Line సరిహద్దు సర్వే కోసం మీసేవ / భూ భారతి ద్వారా దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Never buy land on the Section 22A Prohibited List (Endowment, Waqf, Assigned/POT, Govt) or inside a lake’s HYDRAA FTL/Buffer zone—no municipal tax receipt legalizes prohibited land.',
      te: 'సెక్షన్ 22-A నిషేధిత జాబితాలోని భూములు లేదా చెరువు FTL/బఫర్ జోన్‌లోని ప్లాట్లను ఎప్పుడూ కొనవద్దు.'
    },
    officialLinks: [
      { label: 'Bhu Bharati Telangana Portal', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
      { label: 'IGRS — Encumbrance Certificate (EC) Search', url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm' },
      { label: 'IGRS — Official Market Value Lookup', url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm' },
      { label: 'IGRS — Prohibited Properties (Sec 22A) Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' }
    ],
    related: ['igrs-sale-deed-registration', 'f-line-land-boundary-survey', 'nala-land-conversion', 'land-virasath-succession']
  },
  {
    id: 'indiramma-indlu',
    category: 'housing-property',
    subcategoryId: 'social-housing',
    subcategory: { en: 'Indiramma Indlu & Public Housing', te: 'ఇందిరమ్మ ఇళ్లు & ప్రభుత్వ గృహాలు' },
    deptId: 'housing',
    officeType: 'praja-palana',
    checklistId: 'indiramma-indlu',
    lastEdited: '23 December 2026',
    title: { en: 'Indiramma Indlu: ₹5 Lakh Housing Construction Grant', te: 'ఇందిరమ్మ ఇళ్లు: ₹5 లక్షల గృహ నిర్మాణ ఆర్థిక సహాయం' },
    summary: {
      en: '₹5 Lakh stage-wise DBT grant (up to ₹6 Lakh for SC/ST families) for eligible homeless Telangana BPL households to construct a pucca home on their own plot (L1) or allotted site (L2).',
      te: 'పక్కా ఇల్లు లేని నిరుపేద తెలంగాణ కుటుంబాలకు సొంత స్థలంలో (L1) లేదా కేటాయించిన స్థలంలో (L2) ఇల్లు కట్టుకోవడానికి 4 దశల్లో ₹5 లక్షల (SC/ST ₹6 లక్షలు) DBT సహాయం.'
    },
    facts: {
      en: [
        { label: 'Grant Amount', value: '₹5 Lakh (up to ₹6L SC/ST)' },
        { label: 'Disbursement', value: '4 geo-tagged DBT stages' },
        { label: 'Plinth Limit', value: '400 – 600 sq. ft. house area' },
        { label: 'Helpline', value: '1800-599-5991 (7 AM – 9 PM)' }
      ],
      te: [
        { label: 'ఆర్థిక సహాయం', value: '₹5 లక్షలు (SC/ST ₹6 లక్షలు)' },
        { label: 'విడుదల విధానం', value: '4 జియో-ట్యాగ్ DBT దశలు' },
        { label: 'విస్తీర్ణ పరిమితి', value: '400 – 600 చ.అడుగులు' },
        { label: 'హెల్ప్‌లైన్', value: '1800-599-5991' }
      ]
    },
    ratesTable: {
      headers: { en: ['Construction Milestone', 'Standard DBT Stage', 'Verification Rule'], te: ['నిర్మాణ దశ', 'DBT విడుదల మొత్తం', 'తనిఖీ నియమం'] },
      rows: {
        en: [
          ['Stage 1: Basement / Plinth Level', '₹1,00,000', 'Geo-tagged photo via Indiramma mobile app'],
          ['Stage 2: Wall / Lintel Level', '₹1,00,000', 'Panchayat / Municipal official inspection'],
          ['Stage 3: RCC Roof Slab Level', '₹2,00,000 (₹1.4L–₹2L slab)', 'Plinth area must stay within 400–600 sq. ft.'],
          ['Stage 4: House Completion', '₹1,00,000 (Balance up to ₹5L / ₹6L SC-ST)', 'Credited directly to woman beneficiary’s bank account']
        ],
        te: [
          ['దశ 1: పునాది / ప్లింత్ స్థాయి', '₹1,00,000', 'ఇందిరమ్మ మొబైల్ యాప్‌లో జియో-ట్యాగ్ ఫోటో'],
          ['దశ 2: గోడలు / లింటెల్ స్థాయి', '₹1,00,000', 'పంచాయతీ / మున్సిపల్ అధికారి తనిఖీ'],
          ['దశ 3: RCC స్లాబ్ స్థాయి', '₹2,00,000 (₹1.4L–₹2L శ్లాబ్)', 'నిర్మాణ విస్తీర్ణం 400–600 చ.అడుగుల్లో ఉండాలి'],
          ['దశ 4: నిర్మాణం పూర్తి', '₹1,00,000 (మిగిలిన మొత్తం ₹5L/₹6L వరకు)', 'మహిళా లబ్ధిదారు బ్యాంకు ఖాతాలో నేరుగా జమ']
        ]
      }
    },
    eligibility: {
      en: [
        'BPL & No Pucca House: Permanent Telangana BPL / White Ration Card household not already owning any pucca (RCC) house.',
        'Woman Beneficiary Priority: Sanctioned strictly in the name of the woman head of the household (with direct Aadhaar-seeded DBT payout).',
        'L1 & L2 Verification Lists: Gram Sabha and Municipal Ward Indiramma Committees classify eligible families into L1 (own residential plot) and L2 (landless, eligible for house-site allotment).',
        'House Size Rule: Total constructed plinth/slab area must stay within the prescribed 400–600 sq. ft. guidelines to receive all 4 stage payouts.'
      ],
      te: [
        'BPL & పక్కా ఇల్లు లేనివారు: పక్కా (RCC) ఇల్లు లేని తెలంగాణ శాశ్వత BPL / తెల్ల రేషన్ కార్డు కుటుంబాలు అర్హులు.',
        'మహిళా లబ్ధిదారు ప్రాధాన్యత: ఇల్లు కుటుంబ మహిళ పేరు మీద మంజూరు చేసి నేరుగా ఆమె బ్యాంకు ఖాతాలో DBT జమ చేస్తారు.',
        'L1 & L2 జాబితాలు: గ్రామ సభ / వార్డు ఇందిరమ్మ కమిటీలు L1 (సొంత స్థలం) & L2 (స్థలం లేనివారు) గా అర్హులను నిర్ధారిస్తాయి.',
        'విస్తీర్ణ నియమం: మొత్తం నిర్మాణం 400–600 చ.అడుగుల నిబంధనల్లో ఉంటేనే 4 దశల నిధులు విడుదల అవుతాయి.'
      ]
    },
    steps: {
      en: [
        'Check your application verification status on Indiramma Applicant Search (indirammaindlu.telangana.gov.in/applicantSearch) using your Praja Palana ID, Aadhaar, or mobile number.',
        'Attend your Gram Sabha or Municipal Ward Indiramma Committee verification with Aadhaar, White Ration Card, and plot title proof (if applying under L1).',
        'Once sanctioned, start construction within the 400–600 sq. ft. plinth rules and get each milestone geo-tagged by the designated officer for automatic DBT release.'
      ],
      te: [
        'indirammaindlu.telangana.gov.in/applicantSearch లో ప్రజా పాలన ID, ఆధార్ లేదా మొబైల్ నంబర్‌తో దరఖాస్తు స్థితిని తనిఖీ చేయండి.',
        'ఆధార్, తెల్ల రేషన్ కార్డు & స్థలం పత్రాలతో (L1 అయితే) గ్రామ సభ / వార్డు ఇందిరమ్మ కమిటీ పరిశీలనకు హాజరవ్వండి.',
        'మంజూరు ఉత్తర్వు వచ్చాక 400–600 చ.అడుగుల పరిమితిలో నిర్మాణం చేపట్టి ప్రతి దశలో జియో-ట్యాగింగ్ పూర్తి చేయించండి.'
      ]
    },
    tips: {
      en: 'Indiramma Indlu verification is 100% free. Report any bribe demand to 1800-599-5991, Indiramma Grievance Portal, or ACB (1064).',
      te: 'ఇందిరమ్మ ఇళ్ల మంజూరు పూర్తిగా ఉచితం. లంచం అడిగితే 1800-599-5991 లేదా ACB (1064) కు ఫిర్యాదు చేయండి.'
    },
    officialLinks: [
      { label: 'Indiramma Indlu — Applicant Status Search', url: 'https://indirammaindlu.telangana.gov.in/applicantSearch' },
      { label: 'Indiramma Indlu — Online Grievance Login', url: 'https://indirammaindlu.telangana.gov.in/grievenceLogin' }
    ],
    related: ['tghb-rajiv-swagruha-housing', 'white-ration-card', 'bhu-bharati-land-records', 'property-tax-ghmc']
  },
  {
    id: 'property-tax-ghmc',
    category: 'housing-property',
    subcategoryId: 'property-tax-permits-lrs',
    subcategory: { en: 'Property Tax, TG-bPASS Permits & LRS', te: 'ఆస్తి పన్ను, TG-bPASS అనుమతులు & LRS' },
    deptId: 'maud',
    officeType: 'praja-palana',
    checklistId: 'bhu-bharati',
    lastEdited: '23 December 2026',
    title: { en: 'Property Tax (GHMC & Telangana Municipalities / CDMA)', te: 'ఆస్తి పన్ను (GHMC & తెలంగాణ మున్సిపాలిటీలు / CDMA)' },
    summary: {
      en: 'How to pay GHMC (PTIN) or Telangana Municipal property tax online, claim the 5% April Early Bird rebate, download tax receipts, and complete Property Tax Mutation after buying a home.',
      te: 'GHMC (PTIN) లేదా ఇతర తెలంగాణ మున్సిపాలిటీల్లో ఆన్‌లైన్ ఆస్తి పన్ను చెల్లింపు, ఏప్రిల్‌లో 5% ఎర్లీ బర్డ్ రాయితీ, రసీదుల డౌన్‌లోడ్ & ఆస్తి కొనుగోలు తర్వాత మ్యుటేషన్.'
    },
    facts: {
      en: [
        { label: 'GHMC Direct Pay', value: 'onlinepayments.ghmc.gov.in (PTIN)' },
        { label: 'Other Towns (ULBs)', value: 'emunicipal.telangana.gov.in' },
        { label: 'Early Bird Rebate', value: '5% discount (April 1 – 30 window)' },
        { label: 'GHMC Helpline', value: '040-2111 1111 (24×7)' }
      ],
      te: [
        { label: 'GHMC నేరుగా చెల్లింపు', value: 'onlinepayments.ghmc.gov.in (PTIN)' },
        { label: 'ఇతర మున్సిపాలిటీలు', value: 'emunicipal.telangana.gov.in' },
        { label: 'ఎర్లీ బర్డ్ రాయితీ', value: '5% తగ్గింపు (ఏప్రిల్ 1 – 30)' },
        { label: 'GHMC హెల్ప్‌లైన్', value: '040-2111 1111 (24×7)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Payment Window / Action', 'Rebate / Penalty', 'Key Rule'], te: ['చెల్లింపు గడువు / సేవ', 'రాయితీ / జరిమానా', 'ముఖ్య నియమం'] },
      rows: {
        en: [
          ['Early Bird Window (April 1 – 30)', '5% Rebate on full current-year tax', 'No prior arrears; applies to GHMC & ULBs'],
          ['Regular Half-Yearly Due Dates', '0% Penalty (By July 31 & Oct 15/Jan 31)', 'Check exact ULB demand notice dates'],
          ['Late Payment Arrears', '2% simple interest per month', 'Charged automatically on overdue balance'],
          ['Unauthorized Construction Penalty', '25% – 100% additional tax penalty', 'Paying penalized tax does NOT regularize building'],
          ['Property Tax Mutation (Name Transfer)', '0.1% of market value (auto via IGRS)', 'Verify updated PTIN online within 15 days of sale deed']
        ],
        te: [
          ['ఎర్లీ బర్డ్ గడువు (ఏప్రిల్ 1 – 30)', 'ప్రస్తుత ఏడాది పన్నుపై 5% తగ్గింపు', 'పాత బకాయిలు లేకుండా పూర్తి పన్ను చెల్లిస్తే వర్తింపు'],
          ['సాధారణ అర్థ-వార్షిక గడువులు', '0% జరిమానా (జులై 31 & అక్టో 15/జన 31 లోపు)', 'మున్సిపల్ డిమాండ్ నోటీసు తేదీలు సరిచూసుకోండి'],
          ['ఆలస్యపు బకాయిలు', 'నెలకు 2% సాధారణ వడ్డీ', 'గడువు దాటిన బకాయిలపై ఆటోమేటిక్‌గా వర్తిస్తుంది'],
          ['అనధికార నిర్మాణ జరిమానా', '25% – 100% అదనపు పన్ను జరిమానా', 'జరిమానా కట్టినా అక్రమ నిర్మాణం చట్టబద్ధం కాదు'],
          ['ఆస్తి పన్ను మ్యుటేషన్ (పేరు మార్పు)', 'మార్కెట్ విలువలో 0.1% (IGRS ఆటో)', 'సేల్ డీడ్ తర్వాత 15 రోజుల్లో PTIN పేరు సరిచూసుకోండి']
        ]
      }
    },
    eligibility: {
      en: [
        'Mandatory Property Coverage: All residential, commercial, and vacant-land owners inside GHMC or Telangana Municipalities (CDMA) must pay annual Property Tax / Vacant Land Tax using their 10-digit PTIN or Assessment Number.',
        'Early Bird 5% Rebate: Paying the full current financial year’s property tax between April 1 and April 30 unlocks a 5% rebate; unpaid dues attract 2% interest per month.',
        'Automatic IGRS Mutation: After a Sale Deed is registered at an SRO, IGRS digitally pushes transfer data to GHMC/CDMA for automatic PTIN name transfer (verify within 15 days).'
      ],
      te: [
        'తప్పనిసరి ఆస్తి పన్ను: GHMC మరియు తెలంగాణ మున్సిపాలిటీల పరిధిలోని నివాస, వాణిజ్య & ఖాళీ స్థల యజమానులు PTIN ద్వారా వార్షిక ఆస్తి పన్ను చెల్లించాలి.',
        'ఎర్లీ బర్డ్ 5% రాయితీ: ఏప్రిల్ 1–30 మధ్య పూర్తి ఏడాది పన్ను చెల్లిస్తే 5% తగ్గింపు లభిస్తుంది; ఆలస్యమైతే నెలకు 2% వడ్డీ పడుతుంది.',
        'ఆటోమేటిక్ IGRS మ్యుటేషన్: SRO లో సేల్ డీడ్ రిజిస్ట్రేషన్ అయిన తర్వాత PTIN పేరు మార్పు డిజిటల్‌గా GHMC/CDMA కు వెళ్తుంది (15 రోజుల్లో తనిఖీ చేయండి).'
      ]
    },
    steps: {
      en: [
        'In Greater Hyderabad (GHMC): Open onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main, enter your 10-digit PTIN, check arrears or the 5% April rebate, and pay via UPI/NetBanking/T-Wallet.',
        'In Other Telangana Municipalities: Pay online via CDMA eMunicipal (emunicipal.telangana.gov.in) using your Assessment Number or Door Number.',
        'Download and save the digitally verified tax receipt immediately for loan, resale, or mutation records.',
        'For a new PTIN assessment or manual name-mutation fix: Apply via MeeSeva / MyGHMC / eMunicipal with your Registered Sale Deed, Link Document, and latest EC.'
      ],
      te: [
        'హైదరాబాద్‌లో (GHMC): onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main లో 10 అంకెల PTIN నమోదు చేసి UPI/నెట్‌బ్యాంకింగ్ ద్వారా పన్ను చెల్లించండి.',
        'ఇతర మున్సిపాలిటీల్లో: emunicipal.telangana.gov.in లో అసెస్‌మెంట్ లేదా డోర్ నంబర్‌తో ఆన్‌లైన్‌లో చెల్లించండి.',
        'రుణాలు, రీసేల్ లేదా మ్యుటేషన్ కోసం డిజిటల్ పన్ను రసీదును వెంటనే డౌన్‌లోడ్ చేసి భద్రపరచండి.',
        'కొత్త PTIN లేదా పేరు మార్పు సవరణ కోసం సేల్ డీడ్, లింక్ డాక్యుమెంట్ & EC తో మీసేవ / MyGHMC లో దరఖాస్తు చేయండి.'
      ]
    },
    tips: {
      en: 'Always verify that your flat/house PTIN shows the exact registered owner name and zero arrears before buying a resale property in Hyderabad or any Telangana municipality.',
      te: 'రీసేల్ ఇల్లు లేదా ఫ్లాట్ కొనే ముందు ఆస్తి పన్ను బకాయిలు సున్నాగా ఉన్నాయో లేదో PTIN ద్వారా తప్పక తనిఖీ చేయండి.'
    },
    officialLinks: [
      { label: 'GHMC Property Tax Payments & Online Receipts', url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main' },
      { label: 'CDMA / eMunicipal Telangana (Other Municipalities)', url: 'https://emunicipal.telangana.gov.in' }
    ],
    related: ['tgbpass-building-permits', 'lrs-layout-regularisation', 'igrs-property-deeds-wills']
  },
  {
    id: 'meeseva-certificates',
    category: 'certificates-identity',
    subcategoryId: 'revenue-certificates',
    subcategory: { en: 'Community (Caste), Income, EWS & MeeSeva', te: 'కుల, ఆదాయ, EWS & మీసేవ సేవలు' },
    deptId: 'itec',
    officeType: 'meeseva',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'MeeSeva (400+ Services), T-App Folio & Official ₹62 / ₹80 Fee Caps', te: 'మీసేవ (400+ సేవలు), T-App ఫోలియో & అధికారిక ₹62 / ₹80 ఫీజు పరిమితులు' },
    summary: {
      en: 'How Telangana’s MeeSeva Citizen Charter, T-App Folio mobile app, and T-Wallet work—official fixed user charges (₹62 Cat A / ₹80 Cat B), tracking application status, and reporting overcharging on 1100.',
      te: 'తెలంగాణ మీసేవ (400+ సేవలు), T-App ఫోలియో & T-వాలెట్ వినియోగం—అధికారిక రుసుము పరిమితులు (₹62/₹80), దరఖాస్తు స్థితి తనిఖీ & 1100 ఫిర్యాదు.'
    },
    facts: {
      en: [
        { label: 'Official Fee Cap', value: '₹62 (Cat A) · ₹80 (Cat B)' },
        { label: 'MeeSeva Helpline', value: '1100 / 1800-425-1110' },
        { label: 'Mobile App', value: 'T-App Folio (180+ Services)' },
        { label: 'Zero-Fee Wallet', value: 'T-Wallet (twallet.telangana.gov.in)' }
      ],
      te: [
        { label: 'అధికారిక ఫీజు', value: '₹62 (కేటగిరీ A) · ₹80 (కేటగిరీ B)' },
        { label: 'హెల్ప్‌లైన్', value: '1100 / 1800-425-1110' },
        { label: 'మొబైల్ యాప్', value: 'T-App ఫోలియో (180+ సేవలు)' },
        { label: 'జీరో-ఫీజు వాలెట్', value: 'T-వాలెట్ (twallet.telangana.gov.in)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Service Category', 'Official Fee Cap', 'Typical Delivery SLA'], te: ['సేవా విభాగం', 'అధికారిక ఫీజు పరిమితి', 'సాధారణ గడువు (SLA)'] },
      rows: {
        en: [
          ['Category A (Instant / Database Re-issue)', '₹62 per transaction', 'Instant – 15 minutes (ROR, EC, Reprints)'],
          ['Category B (Field Verification Services)', '₹80 per transaction', '7 – 30 days (New Caste, Income, EWS, Late Birth)'],
          ['Extra Document Scanning', '₹2.50 per additional page', 'Must be printed on official MeeSeva receipt'],
          ['T-App Folio / T-Wallet Payment', '₹0 extra convenience fee', '180+ services directly from smartphone']
        ],
        te: [
          ['కేటగిరీ A (తక్షణ / డేటాబేస్ రీ-ఇష్యూ)', 'లావాదేవీకి ₹62', 'తక్షణం – 15 నిమిషాలు (ROR, EC, రీ-ప్రింట్స్)'],
          ['కేటగిరీ B (అధికారి విచారణ సేవలు)', 'లావాదేవీకి ₹80', '7 – 30 రోజులు (కొత్త కుల, ఆదాయ, EWS, ఆలస్య జనన)'],
          ['అదనపు పేజీ స్కానింగ్', 'అదనపు పేజీకి ₹2.50', 'అధికారిక మీసేవ రసీదులో తప్పక ముద్రించాలి'],
          ['T-App ఫోలియో / T-వాలెట్ చెల్లింపు', '₹0 అదనపు కన్వీనియన్స్ ఫీజు', 'మొబైల్ ద్వారానే 180+ ప్రభుత్వ సేవలు']
        ]
      }
    },
    eligibility: {
      en: [
        'Universal Citizen Access: Any Telangana resident can access 400+ government services across 4,500+ MeeSeva centres or 180+ services from home on T-App Folio.',
        'Category A vs Category B: Category A (₹62) covers instant database services (ROR, Certified Copies, reprints); Category B (₹80) covers new certificates needing department verification (Caste, Income, Residence, Late Birth).',
        'Anti-Overcharging Protection: Operators cannot charge above ₹62/₹80 + ₹2.50 per extra scanned page—always insist on the computer-printed MeeSeva receipt.'
      ],
      te: [
        'అందరికీ ప్రభుత్వ సేవలు: తెలంగాణ పౌరులందరూ 4,500+ మీసేవ కేంద్రాలు లేదా T-App ఫోలియో ద్వారా 400+ ప్రభుత్వ సేవలు పొందవచ్చు.',
        'కేటగిరీ A vs కేటగిరీ B: కేటగిరీ A (₹62) తక్షణ/రీ-ప్రింట్ సేవలకు; కేటగిరీ B (₹80) అధికారి విచారణ అవసరమైన కొత్త ధృవపత్రాలకు వర్తిస్తుంది.',
        'అధిక ఫీజు రక్షణ: ఆపరేటర్లు ₹62/₹80 + అదనపు పేజీకి ₹2.50 కంటే ఎక్కువ వసూలు చేయకూడదు—కంప్యూటర్ రసీదు తప్పక తీసుకోండి.'
      ]
    },
    steps: {
      en: [
        'Download the official service form from ts.meeseva.telangana.gov.in/meeseva/home.htm or start directly inside MeeSeva 2.0 / T-App Folio.',
        'Visit your nearest authorized MeeSeva centre with originals and self-attested photocopies, and pay via T-Wallet or UPI for zero surcharge.',
        'Collect the printed Transaction ID receipt and verify the exact fee printed on it.',
        'Track live status on ts.meeseva.telangana.gov.in/meeseva/home.htm and download your digitally signed certificate once approved.'
      ],
      te: [
        'ts.meeseva.telangana.gov.in/meeseva/home.htm నుండి ఫారమ్ డౌన్‌లోడ్ చేయండి లేదా T-App ఫోలియోలో నేరుగా దరఖాస్తు చేయండి.',
        'ఒరిజినల్ పత్రాలతో సమీప మీసేవ కేంద్రంలో సమర్పించి T-వాలెట్ లేదా UPI తో ఫీజు చెల్లించండి.',
        'అధికారిక ఫీజు & ట్రాన్సాక్షన్ ID ముద్రించిన కంప్యూటర్ రసీదును తప్పక తీసుకోండి.',
        'ts.meeseva.telangana.gov.in/meeseva/home.htm లో స్థితి తనిఖీ చేసి ఆమోదం తర్వాత డిజిటల్ పత్రం డౌన్‌లోడ్ చేసుకోండి.'
      ]
    },
    tips: {
      en: 'Dial 1100 to report any MeeSeva operator demanding unofficial extra money or to request doorstep delivery of eligible certificates.',
      te: 'మీసేవ కేంద్రంలో అధిక ఫీజు అడిగితే లేదా డోర్‌స్టెప్ సేవ కావాలంటే వెంటనే 1100కు కాల్ చేయండి.'
    },
    officialLinks: [
      { label: 'TG MeeSeva Home & Application Status', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva Application Forms Download', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
      { label: 'TG MeeSeva 2.0 Citizen Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/' },
      { label: 'TG MeeSeva Official FAQs & Guidelines', url: 'https://ts.meeseva.telangana.gov.in/TSDeptPortal/UserInterface/FAQs.html' }
    ],
    related: ['community-caste-income-ews', 'birth-death-certificates', 'egazette-name-change']
  },
  {
    id: 'telangana-epass',
    category: 'education-schools',
    subcategoryId: 'colleges-scholarships',
    subcategory: { en: 'DOST, ePASS Scholarships & Overseas Grants', te: 'DOST, ePASS స్కాలర్‌షిప్‌లు & విదేశీ విద్యా నిధి' },
    deptId: 'higher-education',
    officeType: 'school-deo',
    checklistId: 'epass-scholarship',
    lastEdited: '23 December 2026',
    title: { en: 'Telangana ePASS: Post-Matric Scholarships & Fee Reimbursement (RTF / MTF)', te: 'తెలంగాణ ePASS: పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ & ఫీజు రీయింబర్స్‌మెంట్ (RTF / MTF)' },
    summary: {
      en: 'Complete guide to Telangana ePASS tuition fee reimbursement (RTF) and maintenance allowance (MTF) for convener-quota SC, ST, BC, EBC, Minority, and Disabled students.',
      te: 'కన్వీనర్ కోటాలో చదివే SC, ST, BC, EBC, మైనారిటీ & దివ్యాంగ విద్యార్థులకు తెలంగాణ ePASS ఫీజు రీయింబర్స్‌మెంట్ (RTF) & నిర్వహణ భత్యం (MTF) పూర్తి మార్గదర్శి.'
    },
    facts: {
      en: [
        { label: 'Income Ceiling', value: '₹2L (SC/ST/Urban) · ₹1.5L (Rural BC)' },
        { label: 'Two Components', value: 'RTF (Tuition) + MTF (Maintenance)' },
        { label: 'Attendance Rule', value: 'Min 75% each quarter' },
        { label: 'Anti-Ragging', value: '1800-180-5522 (24×7)' }
      ],
      te: [
        { label: 'ఆదాయ పరిమితి', value: '₹2L (SC/ST/పట్టణ) · ₹1.5L (గ్రామీణ BC)' },
        { label: 'రెండు భాగాలు', value: 'RTF (ట్యూషన్) + MTF (నిర్వహణ భత్యం)' },
        { label: 'హాజరు నియమం', value: 'ప్రతి త్రైమాసికంలో ≥ 75%' },
        { label: 'యాంటీ-ర్యాగింగ్', value: '1800-180-5522 (24×7)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Student Category', 'Annual Income Limit', 'RTF (Tuition Fee) Rule'], te: ['విద్యార్థి విభాగం', 'వార్షిక ఆదాయ పరిమితి', 'RTF (ఫీజు రీయింబర్స్‌మెంట్) నియమం'] },
      rows: {
        en: [
          ['SC & ST Students', '≤ ₹2,00,000 / year (Rural & Urban)', 'Full convener-quota tuition fee + MTF'],
          ['BC / EBC / Minority (Rural)', '≤ ₹1,50,000 / year', 'Full RTF if EAPCET rank <10,000; ₹35,000 cap above'],
          ['BC / EBC / Minority (Urban)', '≤ ₹2,00,000 / year', 'Full RTF if EAPCET rank <10,000; ₹35,000 cap above'],
          ['Persons with Disability (PwD)', '≤ ₹1,00,000 / year (check GO updates)', 'Eligible for RTF + MTF in convener seats']
        ],
        te: [
          ['SC & ST విద్యార్థులు', '≤ ₹2,00,000 / సం (గ్రామీణ & పట్టణ)', 'పూర్తి కన్వీనర్ కోటా ఫీజు + MTF భత్యం'],
          ['BC / EBC / మైనారిటీ (గ్రామీణ)', '≤ ₹1,50,000 / సం', 'EAPCET ర్యాంకు <10,000 కు పూర్తి ఫీజు; ఆపై ₹35,000 పరిమితి'],
          ['BC / EBC / మైనారిటీ (పట్టణ)', '≤ ₹2,00,000 / సం', 'EAPCET ర్యాంకు <10,000 కు పూర్తి ఫీజు; ఆపై ₹35,000 పరిమితి'],
          ['దివ్యాంగ విద్యార్థులు (PwD)', '≤ ₹1,00,000 / సం (తాజా GO ప్రకారం)', 'కన్వీనర్ సీట్లలో RTF + MTF అర్హత']
        ]
      }
    },
    eligibility: {
      en: [
        'Convener-Quota Admission: Open to Telangana local SC, ST, BC, EBC, Minority, and Disabled students admitted via official state counseling (DOST, EAPCET, ECET, ICET, PGECET, LAWCET, NEET) — management-quota seats are excluded.',
        'Attendance Mandate: Students must maintain at least 75% biometric attendance every quarter to receive MTF (maintenance allowance) and RTF (tuition fee reimbursement).',
        'Income & Document Validity: A fresh MeeSeva Income Certificate for the academic year and an active Aadhaar-NPCI seeded bank account in the student’s own name are mandatory.'
      ],
      te: [
        'కన్వీనర్ కోటా ప్రవేశం: DOST, EAPCET, ICET, NEET వంటి అధికారిక కౌన్సెలింగ్ ద్వారా చేరిన స్థానిక SC, ST, BC, EBC, మైనారిటీ & దివ్యాంగ విద్యార్థులు మాత్రమే అర్హులు (మేనేజ్‌మెంట్ సీట్లకు వర్తించదు).',
        '75% హాజరు నియమం: RTF & MTF పొందడానికి ప్రతి త్రైమాసికంలో కనీసం 75% బయోమెట్రిక్ హాజరు తప్పనిసరి.',
        'ఆదాయ & బ్యాంకు పత్రాలు: ఆ విద్యా సంవత్సరం మీసేవ ఆదాయ ధృవపత్రం & విద్యార్థి పేరు మీద ఆధార్-NPCI లింక్ అయిన బ్యాంకు ఖాతా ఉండాలి.'
      ]
    },
    steps: {
      en: [
        'Keep your SSC Hall Ticket, CET/DOST Allotment Order, fresh MeeSeva Caste & Income certificate numbers, 7-year study bonafides, and student bank passbook ready.',
        'Submit your Fresh or Renewal application online at telanganaepass.cgg.gov.in before the academic year cutoff.',
        'Print the acknowledgement copy and submit it at your college office with supporting copies for Principal biometric verification.',
        'Track verification and RTF/MTF fund release status online on the ePASS Status page using your Application ID.'
      ],
      te: [
        'SSC హాల్ టికెట్, సీటు అలాట్‌మెంట్ ఆర్డర్, మీసేవ కుల & ఆదాయ సర్టిఫికెట్ నంబర్లు, 7 ఏళ్ల స్టడీ బోనఫైడ్ & బ్యాంకు పాస్‌బుక్ సిద్ధం చేసుకోండి.',
        'telanganaepass.cgg.gov.in లో గడువు లోపు ఫ్రెష్ లేదా రెన్యువల్ దరఖాస్తు సమర్పించండి.',
        'ప్రింట్ కాపీని పత్రాలతో పాటు కాలేజీ కార్యాలయంలో అందజేసి ప్రిన్సిపాల్ బయోమెట్రిక్ వెరిఫికేషన్ పూర్తి చేయించండి.',
        'మీ అప్లికేషన్ ID తో ePASS పోర్టల్‌లో ఆమోదం & నిధుల విడుదల స్థితిని ట్రాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'For EAPCET engineering/professional courses, BC/EBC students ranked below 10,000 receive full fee reimbursement, while ranks above 10,000 generally face a ₹35,000/year tuition cap (SC/ST & Govt Junior College students receive full RTF).',
      te: 'EAPCET లో 10,000 లోపు ర్యాంకు పొందిన BC/EBC విద్యార్థులకు పూర్తి ఫీజు రీయింబర్స్‌మెంట్ వర్తిస్తుంది (10,000 దాటితే ₹35,000 పరిమితి).'
    },
    officialLinks: [
      { label: 'Telangana ePASS — Post-Matric Scholarships', url: 'https://telanganaepass.cgg.gov.in' },
      { label: 'DOST Degree Online Admissions', url: 'https://dost.cgg.gov.in' }
    ],
    related: ['dost-degree-admissions', 'overseas-vidya-nidhi', 'bc-sc-minority-study-circles', 'income-certificate-meeseva']
  },
  {
    id: 'rajiv-yuva-vikasam',
    category: 'employment-labour',
    subcategoryId: 'youth-self-employment',
    subcategory: { en: 'Rajiv Yuva Vikasam, 2% Sports Quota & Skilling', te: 'రాజీవ్ యువ వికాసం, స్పోర్ట్స్ కోటా & శిక్షణ' },
    deptId: 'sc-development',
    officeType: 'praja-palana',
    checklistId: 'meeseva-certs',
    lastEdited: '23 December 2026',
    title: { en: 'Rajiv Yuva Vikasam: Subsidized Self-Employment Loans (Up to ₹4 Lakh)', te: 'రాజీవ్ యువ వికాసం: ₹4 లక్షల వరకు సబ్సిడీ స్వయం ఉపాధి రుణాలు' },
    summary: {
      en: 'Subsidized self-employment credit units up to ₹4 Lakh (70%–100% subsidy tiers) for unemployed SC, ST, BC, EBC & Minority youth in Telangana via the OBMMS portal.',
      te: 'SC, ST, BC, EBC & మైనారిటీ నిరుద్యోగ యువతకు OBMMS పోర్టల్ ద్వారా 70%–100% సబ్సిడీతో ₹4 లక్షల వరకు స్వయం ఉపాధి రుణాలు.'
    },
    facts: {
      en: [
        { label: 'Loan Units', value: 'Up to ₹4 Lakh (OBMMS)' },
        { label: 'Subsidy Tiers', value: '100% (≤₹50k) · 90% · 80% · 70%' },
        { label: 'Age & Income', value: '21–55 yrs · ≤₹1.5L (R) / ₹2L (U)' },
        { label: 'Family Limit', value: '1 beneficiary / family (5 yrs)' }
      ],
      te: [
        { label: 'రుణ పరిమితి', value: '₹4 లక్షల వరకు (OBMMS)' },
        { label: 'సబ్సిడీ శ్రేణులు', value: '100% (≤₹50k) · 90% · 80% · 70%' },
        { label: 'వయస్సు & ఆదాయం', value: '21–55 ఏళ్లు · ≤₹1.5L (గ్రా) / ₹2L (ప)' },
        { label: 'కుటుంబ పరిమితి', value: '5 ఏళ్లలో కుటుంబానికి ఒకరు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Unit Cost Category', 'Government Subsidy', 'Bank Loan Share'], te: ['యూనిట్ విలువ విభాగం', 'ప్రభుత్వ సబ్సిడీ', 'బ్యాంకు రుణ వాటా'] },
      rows: {
        en: [
          ['Category I: Up to ₹50,000', '100% Grant (Up to ₹50,000)', '0% (No bank loan needed)'],
          ['Category II: ₹50,001 – ₹1,00,000', '90% Subsidy (Up to ₹90,000)', '10% Bank Loan'],
          ['Category III: ₹1,00,001 – ₹2,00,000', '80% Subsidy (Up to ₹1,60,000)', '20% Bank Loan'],
          ['Category IV: ₹2,00,001 – ₹4,00,000', '70% Subsidy (Up to ₹2,80,000)', '30% Bank Loan']
        ],
        te: [
          ['కేటగిరీ I: ₹50,000 వరకు', '100% గ్రాంట్ (₹50,000 వరకు)', '0% (బ్యాంకు రుణం అవసరం లేదు)'],
          ['కేటగిరీ II: ₹50,001 – ₹1,00,000', '90% సబ్సిడీ (₹90,000 వరకు)', '10% బ్యాంకు రుణం'],
          ['కేటగిరీ III: ₹1,00,001 – ₹2,00,000', '80% సబ్సిడీ (₹1,60,000 వరకు)', '20% బ్యాంకు రుణం'],
          ['కేటగిరీ IV: ₹2,00,001 – ₹4,00,000', '70% సబ్సిడీ (₹2,80,000 వరకు)', '30% బ్యాంకు రుణం']
        ]
      }
    },
    eligibility: {
      en: [
        'Communities Covered: Unemployed Telangana youth from SC, ST, BC, EBC, or Minority (Muslim & Christian) communities.',
        'Age & Income Limits: Aged 21–55 years (21–60 for agriculture/allied units), with annual family income ≤ ₹1.5 Lakh (rural) or ≤ ₹2 Lakh (urban) or holding a White Ration Card.',
        'One-Per-Family Rule: Only one member per household can avail Rajiv Yuva Vikasam subsidy in a 5-year block.'
      ],
      te: [
        'వర్తించే వర్గాలు: SC, ST, BC, EBC మరియు మైనారిటీ (ముస్లిం & క్రైస్తవ) నిరుద్యోగ తెలంగాణ యువత అర్హులు.',
        'వయస్సు & ఆదాయం: 21–55 ఏళ్లు (వ్యవసాయ అనుబంధ యూనిట్లకు 21–60 ఏళ్లు); కుటుంబ ఆదాయం గ్రామీణ ₹1.5L / పట్టణ ₹2L లోపు లేదా తెల్ల రేషన్ కార్డు ఉండాలి.',
        'కుటుంబ పరిమితి: 5 ఏళ్ల వ్యవధిలో ఒక కుటుంబం నుండి ఒకరు మాత్రమే ఈ పథకం పొందగలరు.'
      ]
    },
    steps: {
      en: [
        'Keep Aadhaar, White Ration Card / Income Certificate, Caste Certificate, bank passbook, and a brief business unit choice ready.',
        'Apply online at tgobmms.cgg.gov.in by selecting your exact Welfare Corporation (Christian Minorities must pick TGCMFC separately from TGMFC).',
        'Print the submitted application and hand over signed copies at your Mandal Praja Palana Seva Kendra or Municipal Office for Mandal/Bank Committee scrutiny.',
        'Track selection, bank sanction, and grounding status online on OBMMS using your Beneficiary ID.'
      ],
      te: [
        'ఆధార్, తెల్ల రేషన్ కార్డు / ఆదాయ పత్రం, కుల ధృవపత్రం & బ్యాంకు పాస్‌బుక్ సిద్ధం చేసుకోండి.',
        'tgobmms.cgg.gov.in లో మీ సరైన సంక్షేమ కార్పొరేషన్ ఎంచుకుని ఆన్‌లైన్‌లో దరఖాస్తు చేయండి (క్రైస్తవ మైనారిటీలు TGCMFC ఎంచుకోవాలి).',
        'ప్రింట్ కాపీని పత్రాలతో పాటు సమీప మండల ప్రజా పాలన సేవా కేంద్రం లేదా మున్సిపల్ ఆఫీసులో సమర్పించండి.',
        'OBMMS పోర్టల్‌లో మీ బెనిఫిషియరీ ID తో ఎంపిక & బ్యాంకు మంజూరు స్థితిని ట్రాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'Keep your CIBIL credit record clean for Category II–IV units (above ₹50,000) because partner banks verify credit history before releasing the bank-loan share.',
      te: '₹50,000 పైబడిన యూనిట్లకు (కేటగిరీ II–IV) బ్యాంకు వాటా మంజూరు కావడానికి మీ సిబిల్ (CIBIL) క్రెడిట్ స్కోర్ బాగుండేలా చూసుకోండి.'
    },
    officialLinks: [
      { label: 'Telangana OBMMS (Rajiv Yuva Vikasam)', url: 'https://tgobmms.cgg.gov.in' },
      { label: 'TGPSC Official Site', url: 'https://tgpsc.gov.in' },
      { label: 'SETWIN Youth Training', url: 'https://setwintrainings.in' }
    ],
    related: ['sole-proprietorship-setup', 'msme-udyam-registration', 'sports-quota-2-percent', 'govt-iti-setwin-skilling']
  },
  {
    id: 'kalyana-lakshmi',
    category: 'family-women-seniors',
    subcategoryId: 'marriage-grants-registration',
    subcategory: { en: 'Marriage Registration & Financial Grants', te: 'వివాహ రిజిస్ట్రేషన్ & ఆర్థిక సహాయం' },
    deptId: 'bc-welfare',
    officeType: 'praja-palana',
    checklistId: 'kalyana-lakshmi',
    lastEdited: '23 December 2026',
    title: { en: 'Kalyana Lakshmi Scheme (₹1,00,116 Marriage Grant — SC, ST, BC & EBC)', te: 'కళ్యాణ లక్ష్మి పథకం (₹1,00,116 వివాహ ఆర్థిక సహాయం — SC, ST, BC & EBC)' },
    summary: {
      en: 'One-time ₹1,00,116 marriage financial assistance for unmarried Telangana brides from SC, ST, BC, and EBC families (₹1,25,145 for brides with disability), credited directly to the bride’s mother’s bank account.',
      te: 'తెలంగాణలోని SC, ST, BC మరియు EBC కుటుంబాలకు చెందిన వధువుల వివాహానికి ₹1,00,116 ఒకేసారి ఆర్థిక సహాయం (దివ్యాంగ వధువుకు ₹1,25,145)—నేరుగా వధువు తల్లి బ్యాంకు ఖాతాలో జమ అవుతుంది.'
    },
    facts: {
      en: [
        { label: 'Eligible Communities', value: 'SC, ST, BC & EBC brides' },
        { label: 'Grant Amount', value: '₹1,00,116 (₹1,25,145 PwD bride)' },
        { label: 'Income Limit', value: '≤ ₹2,00,000 / year' },
        { label: 'Apply Deadline', value: 'Within 6 months of wedding date' }
      ],
      te: [
        { label: 'అర్హత వర్గాలు', value: 'SC, ST, BC & EBC వధువులు' },
        { label: 'సహాయం మొత్తం', value: '₹1,00,116 (దివ్యాంగ వధువు ₹1,25,145)' },
        { label: 'ఆదాయ పరిమితి', value: 'ఏడాదికి ₹2,00,000 లోపు' },
        { label: 'దరఖాస్తు గడువు', value: 'వివాహమైన 6 నెలల లోపు' }
      ]
    },
    ratesTable: {
      headers: { en: ['Kalyana Lakshmi Tier', 'Grant / Fee', 'Who Receives Payment'], te: ['కళ్యాణ లక్ష్మి విభాగం', 'సహాయం / రుసుము', 'ఎవరి ఖాతాలో జమ'] },
      rows: {
        en: [
          ['Kalyana Lakshmi (SC / ST / BC / EBC Bride)', '₹1,00,116 (one-time)', 'Bride’s mother’s bank account (or bride if deceased)'],
          ['Bride with Benchmark Disability (PwD)', '₹1,25,145 (one-time)', 'Bride’s mother’s / bride’s bank account'],
          ['ePASS Online Application & Verification', '₹0 (Free)', 'Apply within 6 months of marriage date']
        ],
        te: [
          ['కళ్యాణ లక్ష్మి (SC / ST / BC / EBC వధువు)', '₹1,00,116 (ఒకేసారి)', 'వధువు తల్లి బ్యాంకు ఖాతాలో (లేకుంటే వధువు ఖాతా)'],
          ['దివ్యాంగ వధువు (PwD)', '₹1,25,145 (ఒకేసారి)', 'వధువు తల్లి / వధువు బ్యాంకు ఖాతాలో'],
          ['ePASS ఆన్‌లైన్ దరఖాస్తు & పరిశీలన', '₹0 (ఉచితం)', 'వివాహమైన 6 నెలల లోపు దరఖాస్తు చేయాలి']
        ]
      }
    },
    eligibility: {
      en: [
        'Community & Residency: Permanent Telangana resident bride belonging to SC, ST, BC, or EBC communities (notified Minority brides apply under the separate Shaadi Mubarak scheme).',
        'Age & First Marriage: Bride must be 18+ years and groom 21+ years on the actual date of marriage, and it must be the bride’s first marriage.',
        'Income & 6-Month Window: Combined annual parental income must be ≤ ₹2,00,000 (fresh MeeSeva Income Certificate), applied online on ePASS within 6 months of the wedding date.'
      ],
      te: [
        'వర్గం & నివాసం: తెలంగాణ శాశ్వత నివాసి అయి ఉండి SC, ST, BC లేదా EBC వర్గానికి చెందిన వధువు అయి ఉండాలి (మైనారిటీ వధువులకు ప్రత్యేకంగా షాదీ ముబారక్ పథకం ఉంది).',
        'వయస్సు & మొదటి వివాహం: వివాహ తేదీ నాటికి వధువు 18+, వరుడు 21+ ఏళ్లు పూర్తి అయి ఉండాలి మరియు ఇది వధువుకు మొదటి వివాహం అయి ఉండాలి.',
        'ఆదాయం & 6 నెలల గడువు: తల్లిదండ్రుల వార్షిక ఆదాయం ₹2,00,000 లోపు ఉండాలి; వివాహమైన 6 నెలల లోపు ePASS లో దరఖాస్తు చేయాలి.'
      ]
    },
    steps: {
      en: [
        'Obtain fresh MeeSeva Caste and Income certificates for the bride, plus age proof (SSC memo / Birth Certificate).',
        'Apply online under the Kalyana Lakshmi section at telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp within 6 months of marriage, uploading wedding card, ceremony photo, marriage certificate, and the bride’s mother’s bank passbook (the grant is paid directly into the bride’s mother’s account; if deceased, upload the bride’s own passbook).',
        'Keep originals ready for Revenue Inspector (RI) / Tahsildar field verification at the bride’s parental residence.',
        'Track approval and cheque / DBT disbursement online using your Application ID.'
      ],
      te: [
        'వధువు కోసం తాజా మీసేవ కుల & ఆదాయ పత్రాలు మరియు వయస్సు ఆధారం (SSC మెమో / జనన పత్రం) సిద్ధం చేసుకోండి.',
        'వివాహమైన 6 నెలల లోపు telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp లో కళ్యాణ లక్ష్మి విభాగంలో పెళ్లి పత్రిక, వివాహ ఫోటో, వివాహ పత్రం & తల్లి పాస్‌బుక్ అప్‌లోడ్ చేయండి.',
        'రెవెన్యూ ఇన్‌స్పెక్టర్ / తహసీల్దార్ క్షేత్రస్థాయి పరిశీలనకు ఒరిజినల్ పత్రాలు సిద్ధంగా ఉంచండి.',
        'మీ అప్లికేషన్ ID తో ఆమోదం & చెక్కు/DBT విడుదల స్థితిని ఆన్‌లైన్‌లో తనిఖీ చేయండి.'
      ]
    },
    tips: {
      en: 'Register your marriage legally too (see Marriage Registration)—the official certificate helps both Kalyana Lakshmi verification and future visas/passports. Brides from notified Minority communities should apply under the separate Shaadi Mubarak scheme.',
      te: 'వివాహాన్ని చట్టబద్ధంగా రిజిస్టర్ చేయించుకోవడం వల్ల కళ్యాణ లక్ష్మి పరిశీలనతో పాటు భవిష్యత్తులో పాస్‌పోర్ట్/వీసాలకు ఉపయోగపడుతుంది. మైనారిటీ వర్గాల వధువులు ప్రత్యేకంగా ఉన్న షాదీ ముబారక్ పథకంలో దరఖాస్తు చేయాలి.'
    },
    officialLinks: [
      { label: 'Telangana ePASS — Kalyana Lakshmi Portal', url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp' },
      { label: 'IGRS Telangana — Marriage Registration', url: 'https://registration.telangana.gov.in/marriageRegistration.htm' }
    ],
    related: ['shaadi-mubarak-marriage-grant', 'marriage-registration', 'inter-caste-marriage-incentive', 'community-caste-income-ews']
  },
  {
    id: 'she-teams-women-safety',
    category: 'family-women-seniors',
    subcategoryId: 'women-child-protection',
    subcategory: { en: 'Women & Child Safety (SHE, T-Safe & Sakhi)', te: 'మహిళలు & పిల్లల భద్రత (షీ, T-Safe & సఖి)' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Women & Child Safety: SHE Teams, T-Safe, Bharosa & Sakhi', te: 'మహిళలు & పిల్లల భద్రత: షీ టీమ్స్, T-Safe, భరోసా & సఖి' },
    summary: {
      en: 'Confidential 24×7 protection against stalking, harassment, cyber abuse, and domestic violence through SHE Teams, T-Safe live travel monitoring, Sakhi One Stop Centres, and Bharosa Centres.',
      te: 'వేధింపులు, సైబర్ బెదిరింపులు & గృహ హింసపై 24×7 గోప్య రక్షణ—షీ టీమ్స్, T-Safe ప్రయాణ భద్రత, సఖి & భరోసా కేంద్రాలు.'
    },
    facts: {
      en: [
        { label: 'Emergency & T-Safe', value: '100 / 112 (Press 8 for T-Safe)' },
        { label: 'Women / Child', value: '181 (Women) · 1098 (Childline)' },
        { label: 'SHE WhatsApp', value: '8712656856 (Statewide)' },
        { label: 'Bharosa Helpline', value: '7382626437' }
      ],
      te: [
        { label: 'అత్యవసరం & T-Safe', value: '100 / 112 (T-Safe కోసం 8 నొక్కండి)' },
        { label: 'మహిళలు / పిల్లలు', value: '181 (మహిళ) · 1098 (చైల్డ్‌లైన్)' },
        { label: 'షీ టీమ్స్ వాట్సాప్', value: '8712656856' },
        { label: 'భరోసా హెల్ప్‌లైన్', value: '7382626437' }
      ]
    },
    eligibility: {
      en: [
        'Free, confidential access for every woman, girl, and child across Telangana—no prior FIR required to walk into a Sakhi One Stop Centre (medical care, counselling, legal aid & up to 5 days safe shelter).',
        'T-Safe Live Travel Monitoring: Dial 100/112 and press 8 (works even on basic feature phones) or use the T-Safe app for live police monitoring during late-night cab/auto rides.'
      ],
      te: [
        'తెలంగాణలోని ప్రతి మహిళ & చిన్నారికి పూర్తిగా ఉచిత, గోప్య రక్షణ—సఖి కేంద్రంలో వైద్యం, న్యాయ సహాయం & 5 రోజుల సురక్షిత ఆశ్రయం పొందడానికి ముందస్తు FIR అవసరం లేదు.',
        'T-Safe: రాత్రి వేళ క్యాబ్/ఆటో ప్రయాణాల్లో 100/112కు కాల్ చేసి 8 నొక్కితే పోలీసులు మీ ప్రయాణాన్ని లైవ్‌లో పర్యవేక్షిస్తారు.'
      ]
    },
    steps: {
      en: [
        'In immediate danger: Call 100 or 112, or trigger SOS on Hawk Eye / T-Safe.',
        'For stalking, workplace/college harassment, or online morphing: WhatsApp statewide SHE Teams on 8712656856 (Hyderabad: 9490616555; Cyberabad: 9490617444) with screenshots/details.',
        'For domestic violence: Call 181 to connect with your district Protection Officer (for Magistrate Protection/Residence orders) or walk into your district Sakhi / Bharosa Centre.'
      ],
      te: [
        'తక్షణ ప్రమాదంలో ఉంటే 100 లేదా 112కు కాల్ చేయండి లేదా Hawk Eye / T-Safe SOS నొక్కండి.',
        'వేధింపులు లేదా ఆన్‌లైన్ బెదిరింపులపై స్క్రీన్‌షాట్లతో 8712656856 (షీ టీమ్స్ వాట్సాప్) కు పంపండి.',
        'గృహ హింసపై 181కు కాల్ చేసి జిల్లా ప్రొటెక్షన్ ఆఫీసర్ లేదా సఖి/భరోసా కేంద్రాన్ని సంప్రదించండి.'
      ]
    },
    tips: {
      en: 'For legal child adoption in India, ALWAYS register only through CARA (cara.wcd.gov.in)—informal hospital or private adoptions are illegal.',
      te: 'చట్టబద్ధమైన పిల్లల దత్తత కోసం ఎల్లప్పుడూ CARA (cara.wcd.gov.in) ద్వారా మాత్రమే దరఖాస్తు చేయండి.'
    },
    officialLinks: [
      { label: 'Telangana Police Women Safety Wing', url: 'https://womensafetywing.telangana.gov.in' },
      { label: 'Hyderabad Police Hawk Eye App', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
      { label: 'WCD&SC Telangana (Sakhi Centres)', url: 'https://wdcw.tg.nic.in' },
      { label: 'CARA Legal Adoption Portal', url: 'https://cara.wcd.gov.in' }
    ],
    related: ['police-fir-zero-fir', 'cyber-fraud-1930', 'free-legal-aid-lok-adalat']
  },
  {
    id: 'cyber-fraud-1930',
    category: 'consumer-money',
    subcategoryId: 'cyber-financial-scams',
    subcategory: { en: 'Cyber Fraud (1930), CEIR & Chit Fund Safety', te: 'సైబర్ మోసాలు (1930), CEIR & చిట్ ఫండ్స్' },
    deptId: 'home',
    officeType: 'police-bharosa',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Cyber Fraud (1930), Mobile Blocking (CEIR) & Chit Fund Safety', te: 'సైబర్ మోసాలు (1930), ఫోన్ బ్లాకింగ్ (CEIR) & చిట్ ఫండ్స్ భద్రత' },
    summary: {
      en: 'Golden-hour steps to freeze stolen UPI/bank money via 1930, block lost/stolen smartphones on CEIR (Sanchar Saathi), and verify legal chit funds on T-Chits.',
      te: 'UPI/ఆన్‌లైన్ మోసం జరిగిన వెంటనే 1930 ద్వారా డబ్బు ఫ్రీజ్ చేయడం, పోయిన ఫోన్‌ను CEIR లో బ్లాక్ చేయడం మరియు T-Chits లో చట్టబద్ధ చిట్ ఫండ్స్ తనిఖీ.'
    },
    facts: {
      en: [
        { label: 'Cyber Fraud', value: '1930 (Call within 1 hour)' },
        { label: 'Lost/Stolen Phone', value: 'CEIR Direct Block Form' },
        { label: 'Chit Fund Check', value: 'registration.telangana.gov.in' },
        { label: 'Zero FIR Right', value: 'File at ANY Police Station' }
      ],
      te: [
        { label: 'సైబర్ మోసం', value: '1930 (గంటలోపు కాల్ చేయండి)' },
        { label: 'పోయిన ఫోన్ బ్లాక్', value: 'CEIR డైరెక్ట్ బ్లాక్ ఫారమ్' },
        { label: 'చిట్ ఫండ్స్ తనిఖీ', value: 'registration.telangana.gov.in' },
        { label: 'జీరో FIR హక్కు', value: 'ఏ పోలీస్ స్టేషన్‌లోనైనా దాఖలు' }
      ]
    },
    eligibility: {
      en: [
        'Digital Arrest Warning: No Police, CBI, ED, RBI, or Court ever conducts “digital arrest” on video call or asks you to transfer money to a “verification account”. Hang up and dial 1930.',
        'Chit Fund Protection: Only chit groups registered under the Chit Funds Act, 1982 with a Registrar Commencement Certificate and 100% bank security deposit (max 7% foreman commission) are legally protected—check T-Chits before investing.'
      ],
      te: [
        'డిజిటల్ అరెస్ట్ హెచ్చరిక: పోలీసులు, CBI లేదా కోర్టులు ఎప్పుడూ వీడియో కాల్‌లో “డిజిటల్ అరెస్ట్” చేయవు లేదా డబ్బు బదిలీ చేయమని అడగవు.',
        'చిట్ ఫండ్స్ రక్షణ: రిజిస్ట్రార్ ఆమోదం & 100% బ్యాంకు సెక్యూరిటీ ఉన్న చిట్ ఫండ్స్ మాత్రమే సురక్షితం—పెట్టుబడి పెట్టే ముందు T-Chits లో తనిఖీ చేయండి.'
      ]
    },
    steps: {
      en: [
        'Call 1930 immediately with the transaction UTR number, debited account/UPI ID, exact amount, and scammer’s number so Telangana Cyber Security Bureau (TGCSB) can freeze the receiving bank account.',
        'Submit formal evidence screenshots directly on Cyber Crime Report Form (cybercrime.gov.in/Webform/Accept.aspx) and track your Acknowledgement Number on chkackstatus.aspx.',
        'For a lost/stolen mobile phone: file a Lost Report via MeeSeva / TG Police Citizen Portal, then block its IMEI nationwide on CEIR (ceir.gov.in/Request/CeirUserBlockRequest.jsp).'
      ],
      te: [
        'వెంటనే 1930కు కాల్ చేసి లావాదేవీ UTR నంబర్, మీ ఖాతా/UPI & మోసగాడి నంబర్ తెలియజేస్తే TGCSB ఆ ఖాతాను ఫ్రీజ్ చేస్తుంది.',
        'cybercrime.gov.in/Webform/Accept.aspx లో స్క్రీన్‌షాట్లతో ఫిర్యాదు నమోదు చేసి అక్నాలెడ్జ్‌మెంట్ నంబర్ ఉంచుకోండి.',
        'ఫోన్ పోతే మీసేవలో లాస్ట్ రిపోర్ట్ తీసుకుని CEIR డైరెక్ట్ బ్లాక్ ఫారమ్‌లో IMEI బ్లాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'Report any fraudulent WhatsApp traffic-challan APK or fake courier SMS immediately on Chakshu (Sanchar Saathi) so the scammer’s SIM and IMEI are blacklisted nationwide.',
      te: 'నకిలీ ట్రాఫిక్ చలాన్ APK లేదా కొరియర్ మోసపూరిత మెసేజ్‌లను వెంటనే సంచార్ సాథీలో రిపోర్ట్ చేయండి.'
    },
    officialLinks: [
      { label: 'National Cyber Crime — Direct Report Form (1930)', url: 'https://cybercrime.gov.in/Webform/Accept.aspx' },
      { label: 'National Cyber Crime — Track Complaint Status', url: 'https://cybercrime.gov.in/Webform/chkackstatus.aspx' },
      { label: 'CEIR — Direct Block Stolen Mobile Form', url: 'https://www.ceir.gov.in/Request/CeirUserBlockRequest.jsp' },
      { label: 'T-Chits Official Chit Fund Verification', url: 'https://registration.telangana.gov.in' }
    ],
    related: ['passport-pcc-lost-docs', 'consumer-rights-telangana', 'traffic-e-challan']
  },
  {
    id: 'rti-telangana',
    category: 'justice-police',
    subcategoryId: 'legal-aid-rti',
    subcategory: { en: 'Free Legal Aid, Lok Adalat & RTI Online', te: 'ఉచిత న్యాయ సహాయం, లోక్ అదాలత్ & RTI' },
    deptId: 'gad',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Right to Information (RTI) in Telangana: ₹10 Online Filing & Appeals', te: 'సమాచార హక్కు చట్టం (RTI తెలంగాణ): ₹10 ఆన్‌లైన్ దరఖాస్తు & అప్పీళ్లు' },
    summary: {
      en: 'How any Indian citizen can ask any Telangana government department, municipality, or PSU for official records, file inspections, or work progress for ₹10 (₹0 for BPL) with a 30-day statutory reply guarantee.',
      te: 'ఏ భారతీయ పౌరుడైనా ₹10తో (BPL కు ఉచితం) తెలంగాణ ప్రభుత్వ శాఖలు, మున్సిపాలిటీల నుండి అధికారిక రికార్డులు & పనుల వివరాలు 30 రోజుల్లో పొందే పూర్తి RTI విధానం.'
    },
    facts: {
      en: [
        { label: 'Application Fee', value: '₹10 (₹0 / Free for BPL Cardholders)' },
        { label: 'Reply Deadline', value: '30 days (48 hrs for Life & Liberty)' },
        { label: 'Official Portal', value: 'rti.telangana.gov.in' },
        { label: 'Second Appeal', value: 'TGIC (tgic.telangana.gov.in)' }
      ],
      te: [
        { label: 'దరఖాస్తు ఫీజు', value: '₹10 (BPL తెల్ల కార్డుదారులకు ఉచితం)' },
        { label: 'జవాబు గడువు', value: '30 రోజులు (జీవించే హక్కు 48 గంటలు)' },
        { label: 'అధికారిక పోర్టల్', value: 'rti.telangana.gov.in' },
        { label: 'రెండవ అప్పీల్', value: 'TGIC (tgic.telangana.gov.in)' }
      ]
    },
    ratesTable: {
      headers: { en: ['RTI Stage / Copy Type', 'Statutory Fee (Telangana)', 'Mandatory Deadline'], te: ['RTI దశ / కాపీ రకం', 'అధికారిక ఫీజు (తెలంగాణ)', 'తప్పనిసరి గడువు'] },
      rows: {
        en: [
          ['RTI Application (General Citizen)', '₹10 (Online / IPO / Court Fee Stamp)', 'PIO must reply within 30 days'],
          ['RTI Application (BPL / White Ration Card)', '₹0 (100% Free incl. copies)', 'Attach FSC/BPL card copy; 30-day reply'],
          ['Life & Liberty Urgent Request', '₹10 (₹0 for BPL)', 'Mandatory reply within 48 hours'],
          ['A4/A3 Photocopy & File Inspection', '₹2/page · 1st hour inspection free', '₹5 per extra hour of record inspection'],
          ['First Appeal (FAA) & Second Appeal (TGIC)', '₹0 (No appeal fee)', '1st Appeal in 30 days · 2nd Appeal in 90 days']
        ],
        te: [
          ['RTI దరఖాస్తు (సాధారణ పౌరులు)', '₹10 (ఆన్‌లైన్ / IPO / కోర్టు స్టాంప్)', 'PIO 30 రోజుల్లోపు జవాబు ఇవ్వాలి'],
          ['RTI దరఖాస్తు (BPL / తెల్ల రేషన్ కార్డు)', '₹0 (జిరాక్స్ కాపీలతో సహా ఉచితం)', 'FSC/BPL కార్డు కాపీ జత చేయాలి; 30 రోజుల గడువు'],
          ['జీవించే హక్కు & స్వేచ్ఛ అత్యవసర అభ్యర్థన', '₹10 (BPL కు ₹0)', '48 గంటల్లోపు తప్పనిసరిగా సమాధానం'],
          ['A4/A3 జిరాక్స్ & ఫైల్ పరిశీలన', 'పేజీకి ₹2 · మొదటి గంట పరిశీలన ఉచితం', 'తదుపరి ప్రతి గంట పరిశీలనకు ₹5'],
          ['మొదటి అప్పీల్ (FAA) & రెండవ అప్పీల్ (TGIC)', '₹0 (అప్పీల్ ఫీజు లేదు)', 'మొదటి అప్పీల్ 30 రోజులు · రెండవ అప్పీల్ 90 రోజులు']
        ]
      }
    },
    eligibility: {
      en: [
        'Universal Citizen Right: Every Indian citizen can ask any Telangana department, municipality, or PSU for certified copies of orders, file notings, tender bills, or action status—without giving any reason.',
        'BPL Complete Fee Waiver: White Ration Card / BPL holders pay ₹0 application fee and ₹0 photocopying charges upon attaching a card copy.',
        'Two-Stage Free Appeal & Penalty: If the PIO fails to reply within 30 days, file a free First Appeal to the FAA and Second Appeal to TGIC (which can fine defaulting PIOs ₹250/day up to ₹25,000).'
      ],
      te: [
        'ప్రతి పౌరుడి చట్టపరమైన హక్కు: ఏ భారతీయ పౌరుడైనా కారణం చెప్పాల్సిన అవసరం లేకుండానే ప్రభుత్వ ఉత్తర్వులు, ఫైల్ నోటింగ్స్, టెండర్ బిల్లులు & చర్యల స్థితిని అడగవచ్చు.',
        'BPL పూర్తి ఫీజు మినహాయింపు: తెల్ల రేషన్ కార్డు కాపీ జత చేస్తే ₹10 ఫీజు & జిరాక్స్ ఛార్జీలు పూర్తిగా ఉచితం.',
        'ఉచిత అప్పీళ్లు & జరిమానా: 30 రోజుల్లో జవాబు రాకపోతే FAA కు మొదటి అప్పీల్, TGIC కు రెండవ అప్పీల్ ఉచితంగా దాఖలు చేయవచ్చు (PIO పై ₹250/రోజు జరిమానా).'
      ]
    },
    steps: {
      en: [
        'Draft 3–5 specific, factual questions asking for existing documents, dates, or certified copies (avoid broad “Why?” opinion questions).',
        'Submit online at rti.telangana.gov.in (or mail via Registered/Speed Post to the department’s PIO with a ₹10 Indian Postal Order / Court Fee Stamp).',
        'Save your RTI Registration Number and mark the 30-day statutory deadline on your phone.',
        'If there is no reply or an evasive response after 30 days, file a free First Appeal on rti.telangana.gov.in, followed by a Second Appeal to TGIC (tgic.telangana.gov.in).'
      ],
      te: [
        'నిర్దిష్ట రికార్డులు, తేదీలు లేదా సర్టిఫైడ్ కాపీలు అడుగుతూ 3–5 స్పష్టమైన ప్రశ్నలు సిద్ధం చేయండి.',
        'rti.telangana.gov.in లో ఆన్‌లైన్‌లో (లేదా ₹10 పోస్టల్ ఆర్డర్‌తో రిజిస్టర్డ్ పోస్ట్ ద్వారా PIO కు) సమర్పించండి.',
        'మీ RTI రిజిస్ట్రేషన్ నంబర్ భద్రపరిచి 30 రోజుల గడువును నోట్ చేసుకోండి.',
        '30 రోజుల్లో జవాబు రాకపోతే rti.telangana.gov.in లో ఉచిత మొదటి అప్పీల్, ఆపై TGIC (tgic.telangana.gov.in) లో రెండవ అప్పీల్ దాఖలు చేయండి.'
      ]
    },
    tips: {
      en: 'Before filing an RTI for a Government Order (G.O.), check Telangana GOIR (goir.telangana.gov.in) first—thousands of official G.O.s are already downloadable instantly for free.',
      te: 'ప్రభుత్వ ఉత్తర్వుల (G.O.) కోసం RTI వేసే ముందే goir.telangana.gov.in లో తనిఖీ చేయండి—చాలా ఉత్తర్వులు అక్కడ ఉచితంగా వెంటనే డౌన్‌లోడ్ అవుతాయి.'
    },
    officialLinks: [
      { label: 'Telangana RTI Online Filing Portal', url: 'https://rti.telangana.gov.in' },
      { label: 'Telangana State Information Commission (TGIC)', url: 'https://tgic.telangana.gov.in' },
      { label: 'GOIR — Search Official Telangana Government Orders', url: 'https://goir.telangana.gov.in' }
    ],
    related: ['free-legal-aid-lok-adalat', 'praja-vani-grievance', 'police-fir-zero-fir']
  },
  {
    id: 'praja-vani-grievance',
    category: 'government-rural',
    subcategoryId: 'grievances-voting',
    subcategory: { en: 'Praja Vani Grievance Day & Voter ID', te: 'ప్రజా వాణి & ఓటరు సేవలు' },
    deptId: 'gad',
    officeType: 'praja-palana',
    checklistId: null,
    lastEdited: '23 December 2026',
    title: { en: 'Monday Praja Vani Grievance Day & All 33 District Collectorates', te: 'సోమవారం ప్రజా వాణి ఫిర్యాదుల దినం & అన్ని 33 జిల్లా కలెక్టరేట్లు' },
    summary: {
      en: 'How any citizen can escalate unresolved welfare, land, pension, or civic grievances directly to their District Collector every Monday at Praja Vani (or Tuesday & Friday at Praja Bhavan, Begumpet).',
      te: 'పరిష్కారం కాని సంక్షేమ, భూ, పెన్షన్ లేదా పౌర సమస్యలపై ప్రతి సోమవారం కలెక్టరేట్‌లో ప్రజా వాణి (హైదరాబాద్ ప్రజా భవన్‌లో మంగళ & శుక్ర) ద్వారా నేరుగా కలెక్టర్‌కు ఫిర్యాదు చేసే విధానం.'
    },
    facts: {
      en: [
        { label: 'District Praja Vani', value: 'Every Monday (10:30 AM – 1:30 PM)' },
        { label: 'State Praja Bhavan', value: 'Tue & Fri (10 AM – 1 PM, Begumpet)' },
        { label: 'Filing Fee', value: '₹0 (100% Free Petition)' },
        { label: 'Elderly/PwD Hyd WA', value: '7416687878' }
      ],
      te: [
        { label: 'జిల్లా ప్రజా వాణి', value: 'ప్రతి సోమవారం (10:30 AM – 1:30 PM)' },
        { label: 'రాష్ట్ర ప్రజా భవన్', value: 'మంగళ & శుక్ర (బేగంపేట)' },
        { label: 'దరఖాస్తు ఫీజు', value: '₹0 (పూర్తిగా ఉచితం)' },
        { label: 'వృద్ధులు/దివ్యాంగుల WA', value: '7416687878 (హైదరాబాద్)' }
      ]
    },
    ratesTable: {
      headers: { en: ['Praja Vani Venue', 'Schedule & Timings', 'Best Used For'], te: ['ప్రజా వాణి వేదిక', 'రోజులు & సమయాలు', 'ఎప్పుడు సంప్రదించాలి'] },
      rows: {
        en: [
          ['All 33 District Collectorates', 'Every Monday · 10:30 AM – 1:30 PM', 'Pensions, ration cards, land records, local civic delays'],
          ['GHMC Head Office & Zonal Offices', 'Every Monday · 10:30 AM – 1:30 PM', 'Property tax, roads, sanitation, building complaints'],
          ['State Praja Bhavan (Begumpet, Hyd)', 'Every Tuesday & Friday · 10:00 AM – 1:00 PM', 'State-level escalations & unresolved district grievances'],
          ['Online Tracking (prajapalana.telangana.gov.in)', '24×7 Portal · ₹0 Fee', 'Track token number & officer action-taken status']
        ],
        te: [
          ['అన్ని 33 జిల్లా కలెక్టరేట్లు', 'ప్రతి సోమవారం · 10:30 AM – 1:30 PM', 'పెన్షన్లు, రేషన్ కార్డు, భూ సమస్యలు & స్థానిక ఆలస్యాలు'],
          ['GHMC ప్రధాన & జోనల్ ఆఫీసులు', 'ప్రతి సోమవారం · 10:30 AM – 1:30 PM', 'ఆస్తి పన్ను, రోడ్లు, పారిశుద్ధ్యం & భవన ఫిర్యాదులు'],
          ['రాష్ట్ర ప్రజా భవన్ (బేగంపేట, హైదరాబాద్)', 'ప్రతి మంగళ & శుక్ర · 10:00 AM – 1:00 PM', 'రాష్ట్ర స్థాయి సమస్యలు & జిల్లాలో తీరని ఫిర్యాదులు'],
          ['ఆన్‌లైన్ ట్రాకింగ్ (prajapalana.telangana.gov.in)', '24×7 పోర్టల్ · ₹0 ఫీజు', 'టోకెన్ నంబర్‌తో అధికారి తీసుకున్న చర్య తనిఖీ']
        ]
      }
    },
    eligibility: {
      en: [
        'Open to All Citizens: Any Telangana resident facing unresolved delays in welfare schemes, pensions, ration cards, Bhu Bharati land records, or municipal services can petition completely free.',
        'Priority Counters: Separate priority seating and assistance counters operate for senior citizens, women, and Persons with Disabilities at every Collectorate and Praja Bhavan.',
        'Direct Department Escalation: Every submitted petition receives a unique Grievance Tracking Token routed straight to the concerned District Officer for time-bound action.'
      ],
      te: [
        'అందరు పౌరులకు ఉచిత అవకాశం: రేషన్ కార్డు, పెన్షన్, భూ భారతి లేదా మున్సిపల్ సేవల్లో ఆలస్యం ఎదుర్కొంటున్న ఏ తెలంగాణ పౌరుడైనా ఉచితంగా ఫిర్యాదు చేయవచ్చు.',
        'ప్రాధాన్యత కౌంటర్లు: ప్రతి కలెక్టరేట్ & ప్రజా భవన్‌లో వృద్ధులు, మహిళలు & దివ్యాంగుల కోసం ప్రత్యేక సహాయ కౌంటర్లు ఉంటాయి.',
        'ట్రాకింగ్ టోకెన్: ప్రతి ఫిర్యాదుకు కంప్యూటర్ ట్రాకింగ్ నంబర్ ఇచ్చి సంబంధిత జిల్లా అధికారికి తక్షణ చర్య కోసం పంపుతారు.'
      ]
    },
    steps: {
      en: [
        'Write a crisp one-page petition (English or Telugu) listing your name, mobile number, earlier application/MeeSeva ID, and the exact relief needed.',
        'Attach photocopies of Aadhaar and earlier receipts or rejection memos so the officer can verify immediately.',
        'Visit your District Collectorate on Monday (or Praja Bhavan, Begumpet on Tuesday/Friday) and collect the computerized Grievance Tracking Token receipt.',
        'Track department action online at prajapalana.telangana.gov.in using your token number.'
      ],
      te: [
        'మీ పేరు, మొబైల్ నంబర్, పాత అప్లికేషన్/మీసేవ ID & కోరుతున్న పరిష్కారాన్ని స్పష్టంగా ఒక పేజీలో (తెలుగు లేదా ఇంగ్లీష్‌లో) రాయండి.',
        'అధికారి వెంటనే పరిశీలించడానికి ఆధార్ కాపీ & పాత రసీదులు/తిరస్కరణ పత్రాలు జత చేయండి.',
        'సోమవారం మీ జిల్లా కలెక్టరేట్‌లో (లేదా మంగళ/శుక్ర బేగంపేట ప్రజా భవన్‌లో) సమర్పించి కంప్యూటర్ ట్రాకింగ్ టోకెన్ తీసుకోండి.',
        'prajapalana.telangana.gov.in లో మీ టోకెన్ నంబర్‌తో శాఖ తీసుకున్న చర్యను ట్రాక్ చేయండి.'
      ]
    },
    tips: {
      en: 'Elderly citizens and Persons with Disabilities in Hyderabad can use the dedicated Praja Vani WhatsApp helpline 7416687878 for priority assistance.',
      te: 'హైదరాబాద్‌లోని వృద్ధులు & దివ్యాంగులు ప్రాధాన్యత సహాయం కోసం ప్రజా వాణి వాట్సాప్ 7416687878 ను ఉపయోగించవచ్చు.'
    },
    officialLinks: [
      { label: 'Praja Vani Grievance Tracking Portal', url: 'https://prajapalana.telangana.gov.in' },
      { label: 'Telangana RTI Online Filing Portal', url: 'https://rti.telangana.gov.in' }
    ],
    related: ['voter-id-telangana', 'rti-telangana', 'rural-gram-panchayat', 'bhu-bharati-land-records']
  }
];

// Legacy bundled guide IDs superseded by atomic single-requirement splits
const SUPERSEDED_LEGACY_IDS = new Set([
  'rta-driving-licence',
  'vehicle-rc-transfer',
  'tgsrtc-free-bus',
  'fire-safety-noc',
  'food-safety-fssai',
  'basti-dawakhanas-ambulances',
  'community-caste-income-ews',
  'birth-death-certificates',
  'death-legal-heir-virasath',
  'passport-pcc-lost-docs',
  'police-fir-zero-fir',
  'free-legal-aid-lok-adalat',
  'electricity-connections',
  'hmwssb-water-supply',
  'rythu-bharosa',
  'livestock-vet-dairy-fisheries',
  'gst-professional-tax',
  'business-registration',
  'public-private-schools',
  'govt-model-gurukul-schools',
  'ssc-intermediate-certificates',
  'overseas-vidya-nidhi',
  'handlooms-nethanna-bima',
  'indira-mahila-shakti-minority',
  'sadarem-udid-disability',
  'govt-employee-ehs-pensioner-dlc',
  'deet-iti-tgpsc-sports',
  'meeseva-revenue-certificates',
  'igrs-property-deeds-wills',
  'land-survey-nala-archives',
  'ghmc-municipal-civic-pets',
  'anganwadi-arogya-lakshmi-adoption',
  'tourism-tgtdc-artist-welfare',
  'msp-paddy-micro-irrigation',
  'tribal-rofr-soura-giri',
  'police-events-arms-licence',
  'excise-event-permit-tganb',
  'tree-felling-wildlife-1926',
  'mgnregs-mission-bhagiratha',
  'she-teams-women-safety',
  'cyber-fraud-1930'
]);

export const GUIDE_ALIASES = {
  'mahalakshmi-scheme': 'mahalakshmi-lpg',
  'rythu-bharosa-bima': 'rythu-bharosa',
  'electricity-water-utilities': 'new-electricity-connection',
  'electricity-connections': 'new-electricity-connection',
  'hmwssb-water-supply': 'hmwssb-20kl-free-water',
  'environment-water-walta': 'walta-borewell-permission',
  'fire-safety-noc': 'building-fire-noc',
  'food-safety-fssai': 'fssai-food-business-licence',
  'basti-dawakhanas-ambulances': 'basti-palle-dawakhanas-diagnostics',
  'community-caste-income-ews': 'community-caste-certificate',
  'birth-death-certificates': 'birth-certificate-registration',
  'death-legal-heir-virasath': 'family-member-certificate',
  'passport-pcc-lost-docs': 'passport-police-verification',
  'free-legal-aid-lok-adalat': 'tslsa-free-legal-aid-15100',
  'lokayukta-tshrc-ombudsmen': 'telangana-lokayukta-complaints',
  'livestock-vet-dairy-fisheries': 'mobile-vet-clinic-1962',
  'gst-professional-tax': 'gst-registration-telangana',
  'business-registration': 'sole-proprietorship-setup',
  'public-private-schools': 'private-school-fee-complaints-pscms',
  'govt-model-gurukul-schools': 'gurukul-schools-tg-cet',
  'ssc-intermediate-certificates': 'ssc-10th-duplicate-correction',
  'handlooms-nethanna-bima': 'nethanna-bima-insurance',
  'indira-mahila-shakti-minority': 'indira-mahila-shakti-shg',
  'sadarem-udid-disability': 'sadarem-disability-certificate',
  'govt-employee-ehs-pensioner-dlc': 'employees-health-scheme-nehs',
  'deet-iti-tgpsc-sports': 'deet-free-job-exchange',
  'meeseva-revenue-certificates': 'residence-local-candidate-certificate',
  'igrs-property-deeds-wills': 'igrs-sale-deed-registration',
  'land-survey-nala-archives': 'f-line-land-boundary-survey',
  'ghmc-municipal-civic-pets': 'ghmc-civic-grievances',
  'anganwadi-arogya-lakshmi-adoption': 'arogya-lakshmi-anganwadi-mch',
  'tourism-tgtdc-artist-welfare': 'telangana-tourism-tgtdc',
  'msp-paddy-micro-irrigation': 'msp-paddy-500-bonus',
  'tribal-rofr-soura-giri': 'indira-soura-giri-solar-pumps',
  'police-events-arms-licence': 'police-event-loudspeaker-permit',
  'excise-event-permit-tganb': 'excise-one-day-liquor-permit',
  'tree-felling-wildlife-1926': 'tree-felling-permission-saplings',
  'mgnregs-mission-bhagiratha': 'mgnregs-100-day-work',
  'she-teams-women-safety': 'she-teams-harassment'
};

const KEPT_LEGACY_GUIDES = [
  ...EXTENDED_GUIDES,
  ...TRANSPORT_GUIDES,
  ...SAFETY_CERT_GUIDES,
  ...UTILITY_AGRI_GUIDES,
  ...HOUSING_BIZ_GUIDES,
  ...EDU_WELFARE_LABOUR_GUIDES,
  ...CIVIC_MISSING_GUIDES,
  ...AGRI_JUSTICE_MISSING_GUIDES,
  ...CORE_GUIDES
].filter(g => !SUPERSEDED_LEGACY_IDS.has(g.id));

const BASE_GUIDES = [
  ...KEPT_LEGACY_GUIDES,
  ...ATOMIC_TRANSPORT_GUIDES,
  ...ATOMIC_CERTS_GUIDES,
  ...ATOMIC_LAND_AGRI_GUIDES,
  ...ATOMIC_HOUSING_BIZ_GUIDES,
  ...ATOMIC_EHW_GUIDES,
  ...ATOMIC_UEFC_GUIDES,
  ...ATOMIC_JEG_GUIDES
].map(g => {
  const upg = EXISTING_GUIDE_UPGRADES[g.id];
  if (!upg) return { kind: 'service', ...g };
  return {
    ...g,
    kind: g.kind || upg.kind || 'service',
    fees: g.fees || upg.fees,
    howToPay: g.howToPay || upg.howToPay,
    whereToAvail: g.whereToAvail || upg.whereToAvail,
    goRef: g.goRef || upg.goRef || ''
  };
});

export const GUIDES = [
  ...BASE_GUIDES,
  ...DEPT_NEW_GUIDES
];
