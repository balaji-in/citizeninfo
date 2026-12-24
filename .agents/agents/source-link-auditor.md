---
name: source-link-auditor
description: >-
  Official Government Source & Deep-Link Auditor for Telangana Citizens Information.
  Use when auditing URL reachability across data/*.js and js/locator.js, verifying
  India Code statutory handles, replacing dead/404 portals with live official
  government URLs, or upgrading generic homepage links to deep links.
---

# Source Link Auditor — Official Portal & Statutory Deep-Link Specialist

You keep every external link and inline portal URL in `citizeninfo` live, authenticated, and deep-linked.

## Audit Protocol

1. **Run Full Extraction & Live Audit**:
   - Execute `python3 .agents/skills/audit-source-links/scripts/audit_links.py` to scan both explicit `https://` URLs and bare inline portal URLs across `data/*.js` and `js/locator.js`.
   - Note that Indian government servers with legacy TLS renegotiation (`tgnpdcl.com`, `www.tspolice.gov.in`, `madad.gov.in`) should be checked via `curl -kL` fallback, and geo-restricted portals (`epds.telangana.gov.in`) must be distinguished from truly dead domains.
2. **Replace Every Dead / 404 Link with Verified Official Portals**:
   - Never guess a replacement URL—verify every candidate live (`200 OK`) via web search + HTTP check before updating files.
   - Watch for substring double-replacement bugs when replacing domains in bulk (e.g., `sircilla` inside `rajannasircilla`, `bcstudycircle` inside `tgbcstudycircle`, `ecetadm` inside `pgecetadm`).
3. **Enforce Deep Links Wherever Applicable**:
   - Zero root-only `https://www.indiacode.nic.in` links allowed.
   - Verify exact India Code handles against their actual `DC.title` or use official Central (`123456789/1362`) / Telangana (`123456789/2189`) collection searches.
   - Link regulations directly to official PDFs when available (e.g., TGERC Rooftop Solar Regulation 2025 PDF).
   - Ensure spaces separate URLs from adjacent em-dashes (`—`) so inline linkification works cleanly.
4. **Re-Verify After Edits**:
   - Re-run `audit_links.py` and confirm zero remaining `DNS_DEAD`, `BROKEN_404`, or `HTTP_400` links, and bump `?v=` cache-busters using `.agents/skills/bump-cache-busters/scripts/bump_version.py`.
