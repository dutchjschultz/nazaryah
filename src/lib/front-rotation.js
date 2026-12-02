// front-rotation 1202 V2.js
// V2 (Dutch 1202): ten slots — The Watchman's Desk is back as slot 9 (its
// newest letter, as before the rotation); Pe'ah is slot 10. `peah` is now
// `fixedCards` [desk, peah].
// V1 (Front Page Rotation Brief 1202 V1): the front page's nine featured slots.
// Eight rotate every 2 days (the date math is src/lib/rotation-math.js); the
// ninth, Pe'ah, keeps its daily turn — the newest Pe'ah entry, picked exactly as
// before (home-pieces featuredPicks: a pin first, else the newest by `added`).
//
// Every pool is built here from the site's own data files, so a newly published
// piece joins its pool with no list kept by hand:
//   1 Investigations  every live investigation (investigations.js), linked to its main page
//   2 Counterfeit     every piece under every Counterfeits category (COUNTERFEIT_CATEGORIES)
//   3 Lexicon         every Legal Lexicon entry with a page (legal-lexicon-master.json)
//   4 Hebrew Tongue   the Hebrew section's studies (page-dates + hebrew collection) and word studies
//   5 Calendar        every piece in the Calendar section (page-dates)
//   6 Pathway         every active pathway (pathways.js)
//   7 Book Chapters   chapters of the books in BOOK_CHAPTER_BOOKS (books.js)
//   8 Berean Studies  Trinity → Parable → Trilogy → Quick Scroll, one category per turn
//   9 Watchman's Desk the newest letter, as before
//  10 Pe'ah           unchanged
//
// A card is { key, date, href, title, deck, location, cta }: small-caps
// location line, title, italic deck (the piece's own deck where it has one).
import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { isSeriesCompanion } from './study-series.js';
import { postHref } from './post-href.js';
import { groupOf } from '../data/blog-groups.js';
import { SKINS, HOUSE_SKIN, sectionOfPost, skinOf } from '../data/series-skins.js';
import { locationOf } from './nav-location.js';
import { liveInvestigations } from '../data/investigations.js';
import { doctrines as doctrinePairs } from '../data/doctrines.data.js';
import { v2For } from '../data/doctrine-v2.js';
import { chains } from '../data/on-these-two/chains.data.js';
import { doctrines as greekDoctrines } from '../data/borrowed-words-page.js';
import { doctrines as greekLinkDoctrines } from '../data/borrowed-words.js';
import { words as lexiconWords, terms as lexiconTerms, slugify as lexSlug } from '../data/legal-lexicon.js';
import { hebrewWordStudies } from '../data/hebrew-word-studies.js';
import { PATHWAYS } from '../data/pathways.js';
import { courtroom, fiveTitles, pulpitBuried, oneThrone } from '../data/books.js';
import { TRILOGIES } from '../data/trilogies.js';
import pageDates from '../data/page-dates.json';
import { featuredPicks } from './home-pieces.js';
import {
  periodAt, slotSchedule, rotatingCategorySchedule, interleave, EPOCH_MS, PERIOD_MS,
} from './rotation-math.js';

// How many turns ahead the page carries, so it keeps turning in the browser
// even if the daily build stops for a while (15 turns = 30 days).
export const WINDOW_TURNS = 15;

const byDate = (a, b) => (a.date ?? '').localeCompare(b.date ?? '');
const stable = (list) => list.map((x, i) => ({ x, i })).sort((a, b) => byDate(a.x, b.x) || a.i - b.i).map((o) => o.x);
const norm = (h) => h.replace(/\/$/, '') || '/';
const pageRows = (section) => pageDates.pages.filter((p) => p.section === section);
const pageByRoute = Object.fromEntries(pageDates.pages.map((p) => [norm(p.route), p]));

