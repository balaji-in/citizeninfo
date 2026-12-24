# Telangana Citizens Information — Project Rules (`AGENTS.md`)

These standing rules govern all edits, content authoring, UX changes, and verification in the `citizeninfo` repository.

## 1. Architecture & Runtime
- **Zero-build static bilingual web app** (English + Telugu `en` / `te` parity on every user-facing string, title, summary, fact, table, step, tip, and checklist).
- **No bundler or npm build step**: runs directly via native ES modules (`index.html`, `styles.css`, `js/*.js`, `data/*.js`).
- **Validation tools**: Use macOS JavaScriptCore (`/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc`) and `python3` to validate ES module imports, syntax, and data integrity.

## 2. Content & Legal Grounding Standards
- **Every guide must be grounded in original law or Government Order**:
  - `GUIDE_SOURCES[id][0]` MUST be `type: 'act'` with bilingual `title`, `citation` / `goRef`, and a direct verified deep link.
  - **Never** leave generic root `https://www.indiacode.nic.in` links when an exact handle (`/handle/123456789/<id>`) or collection statute search (`/handle/123456789/1362/simple-search?query=...` for Central Acts; `/handle/123456789/2189/simple-search?query=...` for Telangana State Acts) applies.
  - **Never** invent or guess an India Code numeric handle—verify the target Act title live before committing.
- **One scheme or service = one atomic guide page**: Do not merge distinct government schemes onto a single page (e.g., keep **Kalyana Lakshmi** for SC/ST/BC/EBC separate from **Shaadi Mubarak** for notified Minorities, with clean cross-links in `related`).
- **Write for citizen consumption**: Plain, unambiguous wording. Always clarify *whose* document is needed and *why* (e.g., "Bride's Mother's Bank Passbook — required because the ₹1,00,116 grant credits directly to her account").
- **Live verified source links only**: Do not introduce known-dead or 404 domains (such as `Applicationforms.htm`, `online.tgsrtcpass.com`, `epassonlinelinks.do`, `bcwelfare.telangana.gov.in`, `minorities.telangana.gov.in`, `endowments.telangana.gov.in`, `hmfw.telangana.gov.in`, `randb.telangana.gov.in`, `kviconline.gov.in`, `pmayg.nic.in`, `tsocmms.nic.in`, `hrcnet.nic.in`).

## 3. Information Architecture & UX Standards
- **5-item top navigation**: `Home`, `Departments` (unified directory with `By Department` & `By Topic` toggle), `Opportunities`, `Life Events` (`By Life Stage` & `What Do I Qualify For?`), `Contacts` (`Helplines (Tap to Call)` & `Offices & 33 Districts`). Keep `Official Sources & Laws` in the footer only.
- **Guide Detail section order**:
  1. `At a Glance`
  2. `Rules & Eligibility`
  3. `Step-by-Step Process`
  4. `Document Checklist` (embedded inline on the guide page—never a separate nav hub)
  5. `Fees, Rates & Limits` (single unified fees section)
  6. `Practical Tips & Watch-Outs` (warm parchment editorial card)
  7. `Related Guides` (simple title-only single-column list)
- **Guide Right Sidebar order**: `On this page` → `Where to Apply` (context-aware real office/station/desk per guide via `inferOfficeType`, never blind GHMC fallback) → `Sources` (quiet direct links only).
- **Link & Card discipline**:
  - Never wrap entire card prose in `<a>` on Opportunities or Recently Updated cards—make only the **heading** and **CTA** (`Read guide →` / `Read document →`) clickable links.
  - On `Official Sources & Laws` (`#/sources`), make every source heading a clickable external link (`↗`) with no heavy action buttons.
  - Inline government portal URLs in steps, rules, tips, checklists, and tables are automatically linkified via `linkifyText()`—always leave spaces around em-dashes (`—`) next to URLs.
  - Standardize list-row category badges: pinned to the same right track on desktop (`> 560px`), uniform top-left eyebrow on mobile (`<= 560px`).
  - Maintain `0px` horizontal overflow at both `1440×900` desktop and `390×844` mobile, and `0` console/page errors.

## 4. ES Module Cache-Busting Discipline
- Whenever editing `styles.css`, `js/app.js`, `js/i18n.js`, `js/locator.js`, or any `data/*.js` module, bump the `?v=` query parameter consistently in `index.html`, `js/app.js`, `js/locator.js`, `data/guides.js`, and `data/sources.js` (or run `.agents/skills/bump-cache-busters/scripts/bump_version.py`) so open browser tabs never load stale cached modules.
