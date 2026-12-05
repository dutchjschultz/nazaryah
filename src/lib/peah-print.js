// peah-print 1205 V1.js
// V1 (Dutch 1205): groups the Pe'ah entries for the print pages
// (src/pages/peah/print/...): books in Bible order, then chapters, then entries
// by verse, the same order as /peah. Each book carries its coverage and each
// chapter its theme and coverage, read from src/lib/peah.js.
import { getCollection } from 'astro:content';
import { parsePeahRef, peahCoverage } from './peah.js';
import { chapterTheme } from '../data/peah-chapter-themes.js';

export async function peahBooks() {
  const all = await getCollection('peah', ({ data }) => data.draft !== true);
  const coverage = peahCoverage(all);
  const sorted = all
    .map((e) => ({ e, ref: parsePeahRef(e) }))
    .sort((a, b) =>
      a.ref.bookIndex - b.ref.bookIndex ||
      a.ref.chapter - b.ref.chapter ||
      a.ref.verse - b.ref.verse ||
      a.e.data.title.localeCompare(b.e.data.title));
  const books = [];
  for (const { e, ref } of sorted) {
    let b = books[books.length - 1];
    if (!b || b.slug !== ref.bookSlug) {
      b = { slug: ref.bookSlug, name: ref.heading, complete: coverage.book(ref.book).complete, chapters: [] };
      books.push(b);
    }
    let c = b.chapters[b.chapters.length - 1];
    if (!c || c.n !== ref.chapter) {
      c = { n: ref.chapter, theme: chapterTheme(ref.book, ref.chapter), cov: coverage.chapter(ref.book, ref.chapter), items: [] };
      b.chapters.push(c);
    }
    c.items.push(e);
  }
  return books;
}
