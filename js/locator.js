// Location-Aware Nearest Office Engine for Telangana Citizens Information
// Supports live browser Geolocation (Haversine distance) + manual District / GHMC Circle selector

import { DISTRICTS, GHMC_CIRCLES, RTA_OFFICES, METRO_STATIONS } from '../data/locations.js?v=32';

const STORAGE_KEY = 'tci_user_location';

export function getSavedLocation() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveLocation(loc) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loc));
  } catch {
    // ignore storage quota errors
  }
}

export function clearSavedLocation() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

// Haversine formula (km)
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function nearestFromList(list, lat, lng) {
  let best = list[0];
  let bestDist = Infinity;
  for (const item of list) {
    const d = distanceKm(lat, lng, item.lat, item.lng);
    if (d < bestDist) {
      bestDist = d;
      best = item;
    }
  }
  return { item: best, distKm: bestDist };
}

export function detectBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const nearestDistrict = nearestFromList(DISTRICTS, lat, lng);
        const nearestGhmc = nearestFromList(GHMC_CIRCLES, lat, lng);
        const inTelangana = nearestDistrict.distKm < 160;
        const inHydMetro = nearestGhmc.distKm < 38;

        const loc = {
          mode: 'gps',
          lat,
          lng,
          districtId: nearestDistrict.item.id,
          districtName: nearestDistrict.item.name,
          districtTe: nearestDistrict.item.te,
          districtDistKm: Number(nearestDistrict.distKm.toFixed(1)),
          ghmcCircle: inHydMetro ? nearestGhmc.item.circle : null,
          ghmcDistKm: inHydMetro ? Number(nearestGhmc.distKm.toFixed(1)) : null,
          inTelangana
        };
        saveLocation(loc);
        resolve(loc);
      },
      err => reject(err),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}

export async function checkLocationPermission() {
  if (!navigator.permissions || !navigator.permissions.query) return 'unknown';
  try {
    const res = await navigator.permissions.query({ name: 'geolocation' });
    return res.state; // 'granted' | 'prompt' | 'denied'
  } catch {
    return 'unknown';
  }
}

export function setPickedRtaOffice(rtaName) {
  const rta = RTA_OFFICES.find(r => r.name === rtaName);
  if (!rta) return setManualDistrict('hyderabad', null);
  const nearestGhmc = nearestFromList(GHMC_CIRCLES, rta.lat, rta.lng);
  const loc = {
    mode: 'manual',
    lat: rta.lat,
    lng: rta.lng,
    districtId: 'hyderabad',
    districtName: 'Hyderabad',
    districtTe: 'హైదరాబాద్',
    districtDistKm: null,
    ghmcCircle: nearestGhmc.item.circle,
    ghmcDistKm: null,
    pickedLabel: rta.name,
    pickedKind: 'rta',
    inTelangana: true
  };
  saveLocation(loc);
  return loc;
}

export function setPickedMetroStation(stationName) {
  const st = METRO_STATIONS.find(s => s.name === stationName);
  if (!st) return setManualDistrict('hyderabad', null);
  const nearestGhmc = nearestFromList(GHMC_CIRCLES, st.lat, st.lng);
  const loc = {
    mode: 'manual',
    lat: st.lat,
    lng: st.lng,
    districtId: 'hyderabad',
    districtName: 'Hyderabad',
    districtTe: 'హైదరాబాద్',
    districtDistKm: null,
    ghmcCircle: nearestGhmc.item.circle,
    ghmcDistKm: null,
    pickedLabel: st.name,
    pickedKind: 'metro',
    inTelangana: true
  };
  saveLocation(loc);
  return loc;
}

// Automatically infers the exact contextually relevant office type for any guide
export function inferOfficeType(guide) {
  if (!guide) return 'praja-palana';
  const id = guide.id || '';
  const dept = guide.deptId || '';
  const explicit = guide.officeType || '';

  // Specific service-level overrides so every guide points to the REAL place you apply
  if (id === 'hyderabad-metro' || id.includes('metro-rail')) return 'metro';
  if (id.startsWith('tgsrtc-') || id.includes('rtc-')) return 'tgsrtc';
  if (id === 'pm-surya-ghar-solar' || id.includes('electricity') || id.includes('solar') || (dept === 'energy' && id !== 'gruha-jyothi')) return 'electricity';
  if (id.startsWith('hmwssb-')) return 'water-hmwssb';
  if (id.includes('fire-noc') || id.includes('firecracker')) return 'fire';
  if (id.includes('rera')) return 'rera';
  if (id.includes('voter-id')) return 'election';
  if (id.includes('tgpcb') || id.includes('pollution')) return 'pollution';
  if (id.includes('passport') || id.includes('pcc')) return 'passport';
  if (id.includes('cyber-fraud') || id.includes('ceir')) return 'cyber-police';
  if (id.includes('civil-court') || id.includes('tslsa') || id.includes('lok-adalat') || id.includes('lokayukta') || id.includes('human-rights') || id.includes('ecourts') || id.includes('mediation') || id.includes('para-legal')) return 'court-legal';
  if (id.includes('gst-') || id.includes('professional-tax')) return 'commercial-tax';
  if (id === 'llp-private-limited-mca') return 'mca-roc';
  if (id.includes('fssai') || id.includes('food-adulteration')) return 'food-safety';
  if (id.includes('excise') || id.includes('neera-cafe')) return 'excise';
  if (id.includes('tree-felling') || id.includes('wildlife') || id.includes('walta') || id.includes('timber-transit') || id.includes('biodiversity')) return 'forest-water';
  if (id.includes('endowments') || id.includes('temple')) return 'endowments';
  if (id.includes('tourism') || id.includes('tgtdc') || id.includes('homestay') || id.includes('heritage-museums')) return 'tourism';
  if (id.includes('sand-booking') || id.includes('ssmms')) return 'sand-mining';
  if (id.includes('rti-telangana') || id.includes('tsic-rti')) return 'rti';
  if (id.includes('senior-citizen-maintenance') || id.includes('elderline')) return 'rdo-revenue';
  if (id.includes('road-damage') || id.startsWith('rb-')) return 'roads';
  if (id.includes('check-dam') || id.includes('lift-irrigation')) return 'agriculture';
  if (id.includes('study-circles') || id.includes('overseas-vidya-nidhi')) return 'school-deo';
  if (id.includes('gram-panchayat') || id.includes('mgnregs') || id.includes('mission-bhagiratha')) return 'panchayat';

  if (explicit) return explicit;
  if (dept === 'transport') return 'rta';
  if (dept === 'health') return 'hospital';
  if (dept === 'home') return 'police-bharosa';
  if (dept === 'agriculture' || dept === 'animal-husbandry') return 'agriculture';
  if (dept === 'school-education' || dept === 'higher-education') return 'school-deo';
  if (dept === 'revenue') return 'sub-registrar';
  return 'praja-palana';
}

