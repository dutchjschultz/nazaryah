// home-pieces 1207 V13.js
// V13 (Dutch 1207): Last 30 Days is back in section dropdowns, each a random five
// that changes every day. Pe'ah and The Quick Scroll (no longer Berean Studies)
// share one Commentary dropdown: ten, two of them Quick Scrolls when there are any.
// V12: one random five for the whole site. Undone the same day by V13.
// V11 (Dutch 1207): Pe'ah entries added the same day run latest load first. An
// entry's `added` may carry the load's time (2026-12-07T18:46:00Z, clock time
// marked Z so the day never shifts); it breaks same-day ties, then title
// (numbers read as numbers: 5:2 before 5:11).
// V10 (Dutch 1207): Last 30 Days lists only the newest five Pe'ah entries (RECENT_LIMIT).
// V9 (associations batch 70): a book study series' companions stay off the homepage; the main study stands for the book.
// V8: a trilogy can be pinned as ONE Featured Picks card (Awake and Divided,
// Dutch 1019). A reading-sets.js set with a `home` block becomes a piece titled
// with the set's name, linking to it on /trilogies, wearing its Berean group's
// look, with the location line it names. It exists only from featuredAt through
// featuredUntil (the daily build drops it after), and never enters Last 30 Days.
// V7: a Pe'ah entry's date is peahAdded() — `added` (the day it went onto the
// site), else `date` — matching the /peah Newest band.
// V6: a post's BLOG_GROUPS key rides into skinOf, so a Berean card's top edge
// and symbol take its subcategory's tone (series-skins V8).
// V5 (Featured Picks — raise to 10 slots, Dutch 1013): ten seats, two rows of
// five. Never two cards from one category (a piece's `category` = its skin
// override, else its section — the same thing its card's look and location
// line show). Pins (`featured: true`, newest featuredAt first) take seats first;
// a pin whose category is already seated waits in Last 30 Days. Auto-fill tops
// up the rest with the newest piece of each unseated category, categories in
// order of their newest upload. Fewer categories than seats → fewer cards,
// never an empty seat. Everything seated stays out of Last 30 Days.
// V4: Dutch's 1012 rule — every piece is dated (first commit, git log), so three
// more kinds join the pool: Torah Testimonies + Foundations (law-on-trial.js),
// the Symbol Lexicon (symbol-lexicon-master.json), and the hand-built section
// pages (src/data/page-dates.json, made by scripts/page-dates.py). A registry
// route already served by another source (a Hebrew study page) is skipped.
// V3 (Homepage Featured and Recent Spec 1012 V3): five featured seats, not six
// (the oldest featuredAt steps down to Last 30 Days on its own); each piece
// carries `location` (the menu path to where it lives, from nav.js through
// src/lib/nav-location.js) and `symbol` (its category symbol); each Last 30
// Days group carries its symbol too.
// V2: Hebrew-section studies (the `hebrew` collection, /hebrew/<slug>) join the
// pool; `featuredAt` keeps its time of day (Dutch orders picks to the minute —
// "2026-10-11T14:06"), compared as a timestamp, not cut to the date.
// V1: one pool of every piece that has its own page, for the homepage's two
// new-work sections (Homepage Featured and Recent Spec 1011 V2). Replaces the
// rotating board in featured-queue.js.
//
// Sources: posts, Hebrew studies, Pe'ah, the Watchman's Desk, Hollywood reels, Edited After the
// Cross. A piece is { key, title, deck, href, date, section, skin, cta,
// featured, featuredAt }; `date` is an ISO YYYY-MM-DD string or null.
//
// FEATURED PICKS — see V5: pins (`featured: true`, newest `featuredAt` first)
// then auto-fill, one card per category, at most FEATURED_SLOTS. Picks never
// expire; a pin steps down when a newer pin of its category is named.
// LAST 30 DAYS — every dated piece within WINDOW_DAYS, minus the fixed Featured
// Picks cards, filed in dropdowns (its section, or the one RECENT_GROUP names).
// Each dropdown draws RECENT_PICKS at random, or its RECENT_DRAWS quotas. The
// draw is seeded by the day, so every build that day shows the same ones; the
// day turns at noon UTC, when the site rebuilds (netlify/functions/
// rotate-featured.mjs). Yesterday's draw comes back only when a section has
// nothing else to fill with. Rows run newest first; so do the dropdowns.
// Excluded everywhere: drafts, `unlisted` go-deeper pages, `companionOf`
// read-throughs (they ride with their parent), and anything not live.
import { isSeriesCompanion } from './study-series.js';
import { getCollection } from 'astro:content';
import { postHref } from './post-href.js';
import { peahTitle, peahAdded } from './peah.js';
import { groupOf } from '../data/blog-groups.js';
import { entries as deskEntries } from '../data/watchmans-desk.js';
import { studios, swarmEntries, craft, stars } from '../data/hollywood.js';
import { verses as eacVerses } from '../data/edited-after-the-cross.js';
import { STUDIES as testimonies, FOUNDATIONS as foundations } from '../data/law-on-trial.js';
import { symbols as lexiconSymbols } from './symbol-lexicon.js';
import pageDates from '../data/page-dates.json';
import { SECTIONS, SKINS, sectionOfPost, skinOf, symbolKeyOf } from '../data/series-skins.js';
import { locationOf } from './nav-location.js';
import { READING_SETS } from '../data/reading-sets.js';

