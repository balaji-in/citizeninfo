// Telangana Citizens Information — Modern Information Architecture & UI Controller
import { CATEGORIES, findCategoryAndSub } from '../data/categories.js?v=32';
import { DEPARTMENTS, DEPT_CLUSTERS } from '../data/departments.js?v=32';
import { GUIDES, GUIDE_ALIASES } from '../data/guides.js?v=32';
import { SITUATIONS_IAM, SITUATIONS_IWANT, RECENTLY_UPDATED_GUIDE_IDS } from '../data/situations.js?v=32';
import { SCHEMES } from '../data/schemes.js?v=32';
import { CHECKLISTS } from '../data/checklists.js?v=32';
import { DISTRICTS, GHMC_CIRCLES, REGION_LABELS, HELPLINES } from '../data/locations.js?v=32';
import { GUIDE_SOURCES, SCHEME_SOURCES, CHECKLIST_SOURCES, SOURCE_TYPES, OFFICIAL_SOURCE_GROUPS } from '../data/sources.js?v=32';
import { DEPT_OVERVIEWS, OPPORTUNITY_SECTORS } from '../data/dept-catalog-compiled.js?v=32';
import { t, pick } from './i18n.js?v=32';
import { icon } from './icons.js';
import {
  getSavedLocation,
  checkLocationPermission,
  detectBrowserLocation,
  setManualDistrict,
  setPickedRtaOffice,
  setPickedMetroStation,
  inferOfficeType,
  searchPickableOffices,
  resolveNearestOffices
} from './locator.js?v=32';
import { answerCitizenQuestion, SAMPLE_QUESTIONS } from './qa.js';
import { isFeatureEnabled } from './features.js';

function applyFeatureFlags() {
  document.querySelectorAll('[data-feature]').forEach(el => {
    const enabled = isFeatureEnabled(el.dataset.feature);
    if (el.id === 'qa-drawer') {
      if (!enabled) el.hidden = true;
      return;
    }
    el.hidden = !enabled;
  });
}

function getRecentlyUpdatedGuides(limit = 4) {
  const seen = new Set();
  const uniqueGuides = [];
  for (const g of GUIDES) {
    if (!seen.has(g.id)) {
      seen.add(g.id);
      uniqueGuides.push(g);
    }
  }
  const priorityRank = new Map(RECENTLY_UPDATED_GUIDE_IDS.map((id, idx) => [id, idx]));
  return uniqueGuides
    .slice()
    .sort((a, b) => {
      const timeA = Date.parse(a.updatedAt || a.lastEdited || '') || 0;
      const timeB = Date.parse(b.updatedAt || b.lastEdited || '') || 0;
      if (timeB !== timeA) return timeB - timeA;
      const rankA = priorityRank.has(a.id) ? priorityRank.get(a.id) : Number.MAX_SAFE_INTEGER;
      const rankB = priorityRank.has(b.id) ? priorityRank.get(b.id) : Number.MAX_SAFE_INTEGER;
      return rankA - rankB;
    })
    .slice(0, limit);
}

const state = {
  lang: localStorage.getItem('tci_lang') || 'en',
  userLocation: getSavedLocation(),
  locationPermission: 'unknown',
  officePickerOpen: false,
  officePickerQuery: '',
  selectedSituation: 'tenant',
  lifeEventsTab: 'stages',
  contactsTab: 'helplines',
  homeSituationTab: 'iam',
  categoriesQuery: '',
  browseTab: 'topics',
  deptCluster: 'all',
  deptQuery: '',
  deptDetailKind: 'all',
  deptDetailQuery: '',
  oppSector: 'all',
  oppDept: 'all',
  oppQuery: '',
  helplinesQuery: '',
  helplinesFilter: 'all',
  districtRegion: 'all',
  districtQuery: '',
  sourcesFilter: 'all',
  sourcesQuery: '',
  checklistProgress: JSON.parse(localStorage.getItem('tci_checklists') || '{}'),
  eligibilityProfile: {
    resident: true,
    rationCard: 'white',
    gender: 'female',
    ageGroup: '18-56',
    income: 'low',
    occupation: 'homemaker',
    ownsAgriLand: false,
    powerUnder200: true,
    hasLpg: true,
    ownsPuccaHouse: false,
    hasDisability: false,
    isWidowOrSingleWoman: false
  },
  qaMessages: []
};

const mainEl = document.getElementById('main-content');
let toastTimer = null;
let scrollSpyCleanup = null;
let activeCustomSelectClose = null;
let customSelectGlobalBound = false;

function ensureCustomSelectGlobalListeners() {
  if (customSelectGlobalBound) return;
  customSelectGlobalBound = true;
  document.addEventListener('click', e => {
    if (activeCustomSelectClose && !e.target.closest('.tci-select')) {
      activeCustomSelectClose(false);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && activeCustomSelectClose) {
      activeCustomSelectClose(true);
    }
  });
}

function enhanceSelectDropdowns(root) {
  if (!root) return;
  ensureCustomSelectGlobalListeners();

  const chevronSvg = `<svg class="tci-select__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  const checkSvg = `<svg class="tci-select__check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

  root.querySelectorAll('select.form-select, select.location-select').forEach(select => {
    if (select.dataset.tciEnhanced === '1') return;
    select.dataset.tciEnhanced = '1';

    const wrapper = document.createElement('div');
    wrapper.className = 'tci-select';
    if (select.classList.contains('location-select')) wrapper.classList.add('tci-select--compact');
    if (select.classList.contains('opp-dept-select')) wrapper.classList.add('tci-select--opp');

    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    select.classList.add('tci-select__native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');

    const listboxId = `${select.id || 'sel'}-listbox-${Math.random().toString(36).slice(2, 7)}`;
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'tci-select__trigger';
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', listboxId);

    const associatedLabel = select.id ? root.querySelector(`label[for="${select.id}"]`) : null;
    if (associatedLabel) {
      if (!associatedLabel.id) associatedLabel.id = `${select.id}-label`;
      trigger.setAttribute('aria-labelledby', associatedLabel.id);
      associatedLabel.addEventListener('click', e => {
        e.preventDefault();
        trigger.focus();
        toggleMenu();
      });
    } else if (select.getAttribute('aria-label')) {
      trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
    }

    const valueSpan = document.createElement('span');
    valueSpan.className = 'tci-select__value';
    trigger.appendChild(valueSpan);
    trigger.insertAdjacentHTML('beforeend', chevronSvg);

    const menu = document.createElement('div');
    menu.id = listboxId;
    menu.className = 'tci-select__menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    const optionButtons = [];
    const appendOption = (opt, container) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tci-select__option';
      btn.setAttribute('role', 'option');
      btn.dataset.value = opt.value;
      btn.innerHTML = `<span class="tci-select__option-label">${escapeHtml(opt.textContent.trim())}</span>${checkSvg}`;
      btn.addEventListener('click', () => {
        selectValue(opt.value, true);
      });
      container.appendChild(btn);
      optionButtons.push(btn);
    };

    Array.from(select.children).forEach(child => {
      if (child.tagName === 'OPTGROUP') {
        const grp = document.createElement('div');
        grp.className = 'tci-select__group';
        const grpLabel = document.createElement('div');
        grpLabel.className = 'tci-select__group-label';
        grpLabel.textContent = child.label;
        grp.appendChild(grpLabel);
        Array.from(child.children).forEach(opt => {
          if (opt.tagName === 'OPTION') appendOption(opt, grp);
        });
        menu.appendChild(grp);
      } else if (child.tagName === 'OPTION') {
        appendOption(child, menu);
      }
    });

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);

    let focusedIdx = -1;

    const syncSelectedUI = () => {
      const selectedOpt = select.options[select.selectedIndex] || select.options[0];
      valueSpan.textContent = selectedOpt ? selectedOpt.textContent.trim() : '';
      optionButtons.forEach((btn, idx) => {
        const isSel = btn.dataset.value === select.value;
        btn.classList.toggle('is-selected', isSel);
        btn.setAttribute('aria-selected', String(isSel));
        if (isSel) focusedIdx = idx;
      });
    };

    const setFocusedOption = idx => {
      if (!optionButtons.length) return;
      const clamped = (idx + optionButtons.length) % optionButtons.length;
      focusedIdx = clamped;
      optionButtons.forEach((b, i) => b.classList.toggle('is-focused', i === clamped));
      optionButtons[clamped].scrollIntoView({ block: 'nearest' });
    };

    const closeMenu = (returnFocus = false) => {
      if (menu.hidden) return;
      menu.hidden = true;
      wrapper.classList.remove('is-open', 'tci-select--dropup');
      trigger.setAttribute('aria-expanded', 'false');
      optionButtons.forEach(b => b.classList.remove('is-focused'));
      if (activeCustomSelectClose === closeMenu) activeCustomSelectClose = null;
      if (returnFocus) trigger.focus();
    };

    const openMenu = () => {
      if (activeCustomSelectClose && activeCustomSelectClose !== closeMenu) {
        activeCustomSelectClose(false);
      }
      const rect = trigger.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      wrapper.classList.toggle('tci-select--dropup', spaceBelow < 240 && spaceAbove > spaceBelow);
      wrapper.classList.add('is-open');
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      activeCustomSelectClose = closeMenu;
      syncSelectedUI();
      if (focusedIdx >= 0) setFocusedOption(focusedIdx);
    };

    const toggleMenu = () => {
      if (menu.hidden) openMenu();
      else closeMenu(false);
    };

    const selectValue = (val, dispatch = true) => {
      const changed = select.value !== val;
      select.value = val;
      syncSelectedUI();
      closeMenu(true);
      if (dispatch && changed) {
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    };

    trigger.addEventListener('click', e => {
      e.preventDefault();
      toggleMenu();
    });

    trigger.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (menu.hidden) openMenu();
        else setFocusedOption(focusedIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (menu.hidden) openMenu();
        else setFocusedOption(focusedIdx - 1);
      } else if (e.key === 'Home' && !menu.hidden) {
        e.preventDefault();
        setFocusedOption(0);
      } else if (e.key === 'End' && !menu.hidden) {
        e.preventDefault();
        setFocusedOption(optionButtons.length - 1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (menu.hidden) openMenu();
        else if (focusedIdx >= 0 && optionButtons[focusedIdx]) {
          selectValue(optionButtons[focusedIdx].dataset.value, true);
        }
      } else if (e.key === 'Tab') {
        closeMenu(false);
      }
    });

    syncSelectedUI();
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const INLINE_URL_RE = /(^|[\s(「"'›–—•])((?:https?:\/\/)?(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.)+(?:gov\.in|nic\.in|org\.in|ac\.in|edu\.in|co\.in|res\.in|org|com|info|in|net|io|gov)(?![a-z0-9])(?:\/[^\s<>"'()\[\]）,;。—–]*)?)/g;

function linkifyEscapedText(escaped) {
  if (!escaped) return '';
  return escaped.replace(INLINE_URL_RE, (full, lead, rawUrl) => {
    let clean = rawUrl;
    let trail = '';
    while (clean.length > 0 && /[.,;:!?)]$/.test(clean)) {
      trail = clean.slice(-1) + trail;
      clean = clean.slice(0, -1);
    }
    const host = clean.replace(/^https?:\/\//i, '').split('/')[0];
    const firstLabel = host.split('.')[0];
    if (!firstLabel || firstLabel.length < 2 || /[A-Z]/.test(host)) {
      return full;
    }
    const href = /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
    const display = clean.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
    return `${lead}<a href="${href}" target="_blank" rel="noopener noreferrer" class="inline-gov-link">${display}<span class="inline-gov-link__ext" aria-hidden="true">↗</span></a>${trail}`;
  });
}

function linkifyText(str) {
  return linkifyEscapedText(escapeHtml(str));
}

// Formats "Lead-in Term: rest of text" so long rules & steps scan effortlessly, with clickable URLs
function formatLeadInText(raw) {
  const escaped = escapeHtml(raw);
  const idx = escaped.indexOf(': ');
  if (idx > 2 && idx <= 84) {
    const prefix = escaped.slice(0, idx);
    if (!/https?$/i.test(prefix) && !/\d$/.test(prefix)) {
      const rest = linkifyEscapedText(escaped.slice(idx + 2));
      return `<strong class="lead-in-term">${linkifyEscapedText(prefix)}:</strong> ${rest}`;
    }
  }
  return linkifyEscapedText(escaped);
}

function extractDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function getPrimaryActSource(guideId) {
  const list = GUIDE_SOURCES[guideId] || [];
  return list.find(s => s.type === 'act') || list[0] || null;
}

function getDeptGuides(deptId) {
  const seen = new Set();
  return GUIDES.filter(g => {
    if (g.deptId !== deptId || seen.has(g.id)) return false;
    seen.add(g.id);
    return true;
  });
}

function getKindLabel(kind, lang) {
  if (kind === 'opportunity') return t(lang, 'kindOpportunity');
  if (kind === 'welfare') return t(lang, 'kindWelfare');
  return t(lang, 'kindService');
}

function renderKindPill(kind) {
  const k = kind || 'service';
  return `<span class="kind-pill kind-pill--${escapeHtml(k)}">${escapeHtml(getKindLabel(k, state.lang))}</span>`;
}

function shortSourcePillLabel(src, lang) {
  if (!src) return '';
  let label = pick(src.title, lang) || '';
  label = label
    .replace(/^India Code\s*[—–-]\s*/i, '')
    .replace(/^GOIR\s*[—–-]\s*/i, '')
    .replace(/\s*\(Exact Statute\)/i, '')
    .trim();
  if (label.length > 56) {
    const dashIdx = label.indexOf(' — ');
    if (dashIdx > 8 && dashIdx <= 54) {
      label = label.slice(0, dashIdx).trim();
    }
  }
  return label.length > 58 ? label.slice(0, 55).trim() + '…' : label;
}

function shortActLabel(src, lang) {
  if (!src) return '';
  if (src.goRef && src.goRef.length <= 64) return src.goRef;
  if (src.citation) {
    const cit = pick(src.citation, lang);
    if (cit && cit.length <= 60) return cit;
  }
  return shortSourcePillLabel(src, lang);
}

function showToast(message) {
  const toast = document.getElementById('tci-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.hidden = true;
    }, 220);
  }, 2400);
}

function cleanPhoneHref(numStr) {
  const primary = String(numStr || '').split(/[\/·,]/)[0].trim();
  const digits = primary.replace(/[^0-9+]/g, '');
  return digits ? `tel:${digits}` : null;
}

function parseDepartmentHelplineChips(helplineStr) {
  if (!helplineStr) return [];
  return String(helplineStr)
    .split(/\s*·\s*/)
    .map(s => s.trim())
    .filter(Boolean)
    .map(part => {
      const m = part.match(/(\+?\d[\d\s-]{2,}\d|\b\d{3,6}\b)/);
      const numRaw = m ? m[0].trim() : '';
      const digits = numRaw.replace(/[^0-9+]/g, '');
      return {
        text: part,
        href: digits.length >= 3 ? `tel:${digits}` : null
      };
    });
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(state.lang, key);
  });
  const drawerInput = document.getElementById('qa-drawer-input');
  if (drawerInput) drawerInput.placeholder = t(state.lang, 'askPlaceholder');
  const globalInput = document.getElementById('global-search-input');
  if (globalInput) globalInput.placeholder = t(state.lang, 'quickSearchPlaceholder');

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('tci_lang', lang);
  applyStaticTranslations();
  if (isFeatureEnabled('askTci')) renderDrawerQA();
  renderRoute();
}

function updateActiveNav(routeKey) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.route === routeKey);
  });
  document.querySelectorAll('.mobile-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.route === routeKey);
  });
}

// =========================================================================
// Unified Bilingual Search across Guides, Laws/G.O.s, Departments, Checklists, Districts & GHMC
// =========================================================================
const SEARCH_STOP_WORDS = new Set([
  'the', 'a', 'an', 'to', 'from', 'in', 'for', 'of', 'on', 'at', 'and', 'or', 'is', 'are',
  'my', 'how', 'where', 'can', 'i', 'get', 'do', 'by', 'with', 'into', 'change', 'move'
]);

