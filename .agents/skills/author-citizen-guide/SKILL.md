---
name: author-citizen-guide
description: >-
  Author, update, or split a bilingual (English & Telugu) Telangana citizen guide
  with embedded document checklist, context-aware office mapping, and verified
  statutory Act / Government Order deep links. Use when adding new schemes or
  splitting combined guides.
---

# Author or Split a Telangana Citizen Guide

Follow this procedure whenever adding a new citizen service/scheme or separating two distinct schemes that were previously combined on one page.

## Steps

1. **Ensure One Scheme = One Atomic Page**:
   - Never combine distinct schemes (e.g., keep Kalyana Lakshmi separate from Shaadi Mubarak).
   - Provide complete `en` and `te` fields: `title`, `summary`, `facts`, `ratesTable`, `eligibility`, `steps`, `tips`, `officialLinks`, and `related`.
2. **Write Unambiguous Citizen Copy**:
   - Lead each eligibility bullet with a concise `Term: explanation` phrase.
   - Always clarify *whose* document is required and *why* (e.g., `"Bride’s Mother’s Bank Passbook & Aadhaar"` + reason + exception).
   - Leave spaces around em-dashes (`—`) next to inline portal URLs so `linkifyText()` renders clean clickable links.
3. **Wire Cross-References Across Catalog Files**:
   - Add the guide ID to its subcategory in `data/categories.js` and its owning department in `data/departments.js`.
   - Create or link an accurate inline checklist in `data/checklists.js` (`guide.checklistId`) and register its primary URL in `CHECKLIST_SOURCES` (`data/sources.js`).
   - If the guide is a welfare scheme, add an evaluation entry to `data/schemes.js` so it appears under **Life Events → What Do I Qualify For?**.
   - Verify `inferOfficeType(guide)` in `js/locator.js` maps the guide to its real physical Telangana office/station/desk (not an unrelated GHMC fallback).
4. **Ground in Original Law / G.O. with Deep Links**:
   - Add `GUIDE_SOURCES[guide.id]` in `data/sources.js` (or the relevant `atomic-*.js` / `dept-catalog-compiled.js`) with `type: 'act'` FIRST and a verified deep link (never root `https://www.indiacode.nic.in`).
5. **Validate & Bump Cache-Busters**:
   - Run the catalog integrity validator:
     ```bash
     python3 .agents/skills/author-citizen-guide/scripts/validate_catalog.py
     ```
   - Bump ES module `?v=` versions using [bump-cache-busters](../bump-cache-busters/SKILL.md).
