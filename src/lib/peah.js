// peah 1212 V8.js
// V8 (Pe'ah Verse Counter 1212 V1): peahCoverage(entries, { wholeBooks }) also returns
// coverage.verses -> { covered, total }: every verse the entries cover, each verse once,
// over the whole KJV (31,102, summed from verse-counts.json, never typed). A book named in
// wholeBooks (Esther, from src/data/esther-notice.js) counts as one block: every chapter
// and verse complete, and any entry for it is not counted a second time.
// V7 (Dutch 1205, Pe'ah as a commentary): coverage is back, as COMPLETE MARKS, not
// percentages. peahCoverage(entries) reads each entry's main reference (the part
// before any semicolon, the same passage it files under) and marks every verse
// in its range covered, across chapters when the range runs on. A chapter is
// complete when every verse in it is covered; a book is complete when every one
// of its chapters is. Verse totals come from src/data/bible/verse-counts.json
// (the pinned KJV, generated, never hand-edited). Nothing to maintain by hand:
// a chapter marks itself complete the day its last verse gets an entry.
// V6 (Dutch 1017, the twelve topics): PEAH_SUBJECTS becomes PEAH_TOPICS — twelve
// values, approved by Dutch — and the entry field is `topic` (was `group`). Every
// entry carries exactly one; the content schema fails the build on a blank or an
// unknown value and names the file.
// V5 (Pe'ah Page Redesign 1017 V1): peahAdded(data) — the day an entry went onto
// the site (`added`, else `date`), for the /peah Newest band and sort; and
// isNewTestament(bookIndex) for the Book menu's two headings.
// V4: a reference naming two passages ("Luke 1:33; 1 Corinthians 15:24") files
// and sorts by the FIRST one, the part before the semicolon. The displayed title
// still shows the whole reference.
// V3: bookCoverage() and the verse-count check are gone — the drop-down now
// counts entries per book (in the index). The parser keeps every V2 change.
// V2: the reference parser takes single-chapter books ("Jude 5", "Jude 24-25"),
// book aliases ("Psalms" for "Psalm"), and keeps a range's end.
// Pe'ah helpers, shared by the /peah index, the entry pages and the card.
//   peahTitle(data)       the displayed title: `reference — title`. The file's
//                         own `title` stays plain.
//   parsePeahRef(entry)   { book, heading, bookIndex, bookSlug, chapter, verse,
//                         chapterEnd, verseEnd, crossChapter } from the entry's
//                         `reference`. A range ("8:16–17", en dash or hyphen)
//                         sorts by its first verse. A book not in src/data/bible-books.js, or a
//                         reference that will not parse, FAILS THE BUILD and
//                         names the file.
//   PEAH_TOPICS           the twelve topic values, in menu order.
//   slugify(s)            "1 John" -> "1-john", "Calendar and Feasts" ->
//                         "calendar-and-feasts" (the ?book= / ?subject= values).
import { BIBLE_BOOKS, BOOK_ALIAS, SINGLE_CHAPTER, bookHeading } from '../data/bible-books.js';
import VERSE_COUNTS from '../data/bible/verse-counts.json' with { type: 'json' };

// THE PE'AH TOPICS, in Topic-menu order. Every entry's `topic` is exactly one
// of these, REUSED CHARACTER FOR CHARACTER — any change of case, spacing or
// wording would split one topic into two menu entries, so the content schema
// (src/content/config.ts) rejects anything not on this list, and a blank. The
// /peah Topic menu is generated from this list and the entries; never hand-
// maintain a topic list anywhere else.
export const PEAH_TOPICS = [
  'Law',
  'One God',
  'Messiah',
  'Calendar and Feasts',
  'Prophecy',
  'Scripture',
  'Covenant and Deliverance',
  'Names and Hebrew Words',
  'Priesthood and Temple',
  'Kingdom and Resurrection',
  'Counterfeit Teachings',
  'Walking It Out',
];

export const peahTitle = (d) => `${d.reference} — ${d.title}`;

// The day the entry went onto the site: `added`, else its `date`.
export const peahAdded = (d) => d.added ?? d.date;

// Matthew opens the New Testament in src/data/bible-books.js.
export const isNewTestament = (bookIndex) => bookIndex >= BIBLE_BOOKS.indexOf('Matthew');

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const RANGE = '\\s*[–-]\\s*';
// Book chapter:verse, optionally -verse or -chapter:verse.
const WITH_CHAPTER = new RegExp(`^(.+?)\\s+(\\d+):(\\d+)(?:${RANGE}(?:(\\d+):)?(\\d+))?$`);
// Book verse, optionally -verse (single-chapter books only).
const VERSE_ONLY = new RegExp(`^(.+?)\\s+(\\d+)(?:${RANGE}(\\d+))?$`);

