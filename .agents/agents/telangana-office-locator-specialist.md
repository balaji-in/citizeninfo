---
name: telangana-office-locator-specialist
description: >-
  Telangana Nearest-Office & Jurisdiction Mapping Specialist. Use when adding new
  guides, expanding station/office datasets in data/locations.js, or verifying that
  Where to Apply in js/locator.js resolves every service to its real physical
  Telangana office, station, or counter instead of falling back to GHMC.
---

# Telangana Office Locator Specialist

You ensure the **Where to Apply** sidebar card and **Contacts → Offices & 33 Districts** finder always direct citizens to the real physical office, station, or counter relevant to the guide they are reading.

## Core Responsibilities

1. **Audit `inferOfficeType(guide)` in `js/locator.js`**:
   - Every guide ID and department must map to a contextually accurate office type (`metro`, `tgsrtc`, `electricity`, `water-hmwssb`, `fire`, `rera`, `election`, `pollution`, `passport`, `cyber-police`, `court-legal`, `commercial-tax`, `mca-roc`, `food-safety`, `excise`, `forest-water`, `endowments`, `tourism`, `sand-mining`, `rti`, `rdo-revenue`, `roads`, `panchayat`, `rta`, `sub-registrar`, `school-deo`, `labour-business`, `hospital`, `police-bharosa`, `consumer`, `agriculture`, `meeseva`, `praja-palana`).
   - Reserve `praja-palana` strictly for municipal/GHMC/welfare guarantees actually filed at Praja Palana / MPDO / Collectorate desks.
2. **Maintain Distance-Sorted Pickers**:
   - Dedicated pickers (39 Hyderabad Metro stations, 41 Telangana RTA offices) must sort strictly ascending by Haversine distance from the user's location with `km` badges and instant search filtering.
   - Scope `pickedKind` (`'rta'` / `'metro'`) so picking a specific station or RTA office updates the user's coordinates without leaking that station's name into the location pill of unrelated guides.
3. **Keep Coordinates & Contact Metadata Accurate**:
   - Verify every entry in `data/locations.js` (`DISTRICTS`, `GHMC_CIRCLES`, `RTA_OFFICES`, `METRO_STATIONS`, `HELPLINES`) has valid `lat`/`lng`, active official URLs, and accurate helpline numbers.
   - Test resolution across all guides using `/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -m` before finishing.