function searchAll(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];
  const rawTokens = q.split(/[\s,./\-–—()]+/).filter(Boolean);
  const tokens = rawTokens.filter(tok => tok.length > 1 && !SEARCH_STOP_WORDS.has(tok));
  const matchTokens = tokens.length ? tokens : rawTokens;
  const scored = [];

  for (const g of GUIDES) {
    const srcs = GUIDE_SOURCES[g.id] || [];
    const titleHay = `${g.title.en} ${g.title.te}`.toLowerCase();
    const summaryHay = `${g.summary.en} ${g.summary.te} ${g.subcategory?.en || ''}`.toLowerCase();
    const lawText = srcs.map(s => `${s.title?.en || ''} ${s.title?.te || ''} ${s.citation?.en || ''} ${s.goRef || ''}`).join(' ');
    const bodyText = `${(g.eligibility?.en || []).join(' ')} ${(g.steps?.en || []).join(' ')} ${g.fees?.en || ''} ${g.whereToAvail?.en || ''}`;
    const hay = `${titleHay} ${summaryHay} ${g.opportunitySector || ''} ${bodyText} ${lawText}`.toLowerCase();

    let score = 0;
    if (titleHay.includes(q)) score = 100;
    else if (summaryHay.includes(q)) score = 80;
    else if (hay.includes(q)) score = 60;
    else if (matchTokens.length >= 2) {
      const matched = matchTokens.filter(tok => hay.includes(tok));
      const ratio = matched.length / matchTokens.length;
      if (ratio >= 0.75) {
        const titleHits = matchTokens.filter(tok => titleHay.includes(tok)).length;
        const summaryHits = matchTokens.filter(tok => summaryHay.includes(tok)).length;
        score = Math.round(ratio * 40 + titleHits * 12 + summaryHits * 5);
      }
    }

    if (score > 0) {
      const actSrc = srcs.find(s => s.type === 'act') || srcs[0];
      scored.push({
        score,
        item: {
          type: getKindLabel(g.kind, state.lang),
          title: pick(g.title, state.lang),
          desc: pick(g.summary, state.lang),
          meta: actSrc ? shortActLabel(actSrc, state.lang) : '',
          href: `#/guide/${g.id}`
        }
      });
    }
  }

  for (const d of DEPARTMENTS) {
    const ov = DEPT_OVERVIEWS[d.id]?.en || '';
    const hay = `${d.name.en} ${d.name.te} ${d.mandate.en} ${ov} ${d.services.en.join(' ')}`.toLowerCase();
    if (hay.includes(q) || (matchTokens.length >= 2 && matchTokens.every(tok => hay.includes(tok)))) {
      scored.push({
        score: hay.includes(q) ? 55 : 35,
        item: {
          type: state.lang === 'te' ? 'శాఖ' : 'Department',
          title: pick(d.name, state.lang),
          desc: pick(d.mandate, state.lang),
          meta: d.helpline || '',
          href: `#/department/${d.id}`
        }
      });
    }
  }

  for (const c of CHECKLISTS) {
    const hay = `${c.title.en} ${c.title.te} ${c.where.en}`.toLowerCase();
    if (hay.includes(q) || (matchTokens.length >= 2 && matchTokens.every(tok => hay.includes(tok)))) {
      const targetGuideId = GUIDE_ALIASES[c.guideId] || c.guideId;
      scored.push({
        score: hay.includes(q) ? 50 : 30,
        item: {
          type: state.lang === 'te' ? 'చెక్‌లిస్ట్' : 'Checklist',
          title: pick(c.title, state.lang),
          desc: pick(c.where, state.lang),
          meta: `${c.docs.length} ${state.lang === 'te' ? 'పత్రాలు' : 'documents'}`,
          href: `#/guide/${targetGuideId}`
        }
      });
    }
  }

  for (const c of GHMC_CIRCLES) {
    if (`${c.circle} ${c.areas} ${c.zone}`.toLowerCase().includes(q)) {
      scored.push({
        score: 45,
        item: {
          type: 'GHMC Circle',
          title: `${c.circle} (${c.zone} Zone)`,
          desc: `${c.address} · Covers: ${c.areas}`,
          meta: '',
          href: '#/centres'
        }
      });
    }
  }

  for (const d of DISTRICTS) {
    if (d.name.toLowerCase().includes(q) || d.te.includes(query.trim()) || d.hq.toLowerCase().includes(q) || d.pincode.includes(q)) {
      scored.push({
        score: 45,
        item: {
          type: state.lang === 'te' ? 'జిల్లా' : 'District',
          title: state.lang === 'te' ? `${d.te} (${d.name})` : `${d.name} · ${d.te}`,
          desc: `${d.address} · ${d.discom}`,
          meta: d.pincode,
          href: '#/centres'
        }
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const seenHref = new Set();
  const results = [];
  for (const entry of scored) {
    if (seenHref.has(entry.item.href)) continue;
    seenHref.add(entry.item.href);
    results.push(entry.item);
    if (results.length >= 10) break;
  }
  return results;
}

// =========================================================================
// Global Quick Search Modal (Accessible from any page)
// =========================================================================
function initGlobalSearchModal() {
  const modal = document.getElementById('global-search-modal');
  const trigger = document.getElementById('header-search-btn');
  const backdrop = document.getElementById('search-modal-backdrop');
  const closeBtn = document.getElementById('global-search-close');
  const form = document.getElementById('global-search-form');
  const input = document.getElementById('global-search-input');
  const resultsEl = document.getElementById('global-search-results');

  if (!modal || !trigger || !input || !resultsEl) return;

  const paintModalResults = query => {
    const val = (query || '').trim();
    if (!val) {
      const quickPicks = [
        { title: { en: 'Gruha Jyothi (200 Units Free Power)', te: 'గృహ జ్యోతి (200 యూనిట్ల ఉచిత విద్యుత్)' }, href: '#/guide/gruha-jyothi' },
        { title: { en: 'Vehicle RC Transfer (Form 29/30)', te: 'వాహన RC బదిలీ (ఫారమ్ 29/30)' }, href: '#/guide/vehicle-rc-transfer' },
        { title: { en: 'Bhu Bharati Land Records', te: 'భూ భారతి భూ రికార్డులు' }, href: '#/guide/bhu-bharati-land-records' },
        { title: { en: 'Tenant Rights & Lease Stamp Duty', te: 'అద్దెదారుల హక్కులు & స్టాంప్ డ్యూటీ' }, href: '#/guide/tenant-rights-renting' },
        { title: { en: 'RWA Registration & TG RERA', te: 'RWA రిజిస్ట్రేషన్ & TG RERA' }, href: '#/guide/rwa-resident-welfare' },
        { title: { en: 'Police FIR & Zero FIR Rights', te: 'పోలీస్ FIR & జీరో FIR హక్కులు' }, href: '#/guide/zero-fir-rights' }
      ];
      resultsEl.innerHTML = `
        <div class="search-modal__empty">
          <p class="search-modal__hint">${escapeHtml(t(state.lang, 'quickSearchHint'))}</p>
          <div class="search-modal__quick">
            ${quickPicks.map(p => `<a href="${p.href}" class="search-modal__chip">${escapeHtml(pick(p.title, state.lang))}</a>`).join('')}
          </div>
        </div>
      `;
      resultsEl.querySelectorAll('a').forEach(a => a.addEventListener('click', closeModal));
      return;
    }

    const items = searchAll(val);
    if (!items.length) {
      const askEnabled = isFeatureEnabled('askTci');
      resultsEl.innerHTML = `
        <div class="search-result-item">
          <div><span class="search-result-desc">${escapeHtml(t(state.lang, askEnabled ? 'noResultsWithAsk' : 'noResults'))}</span></div>
          ${askEnabled ? `<button type="button" class="btn btn--primary btn--sm" id="modal-ask-fallback">${escapeHtml(t(state.lang, 'navAsk'))}</button>` : ''}
        </div>
      `;
      if (askEnabled) {
        document.getElementById('modal-ask-fallback')?.addEventListener('click', () => {
          closeModal();
          openAskWithQuery(val);
        });
      }
      return;
    }

    resultsEl.innerHTML = items.map(r => `
      <a href="${r.href}" class="search-result-item">
        <div>
          <span class="search-result-title">${escapeHtml(r.title)}</span>
          <span class="search-result-desc">${escapeHtml(r.desc)}</span>
          ${r.meta ? `<span class="search-result-meta">${icon('shieldCheck')} ${escapeHtml(r.meta)}</span>` : ''}
        </div>
        <span class="search-result-type">${escapeHtml(r.type)}</span>
      </a>
    `).join('');
    resultsEl.querySelectorAll('a').forEach(a => a.addEventListener('click', closeModal));
  };

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    input.placeholder = t(state.lang, 'quickSearchPlaceholder');
    input.value = '';
    paintModalResults('');
    setTimeout(() => input.focus(), 20);
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  trigger.addEventListener('click', openModal);
  backdrop?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);
  input.addEventListener('input', () => paintModalResults(input.value));

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const val = input.value.trim();
    const items = searchAll(val);
    closeModal();
    if (items.length) {
      window.location.hash = items[0].href;
    } else if (val && isFeatureEnabled('askTci')) {
      openAskWithQuery(val);
    }
  });

  document.addEventListener('keydown', e => {
    const tag = (e.target?.tagName || '').toLowerCase();
    const inField = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !inField && modal.hidden)) {
      e.preventDefault();
      openModal();
    } else if (e.key === 'Escape') {
      if (!modal.hidden) closeModal();
      const drawer = document.getElementById('qa-drawer');
      if (drawer && !drawer.hidden) {
        drawer.hidden = true;
        document.getElementById('qa-fab')?.setAttribute('aria-expanded', 'false');
      }
    }
  });
}

// =========================================================================
// Reusable Location-Aware Nearest Office Widget HTML + Event Binder
// =========================================================================
function buildDistrictOptionsHtml(selectedVal) {
  const districtOpts = DISTRICTS.map(d =>
    `<option value="dist:${d.id}" ${selectedVal === `dist:${d.id}` ? 'selected' : ''}>${escapeHtml(state.lang === 'te' ? `${d.te} (${d.name})` : `${d.name} District`)}</option>`
  ).join('');
  const ghmcOpts = GHMC_CIRCLES.map(c =>
    `<option value="ghmc:${escapeHtml(c.circle)}" ${selectedVal === `ghmc:${c.circle}` ? 'selected' : ''}>Hyderabad · ${escapeHtml(c.circle)}</option>`
  ).join('');

  return `
    <optgroup label="${state.lang === 'te' ? 'హైదరాబాద్ GHMC సర్కిళ్లు (30)' : 'Hyderabad GHMC Circles (30)'}">${ghmcOpts}</optgroup>
    <optgroup label="${state.lang === 'te' ? 'తెలంగాణ జిల్లాలు (33)' : 'Telangana Districts (33)'}">${districtOpts}</optgroup>
  `;
}

function currentLocationSelectValue() {
  const loc = state.userLocation;
  if (!loc) return 'dist:hyderabad';
  if (loc.ghmcCircle) return `ghmc:${loc.ghmcCircle}`;
  return `dist:${loc.districtId || 'hyderabad'}`;
}

function locationLabelText(officeType = null) {
  const loc = state.userLocation;
  if (!loc) return state.lang === 'te' ? 'హైదరాబాద్ (డిఫాల్ట్)' : 'Hyderabad (default)';
  if (loc.pickedLabel && (!loc.pickedKind || loc.pickedKind === officeType)) return loc.pickedLabel;
  if (loc.mode === 'gps' && !loc.inTelangana) {
    return state.lang === 'te'
      ? `${loc.districtTe} (సమీప తెలంగాణ జిల్లా)`
      : `${loc.districtName} (nearest Telangana district)`;
  }
  const base = loc.ghmcCircle
    ? `${loc.ghmcCircle}, Hyderabad`
    : (state.lang === 'te' ? `${loc.districtTe} జిల్లా` : `${loc.districtName} District`);
  return loc.mode === 'gps' ? `${base} (GPS)` : base;
}

function formatOfficeOptionHtml(item) {
  const distStr = typeof item.distKm === 'number' && Number.isFinite(item.distKm)
    ? `${item.distKm < 10 ? item.distKm.toFixed(1) : Math.round(item.distKm)} km`
    : '';
  return `
    <button type="button" class="sidebar-office-option" data-pick-kind="${item.kind}" data-pick-value="${escapeHtml(item.value)}">
      <span class="sidebar-office-option__top">
        <span class="sidebar-office-option__title">${escapeHtml(item.title)}</span>
        ${distStr ? `<span class="sidebar-office-option__dist">${escapeHtml(distStr)}</span>` : ''}
      </span>
      <span class="sidebar-office-option__sub">${escapeHtml(item.subtitle)}</span>
    </button>
  `;
}

function renderSidebarWhereToApply(officeType) {
  const hasLocation = !!state.userLocation;
  const info = hasLocation ? resolveNearestOffices(officeType, state.userLocation, state.lang) : null;
  const isRta = officeType === 'rta';
  const isMetroStation = officeType === 'metro';
  const hasDedicatedList = isRta || isMetroStation;
  const pickerMatches = state.officePickerOpen
    ? searchPickableOffices(state.officePickerQuery, officeType, state.lang, state.userLocation)
    : [];

  const pickerPlaceholder = isMetroStation
    ? (state.lang === 'te' ? 'మెట్రో స్టేషన్ లేదా లైన్ శోధించండి...' : 'Search Metro station or line...')
    : isRta
      ? (state.lang === 'te' ? 'RTA కార్యాలయం లేదా జిల్లా శోధించండి...' : 'Search RTA office or district...')
      : t(state.lang, 'searchOfficePlaceholder');

  const dedicatedListLabel = isMetroStation
    ? (state.lang === 'te' ? 'సమీప మెట్రో స్టేషన్లన్నీ చూడండి' : 'Search all nearby Metro Stations')
    : (state.lang === 'te' ? 'సమీప RTA కార్యాలయాలన్నీ చూడండి' : 'Search all nearby RTA Offices');

  const pickerHtml = state.officePickerOpen ? `
    <div class="sidebar-office-picker" id="sidebar-office-picker">
      <input
        type="search"
        id="sidebar-office-search"
        class="form-input sidebar-office-search"
        value="${escapeHtml(state.officePickerQuery)}"
        placeholder="${escapeHtml(pickerPlaceholder)}"
        autocomplete="off"
      />
      <div class="sidebar-office-results" id="sidebar-office-results">
        ${pickerMatches.length ? pickerMatches.map(formatOfficeOptionHtml).join('') : `<div class="sidebar-office-empty">${escapeHtml(t(state.lang, 'noResults'))}</div>`}
      </div>
    </div>
  ` : '';

  if (hasLocation && info) {
    return `
      <div class="sidebar-card sidebar-office-card" data-office-type="${escapeHtml(officeType)}">
        <div class="sidebar-card__head">
          <h3>${escapeHtml(t(state.lang, 'nearestOfficeHeading'))}</h3>
          <span class="sidebar-loc-pill">${icon('mapPin')} ${escapeHtml(locationLabelText(officeType))}</span>
        </div>
        <div class="sidebar-office-name">${escapeHtml(info.primaryTitle)}</div>
        <p class="sidebar-office-meta">${linkifyText(info.address)}</p>
        <p class="sidebar-office-hours">${linkifyText(info.hours)}</p>
        <div class="sidebar-office-icon-links">
          <a href="${info.directionsUrl}" target="_blank" rel="noopener noreferrer" class="sidebar-icon-link">
            <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('mapPin')}</span>
            <span>${escapeHtml(t(state.lang, 'openDirections'))} ↗</span>
          </a>
          ${hasDedicatedList ? `
            <button type="button" class="sidebar-icon-link" id="btn-toggle-office-picker" aria-expanded="${state.officePickerOpen}">
              <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('compass')}</span>
              <span>${escapeHtml(dedicatedListLabel)}</span>
            </button>
          ` : `
            <a href="${info.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="sidebar-icon-link">
              <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('compass')}</span>
              <span>${escapeHtml(info.secondaryLabel)}</span>
            </a>
            <button type="button" class="sidebar-icon-link" id="btn-toggle-office-picker" aria-expanded="${state.officePickerOpen}">
              <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('search')}</span>
              <span>${escapeHtml(t(state.lang, 'changeOfficeLink'))}</span>
            </button>
          `}
        </div>
        ${pickerHtml}
      </div>
    `;
  }

  return `
    <div class="sidebar-card sidebar-office-card" data-office-type="${escapeHtml(officeType)}">
      <div class="sidebar-card__head">
        <h3>${escapeHtml(t(state.lang, 'nearestOfficeHeading'))}</h3>
      </div>
      <p class="sidebar-office-prompt">${escapeHtml(t(state.lang, 'whereToApplyPrompt'))}</p>
      <div class="sidebar-office-icon-links">
        <button type="button" class="sidebar-icon-link" id="btn-use-gps">
          <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('mapPin')}</span>
          <span class="sidebar-icon-link__label">${escapeHtml(t(state.lang, 'useBrowserLocationCta'))}</span>
        </button>
        <button type="button" class="sidebar-icon-link" id="btn-toggle-office-picker" aria-expanded="${state.officePickerOpen}">
          <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('search')}</span>
          <span>${escapeHtml(hasDedicatedList ? dedicatedListLabel : t(state.lang, 'searchPickOfficeLink'))}</span>
        </button>
      </div>
      ${pickerHtml}
    </div>
  `;
}

function bindSidebarOfficeControls(officeType, onUpdated) {
  const gpsBtn = document.getElementById('btn-use-gps');
  const toggleBtn = document.getElementById('btn-toggle-office-picker');
  const searchInput = document.getElementById('sidebar-office-search');

  gpsBtn?.addEventListener('click', async () => {
    const labelSpan = gpsBtn.querySelector('.sidebar-icon-link__label') || gpsBtn.querySelector('span:last-child');
    if (labelSpan) labelSpan.textContent = t(state.lang, 'locating');
    gpsBtn.disabled = true;
    try {
      state.userLocation = await detectBrowserLocation();
      state.locationPermission = 'granted';
      state.officePickerOpen = false;
      onUpdated();
    } catch {
      state.locationPermission = 'denied';
      state.officePickerOpen = true;
      onUpdated();
    }
  });

  toggleBtn?.addEventListener('click', () => {
    state.officePickerOpen = !state.officePickerOpen;
    onUpdated();
    if (state.officePickerOpen) {
      document.getElementById('sidebar-office-search')?.focus();
    }
  });

  const bindOptionButtons = container => {
    container?.querySelectorAll('.sidebar-office-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.pickKind;
        const val = btn.dataset.pickValue;
        if (kind === 'metro') {
          state.userLocation = setPickedMetroStation(val);
        } else if (kind === 'rta') {
          state.userLocation = setPickedRtaOffice(val);
        } else if (kind === 'ghmc') {
          state.userLocation = setManualDistrict('hyderabad', val);
        } else {
          state.userLocation = setManualDistrict(val, null);
        }
        state.officePickerOpen = false;
        state.officePickerQuery = '';
        onUpdated();
      });
    });
  };

  bindOptionButtons(document.getElementById('sidebar-office-results'));

  searchInput?.addEventListener('input', e => {
    state.officePickerQuery = e.target.value;
    const resultsEl = document.getElementById('sidebar-office-results');
    if (!resultsEl) return;
    const matches = searchPickableOffices(state.officePickerQuery, officeType, state.lang, state.userLocation);
    resultsEl.innerHTML = matches.length
      ? matches.map(formatOfficeOptionHtml).join('')
      : `<div class="sidebar-office-empty">${escapeHtml(t(state.lang, 'noResults'))}</div>`;
    bindOptionButtons(resultsEl);
  });
}

function bindLocationControls(onUpdated) {
  const gpsBtn = document.getElementById('btn-use-gps');
  const selectEl = document.getElementById('manual-loc-select');

  gpsBtn?.addEventListener('click', async () => {
    const labelSpan = gpsBtn.querySelector('.sidebar-icon-link__label') || gpsBtn.querySelector('span:last-child');
    if (labelSpan) labelSpan.textContent = t(state.lang, 'locating');
    gpsBtn.disabled = true;
    try {
      state.userLocation = await detectBrowserLocation();
      onUpdated();
    } catch {
      if (labelSpan) {
        labelSpan.textContent = state.lang === 'te' ? 'లొకేషన్ అందుబాటులో లేదు — జిల్లా ఎంచుకోండి' : 'Location denied — pick district';
      }
      gpsBtn.disabled = false;
    }
  });

  selectEl?.addEventListener('change', () => {
    const val = selectEl.value;
    if (val.startsWith('ghmc:')) {
      state.userLocation = setManualDistrict('hyderabad', val.slice(5));
    } else if (val.startsWith('dist:')) {
      state.userLocation = setManualDistrict(val.slice(5), null);
    }
    onUpdated();
  });
}

// =========================================================================
// Shared Editorial Directory Card Builder (Home + #/categories)
// =========================================================================
function renderCategoryDirectoryCard(cat, headingTag = 'h3') {
  const uniqueGuideIds = [...new Set(cat.subcategories.flatMap(s => s.guides))];
  const showDirectGuides = cat.subcategories.length === 1;
  const pillItems = showDirectGuides
    ? uniqueGuideIds.slice(0, 3).map(gid => {
        const g = GUIDES.find(item => item.id === gid);
        return g ? { label: pick(g.title, state.lang).split(':')[0], href: `#/guide/${g.id}` } : null;
      }).filter(Boolean)
    : cat.subcategories.slice(0, 3).map(sub => ({
        label: pick(sub.title, state.lang),
        href: sub.guides.length === 1 ? `#/guide/${sub.guides[0]}` : `#/category/${cat.id}/${sub.id}`
      }));

  const remaining = (showDirectGuides ? uniqueGuideIds.length : cat.subcategories.length) - pillItems.length;

  return `
    <article class="directory-card">
      <div class="directory-card__top">
        <a href="#/category/${cat.id}" class="directory-card__title-link">
          <span class="directory-icon" aria-hidden="true">${icon(cat.icon)}</span>
          <${headingTag} class="directory-card__title">${escapeHtml(pick(cat.title, state.lang))}</${headingTag}>
        </a>
        <span class="directory-card__count">${uniqueGuideIds.length}</span>
      </div>
      <p class="directory-card__desc">${escapeHtml(pick(cat.desc, state.lang))}</p>
      <div class="directory-card__pills">
        ${pillItems.map(p => `<a href="${p.href}" class="directory-subpill">${escapeHtml(p.label)}</a>`).join('')}
        ${remaining > 0 ? `<a href="#/category/${cat.id}" class="directory-subpill directory-subpill--more">+${remaining} ${escapeHtml(t(state.lang, 'moreTopicsSuffix'))} →</a>` : ''}
      </div>
      <div class="directory-card__foot">
        <a href="#/category/${cat.id}" class="directory-card__cta">${escapeHtml(t(state.lang, 'exploreTopic'))} (${uniqueGuideIds.length}) →</a>
      </div>
    </article>
  `;
}

function renderDepartmentDirectoryCard(dept, headingTag = 'h2') {
  const deptGuides = getDeptGuides(dept.id);
  const services = pick(dept.services, state.lang) || [];
  const shownServices = services.slice(0, 3);
  const remaining = services.length - shownServices.length;

  return `
    <article class="directory-card">
      <div class="directory-card__top">
        <a href="#/department/${dept.id}" class="directory-card__title-link">
          <span class="directory-icon directory-icon--num" aria-hidden="true">${escapeHtml(dept.num)}</span>
          <${headingTag} class="directory-card__title">${escapeHtml(pick(dept.name, state.lang))}</${headingTag}>
        </a>
        <span class="directory-card__count">${deptGuides.length}</span>
      </div>
      <p class="directory-card__desc">${escapeHtml(pick(dept.mandate, state.lang))}</p>
      <div class="directory-card__pills">
        ${shownServices.map(s => `<a href="#/department/${dept.id}" class="directory-subpill">${escapeHtml(s)}</a>`).join('')}
        ${remaining > 0 ? `<a href="#/department/${dept.id}" class="directory-subpill directory-subpill--more">+${remaining} ${escapeHtml(t(state.lang, 'moreTopicsSuffix'))} →</a>` : ''}
      </div>
    </article>
  `;
}