// ── COUNTERFEIT: the categories of the Counterfeits tab, in menu order. `href`
// is the category's front page (left out of its own pool); `pieces()` lists it.
function counterfeitCategories(posts, homeList) {
  const fromPages = (section, hub) => pageRows(section)
    .filter((p) => norm(p.route) !== hub)
    .map((p) => ({ key: `page:${p.route}`, date: p.date, href: p.route, title: p.title, deck: p.deck }));
  const fromHome = (section) => homeList.filter((p) => p.section === section)
    .map((p) => ({ key: p.key, date: p.date, href: p.href, title: p.title, deck: p.deck }));
  // Spirit of Truth or Seducing Spirits? — its ten chapters are the /studies
  // pages its own page links to as cards.
  const codSrc = fs.readFileSync(path.join(process.cwd(), 'src/pages/christian-or-demonic.astro'), 'utf-8');
  const codRoutes = [...codSrc.matchAll(/<a href="(\/studies\/[^"]+)" class="cod-card"/g)].map((m) => norm(m[1]));
  // Greek Influence — the short question each word carries on the doctrine pages.
  const greekLine = Object.fromEntries(greekLinkDoctrines.flatMap((d) => d.words.map((w) => [w.id, w.linkLabel])));
  const counterfeitPosts = posts.filter((p) => (p.data.home || '').startsWith('/counterfeit'));
  return [
    { name: 'Doctrines', pieces: () => doctrinePairs.map((pair) => {
      const v2 = v2For(pair);
      const e = pair.departure;
      return { key: `departure:${e.slug}`, href: `/doctrines/the-departure/${e.slug}`, title: e.title, deck: v2 ? v2.departure.subtitle : e.deck };
    }) },
    { name: 'Foreign Fire', pieces: () => fromPages('foreign-fire', '/foreign-fire') },
    { name: 'Sun Worship', pieces: () => fromPages('sun-worship', '/sun-worship') },
    { name: 'Catholicism in Plain Sight', pieces: () => fromPages('catholicism', '/catholicism') },
    { name: 'Hollywood', pieces: () => fromHome('hollywood') },
    { name: 'American Idolatry', pieces: () => fromPages('american-idolatry', '/american-idolatry') },
    { name: 'Unmasking the Holidays', pieces: () => fromPages('holidays', '/holidays') },
    { name: 'Spirit of Truth or Seducing Spirits?', pieces: () => codRoutes.map((r) => {
      const p = pageByRoute[r];
      return { key: `page:${r}`, date: p?.date, href: r, title: p?.title ?? r, deck: p?.deck ?? '' };
    }) },
    { name: 'The Paper Trail', pieces: () => chains.map((c) => ({
      key: `chain:${c.id}`, href: `/on-these-two#${c.id}`, title: `“${c.saying}”`, deck: c.verdict?.finding ?? '',
    })) },
    { name: 'Greek Influence', pieces: () => greekDoctrines.flatMap((d) => d.words.map((w) => ({
      key: `greek:${w.id}`, href: `/doctrines/borrowed-words/#${w.id}`, title: `${w.greek} — “${w.kjv}”`, deck: greekLine[w.id] ?? '',
    }))) },
    { name: 'Counterfeit', pieces: () => [
      ...fromPages('counterfeit', '/counterfeit'),
      ...counterfeitPosts.map((p) => ({ key: `post:${p.slug}`, date: iso(p.data.date), href: postHref(p), title: p.data.title, deck: p.data.deck || p.data.subtitle || '' })),
    ] },
  ];
}

// ── BOOK CHAPTERS: the books named in the brief, in shelf order. A book with
// no chapter on the site is left out and reported (missingBooks).
const BOOK_CHAPTER_BOOKS = [
  { name: 'The Courtroom of Heaven', chapters: courtroom.map((c) => ({ title: c.title, deck: c.subtitle, href: `/books/revelation#chapter-${c.num}` })) },
  { name: 'Five Titles, One Christ', chapters: fiveTitles },
  { name: 'What the Pulpit Buried', chapters: pulpitBuried },
  { name: 'One God, One Name, One Throne', chapters: oneThrone },
];

const BEREAN_ORDER = ['Trinity', 'Parable', 'Trilogy', 'Quick Scroll'];
const TRINITY_FILES = ['Trinity Files', 'The Trinity Files'];

const iso = (d) => (d == null || d === '' ? null : d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));

