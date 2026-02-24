// ============================================================
// Iran Protest Victims Documentation Project
// js/main.js — Application logic
// ============================================================

// --- State ---------------------------------------------------
let allVictims   = [];
let currentLang  = 'en';
let filteredCount = 0;

// --- Translations --------------------------------------------
const T = {
  en: {
    subtitle:         'Documenting lives lost to government violence — January 2026',
    statKilled:       'Total Killed',
    statYear:         'Killed in 2026',
    statInjured:      'Injured',
    statTotal:        'Total Documented',
    filterAll:        'All',
    filterKilled:     'Killed',
    filterInjured:    'Injured',
    allYears:         'All Years',
    allCities:        'All Cities',
    sortNewest:       'Newest First',
    sortOldest:       'Oldest First',
    sortNameAZ:       'Name A–Z',
    sortYoungest:     'Youngest First',
    resultsCount:     n => `${n} person${n !== 1 ? 's' : ''} found`,
    noResults:        'No results found.',
    aboutTitle:       'About This Project',
    aboutText:        'This project documents individuals killed and injured during protests in Iran in January 2026. Our goal is to preserve their memory, honour their lives, and create a permanent record for accountability. All information is sourced from verified reports, journalists, and human rights organisations.',
    contributeTitle:  'How to Add a Person',
    contributeText:   'Open data/victims.js and copy the template at the top of the file. Fill in the fields and add at least one verifiable source URL. Set photo to an image path inside the images/ folder, or leave it as null.',
    footerText:       'Maintained by volunteers. Information may be incomplete.',
    lastUpdatedLabel: 'Last updated:',
    langLabel:        'فارسی',
    age:              'Age',
    city:             'City',
    date:             'Date',
    status:           'Status',
    killed:           'Killed',
    injured:          'Injured',
    causeOfDeath:     'Cause of Death',
    description:      'Details',
    sources:          'Sources',
    unknown:          'Unknown',
    noSource:         'No sources listed.',
    male:             'Male',
    female:           'Female',
    closeModal:       'Close',
  },
  fa: {
    subtitle:         'مستندسازی جان‌باختگان خشونت دولتی — دی‌ماه ۱۴۰۴',
    statKilled:       'کل کشته‌شدگان',
    statYear:         'کشته‌شده در ۲۰۲۶',
    statInjured:      'مجروحین',
    statTotal:        'کل مستندشده',
    filterAll:        'همه',
    filterKilled:     'کشته‌شدگان',
    filterInjured:    'مجروحین',
    allYears:         'همه سال‌ها',
    allCities:        'همه شهرها',
    sortNewest:       'جدیدترین',
    sortOldest:       'قدیمی‌ترین',
    sortNameAZ:       'نام الفبایی',
    sortYoungest:     'جوان‌ترین',
    resultsCount:     n => `${n} نفر یافت شد`,
    noResults:        'نتیجه‌ای یافت نشد.',
    aboutTitle:       'درباره این پروژه',
    aboutText:        'این پروژه افراد کشته‌شده و مجروح در اعتراضات ایران در دی‌ماه ۱۴۰۴ را مستند می‌کند. هدف ما حفظ یاد آن‌ها و ایجاد سابقه‌ای دائمی برای پاسخ‌گویی است.',
    contributeTitle:  'چطور یک نفر اضافه کنیم',
    contributeText:   'فایل data/victims.js را باز کرده و الگوی موجود در بالای فایل را کپی کنید. فیلدها را پر کرده و حداقل یک آدرس منبع قابل‌تأیید اضافه کنید.',
    footerText:       'نگهداری‌شده توسط داوطلبان. اطلاعات ممکن است ناقص باشد.',
    lastUpdatedLabel: 'آخرین به‌روزرسانی:',
    langLabel:        'English',
    age:              'سن',
    city:             'شهر',
    date:             'تاریخ',
    status:           'وضعیت',
    killed:           'کشته‌شده',
    injured:          'مجروح',
    causeOfDeath:     'علت فوت / مجروحیت',
    description:      'جزئیات',
    sources:          'منابع',
    unknown:          'نامشخص',
    noSource:         'منبعی ثبت نشده.',
    male:             'مرد',
    female:           'زن',
    closeModal:       'بستن',
  },
};