// Shared Scannable Guide Row Builder (Category & Subcategory Group Lists)
function renderGuideListRow(g, rich = false) {
  const topFact = (pick(g.facts, state.lang) || [])[0];
  const actSrc = getPrimaryActSource(g.id);
  const actLabel = actSrc ? shortActLabel(actSrc, state.lang) : '';
  const metaParts = [];
  if (topFact) metaParts.push(`<span>${escapeHtml(topFact.label)}: <strong>${escapeHtml(topFact.value)}</strong></span>`);
  if (actLabel) metaParts.push(`<span class="ci-meta-law">${escapeHtml(actLabel)}</span>`);

  return `
    <a href="#/guide/${g.id}" class="ci-article-row ${rich ? 'ci-article-row--rich' : ''}">
      <div class="ci-article-row__body">
        <div class="ci-article-row__head">
          <h3 class="ci-article-row__title">${escapeHtml(pick(g.title, state.lang))}</h3>
          ${renderKindPill(g.kind)}
        </div>
        <p class="ci-article-row__summary">${escapeHtml(pick(g.summary, state.lang))}</p>
        ${metaParts.length ? `<div class="ci-article-meta-line">${metaParts.join('<span class="meta-dot" aria-hidden="true">·</span>')}</div>` : ''}
      </div>
      <span class="ci-article-row__arrow" aria-hidden="true">${icon('chevronRight')}</span>
    </a>
  `;
}