export function searchPickableOffices(query, officeType = 'praja-palana', lang = 'en', userLoc = null) {
  const q = (query || '').trim().toLowerCase();
  const refLat = userLoc?.lat ?? 17.3989;
  const refLng = userLoc?.lng ?? 78.4637;

  if (officeType === 'metro') {
    const stations = [];
    for (const st of METRO_STATIONS) {
      if (!q || `${st.name} ${st.line} ${st.address}`.toLowerCase().includes(q)) {
        stations.push({
          kind: 'metro',
          value: st.name,
          title: st.name,
          subtitle: st.address,
          distKm: distanceKm(refLat, refLng, st.lat, st.lng),
          badge: st.line
        });
      }
    }
    stations.sort((a, b) => a.distKm - b.distKm);
    return stations;
  }

  if (officeType === 'rta') {
    const rtaItems = [];
    for (const r of RTA_OFFICES) {
      if (!q || `${r.name} ${r.address}`.toLowerCase().includes(q)) {
        rtaItems.push({
          kind: 'rta',
          value: r.name,
          title: r.name,
          subtitle: r.address,
          distKm: distanceKm(refLat, refLng, r.lat, r.lng),
          badge: 'RTA'
        });
      }
    }
    const metroCovered = new Set(['hyderabad', 'rangareddy', 'medchal']);
    for (const d of DISTRICTS) {
      if (metroCovered.has(d.id)) continue;
      const title = lang === 'te' ? `${d.te} జిల్లా RTA (${d.name})` : `RTA ${d.name} (${d.hq})`;
      const subtitle = `${d.hq}, ${d.name} District – ${d.pincode}`;
      if (!q || `${title} ${d.name} ${d.te} ${d.hq} ${d.pincode}`.toLowerCase().includes(q)) {
        rtaItems.push({
          kind: 'dist',
          value: d.id,
          title,
          subtitle,
          distKm: distanceKm(refLat, refLng, d.lat, d.lng),
          badge: 'RTA'
        });
      }
    }
    rtaItems.sort((a, b) => a.distKm - b.distKm);
    return rtaItems;
  }

  const items = [];

  for (const c of GHMC_CIRCLES) {
    if (!q || `${c.circle} ${c.areas} ${c.zone} ${c.address}`.toLowerCase().includes(q)) {
      items.push({
        kind: 'ghmc',
        value: c.circle,
        title: `Hyderabad · ${c.circle}`,
        subtitle: `${c.areas} (${c.zone} Zone)`,
        distKm: distanceKm(refLat, refLng, c.lat, c.lng),
        badge: 'GHMC'
      });
    }
  }

  for (const d of DISTRICTS) {
    if (!q || `${d.name} ${d.te} ${d.hq} ${d.pincode} ${d.address}`.toLowerCase().includes(q)) {
      items.push({
        kind: 'dist',
        value: d.id,
        title: lang === 'te' ? `${d.te} జిల్లా (${d.name})` : `${d.name} District`,
        subtitle: `${d.hq} · ${d.pincode}`,
        distKm: distanceKm(refLat, refLng, d.lat, d.lng),
        badge: lang === 'te' ? 'జిల్లా' : 'District'
      });
    }
  }

  if (q) {
    for (const r of RTA_OFFICES) {
      if (`${r.name} ${r.address}`.toLowerCase().includes(q)) {
        items.push({
          kind: 'rta',
          value: r.name,
          title: r.name,
          subtitle: r.address,
          distKm: distanceKm(refLat, refLng, r.lat, r.lng),
          badge: 'RTA'
        });
      }
    }
  }

  items.sort((a, b) => a.distKm - b.distKm);
  return items.slice(0, 20);
}

export function setManualDistrict(districtId, ghmcCircleName = null) {
  const dist = DISTRICTS.find(d => d.id === districtId) || DISTRICTS.find(d => d.id === 'hyderabad');
  const ghmc = ghmcCircleName ? GHMC_CIRCLES.find(c => c.circle === ghmcCircleName) : null;
  const lat = ghmc ? ghmc.lat : dist.lat;
  const lng = ghmc ? ghmc.lng : dist.lng;

  const loc = {
    mode: 'manual',
    lat,
    lng,
    districtId: dist.id,
    districtName: dist.name,
    districtTe: dist.te,
    districtDistKm: null,
    ghmcCircle: ghmc ? ghmc.circle : (dist.id === 'hyderabad' ? 'Circle 17 – Khairatabad' : null),
    ghmcDistKm: null,
    inTelangana: true
  };
  saveLocation(loc);
  return loc;
}