// --- Init ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  if (typeof VICTIMS_DATA === 'undefined') {
    document.getElementById('victimsGrid').innerHTML =
      '<p style="color:var(--red);padding:2rem">Error: victims data not loaded.</p>';
    return;
  }

  allVictims = VICTIMS_DATA.victims || [];

  // Last updated
  const lu = document.getElementById('lastUpdated');
  if (lu && VICTIMS_DATA.meta && VICTIMS_DATA.meta.lastUpdated) {
    lu.textContent = VICTIMS_DATA.meta.lastUpdated;
  }

  // Wire up UI events
  document.getElementById('langToggle').addEventListener('click', toggleLanguage);
  document.getElementById('searchInput').addEventListener('input', applyFilters);
  document.getElementById('filterStatus').addEventListener('change', applyFilters);
  document.getElementById('filterYear').addEventListener('change', applyFilters);
  document.getElementById('filterCity').addEventListener('change', applyFilters);
  document.getElementById('sortBy').addEventListener('change', applyFilters);
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', onOverlayClick);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  populateFilters();
  animateStats();
  applyFilters();

  // Deep-link via URL hash
  if (window.location.hash) {
    const id = window.location.hash.slice(1);
    const v  = allVictims.find(v => v.id === id);
    if (v) openModal(v);
  }
});

// --- Populate filter dropdowns -------------------------------
function populateFilters() {
  const t = T[currentLang];

  // Years
  const years     = [...new Set(allVictims.map(v => v.year).filter(Boolean))].sort((a,b) => b - a);
  const yearSel   = document.getElementById('filterYear');
  const prevYear  = yearSel.value;
  yearSel.innerHTML = `<option value="all">${t.allYears}</option>`;
  years.forEach(y => {
    const o = document.createElement('option');
    o.value       = y;
    o.textContent = y;
    if (String(y) === prevYear) o.selected = true;
    yearSel.appendChild(o);
  });

  // Cities (show localized name if available)
  const cityMap   = {};
  allVictims.forEach(v => {
    if (v.city) cityMap[v.city] = v.cityFA || v.city;
  });
  const cities    = Object.keys(cityMap).sort();
  const citySel   = document.getElementById('filterCity');
  const prevCity  = citySel.value;
  citySel.innerHTML = `<option value="all">${t.allCities}</option>`;
  cities.forEach(c => {
    const o = document.createElement('option');
    o.value       = c;
    o.textContent = currentLang === 'fa' ? cityMap[c] : c;
    if (c === prevCity) o.selected = true;
    citySel.appendChild(o);
  });
}

// --- Animate stats counters ----------------------------------
function animateStats() {
  const killed       = allVictims.filter(v => v.status === 'killed').length;
  const killedInYear = allVictims.filter(v => v.status === 'killed' && v.year === 2026).length;
  const injured      = allVictims.filter(v => v.status === 'injured').length;
  const total        = allVictims.length;

  counter('statKilled',  killed);
  counter('statYear',    killedInYear);
  counter('statInjured', injured);
  counter('statTotal',   total);
}

function counter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  if (target === 0) { el.textContent = '0'; return; }
  const duration = 1400;
  const start    = performance.now();
  (function tick(now) {
    const p   = Math.min((now - start) / duration, 1);
    const val = Math.round((1 - Math.pow(1 - p, 3)) * target); // ease-out cubic
    el.textContent = val;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  })(performance.now());
}