// =========================================================================
// View 1: Modern Editorial Homepage (Web & Mobile First)
// =========================================================================
function renderHome() {
  updateActiveNav('home');
  const activeGuideCount = new Set(GUIDES.map(g => g.id)).size;
  const oppCount = GUIDES.filter(g => g.kind === 'opportunity').length;

  const popularChips = [
    { label: { en: 'Gruha Jyothi', te: 'గృహ జ్యోతి' }, href: '#/guide/gruha-jyothi' },
    { label: { en: 'Bhu Bharati', te: 'భూ భారతి' }, href: '#/guide/bhu-bharati-land-records' },
    { label: { en: 'RC Transfer', te: 'వాహన RC బదిలీ' }, href: '#/guide/vehicle-rc-transfer' },
    { label: { en: 'Tenant Rights', te: 'అద్దెదారు హక్కులు' }, href: '#/guide/tenant-rights-renting' },
    { label: { en: 'Aarogyasri', te: 'ఆరోగ్యశ్రీ' }, href: '#/guide/rajiv-aarogyasri' },
    { label: { en: 'Bee Farming', te: 'తేనెటీగల పెంపకం' }, href: '#/guide/beekeeping-apiculture-nbhm-madhukranti' }
  ];

  const spotlightOppIds = [
    'beekeeping-apiculture-nbhm-madhukranti',
    'pmmsy-freshwater-pearl-ornamental',
    'pmegp-telangana-enterprise-loan',
    't-idea-t-pride-msme-subsidies',
    'nlm-livestock-entrepreneurship-subsidy',
    'pm-kusum-solar-power-plants-component-a'
  ];
  const spotlightOpps = spotlightOppIds.map(id => GUIDES.find(g => g.id === id)).filter(Boolean);

  mainEl.innerHTML = `
    <section class="hero">
      <div class="container">
        <div class="hero__inner">
          <h1 class="hero__title">${escapeHtml(t(state.lang, 'heroTitle'))}</h1>
          <p class="hero__lead">${escapeHtml(t(state.lang, 'heroLead'))}</p>

          <div class="search-box">
            <form class="search-form" id="home-search-form" role="search">
              <span class="search-icon" aria-hidden="true">${icon('search')}</span>
              <label for="home-search-input" class="sr-only">${escapeHtml(t(state.lang, 'searchPlaceholder'))}</label>
              <input
                type="search"
                id="home-search-input"
                class="search-input"
                placeholder="${escapeHtml(t(state.lang, 'searchPlaceholder'))}"
                autocomplete="off"
              />
              <button type="submit" class="search-submit">${escapeHtml(t(state.lang, 'searchBtn'))}</button>
            </form>
            <div class="search-dropdown" id="home-search-dropdown" hidden></div>
          </div>

          <div class="popular-chips" aria-label="Common topics">
            <span class="popular-label">${escapeHtml(t(state.lang, 'popularLabel'))}</span>
            <div class="popular-chips__rail">
              ${popularChips.map(c => `<a href="${c.href}" class="chip">${escapeHtml(pick(c.label, state.lang))}</a>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Overlapping Pure White Quick-Action Bridge -->
    <div class="hero-bridge-wrap">
      <div class="container">
        <div class="hero-bridge">
          <a href="#/centres" class="bridge-item">
            <span class="bridge-icon" aria-hidden="true">${icon('mapPin')}</span>
            <div>
              <span class="bridge-title">${escapeHtml(t(state.lang, 'toolCentresTitle'))}</span>
              <span class="bridge-desc">${state.lang === 'te' ? `GPS తో ${DISTRICTS.length} జిల్లాలు & ${GHMC_CIRCLES.length} GHMC ఆఫీసులు` : `Live GPS across ${DISTRICTS.length} districts & ${GHMC_CIRCLES.length} GHMC circles`}</span>
            </div>
          </a>
          <a href="#/eligibility" class="bridge-item">
            <span class="bridge-icon" aria-hidden="true">${icon('check')}</span>
            <div>
              <span class="bridge-title">${escapeHtml(t(state.lang, 'toolEligibilityTitle'))}</span>
              <span class="bridge-desc">${state.lang === 'te' ? `${SCHEMES.length} ప్రధాన తెలంగాణ పథకాల అర్హత తనిఖీ` : `Check ${SCHEMES.length} Telangana welfare schemes privately`}</span>
            </div>
          </a>
          <a href="#/departments" class="bridge-item">
            <span class="bridge-icon" aria-hidden="true">${icon('government')}</span>
            <div>
              <span class="bridge-title">${escapeHtml(t(state.lang, 'ftDepartments'))}</span>
              <span class="bridge-desc">${state.lang === 'te' ? 'అన్ని 30 శాఖల సేవలు, ఫీజులు & అధికారిక పోర్టళ్లు' : 'Services, fees & official portals across all 30 departments'}</span>
            </div>
          </a>
          <a href="#/opportunities" class="bridge-item">
            <span class="bridge-icon" aria-hidden="true">${icon('lightbulb')}</span>
            <div>
              <span class="bridge-title">${escapeHtml(t(state.lang, 'navOpportunities'))} (${oppCount}+)</span>
              <span class="bridge-desc">${state.lang === 'te' ? 'తేనెటీగల & ముత్యాల సాగు, MSME నిధులు & సబ్సిడీలు' : 'Bee & pearl farming, MSME funding, SHGs & grants'}</span>
            </div>
          </a>
        </div>
      </div>
    </div>

    <!-- Citizen Opportunities, Farming & Funding Spotlight -->
    ${spotlightOpps.length ? `
    <section class="section section--opp-spotlight">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">${icon('lightbulb')} ${escapeHtml(t(state.lang, 'opportunitiesKicker'))}</span>
            <h2 class="section-title">${escapeHtml(t(state.lang, 'opportunitiesHomeHeading'))}</h2>
            <p class="section-subtitle">${escapeHtml(t(state.lang, 'opportunitiesHomeSub'))}</p>
          </div>
          <a href="#/opportunities" class="btn btn--primary btn--sm">${escapeHtml(t(state.lang, 'viewAllOpportunities'))}</a>
        </div>

        <div class="opp-spotlight-grid">
          ${spotlightOpps.map(g => {
            const dept = DEPARTMENTS.find(d => d.id === g.deptId);
            const sectorLabel = g.opportunitySector && OPPORTUNITY_SECTORS[g.opportunitySector]
              ? pick(OPPORTUNITY_SECTORS[g.opportunitySector], state.lang)
              : getKindLabel('opportunity', state.lang);
            const firstFact = (pick(g.facts, state.lang) || [])[0];
            return `
              <article class="opp-card">
                <div class="opp-card__top">
                  <span class="opp-sector-pill">${escapeHtml(sectorLabel)}</span>
                  ${dept ? `<span class="opp-dept-num">DEPT ${escapeHtml(dept.num)}</span>` : ''}
                </div>
                <h3 class="opp-card__title">
                  <a href="#/guide/${g.id}" class="opp-card__title-link">${escapeHtml(pick(g.title, state.lang))}</a>
                </h3>
                <p class="opp-card__summary">${escapeHtml(pick(g.summary, state.lang))}</p>
                <div class="opp-card__foot">
                  ${firstFact ? `<span class="opp-card__highlight"><strong>${escapeHtml(firstFact.label)}:</strong> ${escapeHtml(firstFact.value)}</span>` : '<span></span>'}
                  <a href="#/guide/${g.id}" class="opp-card__cta">${escapeHtml(t(state.lang, 'readGuide'))}</a>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
    ` : ''}

    <!-- 16 Life Areas Modern Editorial Directory -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">${state.lang === 'te' ? `${CATEGORIES.length} జీవన విభాగాలు · ${activeGuideCount} మార్గదర్శకాలు` : `${CATEGORIES.length} Life Areas · ${activeGuideCount} Verified Guides`}</span>
            <h2 class="section-title">${escapeHtml(t(state.lang, 'categoriesHeading'))}</h2>
            <p class="section-subtitle">${escapeHtml(t(state.lang, 'categoriesSub'))}</p>
          </div>
          <a href="#/categories" class="btn btn--secondary btn--sm">${escapeHtml(t(state.lang, 'viewAllCategories'))}</a>
        </div>

        <div class="directory-cards-grid">
          ${CATEGORIES.map(cat => renderCategoryDirectoryCard(cat, 'h3')).join('')}
        </div>
      </div>
    </section>

    <!-- Start from Your Situation (Segmented Toggle on Mobile, Split on Desktop) -->
    <section class="section section--alt">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">${state.lang === 'te' ? 'త్వరిత మార్గదర్శి' : 'Guided Shortcuts'}</span>
            <h2 class="section-title">${escapeHtml(t(state.lang, 'situationHeading'))}</h2>
            <p class="section-subtitle">${escapeHtml(t(state.lang, 'situationSub'))}</p>
          </div>
          <div class="segmented-toggle situation-mobile-toggle" role="tablist" aria-label="Situation mode">
            <button type="button" class="segmented-btn ${state.homeSituationTab === 'iam' ? 'active' : ''}" data-sit-tab="iam" role="tab" aria-selected="${state.homeSituationTab === 'iam'}">${escapeHtml(t(state.lang, 'iamTitle'))}</button>
            <button type="button" class="segmented-btn ${state.homeSituationTab === 'iwant' ? 'active' : ''}" data-sit-tab="iwant" role="tab" aria-selected="${state.homeSituationTab === 'iwant'}">${escapeHtml(t(state.lang, 'iwantTitle'))}</button>
          </div>
        </div>

        <div class="situation-split" data-active-tab="${state.homeSituationTab}">
          <div class="situation-panel situation-panel--iam">
            <h3 class="situation-panel__title">${icon('user')} ${escapeHtml(t(state.lang, 'iamTitle'))}</h3>
            <p class="situation-panel__sub">${escapeHtml(t(state.lang, 'iamSub'))}</p>
            <div class="situation-list">
              ${SITUATIONS_IAM.map(s => `
                <a href="#/my-situation/${s.id}" class="situation-link">
                  <span>${escapeHtml(pick(s.label, state.lang))}</span>
                  <span class="situation-link__arrow" aria-hidden="true">${icon('chevronRight')}</span>
                </a>
              `).join('')}
            </div>
          </div>

          <div class="situation-panel situation-panel--iwant">
            <h3 class="situation-panel__title">${icon('compass')} ${escapeHtml(t(state.lang, 'iwantTitle'))}</h3>
            <p class="situation-panel__sub">${escapeHtml(t(state.lang, 'iwantSub'))}</p>
            <div class="situation-list">
              ${SITUATIONS_IWANT.map(item => `
                <a href="${item.href}" class="situation-link">
                  <span>${escapeHtml(pick(item.label, state.lang))}</span>
                  <span class="situation-link__arrow" aria-hidden="true">${icon('chevronRight')}</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Recent Updates (Vertical Cards Carousel) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">${escapeHtml(t(state.lang, 'whatsNewKicker'))}</span>
            <h2 class="section-title">${escapeHtml(t(state.lang, 'whatsNewHeading'))}</h2>
            <p class="section-subtitle">${escapeHtml(t(state.lang, 'whatsNewSub'))}</p>
          </div>
          <div class="carousel-controls" aria-label="Scroll recently updated documents">
            <button type="button" class="carousel-btn" id="updates-prev" aria-label="Previous guides">←</button>
            <button type="button" class="carousel-btn" id="updates-next" aria-label="Next guides">→</button>
            <a href="#/categories" class="btn btn--secondary btn--sm">${escapeHtml(t(state.lang, 'viewAllCategories'))}</a>
          </div>
        </div>
        <div class="updates-carousel" id="updates-carousel">
          ${getRecentlyUpdatedGuides(8).map(g => {
            const cat = CATEGORIES.find(c => c.id === g.category);
            const catLabel = cat ? pick(cat.title, state.lang) : pick(g.subcategory, state.lang);
            const actSrc = getPrimaryActSource(g.id);
            const actLabel = actSrc ? shortActLabel(actSrc, state.lang) : '';
            return `
              <article class="update-card update-card--vertical">
                <div class="update-card__meta">
                  <span class="update-tag">${escapeHtml(catLabel)}</span>
                  ${g.lastEdited ? `<span class="update-date">${escapeHtml(t(state.lang, 'updatedLabel'))} ${escapeHtml(g.lastEdited)}</span>` : ''}
                </div>
                <h3 class="update-card__title">
                  <a href="#/guide/${g.id}" class="update-card__title-link">${escapeHtml(pick(g.title, state.lang))}</a>
                </h3>
                <p class="update-card__summary">${escapeHtml(pick(g.summary, state.lang))}</p>
                <div class="update-card__foot">
                  ${actLabel ? `<span class="update-card__source">${icon('shieldCheck')}<span>${escapeHtml(actLabel)}</span></span>` : ''}
                  <a href="#/guide/${g.id}" class="update-card__cta">${escapeHtml(t(state.lang, 'readDocument'))}</a>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  const carouselEl = document.getElementById('updates-carousel');
  document.getElementById('updates-prev')?.addEventListener('click', () => {
    carouselEl?.scrollBy({ left: -340, behavior: 'smooth' });
  });
  document.getElementById('updates-next')?.addEventListener('click', () => {
    carouselEl?.scrollBy({ left: 340, behavior: 'smooth' });
  });

  mainEl.querySelectorAll('[data-sit-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.homeSituationTab = btn.dataset.sitTab;
      const split = mainEl.querySelector('.situation-split');
      if (split) split.dataset.activeTab = state.homeSituationTab;
      mainEl.querySelectorAll('[data-sit-tab]').forEach(b => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
    });
  });

  bindHomeSearch();
}

function bindHomeSearch() {
  const form = document.getElementById('home-search-form');
  const input = document.getElementById('home-search-input');
  const dropdown = document.getElementById('home-search-dropdown');
  if (!form || !input || !dropdown) return;

  const renderDropdown = () => {
    const val = input.value.trim();
    if (!val) {
      dropdown.hidden = true;
      return;
    }
    const items = searchAll(val);
    if (!items.length) {
      const askEnabled = isFeatureEnabled('askTci');
      dropdown.innerHTML = `<div class="search-result-item"><div><span class="search-result-desc">${escapeHtml(t(state.lang, askEnabled ? 'noResultsWithAsk' : 'noResults'))}</span></div>${askEnabled ? `<a href="#/ask" class="btn btn--primary btn--sm">${escapeHtml(t(state.lang, 'navAsk'))}</a>` : ''}</div>`;
    } else {
      dropdown.innerHTML = items.map(r => `
        <a href="${r.href}" class="search-result-item">
          <div>
            <span class="search-result-title">${escapeHtml(r.title)}</span>
            <span class="search-result-desc">${escapeHtml(r.desc)}</span>
            ${r.meta ? `<span class="search-result-meta">${icon('shieldCheck')} ${escapeHtml(r.meta)}</span>` : ''}
          </div>
          <span class="search-result-type">${escapeHtml(r.type)}</span>
        </a>
      `).join('');
    }
    dropdown.hidden = false;
  };

  input.addEventListener('input', renderDropdown);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const items = searchAll(input.value.trim());
    if (items.length) {
      window.location.hash = items[0].href;
    } else if (input.value.trim() && isFeatureEnabled('askTci')) {
      openAskWithQuery(input.value.trim());
    }
  });

  const handleOutside = e => {
    if (!form.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.hidden = true;
    }
  };
  document.addEventListener('click', handleOutside);
}

// =========================================================================
// View 2: All 30 Telangana Government Departments Catalog (#/departments)
// =========================================================================
function renderDeptCard(dept) {
  const deptGuides = getDeptGuides(dept.id);
  const oppCount = deptGuides.filter(g => g.kind === 'opportunity').length;
  const welfareCount = deptGuides.filter(g => g.kind === 'welfare').length;
  const phoneHref = cleanPhoneHref(dept.helpline);
  return `
    <article class="dept-card">
      <div class="dept-card__head">
        <div>
          <span class="dept-card__num">DEPT ${escapeHtml(dept.num)}</span>
          <h3 class="dept-card__title"><a href="#/department/${dept.id}" class="dept-card__title-link">${escapeHtml(pick(dept.name, state.lang))}</a></h3>
        </div>
        <span class="dept-card__cluster">${escapeHtml(pick(DEPT_CLUSTERS[dept.cluster], state.lang))}</span>
      </div>
      <p class="dept-card__mandate">${escapeHtml(pick(dept.mandate, state.lang))}</p>
      <div class="dept-card__counts">
        <span class="dept-count-pill"><strong>${deptGuides.length}</strong> ${state.lang === 'te' ? 'సేవా పత్రాలు' : 'Documents'}</span>
        ${oppCount ? `<span class="dept-count-pill dept-count-pill--opp"><strong>${oppCount}</strong> ${state.lang === 'te' ? 'అవకాశాలు' : 'Opportunities'}</span>` : ''}
        ${welfareCount ? `<span class="dept-count-pill dept-count-pill--welfare"><strong>${welfareCount}</strong> ${state.lang === 'te' ? 'సంక్షేమం' : 'Welfare'}</span>` : ''}
      </div>
      <div class="dept-card__services">
        ${pick(dept.services, state.lang).map(s => `<span class="dept-service-tag">${escapeHtml(s)}</span>`).join('')}
      </div>
      <div class="dept-card__footer">
        <a href="#/department/${dept.id}" class="dept-link-inline">${escapeHtml(t(state.lang, 'exploreDeptCatalog'))}</a>
        ${phoneHref
          ? `<a href="${phoneHref}" class="dept-helpline-link">${icon('phone')} ${escapeHtml(dept.helpline)}</a>`
          : `<span class="dept-helpline-text">${escapeHtml(dept.helpline)}</span>`}
        <a href="${dept.portal}" target="_blank" rel="noopener noreferrer" class="dept-portal-link">${escapeHtml(extractDomain(dept.portal) || 'Official Portal')} ↗</a>
      </div>
    </article>
  `;
}

function renderDepartments() {
  updateActiveNav('departments');
  const clusterCounts = {};
  for (const key of Object.keys(DEPT_CLUSTERS)) {
    clusterCounts[key] = key === 'all' ? DEPARTMENTS.length : DEPARTMENTS.filter(d => d.cluster === key).length;
  }

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--durgam">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navDepartments'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'deptsPageTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'deptsPageLead'))}</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <input
            type="search"
            id="dept-search"
            class="form-input"
            value="${escapeHtml(state.deptQuery)}"
            placeholder="${escapeHtml(t(state.lang, 'deptSearchPlaceholder'))}"
          />
          <div class="filter-pills">
            ${Object.entries(DEPT_CLUSTERS).map(([key, label]) => `
              <button type="button" class="filter-pill ${state.deptCluster === key ? 'active' : ''}" data-cluster="${key}">
                ${escapeHtml(pick(label, state.lang))} <span class="filter-pill__count">${clusterCounts[key]}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="dept-grid" id="depts-grid"></div>
      </div>
    </section>
  `;

  const paintDepts = () => {
    const q = state.deptQuery.trim().toLowerCase();
    const list = DEPARTMENTS.filter(d => {
      const clusterOk = state.deptCluster === 'all' || d.cluster === state.deptCluster;
      const hay = `${d.name.en} ${d.name.te} ${d.mandate.en} ${d.mandate.te} ${d.services.en.join(' ')} ${d.services.te.join(' ')} ${d.helpline}`.toLowerCase();
      return clusterOk && (!q || hay.includes(q));
    });
    const grid = document.getElementById('depts-grid');
    grid.innerHTML = list.length
      ? list.map(renderDeptCard).join('')
      : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
  };

  document.getElementById('dept-search').addEventListener('input', e => {
    state.deptQuery = e.target.value;
    paintDepts();
  });

  mainEl.querySelectorAll('[data-cluster]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.deptCluster = btn.dataset.cluster;
      mainEl.querySelectorAll('[data-cluster]').forEach(b => b.classList.toggle('active', b === btn));
      paintDepts();
    });
  });

  paintDepts();
}

// =========================================================================
// View 2B: Dedicated Department Catalog Page (#/department/:deptId)
// =========================================================================
function renderDepartmentDetail(deptId) {
  updateActiveNav('departments');
  const dept = DEPARTMENTS.find(d => d.id === deptId) || DEPARTMENTS[0];
  const deptGuides = getDeptGuides(dept.id);
  const overview = DEPT_OVERVIEWS[dept.id] ? pick(DEPT_OVERVIEWS[dept.id], state.lang) : pick(dept.mandate, state.lang);
  const phoneHref = cleanPhoneHref(dept.helpline);

  const counts = {
    all: deptGuides.length,
    service: deptGuides.filter(g => (g.kind || 'service') === 'service').length,
    welfare: deptGuides.filter(g => g.kind === 'welfare').length,
    opportunity: deptGuides.filter(g => g.kind === 'opportunity').length
  };

  state.deptDetailKind = 'all';
  state.deptDetailQuery = '';

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--durgam">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> ›
          <a href="#/departments">${escapeHtml(t(state.lang, 'navDepartments'))}</a> ›
          <span>DEPT ${escapeHtml(dept.num)}</span>
        </nav>
        <div class="dept-detail-eyebrow">
          <span class="dept-card__num">DEPT ${escapeHtml(dept.num)}</span>
          <span class="dept-card__cluster">${escapeHtml(pick(DEPT_CLUSTERS[dept.cluster], state.lang))}</span>
        </div>
        <h1 class="page-title">${escapeHtml(pick(dept.name, state.lang))}</h1>
        <p class="page-lead">${escapeHtml(overview)}</p>

        <div class="page-meta-row">
          <a href="${dept.portal}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
            ${escapeHtml(extractDomain(dept.portal) || 'Official Portal')} ${icon('external')}
          </a>
          ${phoneHref
            ? `<a href="${phoneHref}" class="verified-badge">${icon('phone')} <span>${escapeHtml(dept.helpline)}</span></a>`
            : `<span class="verified-badge">${escapeHtml(dept.helpline)}</span>`}
          <span class="verified-badge">${icon('bookOpen')} <span>${counts.all} ${state.lang === 'te' ? 'సమగ్ర పత్రాలు' : 'Cataloged Documents'}</span></span>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <input
            type="search"
            id="dept-detail-search"
            class="form-input"
            placeholder="${escapeHtml(t(state.lang, 'deptFilterPlaceholder'))}"
          />
          <div class="filter-pills" role="tablist">
            <button type="button" class="filter-pill active" data-dept-kind="all">
              ${escapeHtml(t(state.lang, 'deptAllTab'))} <span class="filter-pill__count">${counts.all}</span>
            </button>
            <button type="button" class="filter-pill" data-dept-kind="service">
              ${escapeHtml(t(state.lang, 'deptServicesTab'))} <span class="filter-pill__count">${counts.service}</span>
            </button>
            <button type="button" class="filter-pill" data-dept-kind="welfare">
              ${escapeHtml(t(state.lang, 'deptWelfareTab'))} <span class="filter-pill__count">${counts.welfare}</span>
            </button>
            <button type="button" class="filter-pill" data-dept-kind="opportunity">
              ${escapeHtml(t(state.lang, 'deptOpportunitiesTab'))} <span class="filter-pill__count">${counts.opportunity}</span>
            </button>
          </div>
        </div>

        <div class="ci-article-list" id="dept-detail-list"></div>
      </div>
    </section>
  `;

  const paintList = () => {
    const q = state.deptDetailQuery.trim().toLowerCase();
    const filtered = deptGuides.filter(g => {
      const k = g.kind || 'service';
      const kindOk = state.deptDetailKind === 'all' || k === state.deptDetailKind;
      const hay = `${g.title.en} ${g.title.te} ${g.summary.en} ${g.summary.te} ${g.fees?.en || ''} ${g.whereToAvail?.en || ''}`.toLowerCase();
      return kindOk && (!q || hay.includes(q));
    });
    const listEl = document.getElementById('dept-detail-list');
    listEl.innerHTML = filtered.length
      ? filtered.map(g => renderGuideListRow(g, true)).join('')
      : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
  };

  document.getElementById('dept-detail-search').addEventListener('input', e => {
    state.deptDetailQuery = e.target.value;
    paintList();
  });

  mainEl.querySelectorAll('[data-dept-kind]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.deptDetailKind = btn.dataset.deptKind;
      mainEl.querySelectorAll('[data-dept-kind]').forEach(b => b.classList.toggle('active', b === btn));
      paintList();
    });
  });

  paintList();
}

// =========================================================================
// View 2C: Dedicated Opportunities, Farming & Funding Schemes Hub (#/opportunities)
// =========================================================================
function renderOpportunities() {
  updateActiveNav('opportunities');
  const allOpps = GUIDES.filter(g => g.kind === 'opportunity');
  const sectorCounts = { all: allOpps.length };
  for (const key of Object.keys(OPPORTUNITY_SECTORS)) {
    sectorCounts[key] = allOpps.filter(g => g.opportunitySector === key).length;
  }

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--nagarjuna">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navOpportunities'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'opportunitiesPageTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'opportunitiesPageLead'))}</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <div class="opp-filter-row">
            <input
              type="search"
              id="opp-search"
              class="form-input"
              value="${escapeHtml(state.oppQuery)}"
              placeholder="${escapeHtml(t(state.lang, 'oppSearchPlaceholder'))}"
            />
            <select id="opp-dept-select" class="form-select opp-dept-select" aria-label="Filter by department">
              <option value="all" ${state.oppDept === 'all' ? 'selected' : ''}>${escapeHtml(t(state.lang, 'allDepartments'))}</option>
              ${DEPARTMENTS.map(d => {
                const cnt = allOpps.filter(g => g.deptId === d.id).length;
                if (!cnt) return '';
                return `<option value="${d.id}" ${state.oppDept === d.id ? 'selected' : ''}>${escapeHtml(d.num)} · ${escapeHtml(pick(d.name, state.lang))} (${cnt})</option>`;
              }).join('')}
            </select>
          </div>
          <div class="filter-pills">
            <button type="button" class="filter-pill ${state.oppSector === 'all' ? 'active' : ''}" data-opp-sector="all">
              ${escapeHtml(t(state.lang, 'allSectors'))} <span class="filter-pill__count">${sectorCounts.all}</span>
            </button>
            ${Object.entries(OPPORTUNITY_SECTORS).map(([key, label]) => sectorCounts[key] ? `
              <button type="button" class="filter-pill ${state.oppSector === key ? 'active' : ''}" data-opp-sector="${key}">
                ${escapeHtml(pick(label, state.lang))} <span class="filter-pill__count">${sectorCounts[key]}</span>
              </button>
            ` : '').join('')}
          </div>
        </div>

        <div class="opp-spotlight-grid" id="opp-cards-grid"></div>
      </div>
    </section>
  `;

  const paintOpps = () => {
    const q = state.oppQuery.trim().toLowerCase();
    const list = allOpps.filter(g => {
      const secOk = state.oppSector === 'all' || g.opportunitySector === state.oppSector;
      const deptOk = state.oppDept === 'all' || g.deptId === state.oppDept;
      const hay = `${g.title.en} ${g.title.te} ${g.summary.en} ${g.summary.te} ${g.fees?.en || ''} ${g.whereToAvail?.en || ''} ${g.deptId}`.toLowerCase();
      return secOk && deptOk && (!q || hay.includes(q));
    });

    const grid = document.getElementById('opp-cards-grid');
    grid.innerHTML = list.length
      ? list.map(g => {
          const dept = DEPARTMENTS.find(d => d.id === g.deptId);
          const sectorLabel = g.opportunitySector && OPPORTUNITY_SECTORS[g.opportunitySector]
            ? pick(OPPORTUNITY_SECTORS[g.opportunitySector], state.lang)
            : getKindLabel('opportunity', state.lang);
          const firstFact = (pick(g.facts, state.lang) || [])[0];
          const feeSnippet = g.fees ? pick(g.fees, state.lang) : '';
          return `
            <article class="opp-card">
              <div class="opp-card__top">
                <span class="opp-sector-pill">${escapeHtml(sectorLabel)}</span>
                ${dept ? `<span class="opp-dept-num">DEPT ${escapeHtml(dept.num)}</span>` : ''}
              </div>
              <h3 class="opp-card__title">
                <a href="#/guide/${g.id}" class="opp-card__title-link">${escapeHtml(pick(g.title, state.lang))}</a>
              </h3>
              <p class="opp-card__summary">${escapeHtml(pick(g.summary, state.lang))}</p>
              ${feeSnippet ? `<p class="opp-card__fee"><strong>${escapeHtml(t(state.lang, 'feesLabel'))}:</strong> ${escapeHtml(feeSnippet.length > 130 ? feeSnippet.slice(0, 127) + '…' : feeSnippet)}</p>` : ''}
              <div class="opp-card__foot">
                ${firstFact ? `<span class="opp-card__highlight"><strong>${escapeHtml(firstFact.label)}:</strong> ${escapeHtml(firstFact.value)}</span>` : '<span></span>'}
                <a href="#/guide/${g.id}" class="opp-card__cta">${escapeHtml(t(state.lang, 'readGuide'))}</a>
              </div>
            </article>
          `;
        }).join('')
      : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
  };

  document.getElementById('opp-search').addEventListener('input', e => {
    state.oppQuery = e.target.value;
    paintOpps();
  });

  document.getElementById('opp-dept-select').addEventListener('change', e => {
    state.oppDept = e.target.value;
    paintOpps();
  });

  mainEl.querySelectorAll('[data-opp-sector]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.oppSector = btn.dataset.oppSector;
      mainEl.querySelectorAll('[data-opp-sector]').forEach(b => b.classList.toggle('active', b === btn));
      paintOpps();
    });
  });

  paintOpps();
  enhanceSelectDropdowns(mainEl);
}

// =========================================================================
// View 3: Unified Topics & Departments Directory (#/categories & #/departments)
// =========================================================================
function renderBrowseDirectory(initialTab = null) {
  updateActiveNav('departments');
  if (initialTab === 'topics' || initialTab === 'departments') {
    state.browseTab = initialTab;
  }

  const clusterCounts = {};
  for (const key of Object.keys(DEPT_CLUSTERS)) {
    clusterCounts[key] = key === 'all' ? DEPARTMENTS.length : DEPARTMENTS.filter(d => d.cluster === key).length;
  }

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--durgam">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navDepartments'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'browseDirectoryTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'browseDirectoryLead'))}</p>
        <div class="browse-mode-bar">
          <div class="segmented-toggle" role="tablist" aria-label="${escapeHtml(t(state.lang, 'browseDirectoryTitle'))}">
            <button type="button" class="segmented-btn ${state.browseTab === 'departments' ? 'active' : ''}" data-browse-tab="departments" role="tab" aria-selected="${state.browseTab === 'departments'}">
              ${escapeHtml(t(state.lang, 'tabByDept'))} (${DEPARTMENTS.length})
            </button>
            <button type="button" class="segmented-btn ${state.browseTab === 'topics' ? 'active' : ''}" data-browse-tab="topics" role="tab" aria-selected="${state.browseTab === 'topics'}">
              ${escapeHtml(t(state.lang, 'tabByTopic'))} (${CATEGORIES.length})
            </button>
          </div>
          <a href="#/contacts" class="btn btn--secondary btn--sm">${icon('phone')} ${escapeHtml(t(state.lang, 'viewAllHelplines'))}</a>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="filter-bar ${state.browseTab === 'topics' ? 'filter-bar--compact' : ''}" id="browse-filter-bar">
          <input
            type="search"
            id="browse-filter-input"
            class="form-input"
            value="${escapeHtml(state.browseTab === 'topics' ? state.categoriesQuery : state.deptQuery)}"
            placeholder="${escapeHtml(state.browseTab === 'topics' ? t(state.lang, 'filterCategoriesPlaceholder') : t(state.lang, 'deptSearchPlaceholder'))}"
          />
          <div class="filter-pills" id="browse-dept-clusters" ${state.browseTab === 'departments' ? '' : 'hidden'}>
            ${Object.entries(DEPT_CLUSTERS).map(([key, label]) => `
              <button type="button" class="filter-pill ${state.deptCluster === key ? 'active' : ''}" data-cluster="${key}">
                ${escapeHtml(pick(label, state.lang))} <span class="filter-pill__count">${clusterCounts[key]}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="directory-cards-grid" id="browse-cards-mount"></div>
      </div>
    </section>
  `;

  const inputEl = document.getElementById('browse-filter-input');
  const clustersEl = document.getElementById('browse-dept-clusters');
  const filterBarEl = document.getElementById('browse-filter-bar');
  const mount = document.getElementById('browse-cards-mount');

  const paintDirectory = () => {
    if (state.browseTab === 'topics') {
      const q = state.categoriesQuery.trim().toLowerCase();
      const matched = CATEGORIES.filter(cat => {
        if (!q) return true;
        const subText = cat.subcategories.map(s => `${s.title.en} ${s.title.te} ${s.desc.en}`).join(' ');
        const hay = `${cat.title.en} ${cat.title.te} ${cat.desc.en} ${cat.desc.te} ${subText}`.toLowerCase();
        return hay.includes(q);
      });
      mount.innerHTML = matched.length
        ? matched.map(cat => renderCategoryDirectoryCard(cat, 'h2')).join('')
        : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
    } else {
      const q = state.deptQuery.trim().toLowerCase();
      const list = DEPARTMENTS.filter(d => {
        const clusterOk = state.deptCluster === 'all' || d.cluster === state.deptCluster;
        const hay = `${d.name.en} ${d.name.te} ${d.mandate.en} ${d.mandate.te} ${d.services.en.join(' ')} ${d.services.te.join(' ')} ${d.helpline}`.toLowerCase();
        return clusterOk && (!q || hay.includes(q));
      });
      mount.innerHTML = list.length
        ? list.map(d => renderDepartmentDirectoryCard(d, 'h2')).join('')
        : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
    }
  };

  mainEl.querySelectorAll('[data-browse-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.browseTab = btn.dataset.browseTab;
      mainEl.querySelectorAll('[data-browse-tab]').forEach(b => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      if (clustersEl) clustersEl.hidden = state.browseTab !== 'departments';
      if (filterBarEl) filterBarEl.classList.toggle('filter-bar--compact', state.browseTab === 'topics');
      if (inputEl) {
        inputEl.value = state.browseTab === 'topics' ? state.categoriesQuery : state.deptQuery;
        inputEl.placeholder = state.browseTab === 'topics'
          ? t(state.lang, 'filterCategoriesPlaceholder')
          : t(state.lang, 'deptSearchPlaceholder');
      }
      paintDirectory();
    });
  });

  inputEl?.addEventListener('input', e => {
    if (state.browseTab === 'topics') state.categoriesQuery = e.target.value;
    else state.deptQuery = e.target.value;
    paintDirectory();
  });

  mainEl.querySelectorAll('[data-cluster]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.deptCluster = btn.dataset.cluster;
      mainEl.querySelectorAll('[data-cluster]').forEach(b => b.classList.toggle('active', b === btn));
      paintDirectory();
    });
  });

  paintDirectory();
}

function renderCategoriesIndex() {
  renderBrowseDirectory('topics');
}

// Level 1: Category Landing Page (#/category/:catId)
function renderCategory(categoryId) {
  updateActiveNav('departments');
  const cat = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  const allCatGuides = [];
  for (const sub of cat.subcategories) {
    for (const gid of sub.guides) {
      const g = GUIDES.find(item => item.id === gid);
      if (g && !allCatGuides.some(x => x.id === g.id)) allCatGuides.push(g);
    }
  }
  const hasMultipleSubs = cat.subcategories.length > 1;
  let activeSubFilter = 'all';
  let localQuery = '';

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--durgam">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> ›
          <a href="#/categories">${escapeHtml(t(state.lang, 'navCategories'))}</a> ›
          <span>${escapeHtml(pick(cat.title, state.lang))}</span>
        </nav>
        <div class="page-banner__title-row">
          <span class="page-banner__icon" aria-hidden="true">${icon(cat.icon)}</span>
          <h1 class="page-title">${escapeHtml(pick(cat.title, state.lang))}</h1>
        </div>
        <p class="page-lead">${escapeHtml(pick(cat.desc, state.lang))}</p>
        <div class="page-meta-row">
          <span class="page-dept-tag">${allCatGuides.length} ${escapeHtml(t(state.lang, 'guidesPlural'))}</span>
          <span class="verified-badge">${icon('shieldCheck')} <span>${escapeHtml(t(state.lang, 'lawGrounded'))}</span></span>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="guide-layout">
        <div class="ci-main-col">
          ${allCatGuides.length > 6 ? `
            <div class="inline-search-bar">
              <span class="inline-search-bar__icon" aria-hidden="true">${icon('search')}</span>
              <input
                type="search"
                id="category-guide-filter"
                class="inline-search-bar__input"
                placeholder="${escapeHtml(t(state.lang, 'filterGuidesPlaceholder'))}"
                autocomplete="off"
              />
            </div>
          ` : ''}
          <div id="category-guides-mount"></div>
        </div>

        <aside class="guide-sidebar">
          ${hasMultipleSubs ? `
            <div class="sidebar-card">
              <h3>${escapeHtml(t(state.lang, 'inThisCategory'))}</h3>
              <ul class="sidebar-links">
                ${cat.subcategories.map(sub => `
                  <li>
                    <a href="#/category/${cat.id}/${sub.id}">
                      <span>${escapeHtml(pick(sub.title, state.lang))}</span>
                      <span class="sidebar-links__count">${sub.guides.length}</span>
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          <div class="sidebar-card">
            <h3>${escapeHtml(t(state.lang, 'popularInTopic'))}</h3>
            <ul class="sidebar-links">
              ${allCatGuides.slice(0, 5).map(g => `
                <li><a href="#/guide/${g.id}">${escapeHtml(pick(g.title, state.lang))}</a></li>
              `).join('')}
            </ul>
          </div>

          ${renderSidebarTopicSources(allCatGuides)}

          <div class="sidebar-card">
            <h3>${escapeHtml(t(state.lang, 'needHelpHeading'))}</h3>
            <div class="sidebar-office-icon-links">
              <a href="#/centres" class="sidebar-icon-link">
                <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('mapPin')}</span>
                <span>${escapeHtml(t(state.lang, 'toolCentresTitle'))} →</span>
              </a>
              ${isFeatureEnabled('askTci') ? `<a href="#/ask" class="sidebar-icon-link"><span class="sidebar-icon-link__icon" aria-hidden="true">${icon('chat')}</span><span>${escapeHtml(t(state.lang, 'navAsk'))} →</span></a>` : ''}
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  const paintCategoryGuides = () => {
    const mount = document.getElementById('category-guides-mount');
    if (!mount) return;
    const q = localQuery.trim().toLowerCase();
    const visibleSubs = cat.subcategories;

    const blocks = visibleSubs.map(sub => {
      const subGuides = sub.guides
        .map(gid => GUIDES.find(g => g.id === gid))
        .filter(Boolean)
        .filter(g => {
          if (!q) return true;
          const act = getPrimaryActSource(g.id);
          const hay = `${g.title.en} ${g.title.te} ${g.summary.en} ${g.summary.te} ${act?.title?.en || ''} ${act?.citation?.en || ''}`.toLowerCase();
          return hay.includes(q);
        });
      if (!subGuides.length) return '';

      if (!hasMultipleSubs) {
        return `<div class="ci-article-list">${subGuides.map(g => renderGuideListRow(g, true)).join('')}</div>`;
      }

      const cntLabel = subGuides.length === 1 ? t(state.lang, 'guideSingular') : t(state.lang, 'guidesPlural');
      return `
        <section class="ci-subcat-block" id="sub-${escapeHtml(sub.id)}">
          <div class="ci-subcat-head">
            <div>
              <h2 class="ci-subcat-title">
                <a href="#/category/${cat.id}/${sub.id}">${escapeHtml(pick(sub.title, state.lang))}</a>
              </h2>
              <p class="ci-subcat-desc">${escapeHtml(pick(sub.desc, state.lang))}</p>
            </div>
            <span class="ci-subcat-count">${subGuides.length} ${escapeHtml(cntLabel)}</span>
          </div>
          <div class="ci-article-list">
            ${subGuides.map(g => renderGuideListRow(g, false)).join('')}
          </div>
        </section>
      `;
    }).filter(Boolean);

    mount.innerHTML = blocks.length
      ? blocks.join('')
      : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
  };

  document.getElementById('category-guide-filter')?.addEventListener('input', e => {
    localQuery = e.target.value;
    paintCategoryGuides();
  });

  paintCategoryGuides();
}

// Level 2: Subcategory Landing Page (#/category/:catId/:subId)
function renderSubcategory(categoryId, subId) {
  updateActiveNav('departments');
  const cat = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  const sub = cat.subcategories.find(s => s.id === subId) || cat.subcategories[0];
  const subGuides = sub.guides.map(gid => GUIDES.find(g => g.id === gid)).filter(Boolean);
  const hasSiblings = cat.subcategories.length > 1;

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--durgam">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> ›
          <a href="#/categories">${escapeHtml(t(state.lang, 'navCategories'))}</a> ›
          <a href="#/category/${cat.id}">${escapeHtml(pick(cat.title, state.lang))}</a> ›
          <span>${escapeHtml(pick(sub.title, state.lang))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(pick(sub.title, state.lang))}</h1>
        <p class="page-lead">${escapeHtml(pick(sub.desc, state.lang))}</p>
        <div class="page-meta-row">
          <span class="page-dept-tag">${subGuides.length} ${escapeHtml(t(state.lang, 'guidesPlural'))}</span>
          <span class="verified-badge">${icon('shieldCheck')} <span>${escapeHtml(t(state.lang, 'lawGrounded'))}</span></span>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="guide-layout">
        <div class="ci-main-col">
          <div class="ci-article-list">
            ${subGuides.map(g => renderGuideListRow(g, true)).join('')}
          </div>
        </div>

        <aside class="guide-sidebar">
          ${hasSiblings ? `
            <div class="sidebar-card">
              <h3>${escapeHtml(t(state.lang, 'inThisCategory'))}</h3>
              <ul class="sidebar-links">
                <li>
                  <a href="#/category/${cat.id}">
                    <span>${escapeHtml(t(state.lang, 'allSubcategories'))}</span>
                  </a>
                </li>
                ${cat.subcategories.map(s => `
                  <li>
                    <a href="#/category/${cat.id}/${s.id}" class="${s.id === sub.id ? 'is-current' : ''}">
                      <span>${escapeHtml(pick(s.title, state.lang))}</span>
                      <span class="sidebar-links__count">${s.guides.length}</span>
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          ${renderSidebarTopicSources(subGuides)}

          <div class="sidebar-card">
            <h3>${escapeHtml(t(state.lang, 'needHelpHeading'))}</h3>
            <div class="sidebar-office-icon-links">
              <a href="#/category/${cat.id}" class="sidebar-icon-link">
                <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('grid')}</span>
                <span>← ${escapeHtml(t(state.lang, 'allInCategoryPrefix'))} ${escapeHtml(pick(cat.title, state.lang))}</span>
              </a>
              <a href="#/centres" class="sidebar-icon-link">
                <span class="sidebar-icon-link__icon" aria-hidden="true">${icon('mapPin')}</span>
                <span>${escapeHtml(t(state.lang, 'toolCentresTitle'))} →</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;
}

// =========================================================================
// View 4: Level 3 Page Details Template (Calm Editorial Reading + Embedded Checklist + Clean Sidebar)
// =========================================================================
function collectMergedGuideSources(guide, checklist) {
  const base = GUIDE_SOURCES[guide.id] || [];
  const merged = [...base];
  const seenUrls = new Set(base.map(s => s.url));
  if (checklist && CHECKLIST_SOURCES[checklist.id]) {
    const cs = CHECKLIST_SOURCES[checklist.id];
    if (cs.url && !seenUrls.has(cs.url)) {
      seenUrls.add(cs.url);
      merged.push({
        type: 'portal',
        title: { en: cs.name, te: cs.name },
        url: cs.url,
        verify: { en: cs.name, te: cs.name }
      });
    }
  }
  return merged;
}

function renderSidebarTopicSources(guides) {
  const seen = new Set();
  const links = [];
  for (const g of guides || []) {
    const srcs = GUIDE_SOURCES[g.id] || [];
    for (const s of srcs) {
      if (!s.url || seen.has(s.url)) continue;
      seen.add(s.url);
      links.push({ label: shortSourcePillLabel(s, state.lang), url: s.url });
      if (links.length >= 6) break;
    }
    if (links.length >= 6) break;
  }
  if (!links.length) return '';
  const heading = state.lang === 'te' ? 'ఆధారాలు' : 'Sources';
  return `
    <div class="sidebar-card sidebar-sources-simple">
      <h3>${escapeHtml(heading)}</h3>
      <ul class="sidebar-source-links">
        ${links.map(l => `
          <li>
            <a href="${l.url}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(l.label)}</span>
              <span class="sidebar-source-links__ext" aria-hidden="true">↗</span>
            </a>
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

function renderSidebarSimpleSources(guide, sources) {
  if (!sources.length) return '';
  const heading = state.lang === 'te' ? 'ఆధారాలు' : 'Sources';
  return `
    <div class="sidebar-card sidebar-sources-simple" id="sec-legal-sources">
      <h3>${escapeHtml(heading)}</h3>
      <ul class="sidebar-source-links">
        ${sources.map(src => `
          <li>
            <a href="${src.url}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(shortSourcePillLabel(src, state.lang))}</span>
              <span class="sidebar-source-links__ext" aria-hidden="true">↗</span>
            </a>
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

function renderInlineGuideChecklist(checklist) {
  if (!checklist) return '';
  const checkedMap = state.checklistProgress[checklist.id] || {};
  const checkedCount = checklist.docs.filter(d => checkedMap[d.id]).length;
  const pct = Math.round((checkedCount / checklist.docs.length) * 100);
  const heading = state.lang === 'te' ? 'అవసరమైన పత్రాలు (చెక్‌లిస్ట్)' : 'Document Checklist';

  return `
    <section class="guide-section guide-checklist-section" id="sec-checklist">
      <div class="inline-checklist-head">
        <h2>${escapeHtml(heading)}</h2>
        <div class="inline-checklist-meta no-print">
          <span id="inline-checklist-count">${checkedCount} / ${checklist.docs.length} ${escapeHtml(t(state.lang, 'readyProgress'))}</span>
          <button type="button" class="inline-checklist-reset" id="inline-checklist-reset">${escapeHtml(t(state.lang, 'resetBtn'))}</button>
        </div>
      </div>

      <div class="progress-track inline-checklist-track no-print">
        <div class="progress-fill" id="inline-checklist-fill" style="width:${pct}%"></div>
      </div>

      <div class="inline-checklist-list" data-checklist-id="${escapeHtml(checklist.id)}">
        ${checklist.docs.map(doc => {
          const isChecked = !!checkedMap[doc.id];
          return `
            <label class="inline-doc-row ${isChecked ? 'checked' : ''}">
              <input type="checkbox" data-inline-doc="${escapeHtml(doc.id)}" ${isChecked ? 'checked' : ''} />
              <div class="inline-doc-row__body">
                <span class="inline-doc-row__name">
                  ${escapeHtml(pick(doc.name, state.lang))}
                  <span class="${doc.required ? 'doc-required-tag' : 'doc-optional-tag'}">
                    ${escapeHtml(doc.required ? t(state.lang, 'requiredTag') : t(state.lang, 'optionalTag'))}
                  </span>
                </span>
                <span class="inline-doc-row__note">${linkifyText(pick(doc.note, state.lang))}</span>
              </div>
            </label>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderGuide(rawGuideId) {
  updateActiveNav('categories');
  const guideId = GUIDE_ALIASES[rawGuideId] || rawGuideId;
  const guide = GUIDES.find(g => g.id === guideId);
  if (!guide) {
    renderHome();
    return;
  }

  const officeType = inferOfficeType(guide);
  const dept = DEPARTMENTS.find(d => d.id === guide.deptId);
  const checklist = CHECKLISTS.find(c => c.id === guide.checklistId || (GUIDE_ALIASES[c.guideId] || c.guideId) === guide.id) || null;
  const sources = collectMergedGuideSources(guide, checklist);
  const facts = pick(guide.facts, state.lang) || [];
  const eligibility = pick(guide.eligibility, state.lang) || [];
  const steps = pick(guide.steps, state.lang) || [];
  const relatedGuides = (guide.related || [])
    .map(id => GUIDES.find(g => g.id === (GUIDE_ALIASES[id] || id)))
    .filter(Boolean);
  const hasRates = !!(guide.ratesTable && pick(guide.ratesTable.rows, state.lang)?.length);
  const hasFeeDetails = !!(guide.fees || guide.howToPay || guide.whereToAvail);
  const hasAnyFeesSection = hasRates || hasFeeDetails;
  const rateHeaders = hasRates ? pick(guide.ratesTable.headers, state.lang) : [];
  const rateRows = hasRates ? pick(guide.ratesTable.rows, state.lang) : [];

  const tocItems = [
    { id: 'sec-rules', label: t(state.lang, 'eligibilityHeading') },
    { id: 'sec-steps', label: t(state.lang, 'stepsHeading') },
    ...(checklist ? [{ id: 'sec-checklist', label: state.lang === 'te' ? 'పత్రాల చెక్‌లిస్ట్' : 'Document Checklist' }] : []),
    ...(hasAnyFeesSection ? [{ id: 'sec-rates', label: t(state.lang, 'ratesHeading') }] : []),
    { id: 'sec-tips', label: t(state.lang, 'tipsHeading') },
    ...(relatedGuides.length ? [{ id: 'sec-related', label: t(state.lang, 'relatedContentHeading') }] : [])
  ];

  mainEl.innerHTML = `
    <div class="page-banner page-banner--guide">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> ›
          ${dept ? `<a href="#/department/${dept.id}">${escapeHtml(pick(dept.name, state.lang))}</a> › ` : `<a href="#/categories">${escapeHtml(t(state.lang, 'navCategories'))}</a> › `}
          <span>${escapeHtml(pick(guide.title, state.lang))}</span>
        </nav>

        <h1 class="page-title" id="guide-hero-title">${escapeHtml(pick(guide.title, state.lang))}</h1>
        <p class="page-lead">${escapeHtml(pick(guide.summary, state.lang))}</p>

        <div class="page-banner-bar">
          <div class="page-meta-line">
            ${renderKindPill(guide.kind)}
            ${dept ? `<a href="#/department/${dept.id}">${escapeHtml(pick(dept.name, state.lang))}</a>` : ''}
            <span class="meta-dot" aria-hidden="true">·</span>
            <span>${escapeHtml(guide.lastEdited || '23 December 2026')}</span>
          </div>

          <div class="guide-icon-actions no-print" aria-label="${escapeHtml(t(state.lang, 'toolsHeading'))}">
            ${checklist ? `<a href="#sec-checklist" data-jump-target="sec-checklist" class="icon-action-btn" title="${escapeHtml(t(state.lang, 'openChecklistBtn'))}" aria-label="${escapeHtml(t(state.lang, 'openChecklistBtn'))}">${icon('listChecks')}</a>` : ''}
            <a href="#/eligibility" class="icon-action-btn" title="${escapeHtml(t(state.lang, 'checkEligibilityBtn'))}" aria-label="${escapeHtml(t(state.lang, 'checkEligibilityBtn'))}">${icon('check')}</a>
            <button type="button" class="icon-action-btn" onclick="window.print()" title="${escapeHtml(t(state.lang, 'printBtn'))}" aria-label="${escapeHtml(t(state.lang, 'printBtn'))}">${icon('print')}</button>
            <button type="button" class="icon-action-btn" data-share-guide title="${escapeHtml(t(state.lang, 'shareGuide'))}" aria-label="${escapeHtml(t(state.lang, 'shareGuide'))}">${icon('share')}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Sleek Docked Guide Title Bar (Appears Automatically Once H1 Scrolls Past Header) -->
    <div class="guide-sticky-bar no-print" id="guide-sticky-bar" aria-hidden="true">
      <div class="container guide-sticky-bar__inner">
        <button type="button" class="guide-sticky-bar__title" id="guide-sticky-top-btn" title="${escapeHtml(pick(guide.title, state.lang))}">
          ${escapeHtml(pick(guide.title, state.lang))}
        </button>
        <div class="guide-icon-actions">
          ${checklist ? `<a href="#sec-checklist" data-jump-target="sec-checklist" class="icon-action-btn icon-action-btn--sm" title="${escapeHtml(t(state.lang, 'openChecklistBtn'))}" aria-label="${escapeHtml(t(state.lang, 'openChecklistBtn'))}">${icon('listChecks')}</a>` : ''}
          <button type="button" class="icon-action-btn icon-action-btn--sm" onclick="window.print()" title="${escapeHtml(t(state.lang, 'printBtn'))}" aria-label="${escapeHtml(t(state.lang, 'printBtn'))}">${icon('print')}</button>
          <button type="button" class="icon-action-btn icon-action-btn--sm" data-share-guide title="${escapeHtml(t(state.lang, 'shareGuide'))}" aria-label="${escapeHtml(t(state.lang, 'shareGuide'))}">${icon('share')}</button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="guide-layout">
        <article class="guide-article">
          <div class="print-header-only">
            <strong>Telangana Citizens Information</strong> — ${escapeHtml(pick(guide.title, state.lang))}
          </div>

          <!-- Clean Architectural At-a-Glance Strip -->
          <section class="key-facts-section" id="sec-facts" aria-label="${escapeHtml(t(state.lang, 'atAGlance'))}">
            <div class="key-facts">
              ${facts.map(f => `
                <div class="key-fact-card">
                  <div class="key-fact__label">${escapeHtml(f.label)}</div>
                  <div class="key-fact__value">${linkifyText(f.value)}</div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Calm Editorial Rules & Eligibility List -->
          <section class="guide-section" id="sec-rules">
            <h2>${escapeHtml(t(state.lang, 'eligibilityHeading'))}</h2>
            <ul class="rules-list">
              ${eligibility.map(item => `<li>${formatLeadInText(item)}</li>`).join('')}
            </ul>
          </section>

          <!-- Clean Numbered Step-by-Step Timeline -->
          <section class="guide-section" id="sec-steps">
            <h2>${escapeHtml(t(state.lang, 'stepsHeading'))}</h2>
            <ol class="steps-list">
              ${steps.map(st => `<li>${formatLeadInText(st)}</li>`).join('')}
            </ol>
          </section>

          <!-- Embedded Interactive Document Checklist (Below Process) -->
          ${renderInlineGuideChecklist(checklist)}

          <!-- Unified Single Fees, Rates & Payment Section (Under Document Checklist) -->
          ${hasAnyFeesSection ? `
            <section class="guide-section" id="sec-rates">
              <h2>${escapeHtml(t(state.lang, 'ratesHeading'))}</h2>
              ${hasRates ? `
                <div class="rates-table-wrap">
                  <table class="rates-table">
                    <thead>
                      <tr>
                        ${rateHeaders.map(h => `<th>${escapeHtml(h)}</th>`).join('')}
                      </tr>
                    </thead>
                    <tbody>
                      ${rateRows.map(row => `
                        <tr>
                          ${row.map((cell, idx) => `
                            <td data-label="${escapeHtml(rateHeaders[idx] || '')}">
                              ${idx === 0 ? `<strong>${linkifyText(cell)}</strong>` : linkifyText(cell)}
                            </td>
                          `).join('')}
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              ` : ''}
              ${hasFeeDetails ? `
                <dl class="fee-meta-dl">
                  ${!hasRates && guide.fees ? `<div><dt>${escapeHtml(t(state.lang, 'feesLabel'))}</dt><dd>${linkifyText(pick(guide.fees, state.lang))}</dd></div>` : ''}
                  ${guide.howToPay ? `<div><dt>${escapeHtml(t(state.lang, 'howToPayLabel'))}</dt><dd>${linkifyText(pick(guide.howToPay, state.lang))}</dd></div>` : ''}
                  ${guide.whereToAvail ? `<div><dt>${escapeHtml(t(state.lang, 'whereToAvailLabel'))}</dt><dd>${linkifyText(pick(guide.whereToAvail, state.lang))}</dd></div>` : ''}
                </dl>
              ` : ''}
            </section>
          ` : ''}

          <!-- Editorial Practical Tip Highlight Card -->
          <section class="guide-section guide-tip-section" id="sec-tips">
            <div class="tip-card">
              <div class="tip-card__head">
                <span class="tip-card__icon" aria-hidden="true">${icon('lightbulb')}</span>
                <h2 class="tip-card__title">${escapeHtml(t(state.lang, 'tipsHeading'))}</h2>
              </div>
              <p class="tip-card__body">${formatLeadInText(pick(guide.tips, state.lang))}</p>
            </div>
          </section>

          <!-- Simple Title-Only Related Guides List -->
          ${relatedGuides.length ? `
            <section class="guide-section no-print" id="sec-related">
              <h2>${escapeHtml(t(state.lang, 'relatedContentHeading'))}</h2>
              <ul class="related-simple-list">
                ${relatedGuides.map(r => `
                  <li>
                    <a href="#/guide/${r.id}">
                      <span>${escapeHtml(pick(r.title, state.lang))}</span>
                      <span class="related-simple-list__arrow" aria-hidden="true">→</span>
                    </a>
                  </li>
                `).join('')}
              </ul>
            </section>
          ` : ''}

          <!-- Subtle Helpful Feedback -->
          <div class="helpful-box no-print" id="helpful-box">
            <span>${escapeHtml(t(state.lang, 'helpfulPrompt'))}</span>
            <div class="helpful-box__actions">
              <button type="button" class="btn btn--secondary btn--sm" id="helpful-yes">${escapeHtml(t(state.lang, 'helpfulYes'))}</button>
              <button type="button" class="btn btn--ghost btn--sm" id="helpful-no">${escapeHtml(t(state.lang, 'helpfulNo'))}</button>
            </div>
          </div>
        </article>

        <aside class="guide-sidebar">
          <nav class="sidebar-card sidebar-toc no-print" aria-label="${escapeHtml(t(state.lang, 'onThisPage'))}">
            <h3>${escapeHtml(t(state.lang, 'onThisPage'))}</h3>
            <ul class="sidebar-toc-list">
              ${tocItems.map((item, idx) => `
                <li>
                  <a href="#${item.id}" class="sidebar-toc-link ${idx === 0 ? 'active' : ''}" data-jump-target="${item.id}">${escapeHtml(item.label)}</a>
                </li>
              `).join('')}
            </ul>
          </nav>

          <div id="sec-where-to-apply">
            <div id="guide-nearest-mount">
              ${renderSidebarWhereToApply(officeType)}
            </div>
          </div>

          ${renderSidebarSimpleSources(guide, sources)}
        </aside>
      </div>
    </div>
  `;

  // Bind embedded interactive checklist checkboxes & reset
  if (checklist) {
    const clId = checklist.id;
    const syncProgress = () => {
      const map = state.checklistProgress[clId] || {};
      const done = checklist.docs.filter(d => map[d.id]).length;
      const pct = Math.round((done / checklist.docs.length) * 100);
      const cntEl = document.getElementById('inline-checklist-count');
      const fillEl = document.getElementById('inline-checklist-fill');
      if (cntEl) cntEl.textContent = `${done} / ${checklist.docs.length} ${t(state.lang, 'readyProgress')}`;
      if (fillEl) fillEl.style.width = `${pct}%`;
    };

    mainEl.querySelectorAll('[data-inline-doc]').forEach(cb => {
      cb.addEventListener('change', () => {
        if (!state.checklistProgress[clId]) state.checklistProgress[clId] = {};
        state.checklistProgress[clId][cb.dataset.inlineDoc] = cb.checked;
        localStorage.setItem('tci_checklists', JSON.stringify(state.checklistProgress));
        cb.closest('.inline-doc-row')?.classList.toggle('checked', cb.checked);
        syncProgress();
      });
    });

    document.getElementById('inline-checklist-reset')?.addEventListener('click', () => {
      state.checklistProgress[clId] = {};
      localStorage.setItem('tci_checklists', JSON.stringify(state.checklistProgress));
      mainEl.querySelectorAll('[data-inline-doc]').forEach(cb => {
        cb.checked = false;
        cb.closest('.inline-doc-row')?.classList.remove('checked');
      });
      syncProgress();
    });
  }

  const mountNearest = () => {
    const mount = document.getElementById('guide-nearest-mount');
    if (mount) {
      mount.innerHTML = renderSidebarWhereToApply(officeType);
      bindSidebarOfficeControls(officeType, mountNearest);
    }
  };
  bindSidebarOfficeControls(officeType, mountNearest);

  if (!state.userLocation && state.locationPermission === 'granted') {
    detectBrowserLocation()
      .then(loc => {
        state.userLocation = loc;
        mountNearest();
      })
      .catch(() => {});
  }

  const tocLinks = Array.from(mainEl.querySelectorAll('.sidebar-toc-link'));
  mainEl.querySelectorAll('[data-jump-target]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.jumpTarget);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        tocLinks.forEach(l => l.classList.toggle('active', l.dataset.jumpTarget === link.dataset.jumpTarget));
      }
    });
  });

  if (scrollSpyCleanup) scrollSpyCleanup();
  const sectionIds = tocItems.map(item => item.id);
  const heroTitleEl = document.getElementById('guide-hero-title');
  const stickyBarEl = document.getElementById('guide-sticky-bar');
  const headerH = document.querySelector('.site-header')?.offsetHeight || 64;

  const onScrollSpy = () => {
    let currentId = sectionIds[0];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 156) {
        currentId = id;
      }
    }
    tocLinks.forEach(l => l.classList.toggle('active', l.dataset.jumpTarget === currentId));

    if (heroTitleEl && stickyBarEl) {
      const docked = heroTitleEl.getBoundingClientRect().bottom <= headerH + 6;
      stickyBarEl.classList.toggle('is-docked', docked);
      stickyBarEl.setAttribute('aria-hidden', String(!docked));
    }
  };
  window.addEventListener('scroll', onScrollSpy, { passive: true });
  onScrollSpy();
  scrollSpyCleanup = () => window.removeEventListener('scroll', onScrollSpy);

  document.getElementById('guide-sticky-top-btn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Share / copy guide URL buttons (banner + docked bar)
  mainEl.querySelectorAll('[data-share-guide]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        }
        showToast(t(state.lang, 'linkCopied'));
      } catch {
        showToast(url);
      }
    });
  });

  const box = document.getElementById('helpful-box');
  const respond = () => {
    box.innerHTML = `<span class="helpful-thanks">✓ ${escapeHtml(t(state.lang, 'helpfulThanks'))}</span>`;
  };
  document.getElementById('helpful-yes')?.addEventListener('click', respond);
  document.getElementById('helpful-no')?.addEventListener('click', respond);
}

// =========================================================================
// View 5 & 6: Unified Life Events (By Life Stage + What Do I Qualify For?)
// =========================================================================
function renderLifeEvents(activeTab = null, situationId = null) {
  updateActiveNav('my-situation');
  if (activeTab === 'stages' || activeTab === 'qualify') {
    state.lifeEventsTab = activeTab;
  }
  if (situationId && SITUATIONS_IAM.some(s => s.id === situationId)) {
    state.selectedSituation = situationId;
    state.lifeEventsTab = 'stages';
  }

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--buddha">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navSituation'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'situationHeading'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'situationSub'))}</p>
        <div class="browse-mode-bar">
          <div class="segmented-toggle" role="tablist" aria-label="${escapeHtml(t(state.lang, 'situationHeading'))}">
            <button type="button" class="segmented-btn ${state.lifeEventsTab === 'stages' ? 'active' : ''}" data-le-tab="stages" role="tab" aria-selected="${state.lifeEventsTab === 'stages'}">
              ${escapeHtml(t(state.lang, 'lifeEventsTabStages'))}
            </button>
            <button type="button" class="segmented-btn ${state.lifeEventsTab === 'qualify' ? 'active' : ''}" data-le-tab="qualify" role="tab" aria-selected="${state.lifeEventsTab === 'qualify'}">
              ${escapeHtml(t(state.lang, 'lifeEventsTabQualify'))}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div id="life-events-mount"></div>
  `;

  const paintLifeEventsTab = () => {
    const mount = document.getElementById('life-events-mount');
    if (!mount) return;

    if (state.lifeEventsTab === 'stages') {
      const activeSit = SITUATIONS_IAM.find(s => s.id === state.selectedSituation) || SITUATIONS_IAM[0];
      const matchedGuides = activeSit.guides.map(id => GUIDES.find(g => g.id === (GUIDE_ALIASES[id] || id))).filter(Boolean);

      mount.innerHTML = `
        <section class="section">
          <div class="container">
            <div class="filter-pills filter-pills--scroll" style="margin-bottom:22px;" role="tablist">
              ${SITUATIONS_IAM.map(s => `
                <button type="button" class="filter-pill ${s.id === activeSit.id ? 'active' : ''}" data-sit="${s.id}">
                  ${escapeHtml(pick(s.label, state.lang))}
                </button>
              `).join('')}
            </div>

            <div class="callout" style="margin-top:0;margin-bottom:24px;">
              <strong>${escapeHtml(pick(activeSit.label, state.lang))}:</strong> ${escapeHtml(pick(activeSit.summary, state.lang))}
            </div>

            <div class="ci-article-list">
              ${matchedGuides.map(g => renderGuideListRow(g, true)).join('')}
            </div>

            <div style="margin-top:42px;">
              <h2 class="section-title" style="margin-bottom:14px;">${escapeHtml(t(state.lang, 'iwantTitle'))}</h2>
              <div class="situation-panel">
                <div class="situation-list">
                  ${SITUATIONS_IWANT.map(item => `
                    <a href="${item.href}" class="situation-link">
                      <span>${escapeHtml(pick(item.label, state.lang))}</span>
                      <span class="situation-link__arrow" aria-hidden="true">${icon('chevronRight')}</span>
                    </a>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </section>
      `;

      mount.querySelectorAll('[data-sit]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedSituation = btn.dataset.sit;
          paintLifeEventsTab();
        });
      });
    } else {
      const p = state.eligibilityProfile;
      mount.innerHTML = `
        <section class="section">
          <div class="container">
            <p class="section-subtitle" style="margin-bottom:20px;max-width:740px;">${escapeHtml(t(state.lang, 'lifeEventsQualifyIntro'))}</p>
            <div class="checker-layout">
              <form class="checker-form-card" id="eligibility-form">
                <h2 class="checker-form-card__title">${escapeHtml(t(state.lang, 'yourDetails'))}</h2>

                <div class="form-group">
                  <label class="form-label" for="el-resident">${escapeHtml(t(state.lang, 'qResident'))}</label>
                  <select id="el-resident" class="form-select">
                    <option value="yes" ${p.resident ? 'selected' : ''}>${state.lang === 'te' ? 'అవును — తెలంగాణ నివాసి' : 'Yes — Telangana resident'}</option>
                    <option value="no" ${!p.resident ? 'selected' : ''}>${state.lang === 'te' ? 'కాదు' : 'No'}</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="el-ration">${escapeHtml(t(state.lang, 'qRationCard'))}</label>
                  <select id="el-ration" class="form-select">
                    <option value="white" ${p.rationCard === 'white' ? 'selected' : ''}>${state.lang === 'te' ? 'తెల్ల రేషన్ కార్డు (FSC / BPL) ఉంది' : 'White Ration Card (FSC / BPL)'}</option>
                    <option value="none" ${p.rationCard === 'none' ? 'selected' : ''}>${state.lang === 'te' ? 'రేషన్ కార్డు లేదు / APL' : 'No White Ration Card'}</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="el-gender">${escapeHtml(t(state.lang, 'qGender'))}</label>
                  <select id="el-gender" class="form-select">
                    <option value="female" ${p.gender === 'female' ? 'selected' : ''}>${state.lang === 'te' ? 'మహిళ' : 'Female'}</option>
                    <option value="male" ${p.gender === 'male' ? 'selected' : ''}>${state.lang === 'te' ? 'పురుషుడు' : 'Male'}</option>
                    <option value="transgender" ${p.gender === 'transgender' ? 'selected' : ''}>${state.lang === 'te' ? 'ట్రాన్స్‌జెండర్' : 'Transgender'}</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="el-age">${escapeHtml(t(state.lang, 'qAge'))}</label>
                  <select id="el-age" class="form-select">
                    <option value="under18" ${p.ageGroup === 'under18' ? 'selected' : ''}>${state.lang === 'te' ? '18 ఏళ్ల లోపు' : 'Under 18'}</option>
                    <option value="18-56" ${p.ageGroup === '18-56' ? 'selected' : ''}>${state.lang === 'te' ? '18 నుండి 56 ఏళ్లు' : '18 – 56 years'}</option>
                    <option value="57-59" ${p.ageGroup === '57-59' ? 'selected' : ''}>${state.lang === 'te' ? '57 నుండి 59 ఏళ్లు' : '57 – 59 years'}</option>
                    <option value="60+" ${p.ageGroup === '60+' ? 'selected' : ''}>${state.lang === 'te' ? '60 ఏళ్లు మరియు పైబడిన వారు' : '60+ years'}</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="el-income">${escapeHtml(t(state.lang, 'qIncome'))}</label>
                  <select id="el-income" class="form-select">
                    <option value="low" ${p.income === 'low' ? 'selected' : ''}>${state.lang === 'te' ? '₹2 లక్షల లోపు (BPL పరిధి)' : 'Under ₹2 Lakh / year (BPL range)'}</option>
                    <option value="mid" ${p.income === 'mid' ? 'selected' : ''}>${state.lang === 'te' ? '₹2 లక్షలు – ₹5 లక్షలు' : '₹2 Lakh – ₹5 Lakh / year'}</option>
                    <option value="high" ${p.income === 'high' ? 'selected' : ''}>${state.lang === 'te' ? '₹5 లక్షలకు పైగా' : 'Above ₹5 Lakh / year'}</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="el-occ">${escapeHtml(t(state.lang, 'qOccupation'))}</label>
                  <select id="el-occ" class="form-select">
                    <option value="homemaker" ${p.occupation === 'homemaker' ? 'selected' : ''}>${state.lang === 'te' ? 'గృహిణి' : 'Homemaker'}</option>
                    <option value="farmer" ${p.occupation === 'farmer' ? 'selected' : ''}>${state.lang === 'te' ? 'రైతు / వ్యవసాయ కూలీ' : 'Farmer / Agricultural Labourer'}</option>
                    <option value="student" ${p.occupation === 'student' ? 'selected' : ''}>${state.lang === 'te' ? 'విద్యార్థి' : 'Student'}</option>
                    <option value="unemployed" ${p.occupation === 'unemployed' ? 'selected' : ''}>${state.lang === 'te' ? 'నిరుద్యోగ యువత' : 'Unemployed Youth'}</option>
                    <option value="self-employed" ${p.occupation === 'self-employed' ? 'selected' : ''}>${state.lang === 'te' ? 'స్వయం ఉపాధి / చిన్న వ్యాపారం' : 'Self-Employed / Small Business'}</option>
                    <option value="salaried" ${p.occupation === 'salaried' ? 'selected' : ''}>${state.lang === 'te' ? 'ఉద్యోగి' : 'Salaried Employee'}</option>
                  </select>
                </div>

                <div class="form-group">
                  <span class="form-label">${escapeHtml(t(state.lang, 'qExtraTitle'))}</span>
                  <div class="checkbox-stack">
                    <label class="check-row"><input type="checkbox" id="el-land" ${p.ownsAgriLand ? 'checked' : ''} /> <span>${escapeHtml(t(state.lang, 'qAgriLand'))}</span></label>
                    <label class="check-row"><input type="checkbox" id="el-power" ${p.powerUnder200 ? 'checked' : ''} /> <span>${escapeHtml(t(state.lang, 'qPowerUnder200'))}</span></label>
                    <label class="check-row"><input type="checkbox" id="el-lpg" ${p.hasLpg ? 'checked' : ''} /> <span>${escapeHtml(t(state.lang, 'qHasLpg'))}</span></label>
                    <label class="check-row"><input type="checkbox" id="el-pucca" ${p.ownsPuccaHouse ? 'checked' : ''} /> <span>${escapeHtml(t(state.lang, 'qOwnsPucca'))}</span></label>
                    <label class="check-row"><input type="checkbox" id="el-disability" ${p.hasDisability ? 'checked' : ''} /> <span>${escapeHtml(t(state.lang, 'qDisability'))}</span></label>
                    <label class="check-row"><input type="checkbox" id="el-widow" ${p.isWidowOrSingleWoman ? 'checked' : ''} /> <span>${escapeHtml(t(state.lang, 'qWidow'))}</span></label>
                  </div>
                </div>

                <button type="button" class="btn btn--primary btn--block checker-mobile-jump" id="checker-mobile-jump">
                  ${escapeHtml(t(state.lang, 'jumpToResults'))} ↓
                </button>
              </form>

              <div id="eligibility-results"></div>
            </div>
          </div>
        </section>
      `;

      const updateResults = () => {
        state.eligibilityProfile = {
          resident: document.getElementById('el-resident').value === 'yes',
          rationCard: document.getElementById('el-ration').value,
          gender: document.getElementById('el-gender').value,
          ageGroup: document.getElementById('el-age').value,
          income: document.getElementById('el-income').value,
          occupation: document.getElementById('el-occ').value,
          ownsAgriLand: document.getElementById('el-land').checked,
          powerUnder200: document.getElementById('el-power').checked,
          hasLpg: document.getElementById('el-lpg').checked,
          ownsPuccaHouse: document.getElementById('el-pucca').checked,
          hasDisability: document.getElementById('el-disability').checked,
          isWidowOrSingleWoman: document.getElementById('el-widow').checked
        };

        const evaluated = SCHEMES.map(sc => ({ scheme: sc, result: sc.evaluate(state.eligibilityProfile) }));
        const order = { eligible: 0, maybe: 1, not: 2 };
        evaluated.sort((a, b) => order[a.result.status] - order[b.result.status]);

        const eligibleCount = evaluated.filter(x => x.result.status === 'eligible').length;
        const maybeCount = evaluated.filter(x => x.result.status === 'maybe').length;

        const jumpBtn = document.getElementById('checker-mobile-jump');
        if (jumpBtn) {
          jumpBtn.textContent = `${t(state.lang, 'jumpToResults')} (${eligibleCount}) ↓`;
        }

        const resultsEl = document.getElementById('eligibility-results');
        resultsEl.innerHTML = `
          <div class="eligibility-summary">
            <div class="stat-box stat-box--ok">
              <div class="stat-box__num">${eligibleCount}</div>
              <div class="stat-box__label">${escapeHtml(t(state.lang, 'statEligible'))}</div>
            </div>
            <div class="stat-box stat-box--warn">
              <div class="stat-box__num">${maybeCount}</div>
              <div class="stat-box__label">${escapeHtml(t(state.lang, 'statMaybe'))}</div>
            </div>
            <div class="stat-box">
              <div class="stat-box__num">${SCHEMES.length}</div>
              <div class="stat-box__label">${escapeHtml(t(state.lang, 'statTotal'))}</div>
            </div>
          </div>

          ${evaluated.map(({ scheme, result }) => {
            const badgeCls = result.status === 'eligible' ? 'badge--eligible' : result.status === 'maybe' ? 'badge--maybe' : 'badge--not';
            const badgeTxt = result.status === 'eligible' ? t(state.lang, 'badgeEligible') : result.status === 'maybe' ? t(state.lang, 'badgeMaybe') : t(state.lang, 'badgeNot');
            return `
              <article class="scheme-result-card scheme-result-card--${result.status}">
                <div class="scheme-result-card__head">
                  <h3 class="scheme-result-card__title">${escapeHtml(pick(scheme.title, state.lang))}</h3>
                  <span class="badge ${badgeCls}">${escapeHtml(badgeTxt)}</span>
                </div>
                <p class="scheme-result-card__benefit">${escapeHtml(pick(scheme.benefit, state.lang))}</p>
                <p class="scheme-result-card__reason">${escapeHtml(pick(result.reason, state.lang))}</p>
                <div class="scheme-result-card__actions">
                  <a href="#/guide/${scheme.guideId}" class="btn btn--secondary btn--sm">${escapeHtml(t(state.lang, 'readGuide'))}</a>
                  ${SCHEME_SOURCES[scheme.id] ? `<a href="${SCHEME_SOURCES[scheme.id].url}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">${escapeHtml(pick(SCHEME_SOURCES[scheme.id].label, state.lang))} ↗</a>` : ''}
                </div>
              </article>
            `;
          }).join('')}
        `;
      };

      document.getElementById('eligibility-form')?.addEventListener('change', updateResults);
      document.getElementById('checker-mobile-jump')?.addEventListener('click', () => {
        document.getElementById('eligibility-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      enhanceSelectDropdowns(mount);
      updateResults();
    }
  };

  mainEl.querySelectorAll('[data-le-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.lifeEventsTab = btn.dataset.leTab;
      mainEl.querySelectorAll('[data-le-tab]').forEach(b => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      paintLifeEventsTab();
    });
  });

  paintLifeEventsTab();
}

// =========================================================================
// View 7: Printable Document Checklists Hub (Mobile Dropdown + Desktop Sidebar)
// =========================================================================
function renderChecklists(activeId) {
  updateActiveNav('checklists');
  const current = CHECKLISTS.find(c => c.id === activeId) || CHECKLISTS[0];
  const checkedMap = state.checklistProgress[current.id] || {};
  const checkedCount = current.docs.filter(d => checkedMap[d.id]).length;
  const pct = Math.round((checkedCount / current.docs.length) * 100);

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--ramappa no-print">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navChecklistsFull'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'toolChecklistsTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'toolChecklistsDesc'))}</p>
      </div>
    </div>

    <div class="container">
      <!-- Compact Mobile Selector (avoids 20-button vertical wall on phones) -->
      <div class="checklist-mobile-picker no-print">
        <label class="form-label" for="mobile-checklist-select">${escapeHtml(t(state.lang, 'selectChecklistLabel'))}</label>
        <select id="mobile-checklist-select" class="form-select">
          ${CHECKLISTS.map(cl => {
            const done = cl.docs.filter(d => (state.checklistProgress[cl.id] || {})[d.id]).length;
            return `<option value="${cl.id}" ${cl.id === current.id ? 'selected' : ''}>${escapeHtml(pick(cl.title, state.lang))} (${done}/${cl.docs.length})</option>`;
          }).join('')}
        </select>
      </div>

      <div class="checklist-layout">
        <nav class="checklist-nav no-print" aria-label="Document checklists">
          ${CHECKLISTS.map(cl => {
            const done = cl.docs.filter(d => (state.checklistProgress[cl.id] || {})[d.id]).length;
            return `
              <button type="button" class="checklist-tab ${cl.id === current.id ? 'active' : ''}" data-cl="${cl.id}">
                <span>${escapeHtml(pick(cl.title, state.lang))}</span>
                <span class="checklist-tab__count">${done}/${cl.docs.length}</span>
              </button>
            `;
          }).join('')}
        </nav>

        <section class="checklist-sheet">
          <div class="print-header-only">
            <h2 style="margin:0;">Telangana Citizens Information — Document Checklist</h2>
            <p style="margin:4px 0 0;">Helplines: 1100 (MeeSeva) · 104 (Health) · 1912 (Power) · 1930 (Cyber) · 112 (Emergency)</p>
          </div>

          <div class="checklist-sheet__top">
            <div>
              <h2 class="checklist-sheet__title">${escapeHtml(pick(current.title, state.lang))}</h2>
              <p class="checklist-sheet__where"><strong>${state.lang === 'te' ? 'సమర్పించాల్సిన చోటు:' : 'Where to submit:'}</strong> ${escapeHtml(pick(current.where, state.lang))}</p>
            </div>
            <div class="no-print checklist-sheet__actions">
              <button type="button" class="btn btn--primary btn--sm" onclick="window.print()">${icon('print')} ${escapeHtml(t(state.lang, 'printBtn'))}</button>
              <button type="button" class="btn btn--ghost btn--sm" id="reset-checklist-btn">${escapeHtml(t(state.lang, 'resetBtn'))}</button>
            </div>
          </div>

          <div class="progress-bar-wrap no-print">
            <div class="progress-meta">
              <span id="checklist-progress-label">${checkedCount} / ${current.docs.length} ${escapeHtml(t(state.lang, 'readyProgress'))}</span>
              <span id="checklist-progress-pct">${pct}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill" id="checklist-progress-fill" style="width:${pct}%"></div></div>
          </div>

          <div>
            ${current.docs.map(doc => {
              const isChecked = !!checkedMap[doc.id];
              return `
                <label class="doc-item ${isChecked ? 'checked' : ''}">
                  <input type="checkbox" data-doc-id="${doc.id}" ${isChecked ? 'checked' : ''} />
                  <div>
                    <span class="doc-item__name">
                      ${escapeHtml(pick(doc.name, state.lang))}
                      <span class="${doc.required ? 'doc-required-tag' : 'doc-optional-tag'}">
                        ${escapeHtml(doc.required ? t(state.lang, 'requiredTag') : t(state.lang, 'optionalTag'))}
                      </span>
                    </span>
                    <span class="doc-item__note">${escapeHtml(pick(doc.note, state.lang))}</span>
                  </div>
                </label>
              `;
            }).join('')}
          </div>

          <div class="callout callout--tip">
            <span class="callout__icon" aria-hidden="true">${icon('lightbulb')}</span>
            <div class="callout__body"><strong>${state.lang === 'te' ? 'సూచన:' : 'Practical Note:'}</strong> ${escapeHtml(pick(current.tip, state.lang))}</div>
          </div>

          ${CHECKLIST_SOURCES[current.id] ? `
            <div class="source-strip-inline">
              <span><strong>${escapeHtml(t(state.lang, 'checklistSourceLabel'))}</strong> ${escapeHtml(CHECKLIST_SOURCES[current.id].name)}</span>
              <a href="${CHECKLIST_SOURCES[current.id].url}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm no-print">${escapeHtml(t(state.lang, 'verifySourceBtn'))}</a>
            </div>
          ` : ''}

          <div class="no-print checklist-sheet__foot">
            <a href="#/guide/${GUIDE_ALIASES[current.guideId] || current.guideId}" class="btn btn--secondary btn--sm">${escapeHtml(t(state.lang, 'readGuide'))}</a>
            <a href="#/centres" class="btn btn--ghost btn--sm">${escapeHtml(t(state.lang, 'navCentresFull'))}</a>
          </div>
        </section>
      </div>
    </div>
  `;

  document.getElementById('mobile-checklist-select')?.addEventListener('change', e => {
    window.location.hash = `#/checklists/${e.target.value}`;
  });

  mainEl.querySelectorAll('[data-cl]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.hash = `#/checklists/${btn.dataset.cl}`;
    });
  });

  mainEl.querySelectorAll('[data-doc-id]').forEach(cb => {
    cb.addEventListener('change', () => {
      if (!state.checklistProgress[current.id]) state.checklistProgress[current.id] = {};
      state.checklistProgress[current.id][cb.dataset.docId] = cb.checked;
      localStorage.setItem('tci_checklists', JSON.stringify(state.checklistProgress));
      cb.closest('.doc-item')?.classList.toggle('checked', cb.checked);
      const updatedMap = state.checklistProgress[current.id];
      const done = current.docs.filter(d => updatedMap[d.id]).length;
      const newPct = Math.round((done / current.docs.length) * 100);
      const lbl = document.getElementById('checklist-progress-label');
      const pctEl = document.getElementById('checklist-progress-pct');
      const fillEl = document.getElementById('checklist-progress-fill');
      if (lbl) lbl.textContent = `${done} / ${current.docs.length} ${t(state.lang, 'readyProgress')}`;
      if (pctEl) pctEl.textContent = `${newPct}%`;
      if (fillEl) fillEl.style.width = `${newPct}%`;
      const activeTab = mainEl.querySelector(`.checklist-tab[data-cl="${current.id}"] .checklist-tab__count`);
      if (activeTab) activeTab.textContent = `${done}/${current.docs.length}`;
    });
  });

  document.getElementById('reset-checklist-btn')?.addEventListener('click', () => {
    state.checklistProgress[current.id] = {};
    localStorage.setItem('tci_checklists', JSON.stringify(state.checklistProgress));
    renderChecklists(current.id);
  });

  enhanceSelectDropdowns(mainEl);
}

// =========================================================================
// View 8: Nearest Office Finder + All 33 Districts + 30 GHMC Circles + Helplines
// =========================================================================
function renderNearestHubMarkup() {
  const praja = resolveNearestOffices('praja-palana', state.userLocation, state.lang);
  const meeseva = resolveNearestOffices('meeseva', state.userLocation, state.lang);
  const rta = resolveNearestOffices('rta', state.userLocation, state.lang);
  const sro = resolveNearestOffices('sub-registrar', state.userLocation, state.lang);

  const cards = [praja, meeseva, rta, sro];

  return `
    <div class="nearest-office-box" style="margin-top:0;margin-bottom:36px;">
      <div class="location-toolbar">
        <div class="location-status">
          ${escapeHtml(t(state.lang, 'locationSetTo'))}: <strong>${escapeHtml(locationLabelText())}</strong>
        </div>
        <div class="location-toolbar__controls">
          <button type="button" class="btn btn--primary btn--sm" id="btn-use-gps">
            ${icon('mapPin')} <span>${escapeHtml(t(state.lang, 'useMyLocation'))}</span>
          </button>
          <label class="sr-only" for="manual-loc-select">${escapeHtml(t(state.lang, 'chooseDistrictLabel'))}</label>
          <select id="manual-loc-select" class="location-select">
            ${buildDistrictOptionsHtml(currentLocationSelectValue())}
          </select>
        </div>
      </div>

      <div class="nearest-hub-grid">
        ${cards.map(c => `
          <div class="nearest-hub-item">
            <h3>${escapeHtml(c.primaryTitle)}</h3>
            <p>${escapeHtml(c.address)}</p>
            <p class="nearest-hub-item__hours">${escapeHtml(c.hours)}</p>
            <div class="nearest-office-actions">
              <a href="${c.directionsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">${icon('mapPin')} ${escapeHtml(t(state.lang, 'openDirections'))}</a>
              <a href="${c.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">${escapeHtml(c.secondaryLabel)}</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderContacts(activeTab = null) {
  updateActiveNav('contacts');
  if (activeTab === 'helplines' || activeTab === 'offices') {
    state.contactsTab = activeTab;
  }

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--charminar">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navContacts'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'contactsPageTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'contactsPageLead'))}</p>
        <div class="browse-mode-bar">
          <div class="segmented-toggle" role="tablist" aria-label="${escapeHtml(t(state.lang, 'contactsPageTitle'))}">
            <button type="button" class="segmented-btn ${state.contactsTab === 'helplines' ? 'active' : ''}" data-contacts-tab="helplines" role="tab" aria-selected="${state.contactsTab === 'helplines'}">
              ${escapeHtml(t(state.lang, 'contactsTabHelplines'))}
            </button>
            <button type="button" class="segmented-btn ${state.contactsTab === 'offices' ? 'active' : ''}" data-contacts-tab="offices" role="tab" aria-selected="${state.contactsTab === 'offices'}">
              ${escapeHtml(t(state.lang, 'contactsTabOffices'))}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div id="contacts-mount"></div>
  `;

  const paintContactsTab = () => {
    const root = document.getElementById('contacts-mount');
    if (!root) return;

    if (state.contactsTab === 'helplines') {
      root.innerHTML = `
        <section class="section">
          <div class="container">
            <div class="filter-bar">
              <input
                type="search"
                id="helplines-search"
                class="form-input"
                value="${escapeHtml(state.helplinesQuery)}"
                placeholder="${escapeHtml(t(state.lang, 'helplinesSearchPlaceholder'))}"
              />
              <div class="filter-pills">
                <button type="button" class="filter-pill ${state.helplinesFilter === 'all' ? 'active' : ''}" data-hl-filter="all">
                  ${state.lang === 'te' ? 'అన్నీ' : 'All Helplines'}
                </button>
                <button type="button" class="filter-pill ${state.helplinesFilter === 'statewide' ? 'active' : ''}" data-hl-filter="statewide">
                  ${state.lang === 'te' ? 'రాష్ట్రవ్యాప్త 24×7' : 'Statewide 24×7'} <span class="filter-pill__count">${HELPLINES.length}</span>
                </button>
                <button type="button" class="filter-pill ${state.helplinesFilter === 'departments' ? 'active' : ''}" data-hl-filter="departments">
                  ${state.lang === 'te' ? '30 ప్రభుత్వ శాఖలు' : 'All 30 Departments'} <span class="filter-pill__count">${DEPARTMENTS.length}</span>
                </button>
              </div>
            </div>
            <div id="helplines-mount"></div>
          </div>
        </section>
      `;

      const paintHelplines = () => {
        const q = state.helplinesQuery.trim().toLowerCase();
        const mount = document.getElementById('helplines-mount');
        if (!mount) return;

        const showStatewide = state.helplinesFilter === 'all' || state.helplinesFilter === 'statewide';
        const showDepts = state.helplinesFilter === 'all' || state.helplinesFilter === 'departments';

        const matchedStatewide = showStatewide
          ? HELPLINES.filter(h => !q || `${h.num} ${h.name.en} ${h.name.te} ${h.desc.en} ${h.desc.te}`.toLowerCase().includes(q))
          : [];

        const matchedDepts = showDepts
          ? DEPARTMENTS.filter(d => !q || `${d.num} ${d.name.en} ${d.name.te} ${d.helpline} ${d.portal || ''} ${d.services.en.join(' ')}`.toLowerCase().includes(q))
          : [];

        const blocks = [];

        if (matchedStatewide.length) {
          blocks.push(`
            <div class="helplines-block">
              <h2 class="section-title" style="margin-bottom:16px;">${escapeHtml(t(state.lang, 'helplinesHeading'))}</h2>
              <div class="helplines-grid">
                ${matchedStatewide.map(h => {
                  const telHref = cleanPhoneHref(h.num);
                  return `
                    <a ${telHref ? `href="${telHref}"` : ''} class="helpline-card">
                      <div class="helpline-card__top">
                        <span class="helpline-card__num">${escapeHtml(h.num)}</span>
                        <span class="helpline-card__call" aria-hidden="true">${icon('phone')}</span>
                      </div>
                      <div class="helpline-card__name">${escapeHtml(pick(h.name, state.lang))}</div>
                      <div class="helpline-card__desc">${escapeHtml(pick(h.desc, state.lang))}</div>
                    </a>
                  `;
                }).join('')}
              </div>
            </div>
          `);
        }

        if (matchedDepts.length) {
          blocks.push(`
            <div class="helplines-block" style="${matchedStatewide.length ? 'margin-top:44px;' : ''}">
              <h2 class="section-title" style="margin-bottom:6px;">${escapeHtml(t(state.lang, 'deptHelplinesHeading'))}</h2>
              <p class="section-subtitle" style="margin-bottom:18px;">${escapeHtml(t(state.lang, 'deptHelplinesSub'))}</p>
              <div class="dept-helplines-grid">
                ${matchedDepts.map(d => {
                  const chips = parseDepartmentHelplineChips(d.helpline);
                  return `
                    <article class="dept-helpline-card">
                      <div class="dept-helpline-card__head">
                        <span class="dept-helpline-card__num">${escapeHtml(d.num)}</span>
                        <h3 class="dept-helpline-card__title">
                          <a href="#/department/${d.id}">${escapeHtml(pick(d.name, state.lang))}</a>
                        </h3>
                      </div>
                      <div class="dept-helpline-card__nums">
                        ${chips.map(ch => ch.href
                          ? `<a href="${ch.href}" class="dept-phone-pill">${icon('phone')} <span>${escapeHtml(ch.text)}</span></a>`
                          : `<span class="dept-phone-pill dept-phone-pill--text">${icon('phone')} <span>${escapeHtml(ch.text)}</span></span>`
                        ).join('')}
                      </div>
                      ${d.portal ? `
                        <div class="dept-helpline-card__foot">
                          <a href="${d.portal}" target="_blank" rel="noopener noreferrer" class="dept-helpline-card__portal">
                            <span>${escapeHtml(extractDomain(d.portal) || 'Official Portal')}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      ` : ''}
                    </article>
                  `;
                }).join('')}
              </div>
            </div>
          `);
        }

        mount.innerHTML = blocks.length
          ? blocks.join('')
          : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
      };

      document.getElementById('helplines-search')?.addEventListener('input', e => {
        state.helplinesQuery = e.target.value;
        paintHelplines();
      });

      root.querySelectorAll('[data-hl-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.helplinesFilter = btn.dataset.hlFilter;
          root.querySelectorAll('[data-hl-filter]').forEach(b => b.classList.toggle('active', b === btn));
          paintHelplines();
        });
      });

      paintHelplines();
    } else {
      root.innerHTML = `
        <section class="section">
          <div class="container">
            <div id="centres-nearest-mount">
              ${renderNearestHubMarkup()}
            </div>

            <h2 class="section-title" style="margin:8px 0 14px;">${escapeHtml(t(state.lang, 'districtsHeading'))}</h2>
            <div class="filter-bar">
              <input
                type="search"
                id="district-search"
                class="form-input"
                value="${escapeHtml(state.districtQuery)}"
                placeholder="${escapeHtml(t(state.lang, 'districtSearchPlaceholder'))}"
              />
              <div class="filter-pills">
                ${Object.entries(REGION_LABELS).map(([key, label]) => `
                  <button type="button" class="filter-pill ${state.districtRegion === key ? 'active' : ''}" data-region="${key}">
                    ${escapeHtml(pick(label, state.lang))}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="districts-grid" id="districts-grid"></div>

            <h2 class="section-title" style="margin:48px 0 16px;">${escapeHtml(t(state.lang, 'ghmcHeading'))}</h2>
            <div class="districts-grid" id="ghmc-grid"></div>
          </div>
        </section>
      `;

      const remountHub = () => {
        const mount = document.getElementById('centres-nearest-mount');
        if (mount) {
          mount.innerHTML = renderNearestHubMarkup();
          bindLocationControls(remountHub);
          enhanceSelectDropdowns(mount);
        }
      };
      bindLocationControls(remountHub);
      enhanceSelectDropdowns(root);

      const paintLists = () => {
        const q = state.districtQuery.trim().toLowerCase();
        const filteredDists = DISTRICTS.filter(d => {
          const regionMatch = state.districtRegion === 'all' || d.region === state.districtRegion;
          const textMatch = !q || d.name.toLowerCase().includes(q) || d.hq.toLowerCase().includes(q) || d.address.toLowerCase().includes(q) || d.pincode.includes(q) || d.te.includes(state.districtQuery.trim());
          return regionMatch && textMatch;
        });

        const dGrid = document.getElementById('districts-grid');
        dGrid.innerHTML = filteredDists.length
          ? filteredDists.map(d => `
              <article class="district-card">
                <div class="district-card__top">
                  <h3 class="district-card__name">${state.lang === 'te' ? `${escapeHtml(d.te)} (${escapeHtml(d.name)})` : `${escapeHtml(d.name)} · ${escapeHtml(d.te)}`}</h3>
                  <span class="district-card__region">${escapeHtml(pick(REGION_LABELS[d.region], state.lang))}</span>
                </div>
                <ul class="district-meta">
                  <li><strong>${escapeHtml(t(state.lang, 'addressLabel'))}:</strong> ${escapeHtml(d.address)} (${escapeHtml(d.pincode)})</li>
                  <li><strong>${escapeHtml(t(state.lang, 'discomLabel'))}:</strong> ${escapeHtml(d.discom)} (1912)</li>
                  <li><strong>${escapeHtml(t(state.lang, 'prajaVaniLabel'))}:</strong> ${escapeHtml(t(state.lang, 'prajaVaniVal'))}</li>
                </ul>
                <div class="district-card__actions">
                  <a href="https://www.google.com/maps/dir/?api=1&destination=${d.lat},${d.lng}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">${icon('mapPin')} Maps ↗</a>
                  <a href="${d.url}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">${escapeHtml(t(state.lang, 'visitCollectorate'))}</a>
                </div>
              </article>
            `).join('')
          : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;

        const filteredGhmc = GHMC_CIRCLES.filter(c =>
          !q || `${c.circle} ${c.zone} ${c.areas} ${c.address}`.toLowerCase().includes(q)
        );
        const gGrid = document.getElementById('ghmc-grid');
        gGrid.innerHTML = filteredGhmc.length
          ? filteredGhmc.map(c => `
              <article class="district-card">
                <div class="district-card__top">
                  <h3 class="district-card__name">${escapeHtml(c.circle)}</h3>
                  <span class="district-card__region">${escapeHtml(c.zone)} Zone</span>
                </div>
                <ul class="district-meta">
                  <li><strong>${escapeHtml(t(state.lang, 'addressLabel'))}:</strong> ${escapeHtml(c.address)}</li>
                  <li><strong>${state.lang === 'te' ? 'ప్రాంతాలు' : 'Areas'}:</strong> ${escapeHtml(c.areas)}</li>
                </ul>
                <div class="district-card__actions">
                  <a href="https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">${icon('mapPin')} ${escapeHtml(t(state.lang, 'openDirections'))}</a>
                </div>
              </article>
            `).join('')
          : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;
      };

      document.getElementById('district-search')?.addEventListener('input', e => {
        state.districtQuery = e.target.value;
        paintLists();
      });

      root.querySelectorAll('[data-region]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.districtRegion = btn.dataset.region;
          root.querySelectorAll('[data-region]').forEach(b => b.classList.toggle('active', b === btn));
          paintLists();
        });
      });

      paintLists();
    }
  };

  mainEl.querySelectorAll('[data-contacts-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.contactsTab = btn.dataset.contactsTab;
      mainEl.querySelectorAll('[data-contacts-tab]').forEach(b => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      paintContactsTab();
    });
  });

  paintContactsTab();
}

// =========================================================================
// View 9: Ask TCI Q&A Page + Floating Drawer
// =========================================================================
function ensureWelcomeMessage() {
  if (state.qaMessages.length === 0) {
    const welcome = answerCitizenQuestion('', state.lang);
    state.qaMessages.push({ sender: 'bot', ...welcome });
  }
}

function renderMessageHTML(msg) {
  return `
    <div class="qa-msg qa-msg--${msg.sender}">
      <div>${escapeHtml(msg.text)}</div>
      ${msg.links && msg.links.length ? `
        <div class="qa-msg__links">
          ${msg.links.map(l => l.external
            ? `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="qa-msg__link">${escapeHtml(l.label)} ↗</a>`
            : `<a href="${l.href}" class="qa-msg__link">${escapeHtml(l.label)} →</a>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function handleAskSubmit(question) {
  const trimmed = (question || '').trim();
  if (!trimmed) return;
  state.qaMessages.push({ sender: 'user', text: trimmed });
  const reply = answerCitizenQuestion(trimmed, state.lang);
  state.qaMessages.push({ sender: 'bot', ...reply });
  renderDrawerQA();
  if (window.location.hash.startsWith('#/ask')) {
    renderAskPage();
  }
}

function renderDrawerQA() {
  ensureWelcomeMessage();
  const box = document.getElementById('qa-drawer-messages');
  const sugg = document.getElementById('qa-drawer-suggestions');
  if (!box || !sugg) return;

  box.innerHTML = state.qaMessages.map(renderMessageHTML).join('');
  box.scrollTop = box.scrollHeight;

  const samples = SAMPLE_QUESTIONS[state.lang] || SAMPLE_QUESTIONS.en;
  sugg.innerHTML = samples.map(q => `<button type="button" class="qa-sugg-btn">${escapeHtml(q)}</button>`).join('');
  sugg.querySelectorAll('.qa-sugg-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAskSubmit(btn.textContent));
  });
}

function renderAskPage() {
  updateActiveNav('ask');
  ensureWelcomeMessage();
  const samples = SAMPLE_QUESTIONS[state.lang] || SAMPLE_QUESTIONS.en;

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--buddha">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'navAsk'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'askTciTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'askTciSubtitle'))}</p>
      </div>
    </div>

    <div class="container">
      <div class="qa-full-box">
        <div class="qa-full-messages" id="qa-full-messages" role="log" aria-live="polite">
          ${state.qaMessages.map(renderMessageHTML).join('')}
        </div>
        <div class="qa-drawer__suggestions" style="flex-wrap:wrap;padding:12px 16px;">
          ${samples.map(q => `<button type="button" class="qa-sugg-btn">${escapeHtml(q)}</button>`).join('')}
        </div>
        <form class="qa-drawer__form" id="qa-full-form" style="padding:14px 16px;">
          <label for="qa-full-input" class="sr-only">${escapeHtml(t(state.lang, 'askPlaceholder'))}</label>
          <input type="text" id="qa-full-input" class="qa-drawer__input" placeholder="${escapeHtml(t(state.lang, 'askPlaceholder'))}" autocomplete="off" />
          <button type="submit" class="btn btn--primary">${escapeHtml(t(state.lang, 'send'))}</button>
        </form>
      </div>
    </div>
  `;

  const msgsEl = document.getElementById('qa-full-messages');
  msgsEl.scrollTop = msgsEl.scrollHeight;

  document.getElementById('qa-full-form').addEventListener('submit', e => {
    e.preventDefault();
    const inp = document.getElementById('qa-full-input');
    handleAskSubmit(inp.value);
    inp.value = '';
  });

  mainEl.querySelectorAll('.qa-sugg-btn').forEach(btn => {
    btn.addEventListener('click', () => handleAskSubmit(btn.textContent));
  });
}

function openAskWithQuery(q) {
  handleAskSubmit(q);
  window.location.hash = '#/ask';
}

// =========================================================================
// View 10: Authenticated Laws, G.O.s & Official Sources Registry (#/sources)
// =========================================================================
function renderSourcesRegistry() {
  updateActiveNav('sources');

  // Compile unique Acts & G.O.s directly from all active guides
  const activeGuideIds = [...new Set(CATEGORIES.flatMap(c => c.subcategories.flatMap(s => s.guides)))];
  const actMap = new Map();
  for (const gid of activeGuideIds) {
    const g = GUIDES.find(item => item.id === gid);
    const srcs = GUIDE_SOURCES[gid] || [];
    for (const s of srcs) {
      if (s.type === 'act') {
        const key = `${s.title.en}|${s.url}`;
        if (!actMap.has(key)) {
          actMap.set(key, { source: s, guides: [] });
        }
        if (g) actMap.get(key).guides.push(g);
      }
    }
  }
  const uniqueActs = [...actMap.values()];

  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--highcourt">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'sourcesRegistryLink'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'sourcesPageTitle'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'sourcesPageLead'))}</p>
        <div class="page-meta-row">
          <span class="verified-badge verified-badge--law">${icon('shieldCheck')} <span>${uniqueActs.length} ${escapeHtml(t(state.lang, 'actSourceFilter'))}</span></span>
          <span class="page-dept-tag">${activeGuideIds.length} ${escapeHtml(t(state.lang, 'statGuides'))}</span>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <input
            type="search"
            id="sources-search"
            class="form-input"
            value="${escapeHtml(state.sourcesQuery)}"
            placeholder="${escapeHtml(t(state.lang, 'sourcesSearchPlaceholder'))}"
          />
          <div class="filter-pills">
            <button type="button" class="filter-pill ${state.sourcesFilter === 'all' ? 'active' : ''}" data-src-filter="all">${escapeHtml(t(state.lang, 'allSourceTypes'))}</button>
            <button type="button" class="filter-pill ${state.sourcesFilter === 'act' ? 'active' : ''}" data-src-filter="act">${escapeHtml(t(state.lang, 'actSourceFilter'))} <span class="filter-pill__count">${uniqueActs.length}</span></button>
            <button type="button" class="filter-pill ${state.sourcesFilter === 'portals' ? 'active' : ''}" data-src-filter="portals">${escapeHtml(t(state.lang, 'portalSourceFilter'))}</button>
          </div>
        </div>
        <div class="sources-layout">
          <div id="sources-groups-mount" class="sources-main"></div>
          <aside class="sources-sidebar no-print" id="sources-jump-nav" aria-label="${escapeHtml(t(state.lang, 'jumpToSection'))}"></aside>
        </div>
      </div>
    </section>
  `;

  const paintSources = () => {
    const q = state.sourcesQuery.trim().toLowerCase();
    const mount = document.getElementById('sources-groups-mount');
    const jumpMount = document.getElementById('sources-jump-nav');
    const sections = [];
    const jumpItems = [];

    if (state.sourcesFilter === 'all' || state.sourcesFilter === 'act') {
      const matchedActs = uniqueActs.filter(({ source, guides }) => {
        if (!q) return true;
        const gText = guides.map(g => `${g.title.en} ${g.title.te}`).join(' ');
        const hay = `${source.title.en} ${source.title.te} ${source.citation?.en || ''} ${source.verify?.en || ''} ${source.url} ${gText}`.toLowerCase();
        return hay.includes(q);
      });

      if (matchedActs.length) {
        const secId = 'src-sec-acts';
        jumpItems.push({ id: secId, label: t(state.lang, 'actSourceFilter'), count: matchedActs.length });
        sections.push(`
          <div class="sources-group-block" id="${secId}">
            <h2 class="section-title" style="font-size:1.22rem;margin-bottom:10px;">${escapeHtml(t(state.lang, 'actSourceFilter'))} (${matchedActs.length})</h2>
            <div class="sources-clean-list">
              ${matchedActs.map(({ source, guides }) => `
                <article class="source-row">
                  <div class="source-row__head">
                    <a href="${source.url}" target="_blank" rel="noopener noreferrer" class="source-row__link">
                      <span>${escapeHtml(pick(source.title, state.lang))}</span>
                      <span class="source-row__ext" aria-hidden="true">↗</span>
                    </a>
                    <span class="verified-domain-tag verified-domain-tag--subtle">${escapeHtml(extractDomain(source.url))}</span>
                  </div>
                  ${source.citation ? `<div class="source-row__citation">${escapeHtml(pick(source.citation, state.lang))}</div>` : ''}
                  <p class="source-row__desc">${linkifyText(pick(source.verify, state.lang))}</p>
                  ${guides.length ? `
                    <div class="source-row__guides">
                      ${guides.slice(0, 4).map(g => `<a href="#/guide/${g.id}" class="directory-subpill">${escapeHtml(pick(g.title, state.lang).split(':')[0])}</a>`).join('')}
                      ${guides.length > 4 ? `<span class="source-item__more">+${guides.length - 4}</span>` : ''}
                    </div>
                  ` : ''}
                </article>
              `).join('')}
            </div>
          </div>
        `);
      }
    }

    if (state.sourcesFilter === 'all' || state.sourcesFilter === 'portals') {
      for (const group of OFFICIAL_SOURCE_GROUPS) {
        const items = group.items.filter(it => !q || `${it.name} ${it.url} ${it.scope}`.toLowerCase().includes(q));
        if (!items.length) continue;
        const secId = `src-sec-${group.id}`;
        jumpItems.push({ id: secId, label: pick(group.title, state.lang), count: items.length });
        sections.push(`
          <div class="sources-group-block" id="${secId}">
            <h2 class="section-title" style="font-size:1.22rem;margin-bottom:10px;">${escapeHtml(pick(group.title, state.lang))} (${items.length})</h2>
            <div class="sources-clean-list">
              ${items.map(it => `
                <article class="source-row">
                  <div class="source-row__head">
                    <a href="${it.url}" target="_blank" rel="noopener noreferrer" class="source-row__link">
                      <span>${escapeHtml(it.name)}</span>
                      <span class="source-row__ext" aria-hidden="true">↗</span>
                    </a>
                    <span class="verified-domain-tag verified-domain-tag--subtle">${escapeHtml(extractDomain(it.url))}</span>
                  </div>
                  <p class="source-row__desc">${linkifyText(it.scope)}</p>
                </article>
              `).join('')}
            </div>
          </div>
        `);
      }
    }

    mount.innerHTML = sections.length
      ? sections.join('')
      : `<p class="empty-state">${escapeHtml(t(state.lang, 'noResults'))}</p>`;

    if (jumpMount) {
      jumpMount.innerHTML = jumpItems.length > 1 ? `
        <nav class="sidebar-card sidebar-toc" aria-label="${escapeHtml(t(state.lang, 'jumpToSection'))}">
          <h3>${escapeHtml(t(state.lang, 'jumpToSection'))}</h3>
          <ul class="sidebar-toc-list">
            ${jumpItems.map((ji, idx) => `
              <li>
                <a href="#${ji.id}" class="sidebar-toc-link ${idx === 0 ? 'active' : ''}" data-src-jump="${ji.id}">
                  <span>${escapeHtml(ji.label)}</span>
                </a>
              </li>
            `).join('')}
          </ul>
        </nav>
      ` : '';

      jumpMount.querySelectorAll('[data-src-jump]').forEach(link => {
        link.addEventListener('click', e => {
          e.preventDefault();
          const target = document.getElementById(link.dataset.srcJump);
          if (target) {
            const top = target.getBoundingClientRect().top + window.scrollY - 92;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            jumpMount.querySelectorAll('[data-src-jump]').forEach(l => l.classList.toggle('active', l === link));
          }
        });
      });
    }
  };

  document.getElementById('sources-search').addEventListener('input', e => {
    state.sourcesQuery = e.target.value;
    paintSources();
  });

  mainEl.querySelectorAll('[data-src-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sourcesFilter = btn.dataset.srcFilter;
      mainEl.querySelectorAll('[data-src-filter]').forEach(b => b.classList.toggle('active', b === btn));
      paintSources();
    });
  });

  paintSources();
}

// =========================================================================
// View 11: About & Accessibility
// =========================================================================
function renderAbout() {
  updateActiveNav('');
  const isTe = state.lang === 'te';
  mainEl.innerHTML = `
    <div class="page-banner page-banner--landmark page-banner--ramappa">
      <div class="container">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t(state.lang, 'navHome'))}</a> › <span>${escapeHtml(t(state.lang, 'aboutLink'))}</span>
        </nav>
        <h1 class="page-title">${escapeHtml(t(state.lang, 'aboutLink'))}</h1>
        <p class="page-lead">${escapeHtml(t(state.lang, 'footerAbout'))}</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="guide-article" style="max-width:780px;">
          <h2>${isTe ? 'సిటిజన్స్ ఇన్ఫర్మేషన్ స్ఫూర్తి' : 'Inspired by Citizens Information Ireland'}</h2>
          <p>${isTe
            ? 'ప్రభుత్వ శాఖల సంక్లిష్ట నిర్మాణం కాకుండా, పౌరుల నిజ జీవిత అవసరాల ప్రకారం (గృహం & అద్దె, వ్యాపారం, పాఠశాలలు, ఆరోగ్యం, భూమి, కార్మిక హక్కులు, న్యాయం) సమాచారాన్ని స్పష్టంగా అందించడం మా లక్ష్యం—ప్రతి మార్గదర్శి అసలు చట్టం లేదా ప్రభుత్వ ఉత్తర్వు (G.O.) మరియు అధికారిక పోర్టల్ ఆధారంతో రూపొందించబడింది.'
            : 'Following the Citizens Information Ireland model, we organize public information around real citizen life areas—housing, renting, RWAs, schools, business registration, healthcare, labour, land, and justice—while grounding every single page in its original Act or Government Order and linking directly to authenticated government portals.'}</p>

          <h2 style="margin-top:26px;">${isTe ? 'యాక్సెసిబిలిటీ & గోప్యత' : 'Accessibility & Privacy'}</h2>
          <ul class="rules-list">
            <li>${isTe ? 'WCAG 2.1 AA ప్రమాణాలు, స్పష్టమైన ఫాంట్లు మరియు పూర్తి కీబోర్డ్ నావిగేషన్.' : 'High-contrast editorial typography, WCAG 2.1 AA compliance, responsive mobile ergonomics, and full keyboard navigation.'}</li>
            <li>${isTe ? 'మీ లొకేషన్, అర్హత వివరాలు మరియు చెక్‌లిస్ట్‌లు మీ బ్రౌజర్‌లోనే ఉంటాయి—ఏ సర్వర్‌కూ పంపబడవు.' : 'Your location, eligibility profile, and checklist ticks stay privately inside your browser—nothing is sent to external servers.'}</li>
          </ul>

          <h2 style="margin-top:26px;">${isTe ? 'తెలంగాణ ప్రముఖ ప్రదేశాల ఫోటో క్రెడిట్స్ (Wikimedia Commons)' : 'Telangana Landmark Photography Credits (Wikimedia Commons)'}</h2>
          <ul class="rules-list">
            <li><strong>Tank Bund &amp; Telangana State Secretariat</strong> — Kavali Chandrakanth KCK (<a href="https://commons.wikimedia.org/wiki/File:Dr_B_R_Ambedkar_Telangana_State_Secretariat_at_Hussain_Sagar_Lake_in_Sunset_(29301).jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>)</li>
            <li><strong>Durgam Cheruvu Cable Bridge</strong> — iMahesh (<a href="https://commons.wikimedia.org/wiki/File:Long_Exposure_of_Cable_bridge_on_Durgam_Cheruvu.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>)</li>
            <li><strong>Nagarjuna Sagar Dam</strong> — Rajib Ghosh (<a href="https://commons.wikimedia.org/wiki/File:Nagarjun_Sagar_Crest_Gates_(4998082676).jpg" target="_blank" rel="noopener noreferrer">CC BY 2.0 ↗</a>)</li>
            <li><strong>Buddha Statue at Hussain Sagar</strong> — Kavali Chandrakanth KCK (<a href="https://commons.wikimedia.org/wiki/File:Budhha_Statue_at_Hussain_Sagar_Lake_Hyderabad.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>)</li>
            <li><strong>Charminar, Hyderabad</strong> — Kavali Chandrakanth KCK (<a href="https://commons.wikimedia.org/wiki/File:Charminar_at_Hyderabad_Telangana_India.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>)</li>
            <li><strong>High Court of Telangana</strong> — Kavali Chandrakanth KCK (<a href="https://commons.wikimedia.org/wiki/File:High_Court_Of_Telangana_State.jpg" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 ↗</a>)</li>
            <li><strong>Ramappa Temple (UNESCO World Heritage), Palampet</strong> — Ms Sarah Welch (<a href="https://commons.wikimedia.org/wiki/File:13th_century_Ramappa_temple_and_monuments,_Palampet_Telangana_-_02.jpg" target="_blank" rel="noopener noreferrer">CC0 ↗</a>)</li>
          </ul>

          <div class="callout" style="margin-top:22px;">
            ${escapeHtml(t(state.lang, 'footerDisclaimer'))}
          </div>
        </div>
      </div>
    </section>
  `;
}

// =========================================================================
// Router & Bootstrap
// =========================================================================
function renderRoute() {
  if (scrollSpyCleanup) {
    scrollSpyCleanup();
    scrollSpyCleanup = null;
  }

  const hash = window.location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const route = parts[0] || '';
  const param = parts[1] || '';
  const subParam = parts[2] || '';

  document.getElementById('primary-nav')?.classList.remove('open');
  document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'false');

  switch (route) {
    case '':
      renderHome();
      break;
    case 'departments':
      renderBrowseDirectory('departments');
      break;
    case 'department':
      renderDepartmentDetail(param);
      break;
    case 'opportunities':
      renderOpportunities();
      break;
    case 'contacts':
    case 'helplines':
      renderContacts('helplines');
      break;
    case 'categories':
      renderBrowseDirectory('topics');
      break;
    case 'category':
      if (subParam) {
        renderSubcategory(param, subParam);
      } else {
        renderCategory(param);
      }
      break;
    case 'guide':
      renderGuide(param);
      break;
    case 'my-situation':
      renderLifeEvents('stages', param);
      break;
    case 'eligibility':
      renderLifeEvents('qualify');
      break;
    case 'checklists': {
      const targetCl = CHECKLISTS.find(c => c.id === param);
      if (targetCl && targetCl.guideId) {
        renderGuide(targetCl.guideId);
      } else {
        renderBrowseDirectory('departments');
      }
      break;
    }
    case 'centres':
      renderContacts('offices');
      break;
    case 'ask':
      if (isFeatureEnabled('askTci')) {
        renderAskPage();
      } else {
        renderHome();
      }
      break;
    case 'sources':
      renderSourcesRegistry();
      break;
    case 'about':
      renderAbout();
      break;
    default:
      renderHome();
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function init() {
  document.documentElement.removeAttribute('data-theme');
  localStorage.removeItem('tci_theme');

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('primary-nav');
  menuBtn?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  applyFeatureFlags();

  if (isFeatureEnabled('askTci')) {
    const fab = document.getElementById('qa-fab');
    const drawer = document.getElementById('qa-drawer');
    const closeBtn = document.getElementById('qa-close-btn');
    const expandLink = document.getElementById('qa-expand-link');
    const drawerForm = document.getElementById('qa-drawer-form');
    const drawerInput = document.getElementById('qa-drawer-input');

    const toggleDrawer = force => {
      const show = typeof force === 'boolean' ? force : drawer.hidden;
      drawer.hidden = !show;
      fab.setAttribute('aria-expanded', String(show));
      if (show) {
        renderDrawerQA();
        drawerInput.focus();
      }
    };

    fab?.addEventListener('click', () => toggleDrawer());
    closeBtn?.addEventListener('click', () => toggleDrawer(false));
    expandLink?.addEventListener('click', () => toggleDrawer(false));

    drawerForm?.addEventListener('submit', e => {
      e.preventDefault();
      handleAskSubmit(drawerInput.value);
      drawerInput.value = '';
    });

    renderDrawerQA();
  }

  initGlobalSearchModal();
  applyStaticTranslations();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();

  // Check geolocation permission silently — if already granted, populate nearest office automatically
  checkLocationPermission().then(perm => {
    state.locationPermission = perm;
    if (perm === 'granted' && (!state.userLocation || state.userLocation.mode === 'gps')) {
      detectBrowserLocation()
        .then(loc => {
          state.userLocation = loc;
          if (window.location.hash.startsWith('#/guide/')) {
            const mount = document.getElementById('guide-nearest-mount');
            const card = mount?.querySelector('[data-office-type]');
            if (mount && card) {
              const ot = card.dataset.officeType || 'praja-palana';
              const refresh = () => {
                mount.innerHTML = renderSidebarWhereToApply(ot);
                bindSidebarOfficeControls(ot, refresh);
              };
              refresh();
            }
          }
        })
        .catch(() => {});
    }
  });
}

init();