function mapsSearchUrl(query, lat, lng) {
  const q = encodeURIComponent(query);
  if (lat && lng) {
    return `https://www.google.com/maps/search/?api=1&query=${q}&center=${lat},${lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function mapsDirectionsUrl(lat, lng, label) {
  if (lat && lng) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label)}`;
}

// Compute the exact nearest office recommendations for any guide's officeType
export function resolveNearestOffices(officeType, loc, lang = 'en') {
  const effectiveLoc = loc || {
    mode: 'default',
    lat: 17.3989,
    lng: 78.4637,
    districtId: 'hyderabad',
    districtName: 'Hyderabad',
    districtTe: 'హైదరాబాద్',
    ghmcCircle: null,
    inTelangana: true
  };

  const district = DISTRICTS.find(d => d.id === effectiveLoc.districtId) || DISTRICTS[3];
  const nearGhmc = nearestFromList(GHMC_CIRCLES, effectiveLoc.lat, effectiveLoc.lng);
  const nearRta = nearestFromList(RTA_OFFICES, effectiveLoc.lat, effectiveLoc.lng);
  const nearMetro = nearestFromList(METRO_STATIONS, effectiveLoc.lat, effectiveLoc.lng);
  const isMetro = ['hyderabad', 'rangareddy', 'medchal', 'sangareddy'].includes(district.id) && nearGhmc.distKm < 45;

  const useLiveGps = effectiveLoc.mode === 'gps' && effectiveLoc.inTelangana;
  const distTag = km => (useLiveGps && km != null ? ` · ~${km.toFixed(1)} km` : '');
  const areaAnchor = isMetro ? `${nearGhmc.item.circle.split('–')[1]?.trim() || 'Hyderabad'}, Telangana` : `${district.hq}, ${district.name}, Telangana`;

  const officeMap = {
    'metro': () => ({
      primaryTitle: nearMetro.item.name,
      address: `${nearMetro.item.address}${distTag(nearMetro.distKm)}`,
      hours: lang === 'te' ? 'ప్రతిరోజూ: ఉదయం 6:00 – రాత్రి 11:00 · మెట్రో హెల్ప్‌లైన్: 040-2333 2555' : 'Daily: 6:00 AM – 11:00 PM · Metro Helpline: 040-2333 2555 · WhatsApp QR: +91 83411 46468',
      directionsUrl: mapsDirectionsUrl(nearMetro.item.lat, nearMetro.item.lng, nearMetro.item.name),
      secondaryLabel: lang === 'te' ? 'సమీప మెట్రో స్టేషన్లన్నీ చూడండి' : 'Search all nearby Metro Stations',
      secondaryUrl: mapsSearchUrl(`Hyderabad Metro Station near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'tgsrtc': () => ({
      primaryTitle: lang === 'te' ? `సమీప TGSRTC బస్ పాస్ కౌంటర్ / బస్ డిపో — ${isMetro ? 'హైదరాబాద్' : district.te}` : `Nearest TGSRTC Bus Pass Counter / Bus Station — ${isMetro ? 'Hyderabad' : district.name}`,
      address: `${areaAnchor} · Online Bus Pass: tgsrtcpass.com · Helpline: 040-6944 0000`,
      hours: lang === 'te' ? 'కౌంటర్లు: ఉదయం 8:00 – రాత్రి 8:00 · ఆన్‌లైన్ దరఖాస్తు 24×7' : 'Pass Counters: 8:00 AM – 8:00 PM · Online Pass Application: 24×7',
      directionsUrl: mapsSearchUrl(`TGSRTC Bus Station or Bus Pass Counter near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప TGSRTC బస్ డిపోలు చూడండి ↗' : 'Find nearby TGSRTC Bus Depots ↗',
      secondaryUrl: mapsSearchUrl(`TGSRTC Bus Depot near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'electricity': () => ({
      primaryTitle: lang === 'te' ? `సమీప ${district.discom} విద్యుత్ కార్యాలయం (CSC / ERO) — ${district.te}` : `Nearest ${district.discom} Electricity Office (CSC / ERO) — ${district.name}`,
      address: `${areaAnchor} · Utility: ${district.discom} · 24×7 Helpline: 1912`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:00 – సాయంత్రం 5:00 · ఆన్‌లైన్ / PM Surya Ghar పోర్టల్ 24×7' : 'Mon–Sat: 10:00 AM – 5:00 PM · Online Portal & 1912 Helpline: 24×7',
      directionsUrl: mapsSearchUrl(`${district.discom} Electricity Office or ERO near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? `సమీప ${district.discom} సబ్-స్టేషన్ / సెక్షన్ ఆఫీస్ ↗` : `Find nearby ${district.discom} Section Office ↗`,
      secondaryUrl: mapsSearchUrl(`${district.discom} Assistant Engineer Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'water-hmwssb': () => ({
      primaryTitle: lang === 'te' ? `సమీప HMWSSB మెట్రో వాటర్ కార్యాలయం (${nearGhmc.item.circle.split('–')[1]?.trim() || 'హైదరాబాద్'})` : `Nearest HMWSSB Metro Water Office (${nearGhmc.item.circle.split('–')[1]?.trim() || 'Hyderabad'})`,
      address: `${areaAnchor} · 24×7 Metro Customer Care & Tankers: 155313`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · 155313 ట్యాంకర్ & ఫిర్యాదులు 24×7' : 'Mon–Sat: 10:30 AM – 5:00 PM · 155313 Tanker & Grievance Desk: 24×7',
      directionsUrl: mapsSearchUrl(`HMWSSB Water Works Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప HMWSSB డివిజన్ ఆఫీసులు ↗' : 'Find nearby HMWSSB Division Offices ↗',
      secondaryUrl: mapsSearchUrl(`Hyderabad Metropolitan Water Supply Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'fire': () => ({
      primaryTitle: lang === 'te' ? `జిల్లా ఫైర్ ఆఫీసర్ (DFO) & తెలంగాణ ఫైర్ స్టేషన్ — ${district.te}` : `District Fire Officer (DFO) & Fire Station — ${district.name}`,
      address: `${areaAnchor} · Emergency Fire Helpline: 101 · Portal: fire.telangana.gov.in`,
      hours: lang === 'te' ? 'NOC దరఖాస్తులు ఆన్‌లైన్ (fire.telangana.gov.in) · అత్యవసరం: 101 (24×7)' : 'Apply online via fire.telangana.gov.in / TG-bPASS · Fire Emergency: 101 (24×7)',
      directionsUrl: mapsSearchUrl(`Fire Station or District Fire Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప ఫైర్ స్టేషన్లు చూడండి ↗' : 'Find nearby Fire Stations ↗',
      secondaryUrl: mapsSearchUrl(`Telangana State Fire Station near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'rera': () => ({
      primaryTitle: lang === 'te' ? 'తెలంగాణ RERA కార్యాలయం (మాసబ్ ట్యాంక్, హైదరాబాద్) & ఆన్‌లైన్ పోర్టల్' : 'Telangana RERA Authority Office (Masab Tank, Hyderabad) & Online Portal',
      address: 'DTCP Building, 640 AC Guards, Masab Tank, Hyderabad – 500004 (File Form-M/N online statewide)',
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · ఆన్‌లైన్ ఫిర్యాదు 24×7' : 'Mon–Sat: 10:30 AM – 5:00 PM · Online Complaint Filing: complaints-rera.telangana.gov.in',
      directionsUrl: mapsDirectionsUrl(17.4021, 78.4547, 'Telangana RERA Masab Tank Hyderabad'),
      secondaryLabel: lang === 'te' ? 'TG RERA ఆన్‌లైన్ ఫిర్యాదు పోర్టల్ ↗' : 'Open TG RERA Online Complaint Portal ↗',
      secondaryUrl: 'https://complaints-rera.telangana.gov.in/'
    }),
    'election': () => ({
      primaryTitle: lang === 'te' ? `నియోజకవర్గ ఎలక్టోరల్ రిజిస్ట్రేషన్ ఆఫీసర్ (ERO) / BLO — ${district.te}` : `Electoral Registration Officer (ERO) / Booth Level Officer — ${district.name}`,
      address: `${areaAnchor} · Voter Helpline: 1950 · Online: voters.eci.gov.in`,
      hours: lang === 'te' ? 'ఆన్‌లైన్ Form 6 / 8 & e-EPIC 24×7 · 1950 ఓటరు హెల్ప్‌లైన్' : 'Apply online 24×7 via voters.eci.gov.in or Voter Helpline App · Helpline: 1950',
      directionsUrl: mapsSearchUrl(`Electoral Registration Officer or Tahsildar Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'ఓటర్ల ఆన్‌లైన్ పోర్టల్ (ECI) ↗' : 'Open National Voters Portal (ECI) ↗',
      secondaryUrl: 'https://voters.eci.gov.in'
    }),
    'pollution': () => ({
      primaryTitle: lang === 'te' ? `TGPCB ప్రాంతీయ కాలుష్య నియంత్రణ కార్యాలయం — ${district.te}` : `TGPCB Regional Pollution Control Office — ${district.name}`,
      address: `${areaAnchor} · 24×7 Pollution Helpline: 10741 · Head Office: Sanath Nagar, Hyderabad`,
      hours: lang === 'te' ? 'ఫిర్యాదులు 24×7 (10741 / జనవాణి) · ఆఫీస్: సోమ – శని 10:30 AM – 5:00 PM' : '24×7 Helpline: 10741 · Office: Mon–Sat 10:30 AM – 5:00 PM',
      directionsUrl: mapsSearchUrl(`Telangana Pollution Control Board TGPCB Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'TGPCB ఆన్‌లైన్ పోర్టల్ ↗' : 'Open TGPCB Official Portal ↗',
      secondaryUrl: 'https://tgpcb.cgg.gov.in'
    }),
    'passport': () => ({
      primaryTitle: lang === 'te' ? `సమీప పాస్‌పోర్ట్ సేవా కేంద్రం (PSK / POPSK) — ${district.te}` : `Nearest Passport Seva Kendra (PSK / POPSK) — ${district.name}`,
      address: `${areaAnchor} · Helpline: 1800-258-1800 · Apply first on passportindia.gov.in`,
      hours: lang === 'te' ? 'సోమ – శుక్ర (ఆన్‌లైన్ అపాయింట్‌మెంట్ తప్పనిసరి)' : 'Mon–Fri by online appointment on passportindia.gov.in',
      directionsUrl: mapsSearchUrl(`Passport Seva Kendra PSK or POPSK near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప పోలీస్ స్టేషన్ (వెరిఫికేషన్) ↗' : 'Find nearest Police Station (Verification) ↗',
      secondaryUrl: mapsSearchUrl(`Police Station near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'cyber-police': () => ({
      primaryTitle: lang === 'te' ? `సైబర్ క్రైమ్ పోలీస్ స్టేషన్ (TGCSB) — ${district.te}` : `Cyber Crime Police Station (TGCSB) — ${district.name}`,
      address: `${areaAnchor} · Immediate Fraud Freeze Helpline: 1930 (24×7)`,
      hours: lang === 'te' ? '24×7 అందుబాటులో · ముందుగా 1930 కు కాల్ చేసి cybercrime.gov.in లో నమోదు చేయండి' : '24×7 · Call 1930 immediately & report on cybercrime.gov.in',
      directionsUrl: mapsSearchUrl(`Cyber Crime Police Station near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప పోలీస్ స్టేషన్ ↗' : 'Find nearest Police Station ↗',
      secondaryUrl: mapsSearchUrl(`Police Station near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'court-legal': () => ({
      primaryTitle: lang === 'te' ? `జిల్లా కోర్టు & న్యాయ సేవా అధికార సంస్థ (DLSA) — ${district.te}` : `District Civil Court & Legal Services Authority (DLSA) — ${district.name}`,
      address: `${district.hq}, ${district.name} · Free Legal Aid Helpline: 15100`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · ఉచిత న్యాయ సహాయం: 15100' : 'Mon–Sat: 10:30 AM – 5:00 PM · Free Legal Aid Helpline: 15100',
      directionsUrl: mapsSearchUrl(`District Court Complex ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'DLSA / లోక్ అదాలత్ కేంద్రం ↗' : 'Find District Legal Services Authority (DLSA) ↗',
      secondaryUrl: mapsSearchUrl(`District Legal Services Authority DLSA ${district.hq} Telangana`, district.lat, district.lng)
    }),
    'commercial-tax': () => ({
      primaryTitle: lang === 'te' ? `తెలంగాణ వాణిజ్య పన్నుల సర్కిల్ కార్యాలయం (TGCT) — ${district.te}` : `Telangana Commercial Taxes Circle Office (TGCT) — ${district.name}`,
      address: `${areaAnchor} · GST: gst.gov.in · PT: tgct.gov.in`,
      hours: lang === 'te' ? 'ఆన్‌లైన్ నమోదు 24×7 · ఆఫీస్: సోమ – శని 10:30 AM – 5:00 PM' : 'Online filing 24×7 · Office: Mon–Sat 10:30 AM – 5:00 PM',
      directionsUrl: mapsSearchUrl(`Commercial Taxes Office TGCT near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'TGCT పోర్టల్ ↗' : 'Open TGCT Official Portal ↗',
      secondaryUrl: 'https://www.tgct.gov.in/tgportal/'
    }),
    'mca-roc': () => ({
      primaryTitle: lang === 'te' ? 'రిజిస్ట్రార్ ఆఫ్ కంపెనీస్ (RoC హైదరాబాద్) & MCA V3 ఆన్‌లైన్ పోర్టల్' : 'Registrar of Companies (RoC Hyderabad) & MCA V3 Online Portal',
      address: 'Corporate Bhawan, GSI Post, Tattiannaram, Nagole, Bandlaguda, Hyderabad – 500068',
      hours: lang === 'te' ? '100% ఆన్‌లైన్ (mca.gov.in) · ఆఫీస్: సోమ – శుక్ర 9:30 AM – 6:00 PM' : '100% online via mca.gov.in · RoC Office: Mon–Fri 9:30 AM – 6:00 PM',
      directionsUrl: mapsDirectionsUrl(17.3676, 78.5798, 'Registrar of Companies Hyderabad Corporate Bhawan'),
      secondaryLabel: lang === 'te' ? 'MCA V3 పోర్టల్ తెరవండి ↗' : 'Open MCA V3 Portal ↗',
      secondaryUrl: 'https://www.mca.gov.in'
    }),
    'food-safety': () => ({
      primaryTitle: lang === 'te' ? `జిల్లా ఫుడ్ సేఫ్టీ ఆఫీసర్ (FSSAI / FoSCoS) — ${district.te}` : `District Designated Food Safety Officer (FSSAI) — ${district.name}`,
      address: `${areaAnchor} · FSSAI Helpline: 1800-11-2100 · Apply online on foscos.fssai.gov.in`,
      hours: lang === 'te' ? 'ఆన్‌లైన్ దరఖాస్తు 24×7 · హెల్ప్‌లైన్: 1800-11-2100' : 'Apply & complain 24×7 on FoSCoS · FSSAI Helpline: 1800-11-2100',
      directionsUrl: mapsSearchUrl(`Food Safety Officer FSSAI Office ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'FoSCoS అధికారిక పోర్టల్ ↗' : 'Open FoSCoS Official Portal ↗',
      secondaryUrl: 'https://foscos.fssai.gov.in'
    }),
    'excise': () => ({
      primaryTitle: lang === 'te' ? `జిల్లా ప్రొహిబిషన్ & ఎక్సైజ్ కార్యాలయం — ${district.te}` : `District Prohibition & Excise Office — ${district.name}`,
      address: `${district.hq}, ${district.name} · Excise Helpline: 1800-425-2523`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · ఆన్‌లైన్ EP-1: excise.telangana.gov.in' : 'Mon–Sat: 10:30 AM – 5:00 PM · Online EP-1 Permit: excise.telangana.gov.in',
      directionsUrl: mapsSearchUrl(`Prohibition and Excise Office ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'ఎక్సైజ్ అధికారిక పోర్టల్ ↗' : 'Open Telangana Excise Portal ↗',
      secondaryUrl: 'https://excise.telangana.gov.in'
    }),
    'forest-water': () => ({
      primaryTitle: lang === 'te' ? `జిల్లా అటవీ / భూగర్భ జల కార్యాలయం — ${district.te}` : `District Forest / Groundwater Office (WALTA) — ${district.name}`,
      address: `${district.hq}, ${district.name} · Wildlife & Forest Helpline: 1926 / 1800-425-5364`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · వన్యప్రాణి రక్షణ: 1926 (24×7)' : 'Mon–Sat: 10:30 AM – 5:00 PM · Wildlife Rescue: 1926 (24×7)',
      directionsUrl: mapsSearchUrl(`District Forest Office ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'సమీప మీసేవ కేంద్రం (WALTA) ↗' : 'Find nearest MeeSeva Centre (WALTA) ↗',
      secondaryUrl: mapsSearchUrl(`MeeSeva Centre near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'endowments': () => ({
      primaryTitle: lang === 'te' ? 'తెలంగాణ దేవాదాయ శాఖ & ఆలయ ఆన్‌లైన్ సేవా కౌంటర్' : 'Telangana Endowments Dept. & Temple Online Seva Counter',
      address: `${areaAnchor} · Head Office: Tilak Road, Bogulkunta, Hyderabad · Book online on temple portals`,
      hours: lang === 'te' ? 'ఆన్‌లైన్ దర్శనం & సేవలు 24×7 · దేవాదాయ శాఖ: సోమ – శని 10:30 AM – 5:00 PM' : 'Online Darshan & Sevas 24×7 · Endowments Dept.: Mon–Sat 10:30 AM – 5:00 PM',
      directionsUrl: mapsSearchUrl(`Endowments Department Office ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'దేవాదాయ శాఖ పోర్టల్ ↗' : 'Open Endowments Portal ↗',
      secondaryUrl: 'https://endowments.ts.nic.in'
    }),
    'tourism': () => ({
      primaryTitle: lang === 'te' ? 'తెలంగాణ టూరిజం (TGTDC) సమాచార కేంద్రం & హరిత బుకింగ్' : 'Telangana Tourism (TGTDC) Information & Haritha Booking Desk',
      address: 'Tourism House, Himayatnagar, Hyderabad · 24×7 Tourism Helpline: 1800-425-46464',
      hours: lang === 'te' ? 'ఆన్‌లైన్ బుకింగ్ 24×7 (tourism.telangana.gov.in) · హెల్ప్‌లైన్: 1800-425-46464' : 'Online Booking 24×7 on tourism.telangana.gov.in · Helpline: 1800-425-46464',
      directionsUrl: mapsDirectionsUrl(17.4024, 78.4832, 'Telangana Tourism House Himayatnagar Hyderabad'),
      secondaryLabel: lang === 'te' ? 'TGTDC ఆన్‌లైన్ బుకింగ్ ↗' : 'Open TGTDC Official Portal ↗',
      secondaryUrl: 'https://tourism.telangana.gov.in'
    }),
    'sand-mining': () => ({
      primaryTitle: lang === 'te' ? `TGMDC ఇసుక స్టాక్‌యార్డ్ & SSMMS ఆన్‌లైన్ బుకింగ్ — ${district.te}` : `TGMDC Sand Stockyard & SSMMS Online Booking — ${district.name}`,
      address: `${district.hq}, ${district.name} · Sand Helpline: 155242 · Book on sand.telangana.gov.in`,
      hours: lang === 'te' ? 'ఆన్‌లైన్ స్లాట్ బుకింగ్ 24×7 · హెల్ప్‌లైన్: 155242' : 'Online Slot Booking: 24×7 · Sand Grievance Helpline: 155242',
      directionsUrl: mapsSearchUrl(`TGMDC Sand Stockyard or Mines Office ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'SSMMS ఇసుక బుకింగ్ పోర్టల్ ↗' : 'Open SSMMS Sand Booking Portal ↗',
      secondaryUrl: 'https://sand.telangana.gov.in'
    }),
    'rti': () => ({
      primaryTitle: lang === 'te' ? `సంబంధిత శాఖ పబ్లిక్ ఇన్ఫర్మేషన్ ఆఫీసర్ (PIO) / కలెక్టరేట్ — ${district.te}` : `Concerned Department PIO / Collectorate RTI Counter — ${district.name}`,
      address: `${district.address}, ${district.pincode} · Fee: ₹10 (₹0 for BPL)`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · రిజిస్టర్డ్ పోస్ట్ లేదా ఆన్‌లైన్' : 'Mon–Sat: 10:30 AM – 5:00 PM · File by Registered Post or in person at the concerned Dept. PIO',
      directionsUrl: mapsDirectionsUrl(district.lat, district.lng, district.address),
      secondaryLabel: lang === 'te' ? 'తెలంగాణ సమాచార కమిషన్ (TSIC) ↗' : 'Open Telangana Information Commission ↗',
      secondaryUrl: 'https://tgic.telangana.gov.in'
    }),
    'rdo-revenue': () => ({
      primaryTitle: lang === 'te' ? `రెవెన్యూ డివిజనల్ ఆఫీసర్ (RDO) / తహసీల్దార్ కార్యాలయం — ${district.te}` : `Revenue Divisional Officer (RDO) / Maintenance Tribunal — ${district.name}`,
      address: `${district.hq}, ${district.name} · Elderline: 14567 (Toll-Free)`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · ఎల్డర్‌లైన్: 14567' : 'Mon–Sat: 10:30 AM – 5:00 PM · Free Senior Help: Elderline 14567',
      directionsUrl: mapsSearchUrl(`RDO Revenue Divisional Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప తహసీల్దార్ (MRO) ఆఫీస్ ↗' : 'Find nearest Tahsildar (MRO) Office ↗',
      secondaryUrl: mapsSearchUrl(`Tahsildar MRO Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'roads': () => ({
      primaryTitle: lang === 'te' ? `R&B డివిజన్ కార్యాలయం / ${isMetro ? 'GHMC ఇంజినీరింగ్ వింగ్' : district.te + ' R&B ఆఫీస్'}` : `R&B Division Office / ${isMetro ? 'GHMC Engineering Wing' : district.name + ' R&B Office'}`,
      address: `${areaAnchor} · National Highways: 1033 · GHMC: 040-2111 1111`,
      hours: lang === 'te' ? 'T-RACSHA / MyGHMC యాప్‌లో 24×7 ఫోటో ఫిర్యాదు చేయవచ్చు' : 'Report potholes 24×7 via T-RACSHA / MyGHMC App · NHAI Helpline: 1033',
      directionsUrl: mapsSearchUrl(`Roads and Buildings R&B Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'R&B అధికారిక పోర్టల్ ↗' : 'Open Telangana R&B Portal ↗',
      secondaryUrl: 'https://www.telangana.gov.in/departments/roads-and-buildings/'
    }),
    'panchayat': () => ({
      primaryTitle: lang === 'te' ? `మీ గ్రామ పంచాయతీ సెక్రటరీ / మండల MPDO కార్యాలయం — ${district.te}` : `Local Gram Panchayat Office / Mandal MPDO Office — ${district.name}`,
      address: `${district.hq}, ${district.name} · Rural Water: 1800-599-4007`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · ఆన్‌లైన్: epanchayat.telangana.gov.in' : 'Mon–Sat: 10:30 AM – 5:00 PM · Online: epanchayat.telangana.gov.in',
      directionsUrl: mapsSearchUrl(`MPDO Office or Gram Panchayat Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'ఇ-పంచాయత్ తెలంగాణ పోర్టల్ ↗' : 'Open e-Panchayat Telangana Portal ↗',
      secondaryUrl: 'https://epanchayat.telangana.gov.in'
    }),
    'praja-palana': () => {
      if (isMetro) {
        return {
          primaryTitle: lang === 'te' ? `సమీప GHMC ప్రజా పాలన సేవా కేంద్రం (${nearGhmc.item.circle})` : `Nearest GHMC Circle / Praja Palana Seva Kendra (${nearGhmc.item.circle})`,
          address: `${nearGhmc.item.address} (${nearGhmc.item.zone} Zone)${distTag(nearGhmc.distKm)}`,
          hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · హెల్ప్‌లైన్: 040-2111 1111' : 'Mon–Sat: 10:30 AM – 5:00 PM · GHMC Helpline: 040-2111 1111',
          directionsUrl: mapsDirectionsUrl(nearGhmc.item.lat, nearGhmc.item.lng, nearGhmc.item.address),
          secondaryLabel: lang === 'te' ? 'సమీప మీసేవ & MPDO కార్యాలయం మ్యాప్ ↗' : 'Find nearest MeeSeva / MPDO on Maps ↗',
          secondaryUrl: mapsSearchUrl(`MeeSeva Centre or MPDO Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
        };
      }
      return {
        primaryTitle: lang === 'te' ? `${district.te} జిల్లా కలెక్టరేట్ (IDOC) / మండల MPDO ఆఫీస్` : `${district.name} District Collectorate (IDOC) / Local MPDO Office`,
        address: `${district.address}, ${district.pincode}${distTag(effectiveLoc.districtDistKm)}`,
        hours: lang === 'te' ? 'ప్రజా వాణి: ప్రతి సోమవారం 10:30 AM – 1:30 PM · విద్యుత్: ' + district.discom : `Praja Vani: Every Monday 10:30 AM – 1:30 PM · DISCOM: ${district.discom} (1912)`,
        directionsUrl: mapsDirectionsUrl(district.lat, district.lng, district.address),
        secondaryLabel: lang === 'te' ? 'సమీప MPDO / మున్సిపల్ ప్రజా పాలన కౌంటర్ ↗' : 'Find nearest MPDO / Municipal Praja Palana Desk ↗',
        secondaryUrl: mapsSearchUrl(`MPDO Office or Municipal Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
      };
    },
    'rta': () => {
      if (isMetro) {
        return {
          primaryTitle: nearRta.item.name,
          address: `${nearRta.item.address}${distTag(nearRta.distKm)}`,
          hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:00 – సాయంత్రం 5:00 (స్లాట్ బుకింగ్ తప్పనిసరి)' : 'Mon–Sat: 10:00 AM – 5:00 PM (Pre-book slot online first)',
          directionsUrl: mapsDirectionsUrl(nearRta.item.lat, nearRta.item.lng, nearRta.item.name),
          secondaryLabel: lang === 'te' ? 'సమీప RTA కార్యాలయాలన్నీ చూడండి ↗' : 'Search all nearby RTA Offices ↗',
          secondaryUrl: mapsSearchUrl(`RTA Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
        };
      }
      return {
        primaryTitle: lang === 'te' ? `${district.te} జిల్లా RTA / రవాణా కార్యాలయం` : `${district.name} District RTA / Transport Office`,
        address: `${district.hq}, ${district.name} District, Telangana`,
        hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:00 – సాయంత్రం 5:00' : 'Mon–Sat: 10:00 AM – 5:00 PM (Pre-book slot on Sarathi/Vahan)',
        directionsUrl: mapsSearchUrl(`RTA Office ${district.hq} ${district.name} Telangana`, district.lat, district.lng),
        secondaryLabel: lang === 'te' ? 'సమీప మీసేవ కేంద్రం ↗' : 'Find nearest MeeSeva Centre ↗',
        secondaryUrl: mapsSearchUrl(`MeeSeva Centre near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
      };
    },
    'sub-registrar': () => ({
      primaryTitle: lang === 'te' ? `${district.te} జిల్లా సబ్-రిజిస్ట్రార్ (IGRS) / రిజిస్ట్రార్ ఆఫ్ సొసైటీస్` : `Nearest Sub-Registrar Office (IGRS) / District Registrar — ${district.name}`,
      address: `${areaAnchor} · Collectorate IDOC: ${district.address}`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · IGRS హెల్ప్‌లైన్: 1800-599-4788' : 'Mon–Sat: 10:30 AM – 5:00 PM · IGRS / Bhu Bharati Helpline: 1800-599-4788',
      directionsUrl: mapsSearchUrl(`Sub Registrar Office IGRS near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప తహసీల్దార్ (MRO) కార్యాలయం ↗' : 'Find nearest Tahsildar (MRO) Office ↗',
      secondaryUrl: mapsSearchUrl(`Tahsildar MRO Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'school-deo': () => ({
      primaryTitle: lang === 'te' ? `${district.te} జిల్లా విద్యాధికారి (DEO) కార్యాలయం` : `District Educational Officer (DEO) Office — ${district.name}`,
      address: `${district.address}, ${district.pincode}`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:30 – సాయంత్రం 5:00 · హెల్ప్‌లైన్: 1800-425-7462' : 'Mon–Sat: 10:30 AM – 5:00 PM · School Education Helpline: 1800-425-7462',
      directionsUrl: mapsSearchUrl(`District Educational Officer DEO Office ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'సమీప మీసేవ కేంద్రం (SSC పత్రాలు) ↗' : 'Find nearest MeeSeva Centre (SSC Certificates) ↗',
      secondaryUrl: mapsSearchUrl(`MeeSeva Centre near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'labour-business': () => ({
      primaryTitle: lang === 'te' ? `జిల్లా పరిశ్రమల కేంద్రం (DIC) & అసిస్టెంట్ లేబర్ కమిషనర్ — ${district.te}` : `District Industries Centre (DIC) & Asst. Labour Commissioner — ${district.name}`,
      address: isMetro ? `Commissioner of Industries (Abids) / Nearest GHMC Circle: ${nearGhmc.item.circle}` : `${district.address}, ${district.pincode}`,
      hours: lang === 'te' ? 'TG-iPASS: 040-23441636 · కార్మిక హెల్ప్‌డెస్క్: 8333923734' : 'TG-iPASS: 040-23441636 · Labour Helpdesk: 8333923734',
      directionsUrl: mapsSearchUrl(`Assistant Commissioner of Labour Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప మున్సిపల్ / GHMC ట్రేడ్ లైసెన్స్ ఆఫీస్ ↗' : 'Find nearest Municipal / GHMC Circle Office ↗',
      secondaryUrl: isMetro ? mapsDirectionsUrl(nearGhmc.item.lat, nearGhmc.item.lng, nearGhmc.item.address) : mapsSearchUrl(`Municipal Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'hospital': () => ({
      primaryTitle: lang === 'te' ? `${district.te} సమీప ఆరోగ్యశ్రీ నెట్‌వర్క్ ఆసుపత్రి & బస్తీ/పల్లె దవాఖానా` : `Nearest Rajiv Aarogyasri Network Hospital & Basti/Palle Dawakhana — ${district.name}`,
      address: `${areaAnchor} · 24×7 Toll-Free Health & Aarogyasri Helpline: 104`,
      hours: lang === 'te' ? 'అత్యవసర అంబులెన్స్: 108 · గర్భిణీ అమ్మ ఒడి: 102' : 'Emergency Ambulance: 108 · Pregnant Mother Pickup (Amma Vodi): 102',
      directionsUrl: mapsSearchUrl(`Aarogyasri Government Hospital or Basti Dawakhana near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప ప్రభుత్వ ఆసుపత్రి మ్యాప్ ↗' : 'Find nearest Government Hospital on Maps ↗',
      secondaryUrl: mapsSearchUrl(`Government Area Hospital near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'police-bharosa': () => ({
      primaryTitle: lang === 'te' ? `సమీప తెలంగాణ పోలీస్ స్టేషన్ & భరోసా / సఖి కేంద్రం — ${district.te}` : `Nearest Telangana Police Station & Bharosa / Sakhi Centre — ${district.name}`,
      address: `${areaAnchor} · Unified Emergency: 112 / 100 · Cyber Crime: 1930 · Women: 181`,
      hours: lang === 'te' ? '24×7 అందుబాటులో · జీరో FIR ఏ పోలీస్ స్టేషన్‌లోనైనా దాఖలు చేయవచ్చు' : 'Open 24×7 · Remember: Zero FIR can be filed at ANY Police Station regardless of jurisdiction',
      directionsUrl: mapsSearchUrl(`Police Station near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప సఖి / భరోసా కేంద్రం ↗' : 'Find nearest Bharosa / Sakhi One Stop Centre ↗',
      secondaryUrl: mapsSearchUrl(`Bharosa Centre or Sakhi One Stop Centre ${district.hq} Telangana`, district.lat, district.lng)
    }),
    'consumer': () => ({
      primaryTitle: lang === 'te' ? `${district.te} జిల్లా వినియోగదారుల వివాదాల కమిషన్` : `District Consumer Disputes Redressal Commission — ${district.name}`,
      address: `${district.hq}, ${district.name} · State Commission (SCDRC): Khairatabad, Hyderabad`,
      hours: lang === 'te' ? 'జాతీయ వినియోగదారుల హెల్ప్‌లైన్: 1915 · రేషన్ ఫిర్యాదులు: 1967' : 'National Consumer Helpline: 1915 · PDS Ration Complaints: 1967',
      directionsUrl: mapsSearchUrl(`District Consumer Forum Commission ${district.hq} Telangana`, district.lat, district.lng),
      secondaryLabel: lang === 'te' ? 'సమీప లీగల్ మెట్రాలజీ ఆఫీస్ ↗' : 'Find nearest Legal Metrology Office ↗',
      secondaryUrl: mapsSearchUrl(`Legal Metrology Office ${district.hq} Telangana`, district.lat, district.lng)
    }),
    'agriculture': () => ({
      primaryTitle: lang === 'te' ? `సమీప రైతు వేదిక / మండల వ్యవసాయ అధికారి (MAO) — ${district.te}` : `Nearest Rythu Vedika / Mandal Agriculture Officer (MAO) — ${district.name}`,
      address: `${district.hq}, ${district.name} · Kisan Call Centre: 1800-180-1551 · Mobile Vet: 1962`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 10:00 – సాయంత్రం 5:00 · అగ్రి హెల్ప్‌లైన్: 040-23383520' : 'Mon–Sat: 10:00 AM – 5:00 PM · Telangana Agri Helpline: 040-23383520',
      directionsUrl: mapsSearchUrl(`Mandal Agriculture Office or Rythu Vedika near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప పశువైద్యశాల / రైతు బజార్ ↗' : 'Find nearest Rythu Bazar / Veterinary Clinic ↗',
      secondaryUrl: mapsSearchUrl(`Rythu Bazar near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    }),
    'meeseva': () => ({
      primaryTitle: lang === 'te' ? `సమీప మీసేవ కేంద్రం & తహసీల్దార్ (MRO) — ${district.te}` : `Nearest MeeSeva Centre & Tahsildar (MRO) Office — ${district.name}`,
      address: `${areaAnchor} · Official Fee Caps: ₹62 (Cat A) / ₹80 (Cat B) · Helpdesk: 1100`,
      hours: lang === 'te' ? 'సోమ – శని: ఉదయం 9:30 – సాయంత్రం 6:30 · అధికారిక డైరెక్టరీ: tgmf.in' : 'Mon–Sat: 9:30 AM – 6:30 PM · Also find centres via T-App Folio GPS',
      directionsUrl: mapsSearchUrl(`MeeSeva Centre near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng),
      secondaryLabel: lang === 'te' ? 'సమీప తహసీల్దార్ (MRO) ఆఫీస్ ↗' : 'Find nearest Tahsildar (MRO) Office ↗',
      secondaryUrl: mapsSearchUrl(`Tahsildar MRO Office near ${areaAnchor}`, effectiveLoc.lat, effectiveLoc.lng)
    })
  };

  const resolver = officeMap[officeType] || officeMap['praja-palana'];
  return {
    location: effectiveLoc,
    district,
    isMetro,
    ...resolver()
  };
}
