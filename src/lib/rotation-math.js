// rotation-math 1202 V2.js
// V2 (Dutch 1202, "rotate them to the next rotation"): EPOCH moves back one
// turn, 2 Dec → 30 Nov, so the slots stand on their second item from today and
// keep turning every 2 days from there.
// V1 (Front Page Rotation Brief 1202 V1): the date math behind the eight
// rotating front-page slots. Pure — no Astro, no data files — so the build,
// the browser and scripts/test-rotation.mjs all run the same code.
//
// THE CLOCK. Every slot turns together every 2 days, on the same boundary the
// Pe'ah slot already uses: the daily build at 12:00 UTC (netlify/functions/
// rotate-featured.mjs). Turns are counted from one fixed start, EPOCH (noon UTC,
// 30 November 2026), so every visitor sees the same item on the same day and
// nothing is stored anywhere. Before EPOCH the slots hold their first turn.
//
// THE WALK. A pool walks in its own fixed order. Each turn shows the first item
// in that order not yet shown in the current pass; when every item has been
// shown, a new pass begins at the top. An item joins its pool from its date
// (noon UTC that day; undated items have always been there), so a piece
// published mid-pass is shown later in the same pass, and no item repeats until
// every item has been shown — whatever order new pieces arrive in.
//
// BEREAN STUDIES. One slot, four pools taking turns in a fixed order
// (BEREAN_ORDER). Each pool walks only on its own turns, so it comes back every
// 8 days and keeps its own place in line.

export const PERIOD_DAYS = 2;
export const PERIOD_MS = PERIOD_DAYS * 864e5;
export const EPOCH_ISO = '2026-11-30T12:00:00Z';
export const EPOCH_MS = Date.parse(EPOCH_ISO);

/** The turn number in force at time `t` (ms). Never below 0. */
export const periodAt = (t) => Math.max(0, Math.floor((t - EPOCH_MS) / PERIOD_MS));

/** When turn `p` begins (ms). */
export const periodStart = (p) => EPOCH_MS + p * PERIOD_MS;

/** When an item joins its pool: noon UTC on its date, or always if undated. */
export const joinsAt = (date) => (date ? Date.parse(`${String(date).slice(0, 10)}T12:00:00Z`) : -Infinity);

/**
 * Walk `pool` (items { key, date? } in walk order) over the turn times `times`
 * (ascending ms). Returns, for each time, the item shown then (null when the
 * pool had nothing yet).
 */
export function walk(pool, times) {
  const items = pool.map((it) => ({ it, at: joinsAt(it.date) }));
  const shown = new Set();
  return times.map((T) => {
    const present = items.filter((x) => x.at <= T);
    if (present.length === 0) return null;
    let next = present.find((x) => !shown.has(x.it.key));
    if (!next) {
      shown.clear();
      next = present[0];
    }
    shown.add(next.it.key);
    return next.it;
  });
}

/** The item a plain slot shows on turns first..last (inclusive). */
export function slotSchedule(pool, first, last) {
  const times = [];
  for (let p = 0; p <= last; p++) times.push(periodStart(p));
  return walk(pool, times).slice(first);
}

/**
 * The Berean slot on turns first..last: [{ category, item }]. `pools` is an
 * array of pools in category order; turn p belongs to category p mod n, and
 * that category walks on its own turns only.
 */
export function rotatingCategorySchedule(pools, first, last) {
  const n = pools.length;
  const perCat = pools.map((pool, c) => {
    const turns = [];
    for (let p = c; p <= last; p += n) turns.push(p);
    const items = walk(pool, turns.map(periodStart));
    return new Map(turns.map((p, i) => [p, items[i]]));
  });
  const out = [];
  for (let p = first; p <= last; p++) out.push({ category: p % n, item: perCat[p % n].get(p) ?? null });
  return out;
}

/**
 * Spread several category lists into one walk order, each category's items
 * evenly through the pass (item i of n sits at (i + 0.5) / n), so no category
 * bunches up at the end. Ties keep category order.
 */
export function interleave(lists) {
  return lists
    .flatMap((list, c) => list.map((it, i) => ({ it, pos: (i + 0.5) / list.length, c })))
    .sort((a, b) => a.pos - b.pos || a.c - b.c)
    .map((x) => x.it);
}