// --- Filter & search -----------------------------------------
function applyFilters() {
  const search = document.getElementById('searchInput').value.toLowerCase().trim();
  const status = document.getElementById('filterStatus').value;
  const year   = document.getElementById('filterYear').value;
  const city   = document.getElementById('filterCity').value;
  const sort   = document.getElementById('sortBy').value;

  let list = allVictims.filter(v => {
    if (status !== 'all' && v.status !== status) return false;
    if (year   !== 'all' && v.year !== Number(year)) return false;
    if (city   !== 'all' && v.city !== city) return false;
    if (search) {
      const hay = [v.name, v.nameFA, v.city, v.cityFA, v.description, v.descriptionFA]
        .map(s => (s || '').toLowerCase()).join(' ');
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  // Sort
  list.sort((a, b) => {
    switch (sort) {
      case 'date-asc':    return new Date(a.date||0)  - new Date(b.date||0);
      case 'date-desc':   return new Date(b.date||0)  - new Date(a.date||0);
      case 'name-asc':    return (a.name||'').localeCompare(b.name||'');
      case 'age-asc':     return (a.age ?? 999)       - (b.age ?? 999);
      default:            return new Date(b.date||0)  - new Date(a.date||0);
    }
  });

  renderGrid(list);

  filteredCount = list.length;
  const countEl = document.getElementById('resultsCount');
  if (countEl) countEl.textContent = T[currentLang].resultsCount(filteredCount);
}

// --- Render grid ---------------------------------------------
function renderGrid(victims) {
  const grid  = document.getElementById('victimsGrid');
  const empty = document.getElementById('emptyState');

  if (victims.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  grid.innerHTML = victims.map(cardHTML).join('');

  // Attach click handlers
  grid.querySelectorAll('.victim-card').forEach(el => {
    const v = allVictims.find(v => v.id === el.dataset.id);
    if (!v) return;
    el.addEventListener('click', () => openModal(v));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(v); }
    });
  });
}

// --- Build card HTML -----------------------------------------
function cardHTML(v) {
  const t       = T[currentLang];
  const name    = localName(v);
  const city    = localCity(v) || t.unknown;
  const isKill  = v.status === 'killed';
  const badge   = isKill ? t.killed : t.injured;
  const dateStr = fmtDate(v.date);

  const visual  = v.photo
    ? `<img src="${v.photo}" alt="${esc(name)}" class="card-photo" loading="lazy">`
    : `<div class="card-avatar" style="background:${hashColor(v.id)}">${initials(name)}</div>`;

  return `
    <article class="victim-card victim-card--${v.status}" data-id="${esc(v.id)}"
             tabindex="0" role="listitem" aria-label="${esc(name)}">
      <div class="card-visual">
        ${visual}
        <span class="status-badge badge--${v.status}">${badge}</span>
      </div>
      <div class="card-body">
        <h3 class="card-name">${esc(name)}</h3>
        <div class="card-meta">
          <span class="card-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <circle cx="12" cy="11" r="3"/>
            </svg>
            ${esc(city)}
          </span>
          ${v.age != null ? `
          <span class="card-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="7" r="4"/>
              <path d="M5.5 20h13a2.5 2.5 0 000-5h-13a2.5 2.5 0 000 5z"/>
            </svg>
            ${v.age}
          </span>` : ''}
          ${dateStr ? `
          <span class="card-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            ${dateStr}
          </span>` : ''}
        </div>
      </div>
    </article>`;
}

// --- Open profile modal --------------------------------------
function openModal(v) {
  const t        = T[currentLang];
  const name     = localName(v);
  const nameAlt  = currentLang === 'fa' ? v.name : v.nameFA;
  const city     = localCity(v) || t.unknown;
  const cause    = (currentLang === 'fa' && v.causeOfDeathFA) ? v.causeOfDeathFA : (v.causeOfDeath || '');
  const desc     = (currentLang === 'fa' && v.descriptionFA)  ? v.descriptionFA  : (v.description  || '');
  const isKill   = v.status === 'killed';
  const badge    = isKill ? t.killed : t.injured;
  const dateStr  = fmtDate(v.date);

  const visual   = v.photo
    ? `<img src="${v.photo}" alt="${esc(name)}" class="modal-photo">`
    : `<div class="modal-avatar" style="background:${hashColor(v.id)}">${initials(name)}</div>`;

  const sources = (v.sources && v.sources.length)
    ? v.sources.map(s => `
        <li>
          <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="source-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            ${esc(s.title || s.url)}
          </a>
        </li>`).join('')
    : `<li class="source-empty">${t.noSource}</li>`;

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-header">
      <div class="modal-visual">${visual}</div>
      <div class="modal-title">
        <h2 class="modal-name" id="modalName">${esc(name)}</h2>
        ${nameAlt ? `<p class="modal-name-alt">${esc(nameAlt)}</p>` : ''}
        <span class="modal-badge modal-badge--${v.status}">${badge}</span>
      </div>
    </div>

    <div class="modal-meta">
      <div class="meta-item">
        <span class="meta-label">${t.age}</span>
        <span class="meta-value">${v.age != null ? v.age : t.unknown}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">${t.city}</span>
        <span class="meta-value">${esc(city)}</span>
      </div>
      ${dateStr ? `
      <div class="meta-item">
        <span class="meta-label">${t.date}</span>
        <span class="meta-value">${dateStr}</span>
      </div>` : ''}
      ${v.gender ? `
      <div class="meta-item">
        <span class="meta-label">${t.status}</span>
        <span class="meta-value">${v.gender === 'male' ? t.male : v.gender === 'female' ? t.female : v.gender}</span>
      </div>` : ''}
    </div>

    ${cause ? `
    <div class="modal-section">
      <h3 class="section-title">${t.causeOfDeath}</h3>
      <p>${esc(cause)}</p>
    </div>` : ''}

    ${desc ? `
    <div class="modal-section">
      <h3 class="section-title">${t.description}</h3>
      <p>${esc(desc)}</p>
    </div>` : ''}

    <div class="modal-section">
      <h3 class="section-title">${t.sources}</h3>
      <ul class="sources-list">${sources}</ul>
    </div>`;

  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.getElementById('modal').focus();
  history.pushState(null, '', `#${v.id}`);
}

// --- Close modal ---------------------------------------------
function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
  document.body.classList.remove('modal-open');
  history.pushState(null, '', window.location.pathname + window.location.search);
}

