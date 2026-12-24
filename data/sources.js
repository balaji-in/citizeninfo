// Primary Official Government & MeeSeva Source Grounding Registry (Verified Deep Links)
// Every entry links directly to the deepest verified official government, MeeSeva, or India Code page.

import { ATOMIC_TRANSPORT_SOURCES } from './atomic-transport.js?v=34';
import { ATOMIC_CERTS_SOURCES } from './atomic-certs.js?v=34';
import { ATOMIC_LAND_AGRI_SOURCES } from './atomic-land-agri.js?v=34';
import { ATOMIC_HOUSING_BIZ_SOURCES } from './atomic-housing-biz.js?v=34';
import { ATOMIC_EHW_SOURCES } from './atomic-edu-health-welfare.js?v=34';
import { ATOMIC_UEFC_SOURCES } from './atomic-util-emp-fam-cons.js?v=34';
import { ATOMIC_JEG_SOURCES } from './atomic-justice-env-gov.js?v=34';
import { DEPT_NEW_SOURCES } from './dept-catalog-compiled.js?v=34';

export const SOURCE_TYPES = {
  portal: { en: 'Official Dept Portal', te: 'అధికారిక శాఖ పోర్టల్' },
  meeseva: { en: 'MeeSeva / e-Governance', te: 'మీసేవ / ఇ-గవర్నెన్స్' },
  act: { en: 'Act / Government Order', te: 'చట్టం / ప్రభుత్వ ఉత్తర్వు (GO)' },
  national: { en: 'Statutory National Portal', te: 'జాతీయ అధికారిక పోర్టల్' }
};