/** Build every pool. `homeList` is homePieces() (the homepage's piece list). */
export async function buildPools(homeList) {
  const posts = await getCollection('posts', (p) => p.data.draft !== true && !p.data.unlisted && !p.data.companionOf && !isSeriesCompanion(p));
  const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
  const postCard = (p, extra = {}) => ({
    key: `post:${p.slug}`, date: iso(p.data.date), href: postHref(p), title: p.data.title,
    deck: p.data.deck || p.data.subtitle || '', ...extra,
  });

  // 1 Investigations — file order.
  const investigations = liveInvestigations().map((inv) => ({
    key: `inv:${inv.slug}`, href: `/investigations/${inv.slug}`, title: inv.title, deck: inv.deck,
    cta: inv.enterLabel || 'Enter the orbit',
  }));

  // 2 Counterfeit — each category oldest first, spread evenly through the pass.
  const cats = counterfeitCategories(posts, homeList).map((c) => ({ name: c.name, items: stable(c.pieces()) }));
  const counterfeit = interleave(cats.map((c) => c.items.map((it) => ({ ...it, location: ['Counterfeits', c.name] }))));

  // 3 Lexicon — Legal Lexicon entries with a word page, in entry order.
  const gloss = Object.fromEntries(lexiconTerms.map((t) => [String(t.n), t.gloss]));
  const lexicon = Object.values(lexiconWords)
    .sort((a, b) => Number(a.n) - Number(b.n))
    .map((w) => ({ key: `lex:${w.n}`, href: `/torah/legal-lexicon/${lexSlug(w.term)}`, title: w.term, deck: gloss[String(w.n)] || w.courtroomWord || '' }));

  // 4 Hebrew Tongue — the section's studies, then the word studies.
  const seenHebrew = new Set();
  const hebrew = stable([
    ...homeList.filter((p) => p.section === 'hebrew' && norm(p.href) !== '/hebrew')
      .map((p) => ({ key: p.key, date: p.date, href: p.href, title: p.title, deck: p.deck })),
    ...hebrewWordStudies.map((s) => ({ key: `hword:${s.slug}`, href: `/hebrew/words/${s.slug}`, title: s.title, deck: s.subtitle })),
  ]).filter((p) => !seenHebrew.has(norm(p.href)) && seenHebrew.add(norm(p.href)));

  // 5 Calendar — every Calendar piece, oldest first.
  const calendar = stable(homeList.filter((p) => p.section === 'calendar' && norm(p.href) !== '/calendar')
    .map((p) => ({ key: p.key, date: p.date, href: p.href, title: p.title, deck: p.deck })));

  // 6 Pathway — every active pathway, in pathway order.
  const pathway = PATHWAYS.filter((p) => p.status === 'active')
    .map((p) => ({ key: `pathway:${p.slug}`, href: p.route, title: p.name, deck: p.tagline }));

  // 7 Book Chapters — chapter order within each book, books spread through the pass.
  const books = BOOK_CHAPTER_BOOKS.map((b) => ({
    name: b.name,
    items: b.chapters.map((c) => {
      const post = c.href.startsWith('/blog/') ? postBySlug[c.href.slice('/blog/'.length)] : null;
      if (c.href.startsWith('/blog/') && !post) return null; // chapter not on the site (draft / missing)
      return {
        key: `chapter:${c.href}`,
        href: post ? postHref(post) : c.href,
        title: c.title,
        deck: post?.data.deck || c.deck || c.topic || '',
        location: ['Books', b.name],
      };
    }).filter(Boolean),
  }));
  const missingBooks = books.filter((b) => b.items.length === 0).map((b) => b.name);
  const bookChapters = interleave(books.filter((b) => b.items.length > 0).map((b) => b.items));

  // 8 Berean Studies — four pools.
  const trinity = stable(posts.filter((p) => p.slug.startsWith('trinity-files-') || TRINITY_FILES.includes(p.data.category))
    .map((p) => postCard(p)));
  const parable = stable(posts.filter((p) => sectionOfPost(p, groupOf(p.slug)) === 'parables')
    .map((p) => postCard(p, { cta: 'Read the Parable' })));
  const trilogy = [...TRILOGIES].reverse() // trilogies.js is newest first
    .map((t) => ({ key: `trilogy:${t.id}`, href: `/trilogies#${t.id}`, title: t.title, deck: t.line || '', cta: 'Read the Trilogy' }));
  const quickScroll = stable(posts.filter((p) => p.data.category === 'The Quick Scroll')
    .map((p) => postCard(p, { cta: 'Read the Book' })));
  const berean = [trinity, parable, trilogy, quickScroll].map((pool, i) =>
    pool.map((it) => ({ ...it, location: ['Berean Studies', BEREAN_ORDER[i]] })));

  return { investigations, counterfeit, lexicon, hebrew, calendar, pathway, bookChapters, berean, missingBooks, counterfeitCategories: cats };
}

