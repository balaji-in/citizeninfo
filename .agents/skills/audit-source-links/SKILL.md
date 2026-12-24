---
name: audit-source-links
description: >-
  Audit live HTTP reachability, India Code deep links, and inline portal URLs across
  all Telangana Citizens Information data files. Use whenever verifying sources,
  fixing broken/404 portals, or checking that statutory Act links are deep links.
---

# Audit Source Links & Deep Links

Run a complete reachability and deep-link audit across every explicit `https://` source link and inline auto-linked portal URL in `data/*.js` and `js/locator.js`.

## Steps

1. Run the bundled auditor script from the repository root:
   ```bash
   python3 .agents/skills/audit-source-links/scripts/audit_links.py
   ```
   - Use `--offline` inside restricted sandboxes to check structural rules only (root-only `indiacode.nic.in`, known dead domains, em-dash URL typos).
   - Run without `--offline` (with network access) to live-test every unique URL using `urllib` + `curl -kL` fallback for Indian government servers using legacy TLS renegotiation.
2. Inspect the categorized output (`DNS_DEAD`, `BROKEN_404`, `HTTP_400`, `ROOT_INDIACODE`, `MALFORMED_URL`):
   - **Never guess** a replacement government domain—verify every candidate live (`200 OK`) first.
   - Beware substring double-replacements during bulk edits (e.g., `sircilla` inside `rajannasircilla`).
   - Distinguish geo-restricted Indian portals (e.g., `epds.telangana.gov.in`) from dead domains.
3. For Central Acts on India Code, use exact verified handles (`/handle/123456789/<id>`) or `/handle/123456789/1362/simple-search?query=...`. For Telangana State Acts, use `/handle/123456789/2189/simple-search?query=...`.
4. After applying fixes, bump cache-busters with [bump-cache-busters](../bump-cache-busters/SKILL.md) and re-run `audit_links.py` until `DNS_DEAD`, `BROKEN_404`, `HTTP_400`, and `ROOT_INDIACODE` are all `0`.
