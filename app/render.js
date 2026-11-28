// DealHawk rendering: turns deals into HTML. One job: the markup for a deal
// card, the deal detail page and the stats bar. No data fetching, no events —
// app.js owns state and wiring, this file only builds strings the browser shows.

import { discountPct, money, saved, compareAcrossStores } from './filters.js';
import { VERDICTS } from './deals.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function verdictPill(v) {
  const meta = VERDICTS[v];
  return `<span class="pill pill-${v}" title="${esc(meta.note)}">${esc(meta.label)}</span>`;
}

export function dealCard(d) {
  const pct = discountPct(d);
  return `<article class="card">
    <div class="card-top">
      <span class="store">${esc(d.store)}</span>
      <span class="cat">${esc(d.category)}</span>
    </div>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.product)}</a></h3>
    <div class="prices">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual"><s>${money(d.usual)}</s></span>
      <span class="off">-${pct}%</span>
    </div>
    <p class="save">Save ${money(saved(d))} ${verdictPill(d.verdict)}</p>
    <p class="checked">Checked ${esc(d.checked)} · ${esc(d.source)}</p>
    <div class="card-actions">
      <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <a class="btn ghost" href="#/deal/${esc(d.id)}">Details</a>
    </div>
  </article>`;
}

export function dealGrid(deals) {
  if (!deals.length) {
    return `<div class="empty"><h2>No deals match those filters</h2><p>Try clearing the search or lowering the minimum discount.</p></div>`;
  }
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

export function statsBar(s) {
  return `<div class="stats">
    <div class="stat"><b>${s.total}</b><span>verified deals</span></div>
    <div class="stat"><b>${s.avg}%</b><span>average discount</span></div>
    <div class="stat"><b>${s.newLows}</b><span>all-time lows</span></div>
    <div class="stat"><b>${money(s.totalSaved)}</b><span>total savings across all ${s.total} deals</span></div>
  </div>`;
}

export function dealDetail(deal, allDeals) {
  const pct = discountPct(deal);
  const others = compareAcrossStores(allDeals, deal.group).filter((d) => d.id !== deal.id);
  const compare = others.length
    ? `<section class="compare"><h2>Same product at other stores</h2>
      <table><thead><tr><th>Store</th><th>Price</th><th>Discount</th><th></th></tr></thead><tbody>
      ${compareAcrossStores(allDeals, deal.group).map((d) => `<tr class="${d.id === deal.id ? 'here' : ''}">
        <td>${esc(d.store)}</td><td><b>${money(d.sale)}</b> <s>${money(d.usual)}</s></td>
        <td>-${discountPct(d)}%</td>
        <td>${d.id === deal.id ? '← this deal' : `<a href="${esc(d.url)}" target="_blank" rel="noopener">View ↗</a>`}</td>
      </tr>`).join('')}
      </tbody></table></section>`
    : `<section class="compare"><h2>Same product at other stores</h2><p>No other store in this finder lists this exact product — this is the only price we checked.</p></section>`;
  return `<div class="detail">
    <p class="crumbs"><a href="#/">← All deals</a> · ${esc(deal.category)} · ${esc(deal.store)}</p>
    <h2>${esc(deal.product)}</h2>
    <div class="detail-prices">
      <span class="sale big">${money(deal.sale)}</span>
      <span class="usual big"><s>${money(deal.usual)}</s></span>
      <span class="off big">-${pct}%</span>
    </div>
    <p class="save big">You save ${money(saved(deal))}.</p>
    <p>${verdictPill(deal.verdict)} <b>${esc(VERDICTS[deal.verdict].note)}.</b></p>
    <p class="evidence"><b>Why this verdict:</b> ${esc(deal.evidence)}</p>
    <p class="checked">Price checked ${esc(deal.checked)} at ${esc(deal.store)}. Source: ${esc(deal.source)}. Prices can change — confirm at checkout.</p>
    <div class="card-actions"><a class="btn big" href="${esc(deal.url)}" target="_blank" rel="noopener">Buy at ${esc(deal.store)} ↗</a></div>
    ${compare}
  </div>`;
}