// Each rotating slot: its pool, the card's look, and its fixed location line.
function slotDefs(pools) {
  const fixed = (href, name) => locationOf(href, name);
  return [
    { id: 'investigations', pool: pools.investigations, skin: SKINS.investigations, symbol: 'investigations', location: fixed('/investigations', 'Investigations'), cta: 'Enter the Case' },
    { id: 'counterfeit', pool: pools.counterfeit, skin: { ...HOUSE_SKIN, accent: '#c0502e', topRule: '#c0502e' }, symbol: 'foreign-fire', cta: 'Read the Study' },
    { id: 'lexicon', pool: pools.lexicon, skin: SKINS['legal-lexicon'], symbol: 'symbol-lexicon', location: fixed('/torah/legal-lexicon', 'Legal Lexicon'), cta: 'Read the Entry' },
    { id: 'hebrew', pool: pools.hebrew, skin: SKINS.hebrew, symbol: 'hebrew', location: fixed('/hebrew', 'The Hebrew Tongue'), cta: 'Read the Study' },
    { id: 'calendar', pool: pools.calendar, skin: SKINS.calendar, symbol: 'calendar', location: fixed('/calendar', 'Calendar'), cta: 'Read the Study' },
    { id: 'pathway', pool: pools.pathway, skin: SKINS['pathway-name-and-nature'], symbol: 'pathway', location: fixed('/pathway', 'Pathway'), cta: 'Enter Pathway' },
    { id: 'books', pool: pools.bookChapters, skin: SKINS.books, symbol: 'books', cta: 'Read the Chapter' },
  ];
}

/**
 * The front page's slots at time `now`, plus the browser payload that lets the
 * page turn on its own for the next WINDOW_TURNS turns.
 * Returns { slots: [{ id, skin, symbol, card }], payload, pools }.
 */
export async function frontSlots(homeList, now = Date.now()) {
  const pools = await buildPools(homeList);
  const p0 = periodAt(now);
  const last = p0 + WINDOW_TURNS - 1;

  const items = [];
  const indexOf = new Map();
  const ref = (card) => {
    if (!card) return -1;
    const k = JSON.stringify(card);
    if (!indexOf.has(k)) { indexOf.set(k, items.length); items.push(card); }
    return indexOf.get(k);
  };
  const finish = (def, it) => it && {
    href: it.href, title: it.title, deck: it.deck || '',
    location: it.location || def.location || [], cta: it.cta || def.cta,
  };

  const slots = [];
  const seqs = [];
  for (const def of slotDefs(pools)) {
    const sched = slotSchedule(def.pool, p0, last).map((it) => finish(def, it));
    slots.push({ id: def.id, skin: def.skin, symbol: def.symbol, card: sched[0] });
    seqs.push({ id: def.id, seq: sched.map(ref) });
  }
  const bereanDef = { cta: 'Read the Study' };
  const bSched = rotatingCategorySchedule(pools.berean, p0, last).map(({ item }) => finish(bereanDef, item));
  slots.push({ id: 'berean', skin: skinOf('berean-studies'), symbol: 'studies', card: bSched[0] });
  seqs.push({ id: 'berean', seq: bSched.map(ref) });

  // 9 The Watchman's Desk and 10 Pe'ah — the newest entry of each, picked as
  // before (a pin first, else the newest); they turn when a new one is loaded.
  const newest = (section) => featuredPicks(homeList.filter((p) => p.section === section))[0] ?? null;
  const fixedCards = [newest('watchmans-desk'), newest('peah')].filter(Boolean);

  const payload = { epoch: EPOCH_MS, period: PERIOD_MS, start: p0, slots: seqs, items };
  return { slots, fixedCards, payload, pools };
}

/** Pools that came up empty or with one item — reported to Dutch. */
export function thinPools(pools) {
  const named = {
    Investigations: pools.investigations, Counterfeit: pools.counterfeit, Lexicon: pools.lexicon,
    'Hebrew Tongue': pools.hebrew, Calendar: pools.calendar, Pathway: pools.pathway, 'Book Chapters': pools.bookChapters,
    ...Object.fromEntries(BEREAN_ORDER.map((n, i) => [`Berean Studies › ${n}`, pools.berean[i]])),
    ...Object.fromEntries(pools.counterfeitCategories.map((c) => [`Counterfeit › ${c.name}`, c.items])),
  };
  return Object.entries(named).filter(([, list]) => list.length <= 1).map(([name, list]) => `${name} (${list.length})`);
}