export const FEATURED_SLOTS = 10;
export const WINDOW_DAYS = 30;
const RECENT_PICKS = 5;
// Sections filed under another dropdown.
const RECENT_GROUP = { peah: 'commentary', 'quick-scroll': 'commentary' };
// Dropdowns with their own size: `max` rows, `quota` of them from a named section
// first (as many as there are), the rest from the others.
const RECENT_DRAWS = { commentary: { max: 10, quota: ['quick-scroll', 2] } };

const iso = (d) => (d == null || d === '' ? null : d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));

function piece({ key, title, deck, href, date, loadedAt = 0, section, group, data = {}, cta }) {
  if (data.featured === true && !data.featuredAt) {
    throw new Error(`home-pieces: ${key} has featured: true but no featuredAt (the date it was named a pick).`);
  }
  return {
    key,
    title,
    deck: deck || '',
    href,
    date: iso(date),
    loadedAt, // same-day tie-breaker (V11)
    section,
    // One card per category in Featured Picks (V5): the skin it wears by
    // override, else its section.
    category: data.skin || section,
    skin: skinOf(section, data.skin, group),
    // Where a reader would find it: the skin's own front page when the piece
    // wears one by override (The Copy of the Son → Hidden Gems), else its section's.
    location: data.skin
      ? locationOf(SKINS[data.skin].href, SKINS[data.skin].name)
      : locationOf(SECTIONS[section].href, SECTIONS[section].name),
    symbol: symbolKeyOf(section, data.skin),
    cta: cta || SECTIONS[section].cta,
    featured: data.featured === true,
    featuredAt: data.featuredAt ? new Date(data.featuredAt).getTime() : null,
  };
}

export async function homePieces() {
  // A book study series' companions stay off the homepage, as off the category
  // page: the main study stands for the book (src/lib/study-series.js).
  const posts = await getCollection('posts', (p) => p.data.draft !== true && !p.data.unlisted && !p.data.companionOf && !isSeriesCompanion(p));
  const peah = await getCollection('peah', (p) => p.data.draft !== true);
  const hebrew = await getCollection('hebrew');

  const reels = [...studios.cards, ...(swarmEntries || []), ...craft.cards, ...stars.cards]
    .filter((r) => r.status === 'live' && r.href);

  const list = [
    ...posts.map((p) => piece({
      key: `post:${p.slug}`,
      title: p.data.title,
      deck: p.data.deck || p.data.subtitle || p.data.description,
      href: postHref(p),
      date: p.data.date,
      section: sectionOfPost(p, groupOf(p.slug)),
      group: groupOf(p.slug),
      data: p.data,
    })),
    ...hebrew.map((h) => piece({
      key: `hebrew:${h.slug}`,
      title: h.data.title,
      deck: h.data.subtitle,
      href: `/hebrew/${h.slug}`,
      date: h.data.date,
      section: 'hebrew',
      data: h.data,
    })),
    ...peah.map((p) => piece({
      key: `peah:${p.slug}`,
      title: peahTitle(p.data),
      deck: p.data.deck,
      href: `/peah/${p.slug}`,
      date: peahAdded(p.data), // the day it went onto the site (1017)
      loadedAt: peahAdded(p.data).getTime(),
      section: 'peah',
      data: p.data,
    })),
    ...deskEntries.map((e) => piece({
      key: `desk:${e.slug}`,
      title: e.title,
      deck: e.deck,
      href: `/watchmans-desk/${e.slug}`,
      date: e.sortDate,
      section: 'watchmans-desk',
      data: e,
      cta: e.kind === 'field-brief' ? 'Read the Brief' : 'Read the Letter',
    })),
    ...reels.map((r) => piece({
      key: `reel:${r.href}`,
      title: r.title,
      deck: r.tagline,
      href: r.href,
      date: r.date,
      section: 'hollywood',
      data: r,
    })),
    ...eacVerses.filter((v) => v.status === 'live').map((v) => piece({
      key: `eac:${v.slug}`,
      title: `${v.reference} — ${v.title}`,
      deck: v.deck,
      href: `/edited-after-the-cross/${v.slug}`,
      date: v.date,
      section: 'edited-after-the-cross',
      data: v,
    })),
    ...testimonies.filter((t) => t.status === 'live').map((t) => piece({
      key: `testimony:${t.slug}`,
      title: `${t.reference} — ${t.title}`,
      deck: t.deck,
      href: `/torah/testimonies/${t.slug}`,
      date: t.date,
      section: 'torah-testimonies',
      data: t,
    })),
    ...foundations.filter((f) => f.status === 'live').map((f) => piece({
      key: `foundation:${f.slug}`,
      title: `${f.key.toUpperCase()} — ${f.title}`,
      deck: f.deck,
      href: `/torah/testimonies/foundations/${f.slug}`,
      date: f.date,
      section: 'torah-testimonies',
      data: f,
      cta: 'Read the Foundation',
    })),
    ...lexiconSymbols.map((x) => piece({
      key: `symbol:${x.slug}`,
      title: x.symbol,
      deck: x.gloss,
      href: `/symbol-lexicon/${x.slug}`,
      date: x.date,
      section: 'symbol-lexicon',
      data: x,
    })),
  ];
  // Pinned trilogies (V8): one card for the set, only while the pin holds.
  const today = iso(new Date());
  for (const set of READING_SETS) {
    const h = set.home;
    if (!h || (h.featuredUntil && today > h.featuredUntil)) continue;
    const p = piece({
      key: `trilogy:${set.key}`,
      title: set.title,
      deck: h.deck,
      href: `/trilogies#${set.key}`,
      date: h.date,
      section: 'berean-studies',
      group: h.group,
      data: { featured: true, featuredAt: h.featuredAt },
      cta: 'Read the Trilogy',
    });
    if (h.location) p.location = h.location;
    p.trilogy = true;
    list.push(p);
  }
  // Hand-built pages last, so a route another source already serves wins.
  const seen = new Set(list.map((p) => p.href.replace(/\/$/, '')));
  for (const pg of pageDates.pages) {
    if (seen.has(pg.route)) continue;
    list.push(piece({ key: `page:${pg.route}`, title: pg.title, deck: pg.deck, href: pg.route, date: pg.date, section: pg.section }));
  }
  return list;
}

