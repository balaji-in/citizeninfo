---
name: bump-cache-busters
description: >-
  Bump ES module and stylesheet ?v= cache-buster query parameters consistently
  across index.html, js/app.js, js/locator.js, data/guides.js, and data/sources.js
  so browsers immediately load updated CSS, UI strings, and guide data.
---

# Bump ES Module & Stylesheet Cache-Busters

Because this app runs natively on browser ES modules without a bundler, reloading `index.html` alone does not invalidate cached transitive module imports (`js/i18n.js`, `js/locator.js`, `data/locations.js`, `data/dept-catalog-compiled.js`, etc.).

## Steps

1. Run the version bumper script from the repository root:
   ```bash
   python3 .agents/skills/bump-cache-busters/scripts/bump_version.py --next
   ```
   Or pin a specific version number:
   ```bash
   python3 .agents/skills/bump-cache-busters/scripts/bump_version.py --version 22
   ```
2. Verify all modified modules still parse cleanly:
   ```bash
   python3 .agents/skills/author-citizen-guide/scripts/validate_catalog.py
   ```
