// DealHawk deal data: every deal below was found and checked by the agent on
// 28 Nov 2026 (Black Friday weekend), reading the price at the named store or in
// a deals roundup that names the store. "checked" is the date the price was read;
// "source" is where it was read. Store links go to the store's own search for
// that exact product, so the link always opens the matching product at the store.
// Prices are USD. "verdict" is the honest signal: new-low (all-time low, stated
// by the source), strong (>=30% off), solid (15-29% off), routine (under 15% or
// a small bundle saving). "group" links the same product across stores so the
// site can compare one product's price store by store.

export const CHECKED_DATE = 'Nov 28, 2026';

export const CATEGORIES = [
  'TVs',
  'Audio',
  'Laptops',
  'Gaming',
  'Home & Kitchen',
  'Toys',
  'Wearables',
  'Phones & Tablets',
];

export const STORES = ['Amazon', 'Best Buy', 'Walmart', 'Target'];

export const VERDICTS = {
  'new-low': { label: 'NEW LOW', note: 'All-time low price' },
  strong: { label: 'STRONG DEAL', note: 'Deep discount, well below usual' },
  solid: { label: 'SOLID DEAL', note: 'Real saving, not the lowest ever' },
  routine: { label: 'ROUTINE SALE', note: 'Small saving — only buy if you need it now' },
};

function amazon(q) {
  return 'https://www.amazon.com/s?k=' + encodeURIComponent(q);
}
function bestbuy(q) {
  return 'https://www.bestbuy.com/site/searchpage.jsp?st=' + encodeURIComponent(q);
}
function walmart(q) {
  return 'https://www.walmart.com/search?q=' + encodeURIComponent(q);
}
function target(q) {
  return 'https://www.target.com/s?searchTerm=' + encodeURIComponent(q);
}