const newestFirst = (a, b) => (b.date ?? '').localeCompare(a.date ?? '') || (a.section === b.section ? b.loadedAt - a.loadedAt : 0) || a.title.localeCompare(b.title, 'en', { numeric: true });

/** The featured picks (V5): pins first, then auto-fill, one per category, at most FEATURED_SLOTS. */
export function featuredPicks(pieces) {
  const seated = new Set();
  const picks = [];
  const seat = (p) => {
    if (picks.length >= FEATURED_SLOTS || seated.has(p.category)) return;
    seated.add(p.category);
    picks.push(p);
  };
  pieces
    .filter((p) => p.featured)
    .sort((a, b) => (b.featuredAt ?? 0) - (a.featuredAt ?? 0) || newestFirst(a, b))
    .forEach(seat);
  pieces
    .filter((p) => !p.featured && p.date)
    .sort(newestFirst)
    .forEach(seat);
  return picks;
}

// A fixed number for a string (FNV-1a, then a final mix so near-equal strings scatter).
const hash = (str) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
};

/** `n` of `pool` at random for `day`, yesterday's draw last in line. */
function drawFor(day, pool, n) {
  const ranked = (d) => pool
    .map((p) => ({ p, h: hash(`${d}:${p.key}`) }))
    .sort((a, b) => a.h - b.h || a.p.key.localeCompare(b.p.key))
    .map((x) => x.p);
  const yesterday = new Set(ranked(day - 1).slice(0, n));
  const today = ranked(day);
  return [...today.filter((p) => !yesterday.has(p)), ...today.filter((p) => yesterday.has(p))].slice(0, n);
}

/** Last 30 Days: [{ key, name, href, accent, symbol, items }], the day's draw (V13). */
export function recentGroups(pieces, featured, now = Date.now()) {
  const cutoff = iso(new Date(now - WINDOW_DAYS * 864e5));
  const day = Math.floor((now - 432e5) / 864e5); // noon UTC to noon UTC
  const shown = new Set(featured.map((p) => p.key));
  const groups = new Map();
  for (const p of pieces) {
    if (!p.date || p.date < cutoff || shown.has(p.key) || p.trilogy) continue;
    const key = RECENT_GROUP[p.section] ?? p.section;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(p);
  }
  return [...groups.entries()]
    .map(([key, pool]) => {
      const { max, quota } = RECENT_DRAWS[key] ?? { max: RECENT_PICKS };
      const first = quota ? drawFor(day, pool.filter((p) => p.section === quota[0]), quota[1]) : [];
      const rest = drawFor(day, quota ? pool.filter((p) => p.section !== quota[0]) : pool, max - first.length);
      const items = [...first, ...rest].sort(newestFirst);
      const newest = pool.reduce((d, p) => (p.date > d ? p.date : d), '');
      const s = SECTIONS[key];
      return { key, name: s.name, href: s.href, accent: skinOf(key).accent, symbol: symbolKeyOf(key), items, newest };
    })
    .sort((a, b) => b.newest.localeCompare(a.newest) || a.name.localeCompare(b.name));
}

/** "Oct 10, 2026" — dates are calendar days, so read them in UTC. */
export const showDate = (d) =>
  d ? new Date(`${d}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : '';
