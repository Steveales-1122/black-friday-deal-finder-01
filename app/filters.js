// DealHawk filtering, sorting and deal math. One job: given the deal list and a
// filter state, return the deals a shopper should see, in the order they asked
// for. All discount math lives here so the cards, the stats bar and the detail
// view can never disagree about a number.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saved(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

// A deal counts as a "best deal" when it is a new low or a strong discount.
export function isTopDeal(deal) {
  return deal.verdict === 'new-low' || deal.verdict === 'strong';
}

export const SORTS = {
  'biggest-discount': { label: 'Biggest discount', fn: (a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale },
  'lowest-price': { label: 'Lowest price', fn: (a, b) => a.sale - b.sale },
  'biggest-saving': { label: 'Biggest $ saving', fn: (a, b) => saved(b) - saved(a) },
  'best-verdict': { label: 'Best verdict first', fn: (a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a) },
};

const VERDICT_ORDER = { 'new-low': 0, strong: 1, solid: 2, routine: 3 };

export function verdictRank(deal) {
  return VERDICT_ORDER[deal.verdict] ?? 9;
}

export function emptyFilters() {
  return { q: '', category: 'All', store: 'All', minDiscount: 0, verdict: 'All', sort: 'biggest-discount', topOnly: false };
}

// Read the filter state from the page URL so a filtered view is shareable and
// the screenshots can open a filtered state directly.
export function filtersFromUrl() {
  const f = emptyFilters();
  const p = new URLSearchParams(location.search);
  if (p.get('q')) f.q = p.get('q');
  if (p.get('cat')) f.category = p.get('cat');
  if (p.get('store')) f.store = p.get('store');
  if (p.get('min')) f.minDiscount = Math.max(0, Number(p.get('min')) || 0);
  if (p.get('verdict')) f.verdict = p.get('verdict');
  if (p.get('sort') && SORTS[p.get('sort')]) f.sort = p.get('sort');
  if (p.get('top') === '1') f.topOnly = true;
  return f;
}

export function applyFilters(deals, f) {
  const q = f.q.trim().toLowerCase();
  const out = deals.filter((d) => {
    if (f.category !== 'All' && d.category !== f.category) return false;
    if (f.store !== 'All' && d.store !== f.store) return false;
    if (f.verdict !== 'All' && d.verdict !== f.verdict) return false;
    if (discountPct(d) < f.minDiscount) return false;
    if (f.topOnly && !isTopDeal(d)) return false;
    if (q && !(d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  return out.sort(SORTS[f.sort].fn);
}

// Stats for the header bar, computed from the full list, not the filtered one.
export function stats(deals) {
  const total = deals.length;
  const avg = total ? Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total) : 0;
  const best = deals.reduce((b, d) => (discountPct(d) > discountPct(b) ? d : b), deals[0]);
  const newLows = deals.filter((d) => d.verdict === 'new-low').length;
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  return { total, avg, best, newLows, totalSaved };
}

// Same product at other stores, cheapest first, for the compare table.
export function compareAcrossStores(deals, group) {
  return deals.filter((d) => d.group === group).sort((a, b) => a.sale - b.sale);
}