export const GUIDE_SOURCES = {
  // ---- Housing, Renting & Property ----
  'tenant-rights-renting': [
    {
      type: 'act',
      title: { en: 'Telangana Buildings (Lease, Rent and Eviction) Control Act, 1960', te: 'తెలంగాణ భవనాల (లీజు, అద్దె & ఖాళీ) నియంత్రణ చట్టం, 1960' },
      citation: { en: 'Telangana Act No. 15 of 1960 · Sec. 7, 10 & 32', te: 'తెలంగాణ చట్టం నం. 15/1960 · సెక్షన్ 7, 10 & 32' },
      url: 'https://www.indiacode.nic.in/handle/123456789/8607',
      verify: { en: 'Read statutory Section 32 exemptions (buildings <15 years / rent >₹3,500), Section 7 advance rules, and Section 10 eviction grounds.', te: 'సెక్షన్ 32 మినహాయింపులు, సెక్షన్ 7 డిపాజిట్ & సెక్షన్ 10 నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login (Lease Stamp Duty & SRO Slot)', te: 'IGRS తెలంగాణ — లీజు స్టాంప్ డ్యూటీ & SRO స్లాట్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Log in to compute lease stamp duty (0.4% for <12 months; 0.5% + 0.2% reg fee for 1–5 yrs) and book Sub-Registrar slots.', te: 'అద్దె ఒప్పందం స్టాంప్ డ్యూటీ & SRO స్లాట్ బుకింగ్ కోసం లాగిన్ అవ్వండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Tenant Verification', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye అద్దెదారు వెరిఫికేషన్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hawk Eye page for tenant/domestic help police verification and emergency SOS.', te: 'అద్దెదారు పోలీస్ వెరిఫికేషన్ & Hawk Eye అధికారిక పేజీ.' }
    },
    {
      type: 'portal',
      title: { en: 'Cyberabad Police — Official Tenant & Domestic Help Forms', te: 'సైబరాబాద్ పోలీస్ — అద్దెదారు వెరిఫికేషన్ ఫారాలు' },
      url: 'https://www.cyberabadpolice.gov.in/information/forms.html',
      verify: { en: 'Download official Tenant Verification PDF forms for Cyberabad / IT Corridor jurisdictions.', te: 'సైబరాబాద్ పరిధి అద్దెదారు వెరిఫికేషన్ ఫారాలు డౌన్‌లోడ్ చేసుకోండి.' }
    }
  ],
  'rwa-resident-welfare': [
    {
      type: 'act',
      title: { en: 'Telangana Apartments (Promotion of Construction and Ownership) Act, 1987', te: 'తెలంగాణ అపార్ట్‌మెంట్స్ (నిర్మాణ ప్రోత్సాహం & యాజమాన్యం) చట్టం, 1987' },
      citation: { en: 'Telangana Act No. 29 of 1987 · Sec. 10, 21 & Societies Reg. Act, 2001', te: 'తెలంగాణ చట్టం నం. 29/1987 · సెక్షన్ 10, 21 & సొసైటీస్ చట్టం 2001' },
      url: 'https://www.indiacode.nic.in/handle/123456789/8604',
      verify: { en: 'Read the statutory text governing apartment associations, undivided share (UDS), and Section 21 maintenance recovery.', te: 'అపార్ట్‌మెంట్ అసోసియేషన్లు, UDS & సెక్షన్ 21 నిర్వహణ చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Societies Registration (Act No. 35 of 2001)', te: 'IGRS తెలంగాణ — సొసైటీస్ రిజిస్ట్రేషన్ (RWA)' },
      url: 'https://registration.telangana.gov.in/societyRegistration.htm',
      verify: { en: 'Direct IGRS Societies Registration page for RWA registration (₹2,000), annual committee filing (₹1,000), and MOA/Bye-law rules.', te: 'RWA రిజిస్ట్రేషన్ ఫీజు (₹2,000), వార్షిక దాఖలు & MOA నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG RERA — Search Registered Real Estate Projects', te: 'TG RERA — రిజిస్టర్డ్ ప్రాజెక్టుల శోధన' },
      url: 'https://rerait.telangana.gov.in/SearchList/Search',
      verify: { en: 'Directly verify whether a builder’s apartment or plotted project is RERA-registered before buying.', te: 'ఫ్లాట్ కొనే ముందు బిల్డర్ ప్రాజెక్ట్ RERA రిజిస్ట్రేషన్ తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG RERA — Online Complaint Filing Portal (Form-M / Form-N)', te: 'TG RERA — ఆన్‌లైన్ ఫిర్యాదు దాఖలు (Form-M / Form-N)' },
      url: 'https://complaints-rera.telangana.gov.in/',
      verify: { en: 'Direct portal to lodge builder delay, missing amenity, or corpus-fund handover complaints (₹1,000 statutory fee).', te: 'బిల్డర్ ఆలస్యం లేదా కార్పస్ ఫండ్‌పై నేరుగా ఆన్‌లైన్ ఫిర్యాదు దాఖలు చేయండి.' }
    }
  ],
  'indiramma-indlu': [
    {
      type: 'act',
      title: { en: 'Telangana Housing Dept. — Indiramma Indlu Scheme G.O.s (GOIR)', te: 'తెలంగాణ గృహ నిర్మాణ శాఖ — ఇందిరమ్మ ఇళ్ల ప్రభుత్వ ఉత్తర్వులు (GOIR)' },
      citation: { en: 'Telangana Housing Dept. G.O.s · ₹5 Lakh Stage-Wise Grant Guidelines', te: 'తెలంగాణ గృహ నిర్మాణ శాఖ G.O.లు · ₹5 లక్షల దశలవారీ సహాయం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Indiramma Indlu eligibility rules, Gram Sabha selection criteria, and 4-stage DBT release norms on GOIR.', te: 'ఇందిరమ్మ ఇళ్ల అర్హత, గ్రామ సభ ఎంపిక & 4 దశల DBT నిబంధనలు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Indiramma Indlu — Direct Applicant Status Search', te: 'ఇందిరమ్మ ఇళ్లు — దరఖాస్తు స్థితి తనిఖీ' },
      url: 'https://indirammaindlu.telangana.gov.in/applicantSearch',
      verify: { en: 'Search live L1/L2 beneficiary status using Praja Palana ID, Aadhaar, or mobile number.', te: 'ప్రజా పాలన ID లేదా ఆధార్‌తో L1/L2 స్థితి తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Indiramma Indlu — Online Grievance Submission', te: 'ఇందిరమ్మ ఇళ్లు — ఆన్‌లైన్ ఫిర్యాదుల పోర్టల్' },
      url: 'https://indirammaindlu.telangana.gov.in/grievenceLogin',
      verify: { en: 'Submit official housing verification or stage-payment grievances directly to the Housing Department.', te: 'గృహ నిర్మాణ శాఖకు నేరుగా ఆన్‌లైన్ ఫిర్యాదు సమర్పించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Housing Board (TGHB)', te: 'తెలంగాణ హౌసింగ్ బోర్డు (TGHB)' },
      url: 'https://tghb.telangana.gov.in',
      verify: { en: 'Verify urban LIG housing towers and TGHB plot/flat notifications.', te: 'పట్టణ LIG ఇళ్లు & TGHB వివరాలు పరిశీలించండి.' }
    }
  ],
  'property-tax-ghmc': [
    {
      type: 'act',
      title: { en: 'Telangana Municipalities Act, 2019 & GHMC Act, 1955 (Property Tax)', te: 'తెలంగాణ మున్సిపాలిటీల చట్టం, 2019 & GHMC చట్టం, 1955 (ఆస్తి పన్ను)' },
      citation: { en: 'Telangana Act No. 11 of 2019 · Sec. 94–108 & GHMC Act, 1955', te: 'తెలంగాణ చట్టం నం. 11/2019 · సెక్షన్ 94–108 & GHMC చట్టం 1955' },
      url: 'https://www.indiacode.nic.in/handle/123456789/15234',
      verify: { en: 'Read statutory property tax assessment, Early Bird rebate, self-assessment, and mutation provisions.', te: 'ఆస్తి పన్ను మదింపు, ఎర్లీ బర్డ్ రాయితీ & మ్యుటేషన్ చట్టపరమైన నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC — Property Tax Payments & Online Receipts', te: 'GHMC — ఆస్తి పన్ను చెల్లింపు & రసీదులు' },
      url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main',
      verify: { en: 'Directly check PTIN property tax dues, pay online, and download official GHMC tax receipts.', te: 'PTIN తో ఆస్తి పన్ను చెల్లించి రసీదులు డౌన్‌లోడ్ చేసుకోండి.' }
    },
    {
      type: 'portal',
      title: { en: 'CDMA / eMunicipal Telangana (All Non-GHMC Municipalities)', te: 'CDMA / ఇ-మున్సిపల్ తెలంగాణ (ఇతర మున్సిపాలిటీలు)' },
      url: 'https://emunicipal.telangana.gov.in',
      verify: { en: 'Pay property tax and request PTIN mutation across all Telangana municipalities outside GHMC.', te: 'GHMC వెలుపలి మున్సిపాలిటీల ఆస్తి పన్ను & మ్యుటేషన్ సేవలు చూడండి.' }
    }
  ],
  'tgbpass-building-permits': [
    {
      type: 'act',
      title: { en: 'Telangana State Building Permission Approval & Self-Certification System (TG-bPASS) Act, 2020', te: 'తెలంగాణ రాష్ట్ర భవన అనుమతి & స్వీయ ధృవీకరణ (TG-bPASS) చట్టం, 2020' },
      citation: { en: 'Telangana Act No. 12 of 2020 · Sec. 7–15 & Deemed Approval Rules', te: 'తెలంగాణ చట్టం నం. 12/2020 · సెక్షన్ 7–15 & తక్షణ అనుమతి నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+State+Building+Permission+Approval+and+Self+Certification+System+Act+2020',
      verify: { en: 'Verify statutory ₹1 instant registration (≤75 sq. yds), self-certification (≤500 sq. m), and 21-day Single Window approval timelines.', te: '₹1 తక్షణ నమోదు, స్వీయ ధృవీకరణ & 21 రోజుల సింగిల్ విండో చట్ట నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-bPASS — Official Building & Layout Permissions Portal', te: 'TG-bPASS — భవన నిర్మాణ అనుమతుల పోర్టల్' },
      url: 'https://tgbpass.telangana.gov.in/',
      verify: { en: 'Apply for ₹1 instant registration (≤75 sy), instant self-certification (≤500 sq.m), 21-day Single Window & Occupancy Certificates.', te: '₹1 తక్షణ నమోదు, స్వీయ ధృవీకరణ, 21 రోజుల అనుమతి & OC కోసం నేరుగా దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Fire Services — Integrated Provisional / Final Fire NOC', te: 'తెలంగాణ ఫైర్ సర్వీసెస్ — ఫైర్ NOC' },
      url: 'https://fire.telangana.gov.in',
      verify: { en: 'Verify Fire NOC requirements for high-rise residential (≥18m) and commercial (>15m) buildings.', te: 'బహుళ అంతస్తుల భవనాల ఫైర్ NOC నిబంధనలు చూడండి.' }
    }
  ],
  'lrs-layout-regularisation': [
    {
      type: 'act',
      title: { en: 'Telangana MA&UD Dept. — Layout Regularisation Scheme (LRS) Rules G.O.s (GOIR)', te: 'తెలంగాణ పురపాలక శాఖ (MA&UD) — LRS లేఅవుట్ రెగ్యులరైజేషన్ G.O.లు (GOIR)' },
      citation: { en: 'Telangana MA&UD Dept. LRS G.O.s · Unapproved Plot Regularisation Rules', te: 'తెలంగాణ MA&UD శాఖ LRS G.O.లు · ప్లాట్ రెగ్యులరైజేషన్ నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official LRS eligibility cut-off dates, fee slabs, open-space charges, and prohibited-land exclusions on GOIR.', te: 'LRS అర్హత గడువు, ఫీజు శ్రేణులు & నిషేధిత భూముల మినహాయింపులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'LRS Telangana — Official Layout Regularisation Portal', te: 'LRS తెలంగాణ — లేఅవుట్ రెగ్యులరైజేషన్ పోర్టల్' },
      url: 'https://lrs.telangana.gov.in/',
      verify: { en: 'Check LRS application scrutiny status, upload shortfalls, pay fees, and download LRS proceedings.', te: 'LRS స్థితి, డాక్యుమెంట్ అప్‌లోడ్ & ప్రొసీడింగ్ డౌన్‌లోడ్ కోసం నేరుగా లాగిన్ అవ్వండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Section 22A Prohibited Properties Check', te: 'IGRS తెలంగాణ — సెక్షన్ 22-A నిషేధిత ఆస్తుల జాబితా' },
      url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm',
      verify: { en: 'Confirm your survey number is NOT prohibited (Govt/Assigned/Waqf/Endowment) before paying LRS or buying a plot.', te: 'ప్లాట్ కొనే ముందు 22-A నిషేధిత జాబితాను తప్పక తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HYDRAA — Lake FTL, Buffer Zones & Asset Protection', te: 'హైడ్రా (HYDRAA) — చెరువుల FTL & బఫర్ జోన్ రక్షణ' },
      url: 'https://hydraa.telangana.gov.in',
      verify: { en: 'Verify lake FTL/buffer advisories and report encroachments in Hyderabad Metropolitan limits.', te: 'చెరువుల FTL & బఫర్ జోన్ సూచనలు చూడండి.' }
    }
  ],
  'rental-agreements-stamp-duty': [
    {
      type: 'act',
      title: { en: 'Registration Act, 1908 (Sec. 17) & Indian Stamp Act, 1899 (Telangana Art. 31)', te: 'రిజిస్ట్రేషన్ చట్టం, 1908 (సెక్షన్ 17) & తెలంగాణ స్టాంప్ చట్టం (ఆర్టికల్ 31)' },
      citation: { en: 'Central Act No. 16 of 1908 · Sec. 17(1)(d) & Stamp Act Schedule 1-A', te: 'కేంద్ర చట్టం నం. 16/1908 · సెక్షన్ 17(1)(d) & స్టాంప్ షెడ్యూల్ 1-A' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2190',
      verify: { en: 'Read Section 17(1)(d) requiring mandatory SRO registration of leases for 12 months or longer alongside Telangana Article 31 lease duty slabs.', te: '12 నెలలు & పైబడిన లీజులకు తప్పనిసరి రిజిస్ట్రేషన్ (సెక్షన్ 17(1)(d)) చదవండి.' }
    },
    {
      type: 'act',
      title: { en: 'Telangana Buildings (Lease, Rent & Eviction) Control Act, 1960', te: 'తెలంగాణ అద్దె నియంత్రణ చట్టం, 1960' },
      citation: { en: 'Telangana Act No. 15 of 1960 · Sec. 32 Exemptions', te: 'తెలంగాణ చట్టం నం. 15/1960 · సెక్షన్ 32 మినహాయింపులు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/8607',
      verify: { en: 'Verify statutory Section 32 exemptions explaining why written leases govern modern rentals.', te: 'సెక్షన్ 32 నిబంధనలను అసలు చట్టంలో చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login (Lease Stamp Duty & SRO Slot)', te: 'IGRS తెలంగాణ — లీజు స్టాంప్ డ్యూటీ & SRO స్లాట్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Compute Telangana Article 31 lease stamp duty (0.4% / 0.5%) and book SRO registration slots for ≥12 month leases.', te: 'అద్దె ఒప్పందం స్టాంప్ డ్యూటీ & SRO స్లాట్ బుకింగ్ కోసం లాగిన్ అవ్వండి.' }
    }
  ],
  'tg-rera-builder-complaints': [
    {
      type: 'act',
      title: { en: 'Real Estate (Regulation and Development) Act, 2016 (RERA) & Telangana RERA Rules', te: 'రియల్ ఎస్టేట్ (నియంత్రణ & అభివృద్ధి) చట్టం, 2016 (RERA)' },
      citation: { en: 'Central Act No. 16 of 2016 · Sec. 3, 18 (Delay Interest) & Sec. 31', te: 'కేంద్ర చట్టం నం. 16/2016 · సెక్షన్ 3, 18 & సెక్షన్ 31' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Real+Estate+Regulation+and+Development+Act+2016',
      verify: { en: 'Read Section 18 homebuyer refund/delay interest rights, Section 14(3) 5-year structural defect liability, and Section 31 complaint filing.', te: 'సెక్షన్ 18 ఆలస్య వడ్డీ/రిఫండ్ & సెక్షన్ 31 ఫిర్యాదు హక్కులను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG RERA — Search Registered Real Estate Projects', te: 'TG RERA — రిజిస్టర్డ్ ప్రాజెక్టుల శోధన' },
      url: 'https://rerait.telangana.gov.in/SearchList/Search',
      verify: { en: 'Verify project RERA registration, sanctioned floors, and completion timelines before booking.', te: 'ఫ్లాట్ కొనే ముందు బిల్డర్ ప్రాజెక్ట్ RERA నంబర్ తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG RERA — Direct Online Complaint Portal (Form-M / Form-N)', te: 'TG RERA — ఆన్‌లైన్ ఫిర్యాదు దాఖలు (Form-M / Form-N)' },
      url: 'https://complaints-rera.telangana.gov.in/',
      verify: { en: 'File statutory complaints (₹1,000 fee) for possession delays, defects, or missing amenities.', te: 'బిల్డర్ ఆలస్యం లేదా లోపాలపై నేరుగా ఆన్‌లైన్ ఫిర్యాదు చేయండి.' }
    }
  ],
  'ev-road-tax-exemption': [
    {
      type: 'act',
      title: { en: 'Telangana Transport Dept. — G.O. Ms. No. 41 (100% EV Road Tax & Reg. Waiver)', te: 'తెలంగాణ రవాణా శాఖ — G.O. Ms. No. 41 (EV 100% రోడ్ ట్యాక్స్ మినహాయింపు)' },
      citation: { en: 'Telangana G.O. Ms. No. 41 (TR&B Dept.) · MV Taxation Act Exemption', te: 'తెలంగాణ G.O. Ms. No. 41 (రవాణా శాఖ) · 100% పన్ను మినహాయింపు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana’s official G.O. Ms. No. 41 granting 100% lifetime road tax & registration waiver for pure BEVs with zero vehicle cap.', te: 'పరిమితి లేకుండా 100% EV రోడ్ ట్యాక్స్ మినహాయింపు ఇచ్చే G.O. Ms. No. 41 ను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport — Live EV 100% Exemption Dashboard (G.O. 41)', te: 'తెలంగాణ రవాణా శాఖ — EV 100% పన్ను మినహాయింపు డ్యాష్‌బోర్డ్' },
      url: 'https://transport.telangana.gov.in',
      verify: { en: 'Verify live Telangana Electric Vehicle tax-exempt registrations under G.O. Ms. No. 41.', te: 'G.O. Ms. No. 41 కింద EV పన్ను మినహాయింపు గణాంకాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department (RTA Official Portal)', te: 'తెలంగాణ రవాణా శాఖ అధికారిక పోర్టల్' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify official RTA circulars and pure Battery Electric Vehicle (BEV) eligibility rules.', te: 'అధికారిక RTA ఉత్తర్వులు & EV అర్హత నిబంధనలు చూడండి.' }
    }
  ],
  'shops-establishments-licence': [
    {
      type: 'act',
      title: { en: 'Telangana Shops and Establishments Act, 1988', te: 'తెలంగాణ దుకాణాలు & సంస్థల (షాప్స్ & ఎస్టాబ్లిష్‌మెంట్స్) చట్టం, 1988' },
      citation: { en: 'Telangana Act No. 20 of 1988 · Sec. 3, 4 & Annual Renewal Rules', te: 'తెలంగాణ చట్టం నం. 20/1988 · సెక్షన్ 3, 4 & వార్షిక రెన్యువల్ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Shops+and+Establishments+Act+1988',
      verify: { en: 'Verify 30-day mandatory establishment registration, Form-II certificate display, working hours, and renewal rules.', te: '30 రోజుల నమోదు గడువు, Form-II ప్రదర్శన & రెన్యువల్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Labour Dept — Shops Act Registration Checklist', te: 'తెలంగాణ కార్మిక శాఖ — షాప్స్ యాక్ట్ చెక్‌లిస్ట్' },
      url: 'https://labour.telangana.gov.in/Checklist.do',
      verify: { en: 'Verify documents, employee-slab annual fees, and Nov 1–Dec 1 renewal calendar.', te: 'షాప్స్ యాక్ట్ పత్రాలు & వార్షిక రెన్యువల్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Labour Online Portal (Form-I & Renewal)', te: 'తెలంగాణ కార్మిక శాఖ ఆన్‌లైన్ పోర్టల్' },
      url: 'https://labour.telangana.gov.in/',
      verify: { en: 'Register your shop/office within 30 days and download Form-II certificate online.', te: '30 రోజుల్లో ఆన్‌లైన్ నమోదు చేసి Form-II డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'municipal-trade-licence': [
    {
      type: 'act',
      title: { en: 'Telangana Municipalities Act, 2019 (Sec. 263) & GHMC Act, 1955 (Sec. 521)', te: 'తెలంగాణ మున్సిపాలిటీల చట్టం, 2019 (సెక్షన్ 263) & GHMC చట్టం (సెక్షన్ 521)' },
      citation: { en: 'Telangana Act No. 11 of 2019 · Sec. 263 & GHMC Act Sec. 521', te: 'తెలంగాణ చట్టం నం. 11/2019 · సెక్షన్ 263 & GHMC సెక్షన్ 521' },
      url: 'https://www.indiacode.nic.in/handle/123456789/15234',
      verify: { en: 'Read statutory municipal trade licensing rules, annual renewal requirements, and penalty provisions for unlicensed operations.', te: 'మున్సిపల్ ట్రేడ్ లైసెన్స్, వార్షిక రెన్యువల్ & జరిమానా చట్ట నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC — Direct Trade Licence Online Payment', te: 'GHMC — ట్రేడ్ లైసెన్స్ ఆన్‌లైన్ చెల్లింపు' },
      url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment',
      verify: { en: 'Apply for or renew Greater Hyderabad Municipal Trade Licence directly with your TIN/PTIN.', te: 'GHMC ట్రేడ్ లైసెన్స్ ఫీజును ఆన్‌లైన్‌లో నేరుగా చెల్లించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'CDMA / eMunicipal Telangana (Other Municipalities)', te: 'CDMA / ఇ-మున్సిపల్ తెలంగాణ (ఇతర మున్సిపాలిటీలు)' },
      url: 'https://emunicipal.telangana.gov.in',
      verify: { en: 'Apply for Trade Licences across all Telangana Municipalities outside GHMC.', te: 'GHMC వెలుపలి మున్సిపాలిటీల్లో ట్రేడ్ లైసెన్స్ దరఖాస్తు చేయండి.' }
    }
  ],
  'tg-ipass-industrial-clearances': [
    {
      type: 'act',
      title: { en: 'Telangana State Industrial Project Approval & Self-Certification System (TG-iPASS) Act, 2014', te: 'తెలంగాణ పారిశ్రామిక ప్రాజెక్ట్ ఆమోదం & స్వీయ ధృవీకరణ (TG-iPASS) చట్టం, 2014' },
      citation: { en: 'Telangana Act No. 3 of 2014 · Sec. 3, 11 (Right to Clearances)', te: 'తెలంగాణ చట్టం నం. 3/2014 · సెక్షన్ 3, 11 (అనుమతుల హక్కు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+State+Industrial+Project+Approval+and+Self+Certification+System+Act+2014',
      verify: { en: 'Verify the statutory Right to Single-Window Clearances within 15–30 days and automatic Deemed Approval guarantees.', te: '15–30 రోజుల్లో ఏకగవాక్ష అనుమతి & డీమ్డ్ అప్రూవల్ చట్ట హక్కులను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-iPASS — CFE Single-Window Clearances Process', te: 'TG-iPASS — CFE ఏకగవాక్ష అనుమతుల ప్రక్రియ' },
      url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx',
      verify: { en: 'Check 15–30 day statutory Deemed Approval timelines and CFE/CFO workflows.', te: '15–30 రోజుల ఏకగవాక్ష అనుమతి ప్రక్రియను నేరుగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-iPASS — New Enterprise Registration & Incentives', te: 'TG-iPASS — కొత్త నమోదు & T-IDEA / T-PRIDE రాయితీలు' },
      url: 'https://ipass.telangana.gov.in',
      verify: { en: 'Create your TG-iPASS account and apply for incentives (ipass.telangana.gov.in).', te: 'కొత్త ఖాతా తెరిచి పారిశ్రామిక రాయితీలకు దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Department of Factories Portal', te: 'తెలంగాణ కర్మాగారాల శాఖ (Factories)' },
      url: 'https://tgfactories.cgg.gov.in',
      verify: { en: 'Verify factory licences, boiler/safety compliance, and integrated annual returns.', te: 'ఫ్యాక్టరీ లైసెన్స్ & భద్రతా నిబంధనలు చూడండి.' }
    }
  ],
  'gst-professional-tax': [
    {
      type: 'portal',
      title: { en: 'Telangana Commercial Taxes — PT / GST Dealer Services', te: 'తెలంగాణ వాణిజ్య పన్నులు — PT / GST డీలర్ సేవలు' },
      url: 'https://www.tgct.gov.in/tgportal/DLRServices',
      verify: { en: 'Enroll for PTRC/PTEC, verify ₹150/₹200 salary slabs, and file monthly Professional Tax returns.', te: 'PTRC/PTEC నమోదు & నెలవారీ ప్రొఫెషనల్ ట్యాక్స్ దాఖలు చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'National GST Official Portal (100% Free Registration)', te: 'జాతీయ GST అధికారిక పోర్టల్ (ఉచిత నమోదు)' },
      url: 'https://www.gst.gov.in',
      verify: { en: 'Register for GSTIN directly without paying agent markups.', te: 'నేరుగా ఉచితంగా GSTIN నమోదు చేసుకోండి.' }
    }
  ],
  'govt-model-gurukul-schools': [
    {
      type: 'portal',
      title: { en: 'TG-CET Class 5 Gurukul Common Entrance Portal', te: 'TG-CET 5వ తరగతి గురుకుల ప్రవేశ పోర్టల్' },
      url: 'https://tgcet.cgg.gov.in',
      verify: { en: 'Apply for TGSWREIS, TGTWREIS, MJPTBCWREIS & TREIS Class 5 residential seats.', te: 'SC/ST/BC/జనరల్ గురుకుల 5వ తరగతి ప్రవేశ నోటిఫికేషన్ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TMREIS — Telangana Minorities Residential Schools', te: 'TMREIS — మైనారిటీ గురుకుల పాఠశాలలు' },
      url: 'https://www.telangana.gov.in/departments/minorities-welfare/',
      verify: { en: 'Apply for free residential minority schools across Telangana.', te: 'ఉచిత మైనారిటీ గురుకుల ప్రవేశ వివరాలు చూడండి.' }
    }
  ],
  'ssc-intermediate-certificates': [
    {
      type: 'portal',
      title: { en: 'TGBIE — Intermediate Online Student Services', te: 'TGBIE — ఇంటర్మీడియట్ ఆన్‌లైన్ విద్యార్థి సేవలు' },
      url: 'https://tgbie.cgg.gov.in/',
      verify: { en: 'Apply online for duplicate Inter pass certificates, Migration Certificates, and transcripts.', te: 'డూప్లికేట్ ఇంటర్ మెమో & మైగ్రేషన్ కోసం ఆన్‌లైన్ దరఖాస్తు.' }
    },
    {
      type: 'portal',
      title: { en: 'BSE Telangana (SSC Class 10 Board)', te: 'BSE తెలంగాణ (10వ తరగతి బోర్డు)' },
      url: 'https://bse.telangana.gov.in/',
      verify: { en: 'Verify SSC exam circulars and MeeSeva-routed duplicate/correction procedures.', te: 'SSC సర్టిఫికెట్ సవరణ & డూప్లికేట్ నిబంధనలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Forms — SSC Duplicate & Corrections', te: 'తెలంగాణ మీసేవ — SSC డూప్లికేట్ ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official MeeSeva forms for HM → MEO → DEO → BSE SSC certificate routing.', te: 'SSC డూప్లికేట్ & సవరణ అధికారిక ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'dost-degree-admissions': [
    {
      type: 'act',
      title: { en: 'Telangana Higher Education Dept. — DOST UG Admissions G.O.s (GOIR)', te: 'తెలంగాణ ఉన్నత విద్యా శాఖ — DOST డిగ్రీ ప్రవేశాల ప్రభుత్వ ఉత్తర్వులు (GOIR)' },
      citation: { en: 'Telangana Higher Education Dept. G.O.s · TGCHE DOST Regulations', te: 'తెలంగాణ ఉన్నత విద్యా శాఖ G.O.లు · TGCHE DOST నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official DOST reservation rules, fee norms, and university UG admission orders issued by Higher Education Dept.', te: 'DOST రిజర్వేషన్, ఫీజు & డిగ్రీ ప్రవేశ ప్రభుత్వ ఉత్తర్వులను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'DOST — Degree Online Services Telangana', te: 'DOST — తెలంగాణ డిగ్రీ ఆన్‌లైన్ అడ్మిషన్లు' },
      url: 'https://dost.cgg.gov.in/',
      verify: { en: 'Register with Aadhaar OTP, submit web options, and complete mandatory Online Self-Reporting.', te: 'డిగ్రీ వెబ్ ఆప్షన్స్ & ఆన్‌లైన్ సెల్ఫ్-రిపోర్టింగ్ కోసం నేరుగా వెళ్లండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePASS — Post-Matric Scholarship Links', te: 'తెలంగాణ ePASS — స్కాలర్‌షిప్ లింకులు' },
      url: 'https://telanganaepass.cgg.gov.in',
      verify: { en: 'Apply for RTF/MTF fee reimbursement after securing a DOST convener seat.', te: 'DOST కన్వీనర్ సీటు వచ్చాక ePASS స్కాలర్‌షిప్ దరఖాస్తు చేయండి.' }
    }
  ],
  'overseas-vidya-nidhi': [
    {
      type: 'portal',
      title: { en: 'Telangana ePASS — ₹20L Overseas Vidya Nidhi Portal', te: 'తెలంగాణ ePASS — ₹20L విదేశీ విద్యా నిధి పోర్టల్' },
      url: 'https://telanganaepass.cgg.gov.in/OverseasLinks.jsp',
      verify: { en: 'Direct portal for SC, ST, BC, EBC & Minority ₹20 Lakh overseas higher-education grants.', te: '₹20 లక్షల విదేశీ విద్యా నిధి దరఖాస్తు & అర్హత నిబంధనలు.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana BC Study Circles (Free UPSC/TGPSC Coaching)', te: 'తెలంగాణ BC స్టడీ సర్కిల్స్ (ఉచిత కోచింగ్)' },
      url: 'https://tgbcstudycircle.cgg.gov.in',
      verify: { en: 'Check screening dates and ₹7,000/month UPSC stipend eligibility.', te: 'UPSC/TGPSC ఉచిత కోచింగ్ & స్టైపెండ్ వివరాలు చూడండి.' }
    }
  ],
  'handlooms-nethanna-bima': [
    {
      type: 'portal',
      title: { en: 'Telangana Dept. of Handlooms & Textiles (Nethanna Bima & Bharosa)', te: 'తెలంగాణ చేనేత & జౌళి శాఖ (నేతన్న బీమా & భరోసా)' },
      url: 'http://handtex.telangana.gov.in/',
      verify: { en: 'Verify ₹5L Nethanna Bima LIC cover, ₹18,000 Nethanna Bharosa, and thrift fund rules.', te: '₹5L నేతన్న బీమా & ₹18 వేల నేతన్న భరోసా నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Handloom Weavers Cooperative Society (TGSCO)', te: 'తెలంగాణ చేనేత సహకార సంస్థ (TGSCO)' },
      url: 'https://tgsco.co.in',
      verify: { en: 'Verify cooperative weaver society membership and procurement support.', te: 'చేనేత సహకార సంఘాల సేవలను పరిశీలించండి.' }
    }
  ],
  'indira-mahila-shakti-minority': [
    {
      type: 'portal',
      title: { en: 'SERP Telangana — Rural Women SHGs & Stree Nidhi', te: 'SERP తెలంగాణ — గ్రామీణ మహిళా సంఘాలు & స్త్రీ నిధి' },
      url: 'https://serp.telangana.gov.in/',
      verify: { en: 'Verify Indira Mahila Shakti interest-free SHG loans (VLR) and rural enterprise support.', te: 'ఇందిర మహిళా శక్తి వడ్డీ లేని రుణాల వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'MEPMA Telangana — Urban Women SHG Portal', te: 'MEPMA తెలంగాణ — పట్టణ మహిళా సంఘాల పోర్టల్' },
      url: 'https://efms.serp.telangana.gov.in/MEPMATG/',
      verify: { en: 'Verify urban Town-Level Federation (TLF) SHG bank linkage and livelihood schemes.', te: 'పట్టణ మహిళా సంఘాల బ్యాంకు రుణాల వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGMFC — Indiramma Minority Mahila Yojana (₹50,000 Grant)', te: 'TGMFC — ఇందిరమ్మ మైనారిటీ మహిళా యోజన (₹50,000)' },
      url: 'https://www.tgmfc.com',
      verify: { en: 'Verify eligibility for the ₹50,000 one-time grant for vulnerable minority women.', te: 'మైనారిటీ మహిళల ₹50,000 గ్రాంట్ అర్హత & దరఖాస్తు చూడండి.' }
    }
  ],
  'sadarem-udid-disability': [
    {
      type: 'portal',
      title: { en: 'Telangana SADAREM Official Disability Portal', te: 'తెలంగాణ సదరం (SADAREM) అధికారిక పోర్టల్' },
      url: 'https://sadarem.telangana.gov.in/',
      verify: { en: 'Verify SADAREM medical board assessment slots, certificates, and ≥40% pension eligibility.', te: 'సదరం మెడికల్ బోర్డు స్లాట్లు & దివ్యాంగ సర్టిఫికెట్ తనిఖీ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'National UDID (Swavlamban) — Direct Online Application', te: 'జాతీయ UDID కార్డు — నేరుగా ఆన్‌లైన్ దరఖాస్తు' },
      url: 'https://swavlambancard.gov.in/pwd/apply',
      verify: { en: 'Apply directly online for nationwide portable UDID Disability ID Card.', te: 'దేశవ్యాప్తంగా చెల్లుబాటు అయ్యే UDID కార్డుకు నేరుగా దరఖాస్తు చేయండి.' }
    }
  ],
  'senior-citizen-maintenance-tribunal': [
    {
      type: 'act',
      title: { en: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007', te: 'తల్లిదండ్రులు & వృద్ధుల పోషణ మరియు సంక్షేమ చట్టం, 2007' },
      citation: { en: 'Central Act No. 56 of 2007 · Sec. 4–9 (RDO Tribunal) & Sec. 23', te: 'కేంద్ర చట్టం నం. 56/2007 · సెక్షన్ 4–9 (RDO ట్రిబ్యునల్) & సెక్షన్ 23' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2033',
      verify: { en: 'Read statutory RDO Maintenance Tribunal rights, 90-day disposal timeline, and Section 23 gift-deed revocation.', te: 'RDO ట్రిబ్యునల్ అధికారాలు, 90 రోజుల గడువు & సెక్షన్ 23 ఆస్తి రద్దు చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'WCD&SC Telangana — Senior Citizens & Elderline 14567', te: 'WCD&SC తెలంగాణ — వృద్ధుల సంక్షేమం (14567)' },
      url: 'https://wdcw.tg.nic.in',
      verify: { en: 'Verify District Welfare Officer contacts and Elderline 14567 support.', te: 'జిల్లా సంక్షేమ అధికారి & ఎల్డర్‌లైన్ 14567 వివరాలు చూడండి.' }
    }
  ],
  'cm-relief-fund-cmrf': [
    {
      type: 'act',
      title: { en: 'Telangana Revenue & Finance Dept. — Chief Minister’s Relief Fund (CMRF) G.O.s (GOIR)', te: 'తెలంగాణ రెవెన్యూ & ఆర్థిక శాఖ — ముఖ్యమంత్రి సహాయనిధి (CMRF) ఉత్తర్వులు (GOIR)' },
      citation: { en: 'Telangana Revenue Dept. CMRF G.O.s · Medical Reimbursement & LOC Norms', te: 'తెలంగాణ రెవెన్యూ శాఖ CMRF G.O.లు · వైద్య రీయింబర్స్‌మెంట్ & LOC నియమాలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official CMRF sanction guidelines, required hospital bill verifications, and Letter of Credit (LOC) rules on GOIR.', te: 'CMRF మంజూరు మార్గదర్శకాలు, ఆసుపత్రి బిల్లు తనిఖీ & LOC నిబంధనలు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Chief Minister’s Relief Fund (CMRF) Official Portal', te: 'తెలంగాణ ముఖ్యమంత్రి సహాయనిధి (CMRF) పోర్టల్' },
      url: 'https://cmrf.telangana.gov.in',
      verify: { en: 'Track CMRF hospital bill reimbursement and Letter of Credit (LOC) status online.', te: 'CMRF వైద్య రీయింబర్స్‌మెంట్ & LOC స్థితిని ఆన్‌లైన్‌లో తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Rajiv Aarogyasri ASRI 2.0 (Check Covered Packages First)', te: 'రాజీవ్ ఆరోగ్యశ్రీ ASRI 2.0' },
      url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/',
      verify: { en: 'Confirm whether your hospital procedure is already covered cashless under Aarogyasri.', te: 'మీ చికిత్స ఆరోగ్యశ్రీలో ఉందో లేదో ముందుగా తనిఖీ చేయండి.' }
    }
  ],
  'govt-employee-ehs-pensioner-dlc': [
    {
      type: 'portal',
      title: { en: 'Telangana New Employees Health Scheme (NEHS)', te: 'తెలంగాణ ఉద్యోగుల ఆరోగ్య పథకం (NEHS)' },
      url: 'https://nehs.telangana.gov.in/',
      verify: { en: 'Download digital NEHS health cards, check network hospitals, and manage dependents.', te: 'NEHS హెల్త్ కార్డు డౌన్‌లోడ్ & నెట్‌వర్క్ ఆసుపత్రులు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Journalist Health Scheme (JHS)', te: 'తెలంగాణ జర్నలిస్ట్ హెల్త్ స్కీమ్ (JHS)' },
      url: 'https://jhs.telangana.gov.in',
      verify: { en: 'Cashless health coverage portal for state-accredited working journalists.', te: 'జర్నలిస్టుల నగదు రహిత వైద్య పథకం పోర్టల్.' }
    },
    {
      type: 'national',
      title: { en: 'Jeevan Pramaan — Digital Life Certificate for Pensioners', te: 'జీవన్ ప్రమాణ్ — పెన్షనర్ల డిజిటల్ లైఫ్ సర్టిఫికెట్' },
      url: 'https://jeevanpramaan.gov.in/',
      verify: { en: 'Submit annual pensioner Life Certificate from home via Aadhaar face authentication.', te: 'ఇంట్లో నుండే ఫేస్ ఆథెంటికేషన్ ద్వారా లైఫ్ సర్టిఫికెట్ సమర్పించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana IFMIS Treasuries & Pensioner Slips', te: 'తెలంగాణ IFMIS ట్రెజరీ & పెన్షన్ స్లిప్లు' },
      url: 'https://ifmis.telangana.gov.in',
      verify: { en: 'Download employee payslips, monthly pension slips, and pay Cyber Treasury e-challans.', te: 'పేస్లిప్లు, పెన్షన్ స్లిప్లు & సైబర్ ట్రెజరీ చలాన్లు.' }
    }
  ],
  'construction-workers-tbocwwb': [
    {
      type: 'act',
      title: { en: 'Building and Other Construction Workers (RE&CS) Act, 1996', te: 'భవన & ఇతర నిర్మాణ కార్మికుల (ఉపాధి నియంత్రణ & సేవా షరతుల) చట్టం, 1996' },
      citation: { en: 'Central Act No. 27 of 1996 · Sec. 12–22 & Telangana BOCW Rules', te: 'కేంద్ర చట్టం నం. 27/1996 · సెక్షన్ 12–22 & తెలంగాణ BOCW నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Building+and+Other+Construction+Workers+Act+1996',
      verify: { en: 'Read statutory beneficiary registration (90 days work), welfare board benefits, and accident/maternity assistance mandates.', te: '90 రోజుల పని నమోదు అర్హత, బోర్డు ప్రయోజనాలు & ప్రమాద/ప్రసూతి సహాయం చట్టం చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TBOCWWB — Telangana Construction Workers Welfare Board', te: 'TBOCWWB — తెలంగాణ భవన నిర్మాణ కార్మికుల బోర్డు' },
      url: 'https://tbocwwb.telangana.gov.in/',
      verify: { en: 'Verify worker registration, ₹6L accidental death cover, and ₹30k marriage/maternity grants.', te: 'నిర్మాణ కార్మిక నమోదు, ₹6L బీమా & ₹30 వేల సహాయం చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Labour Dept — Forms & Downloads', te: 'తెలంగాణ కార్మిక శాఖ — ఫారాలు & డౌన్‌లోడ్లు' },
      url: 'https://labour.telangana.gov.in/downloads.do',
      verify: { en: 'Download official construction worker claim and renewal forms.', te: 'నిర్మాణ కార్మిక క్లెయిమ్ & రెన్యువల్ ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'deet-iti-tgpsc-sports': [
    {
      type: 'portal',
      title: { en: 'TGPSC — Telangana Public Service Commission (Govt Jobs & OTR)', te: 'TGPSC — తెలంగాణ ప్రభుత్వ ఉద్యోగాలు & OTR' },
      url: 'https://tgpsc.gov.in/',
      verify: { en: 'Complete One-Time Registration (OTR) and view live Telangana Government job notifications.', te: 'OTR పూర్తి చేసి ప్రభుత్వ ఉద్యోగ నోటిఫికేషన్లు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'DEET — Digital Employment Exchange of Telangana', te: 'DEET — తెలంగాణ డిజిటల్ ఉపాధి మార్పిడి' },
      url: 'https://www.tsdeet.com/',
      verify: { en: 'Create a free job seeker profile for verified Telangana private jobs and job melas.', te: 'తెలంగాణ ప్రైవేట్ ఉద్యోగాలకు ఉచితంగా నమోదు చేసుకోండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Government ITI Admissions & SATG Sports Quota', te: 'తెలంగాణ ప్రభుత్వ ITI ప్రవేశాలు & 2% స్పోర్ట్స్ కోటా' },
      url: 'https://iti.telangana.gov.in/',
      verify: { en: 'Apply for Govt ITI technical trades and verify 2% Sports Quota on satg.telangana.gov.in.', te: 'ప్రభుత్వ ITI ప్రవేశాలు & 2% స్పోర్ట్స్ కోటా వివరాలు చూడండి.' }
    }
  ],
  'meeseva-revenue-certificates': [
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Revenue Certificate Application Forms', te: 'తెలంగాణ మీసేవ — రెవెన్యూ ధృవపత్రాల ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official forms for Residence, No Earning Member, Gap, and Agricultural Income certificates.', te: 'నివాస, నో ఎర్నింగ్, గ్యాప్ & వ్యవసాయ ఆదాయ ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Live Application Status Tracker', te: 'తెలంగాణ మీసేవ — దరఖాస్తు స్థితి తనిఖీ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track 7-day Tahsildar/MRO approval using your MeeSeva Application Number.', te: 'మీసేవ నంబర్‌తో తహసీల్దార్ ఆమోద స్థితి తనిఖీ చేయండి.' }
    }
  ],
  'igrs-property-deeds-wills': [
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Encumbrance Certificate (EC) Direct Search', te: 'IGRS తెలంగాణ — EC (ఎన్‌కంబరెన్స్) శోధన' },
      url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm',
      verify: { en: 'Pull free online EC transaction history before signing any sale, gift, or partition deed.', te: 'ఆస్తి లావాదేవీ చరిత్రను (EC) ఉచితంగా తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Official Market Value & Duty Lookup', te: 'IGRS తెలంగాణ — మార్కెట్ విలువ తనిఖీ' },
      url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm',
      verify: { en: 'Verify official government market values across all SROs to calculate Sale/Gift/Partition duty.', te: 'అధికారిక మార్కెట్ విలువ ఆధారంగా స్టాంప్ డ్యూటీ లెక్కించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Citizen Login (Slot Booking & Certified Copies)', te: 'IGRS తెలంగాణ — సిటిజన్ లాగిన్ & SRO స్లాట్' },
      url: 'https://registration.telangana.gov.in/auth_login.htm',
      verify: { en: 'Book Sub-Registrar slots for Sale, Gift, Partition, Will registration, or Certified Copies (CC).', te: 'సేల్/గిఫ్ట్/వీలునామా స్లాట్ బుకింగ్ & సర్టిఫైడ్ కాపీల కోసం లాగిన్ అవ్వండి.' }
    }
  ],
  'land-survey-nala-archives': [
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana (F-Line Survey & NALA Conversion)', te: 'భూ భారతి తెలంగాణ (F-Line సర్వే & NALA మార్పిడి)' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Apply for NALA agricultural-to-non-agricultural land conversion and survey services.', te: 'NALA మార్పిడి & భూ సర్వే సేవల కోసం భూ భారతి పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Archives & Research Institute (Tarnaka)', te: 'తెలంగాణ స్టేట్ ఆర్కైవ్స్ (తార్నాక)' },
      url: 'https://tgarchives.org',
      verify: { en: 'Verify procedure for certified copies of pre-1950s Sethwar and 1954–55 Khasra Pahani records.', te: 'పాత సేత్వార్ & 1954–55 ఖాస్రా పహాణీ సర్టిఫైడ్ కాపీల వివరాలు.' }
    }
  ],
  'msp-paddy-micro-irrigation': [
    {
      type: 'portal',
      title: { en: 'Telangana Paddy Procurement Portal (OPMS — MSP + ₹500 Bonus)', te: 'తెలంగాణ ధాన్యం కొనుగోలు పోర్టల్ (₹500 సన్న వడ్ల బోనస్)' },
      url: 'https://pps.telangana.gov.in',
      verify: { en: 'Track Paddy Procurement Centre (PPC) sales, truck sheets, and ₹500 fine-rice bonus payouts.', te: 'కొనుగోలు కేంద్రాల వివరాలు & ₹500 బోనస్ చెల్లింపు స్థితి చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Horticulture Dept — TGMIP Micro-Irrigation (70%–90% Subsidy)', te: 'తెలంగాణ ఉద్యాన శాఖ — TGMIP డ్రిప్ సబ్సిడీ' },
      url: 'https://horticulturedept.telangana.gov.in',
      verify: { en: 'Apply for 90% (SC/ST), 80% (BC/Small), and 70% (Others) drip/sprinkler irrigation subsidy.', te: 'డ్రిప్ & స్ప్రింక్లర్ సబ్సిడీ అర్హత & ఆన్‌లైన్ దరఖాస్తు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Agricultural Marketing (Rythu Bazars) & Soil Health Card', te: 'తెలంగాణ వ్యవసాయ మార్కెటింగ్ & భూసార కార్డు' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Check Rythu Bazar rates, e-NAM mandis (enam.gov.in), and soil testing (soilhealth.dac.gov.in).', te: 'రైతు బజార్ ధరలు, e-NAM & భూసార పరీక్ష వివరాలు చూడండి.' }
    }
  ],
  'tribal-rofr-soura-giri': [
    {
      type: 'portal',
      title: { en: 'Telangana Tribal Welfare Department (ITDA, RoFR & Indira Soura Giri)', te: 'తెలంగాణ గిరిజన సంక్షేమ శాఖ (ITDA & ఇందిర సౌర గిరి)' },
      url: 'https://www.telangana.gov.in/departments/tribal-welfare/',
      verify: { en: 'Verify Indira Soura Giri 100% solar pump sets for RoFR patta holders, ITDA services, and GCC.', te: 'RoFR పోడు పట్టా రైతులకు 100% ఉచిత సోలార్ పంపులు & ITDA సేవలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-CET — Tribal Welfare Gurukul Admissions (TGTWREIS)', te: 'TG-CET — గిరిజన గురుకుల ప్రవేశాలు' },
      url: 'https://tgcet.cgg.gov.in',
      verify: { en: 'Free residential schooling admissions for ST students across Telangana.', te: 'గిరిజన విద్యార్థుల ఉచిత గురుకుల ప్రవేశ వివరాలు.' }
    }
  ],
  'disaster-relief-sdrf-exgratia': [
    {
      type: 'act',
      title: { en: 'Disaster Management Act, 2005 & Telangana SDRF Ex-Gratia G.O.s', te: 'విపత్తు నిర్వహణ చట్టం, 2005 & తెలంగాణ SDRF పరిహార ఉత్తర్వులు' },
      citation: { en: 'Central Act No. 53 of 2005 · Sec. 48 (SDRF) & TG Revenue DM G.O.s', te: 'కేంద్ర చట్టం నం. 53/2005 · సెక్షన్ 48 (SDRF) & తెలంగాణ విపత్తు G.O.లు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Disaster+Management+Act+2005',
      verify: { en: 'Verify statutory State Disaster Response Fund (SDRF) relief powers alongside Telangana’s enhanced ₹5L ex-gratia and crop-loss norms.', te: 'రాష్ట్ర విపత్తు ప్రతిస్పందన నిధి (SDRF) చట్ట నిబంధనలు & పరిహార అధికారాలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Portal — Revenue Disaster Management (SDRF ₹5L)', te: 'తెలంగాణ రాష్ట్ర పోర్టల్ — విపత్తు పరిహారం (SDRF ₹5L)' },
      url: 'https://www.telangana.gov.in',
      verify: { en: 'Verify state ex-gratia relief orders (₹5L human loss / ₹10,000/acre crop damage) and Collectorate desks.', te: 'విపత్తు పరిహార ఉత్తర్వులు & కలెక్టరేట్ కంట్రోల్ రూమ్ (1077) వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGDPS — Live Mandal Rainfall, Flood & Lightning Bulletins', te: 'TGDPS — మండల స్థాయి వర్షపాతం & పిడుగు హెచ్చరికలు' },
      url: 'https://www.telangana.gov.in/departments/planning/',
      verify: { en: 'Check official mandal rainfall records supporting flood/unseasonal rain crop-loss claims.', te: 'అధికారిక మండల వర్షపాతం & వాతావరణ రికార్డులను తనిఖీ చేయండి.' }
    }
  ],
  'ghmc-municipal-civic-pets': [
    {
      type: 'portal',
      title: { en: 'GHMC Official Portal (Civic Grievances & Pet Dog Licence)', te: 'GHMC అధికారిక పోర్టల్ (పౌర ఫిర్యాదులు & పెట్ లైసెన్స్)' },
      url: 'https://www.ghmc.gov.in',
      verify: { en: 'Access MyGHMC civic tickets (040-2111 1111), streetlights, sanitation, and Pet Dog Licence.', te: 'MyGHMC ఫిర్యాదులు, వీధి దీపాలు & పెట్ డాగ్ లైసెన్స్ సేవలు.' }
    },
    {
      type: 'portal',
      title: { en: 'CDMA / eMunicipal Telangana (Other ULB Water Taps & Civic)', te: 'CDMA / ఇ-మున్సిపల్ తెలంగాణ (ఇతర మున్సిపాలిటీలు)' },
      url: 'https://emunicipal.telangana.gov.in',
      verify: { en: 'Apply for municipal water tap connections, mutations, and civic services outside GHMC.', te: 'GHMC వెలుపలి మున్సిపాలిటీల నల్లా కనెక్షన్ & పౌర సేవలు.' }
    }
  ],
  'ssmms-online-sand-booking': [
    {
      type: 'act',
      title: { en: 'Telangana State Sand Mining Rules, 2015 & Industries (Mines) G.O.s (GOIR)', te: 'తెలంగాణ రాష్ట్ర ఇసుక తవ్వకాల నిబంధనలు, 2015 & గనుల శాఖ G.O.లు (GOIR)' },
      citation: { en: 'Telangana Industries & Commerce (Mines) G.O.s · Sand Policy & SSMMS Rules', te: 'తెలంగాణ గనుల శాఖ G.O.లు · ఇసుక విధానం & SSMMS నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana Sand Policy orders, TGMDC stockyard pricing rules, and free Indiramma housing sand allotments on GOIR.', te: 'తెలంగాణ ఇసుక విధానం, TGMDC ధరల నియమాలు & ఉచిత ఇసుక ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'SSMMS — Direct Online Sand Booking Portal (TGMDC)', te: 'SSMMS — ఆన్‌లైన్ ఇసుక బుకింగ్ పోర్టల్ (TGMDC)' },
      url: 'https://sand.telangana.gov.in',
      verify: { en: 'Book government-priced sand directly from TGMDC stockyards and reaches with GPS tracking.', te: 'ప్రభుత్వ ధరకే నేరుగా TGMDC ఇసుకను ఆన్‌లైన్‌లో బుక్ చేసుకోండి.' }
    },
    {
      type: 'portal',
      title: { en: 'SSMMS — Customer Registration & Order Tracking (155242)', te: 'SSMMS — కస్టమర్ నమోదు & ఆర్డర్ ట్రాకింగ్ (155242)' },
      url: 'https://sand.telangana.gov.in',
      verify: { en: 'Register with mobile OTP and track sand delivery orders (TrackOrder.aspx?TS=O).', te: 'మొబైల్ OTP తో నమోదు చేసి ఇసుక ఆర్డర్ స్థితిని ట్రాక్ చేయండి.' }
    }
  ],
  'anganwadi-arogya-lakshmi-adoption': [
    {
      type: 'portal',
      title: { en: 'Telangana WDCW — Anganwadi & Arogya Lakshmi Portal', te: 'తెలంగాణ WDCW — అంగన్‌వాడీ & ఆరోగ్య లక్ష్మి పోర్టల్' },
      url: 'https://awc.tgwdcw.in',
      verify: { en: 'Verify universal daily hot meals, eggs, milk, and Balamrutham entitlements at Telangana Anganwadis.', te: 'అంగన్‌వాడీల్లో ఆరోగ్య లక్ష్మి భోజనం, గుడ్లు, పాలు & బాలామృతం వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana MCH Nutrition Kit Portal', te: 'తెలంగాణ MCH న్యూట్రిషన్ కిట్ పోర్టల్' },
      url: 'https://mchkit.telangana.gov.in',
      verify: { en: 'Verify maternal care kits and government hospital delivery benefits.', te: 'ప్రభుత్వ ఆసుపత్రి ప్రసవ కిట్లు & మాతృ సంరక్షణ వివరాలు.' }
    },
    {
      type: 'national',
      title: { en: 'CARA — Central Adoption Resource Authority (Legal Adoption Only)', te: 'CARA — చట్టబద్ధ దత్తత అధికారిక పోర్టల్' },
      url: 'https://cara.wcd.gov.in',
      verify: { en: 'Register directly for legal in-country child adoption (private hospital adoptions are illegal).', te: 'చట్టబద్ధమైన దత్తత కోసం ఇక్కడ మాత్రమే నమోదు చేసుకోండి.' }
    }
  ],
  'legal-metrology-mrp-weights': [
    {
      type: 'act',
      title: { en: 'Legal Metrology Act, 2009 & Packaged Commodities Rules, 2011', te: 'లీగల్ మెట్రాలజీ చట్టం, 2009 & ప్యాకేజ్డ్ కమోడిటీస్ రూల్స్, 2011' },
      citation: { en: 'Central Act No. 1 of 2010 · Sec. 18, 24 & PCR Rule 18 (MRP Ban)', te: 'కేంద్ర చట్టం నం. 1/2010 · సెక్షన్ 18, 24 & MRP నిబంధన 18' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Legal+Metrology+Act+2009',
      verify: { en: 'Read statutory prohibition on charging above printed MRP, mandatory scale stamping, and penalties for short delivery.', te: 'అధిక MRP నిషేధం, తూకం యంత్రాల ముద్రణ & తక్కువ కొలత జరిమానాలను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Legal Metrology — Online MRP & Petrol Bunk Complaints', te: 'తెలంగాణ లీగల్ మెట్రాలజీ — MRP & పెట్రోల్ బంక్ ఫిర్యాదులు' },
      url: 'https://tglm.cgg.gov.in/',
      verify: { en: 'File complaints against above-MRP sales, short fuel delivery, or tampered weighing scales.', te: 'అధిక MRP, తక్కువ పెట్రోల్ & తూకం మోసాలపై ఆన్‌లైన్ ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Consumer Helpline (1915) — Citizen Grievance Login', te: 'జాతీయ వినియోగదారుల హెల్ప్‌లైన్ (1915)' },
      url: 'https://consumerhelpline.gov.in/user/',
      verify: { en: 'Escalate retail/theatre overcharging and track refund resolution.', te: 'అధిక ధర వసూలుపై 1915 లో ఫిర్యాదు నమోదు చేయండి.' }
    }
  ],
  'chit-funds-safety-tchits': [
    {
      type: 'act',
      title: { en: 'Chit Funds Act, 1982 (as amended in 2019) & Telangana Chit Fund Rules', te: 'చిట్ ఫండ్స్ చట్టం, 1982 (2019 సవరణ) & తెలంగాణ చిట్ ఫండ్ నిబంధనలు' },
      citation: { en: 'Central Act No. 40 of 1982 · Sec. 4, 20 (100% Security), 21 & 64', te: 'కేంద్ర చట్టం నం. 40/1982 · సెక్షన్ 4, 20 (100% సెక్యూరిటీ), 21 & 64' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Chit+Funds+Act+1982',
      verify: { en: 'Read Section 4 prior sanction, Section 20 mandatory 100% security deposit, Section 21 max 7% commission, and Section 64 Registrar arbitration.', te: 'సెక్షన్ 4 అనుమతి, సెక్షన్ 20 100% సెక్యూరిటీ, 7% కమిషన్ & సెక్షన్ 64 ఆర్బిట్రేషన్ చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'T-Chits — Official Telangana Chit Fund Verification Portal', te: 'T-Chits — తెలంగాణ చిట్ ఫండ్స్ అధికారిక తనిఖీ' },
      url: 'https://registration.telangana.gov.in',
      verify: { en: 'Verify Prior Sanction Order, Commencement Certificate, and 100% security deposit before joining a chit.', te: 'చిట్టీలో చేరే ముందు ఆ సంస్థకు అధికారిక అనుమతి ఉందో లేదో తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police Citizen Login (Report Chit Fraud)', te: 'తెలంగాణ పోలీస్ — చిట్ మోసం ఫిర్యాదు' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Report unregistered private chit defaults or cheating to local police.', te: 'అక్రమ చిట్ మోసాలపై పోలీసులకు ఫిర్యాదు చేయండి.' }
    }
  ],
  'police-events-arms-licence': [
    {
      type: 'portal',
      title: { en: 'Telangana Police Citizen Login (Event & Loudspeaker Permits)', te: 'తెలంగాణ పోలీస్ — ఈవెంట్ & లౌడ్‌స్పీకర్ అనుమతులు' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Apply for public event, procession, and pandal permissions across Telangana.', te: 'సభలు, ఊరేగింపులు & పండల్స్ అనుమతి కోసం ఆన్‌లైన్ లాగిన్.' }
    },
    {
      type: 'national',
      title: { en: 'NDAL-ALIS — National Arms Licence Application Portal', te: 'NDAL-ALIS — జాతీయ ఆర్మ్స్ లైసెన్స్ పోర్టల్' },
      url: 'https://ndal-alis.gov.in',
      verify: { en: 'Apply for new Arms Licence, UIN verification, or periodic renewal online.', te: 'కొత్త ఆర్మ్స్ లైసెన్స్ & రెన్యువల్ కోసం జాతీయ పోర్టల్.' }
    }
  ],
  'excise-event-permit-tganb': [
    {
      type: 'portal',
      title: { en: 'Telangana Prohibition & Excise Dept (One-Day Event Permit EP-1)', te: 'తెలంగాణ ఎక్సైజ్ శాఖ (వన్-డే ఈవెంట్ పర్మిట్ EP-1)' },
      url: 'https://excise.telangana.gov.in/',
      verify: { en: 'Apply for Form EP-1 party/wedding liquor permits and report MRP/illicit liquor (1800-425-2523).', te: 'Form EP-1 ఈవెంట్ పర్మిట్ & ఎక్సైజ్ ఫిర్యాదుల పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'TGANB / EAGLE Force — Anti-Narcotics Reporting (1908)', te: 'TGANB / EAGLE ఫోర్స్ — డ్రగ్స్ ఫిర్యాదు (1908)' },
      url: 'https://eagleforce.tspolice.gov.in/',
      verify: { en: 'Report narcotics peddling or drug abuse 100% confidentially (Toll-Free 1908 / WA 87126 71111).', te: 'గంజాయి & డ్రగ్స్ సమాచారాన్ని 100% గోప్యంగా తెలియజేయండి.' }
    }
  ],
  'anti-corruption-acb-1064': [
    {
      type: 'act',
      title: { en: 'Prevention of Corruption Act, 1988 (as amended in 2018)', te: 'అవినీతి నిరోధక చట్టం, 1988 (2018 సవరణ)' },
      citation: { en: 'Central Act No. 49 of 1988 · Sec. 7 (Bribery), 13 & 17A', te: 'కేంద్ర చట్టం నం. 49/1988 · సెక్షన్ 7 (లంచం), 13 & 17A' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Prevention+of+Corruption+Act+1988',
      verify: { en: 'Read statutory offences and penalties for public servants or intermediaries demanding undue advantage/bribes.', te: 'ప్రభుత్వ ఉద్యోగులు లేదా మధ్యవర్తులు లంచం అడగడంపై చట్టపరమైన శిక్షలను చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Anti-Corruption Bureau (ACB — Toll-Free 1064)', te: 'తెలంగాణ అవినీతి నిరోధక శాఖ (ACB — 1064)' },
      url: 'https://acb.telangana.gov.in/',
      verify: { en: 'Official ACB portal & confidential bribery trap contacts (1064 · WhatsApp +91 94404 46106).', te: 'లంచం డిమాండ్‌పై 1064 & వాట్సాప్ +91 94404 46106 అధికారిక వివరాలు.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Lokayukta (Public Servant Maladministration)', te: 'తెలంగాణ లోకాయుక్త' },
      url: 'https://lokayukta.telangana.gov.in',
      verify: { en: 'File statutory Form I/II complaints against abuse of official power.', te: 'అధికార దుర్వినియోగంపై లోకాయుక్తలో ఫిర్యాదు విధానం.' }
    }
  ],
  'walta-borewell-permission': [
    {
      type: 'act',
      title: { en: 'Telangana Water, Land and Trees Act (WALTA), 2002', te: 'తెలంగాణ నీరు, భూమి & చెట్ల పరిరక్షణ (WALTA) చట్టం, 2002' },
      citation: { en: 'Telangana Act No. 10 of 2002 · Sec. 8, 10 & WALTA Rules, 2004', te: 'తెలంగాణ చట్టం నం. 10/2002 · సెక్షన్ 8, 10 & WALTA రూల్స్ 2004' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Water+Land+and+Trees+Act+2002',
      verify: { en: 'Read Section 10 (250m borewell spacing from public drinking-water sources), Form 2/3 permits, and over-exploited zone rules.', te: 'సెక్షన్ 10 బోర్‌వెల్ 250మీ దూర నిబంధన & ఫారమ్ 2/3 అనుమతుల అసలు చట్టం చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Forms — WALTA Form 2 Borewell Permission', te: 'తెలంగాణ మీసేవ — WALTA ఫారమ్ 2 బోర్‌వెల్ దరఖాస్తు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official Form 2 borewell permit application for Tahsildar/Ground Water approval.', te: 'బోర్‌వెల్ అనుమతి ఫారమ్-2 అధికారికంగా డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'tree-felling-wildlife-1926': [
    {
      type: 'portal',
      title: { en: 'Telangana Forest Department (Tree Permits, Saplings & 1926)', te: 'తెలంగాణ అటవీ శాఖ (చెట్ల అనుమతి & 1926)' },
      url: 'https://forests.telangana.gov.in',
      verify: { en: 'Verify G.O. Ms. No. 61 Form-13 tree-felling permissions, free saplings, and 1926 wildlife rescue.', te: 'చెట్ల నరికివేత అనుమతి, ఉచిత మొక్కలు & 1926 వన్యప్రాణి రక్షణ.' }
    },
    {
      type: 'act',
      title: { en: 'India Code — Telangana WALTA Act, 2002 (Tree Protection)', te: 'ఇండియా కోడ్ — తెలంగాణ WALTA చట్టం 2002' },
      citation: { en: 'Telangana Act No. 10 of 2002 · Tree Protection Rules', te: 'తెలంగాణ చట్టం నం. 10/2002 · చెట్ల రక్షణ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Water+Land+and+Trees+Act+2002',
      verify: { en: 'Verify statutory compensatory plantation rules and fines for illegal felling.', te: 'చెట్ల రక్షణ & ప్రత్యామ్నాయ మొక్కల చట్టపరమైన నిబంధనలు.' }
    }
  ],
  'tgpcb-pollution-complaints': [
    {
      type: 'act',
      title: { en: 'Air (Prevention & Control of Pollution) Act, 1981 & Water Act, 1974', te: 'గాలి (కాలుష్య నివారణ & నియంత్రణ) చట్టం, 1981 & నీటి చట్టం, 1974' },
      citation: { en: 'Central Acts No. 14 of 1981 & 6 of 1974 · Noise Pollution Rules, 2000', te: 'కేంద్ర చట్టాలు 14/1981 & 6/1974 · శబ్ద కాలుష్య నిబంధనలు 2000' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Air+Prevention+and+Control+of+Pollution+Act+1981',
      verify: { en: 'Verify Pollution Control Board inspection, sampling, closure-direction powers, and citizen complaint rights.', te: 'కాలుష్య నియంత్రణ మండలి తనిఖీ, నమూనా పరీక్ష & మూసివేత అధికారాలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGPCB Janavani — Direct Online Pollution Complaint Portal (10741)', te: 'TGPCB జనవాణి — ఆన్‌లైన్ కాలుష్య ఫిర్యాదు పోర్టల్ (10741)' },
      url: 'https://telangana-ccr.glensserver.com/',
      verify: { en: 'Upload geo-tagged photos of industrial smoke, chemical effluents, or noise and track Task Force action.', te: 'గాలి, నీరు & శబ్ద కాలుష్యంపై నేరుగా ఫోటోతో ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Pollution Control Board (TGPCB Official)', te: 'తెలంగాణ కాలుష్య నియంత్రణ మండలి (TGPCB)' },
      url: 'https://tspcb.cgg.gov.in',
      verify: { en: 'Verify air/water quality standards, CFE/CFO consents, and regional office contacts.', te: 'కాలుష్య ప్రమాణాలు & ప్రాంతీయ కార్యాలయాల వివరాలు చూడండి.' }
    }
  ],
  'voter-id-telangana': [
    {
      type: 'act',
      title: { en: 'Representation of the People Act, 1950 & Registration of Electors Rules, 1960', te: 'ప్రజా ప్రాతినిధ్య చట్టం, 1950 & ఓటర్ల నమోదు నిబంధనలు, 1960' },
      citation: { en: 'Central Act No. 43 of 1950 · Sec. 14–23 & Electors Rules, 1960', te: 'కేంద్ర చట్టం నం. 43/1950 · సెక్షన్ 14–23 & ఓటర్ల నమోదు నియమాలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Representation+of+the+People+Act+1950',
      verify: { en: 'Verify statutory four qualifying dates (Jan 1, Apr 1, Jul 1, Oct 1), Form 6 enrolment, and Form 8 residence shift rules.', te: 'ఏడాదిలో 4 అర్హత తేదీలు, ఫారమ్ 6 నమోదు & ఫారమ్ 8 మార్పు చట్ట నిబంధనలు చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'ECI Voters’ Service Portal (Form 6, Form 8 & e-EPIC Download)', te: 'జాతీయ ఓటర్ల పోర్టల్ (ఫారమ్ 6, ఫారమ్ 8 & e-EPIC)' },
      url: 'https://voters.eci.gov.in/',
      verify: { en: 'Register as a new voter, shift constituency address, fix spelling, or download instant e-EPIC.', te: 'కొత్త ఓటరు నమోదు, చిరునామా మార్పు & e-EPIC డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Chief Electoral Officer (CEO) Telangana — Electoral Rolls', te: 'CEO తెలంగాణ — ఓటరు జాబితా తనిఖీ' },
      url: 'https://ceotelangana.nic.in',
      verify: { en: 'Search Telangana constituency rolls, polling stations, and BLO contacts (Helpline 1950).', te: 'తెలంగాణ ఓటరు జాబితా & పోలింగ్ కేంద్రం వివరాలు చూడండి.' }
    }
  ],
  'mgnregs-mission-bhagiratha': [
    {
      type: 'portal',
      title: { en: 'Telangana MGNREGS Official Portal (100-Day Work & Muster Rolls)', te: 'తెలంగాణ MGNREGS అధికారిక పోర్టల్ (ఉపాధి హామీ)' },
      url: 'https://nrega.telangana.gov.in',
      verify: { en: 'Verify Job Card status, daily attendance muster rolls, wage disbursements, and 1800-200-1001.', te: 'జాబ్ కార్డు, మస్టర్ రోల్ & వేతన జమ వివరాలను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Mission Bhagiratha — Rural Drinking Water Portal (1800-599-4007)', te: 'మిషన్ భగీరథ — గ్రామీణ తాగునీటి పోర్టల్' },
      url: 'https://missionbhagiratha.telangana.gov.in/',
      verify: { en: 'Verify 24×7 rural piped water supply coverage and report outages/pipeline leaks.', te: 'గ్రామీణ తాగునీటి సరఫరా & ఫిర్యాదుల వివరాలు చూడండి.' }
    }
  ],
  'endowments-temple-sevas': [
    {
      type: 'act',
      title: { en: 'Telangana Charitable and Hindu Religious Institutions and Endowments Act, 1987', te: 'తెలంగాణ ధార్మిక & హిందూ మత సంస్థలు మరియు దేవాదాయ చట్టం, 1987' },
      citation: { en: 'Telangana Act No. 30 of 1987 · Temple Seva, Hundi & Archaka Rules', te: 'తెలంగాణ చట్టం నం. 30/1987 · ఆలయ సేవలు & అర్చక సంక్షేమ నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Charitable+and+Hindu+Religious+Institutions+and+Endowments+Act+1987',
      verify: { en: 'Verify statutory governance of Telangana Endowments temples, official seva ticketing, and Archaka DDN welfare provisions.', te: 'తెలంగాణ దేవాదాయ ఆలయాల నిర్వహణ, అధికారిక సేవా టికెట్లు & అర్చక సంక్షేమ చట్టం చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Yadadri Temple Official Online Darshan & Sevas', te: 'యాదాద్రి ఆలయం — ఆన్‌లైన్ దర్శనం & సేవలు' },
      url: 'https://yadagiriguttasrilakshminarasimhaswamy.org',
      verify: { en: 'Book Yadagirigutta Special Entry Darshan, Kalyanotsavam, and cottages at official rates.', te: 'యాదాద్రి దర్శనం, సేవలు & కాటేజీల అధికారిక బుకింగ్.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhadrachalam Temple Official Online Booking', te: 'భద్రాచలం ఆలయం — ఆన్‌లైన్ సేవలు & వసతి' },
      url: 'https://bhadradritemple.telangana.gov.in/',
      verify: { en: 'Book Sri Sita Ramachandra Swamy temple sevas and pilgrim accommodation.', te: 'భద్రాచలం ఆలయ సేవలు & వసతి అధికారిక పోర్టల్.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Endowments Department & Vemulawada / Basara Portals', te: 'తెలంగాణ దేవాదాయ శాఖ అధికారిక పోర్టల్' },
      url: 'https://endowments.ts.nic.in',
      verify: { en: 'Access Endowments Commissionerate, Archaka DDN welfare, Vemulawada & Basara bookings.', te: 'దేవాదాయ శాఖ & అర్చకుల DDN సంక్షేమ వివరాలు చూడండి.' }
    }
  ],
  'tourism-tgtdc-artist-welfare': [
    {
      type: 'portal',
      title: { en: 'TGTDC — Direct Haritha Hotels & Tour Package Booking', te: 'TGTDC — హరిత హోటళ్లు & టూర్ ప్యాకేజీల బుకింగ్' },
      url: 'https://www.tgtdc.in/',
      verify: { en: 'Book Haritha Resorts, pilgrimage & heritage tours, and boating (Helpline 1800-425-46464).', te: 'హరిత రిసార్ట్లు, టూర్ ప్యాకేజీలు & బోటింగ్ నేరుగా బుక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Dept. of Language & Culture (Artist ID & Pension)', te: 'తెలంగాణ భాషా సాంస్కృతిక శాఖ (కళాకారుల ID & పెన్షన్)' },
      url: 'https://www.tgdtculture.com',
      verify: { en: 'Register for Telangana Artist ID cards and verify state artist pension lists.', te: 'కళాకారుల ID కార్డు నమోదు & పెన్షన్ వివరాలు చూడండి.' }
    }
  ],

  // ---- Transport, Driving & Roads (9 Dedicated Leaf Guides) ----
  'learners-licence-llr': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & Central Motor Vehicles Rules, 1989', te: 'మోటారు వాహనాల చట్టం, 1988 & కేంద్ర మోటారు వాహన నిబంధనలు, 1989' },
      citation: { en: 'Central Act No. 59 of 1988 · Sec. 4, 8 & CMV Rules 3–13', te: 'కేంద్ర చట్టం నం. 59/1988 · సెక్షన్ 4, 8 & CMVR నియమాలు 3–13' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Read statutory age limits (Sec. 4), Learner’s Licence grant & medical Form 1/1A rules (Sec. 8), and 6-month LLR validity.', te: 'వయోపరిమితులు (సెక్షన్ 4), లెర్నర్ లైసెన్స్ & మెడికల్ ఫారమ్ 1/1A నిబంధనలు చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'Sarathi Parivahan — Apply for Telangana Learner’s Licence (LLR)', te: 'సారథి పరివాహన్ — తెలంగాణ లెర్నర్ లైసెన్స్ (LLR) దరఖాస్తు' },
      url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do',
      verify: { en: 'Direct Sarathi entry for contactless Aadhaar eKYC LLR application, free LL Mock Test, and ₹150 + ₹50 fee payment.', te: 'ఆధార్ eKYC LLR దరఖాస్తు, ఉచిత మాక్ టెస్ట్ & ఫీజు చెల్లింపు కోసం నేరుగా వెళ్లండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department (RTA Official Portal)', te: 'తెలంగాణ రవాణా శాఖ (RTA అధికారిక పోర్టల్)' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify age rules, Form 1/1A requirements, and Telangana RTA office jurisdictions.', te: 'వయోపరిమితి, ఫారమ్ 1/1A & RTA కార్యాలయాల వివరాలు చూడండి.' }
    }
  ],
  'rta-driving-licence': [
    {
      type: 'national',
      title: { en: 'Sarathi Parivahan — Telangana Permanent DL, Track Slot, Renewal & IDP', te: 'సారథి పరివాహన్ — తెలంగాణ పర్మనెంట్ DL, స్లాట్, రెన్యువల్ & IDP' },
      url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do',
      verify: { en: 'Direct Sarathi entry for Day 30–180 Permanent DL track test slots, renewals, address updates, and International Driving Permit.', te: 'పర్మనెంట్ DL ట్రాక్ టెస్ట్ స్లాట్, రెన్యువల్ & IDP కోసం నేరుగా లాగిన్ అవ్వండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Transport Department (RTA Official Portal)', te: 'తెలంగాణ రవాణా శాఖ (RTA అధికారిక పోర్టల్)' },
      url: 'https://transport.telangana.gov.in/',
      verify: { en: 'Verify Telangana RTA automated test tracks, smart-card status, and RTA m-Wallet instructions.', te: 'RTA ట్రాక్ టెస్ట్ కేంద్రాలు & RTA m-Wallet నిబంధనలు చూడండి.' }
    }
  ],
  'vehicle-rc-transfer': [
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — Telangana Vehicle RC & Ownership Transfer', te: 'వాహన్ పరివాహన్ — తెలంగాణ RC & యాజమాన్య బదిలీ' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Direct Vahan citizen services for Form 29/30 RC transfer, Form 35 hypothecation removal, and Form 28 NOC.', te: 'ఫారమ్ 29/30 బదిలీ, ఫారమ్ 35 లోన్ తొలగింపు & NOC కోసం నేరుగా దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police E-Challan Public View (Pre-Transfer Check)', te: 'తెలంగాణ పోలీస్ ఈ-చలాన్ తనిఖీ' },
      url: 'https://echallan.tspolice.gov.in/publicview/',
      verify: { en: 'Verify and clear all pending traffic fines before initiating RC transfer or inter-state NOC.', te: 'RC బదిలీకి ముందు పెండింగ్ ట్రాఫిక్ చలాన్లను ఇక్కడ తనిఖీ చేయండి.' }
    }
  ],
  'hsrp-number-plates': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 & Central Motor Vehicles Rules, 1989 (Rule 50 — HSRP)', te: 'మోటారు వాహనాల చట్టం, 1988 & CMVR నిబంధన 50 (HSRP నంబర్ ప్లేట్లు)' },
      citation: { en: 'Central Act No. 59 of 1988 · Sec. 41(6), 177 & CMVR Rule 50', te: 'కేంద్ర చట్టం నం. 59/1988 · సెక్షన్ 41(6), 177 & CMVR నిబంధన 50' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Read statutory registration mark specifications, tamper-proof HSRP & fuel-sticker mandate (CMVR Rule 50), and non-standard plate penalties.', te: 'HSRP నంబర్ ప్లేట్లు, ఫ్యూయల్ స్టిక్కర్ (CMVR 50) & ఫ్యాన్సీ ప్లేట్ల జరిమానాలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'BookMyHSRP — Authorized HSRP & Colour Sticker Booking', te: 'BookMyHSRP — అధీకృత HSRP & స్టిక్కర్ బుకింగ్' },
      url: 'https://bookmyhsrp.com/',
      verify: { en: 'Order authentic tamper-proof HSRP number plates and fuel-type windshield stickers for Telangana vehicles.', te: 'తెలంగాణ వాహనాలకు అసలైన HSRP ప్లేట్లు & ఫ్యూయల్ స్టిక్కర్ బుక్ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'Vahan Parivahan — Verify Vehicle RC & Chassis Record', te: 'వాహన్ పరివాహన్ — వాహన RC & ఛాసిస్ వివరాలు' },
      url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml',
      verify: { en: 'Confirm your vehicle’s official Vahan database details before placing an HSRP order.', te: 'HSRP ఆర్డర్‌కు ముందు వాహన్ రికార్డును సరిచూసుకోండి.' }
    }
  ],
  'traffic-e-challan': [
    {
      type: 'act',
      title: { en: 'Motor Vehicles Act, 1988 (as amended in 2019 — Electronic Monitoring & Fines)', te: 'మోటారు వాహనాల చట్టం, 1988 (2019 సవరణ — ఎలక్ట్రానిక్ పర్యవేక్షణ & జరిమానాలు)' },
      citation: { en: 'Central Act No. 59 of 1988 · Sec. 136A, 177–200 (Compounding)', te: 'కేంద్ర చట్టం నం. 59/1988 · సెక్షన్ 136A & 177–200 (జరిమానాలు)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/7477',
      verify: { en: 'Read statutory camera enforcement rules (Sec. 136A), traffic offence penalties, and compounding provisions (Sec. 200).', te: 'కెమెరా ఈ-చలాన్ అధికారాలు (సెక్షన్ 136A) & ట్రాఫిక్ జరిమానా నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Police — E-Challan Public View & Payment', te: 'తెలంగాణ పోలీస్ — ఈ-చలాన్ ఫోటో తనిఖీ & చెల్లింపు' },
      url: 'https://echallan.tspolice.gov.in/publicview/',
      verify: { en: 'Inspect photo-verified traffic violation challans and pay securely without phishing risks.', te: 'ఫోటో ఆధారాలతో ట్రాఫిక్ చలాన్లను చూసి సురక్షితంగా చెల్లించండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'T-Wallet — Zero-Fee Government Challan Payments', te: 'T-వాలెట్ — జీరో-ఫీజు ప్రభుత్వ చెల్లింపులు' },
      url: 'https://twallet.telangana.gov.in',
      verify: { en: 'Pay Telangana Police traffic challans with zero convenience surcharge via official T-Wallet.', te: 'అదనపు ఛార్జీలు లేకుండా T-వాలెట్ ద్వారా చలాన్ చెల్లించండి.' }
    }
  ],
  'road-damage-tracsha': [
    {
      type: 'act',
      title: { en: 'Telangana R&B Dept. — Road Maintenance & T-RACSHA Orders (GOIR)', te: 'తెలంగాణ రోడ్లు & భవనాల శాఖ (R&B) — రహదారి నిర్వహణ & T-RACSHA ఉత్తర్వులు (GOIR)' },
      citation: { en: 'Telangana TR&B Dept. G.O.s · State Highway Maintenance & RoW Rules', te: 'తెలంగాణ R&B శాఖ G.O.లు · రాష్ట్ర రహదారుల నిర్వహణ & RoW నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official R&B road maintenance charters, Highway Right-of-Way (RoW) permissions, and municipal road repair orders on GOIR.', te: 'రాష్ట్ర రహదారుల నిర్వహణ, RoW అనుమతులు & మరమ్మతు ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Roads & Buildings (R&B) Department — T-RACSHA & State Highways', te: 'రోడ్లు & భవనాల శాఖ (R&B) — T-RACSHA' },
      url: 'https://www.telangana.gov.in/departments/roads-and-buildings/',
      verify: { en: 'Verify State Highway / MDR maintenance scope, T-RACSHA reporting, and highway Right-of-Way NOCs.', te: 'రాష్ట్ర రహదారుల నిర్వహణ & T-RACSHA వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC Civic Portal — Hyderabad City Road & Pothole Repairs', te: 'GHMC — హైదరాబాద్ సిటీ రోడ్ల మరమ్మతులు' },
      url: 'https://www.ghmc.gov.in',
      verify: { en: 'Report Greater Hyderabad colony and arterial road potholes via MyGHMC or 040-2111 1111.', te: 'హైదరాబాద్ రోడ్డు గుంతలపై MyGHMC లేదా 040-2111 1111 లో ఫిర్యాదు చేయండి.' }
    }
  ],
  'tgsrtc-free-bus': [
    {
      type: 'portal',
      title: { en: 'TGSRTC Official Portal (Mahalakshmi Free Bus Rules)', te: 'TGSRTC అధికారిక పోర్టల్ (మహాలక్ష్మి ఉచిత బస్సు)' },
      url: 'https://www.tgsrtc.telangana.gov.in',
      verify: { en: 'Verify eligible bus types (Palle Velugu, Express, City Ordinary, Metro Express) and helpline 040-69440000.', te: 'ఉచిత బస్సు రకాలు & 040-69440000 హెల్ప్‌లైన్ తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSRTC Online Bus Pass Portal (Students & Commuters)', te: 'TGSRTC ఆన్‌లైన్ బస్సు పాస్ పోర్టల్' },
      url: 'https://tgsrtcpass.com',
      verify: { en: 'Apply online for student free/concessional bus passes and monthly city commuter passes.', te: 'విద్యార్థి & నెలవారీ బస్సు పాసుల కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.' }
    }
  ],
  'hyderabad-metro': [
    {
      type: 'act',
      title: { en: 'Metro Railways (Operation and Maintenance) Act, 2002', te: 'మెట్రో రైల్వేల (నిర్వహణ & కార్యాచరణ) చట్టం, 2002' },
      citation: { en: 'Central Act No. 60 of 2002 · Sec. 33–37 (Fares) & Passenger Rules', te: 'కేంద్ర చట్టం నం. 60/2002 · సెక్షన్ 33–37 (ఛార్జీలు) & ప్రయాణికుల నిబంధనలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Metro+Railways+Operation+and+Maintenance+Act+2002',
      verify: { en: 'Read statutory metro railway safety standards, Fare Fixation Committee framework, and passenger rights and penalties.', te: 'మెట్రో రైలు భద్రతా ప్రమాణాలు, ఛార్జీల కమిటీ & ప్రయాణికుల హక్కుల చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad Metro Rail Limited (HMRL — Govt of Telangana)', te: 'హైదరాబాద్ మెట్రో రైల్ (HMRL అధికారిక పోర్టల్)' },
      url: 'https://hmrl.co.in',
      verify: { en: 'Official state metro authority portal for corridor routes, expansion updates, and station accessibility.', te: 'మెట్రో మార్గాలు, స్టేషన్లు & ప్రయాణికుల సౌకర్యాల వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'L&T Metro Rail Hyderabad — Fare Calculator & Smart Cards', te: 'L&T మెట్రో హైదరాబాద్ — ఛార్జీలు & స్మార్ట్ కార్డులు' },
      url: 'https://www.ltmetro.com',
      verify: { en: 'Check station-to-station fares, first/last train timings, and WhatsApp QR ticket instructions.', te: 'స్టేషన్ల వారీ ఛార్జీలు & రైలు సమయాలను తనిఖీ చేయండి.' }
    }
  ],

  // ---- Business, Startups & Licensing ----
  'business-registration': [
    {
      type: 'portal',
      title: { en: 'TG-iPASS — CFE Single-Window Clearances Process', te: 'TG-iPASS — CFE ఏకగవాక్ష అనుమతుల ప్రక్రియ' },
      url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx',
      verify: { en: 'Direct TG-iPASS page for 15–30 day statutory approval workflow, checklists, and new registrations.', te: '15–30 రోజుల ఏకగవాక్ష అనుమతి ప్రక్రియను నేరుగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-iPASS — T-IDEA & T-PRIDE Business Incentives', te: 'TG-iPASS — T-IDEA & T-PRIDE రాయితీలు' },
      url: 'https://ipass.telangana.gov.in',
      verify: { en: 'Verify capital subsidies, power tariff rebates, and SC/ST/Women entrepreneur incentives.', te: 'పరిశ్రమల సబ్సిడీలు & ప్రోత్సాహకాలను ఇక్కడ తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Labour Dept — Shops & Establishments Checklist', te: 'తెలంగాణ కార్మిక శాఖ — షాప్స్ యాక్ట్ చెక్‌లిస్ట్' },
      url: 'https://labour.telangana.gov.in/Checklist.do',
      verify: { en: 'Verify official documents, employee-slab annual fees, and Nov 1–Dec 1 renewal rules.', te: 'షాప్స్ యాక్ట్ పత్రాలు & వార్షిక ఫీజుల వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Commercial Taxes — PT / GST Dealer Services', te: 'తెలంగాణ వాణిజ్య పన్నులు — PT / GST డీలర్ సేవలు' },
      url: 'https://www.tgct.gov.in/tgportal/DLRServices',
      verify: { en: 'Direct Dealer Services hub for Professional Tax (PTRC/PTEC) enrolment and monthly filings.', te: 'ప్రొఫెషనల్ ట్యాక్స్ (PTRC/PTEC) & GST సేవల కోసం నేరుగా వెళ్లండి.' }
    },
    {
      type: 'portal',
      title: { en: 'GHMC — Online Trade Licence Fee Payment', te: 'GHMC — ట్రేడ్ లైసెన్స్ ఆన్‌లైన్ చెల్లింపు' },
      url: 'https://onlinepayments.ghmc.gov.in/TLTax/TLPayment',
      verify: { en: 'Pay or renew Hyderabad Municipal Trade Licence fees directly without middlemen.', te: 'GHMC ట్రేడ్ లైసెన్స్ ఫీజును ఆన్‌లైన్‌లో నేరుగా చెల్లించండి.' }
    },
    {
      type: 'national',
      title: { en: 'Udyam Registration (Ministry of MSME — 100% Free)', te: 'ఉద్యమ్ MSME రిజిస్ట్రేషన్ (ఉచిత ప్రభుత్వ పోర్టల్)' },
      url: 'https://udyamregistration.gov.in',
      verify: { en: 'Generate your official MSME Udyam Certificate directly at ₹0 fee.', te: 'ఎటువంటి ఫీజు లేకుండా నేరుగా MSME ఉద్యమ్ నమోదు చేసుకోండి.' }
    }
  ],

  // ---- Education & Schools ----
  'public-private-schools': [
    {
      type: 'portal',
      title: { en: 'Telangana School Education ISMS & PSCMS Portal', te: 'తెలంగాణ పాఠశాల విద్య ISMS & PSCMS పోర్టల్' },
      url: 'https://schooledu.telangana.gov.in/ISMS/',
      verify: { en: 'Verify private school recognition, published fee structures, and access PSCMS parent complaints.', te: 'ప్రైవేట్ స్కూళ్ల గుర్తింపు, ఫీజులు & PSCMS ఫిర్యాదుల పోర్టల్.' }
    },
    {
      type: 'act',
      title: { en: 'India Code — Right to Education (RTE) Act, 2009 (Exact Statute)', te: 'ఇండియా కోడ్ — విద్యా హక్కు చట్టం (RTE) 2009' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13682',
      verify: { en: 'Read Section 12(1)(c) (25% EWS seats) and Section 13 (strict ban on capitation fees & admission screening tests).', te: 'సెక్షన్ 12(1)(c) మరియు డొనేషన్లను నిషేధించే సెక్షన్ 13 చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Gurukulam Common Entrance Test (TG-CET Class 5)', te: 'తెలంగాణ గురుకులం 5వ తరగతి TG-CET పోర్టల్' },
      url: 'https://tgcet.cgg.gov.in',
      verify: { en: 'Verify TGSWREIS, TGTWREIS, MJPTBCWREIS & TREIS Class 5 admission prospectus and dates.', te: 'గురుకుల 5వ తరగతి ప్రవేశ నోటిఫికేషన్ & తేదీలు చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Duplicate SSC Memo & School Certificate Forms', te: 'తెలంగాణ మీసేవ — SSC డూప్లికేట్ & సవరణ ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official MeeSeva forms for SSC duplicate marks memos and Name/DOB corrections.', te: 'SSC సర్టిఫికెట్ దరఖాస్తు ఫారాలను ఇక్కడ డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'telangana-epass': [
    {
      type: 'act',
      title: { en: 'Telangana Welfare Depts. — Post-Matric Scholarship (ePASS RTF/MTF) G.O.s (GOIR)', te: 'తెలంగాణ సంక్షేమ శాఖలు — పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ (ePASS) ప్రభుత్వ ఉత్తర్వులు (GOIR)' },
      citation: { en: 'Telangana SC/ST/BC/Minority Welfare G.O.s · RTF & MTF Rules', te: 'తెలంగాణ సంక్షేమ శాఖల G.O.లు · ఫీజు రీయింబర్స్‌మెంట్ (RTF/MTF) నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official family income ceilings, 75% attendance mandate, convener-quota RTF rules, and MTF stipend rates on GOIR.', te: 'ఆదాయ పరిమితులు, 75% హాజరు నిబంధన & ఫీజు రీయింబర్స్‌మెంట్ ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePASS — Post-Matric Scholarship Online Links', te: 'తెలంగాణ ePASS — పోస్ట్-మెట్రిక్ స్కాలర్‌షిప్ లింకులు' },
      url: 'https://telanganaepass.cgg.gov.in',
      verify: { en: 'Direct application, renewal, and status links for Telangana Post-Matric scholarships & fee reimbursement.', te: 'స్కాలర్‌షిప్ దరఖాస్తు, రెన్యువల్ & స్థితి తనిఖీ లింకులు.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePASS — ₹20L Overseas Vidya Nidhi Portal', te: 'తెలంగాణ ePASS — ₹20L విదేశీ విద్యా నిధి పోర్టల్' },
      url: 'https://telanganaepass.cgg.gov.in/OverseasLinks.jsp',
      verify: { en: 'Direct portal for SC, ST, BC, EBC & Minority ₹20 Lakh overseas higher education grants.', te: '₹20 లక్షల విదేశీ విద్యా నిధి దరఖాస్తు & అర్హత నిబంధనలు.' }
    },
    {
      type: 'portal',
      title: { en: 'DOST — Degree Online Services Telangana', te: 'DOST — తెలంగాణ డిగ్రీ ఆన్‌లైన్ అడ్మిషన్లు' },
      url: 'https://dost.cgg.gov.in',
      verify: { en: 'Verify university UG counseling schedules, web options, and Online Self-Reporting.', te: 'డిగ్రీ ప్రవేశ తేదీలు & సెల్ఫ్-రిపోర్టింగ్ వివరాలు చూడండి.' }
    }
  ],

  // ---- Welfare, Pensions & Guarantees ----
  'gruha-jyothi': [
    {
      type: 'act',
      title: { en: 'Telangana Energy Dept. — Gruha Jyothi 200 Units Free Power G.O.s (GOIR)', te: 'తెలంగాణ ఇంధన శాఖ — గృహ జ్యోతి 200 యూనిట్ల ఉచిత విద్యుత్ G.O.లు (GOIR)' },
      citation: { en: 'Telangana Energy Dept. Gruha Jyothi G.O.s · Electricity Act, 2003 Sec. 65', te: 'తెలంగాణ ఇంధన శాఖ గృహ జ్యోతి G.O.లు · విద్యుత్ చట్టం 2003 సెక్షన్ 65' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Gruha Jyothi 200-unit domestic LT-I zero-bill eligibility, tenant USC linking, and Praja Palana guidelines on GOIR.', te: '200 యూనిట్ల జీరో బిల్లు అర్హత, అద్దెదారు USC లింక్ & ప్రజా పాలన ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Praja Palana — Check Application & Guarantee Status', te: 'ప్రజా పాలన — దరఖాస్తు స్థితి తనిఖీ' },
      url: 'https://prajapalana.telangana.gov.in/Applicationstatus',
      verify: { en: 'Directly check your Praja Palana Gruha Jyothi application & ration card linkage status.', te: 'మీ ప్రజా పాలన గృహ జ్యోతి దరఖాస్తు స్థితిని నేరుగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSPDCL — Online Electricity Bill & Zero-Bill Check', te: 'TGSPDCL — ఆన్‌లైన్ బిల్లు & జీరో బిల్లు తనిఖీ' },
      url: 'https://tgsouthernpower.org/pay-your-bill',
      verify: { en: 'Verify domestic LT-I zero-bill subsidy status using your 9-digit USC Number (Southern/Hyderabad districts).', te: 'మీ USC నంబర్‌తో TGSPDCL బిల్లు & జీరో బిల్లు తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL — Online Electricity Bill Check (Northern Districts)', te: 'TGNPDCL — ఆన్‌లైన్ బిల్లు తనిఖీ (ఉత్తర తెలంగాణ)' },
      url: 'https://tgnpdcl.com/Menu/OnlinePayBIll',
      verify: { en: 'Official Northern Power Distribution Company (.com) portal to verify bills and USC numbers.', te: 'ఉత్తర తెలంగాణ జిల్లాల విద్యుత్ బిల్లు తనిఖీ పోర్టల్.' }
    }
  ],
  'mahalakshmi-lpg': [
    {
      type: 'act',
      title: { en: 'Telangana Civil Supplies Dept. — Mahalakshmi ₹500 LPG Subsidy G.O.s (GOIR)', te: 'తెలంగాణ పౌర సరఫరాల శాఖ — మహాలక్ష్మి ₹500 గ్యాస్ సబ్సిడీ G.O.లు (GOIR)' },
      citation: { en: 'Telangana Civil Supplies Dept. Mahalakshmi LPG G.O.s · DBT Rules', te: 'తెలంగాణ పౌర సరఫరాల శాఖ మహాలక్ష్మి LPG G.O.లు · DBT నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Mahalakshmi ₹500 domestic cylinder DBT subsidy eligibility, 3-year average quota, and FSC linkage orders on GOIR.', te: '₹500 గ్యాస్ సబ్సిడీ అర్హత, 3 ఏళ్ల సగటు కోటా & DBT ఉత్తర్వులను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Praja Palana — Application & ₹500 LPG Linkage Status', te: 'ప్రజా పాలన — ₹500 గ్యాస్ సబ్సిడీ స్థితి' },
      url: 'https://prajapalana.telangana.gov.in/Applicationstatus',
      verify: { en: 'Check whether your White Ration Card and LPG Consumer Number are linked under Mahalakshmi.', te: 'మీ రేషన్ కార్డు & గ్యాస్ కన్జ్యూమర్ నంబర్ లింక్ స్థితి చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana EPDS — Direct Food Security Card (FSC) Search', te: 'తెలంగాణ EPDS — తెల్ల రేషన్ కార్డు (FSC) తనిఖీ' },
      url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch',
      verify: { en: 'Confirm your White Ration Card is active before updating LPG eKYC.', te: 'మీ తెల్ల రేషన్ కార్డు యాక్టివ్‌గా ఉందో లేదో నిర్ధారించుకోండి.' }
    }
  ],
  'white-ration-card': [
    {
      type: 'act',
      title: { en: 'National Food Security Act, 2013 & Telangana Food Security Rules', te: 'జాతీయ ఆహార భద్రతా చట్టం, 2013 & తెలంగాణ ఆహార భద్రతా నిబంధనలు' },
      citation: { en: 'Central Act No. 20 of 2013 · Sec. 3, 10 & TG Civil Supplies G.O.s', te: 'కేంద్ర చట్టం నం. 20/2013 · సెక్షన్ 3, 10 & తెలంగాణ పౌర సరఫరాల G.O.లు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2113',
      verify: { en: 'Read statutory priority household foodgrain entitlements, ONORC portability rights, and grievance redressal mandates.', te: 'రేషన్ బియ్యం చట్టబద్ధ హక్కులు, ONORC పోర్టబిలిటీ & ఫిర్యాదుల పరిష్కార చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana EPDS — Direct Food Security Card (FSC) Search', te: 'తెలంగాణ EPDS — నేరుగా రేషన్ కార్డు స్థితి శోధన' },
      url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch',
      verify: { en: 'Direct FSC search page showing live card status, family members, and assigned Fair Price Shop.', te: 'రేషన్ కార్డు స్థితి, సభ్యులు & రేషన్ దుకాణం వివరాలను నేరుగా చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Civil Supplies Application Forms', te: 'తెలంగాణ మీసేవ — రేషన్ కార్డు దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official forms and verify documents for new FSC or family member addition.', te: 'కొత్త రేషన్ కార్డు & సభ్యుల చేర్పు ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana NFSA / PDS Grievance Portal (Helpline 1967)', te: 'తెలంగాణ రేషన్ ఫిర్యాదుల పోర్టల్ (1967)' },
      url: 'https://civilsupplies.telangana.gov.in',
      verify: { en: 'File official complaints against Fair Price Shop closure, refusal, or short-weighing.', te: 'రేషన్ దుకాణ లోపాలపై అధికారిక ఫిర్యాదు నమోదు చేయండి.' }
    }
  ],
  'cheyutha-pension': [
    {
      type: 'act',
      title: { en: 'Telangana PR&RD Dept. — Cheyutha Social Security Pensions G.O.s (GOIR)', te: 'తెలంగాణ పంచాయతీ రాజ్ & గ్రామీణాభివృద్ధి శాఖ — చేయూత పెన్షన్ G.O.లు (GOIR)' },
      citation: { en: 'Telangana PR&RD Dept. Cheyutha SSP G.O.s · Age 57+ & PwD Norms', te: 'తెలంగాణ PR&RD శాఖ చేయూత పెన్షన్ G.O.లు · అర్హత & నెలవారీ మొత్తాలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Cheyutha monthly pension rates (₹2,016 / ₹4,016 PwD), 57+ age limit, and beneficiary categories on GOIR.', te: 'చేయూత నెలవారీ పెన్షన్ (₹2,016 / ₹4,016), 57+ వయోపరిమితి & అర్హత ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Cheyutha Social Security Pensions — Direct Beneficiary Search', te: 'చేయూత సామాజిక భద్రత పెన్షన్ — నేరుగా స్థితి తనిఖీ' },
      url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx',
      verify: { en: 'Search live pension sanction status and monthly payment details directly by Pension ID or Aadhaar.', te: 'పెన్షన్ ID లేదా ఆధార్‌తో మీ పెన్షన్ స్థితిని నేరుగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'SADAREM Telangana Disability Assessment Portal', te: 'సదరం (SADAREM) దివ్యాంగ సర్టిఫికెట్ పోర్టల్' },
      url: 'https://sadarem.telangana.gov.in',
      verify: { en: 'Verify SADAREM ≥40% medical board slot booking and disability certificate authenticity.', te: 'సదరం మెడికల్ బోర్డు స్లాట్లు & సర్టిఫికెట్ తనిఖీ చేయండి.' }
    }
  ],

  // ---- Health, Food & Medicine Safety ----
  'rajiv-aarogyasri': [
    {
      type: 'act',
      title: { en: 'Telangana HM&FW Dept. — Rajiv Aarogyasri ₹10 Lakh Health Cover G.O.s (GOIR)', te: 'తెలంగాణ వైద్య & ఆరోగ్య శాఖ — రాజీవ్ ఆరోగ్యశ్రీ ₹10 లక్షల పథకం G.O.లు (GOIR)' },
      citation: { en: 'Telangana HM&FW Dept. Rajiv Aarogyasri G.O.s · ₹10L Cashless Ceiling', te: 'తెలంగాణ వైద్య శాఖ రాజీవ్ ఆరోగ్యశ్రీ G.O.లు · ₹10 లక్షల నగదు రహిత వైద్యం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify Telangana’s official orders enhancing Rajiv Aarogyasri cashless family coverage to ₹10 Lakh and covered surgeries on GOIR.', te: '₹10 లక్షలకు పెంచిన రాజీవ్ ఆరోగ్యశ్రీ కవరేజ్ & చికిత్స ప్యాకేజీల ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Rajiv Aarogyasri ASRI 2.0 — Hospital & Procedure Search', te: 'రాజీవ్ ఆరోగ్యశ్రీ ASRI 2.0 — నెట్‌వర్క్ ఆసుపత్రుల శోధన' },
      url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/',
      verify: { en: 'Direct ASRI 2.0 portal to search empanelled cashless hospitals, ₹10L packages, and Aarogyamitra contacts.', te: 'నెట్‌వర్క్ ఆసుపత్రులు & ₹10 లక్షల చికిత్స ప్యాకేజీలను నేరుగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana EPDS — Verify White Ration Card Eligibility', te: 'తెలంగాణ EPDS — తెల్ల రేషన్ కార్డు అర్హత తనిఖీ' },
      url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch',
      verify: { en: 'Confirm active Food Security Card details before visiting the hospital Aarogyamitra desk.', te: 'ఆరోగ్యమిత్ర డెస్క్‌కు వెళ్లే ముందు రేషన్ కార్డు స్థితి తనిఖీ చేయండి.' }
    }
  ],
  'basti-dawakhanas-ambulances': [
    {
      type: 'portal',
      title: { en: 'Health, Medical & Family Welfare Department, Telangana', te: 'తెలంగాణ వైద్య & ఆరోగ్య శాఖ' },
      url: 'https://health.telangana.gov.in',
      verify: { en: 'Official department reference for Basti/Palle Dawakhanas, T-Diagnostics, and 108/104/102 services.', te: 'బస్తీ దవాఖానాలు, T-డయాగ్నస్టిక్స్ & 108/104/102 అధికారిక వివరాలు.' }
    },
    {
      type: 'national',
      title: { en: 'e-RaktKosh — Real-Time Telangana Blood Bank Stock', te: 'ఇ-రక్త్‌కోష్ — లైవ్ రక్త నిల్వల పోర్టల్' },
      url: 'https://eraktkosh.mohfw.gov.in',
      verify: { en: 'Check live blood group and platelet availability across government and private Telangana blood banks.', te: 'తెలంగాణ బ్లడ్ బ్యాంకుల్లో లైవ్ రక్త నిల్వలను తనిఖీ చేయండి.' }
    }
  ],
  'food-safety-fssai': [
    {
      type: 'national',
      title: { en: 'FSSAI FoSCoS — Direct Food Safety Consumer Grievance Form', te: 'FSSAI FoSCoS — ఆహార కల్తీ ఆన్‌లైన్ ఫిర్యాదు' },
      url: 'https://foscos.fssai.gov.in/consumergrievance',
      verify: { en: 'Submit official complaints with photos against unhygienic restaurants, cloud kitchens, or adulterated food.', te: 'అపరిశుభ్ర హోటళ్లు లేదా కల్తీ ఆహారంపై ఫోటోలతో నేరుగా ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'FSSAI FoSCoS — Business Registration & Licence Verification', te: 'FSSAI FoSCoS — వ్యాపార నమోదు & లైసెన్స్ తనిఖీ' },
      url: 'https://foscos.fssai.gov.in/',
      verify: { en: 'Apply directly for ₹100 Basic Registration or verify any outlet’s 14-digit FSSAI number.', te: '₹100 బేసిక్ రిజిస్ట్రేషన్ లేదా 14 అంకెల FSSAI నంబర్ తనిఖీ చేయండి.' }
    }
  ],
  'drug-quality-dca': [
    {
      type: 'act',
      title: { en: 'Drugs and Cosmetics Act, 1940 & Drugs (Prices Control) Order (DPCO), 2013', te: 'ఔషధాలు & సౌందర్య సాధనాల చట్టం, 1940 & DPCO ధరల నియంత్రణ ఉత్తర్వు, 2013' },
      citation: { en: 'Central Act No. 23 of 1940 · Sec. 17–18, 27 & DPCO, 2013', te: 'కేంద్ర చట్టం నం. 23/1940 · సెక్షన్ 17–18, 27 & DPCO 2013' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Drugs+and+Cosmetics+Act+1940',
      verify: { en: 'Read statutory penalties for spurious/adulterated medicines (Sec. 17B/27), pharmacy licensing, and prescription drug controls.', te: 'నకిలీ మందులపై శిక్షలు (సెక్షన్ 17B/27), ఫార్మసీ లైసెన్సింగ్ & ధరల నియంత్రణ చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Drugs Control Administration (TG DCA — 1800-599-6969)', te: 'తెలంగాణ డ్రగ్స్ కంట్రోల్ (TG DCA — 1800-599-6969)' },
      url: 'https://dca.telangana.gov.in',
      verify: { en: 'Report counterfeit/substandard medicines, pharmacy overpricing, or unlicensed clinics across Telangana.', te: 'నకిలీ మందులు & అధిక ధరలపై తెలంగాణ డ్రగ్స్ కంట్రోల్‌లో ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Consumer Helpline (1915) — Direct Grievance Login', te: 'జాతీయ వినియోగదారుల హెల్ప్‌లైన్ (1915)' },
      url: 'https://consumerhelpline.gov.in/user/',
      verify: { en: 'Escalate pharmacy MRP overcharging or hospital billing disputes online.', te: 'మెడికల్ షాప్ అధిక MRP వసూలుపై ఆన్‌లైన్ ఫిర్యాదు చేయండి.' }
    }
  ],

  // ---- Certificates, Birth, Death & Identity ----
  'community-caste-income-ews': [
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Official Application Forms (Caste / Income / EWS / OBC)', te: 'తెలంగాణ మీసేవ — కుల, ఆదాయ, EWS & OBC దరఖాస్తు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official Revenue Department application forms for Integrated Caste, Income, EWS & Residence certificates.', te: 'కుల, ఆదాయ, EWS & నివాస ధృవపత్రాల అధికారిక ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva — Track Application Status & Verify Certificates', te: 'తెలంగాణ మీసేవ — దరఖాస్తు స్థితి & ధృవీకరణ' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track Tahsildar/MRO approval status using your MeeSeva Application Number.', te: 'మీసేవ అప్లికేషన్ ID తో తహసీల్దార్ ఆమోద స్థితి చూడండి.' }
    }
  ],
  'meeseva-certificates': [
    {
      type: 'act',
      title: { en: 'Telangana ITE&C Dept. — MeeSeva Service Charges & SLA Citizen Charter G.O.s (GOIR)', te: 'తెలంగాణ IT, E&C శాఖ — మీసేవ అధికారిక ఫీజులు & SLA సిటిజన్ చార్టర్ G.O.లు (GOIR)' },
      citation: { en: 'Telangana ITE&C Dept. MeeSeva G.O.s · Cat-A ₹62 / Cat-B ₹80 Fee Caps', te: 'తెలంగాణ ITE&C శాఖ మీసేవ G.O.లు · కేటగిరీ-A ₹62 / B ₹80 ఫీజు పరిమితులు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Category A & Category B MeeSeva statutory user-charge caps and service delivery SLA orders on GOIR.', te: 'మీసేవ కేటగిరీ A & B అధికారిక ఫీజు పరిమితులు & SLA ఉత్తర్వులను GOIR లో చూడండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Official Home & Application Status Tracker', te: 'తెలంగాణ మీసేవ — స్థితి తనిఖీ & పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Track live application status and verify barcode authenticity of MeeSeva certificates.', te: 'దరఖాస్తు స్థితి & ధృవపత్రాల అసలైనతనాన్ని తనిఖీ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva 2.0 Citizen Portal (Self-Service)', te: 'తెలంగాణ మీసేవ 2.0 సిటిజన్ పోర్టల్' },
      url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/',
      verify: { en: 'Apply directly online for eligible G2C citizen certificates without visiting a counter.', te: 'నేరుగా ఆన్‌లైన్‌లోనే అర్హత గల మీసేవ పత్రాలకు దరఖాస్తు చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Official FAQs, Fee Caps & Service Guidelines', te: 'తెలంగాణ మీసేవ — అధికారిక నిబంధనలు & ఫీజు పరిమితులు' },
      url: 'https://ts.meeseva.telangana.gov.in/TSDeptPortal/UserInterface/FAQs.html',
      verify: { en: 'Verify official Category A (₹62) & Category B (₹80) user charges and SLA timelines.', te: 'కేటగిరీ A (₹62) & B (₹80) అధికారిక ఫీజులు & గడువులను నిర్ధారించుకోండి.' }
    }
  ],
  'birth-death-certificates': [
    {
      type: 'portal',
      title: { en: 'GHMC Birth & Death Registration Portal (Greater Hyderabad)', te: 'GHMC జనన & మరణ ధృవపత్రాల పోర్టల్' },
      url: 'https://bnd.ghmc.gov.in',
      verify: { en: 'Directly search, add child name, or download digital Birth & Death certificates inside GHMC limits.', te: 'GHMC పరిధిలో జనన/మరణ పత్రాల డౌన్‌లోడ్ & బిడ్డ పేరు చేర్పు.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Unified Birth & Death Portal (UBD — All Districts)', te: 'తెలంగాణ యూనిఫైడ్ జనన & మరణ పోర్టల్ (UBD)' },
      url: 'https://ubd.telangana.gov.in',
      verify: { en: 'Verify municipal and Gram Panchayat birth/death records across all 33 Telangana districts.', te: 'అన్ని 33 జిల్లాల్లోని మున్సిపల్ & పంచాయతీ జనన/మరణ రికార్డులు.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Forms — Late Registration of Birth / Death (>1 Year)', te: 'తెలంగాణ మీసేవ — ఆలస్య జనన/మరణ నమోదు ఫారాలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download official RDO Late Registration forms and required affidavit checklists.', te: 'ఏడాది దాటిన జనన/మరణ RDO నమోదు ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'death-legal-heir-virasath': [
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana — Land Succession (Virasath)', te: 'భూ భారతి తెలంగాణ — భూమి వారసత్వ బదిలీ (విరాసత్)' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Apply for agricultural land succession (Virasath) and Pattadar Passbook mutation after a pattadar’s death.', te: 'వ్యవసాయ భూమి వారసత్వ బదిలీ (విరాసత్) కోసం భూ భారతి పోర్టల్.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Forms — Family Member Certificate (Tahsildar)', te: 'తెలంగాణ మీసేవ — ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ ఫారమ్' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Download the Revenue Dept Family Member Certificate form for non-disputed pension/utility transfers.', te: 'ఫ్యామిలీ మెంబర్ సర్టిఫికెట్ అధికారిక ఫారమ్ డౌన్‌లోడ్ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'NALSA / TSLSA — Free Legal Aid Application (Succession Cert)', te: 'NALSA / TSLSA — ఉచిత న్యాయ సహాయ దరఖాస్తు' },
      url: 'https://nalsa.gov.in',
      verify: { en: 'Eligible families can apply online for a free panel lawyer to obtain a Civil Court Succession Certificate.', te: 'సివిల్ కోర్టు సక్సెషన్ సర్టిఫికెట్ కోసం ఉచిత న్యాయవాది దరఖాస్తు.' }
    }
  ],
  'egazette-name-change': [
    {
      type: 'act',
      title: { en: 'Telangana Official Gazette — Part-II Change of Name Publication Rules', te: 'తెలంగాణ అధికారిక గెజిట్ — పార్ట్-II పేరు మార్పు ప్రచురణ నిబంధనలు' },
      citation: { en: 'Telangana Printing & Stationery Dept. · Official Gazette Part-II Rules', te: 'తెలంగాణ ప్రింటింగ్ శాఖ · అధికారిక గెజిట్ పార్ట్-II ప్రచురణ నియమాలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Telangana e-Gazette Part-II name-change filing rules, required affidavit & newspaper notices, and download published PDFs.', te: 'తెలంగాణ ఇ-గెజిట్ పార్ట్-II పేరు మార్పు నిబంధనలు, అఫిడవిట్ & ప్రచురిత PDF లను చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'Passport Seva — Name Change Documentation Rules', te: 'పాస్‌పోర్ట్ సేవ — పేరు మార్పు పత్రాల నిబంధనలు' },
      url: 'https://www.passportindia.gov.in',
      verify: { en: 'Confirm required gazette and two-newspaper proof for re-issuing a passport in a new name.', te: 'కొత్త పేరుతో పాస్‌పోర్ట్ రీ-ఇష్యూ పత్రాలను నిర్ధారించుకోండి.' }
    }
  ],
  'passport-pcc-lost-docs': [
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login (Lost Docs & PCC Tracking)', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్ (పోయిన పత్రాలు & PCC)' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Direct citizen login to file Lost Document reports, verify status, and track Police Clearance.', te: 'పోయిన పత్రాల నివేదిక & PCC స్థితి కోసం నేరుగా లాగిన్ అవ్వండి.' }
    },
    {
      type: 'national',
      title: { en: 'CEIR (Sanchar Saathi) — Direct Block Stolen Mobile Form', te: 'CEIR (సంచార్ సాథీ) — పోయిన ఫోన్ బ్లాక్ ఫారమ్' },
      url: 'https://www.ceir.gov.in/Request/CeirUserBlockRequest.jsp',
      verify: { en: 'Directly block a lost or stolen smartphone IMEI across all Indian telecom networks.', te: 'పోయిన మొబైల్ IMEI ను దేశవ్యాప్తంగా వెంటనే బ్లాక్ చేయండి.' }
    },
    {
      type: 'meeseva',
      title: { en: 'TG MeeSeva Forms — Police Lost Document Services', te: 'తెలంగాణ మీసేవ — పోయిన పత్రాల పోలీస్ సేవలు' },
      url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm',
      verify: { en: 'Obtain digitally signed Lost Reports for lost SSC memos, RCs, DLs, and passports.', te: 'పోయిన SSC మెమో, RC & DL డిజిటల్ లాస్ట్ రిపోర్ట్ పొందండి.' }
    }
  ],

  // ---- Land Records, Farming & Livestock ----
  'bhu-bharati-land-records': [
    {
      type: 'act',
      title: { en: 'Telangana Bhu Bharati (Record of Rights in Land) Act, 2025', te: 'తెలంగాణ భూ భారతి (భూ హక్కుల రికార్డు — ROR) చట్టం, 2025' },
      citation: { en: 'Telangana Bhu Bharati ROR Act, 2025 · Bhudhar, Mutation & Appeals', te: 'తెలంగాణ భూ భారతి ROR చట్టం, 2025 · భూధార్, మ్యుటేషన్ & అప్పీళ్లు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Bhu+Bharati+Record+of+Rights+in+Land+Act',
      verify: { en: 'Verify statutory ROR-1B maintenance, Bhudhar parcel IDs, two-tier Revenue appeal forums (RDO / Collector), and correction powers.', te: 'ROR-1B రికార్డులు, భూధార్ ID, రెండు అంచెల రెవెన్యూ అప్పీళ్లు & సవరణ అధికారాలను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati Telangana Portal (ROR-1B, Pahani & Appeals)', te: 'భూ భారతి తెలంగాణ పోర్టల్ (ROR-1B & అప్పీళ్లు)' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Search live agricultural land records, Bhudhar parcel IDs, and statutory Bhu Bharati appeals.', te: 'లైవ్ ROR-1B, పహాణీ, భూధార్ & అప్పీళ్లను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Encumbrance Certificate (EC) Direct Search', te: 'IGRS తెలంగాణ — EC (ఎన్‌కంబరెన్స్) నేరుగా శోధన' },
      url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm',
      verify: { en: 'Search free online property transaction history (EC) before purchasing any urban or rural property.', te: 'ఆస్తి కొనే ముందు ఉచితంగా EC లావాదేవీ చరిత్రను తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Official Market Value & Stamp Duty Lookup', te: 'IGRS తెలంగాణ — అధికారిక మార్కెట్ విలువ తనిఖీ' },
      url: 'https://registration.telangana.gov.in/UnitRateMV/getDistrictList.htm',
      verify: { en: 'Verify official government market values across all Telangana districts and SROs.', te: 'అన్ని జిల్లాల్లోని అధికారిక ప్రభుత్వ మార్కెట్ విలువను చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Section 22A Prohibited Properties Search', te: 'IGRS తెలంగాణ — సెక్షన్ 22-A నిషేధిత ఆస్తుల జాబితా' },
      url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm',
      verify: { en: 'Check whether a survey number is on the Endowment, Waqf, Assigned, or Govt Prohibited List.', te: 'సర్వే నంబర్ నిషేధిత 22-A జాబితాలో ఉందో లేదో తప్పక తనిఖీ చేయండి.' }
    }
  ],
  'rythu-bharosa': [
    {
      type: 'portal',
      title: { en: 'Rythu Bharosa Official Portal (Agriculture Dept)', te: 'రైతు భరోసా అధికారిక పోర్టల్ (వ్యవసాయ శాఖ)' },
      url: 'https://rythubharosa.telangana.gov.in',
      verify: { en: 'Verify ₹12,000/acre/year investment support guidelines and seasonal payout updates.', te: 'ఎకరానికి ₹12,000 రైతు భరోసా అధికారిక నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati — Verify Pattadar Passbook & Survey Numbers', te: 'భూ భారతి — పట్టాదార్ పాస్‌బుక్ తనిఖీ' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Confirm your cultivable agricultural land status recorded on Bhu Bharati.', te: 'భూ భారతిలో మీ సాగు భూమి వివరాలను నిర్ధారించుకోండి.' }
    }
  ],
  'rythu-bima-insurance': [
    {
      type: 'act',
      title: { en: 'Telangana Agriculture Dept. — Rythu Bima ₹5 Lakh Group Life Insurance G.O.s (GOIR)', te: 'తెలంగాణ వ్యవసాయ శాఖ — రైతు బీమా ₹5 లక్షల జీవిత బీమా G.O.లు (GOIR)' },
      citation: { en: 'Telangana Agriculture & Cooperation Dept. Rythu Bima G.O.s · LIC Policy', te: 'తెలంగాణ వ్యవసాయ శాఖ రైతు బీమా G.O.లు · ₹5 లక్షల LIC పాలసీ' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Rythu Bima 18–59 age rules, 100% state-paid LIC premium, August policy renewal, and 10-day nominee payout norms on GOIR.', te: '18–59 వయోపరిమితి, ప్రభుత్వ ప్రీమియం & 10 రోజుల నామినీ క్లెయిమ్ ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Agriculture Department (Rythu Bima ₹5L Cover)', te: 'తెలంగాణ వ్యవసాయ శాఖ (రైతు బీమా ₹5L)' },
      url: 'https://agri.telangana.gov.in',
      verify: { en: 'Verify August enrolment cutoff, 18–59 age rules, and LIC nominee claim procedures.', te: 'ఆగస్టు నమోదు గడువు & LIC నామినీ క్లెయిమ్ విధానం చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Bhu Bharati — Pattadar Record Verification', te: 'భూ భారతి — పట్టాదారు వివరాల తనిఖీ' },
      url: 'https://bhubharati.telangana.gov.in/homePage?lang=en',
      verify: { en: 'Confirm active digital Pattadar Passbook eligibility for Rythu Bima.', te: 'రైతు బీమా కోసం డిజిటల్ పట్టాదార్ పాస్‌బుక్ తనిఖీ చేయండి.' }
    }
  ],
  'livestock-vet-dairy-fisheries': [
    {
      type: 'portal',
      title: { en: 'Directorate of Veterinary & Animal Husbandry (1962 Mobile Vet)', te: 'పశుసంవర్ధక శాఖ (1962 మొబైల్ పశువైద్యం)' },
      url: 'https://vahd.telangana.gov.in',
      verify: { en: 'Verify 1962 doorstep veterinary ambulances, vaccination camps, and livestock insurance.', te: '1962 మొబైల్ వెట్, టీకాలు & పశువుల బీమా వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Department of Fisheries Telangana (₹5L GAIS Cover)', te: 'తెలంగాణ మత్స్య శాఖ (₹5L మత్స్యకార బీమా)' },
      url: 'https://fisheries.telangana.gov.in',
      verify: { en: 'Verify Fishermen Cooperative Society membership, free fish seed, and ₹5 Lakh accident cover.', te: 'మత్స్యకార సంఘాలు & ₹5 లక్షల ప్రమాద బీమా నిర్ధారించుకోండి.' }
    }
  ],

  // ---- Utilities: Electricity, Solar & Water ----
  'electricity-connections': [
    {
      type: 'portal',
      title: { en: 'TGSPDCL Online CSC — New Connection & Title Transfer', te: 'TGSPDCL Online CSC — కొత్త కనెక్షన్ & పేరు మార్పు' },
      url: 'https://webportal.tgsouthernpower.org/onlinecsc/',
      verify: { en: 'Direct TGSPDCL Citizen Service Centre for new meters, load changes, and ownership title transfer.', te: 'కొత్త విద్యుత్ మీటర్ & పేరు మార్పు కోసం నేరుగా దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSPDCL — Direct Online Electricity Bill Payment', te: 'TGSPDCL — ఆన్‌లైన్ విద్యుత్ బిల్లు చెల్లింపు' },
      url: 'https://tgsouthernpower.org/pay-your-bill',
      verify: { en: 'Pay Southern/Hyderabad electricity bills online using your 9-digit USC Number.', te: '9 అంకెల USC నంబర్‌తో TGSPDCL బిల్లు చెల్లించండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL — Direct Online Bill Payment (Northern Telangana)', te: 'TGNPDCL — ఆన్‌లైన్ బిల్లు చెల్లింపు (ఉత్తర తెలంగాణ)' },
      url: 'https://tgnpdcl.com/Menu/OnlinePayBIll',
      verify: { en: 'Official Northern Power (.com) online bill payment page for Warangal, Karimnagar, Khammam, Nizamabad & north TG.', te: 'ఉత్తర తెలంగాణ జిల్లాల అధికారిక విద్యుత్ బిల్లు చెల్లింపు పేజీ.' }
    },
    {
      type: 'portal',
      title: { en: 'TGNPDCL — Know Your LT Bill Lookup', te: 'TGNPDCL — మీ LT బిల్లు వివరాలు' },
      url: 'https://tgnpdcl.com/Menu/KnowYourBillLT',
      verify: { en: 'View your current billing details and slab breakdown directly on TGNPDCL.', te: 'మీ ప్రస్తుత TGNPDCL బిల్లు వివరాలను నేరుగా చూడండి.' }
    }
  ],
  'pm-surya-ghar-solar': [
    {
      type: 'act',
      title: { en: 'Electricity Act, 2003 & TGERC Rooftop Solar Net Metering Regulations', te: 'విద్యుత్ చట్టం, 2003 & TGERC రూఫ్‌టాప్ సోలార్ నెట్ మీటరింగ్ నిబంధనలు' },
      citation: { en: 'Central Act No. 36 of 2003 · TGERC Net Metering & MNRE Subsidy Norms', te: 'కేంద్ర చట్టం నం. 36/2003 · TGERC నెట్ మీటరింగ్ & MNRE సబ్సిడీ నియమాలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1577',
      verify: { en: 'Read statutory grid-interconnection framework under the Electricity Act alongside TGERC net-metering and ₹30k–₹78k central subsidy rules.', te: 'విద్యుత్ చట్టం గ్రిడ్-కనెక్షన్ & TGERC నెట్-మీటరింగ్ చట్టపరమైన నిబంధనలు చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'PM Surya Ghar: Muft Bijli Yojana (Official Solar Portal)', te: 'పీఎం సూర్య ఘర్ సోలార్ సబ్సిడీ అధికారిక పోర్టల్' },
      url: 'https://pmsuryaghar.gov.in',
      verify: { en: 'Apply directly for ₹30k/₹60k/₹78k central rooftop solar subsidies and view empanelled Telangana vendors.', te: '₹30k/₹60k/₹78k సోలార్ సబ్సిడీ & ఎంప్యానెల్ విక్రేతలను ఇక్కడ చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TGSPDCL Online CSC (Net Metering & Feasibility)', te: 'TGSPDCL Online CSC (నెట్ మీటరింగ్ & ఫీజిబిలిటీ)' },
      url: 'https://webportal.tgsouthernpower.org/onlinecsc/',
      verify: { en: 'Track DISCOM solar technical feasibility and net-meter commissioning for southern/metro districts.', te: 'సోలార్ ఫీజిబిలిటీ & నెట్ మీటర్ స్థితిని తనిఖీ చేయండి.' }
    }
  ],
  'hmwssb-water-supply': [
    {
      type: 'portal',
      title: { en: 'HMWSSB — 20,000L Free Water Aadhaar Verification', te: 'HMWSSB — 20,000L ఉచిత నీరు ఆధార్ లింక్' },
      url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification',
      verify: { en: 'Direct CAN–Aadhaar verification portal to activate 20,000 litres/month free domestic water in GHMC.', te: 'CAN నంబర్‌తో ఆధార్ లింక్ చేసి నెలకు 20,000L ఉచిత నీరు పొందండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB — Apply for New Water & Sewerage Connection', te: 'HMWSSB — కొత్త నల్లా & డ్రైనేజీ కనెక్షన్ దరఖాస్తు' },
      url: 'https://www.hyderabadwater.gov.in/en/',
      verify: { en: 'Official Single Window application page for new Hyderabad residential and apartment water connections.', te: 'కొత్త నల్లా & డ్రైనేజీ కనెక్షన్ కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'HMWSSB — Online Water Bill Payment (BillDesk)', te: 'HMWSSB — ఆన్‌లైన్ నీటి బిల్లు చెల్లింపు' },
      url: 'https://www.hyderabadwater.gov.in/en/index.php/services/customers-services/pay-bill-billdesk',
      verify: { en: 'Pay monthly HMWSSB water & sewerage bills online directly using your CAN number.', te: 'మీ CAN నంబర్‌తో నెలవారీ నీటి బిల్లు చెల్లించండి.' }
    }
  ],

  // ---- Employment & Labour ----
  'labour-employment-rights': [
    {
      type: 'act',
      title: { en: 'Minimum Wages Act, 1948 & Telangana Zone I/II/III VDA Notifications', te: 'కనీస వేతనాల చట్టం, 1948 & తెలంగాణ జోన్ I/II/III VDA ఉత్తర్వులు' },
      citation: { en: 'Central Act No. 11 of 1948 · Sec. 3–5 & Payment of Wages Act, 1936', te: 'కేంద్ర చట్టం నం. 11/1948 · సెక్షన్ 3–5 & వేతన చెల్లింపు చట్టం 1936' },
      url: 'https://www.indiacode.nic.in/handle/123456789/13246',
      verify: { en: 'Read statutory minimum wage fixing powers, overtime pay rights, and claim remedies before the Assistant Commissioner of Labour.', te: 'కనీస వేతన హక్కులు, ఓవర్‌టైమ్ చెల్లింపు & లేబర్ కమిషనర్ వద్ద ఫిర్యాదు చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Labour Dept — Official Minimum Wages Orders', te: 'తెలంగాణ కార్మిక శాఖ — కనీస వేతనాల అధికారిక ఉత్తర్వులు' },
      url: 'https://labour.telangana.gov.in/minimumWages.do',
      verify: { en: 'Direct access to latest Zone I/II/III Minimum Wages notifications and semi-annual VDA schedules.', te: 'తాజా జోన్ I/II/III కనీస వేతనాలు & VDA ఉత్తర్వులను నేరుగా చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TBOCWWB — Telangana Building & Construction Workers Board', te: 'TBOCWWB — తెలంగాణ భవన నిర్మాణ కార్మికుల బోర్డు' },
      url: 'https://tbocwwb.telangana.gov.in/',
      verify: { en: 'Verify construction worker registration, ₹6L accidental death cover, and ₹30k marriage/maternity benefits.', te: 'నిర్మాణ కార్మిక నమోదు, ₹6L బీమా & ₹30 వేల ప్రయోజనాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'DEET — Digital Employment Exchange of Telangana', te: 'DEET — తెలంగాణ డిజిటల్ ఉపాధి మార్పిడి' },
      url: 'https://deet.telangana.gov.in',
      verify: { en: 'Free verified job matching for Telangana youth and skilled workers.', te: 'తెలంగాణ యువతకు ఉచిత ఉద్యోగ నమోదు వేదిక.' }
    }
  ],
  'rajiv-yuva-vikasam': [
    {
      type: 'act',
      title: { en: 'Telangana Welfare Depts. — Rajiv Yuva Vikasam Self-Employment G.O.s (GOIR)', te: 'తెలంగాణ సంక్షేమ శాఖలు — రాజీవ్ యువ వికాసం స్వయం ఉపాధి G.O.లు (GOIR)' },
      citation: { en: 'Telangana SC/ST/BC/Minority Welfare G.O.s · 70%–100% Unit Subsidies', te: 'తెలంగాణ సంక్షేమ శాఖల G.O.లు · 70%–100% యూనిట్ సబ్సిడీ నిబంధనలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Rajiv Yuva Vikasam unit-cost slabs (₹50k to ₹4 Lakh), 70%–100% subsidy caps, and bank-linkage rules on GOIR.', te: 'రాజీవ్ యువ వికాసం యూనిట్ శ్రేణులు, 70%–100% సబ్సిడీ & బ్యాంకు నిబంధనలు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana OBMMS — Rajiv Yuva Vikasam Official Portal', te: 'తెలంగాణ OBMMS — రాజీవ్ యువ వికాసం పోర్టల్' },
      url: 'https://tgobmms.cgg.gov.in',
      verify: { en: 'Verify SC/ST/BC/EBC/Minority/Christian Corp subsidy tiers (70%–100%) and online applications.', te: 'సబ్సిడీ శ్రేణులు (70%–100%) & ఆన్‌లైన్ దరఖాస్తులు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Sports Authority of Telangana (SATG — 2% Sports Quota)', te: 'తెలంగాణ క్రీడా ప్రాధికార సంస్థ (2% స్పోర్ట్స్ కోటా)' },
      url: 'https://satg.telangana.gov.in',
      verify: { en: 'Verify 2% sports reservation certificate genuineness process and athlete incentives.', te: '2% స్పోర్ట్స్ కోటా ధృవీకరణ & క్రీడా ప్రోత్సాహకాలు తనిఖీ చేయండి.' }
    }
  ],

  // ---- Family, Marriage, Women & Children ----
  'marriage-registration': [
    {
      type: 'act',
      title: { en: 'Telangana Compulsory Registration of Marriages Act, 2002', te: 'తెలంగాణ తప్పనిసరి వివాహ రిజిస్ట్రేషన్ చట్టం, 2002' },
      citation: { en: 'Telangana Act No. 15 of 2002 · Hindu (1955) & Special Marriage (1954) Acts', te: 'తెలంగాణ చట్టం నం. 15/2002 · హిందూ (1955) & స్పెషల్ మ్యారేజ్ (1954) చట్టాలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Compulsory+Registration+of+Marriages+Act+2002',
      verify: { en: 'Verify statutory compulsory marriage registration mandate, minimum legal age (18/21), SRO jurisdiction, and witness rules.', te: 'తప్పనిసరి వివాహ నమోదు, కనీస వయస్సు (18/21), SRO పరిధి & సాక్షుల చట్ట నిబంధనలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Compulsory Online Marriage Registration', te: 'IGRS తెలంగాణ — ఆన్‌లైన్ వివాహ రిజిస్ట్రేషన్' },
      url: 'https://registration.telangana.gov.in/marriageRegistration.htm',
      verify: { en: 'Direct IGRS page for Hindu Marriage (₹200) and Special Marriage Act (₹150 + 30-day notice) slots.', te: 'హిందూ & స్పెషల్ మ్యారేజ్ రిజిస్ట్రేషన్ కోసం నేరుగా స్లాట్ బుక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Waqf Board — e-Qazzath Nikahnama Portal', te: 'తెలంగాణ వక్ఫ్ బోర్డు — ఇ-ఖాజత్ పోర్టల్' },
      url: 'https://waqf.telangana.gov.in',
      verify: { en: 'Verify official Government-appointed Qazi Nikahnama marriage records.', te: 'అధికారిక ఖాజీ నికాహ్‌నామా & వివాహ ధృవపత్రాలను తనిఖీ చేయండి.' }
    }
  ],
  'kalyana-lakshmi': [
    {
      type: 'act',
      title: { en: 'Telangana SC/ST/BC Welfare Depts. — Kalyana Lakshmi G.O.s (GOIR)', te: 'తెలంగాణ SC/ST/BC సంక్షేమ శాఖలు — కళ్యాణ లక్ష్మి G.O.లు (GOIR)' },
      citation: { en: 'G.O.Ms.No.25 (SCDD/BC Welfare, 2014) & G.O.Ms.No.8 (2018) · ₹1,00,116 Grant', te: 'G.O.Ms.No.25 (2014) & G.O.Ms.No.8 (2018) · ₹1,00,116 కళ్యాణ లక్ష్మి సహాయం' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Kalyana Lakshmi ₹1,00,116 grant eligibility for SC, ST, BC & EBC brides, 18+ age rule, and ₹2 Lakh income ceiling on GOIR.', te: 'SC, ST, BC & EBC వధువులకు ₹1,00,116 కళ్యాణ లక్ష్మి అర్హత, 18+ వయస్సు & ₹2 లక్షల ఆదాయ పరిమితి ఉత్తర్వులు GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePASS — Kalyana Lakshmi Online Portal', te: 'తెలంగాణ ePASS — కళ్యాణ లక్ష్మి ఆన్‌లైన్ పోర్టల్' },
      url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp',
      verify: { en: 'Direct portal for Kalyana Lakshmi ₹1,00,116 applications, edits, and live sanction tracking.', te: 'కళ్యాణ లక్ష్మి ₹1,00,116 దరఖాస్తు & స్థితి తనిఖీ పేజీ.' }
    },
    {
      type: 'portal',
      title: { en: 'IGRS Telangana — Online Marriage Registration', te: 'IGRS తెలంగాణ — వివాహ రిజిస్ట్రేషన్' },
      url: 'https://registration.telangana.gov.in/marriageRegistration.htm',
      verify: { en: 'Obtain an official legal marriage certificate alongside your Kalyana Lakshmi application.', te: 'అధికారిక వివాహ ధృవపత్రం కోసం నేరుగా నమోదు చేసుకోండి.' }
    }
  ],
  'she-teams-women-safety': [
    {
      type: 'portal',
      title: { en: 'Telangana Police Women Safety Wing (SHE Teams, T-Safe & Bharosa)', te: 'తెలంగాణ పోలీస్ మహిళా భద్రతా విభాగం (షీ టీమ్స్ & భరోసా)' },
      url: 'https://womensafetywing.telangana.gov.in',
      verify: { en: 'Verify statewide SHE Teams WhatsApp numbers (8712656856), Bharosa Centres, and T-Safe live monitoring.', te: 'షీ టీమ్స్ వాట్సాప్, భరోసా కేంద్రాలు & T-Safe సేవలు నిర్ధారించుకోండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad Police — Hawk Eye Citizen & Women Safety App', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye భద్రతా యాప్' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Download official Hawk Eye SOS and safe-travel registration.', te: 'Hawk Eye SOS & సురక్షిత ప్రయాణ నమోదు వివరాలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'WCD&SC Telangana — Sakhi One Stop Centres (Helpline 181)', te: 'మహిళా & శిశు సంక్షేమ శాఖ — సఖి కేంద్రాలు (181)' },
      url: 'https://wdcw.tg.nic.in',
      verify: { en: 'Verify district Sakhi One Stop Centres and Domestic Violence Protection Officers.', te: 'జిల్లా సఖి కేంద్రాలు & 181 మహిళా హెల్ప్‌లైన్ వివరాలు చూడండి.' }
    },
    {
      type: 'national',
      title: { en: 'CARA — Central Adoption Resource Authority', te: 'కారా (CARA) — చట్టబద్ధ దత్తత పోర్టల్' },
      url: 'https://cara.wcd.gov.in',
      verify: { en: 'Verify the only legal child adoption registration process in India.', te: 'చట్టబద్ధమైన దత్తత నమోదు విధానాన్ని చూడండి.' }
    }
  ],

  // ---- Consumer Rights & Cyber Safety ----
  'consumer-rights-telangana': [
    {
      type: 'act',
      title: { en: 'Consumer Protection Act, 2019 & E-Commerce Rules, 2020', te: 'వినియోగదారుల రక్షణ చట్టం, 2019 & ఇ-కామర్స్ నిబంధనలు, 2020' },
      citation: { en: 'Central Act No. 35 of 2019 · Sec. 2(9), 34 (District Commission) & 35', te: 'కేంద్ర చట్టం నం. 35/2019 · సెక్షన్ 2(9), 34 & 35 (వినియోగదారుల కమిషన్)' },
      url: 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=Consumer+Protection+Act+2019',
      verify: { en: 'Read statutory consumer rights, pecuniary jurisdiction (District ≤₹50L), zero court fee up to ₹5L, and 2-year limitation period.', te: 'వినియోగదారుల హక్కులు, ₹5 లక్షల వరకు ₹0 కోర్టు ఫీజు & జిల్లా కమిషన్ అధికారాలు చదవండి.' }
    },
    {
      type: 'national',
      title: { en: 'e-Jagriti — Official Online Consumer Case Filing', te: 'ఇ-జాగృతి — అధికారిక ఆన్‌లైన్ వినియోగదారుల కోర్టు' },
      url: 'https://e-jagriti.gov.in',
      verify: { en: 'File District/State Consumer Commission cases online yourself (₹0 fee up to ₹5L claims).', te: 'న్యాయవాది లేకుండానే ఆన్‌లైన్‌లో వినియోగదారు కేసు దాఖలు చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Consumer Helpline (1915) — Direct Grievance Registration', te: 'జాతీయ వినియోగదారుల హెల్ప్‌లైన్ (1915) — ఆన్‌లైన్ ఫిర్యాదు' },
      url: 'https://consumerhelpline.gov.in/user/',
      verify: { en: 'Direct citizen login to lodge free pre-litigation complaints against brands, banks & e-commerce.', te: 'బ్రాండ్లు, బ్యాంకులు & ఆన్‌లైన్ షాపింగ్‌పై ఉచితంగా ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Legal Metrology Department (MRP & Weights)', te: 'తెలంగాణ లీగల్ మెట్రాలజీ శాఖ (MRP & తూకాలు)' },
      url: 'https://tglm.cgg.gov.in',
      verify: { en: 'Lodge complaints against shops or theatres charging above printed MRP or short-weighing.', te: 'అధిక MRP & తూకం మోసాలపై అధికారిక ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Consumer Disputes Redressal Commission (SCDRC)', te: 'తెలంగాణ రాష్ట్ర వినియోగదారుల కమిషన్ (SCDRC)' },
      url: 'https://scdrc.tg.nic.in',
      verify: { en: 'Verify Telangana District Commission addresses, cause lists, and orders.', te: 'జిల్లా & రాష్ట్ర వినియోగదారుల కమిషన్ చిరునామాలు చూడండి.' }
    }
  ],
  'cyber-fraud-1930': [
    {
      type: 'national',
      title: { en: 'National Cyber Crime — Direct Financial Fraud Report Form (1930)', te: 'జాతీయ సైబర్ క్రైమ్ — నేరుగా ఫిర్యాదు ఫారమ్ (1930)' },
      url: 'https://cybercrime.gov.in/Webform/Accept.aspx',
      verify: { en: 'Direct filing form to submit UTR numbers and screenshots immediately after dialing 1930.', te: '1930కు కాల్ చేసిన వెంటనే UTR & స్క్రీన్‌షాట్లతో ఇక్కడ ఫిర్యాదు చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'National Cyber Crime — Track Complaint Acknowledgement Status', te: 'జాతీయ సైబర్ క్రైమ్ — ఫిర్యాదు స్థితి తనిఖీ' },
      url: 'https://cybercrime.gov.in/Webform/chkackstatus.aspx',
      verify: { en: 'Track your frozen funds and police action using your Cyber Crime Acknowledgement Number.', te: 'మీ అక్నాలెడ్జ్‌మెంట్ నంబర్‌తో ఫిర్యాదు స్థితి తనిఖీ చేయండి.' }
    },
    {
      type: 'national',
      title: { en: 'CEIR (Sanchar Saathi) — Direct Block Lost/Stolen Mobile Form', te: 'CEIR — పోయిన మొబైల్ IMEI బ్లాక్ ఫారమ్' },
      url: 'https://www.ceir.gov.in/Request/CeirUserBlockRequest.jsp',
      verify: { en: 'Directly block your stolen phone’s IMEI nationwide using your Police Lost Report.', te: 'పోయిన ఫోన్ IMEI ను దేశవ్యాప్తంగా వెంటనే బ్లాక్ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'T-Chits — Telangana Registrar of Chits Official Verification', te: 'T-Chits — తెలంగాణ చిట్ ఫండ్స్ అధికారిక తనిఖీ' },
      url: 'https://registration.telangana.gov.in',
      verify: { en: 'Verify whether a chit fund company holds a legal Commencement Certificate under the Chit Funds Act.', te: 'చిట్ ఫండ్ సంస్థకు అధికారిక అనుమతి ఉందో లేదో తనిఖీ చేయండి.' }
    }
  ],

  // ---- Justice, Police, RTI & Fire Safety ----
  'police-fir-zero-fir': [
    {
      type: 'portal',
      title: { en: 'Telangana Police — Citizen Login & Complaint Tracking', te: 'తెలంగాణ పోలీస్ — సిటిజన్ లాగిన్ & ఫిర్యాదు ట్రాకింగ్' },
      url: 'https://www.tspolice.gov.in',
      verify: { en: 'Direct citizen login to lodge petitions, check FIR/case progress, and access police services.', te: 'ఫిర్యాదు నమోదు & FIR స్థితి తనిఖీ కోసం నేరుగా లాగిన్ అవ్వండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Hyderabad City Police — Hawk Eye Citizen Services', te: 'హైదరాబాద్ పోలీస్ — Hawk Eye పౌర సేవలు' },
      url: 'https://www.hyderabadpolice.gov.in/HawkEye.html',
      verify: { en: 'Official Hawk Eye app page for tenant/domestic help verification and SOS.', te: 'అద్దెదారు వెరిఫికేషన్ & SOS కోసం అధికారిక Hawk Eye పేజీ.' }
    },
    {
      type: 'portal',
      title: { en: 'Cyberabad Police — Official Citizen & Verification Forms', te: 'సైబరాబాద్ పోలీస్ — పౌర & వెరిఫికేషన్ ఫారాలు' },
      url: 'https://www.cyberabadpolice.gov.in/information/forms.html',
      verify: { en: 'Download official verification forms for Cyberabad Commissionerate stations.', te: 'సైబరాబాద్ కమిషనరేట్ అధికారిక ఫారాలు డౌన్‌లోడ్ చేయండి.' }
    }
  ],
  'free-legal-aid-lok-adalat': [
    {
      type: 'national',
      title: { en: 'NALSA / TSLSA — Direct Online Free Legal Aid Application', te: 'NALSA / TSLSA — ఆన్‌లైన్ ఉచిత న్యాయ సహాయ దరఖాస్తు' },
      url: 'https://nalsa.gov.in',
      verify: { en: 'Directly submit your online application for a free panel lawyer without visiting a court first.', te: 'కోర్టుకు వెళ్లకుండానే ఉచిత న్యాయవాది కోసం ఆన్‌లైన్‌లో దరఖాస్తు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Legal Services Authority (TSLSA — 15100)', te: 'తెలంగాణ రాష్ట్ర న్యాయ సేవాధికార సంస్థ (TSLSA — 15100)' },
      url: 'https://tslsa.telangana.gov.in',
      verify: { en: 'Verify District Legal Services Authorities (DLSA), National Lok Adalat schedules, and eligibility.', te: 'DLSA చిరునామాలు & జాతీయ లోక్ అదాలత్ తేదీలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana Lokayukta & HRCNet Human Rights Portal', te: 'తెలంగాణ లోకాయుక్త & మానవ హక్కుల కమిషన్' },
      url: 'https://lokayukta.telangana.gov.in',
      verify: { en: 'Verify Lokayukta Form I/II anti-corruption complaint rules (₹150) and file TSHRC complaints on nhrc.nic.in.', te: 'లోకాయుక్త ఫారమ్ I & II నిబంధనలు & మానవ హక్కుల ఫిర్యాదు విధానం చూడండి.' }
    }
  ],
  'rti-telangana': [
    {
      type: 'act',
      title: { en: 'Right to Information (RTI) Act, 2005', te: 'సమాచార హక్కు చట్టం (RTI), 2005' },
      citation: { en: 'Central Act No. 22 of 2005 · Sec. 6, 7(1) (30-Day / 48-Hr) & Sec. 19–20', te: 'కేంద్ర చట్టం నం. 22/2005 · సెక్షన్ 6, 7(1) (30 రోజులు/48 గంటలు) & 19–20' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21617',
      verify: { en: 'Read statutory 30-day reply mandate (48 hours for life/liberty), BPL ₹0 fee exemption, First/Second Appeals, and ₹250/day PIO penalty.', te: '30 రోజుల (ప్రాణం/స్వేచ్ఛకు 48 గంటలు) గడువు, BPL ఉచిత మినహాయింపు & PIO జరిమానా చట్టం చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana RTI Online Filing Portal (₹10 / Free BPL)', te: 'తెలంగాణ RTI ఆన్‌లైన్ పోర్టల్ (₹10 / BPL ఉచితం)' },
      url: 'https://rti.telangana.gov.in',
      verify: { en: 'File RTI applications and First Appeals online to any Telangana State Department.', te: 'ఏ తెలంగాణ ప్రభుత్వ శాఖకైనా ఆన్‌లైన్‌లో RTI & మొదటి అప్పీల్ దాఖలు చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana State Information Commission (TGIC — Second Appeal)', te: 'తెలంగాణ రాష్ట్ర సమాచార కమిషన్ (TGIC — రెండవ అప్పీల్)' },
      url: 'https://tgic.telangana.gov.in',
      verify: { en: 'Check Second Appeal procedures, hearing cause lists, and penalty orders against PIOs.', te: 'రెండవ అప్పీల్ విధానం & విచారణ తేదీలు చూడండి.' }
    },
    {
      type: 'act',
      title: { en: 'GOIR — Search Official Telangana Government Orders (Free)', te: 'GOIR — తెలంగాణ అధికారిక ప్రభుత్వ ఉత్తర్వులు (ఉచితం)' },
      citation: { en: 'RTI Act Sec. 4 Proactive Disclosures · Telangana GOIR Repository', te: 'RTI సెక్షన్ 4 స్వచ్ఛంద ప్రచురణ · తెలంగాణ GOIR పోర్టల్' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Check whether the Government Order you need is already published for instant free download.', te: 'ప్రభుత్వ ఉత్తర్వులను (GO) ఉచితంగా నేరుగా డౌన్‌లోడ్ చేసుకోండి.' }
    }
  ],
  'fire-safety-noc': [
    {
      type: 'portal',
      title: { en: 'Telangana Fire Services — Online NOC & Renewal Portal', te: 'తెలంగాణ అగ్నిమాపక సేవలు — ఆన్‌లైన్ ఫైర్ NOC పోర్టల్' },
      url: 'https://fire.telangana.gov.in',
      verify: { en: 'Verify Telangana Fire Service Act 1999 height rules, Provisional/Final NOCs, and firecracker stall permits.', te: 'భవనాల ఫైర్ NOC నిబంధనలు, రెన్యువల్ & ఆన్‌లైన్ దరఖాస్తు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'TG-bPASS — Integrated Building & Provisional Fire NOC', te: 'TG-bPASS — భవన & ప్రొవిజనల్ ఫైర్ NOC' },
      url: 'https://tgbpass.telangana.gov.in',
      verify: { en: 'Submit combined building and provisional fire drawings for high-rise approvals.', te: 'కొత్త బహుళ అంతస్తుల భవనాల ఫైర్ అనుమతి కోసం దరఖాస్తు చేయండి.' }
    }
  ],

  // ---- Environment & Rural ----
  'rural-gram-panchayat': [
    {
      type: 'act',
      title: { en: 'Telangana Panchayat Raj Act, 2018', te: 'తెలంగాణ పంచాయతీ రాజ్ చట్టం, 2018' },
      citation: { en: 'Telangana Act No. 5 of 2018 · Gram Sabha, House Tax & GP Permissions', te: 'తెలంగాణ చట్టం నం. 5/2018 · గ్రామ సభ, ఇంటి పన్ను & పంచాయతీ అధికారాలు' },
      url: 'https://www.indiacode.nic.in/handle/123456789/21798',
      verify: { en: 'Read statutory Gram Sabha powers, village house tax assessment, rural layout/building approvals, and sanitation mandates.', te: 'గ్రామ సభ అధికారాలు, గ్రామ ఇంటి పన్ను, భవన అనుమతులు & పారిశుధ్య చట్ట నిబంధనలు చదవండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana ePanchayat Portal (House Tax & GP Services)', te: 'తెలంగాణ ఇ-పంచాయతీ పోర్టల్' },
      url: 'https://epanchayat.telangana.gov.in',
      verify: { en: 'Verify Gram Panchayat house tax, rural birth/death certificates, and village trade licences.', te: 'గ్రామ పంచాయతీ ఇంటి పన్ను, జనన/మరణ & లైసెన్స్ సేవలు చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Telangana MGNREGS Portal (100-Day Wage Employment)', te: 'తెలంగాణ MGNREGS (ఉపాధి హామీ) పోర్టల్' },
      url: 'https://nrega.telangana.gov.in',
      verify: { en: 'Verify job card details, muster rolls, daily wages, and social audit reports.', te: 'జాబ్ కార్డు, రోజువారీ వేతనం & మస్టర్ రోల్ వివరాలు తనిఖీ చేయండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Mission Bhagiratha (1800-599-4007 Rural Tap Water)', te: 'మిషన్ భగీరథ (గ్రామీణ తాగునీరు)' },
      url: 'https://missionbhagiratha.telangana.gov.in',
      verify: { en: 'Verify 24×7 rural piped drinking water grievance channels.', te: 'గ్రామీణ తాగునీటి ఫిర్యాదుల వివరాలు నిర్ధారించుకోండి.' }
    }
  ],
  'praja-vani-grievance': [
    {
      type: 'act',
      title: { en: 'Telangana General Administration Dept. (GAD) — Praja Vani Charter G.O.s (GOIR)', te: 'తెలంగాణ సాధారణ పరిపాలన శాఖ (GAD) — ప్రజా వాణి ఫిర్యాదుల పరిష్కార G.O.లు (GOIR)' },
      citation: { en: 'Telangana GAD Praja Vani G.O.s · Collectorate & Praja Bhavan Guidelines', te: 'తెలంగాణ GAD ప్రజా వాణి G.O.లు · కలెక్టరేట్ & ప్రజా భవన్ మార్గదర్శకాలు' },
      url: 'https://goir.telangana.gov.in',
      verify: { en: 'Verify official Praja Vani weekly public grievance schedules (Monday Collectorates / Tue & Fri Praja Bhavan) and disposal rules on GOIR.', te: 'సోమవారం కలెక్టరేట్ & మంగళ/శుక్రవారం ప్రజా భవన్ ప్రజా వాణి ఉత్తర్వులను GOIR లో చూడండి.' }
    },
    {
      type: 'portal',
      title: { en: 'Praja Vani Official Grievance Portal (GAD)', te: 'ప్రజా వాణి అధికారిక ఫిర్యాదుల పోర్టల్ (GAD)' },
      url: 'https://prajapalana.telangana.gov.in',
      verify: { en: 'Track your computerized Praja Vani grievance token and verify weekly Monday / Tue-Fri timings.', te: 'మీ ప్రజా వాణి టోకెన్ స్థితి & వారపు సమయాలను తనిఖీ చేయండి.' }
    }
  ],
  ...ATOMIC_TRANSPORT_SOURCES,
  ...ATOMIC_CERTS_SOURCES,
  ...ATOMIC_LAND_AGRI_SOURCES,
  ...ATOMIC_HOUSING_BIZ_SOURCES,
  ...ATOMIC_EHW_SOURCES,
  ...ATOMIC_UEFC_SOURCES,
  ...ATOMIC_JEG_SOURCES,
  ...DEPT_NEW_SOURCES
};

// Primary verified deep-link URL per Eligibility Checker scheme
export const SCHEME_SOURCES = {
  'mahalakshmi-bus': { label: { en: 'Verify on TGSRTC', te: 'TGSRTC లో తనిఖీ' }, url: 'https://www.tgsrtc.telangana.gov.in' },
  'gruha-jyothi': { label: { en: 'Check Praja Palana Status', te: 'ప్రజా పాలన స్థితి' }, url: 'https://prajapalana.telangana.gov.in/Applicationstatus' },
  'mahalakshmi-lpg': { label: { en: 'Check Praja Palana Status', te: 'ప్రజా పాలన స్థితి' }, url: 'https://prajapalana.telangana.gov.in/Applicationstatus' },
  'rajiv-aarogyasri': { label: { en: 'Search ASRI 2.0 Hospitals', te: 'ASRI 2.0 ఆసుపత్రులు' }, url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' },
  'indiramma-indlu': { label: { en: 'Search Indiramma Status', te: 'ఇందిరమ్మ స్థితి' }, url: 'https://indirammaindlu.telangana.gov.in/applicantSearch' },
  'rythu-bharosa': { label: { en: 'Verify on Rythu Bharosa', te: 'రైతు భరోసా పోర్టల్' }, url: 'https://rythubharosa.telangana.gov.in' },
  'rythu-bima': { label: { en: 'Verify on Agriculture Dept', te: 'వ్యవసాయ శాఖ పోర్టల్' }, url: 'https://agri.telangana.gov.in' },
  'cheyutha-pension': { label: { en: 'Search Cheyutha Pension', te: 'చేయూత పెన్షన్ సెర్చ్' }, url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx' },
  'telangana-epass': { label: { en: 'Apply on Telangana ePASS', te: 'ePASS దరఖాస్తు' }, url: 'https://telanganaepass.cgg.gov.in' },
  'kalyana-lakshmi': { label: { en: 'ePASS Kalyana Lakshmi', te: 'ePASS కళ్యాణ లక్ష్మి' }, url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp' },
  'shaadi-mubarak': { label: { en: 'ePASS Shaadi Mubarak', te: 'ePASS షాదీ ముబారక్' }, url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp' },
  'rajiv-yuva-vikasam': { label: { en: 'Verify on Telangana OBMMS', te: 'OBMMS పోర్టల్' }, url: 'https://tgobmms.cgg.gov.in' },
  'white-ration-card': { label: { en: 'Direct EPDS FSC Search', te: 'EPDS FSC సెర్చ్' }, url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch' }
};

// Primary verified deep-link URL per Printable Document Checklist
export const CHECKLIST_SOURCES = {
  'business-reg': { name: 'TG-iPASS CFE Process & Labour Checklist', url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx' },
  'rwa-reg': { name: 'IGRS Telangana — Societies Registration (RWA)', url: 'https://registration.telangana.gov.in/societyRegistration.htm' },
  'tenant-checklist': { name: 'Hyderabad Police Hawk Eye & IGRS Lease Login', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html' },
  'ration-card': { name: 'Telangana EPDS — Direct FSC Search', url: 'https://epds.telangana.gov.in/FoodSecurityAct/?wicket:bookmarkablePage=:nic.fsc.foodsecurity.FscSearch' },
  'meeseva-certs': { name: 'TG MeeSeva Official Application Forms', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm' },
  'gruha-jyothi-lpg': { name: 'Praja Palana Direct Application Status', url: 'https://prajapalana.telangana.gov.in/Applicationstatus' },
  'aarogyasri': { name: 'Rajiv Aarogyasri ASRI 2.0 Hospital Search', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/' },
  'bhu-bharati': { name: 'Bhu Bharati & IGRS Encumbrance Search', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
  'indiramma-indlu': { name: 'Indiramma Indlu Applicant Search', url: 'https://indirammaindlu.telangana.gov.in/applicantSearch' },
  'cheyutha-pension': { name: 'Cheyutha Social Security Pensions Search', url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx' },
  'kalyana-lakshmi': { name: 'Telangana ePASS Kalyana Lakshmi Portal', url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp' },
  'shaadi-mubarak': { name: 'Telangana ePASS Shaadi Mubarak Portal', url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp' },
  'marriage-registration': { name: 'IGRS Telangana — Marriage Registration', url: 'https://registration.telangana.gov.in/marriageRegistration.htm' },
  'epass-scholarship': { name: 'Telangana ePASS Post-Matric Online Links', url: 'https://telanganaepass.cgg.gov.in' },
  'learners-licence': { name: 'Sarathi Parivahan — Telangana LLR Application', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
  'driving-licence': { name: 'Sarathi Parivahan — Telangana Permanent DL Services', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do' },
  'fire-noc': { name: 'Telangana Fire Services NOC Portal', url: 'https://fire.telangana.gov.in' },
  'food-safety-fssai': { name: 'FSSAI FoSCoS Portal & Consumer Grievance', url: 'https://foscos.fssai.gov.in/consumergrievance' },
  'death-legal-heir': { name: 'Bhu Bharati Virasath & MeeSeva Forms', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en' },
  'rc-ownership-transfer': { name: 'Vahan Parivahan — Telangana Ownership Transfer', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
  'vehicle-interstate-noc': { name: 'Vahan Parivahan — Inter-State NOC & Telangana Re-Registration', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
  'hypothecation-removal': { name: 'Vahan Parivahan — Hypothecation Termination (Form 35)', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml' },
  'igrs-property-deed': { name: 'IGRS Telangana — Market Value, EC & Prohibited Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm' }
};

// Master Verification Registry displayed on #/sources (All Verified Deep Links)
export const OFFICIAL_SOURCE_GROUPS = [
  {
    id: 'state-core',
    title: { en: 'Core Government of Telangana, Guarantees & Orders (GOs)', te: 'తెలంగాణ ప్రభుత్వ ప్రధాన పోర్టళ్లు & ఉత్తర్వులు (GOs)' },
    items: [
      { name: 'Praja Palana — Direct Application Status', url: 'https://prajapalana.telangana.gov.in/Applicationstatus', scope: 'Check live Gruha Jyothi, Mahalakshmi ₹500 LPG, Indiramma Indlu & Cheyutha status' },
      { name: 'GOIR — Government Order Issue Register', url: 'https://goir.telangana.gov.in', scope: 'Official searchable repository of all Telangana Government Orders (G.O.Ms / G.O.Rt)' },
      { name: 'Indiramma Indlu — Applicant Status Search', url: 'https://indirammaindlu.telangana.gov.in/applicantSearch', scope: 'Check L1/L2 Indiramma housing verification & submit grievances (grievenceLogin)' },
      { name: 'Cheyutha Pensions — Beneficiary Status Search', url: 'https://www.cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx', scope: 'Search live social security pension sanction and payment details' },
      { name: 'Praja Vani Grievance Portal & Citizen Status', url: 'https://prajapalana.telangana.gov.in/Applicationstatus', scope: 'Weekly Monday District Collectorate grievance tracking, Praja Palana status & RTI (rti.telangana.gov.in)' },
      { name: 'Telangana e-Gazette (Name Change)', url: 'https://goir.telangana.gov.in', scope: 'Statutory gazette publications and legal Name / Surname Change notifications' }
    ]
  },
  {
    id: 'meeseva-land',
    title: { en: 'MeeSeva, Land Records (Bhu Bharati) & IGRS Registration', te: 'మీసేవ, భూ భారతి & IGRS రిజిస్ట్రేషన్' },
    items: [
      { name: 'TG MeeSeva — Application Forms Download', url: 'https://ts.meeseva.telangana.gov.in/meeseva/home.htm', scope: 'Download official Caste, Income, EWS, Residence, Family Member, WALTA & Late Birth forms' },
      { name: 'TG MeeSeva 2.0 Citizen Self-Service Portal', url: 'https://ts.meeseva.telangana.gov.in/TSPortal/UserInterface/', scope: 'Online G2C services plus fee cap FAQs (FAQs.html) and status tracking (home.htm)' },
      { name: 'Bhu Bharati Telangana (Land Records & Virasath)', url: 'https://bhubharati.telangana.gov.in/homePage?lang=en', scope: 'ROR-1B, Pahani, Bhudhar IDs, land succession (Virasath) & statutory appeals' },
      { name: 'IGRS — Encumbrance Certificate (EC) Search', url: 'https://registration.telangana.gov.in/EncumbranceSearch.htm', scope: 'Free online property encumbrance & transaction history check' },
      { name: 'IGRS — Market Value & Section 22A Prohibited Check', url: 'https://registration.telangana.gov.in/openProhibitedProperties.htm', scope: 'Verify prohibited survey numbers & official unit rates (UnitRateMV/getDistrictList.htm)' },
      { name: 'IGRS — Societies (RWA) & Marriage Registration', url: 'https://registration.telangana.gov.in/societyRegistration.htm', scope: 'RWA Societies Registration and Compulsory Marriage Registration (marriageRegistration.htm)' }
    ]
  },
  {
    id: 'dept-services',
    title: { en: 'Transport, Utilities, Schools, Business, Health & Police Deep Links', te: 'రవాణా, విద్యుత్, నీరు, పాఠశాలలు, వ్యాపారం, ఆరోగ్యం & పోలీస్' },
    items: [
      { name: 'Sarathi Parivahan — Telangana Driving Licence (LLR/DL)', url: 'https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do', scope: 'Apply for LLR, Permanent DL track test slots, renewals, and IDP' },
      { name: 'Vahan Parivahan — Telangana Vehicle RC & Transfer', url: 'https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml', scope: 'RC ownership transfer (Form 29/30), hypothecation removal (Form 35), NOC & HSRP (bookmyhsrp.com)' },
      { name: 'Telangana Police — E-Challan Public View', url: 'https://echallan.tspolice.gov.in/publicview/', scope: 'Check photo-verified traffic fines and pay securely online' },
      { name: 'Hyderabad Police Hawk Eye & Cyberabad Tenant Forms', url: 'https://www.hyderabadpolice.gov.in/HawkEye.html', scope: 'Tenant & domestic help verification, SOS, and Cyberabad forms (cyberabadpolice.gov.in/information/forms.html)' },
      { name: 'TG RERA — Registered Projects & Online Complaints', url: 'https://rerait.telangana.gov.in/SearchList/Search', scope: 'Verify RERA projects and lodge Form-M/N builder complaints (complaints-rera.telangana.gov.in)' },
      { name: 'TGSPDCL Online CSC & TGNPDCL Bill Pay (.com)', url: 'https://webportal.tgsouthernpower.org/onlinecsc/', scope: 'New meters, title transfer, TGSPDCL bill pay & TGNPDCL Northern Power (tgnpdcl.com/Menu/OnlinePayBIll)' },
      { name: 'HMWSSB — 20,000L Free Water Aadhaar Verification', url: 'https://bms.hyderabadwater.gov.in/20kl/AadharVerification', scope: 'Activate 20,000L free water, apply for new water connections, or pay bills online' },
      { name: 'GHMC — Property Tax, Trade Licence & Birth/Death', url: 'https://onlinepayments.ghmc.gov.in/PTax/PT_Recipts_Main', scope: 'Property tax receipts, Trade Licence (TLTax/TLPayment), and Birth & Death (bnd.ghmc.gov.in)' },
      { name: 'TG-iPASS CFE Clearances', url: 'https://ipass.telangana.gov.in/UI/TSiPASS/frmCFEcertificateProcess.aspx', scope: 'Single-window business clearances, T-IDEA/T-PRIDE & Commercial Taxes (www.tgct.gov.in/tgportal/DLRServices)' },
      { name: 'Telangana Labour — Official Minimum Wages & Registrations', url: 'https://labour.telangana.gov.in/minimumWages.do', scope: 'Scheduled employment minimum wages, Zone I/II/III VDA & Shops Act registration' },
      { name: 'Rajiv Aarogyasri ASRI 2.0 Hospital Search', url: 'https://www.rajivaarogyasri.telangana.gov.in/ASRI2.0/', scope: 'Search ₹10L cashless network hospitals, Food Safety (foscos.fssai.gov.in/consumergrievance) & DCA (dca.telangana.gov.in)' },
      { name: 'Telangana ePASS — Kalyana Lakshmi & Shaadi Mubarak', url: 'https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp', scope: 'Direct ₹1,00,116 marriage grant portal & Post-Matric scholarships (telanganaepass.cgg.gov.in)' },
      { name: 'Telangana School Education — ISMS & Private School Complaints', url: 'https://schooledu.telangana.gov.in/ISMS/', scope: 'Private school fee disclosure, PSCMS & DEO overcharging complaints' },
      { name: 'TGPCB Janavani Pollution Portal & Fire Services NOC', url: 'https://telangana-ccr.glensserver.com/', scope: 'File pollution complaints online (10741) and apply for Building Fire NOC (fire.telangana.gov.in)' }
    ]
  },
  {
    id: 'statutes-national',
    title: { en: 'Exact Statutory Acts (India Code) & National Citizen Portals', te: 'అసలు చట్టాలు (ఇండియా కోడ్) & జాతీయ అధికారిక పోర్టళ్లు' },
    items: [
      { name: 'Telangana Buildings (Lease, Rent & Eviction) Control Act, 1960', url: 'https://www.indiacode.nic.in/handle/123456789/8607', scope: 'Exact statutory text on India Code (Section 32 exemptions, deposits & eviction rules)' },
      { name: 'Telangana Apartments Act, 1987 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/8604', scope: 'Exact statutory text governing apartment associations, UDS & Section 21 maintenance defaults' },
      { name: 'Right to Information (RTI) Act, 2005 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/21617', scope: 'Exact statutory text on India Code (30-day reply mandate, BPL fee exemption & appeals)' },
      { name: 'Telangana WALTA Act, 2002 (India Code Telangana Repository)', url: 'https://www.indiacode.nic.in/handle/123456789/2189/simple-search?query=Telangana+Water+Land+and+Trees+Act+2002', scope: 'Official India Code Telangana statute search for borewell spacing and tree protection' },
      { name: 'Right to Education (RTE) Act, 2009 (India Code)', url: 'https://www.indiacode.nic.in/handle/123456789/13682', scope: 'Exact statutory text for RTE Sec 12(1)(c) 25% quota & Sec 13 ban on capitation fees' },
      { name: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007', url: 'https://www.indiacode.nic.in/handle/123456789/2033', scope: 'Exact statutory text on India Code governing RDO Maintenance Tribunals & senior protection' },
      { name: 'TGERC Rooftop Solar PV Grid Interactive Systems Regulation, 2025 (PDF)', url: 'https://www.tgerc.telangana.gov.in/file_upload/uploads/Regulations/Final/tserc/2025/Final%20Solar%20Roof%20top%20Regulation%201%20of%202025%2015112025.pdf', scope: 'Official TGERC Regulation No. 1 of 2025 covering Net, Gross, Group & Virtual Net Metering' },
      { name: 'National Cyber Crime Report Form (1930)', url: 'https://cybercrime.gov.in/Webform/Accept.aspx', scope: 'Direct online cyber fraud filing & financial freeze tracking (cybercrime.gov.in/Webform/chkackstatus.aspx)' },
      { name: 'CEIR — Block Lost or Stolen Mobile IMEI', url: 'https://ceir.gov.in/Request/CeirUserBlockRequest.jsp', scope: 'Direct Sanchar Saathi CEIR form to block lost/stolen phones nationwide' },
      { name: 'National Consumer Helpline (1915) — Direct Grievance Portal', url: 'https://consumerhelpline.gov.in/user/', scope: 'Register consumer complaints directly online alongside e-Jagriti (e-jagriti.gov.in) & NALSA (nalsa.gov.in)' }
    ]
  },
  {
    id: 'opportunities-funding',
    title: { en: 'Livelihood, Farming, Aquaculture, MSME & Startup Opportunity Portals', te: 'జీవనోపాధి, వ్యవసాయం, మత్స్య, MSME & స్టార్టప్ అవకాశాల పోర్టళ్లు' },
    items: [
      { name: 'National Beekeeping & Honey Mission (NBHM — National Bee Board)', url: 'https://nbb.gov.in', scope: 'Beekeeping registration, bee-box & honey extractor subsidies, and Telangana Horticulture apiculture training' },
      { name: 'Pradhan Mantri Matsya Sampada Yojana (PMMSY / NFDP)', url: 'https://nfdp.dof.gov.in/nfdp/', scope: '40%–60% subsidies for Freshwater Pearl Farming, Biofloc, RAS, Ornamental Fish & Aquaculture units' },
      { name: 'National Livestock Mission (NLM — Entrepreneurship Portal)', url: 'https://nlm.udyamimitra.in/', scope: '50% capital subsidy up to ₹50 Lakh for sheep, goat, rural poultry, piggery & fodder units' },
      { name: 'PMEGP e-Portal (KVIC) & PMFME Food Processing (MoFPI)', url: 'https://pmegp.msme.gov.in', scope: '15%–35% small industry setup subsidies (up to ₹50L manufacturing) and PMFME 35% food-processing grants (pmfme.mofpi.gov.in)' },
      { name: 'PM Vishwakarma Scheme (18 Traditional Artisan Trades)', url: 'https://pmvishwakarma.gov.in/', scope: '₹15,000 toolkit incentive, free skill training with ₹500/day stipend & ₹1L–₹2L collateral-free loans at 5%' },
      { name: 'TG-iPASS T-IDEA & T-PRIDE Industrial Subsidies', url: 'https://ipass.telangana.gov.in/', scope: 'Telangana investment subsidies, 35%–45% SC/ST/Women T-PRIDE capital grants, power & stamp duty reimbursements' },
      { name: 'WE Hub Women Entrepreneurs & T-Hub / T-Works Innovation', url: 'https://wehub.telangana.gov.in/', scope: 'State-backed women entrepreneurship incubation, credit linkage, T-Hub startup funding & T-Works prototyping' },
      { name: 'PM-KUSUM Solar Pumps & TGREDCO Renewable Energy', url: 'https://pmkusum.mnre.gov.in/', scope: 'Farmer decentralized solar power plants, solar irrigation pumps, and EV charging infrastructure incentives' },
      { name: 'Telangana Horticulture, Sericulture & Oil Palm (NMEO-OP)', url: 'https://horticulturedept.telangana.gov.in/', scope: 'Polyhouse/shade net 50% subsidy, mushroom units, mulberry sericulture, and Oil Palm cultivation grants' },
      { name: 'Open Data Telangana & TGDPS Hyperlocal Weather', url: 'https://data.telangana.gov.in/', scope: 'Free public government datasets/APIs for startups & researchers, plus mandal-level weather bulletins' }
    ]
  }
];
