// test-rotation 1202 V1.mjs
// Checks the front-page rotation math (src/lib/rotation-math.js):
//   node scripts/test-rotation.mjs
// - every slot turns every 2 days, at noon UTC, counted from EPOCH
// - a pool walks in order and repeats nothing until every item has shown
// - a piece published mid-pass is shown later in the same pass
// - the Berean slot runs Trinity → Parable → Trilogy → Quick Scroll, each keeping its own place
import assert from 'node:assert/strict';
import {
  EPOCH_MS, PERIOD_MS, periodAt, periodStart, slotSchedule, rotatingCategorySchedule, interleave,
} from '../src/lib/rotation-math.js';

const day = 864e5;
const at = (iso) => Date.parse(iso);

// The clock.
assert.equal(periodAt(EPOCH_MS - 1), 0, 'before the start holds the first turn');
assert.equal(periodAt(EPOCH_MS), 0);
assert.equal(periodAt(EPOCH_MS + 2 * day - 1), 0, 'still turn 0 just before noon two days on');
assert.equal(periodAt(EPOCH_MS + 2 * day), 1, 'turn 1 at noon UTC two days on');
assert.equal(periodAt(at('2026-12-02T11:59:59Z')), 0);
assert.equal(periodAt(at('2026-12-02T12:00:00Z')), 1, 'advanced one turn (Dutch 1202): turn 1 from noon 2 Dec');
assert.equal(periodAt(at('2026-12-04T12:00:00Z')), 2);
assert.equal(PERIOD_MS, 2 * day);

// A plain pool: in order, wraps, no repeat inside a pass.
const pool = ['a', 'b', 'c', 'd', 'e'].map((key) => ({ key }));
const seq = slotSchedule(pool, 0, 11).map((x) => x.key);
assert.deepEqual(seq, ['a', 'b', 'c', 'd', 'e', 'a', 'b', 'c', 'd', 'e', 'a', 'b']);
for (let p = 0; p < 11; p++) assert.notEqual(seq[p], seq[p + 1], 'every slot moves to its next item');

// Same date → same item, whichever turn the window starts from.
assert.equal(slotSchedule(pool, 7, 7)[0].key, seq[7]);

// A piece published mid-pass (dated 2026-12-09, joins at turn 4) is shown later
// in the same pass, and nothing repeats before it.
const grown = [...pool.slice(0, 2), { key: 'new', date: '2026-12-09' }, ...pool.slice(2)];
const g = slotSchedule(grown, 0, 11).map((x) => x.key);
const firstPass = g.slice(0, 6);
assert.equal(new Set(firstPass).size, 6, `first pass shows all six once: ${firstPass}`);
assert.ok(firstPass.includes('new'));
assert.equal(g.slice(0, 4).includes('new'), false, 'not shown before it was published');

// The Berean slot.
const cats = ['T', 'P', 'L', 'Q'].map((c, i) => Array.from({ length: 3 + i }, (_, k) => ({ key: `${c}${k + 1}` })));
const b = rotatingCategorySchedule(cats, 0, 19);
assert.deepEqual(b.slice(0, 8).map((x) => x.category), [0, 1, 2, 3, 0, 1, 2, 3], 'Trinity → Parable → Trilogy → Quick Scroll');
assert.deepEqual(b.filter((x) => x.category === 0).map((x) => x.item.key), ['T1', 'T2', 'T3', 'T1', 'T2'], 'Trinity keeps its own place');
assert.deepEqual(b.filter((x) => x.category === 3).map((x) => x.item.key), ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'], 'Quick Scroll keeps its own place');
// A window that starts late agrees with one that starts at the beginning.
assert.deepEqual(rotatingCategorySchedule(cats, 13, 19).map((x) => x.item.key), b.slice(13).map((x) => x.item.key));
// Each category comes back every 8 days (4 turns).
for (let p = 0; p + 4 < b.length; p++) assert.equal(b[p].category, b[p + 4].category);

// Interleave spreads categories evenly.
assert.deepEqual(interleave([['a1', 'a2'], ['b1', 'b2', 'b3', 'b4']]), ['b1', 'a1', 'b2', 'b3', 'a2', 'b4']);

console.log('rotation-math: all checks passed');
for (const d of ['2026-12-02', '2026-12-04', '2026-12-06', '2026-12-08', '2026-12-10']) {
  const p = periodAt(at(`${d}T13:00:00Z`));
  console.log(`  ${d}  turn ${p}  plain pool → ${seq[p]}  Berean → ${['Trinity', 'Parable', 'Trilogy', 'Quick Scroll'][p % 4]} ${b[p].item.key}`);
}
void periodStart;