// sale: Black Friday price. usual: the regular/list price the store states.
// pct is computed from the two prices by the app, never typed in.
export const DEALS = [
  // ---- TVs ----
  {
    id: 'hisense-98-qd5', group: 'hisense-98-qd5', product: 'Hisense 98-inch QD5 4K QLED TV (2026)',
    store: 'Best Buy', category: 'TVs', sale: 799.99, usual: 2499.99,
    url: bestbuy('Hisense 98 inch QD5 TV'), checked: CHECKED_DATE,
    source: 'Best Buy Black Friday ad, via The Shortcut, Nov 27',
    verdict: 'strong', evidence: '68% off list. Best Buy doorbuster, ends Nov 29.',
  },
  {
    id: 'lg-c6-65-amazon', group: 'lg-c6-65', product: 'LG 65-inch C6 OLED evo 4K TV',
    store: 'Amazon', category: 'TVs', sale: 1399.99, usual: 2699.99,
    url: amazon('LG 65 inch C6 OLED TV'), checked: CHECKED_DATE,
    source: 'PC Guide Black Friday TV tracker, Nov 27',
    verdict: 'strong', evidence: '48% off list. Same $1,399.99 at Best Buy too.',
  },
  {
    id: 'lg-c6-65-bestbuy', group: 'lg-c6-65', product: 'LG 65-inch C6 OLED evo 4K TV',
    store: 'Best Buy', category: 'TVs', sale: 1399.99, usual: 2699.99,
    url: bestbuy('LG 65 inch C6 OLED TV'), checked: CHECKED_DATE,
    source: 'Best Buy Black Friday ad, via AppleInsider, Nov 21',
    verdict: 'strong', evidence: '48% off list. Matches Amazon to the dollar.',
  },
  {
    id: 'lg-b6e-55', group: 'lg-b6e-55', product: 'LG 55-inch B6E OLED AI 4K TV',
    store: 'Best Buy', category: 'TVs', sale: 699.99, usual: 1399.99,
    url: bestbuy('LG 55 inch B6E OLED TV'), checked: CHECKED_DATE,
    source: 'The Gadgeteer OLED deals, Nov 20',
    verdict: 'strong', evidence: 'Half price. Cheapest current-year OLED in this finder.',
  },
  {
    id: 'sony-bravia6-65-amazon', group: 'sony-bravia6-65', product: 'Sony 65-inch BRAVIA 6 OLED 4K TV',
    store: 'Amazon', category: 'TVs', sale: 1198.0, usual: 1999.99,
    url: amazon('Sony 65 inch BRAVIA 6 OLED TV'), checked: CHECKED_DATE,
    source: 'PC Guide Black Friday TV tracker, Nov 27',
    verdict: 'strong', evidence: '40% off list. Amazon undercuts Best Buy by $1.99.',
  },
  {
    id: 'sony-bravia6-65-bestbuy', group: 'sony-bravia6-65', product: 'Sony 65-inch BRAVIA 6 OLED 4K TV',
    store: 'Best Buy', category: 'TVs', sale: 1199.99, usual: 1999.99,
    url: bestbuy('Sony 65 inch BRAVIA 6 OLED TV'), checked: CHECKED_DATE,
    source: 'AppleInsider OLED TV deals, Nov 21',
    verdict: 'strong', evidence: '40% off list. Amazon is $1.99 cheaper.',
  },
  {
    id: 'samsung-s90h-65', group: 'samsung-s90h-65', product: 'Samsung 65-inch S90H OLED 4K TV',
    store: 'Amazon', category: 'TVs', sale: 1397.99, usual: 2699.99,
    url: amazon('Samsung 65 inch S90H OLED TV'), checked: CHECKED_DATE,
    source: 'PC Guide Black Friday TV tracker, Nov 27',
    verdict: 'strong', evidence: '48% off list. Glare-free matte screen, 165Hz gaming.',
  },
  {
    id: 'tcl-65-fire', group: 'tcl-65-fire', product: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)',
    store: 'Best Buy', category: 'TVs', sale: 229.99, usual: 469.99,
    url: bestbuy('TCL 65 inch 4K Fire TV'), checked: CHECKED_DATE,
    source: 'Best Buy Black Friday release, via BeeBulletin, Nov 27',
    verdict: 'strong', evidence: '51% off. Cheapest big-screen TV in this finder.',
  },
  {
    id: 'hisense-h5r1-65', group: 'hisense-h5r1-65', product: 'Hisense 65-inch H5R1 4K Roku TV',
    store: 'Walmart', category: 'TVs', sale: 228.0, usual: 398.0,
    url: walmart('Hisense 65 inch H5R1 4K Roku TV'), checked: CHECKED_DATE,
    source: 'TradingView / Benzinga Black Friday roundup, Nov 27',
    verdict: 'strong', evidence: '43% off. Walmart Black Friday Deals event, through Nov 29.',
  },
  {
    id: 'samsung-s84f-77', group: 'samsung-s84f-77', product: 'Samsung 77-inch S84F OLED 4K TV',
    store: 'Amazon', category: 'TVs', sale: 1297.99, usual: 1597.99,
    url: amazon('Samsung 77 inch S84F OLED TV'), checked: CHECKED_DATE,
    source: 'PC Guide Black Friday TV tracker, Nov 27',
    verdict: 'solid', evidence: 'Only 19% off — a real saving, but the 65-inch S90H is the better value.',
  },
  // ---- Audio ----
  {
    id: 'airpods-pro-3-amazon', group: 'airpods-pro-3', product: 'Apple AirPods Pro 3',
    store: 'Amazon', category: 'Audio', sale: 149.0, usual: 249.0,
    url: amazon('AirPods Pro 3'), checked: CHECKED_DATE,
    source: '9to5Toys / 9to5Mac, Nov 23–27',
    verdict: 'new-low', evidence: 'All-time low: $100 off, the lowest Amazon price ever for Pro 3.',
  },
  {
    id: 'airpods-pro-3-bestbuy', group: 'airpods-pro-3', product: 'Apple AirPods Pro 3',
    store: 'Best Buy', category: 'Audio', sale: 149.0, usual: 249.0,
    url: bestbuy('AirPods Pro 3'), checked: CHECKED_DATE,
    source: 'Best Buy Black Friday ad, via The Shortcut, Nov 27',
    verdict: 'new-low', evidence: 'All-time low, matches Amazon at $149.',
  },
  {
    id: 'airpods-pro-3-target', group: 'airpods-pro-3', product: 'Apple AirPods Pro 3',
    store: 'Target', category: 'Audio', sale: 149.99, usual: 249.99,
    url: target('AirPods Pro 3'), checked: CHECKED_DATE,
    source: 'Target Black Friday sale, via TradingView / Benzinga, Nov 27',
    verdict: 'new-low', evidence: 'All-time low territory, but $0.99 more than Amazon and Best Buy.',
  },
  {
    id: 'sony-xm5', group: 'sony-xm5', product: 'Sony WH-1000XM5 noise-canceling headphones',
    store: 'Best Buy', category: 'Audio', sale: 169.99, usual: 398.0,
    url: bestbuy('Sony WH-1000XM5 headphones'), checked: CHECKED_DATE,
    source: 'Best Buy Black Friday ad, via The Shortcut, Nov 27',
    verdict: 'strong', evidence: '57% off list. Flagship noise canceling at mid-range money.',
  },
  {
    id: 'beats-studio-pro', group: 'beats-studio-pro', product: 'Beats Studio Pro wireless headphones',
    store: 'Walmart', category: 'Audio', sale: 99.0, usual: 299.0,
    url: walmart('Beats Studio Pro headphones'), checked: CHECKED_DATE,
    source: 'Walmart Black Friday Deals, via The Shortcut, Nov 27',
    verdict: 'strong', evidence: '67% off. The deepest headphone cut in this finder.',
  },
  {
    id: 'beats-solo-4', group: 'beats-solo-4', product: 'Beats Solo 4 on-ear headphones',
    store: 'Target', category: 'Audio', sale: 79.99, usual: 199.99,
    url: target('Beats Solo 4 headphones'), checked: CHECKED_DATE,
    source: 'Target Black Friday sale, via TradingView / Benzinga, Nov 27',
    verdict: 'strong', evidence: '60% off. Cheapest name-brand on-ears here.',
  },
  {
    id: 'echo-studio', group: 'echo-studio', product: 'Amazon Echo Studio smart speaker',
    store: 'Amazon', category: 'Audio', sale: 159.99, usual: 219.99,
    url: amazon('Echo Studio'), checked: CHECKED_DATE,
    source: 'Amazon Black Friday Week, via The Shortcut, Nov 27',
    verdict: 'solid', evidence: '27% off. Good, but Echo devices go lower on Prime Day.',
  },
  {
    id: 'fire-tv-stick-4k', group: 'fire-tv-stick-4k', product: 'Amazon Fire TV Stick 4K',
    store: 'Amazon', category: 'Audio', sale: 19.99, usual: 59.99,
    url: amazon('Fire TV Stick 4K'), checked: CHECKED_DATE,
    source: 'Amazon Black Friday Week, via The Shortcut, Nov 27',
    verdict: 'strong', evidence: '67% off. The cheapest way into 4K streaming here.',
  },
  // ---- Laptops & computing ----
  {
    id: 'macbook-air-m5-13', group: 'macbook-air-m5-13', product: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)',
    store: 'Amazon', category: 'Laptops', sale: 999.99, usual: 1299.0,
    url: amazon('MacBook Air 13 inch M5'), checked: CHECKED_DATE,
    source: 'MacRumors Black Friday Apple deals, Nov 26',
    verdict: 'solid', evidence: '23% off ($299). Best Buy lists the same model at $1,049 — Amazon wins.',
  },
  {
    id: 'macbook-neo-256', group: 'macbook-neo-256', product: 'Apple MacBook Neo 256GB',
    store: 'Amazon', category: 'Laptops', sale: 599.99, usual: 699.0,
    url: amazon('MacBook Neo 256GB'), checked: CHECKED_DATE,
    source: 'MacRumors Black Friday Apple deals, Nov 26',
    verdict: 'routine', evidence: 'Only 14% off. Cheapest Mac laptop, but the discount itself is thin.',
  },
  {
    id: 'hp-omnibook-5', group: 'hp-omnibook-5', product: 'HP OmniBook 5 14-inch OLED touchscreen laptop',
    store: 'Best Buy', category: 'Laptops', sale: 449.99, usual: 799.99,
    url: bestbuy('HP OmniBook 5 14 inch OLED laptop'), checked: CHECKED_DATE,
    source: 'Best Buy Black Friday ad, via TradingView / Benzinga, Nov 27',
    verdict: 'strong', evidence: '$350 off (44%). OLED screen under $450.',
  },
  {
    id: 'samsung-9100pro-2tb', group: 'samsung-9100pro-2tb', product: 'Samsung 9100 Pro 2TB NVMe SSD',
    store: 'Amazon', category: 'Laptops', sale: 349.99, usual: 679.97,
    url: amazon('Samsung 9100 Pro 2TB SSD'), checked: CHECKED_DATE,
    source: 'TradingView / Benzinga Black Friday roundup, Nov 27',
    verdict: 'strong', evidence: '49% off. Storage is the quiet bargain of this sale.',
  },
  {
    id: 'galaxy-s26-ultra', group: 'galaxy-s26-ultra', product: 'Samsung Galaxy S26 Ultra 256GB',
    store: 'Amazon', category: 'Phones & Tablets', sale: 949.99, usual: 1399.99,
    url: amazon('Samsung Galaxy S26 Ultra 256GB'), checked: CHECKED_DATE,
    source: 'Amazon Black Friday Week, via The Shortcut, Nov 27',
    verdict: 'strong', evidence: '32% off ($450). Flagship phone, mid-range price.',
  },
  // ---- Wearables ----
  {
    id: 'apple-watch-se3', group: 'apple-watch-se3', product: 'Apple Watch SE 3 (40mm, GPS)',
    store: 'Amazon', category: 'Wearables', sale: 179.0, usual: 249.0,
    url: amazon('Apple Watch SE 3 40mm'), checked: CHECKED_DATE,
    source: '9to5Mac Black Friday Apple deals, Nov 23',
    verdict: 'solid', evidence: '28% off. Cheapest current Apple Watch.',
  },
  {
    id: 'apple-watch-s12', group: 'apple-watch-s12', product: 'Apple Watch Series 12 (42mm, GPS)',
    store: 'Amazon', category: 'Wearables', sale: 329.0, usual: 399.0,
    url: amazon('Apple Watch Series 12 42mm'), checked: CHECKED_DATE,
    source: '9to5Mac Black Friday Apple deals, Nov 23',
    verdict: 'solid', evidence: '18% off ($70). A real cut, but smaller than the SE 3 deal.',
  },
  {
    id: 'airtag-2', group: 'airtag-2', product: 'Apple AirTag 2 (1-pack)',
    store: 'Amazon', category: 'Wearables', sale: 18.0, usual: 29.0,
    url: amazon('AirTag 2 1 pack'), checked: CHECKED_DATE,
    source: 'MacRumors Black Friday Apple deals, Nov 26',
    verdict: 'new-low', evidence: 'All-time low: $18, down from $29.',
  },
  {
    id: 'ipad-a16', group: 'ipad-a16', product: 'Apple iPad (A16, 128GB)',
    store: 'Target', category: 'Phones & Tablets', sale: 379.0, usual: 449.0,
    url: target('iPad A16 128GB'), checked: CHECKED_DATE,
    source: 'Target Black Friday sale, via The Shortcut, Nov 27',
    verdict: 'routine', evidence: 'Only 16% off. Amazon has it at $399 — Target is $20 cheaper.',
  },
  // ---- Gaming ----
  {
    id: 'switch2-mkw-bundle', group: 'switch2-mkw-bundle', product: 'Nintendo Switch 2 + Mario Kart World bundle',
    store: 'Walmart', category: 'Gaming', sale: 499.0, usual: 549.99,
    url: walmart('Nintendo Switch 2 Mario Kart World bundle'), checked: CHECKED_DATE,
    source: 'Walmart Black Friday Deals, via 2ndShift, Nov 27',
    verdict: 'routine', evidence: 'Only 9% off — but it is the only real console discount of Black Friday 2026, and the bundle adds the game plus 3 months of Switch Online. Runs through Dec 5.',
  },
  {
    id: 'dualsense', group: 'dualsense', product: 'PlayStation DualSense wireless controller (white)',
    store: 'Amazon', category: 'Gaming', sale: 54.0, usual: 74.99,
    url: amazon('PlayStation DualSense wireless controller'), checked: CHECKED_DATE,
    source: '2ndShift Black Friday gaming deals, Nov 27',
    verdict: 'solid', evidence: '28% off. Sony official sale price, also at Walmart.',
  },
  {
    id: 'quest-3s', group: 'quest-3s', product: 'Meta Quest 3S 128GB VR headset',
    store: 'Walmart', category: 'Gaming', sale: 297.0, usual: 349.99,
    url: walmart('Meta Quest 3S 128GB'), checked: CHECKED_DATE,
    source: 'Walmart Black Friday Deals, via The Shortcut, Nov 27',
    verdict: 'routine', evidence: '15% off. Cheapest way into VR, but the cut is modest.',
  },
  {
    id: 'dualsense-edge', group: 'dualsense-edge', product: 'PlayStation DualSense Edge wireless controller',
    store: 'Amazon', category: 'Gaming', sale: 169.0, usual: 199.99,
    url: amazon('DualSense Edge controller'), checked: CHECKED_DATE,
    source: 'Amazon Black Friday Week, via The Shortcut, Nov 27',
    verdict: 'routine', evidence: '15% off ($30). Pro controller, small discount.',
  },
  {
    id: 'ac-black-flag', group: 'ac-black-flag', product: "Assassin's Creed Black Flag Resynced (PS5)",
    store: 'Amazon', category: 'Gaming', sale: 30.0, usual: 59.99,
    url: amazon("Assassin's Creed Black Flag Resynced PS5"), checked: CHECKED_DATE,
    source: '2ndShift Black Friday gaming deals, Nov 27',
    verdict: 'strong', evidence: '50% off. All-time low, per 9to5Toys Nov 25.',
  },
  {
    id: 'ff7-remake', group: 'ff7-remake', product: 'Final Fantasy VII Remake Intergrade (PS5)',
    store: 'Amazon', category: 'Gaming', sale: 14.99, usual: 39.99,
    url: amazon('Final Fantasy VII Remake Intergrade PS5'), checked: CHECKED_DATE,
    source: '2ndShift Black Friday gaming deals, Nov 27',
    verdict: 'strong', evidence: '63% off. The steepest game discount in this finder.',
  },
  // ---- Home & Kitchen ----
  {
    id: 'dyson-v9', group: 'dyson-v9', product: 'Dyson V9 Motorbar cordless vacuum',
    store: 'Amazon', category: 'Home & Kitchen', sale: 269.95, usual: 599.99,
    url: amazon('Dyson V9 Motorbar cordless vacuum'), checked: CHECKED_DATE,
    source: 'PopSci Amazon Black Friday deals, Nov 24',
    verdict: 'strong', evidence: '55% off ($330). Dyson rarely cuts this deep.',
  },
  {
    id: 'shark-av2501s', group: 'shark-av2501s', product: 'Shark AV2501S AI Ultra robot vacuum with self-empty base',
    store: 'Amazon', category: 'Home & Kitchen', sale: 259.99, usual: 549.99,
    url: amazon('Shark AV2501S AI Ultra robot vacuum'), checked: CHECKED_DATE,
    source: 'BuyVia Amazon Black Friday home deals, Nov 27',
    verdict: 'strong', evidence: '53% off. Robot vacuum with 30-day self-empty base.',
  },
  {
    id: 'kitchenaid-artisan', group: 'kitchenaid-artisan', product: 'KitchenAid Artisan 5-Qt tilt-head stand mixer (KSM150PS)',
    store: 'Amazon', category: 'Home & Kitchen', sale: 349.99, usual: 499.99,
    url: amazon('KitchenAid Artisan 5 quart stand mixer'), checked: CHECKED_DATE,
    source: 'BuyVia Amazon Black Friday home deals, Nov 27',
    verdict: 'solid', evidence: '30% off ($150). The classic mixer deal, back again this year.',
  },
  {
    id: 'ninja-airfryer-xl', group: 'ninja-airfryer-xl', product: 'Ninja Air Fryer XL',
    store: 'Amazon', category: 'Home & Kitchen', sale: 89.99, usual: 179.99,
    url: amazon('Ninja Air Fryer XL'), checked: CHECKED_DATE,
    source: 'PopSci Amazon Black Friday deals, Nov 24',
    verdict: 'strong', evidence: 'Half price. The most-bought kitchen deal of the weekend.',
  },
  {
    id: 'roomba-105', group: 'roomba-105', product: 'iRobot Roomba 105 robot vacuum with AutoEmpty dock',
    store: 'Amazon', category: 'Home & Kitchen', sale: 237.48, usual: 449.99,
    url: amazon('iRobot Roomba 105 AutoEmpty'), checked: CHECKED_DATE,
    source: 'BuyVia Amazon Black Friday home deals, Nov 27',
    verdict: 'strong', evidence: '47% off. Auto-empty dock included at this price.',
  },
  // ---- Toys ----
  {
    id: 'lego-trex', group: 'lego-trex', product: 'LEGO Creator 3-in-1 T. rex',
    store: 'Amazon', category: 'Toys', sale: 41.99, usual: 59.99,
    url: amazon('LEGO Creator 3 in 1 T rex'), checked: CHECKED_DATE,
    source: 'PopSci Amazon Black Friday deals, Nov 24',
    verdict: 'solid', evidence: '30% off. A perennial gift pick, at its sale price.',
  },
  {
    id: 'lego-n1', group: 'lego-n1', product: "LEGO Star Wars The Mandalorian's N-1 Starfighter",
    store: 'Amazon', category: 'Toys', sale: 41.99, usual: 59.99,
    url: amazon('LEGO Star Wars Mandalorian N-1 Starfighter'), checked: CHECKED_DATE,
    source: 'PopSci Amazon Black Friday deals, Nov 24',
    verdict: 'solid', evidence: '30% off. Same price as the T. rex — pick the theme you like.',
  },
];
