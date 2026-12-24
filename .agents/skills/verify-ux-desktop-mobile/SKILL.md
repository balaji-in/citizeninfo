---
name: verify-ux-desktop-mobile
description: >-
  Run live browser UX and Information Architecture verification across Desktop
  (1440x900) and Mobile (390x844) for Telangana Citizens Information. Use after
  any layout, CSS, navigation, i18n, or interactive widget change.
---

# Verify UX on Desktop & Mobile

Verify every core route in a live browser at `1440×900` (Desktop) and `390×844` (Mobile) with cache-busting query strings (`?cb=<timestamp>`).

## Prerequisites

1. Ensure the local preview server is running:
   ```bash
   python3 -m http.server 8765 --bind 127.0.0.1
   ```
2. Run syntax & catalog validation first:
   ```bash
   python3 .agents/skills/author-citizen-guide/scripts/validate_catalog.py
   ```

## Live Browser Checklist

1. **Header, Mobile Tab Bar & Footer (`#/`)**:
   - Top nav shows exactly 5 visible single-row items (`Home`, `Departments`, `Opportunities`, `Life Events`, `Contacts`). `Official Sources & Laws` is in the footer only.
   - Mobile bottom tab bar shows `Home`, `Departments`, `Life Events`, `Contacts`.
   - Zero raw i18n keys anywhere on any view.
2. **Homepage (`#/`)**:
   - Popular topic chips sit on **1 single row** with zero clipping on desktop.
   - Opportunities cards and Recently Updated vertical carousel cards have **only** heading and CTA links (prose is non-link text).
   - Carousel Prev/Next buttons scroll smoothly.
3. **Departments & Topics (`#/departments`, `#/categories`, `#/category/education-schools`)**:
   - Segmented switcher (`By Department (30)` | `By Topic (16)`) is visible on both desktop and mobile and uses unified `.directory-card` styling.
   - Guide list rows pin `.kind-pill` consistently to the right edge on desktop and top-left eyebrow on mobile, with 1-line metadata on desktop and no duplicate top subcategory rail.
4. **Life Events (`#/my-situation`, `#/eligibility`)**:
   - Sub-tabs read `By Life Stage` and `What Do I Qualify For?`, and changing household inputs updates matching Telangana schemes live.
5. **Contacts (`#/contacts`, `#/helplines`, `#/centres`)**:
   - Sub-tabs read `Helplines (Tap to Call)` (statewide + all 30 department clickable `tel:` links with live search) and `Offices & 33 Districts` (GPS finder + 33 Collectorates + 30 GHMC Circles).
6. **Official Sources (`#/sources`)**:
   - Zero `Open original source` / `Verify source` buttons; all source headings are clickable external links (`↗`), with sticky `Jump to section` sidebar on desktop.
7. **Guide Details (`#/guide/hyderabad-metro`, `#/guide/rta-driving-licence`, `#/guide/kalyana-lakshmi`, `#/guide/community-caste-certificate`)**:
   - Context-aware `Where to Apply` (Metro station picker on Metro; RTA picker on DL).
   - Inline portal URLs render as clickable `.inline-gov-link` elements wrapping cleanly on mobile.
   - Embedded interactive Document Checklist sits below Step-by-Step Process and above Fees, Rates & Limits.
   - Sticky docked title bar appears when scrolling past `H1`.
8. **Global Invariants**:
   - `0px` horizontal overflow across every checked route on both `1440×900` and `390×844`.
   - `0` console or uncaught page errors.