function onOverlayClick(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

// --- Language toggle -----------------------------------------
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'fa' : 'en';
  const html  = document.documentElement;
  const t     = T[currentLang];

  html.setAttribute('lang', currentLang);
  html.setAttribute('dir',  currentLang === 'fa' ? 'rtl' : 'ltr');
  document.getElementById('langLabel').textContent = t.langLabel;

  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] && typeof t[key] === 'string') el.textContent = t[key];
  });

  // Search placeholder
  const inp = document.getElementById('searchInput');
  inp.placeholder = currentLang === 'fa'
    ? 'جستجو بر اساس نام یا شهر...'
    : 'Search by name or city...';
  inp.setAttribute('dir', currentLang === 'fa' ? 'rtl' : 'ltr');

  // Dropdown option labels
  const setOpt = (id, opts) => {
    const sel = document.getElementById(id);
    opts.forEach((txt, i) => { if (sel.options[i]) sel.options[i].textContent = txt; });
  };
  setOpt('filterStatus', [t.filterAll, t.filterKilled, t.filterInjured]);
  setOpt('sortBy',       [t.sortNewest, t.sortOldest, t.sortNameAZ, t.sortYoungest]);

  populateFilters();
  applyFilters();
}

// --- Helpers -------------------------------------------------
function localName(v) {
  return (currentLang === 'fa' && v.nameFA) ? v.nameFA : (v.name || '?');
}
function localCity(v) {
  return (currentLang === 'fa' && v.cityFA) ? v.cityFA : v.city;
}

function fmtDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  if (isNaN(d)) return dateStr;
  const locale = currentLang === 'fa' ? 'fa-IR' : 'en-US';
  return d.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

function initials(name) {
  if (!name) return '?';
  const w = name.trim().split(/\s+/);
  if (w.length === 1) return name.substring(0, 2).toUpperCase();
  return (w[0][0] + w[w.length - 1][0]).toUpperCase();
}

function hashColor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return `hsl(${Math.abs(h) % 360}, 38%, 32%)`;
}

// Minimal HTML escaping to prevent XSS when rendering user data
function esc(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
