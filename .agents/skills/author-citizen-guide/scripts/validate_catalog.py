#!/usr/bin/env python3
"""Validate JS syntax, ES module imports, guide checklists, related links, and office mappings."""
import os
import shutil
import subprocess
import sys

JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
if not os.path.exists(JSC):
    JSC = shutil.which('jsc') or ''

if not JSC:
    print('ERROR: JavaScriptCore (jsc) not found on PATH or macOS default location.', file=sys.stderr)
    sys.exit(2)

app_check = r"""
const a = readFile('./js/app.js');
new Function(a.replace(/import[\s\S]*?from\s+['"][^'"]+['"];/g, ''));
const l = readFile('./js/locator.js');
new Function(l.replace(/import[\s\S]*?from\s+['"][^'"]+['"];/g, '').replace(/\bexport\s+/g, ''));
print('SYNTAX_OK: js/app.js & js/locator.js');
"""

catalog_check = r"""
import { GUIDES, GUIDE_ALIASES } from './data/guides.js';
import { CATEGORIES } from './data/categories.js';
import { DEPARTMENTS } from './data/departments.js';
import { CHECKLISTS } from './data/checklists.js';
import { SCHEMES } from './data/schemes.js';
import { GUIDE_SOURCES, CHECKLIST_SOURCES, OFFICIAL_SOURCE_GROUPS } from './data/sources.js';
import { DISTRICTS, METRO_STATIONS, RTA_OFFICES, HELPLINES } from './data/locations.js';
import { inferOfficeType, resolveNearestOffices } from './js/locator.js';

const guideIds = new Set(GUIDES.map(g => g.id));
const checklistIds = new Set(CHECKLISTS.map(c => c.id));
const errors = [];

let missingEnTe = 0;
let brokenRelated = 0;
let brokenChecklist = 0;
let missingSources = 0;
let rootIndiaCode = 0;

for (const g of GUIDES) {
  if (!g.title?.en || !g.title?.te || !g.summary?.en || !g.summary?.te) {
    missingEnTe++;
    errors.push('Missing EN/TE title or summary: ' + g.id);
  }
  if (g.checklistId && !checklistIds.has(g.checklistId)) {
    brokenChecklist++;
    errors.push('Broken checklistId on ' + g.id + ': ' + g.checklistId);
  }
  for (const r of (g.related || [])) {
    const resolved = GUIDE_ALIASES[r] || r;
    if (!guideIds.has(resolved)) {
      brokenRelated++;
      errors.push('Broken related link on ' + g.id + ': ' + r);
    }
  }
  const srcs = GUIDE_SOURCES[g.id] || [];
  if (!srcs.length) {
    missingSources++;
  }
  for (const s of srcs) {
    if (s.url && /^https?:\/\/www\.indiacode\.nic\.in\/?$/.test(s.url)) {
      rootIndiaCode++;
      errors.push('Generic root India Code URL on ' + g.id);
    }
  }
}

// Verify key office-type mappings
const sampleLoc = { mode: 'gps', lat: 17.4486, lng: 78.3908, districtId: 'hyderabad', inTelangana: true };
const expectedOffices = {
  'hyderabad-metro': 'metro',
  'pm-surya-ghar-solar': 'electricity',
  'tgsrtc-free-bus': 'tgsrtc',
  'hmwssb-20kl-free-water': 'water-hmwssb',
  'building-fire-noc': 'fire',
  'tg-rera-builder-complaints': 'rera',
  'rta-driving-licence': 'rta',
  'gruha-jyothi': 'praja-palana',
};
for (const [gid, exp] of Object.entries(expectedOffices)) {
  const g = GUIDES.find(x => x.id === gid);
  const got = inferOfficeType(g);
  if (got !== exp) errors.push('Office type mismatch for ' + gid + ': got ' + got + ', expected ' + exp);
  const res = resolveNearestOffices(got, sampleLoc, 'en');
  if (!res?.primaryTitle) errors.push('Empty nearest office resolution for ' + gid);
}

print('CATALOG_STATS: guides=' + GUIDES.length + ' cats=' + CATEGORIES.length + ' depts=' + DEPARTMENTS.length +
      ' checklists=' + CHECKLISTS.length + ' schemes=' + SCHEMES.length + ' districts=' + DISTRICTS.length +
      ' metro=' + METRO_STATIONS.length + ' rta=' + RTA_OFFICES.length + ' helplines=' + HELPLINES.length +
      ' sourceGroups=' + OFFICIAL_SOURCE_GROUPS.length);
print('CHECKS: missingEnTe=' + missingEnTe + ' brokenChecklist=' + brokenChecklist +
      ' brokenRelated=' + brokenRelated + ' missingSources=' + missingSources + ' rootIndiaCode=' + rootIndiaCode);

if (errors.length) {
  print('ERRORS (' + errors.length + '):');
  for (const e of errors.slice(0, 30)) print('  - ' + e);
  throw new Error('Catalog validation failed with ' + errors.length + ' error(s)');
}
print('CATALOG_VALID: PASS');
"""

r1 = subprocess.run([JSC, '-e', app_check], capture_output=True, text=True)
print(r1.stdout.strip())
if r1.returncode != 0:
    print(r1.stderr.strip(), file=sys.stderr)
    sys.exit(r1.returncode)

r2 = subprocess.run([JSC, '-m', '-e', catalog_check], capture_output=True, text=True)
print(r2.stdout.strip())
if r2.returncode != 0:
    print(r2.stderr.strip(), file=sys.stderr)
    sys.exit(r2.returncode)
