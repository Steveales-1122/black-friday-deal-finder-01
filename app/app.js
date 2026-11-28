// DealHawk app: state, events and routing. One job: wire the page together —
// read the filter state from the URL, render the list or a deal detail, and keep
// every control (search, category, store, discount, verdict, sort) working.
// Data lives in deals.js, math in filters.js, markup in render.js.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE } from './deals.js';
import { applyFilters, filtersFromUrl, stats, SORTS } from './filters.js';
import { dealGrid, statsBar, dealDetail } from './render.js';

const app = document.getElementById('app');
const filters = filtersFromUrl();

function syncUrl() {
  const p = new URLSearchParams();
  if (filters.q) p.set('q', filters.q);
  if (filters.category !== 'All') p.set('cat', filters.category);
  if (filters.store !== 'All') p.set('store', filters.store);
  if (filters.minDiscount) p.set('min', String(filters.minDiscount));
  if (filters.verdict !== 'All') p.set('verdict', filters.verdict);
  if (filters.sort !== 'biggest-discount') p.set('sort', filters.sort);
  if (filters.topOnly) p.set('top', '1');
  const q = p.toString();
  history.replaceState(null, '', (q ? '?' + q : location.pathname) + location.hash);
}

function option(value, current, label) {
  return `<option value="${value}"${value === current ? ' selected' : ''}>${label ?? value}</option>`;
}

function controls() {
  return `<section class="controls" aria-label="Search and filters">
    <input id="q" type="search" placeholder="Search deals — try “OLED”, “AirPods”, “LEGO”…" value="${filters.q.replace(/"/g, '&quot;')}" aria-label="Search deals">
    <select id="cat" aria-label="Category">${option('All', filters.category, 'All categories')}${CATEGORIES.map((c) => option(c, filters.category)).join('')}</select>
    <select id="store" aria-label="Store">${option('All', filters.store, 'All stores')}${STORES.map((s) => option(s, filters.store)).join('')}</select>
    <select id="min" aria-label="Minimum discount">
      ${[0, 20, 30, 40, 50].map((n) => option(String(n), String(filters.minDiscount), n === 0 ? 'Any discount' : n + '% off or more')).join('')}
    </select>
    <select id="verdict" aria-label="Verdict">
      ${option('All', filters.verdict, 'Any verdict')}${[['new-low', 'All-time lows only'], ['strong', 'Strong deals'], ['solid', 'Solid deals'], ['routine', 'Routine sales']].map(([v, l]) => option(v, filters.verdict, l)).join('')}
    </select>
    <select id="sort" aria-label="Sort by">${Object.entries(SORTS).map(([k, v]) => option(k, filters.sort, v.label)).join('')}</select>
    <label class="top-only"><input id="top" type="checkbox"${filters.topOnly ? ' checked' : ''}> Top deals only</label>
    <button id="clear" type="button">Clear</button>
  </section>`;
}

function render() {
  const hash = location.hash;
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    app.innerHTML = deal ? dealDetail(deal, DEALS) : `<div class="empty"><h2>Deal not found</h2><p><a href="#/">Back to all deals</a></p></div>`;
    window.scrollTo(0, 0);
    return;
  }
  const list = applyFilters(DEALS, filters);
  const s = stats(DEALS);
  app.innerHTML = statsBar(s) + controls()
    + `<p class="count"><b>${list.length}</b> of ${DEALS.length} deals · sorted by ${SORTS[filters.sort].label.toLowerCase()} · all prices checked ${CHECKED_DATE}</p>`
    + dealGrid(list);
  bindControls();
}

function bindControls() {
  const on = (id, ev, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  };
  on('q', 'input', (e) => { filters.q = e.target.value; syncUrl(); renderListOnly(); });
  on('cat', 'change', (e) => { filters.category = e.target.value; syncUrl(); render(); });
  on('store', 'change', (e) => { filters.store = e.target.value; syncUrl(); render(); });
  on('min', 'change', (e) => { filters.minDiscount = Number(e.target.value); syncUrl(); render(); });
  on('verdict', 'change', (e) => { filters.verdict = e.target.value; syncUrl(); render(); });
  on('sort', 'change', (e) => { filters.sort = e.target.value; syncUrl(); render(); });
  on('top', 'change', (e) => { filters.topOnly = e.target.checked; syncUrl(); render(); });
  on('clear', 'click', () => {
    Object.assign(filters, { q: '', category: 'All', store: 'All', minDiscount: 0, verdict: 'All', sort: 'biggest-discount', topOnly: false });
    syncUrl(); render();
  });
}

// Typing in search re-renders only the count and grid, so the input keeps focus.
function renderListOnly() {
  const list = applyFilters(DEALS, filters);
  const count = app.querySelector('.count');
  if (count) count.innerHTML = `<b>${list.length}</b> of ${DEALS.length} deals · sorted by ${SORTS[filters.sort].label.toLowerCase()} · all prices checked ${CHECKED_DATE}`;
  const old = app.querySelector('.grid, .empty');
  if (old) old.outerHTML = dealGrid(list);
}

window.addEventListener('hashchange', render);
render();