export function parsePeahRef(entry) {
  const file = `src/content/peah/${entry.id ?? entry.slug + '.md'}`;
  const ref = (entry.data.reference || '').split(';')[0].trim();
  let book, chapter, verse, chapterEnd, verseEnd;
  let m = ref.match(WITH_CHAPTER);
  if (m) {
    book = m[1];
    chapter = Number(m[2]);
    verse = Number(m[3]);
    chapterEnd = m[4] ? Number(m[4]) : chapter;
    verseEnd = m[5] ? Number(m[5]) : verse;
  } else if ((m = ref.match(VERSE_ONLY)) && SINGLE_CHAPTER.includes(BOOK_ALIAS[m[1]] || m[1])) {
    book = m[1];
    chapter = chapterEnd = 1;
    verse = Number(m[2]);
    verseEnd = m[3] ? Number(m[3]) : verse;
  } else {
    throw new Error(`Pe'ah: cannot parse reference "${ref}" in ${file} (expected "Book chapter:verse", or "Book verse" for a one-chapter book).`);
  }
  book = BOOK_ALIAS[book] || book;
  const bookIndex = BIBLE_BOOKS.indexOf(book);
  if (bookIndex < 0) {
    throw new Error(`Pe'ah: book "${book}" in ${file} is not in src/data/bible-books.js (spell it as that list does).`);
  }
  if (chapterEnd < chapter || (chapterEnd === chapter && verseEnd < verse)) {
    throw new Error(`Pe'ah: reference "${ref}" in ${file} runs backwards.`);
  }
  const heading = bookHeading(book);
  return {
    book, heading, bookIndex, bookSlug: slugify(heading),
    chapter, verse, chapterEnd, verseEnd, crossChapter: chapterEnd !== chapter,
  };
}

// ── Coverage (V7) ──────────────────────────────────────────────────────────
// verse-counts.json names books as the /peah headings do ("Psalms").
const countsFor = (book) => VERSE_COUNTS.books[bookHeading(book)] || [];
export const chaptersIn = (book) => countsFor(book).length;
export const versesIn = (book, chapter) => countsFor(book)[chapter - 1] || 0;

// entries: Pe'ah collection entries. Returns
//   coverage.chapter(book, n) -> { covered, total, complete }
//   coverage.book(book)       -> { chaptersComplete, chapters, complete }
export function peahCoverage(entries, { wholeBooks = [] } = {}) {
  const whole = new Set(wholeBooks.map(bookHeading));
  const seen = new Map(); // "Book|chapter" -> Set of verse numbers
  for (const e of entries) {
    const r = parsePeahRef(e);
    if (whole.has(bookHeading(r.book))) continue; // a whole-book treatment counts once, below
    for (let ch = r.chapter; ch <= r.chapterEnd; ch++) {
      const from = ch === r.chapter ? r.verse : 1;
      const to = Math.min(ch === r.chapterEnd ? r.verseEnd : versesIn(r.book, ch), versesIn(r.book, ch));
      const key = `${r.book}|${ch}`;
      if (!seen.has(key)) seen.set(key, new Set());
      for (let v = from; v <= to; v++) seen.get(key).add(v);
    }
  }
  const chapter = (book, n) => {
    const total = versesIn(book, n);
    const covered = whole.has(bookHeading(book)) ? total : (seen.get(`${book}|${n}`)?.size ?? 0);
    return { covered, total, complete: total > 0 && covered >= total };
  };
  const book = (b) => {
    const chapters = chaptersIn(b);
    let chaptersComplete = 0;
    for (let n = 1; n <= chapters; n++) if (chapter(b, n).complete) chaptersComplete++;
    return { chaptersComplete, chapters, complete: chapters > 0 && chaptersComplete === chapters };
  };
  const total = Object.values(VERSE_COUNTS.books).reduce((n, chs) => n + chs.reduce((a, c) => a + c, 0), 0);
  let covered = 0;
  for (const set of seen.values()) covered += set.size;
  for (const b of whole) covered += countsFor(b).reduce((a, c) => a + c, 0);
  if (covered > total) throw new Error(`peahCoverage: ${covered} verses covered is more than the ${total} in the KJV`);
  return { chapter, book, verses: { covered, total } };
}
