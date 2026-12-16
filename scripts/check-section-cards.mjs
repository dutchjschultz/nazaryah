// check-section-cards 1216 V1.mjs
// V1 (Dutch 1216): after a build, every card on /torah and /trinity must be in its
// dropdown, and every dropdown item must be on its page. A warning, not a stop.
import { readFileSync } from 'node:fs';
import { torahCards, trinityCards } from '../src/data/section-cards.js';

const strip = (h) => h.replace(/\/$/, '');
let drift = 0;
for (const [page, cards] of [['torah', torahCards], ['trinity', trinityCards]]) {
  // Only the page's own body: the header and footer carry menu links of their own.
  const html = readFileSync(`dist/${page}/index.html`, 'utf8')
    .replace(/<header[\s\S]*?<\/header>/g, '')
    .replace(/<footer[\s\S]*?<\/footer>/g, '');
  const onPage = new Set([...html.matchAll(/<a\b[^>]*\shref="([^"#?]+)/g)].map((m) => strip(m[1])));
  const inMenu = new Set(cards.map((c) => c.href));
  for (const h of inMenu) if (!onPage.has(h)) { drift++; console.warn(`⚠ ${page}: ${h} is in the menu but has no card on the page`); }
  for (const h of onPage) {
    const own = h.startsWith(`/${page}/`) || h === '/foundations';
    if (own && !inMenu.has(h)) { drift++; console.warn(`⚠ ${page}: ${h} has a card on the page but is not in the menu (src/data/section-cards.js)`); }
  }
}
if (!drift) console.log('✓ section cards: Torah and Trinity menus match their pages.');
