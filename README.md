# Telangana Citizens Information

A modern, bilingual (**English & తెలుగు**) public-information web app cataloging **390+ citizen services, welfare schemes, statutory rights, and livelihood opportunities** across all **30 Government of Telangana Secretariat departments** and **33 districts**.

Every guide is written in plain language for citizen consumption, grounded in its governing Act or Telangana Government Order (G.O.), and linked directly to live-verified official government portals.

## Key Features

- **Unified Departments & Citizen Topics Directory** — Browse seamlessly across all 30 Telangana Secretariat departments or 16 everyday life areas using one consistent card layout.
- **Opportunities, Farming & Small Business Funding** — Discover 115+ verified subsidies, capital grants, and enterprise schemes (NBHM Beekeeping, PMMSY Pearl Farming, PMEGP, PMFME, T-IDEA/T-PRIDE, NLM, WE Hub, PM-KUSUM, and more).
- **Life Events & “What Do I Qualify For?”** — Curated life-stage bundles (*I am… / I want to…*) paired with a private, browser-only household scheme matcher.
- **Contacts: Helplines & Local Offices** — Searchable tap-to-call directory covering statewide 24×7 helplines plus official phone numbers for all 30 departments, alongside a live GPS Nearest Office Finder covering 33 District Collectorates, 30 GHMC Circles, 41 Telangana RTAs, and 39 Hyderabad Metro stations.
- **Context-Aware “Where to Apply”** — Every guide resolves to the real office or counter relevant to that service (Hyderabad Metro stations with distance-sorted station picker, RTA offices, TGSPDCL/TGNPDCL, HMWSSB, Fire Stations, TG RERA, Courts/DLSA, Passport Seva Kendras, TGPCB, etc.).
- **Embedded Interactive Document Checklists** — Print-ready, browser-saved checklists embedded directly beneath each guide's Step-by-Step Process.
- **Law & G.O. Grounded Sources** — Direct deep links to India Code statutes, TGERC regulations, GOIR Government Orders, and authenticated Telangana & national portals, plus automatic clickable inline URLs across all guide copy.
- **Responsive & Bilingual (WCAG 2.1 AA)** — Zero-dependency static web app optimized for both desktop and mobile (`0px` horizontal overflow) with instant English / Telugu switching.

## Running Locally

No build step or package installation is required—serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/) in your browser.

## Project Customizations (`.agents/`)

This repository includes reusable AI agent definitions, skills, multi-agent workflows, and lifecycle hooks built from real editorial, legal-grounding, link-auditing, and UX review cycles:

- **`AGENTS.md`** — Standing project architecture, legal grounding, UX, and cache-busting rules.
- **`.agents/agents/`** — Specialist agents:
  - `document-reviewer` — Plain-language civic writing, bilingual parity, atomicity, and statutory grounding.
  - `source-link-auditor` — Live reachability checks and deep-link verification for India Code & government portals.
  - `ux-ia-inspector` — Desktop (`1440×900`) and mobile (`390×844`) UX, alignment, overflow, and console-error QA.
  - `telangana-office-locator-specialist` — Context-aware nearest-office & station jurisdiction mapping.
- **`.agents/skills/`** — Executable runbooks & helper scripts (`audit-source-links`, `author-citizen-guide`, `verify-ux-desktop-mobile`, `bump-cache-busters`).
- **`.agents/workflows/`** — Dynamic multi-agent Python workflows (`full-catalog-document-review`, `live-link-and-deeplink-audit`, `release-ux-verification`).
- **`.agents/hooks.json` & `.agents/hooks/`** — Automated lifecycle hooks for session context, post-edit link/syntax guards, and git safety checks.

## Disclaimer

This website is an independent public information resource and is not an official Government of Telangana website. Always submit applications and verify latest Government Orders on authenticated `.gov.in` / `.telangana.gov.in` portals or authorized MeeSeva centres.
