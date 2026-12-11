// QuickScrollBook 1210 V6.jsx
// V6 (Etsy Esther Removal 1210 V1): a book with `notice: true` (Esther) reads "not used as Scripture" on its
// line and opens to the notice "Why Esther Has No Quick Scroll" with its two Foreign Fire links
// (src/data/esther-notice.js) in place of the description, facts, Quick Scroll and Pe'ah.
// V5 (Dutch 1205): twelve tabs in one straight line (quick-scroll.css V5); the first New Testament tab
// takes .qs-tab--gap so the two halves stand apart.
// V4 (Dutch 1205): a reference page, not a reading list. The seven tabs stay. The left page lists every book
// of the tab on its own line (66 in all, no twenty-two count, no grouped pairs, nothing greyed out), under the
// tab's plain group headings (Former Prophets, The Twelve, To the Assemblies ...). Each line carries its status: "Quick Scroll · N studies", or "in preparation" in plain ink. EVERY book opens on the
// right page, written or not: its group, its name, the Hebrew name with transliteration and meaning (Hebrew
// Scriptures), a one-line description, chapters and verses, then the Quick Scroll and its companions, or a line
// saying the Quick Scroll is in preparation; then its Pe'ah entries, if any, with a link into the commentary;
// then the previous and next book. With no book picked, the right page shows the tab's overview: what the
// section is, how many books, how many have a Quick Scroll.
// Facts come in `facts` (src/pages/quick-scroll/index.astro): chapters, verses, peah, peahHref, studies.
// V3 (Genesis Quick Scroll 1102): `intros` (section id -> card) puts an opening study at the head of a
// section's page, above its books. The Torah opens with Five Books, One Walk.
// V2 (Hebrews Quick Scroll 1101): the card shows the main study's subtitle under its title, when it has one.
// V1 (Quick Scroll Book Page 1029 V1): the Bible on /quick-scroll. A closed cover opens to a two-page spread;
// thumb-index tabs on the fore-edge pick a section. Deep links: #<section id> or #<book slug> open straight
// to the book, skipping the cover. Return visitors land on the open book (localStorage, guarded).
import { useEffect, useMemo, useRef, useState } from 'react';
import { ESTHER_NOTICE, estherHeading } from '../data/esther-notice.js';

const KEY = 'qs-open';
const safeGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const num = (n) => n.toLocaleString('en-US');
const plural = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`;

export default function QuickScrollBook({ canon, scrolls, intros = {}, facts = {} }) {
  const sections = useMemo(
    () => canon.flatMap((h) => h.sections.map((s) => ({ ...s, half: h.half, halfTitle: h.halfTitle, halfSub: h.halfSub }))),
    [canon]
  );
  // Every book in canon order, with its section and group, for lookups and previous / next.
  const allBooks = useMemo(
    () => sections.flatMap((s) => s.groups.flatMap((g) => g.books.map((b) => ({ ...b, secId: s.id, group: g.label ?? s.title })))),
    [sections]
  );
  const [open, setOpen] = useState(false);
  const [secId, setSecId] = useState(sections[0].id);
  const [book, setBook] = useState(null);
  const detailRef = useRef(null);
  const [jump, setJump] = useState(0);

  const fromHash = () => {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (!hash) return false;
    const sec = sections.find((s) => s.id === hash);
    if (sec) { setSecId(sec.id); setBook(null); setOpen(true); return true; }
    const b = allBooks.find((x) => x.slug === hash);
    if (b) { setSecId(b.secId); setBook(b.slug); setOpen(true); setJump((n) => n + 1); return true; }
    return false;
  };

  useEffect(() => {
    if (!fromHash() && safeGet(KEY) === '1') setOpen(true);
    const onHash = () => fromHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [sections]);

  const openBook = () => { setOpen(true); safeSet(KEY, '1'); };
  const pickSection = (id) => { setSecId(id); setBook(null); history.replaceState(null, '', `#${id}`); };
  const pickBook = (slug) => {
    const b = allBooks.find((x) => x.slug === slug);
    if (!b) return;
    setSecId(b.secId);
    setBook(slug);
    history.replaceState(null, '', `#${slug}`);
    setJump((n) => n + 1);
  };

  // Phone: the detail sits under the list, so a picked or linked book brings it into view.
  useEffect(() => {
    if (jump && window.matchMedia('(max-width: 760px)').matches) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [jump]);

  if (!open) {
    return (
      <div className="qs-wrap">
        <button type="button" className="qs-cover" onClick={openBook} aria-label="Open The Holy Scriptures">
          <span className="qs-cover-border" aria-hidden="true" />
          <span className="qs-cover-title">The Holy<br />Scriptures</span>
          <span className="qs-cover-rule" aria-hidden="true" />
          <span className="qs-cover-sub">Tanak · Brit Chadashah</span>
          <img className="qs-cover-mark" src="/images/quick-scroll-mark.png" alt="" aria-hidden="true" />
          <span className="qs-cover-open">Open</span>
        </button>
      </div>
    );
  }

  const sec = sections.find((s) => s.id === secId);
  const secBooks = sec.groups.flatMap((g) => g.books);
  const written = (slug) => !!scrolls[slug]?.main;
  const current = book ? allBooks.find((x) => x.slug === book) : null;
  const at = current ? allBooks.indexOf(current) : -1;

  return (
    <div className="qs-wrap">
      <div className="qs-book">
        <nav className="qs-tabs" aria-label="Sections of Scripture">
          {sections.map((s, i) => (
            <button
              type="button"
              key={s.id}
              className={`qs-tab qs-tab--${s.half}${i > 0 && sections[i - 1].half !== s.half ? ' qs-tab--gap' : ''}${s.id === secId ? ' is-active' : ''}`}
              style={{ '--i': i }}
              onClick={() => pickSection(s.id)}
              aria-current={s.id === secId ? 'true' : undefined}
            >
              {s.tab}
            </button>
          ))}
        </nav>

        <section className="qs-page qs-page--left">
          <p className="qs-half">{sec.halfTitle} · {sec.halfSub}</p>
          <h2 className="qs-sec-title">{sec.title}</h2>
          {intros[sec.id] && (
            <a className="qs-intro" href={intros[sec.id].url}>
              <span className="qs-intro-kicker">Read first</span>
              <span className="qs-intro-title">{intros[sec.id].title}</span>
              {intros[sec.id].deck && <span className="qs-intro-deck">{intros[sec.id].deck}</span>}
            </a>
          )}
          {sec.groups.map((g, gi) => (
            <div className="qs-grp" key={g.label ?? gi}>
              {g.label && <h3 className="qs-grp-label">{g.label}</h3>}
              <ol className="qs-list">
                {g.books.map((b) => {
                  const f = facts[b.slug] ?? {};
                  const w = written(b.slug);
                  return (
                    <li key={b.slug}>
                      <button
                        type="button"
                        className={`qs-line${book === b.slug ? ' is-active' : ''}${w ? ' is-written' : ''}`}
                        onClick={() => pickBook(b.slug)}
                        aria-pressed={book === b.slug}
                      >
                        <span className="qs-name">{b.name}</span>
                        <span className="qs-leader" aria-hidden="true" />
                        <span className="qs-stat">
                          {b.notice ? <em>not used as Scripture</em> : w ? <>Quick Scroll · {plural(f.studies, 'study', 'studies')}</> : <em>in preparation</em>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </section>

        <section className="qs-page qs-page--right" aria-live="polite" ref={detailRef}>
          {current ? (
            <BookPlate
              key={current.slug}
              b={current}
              f={facts[current.slug] ?? {}}
              scroll={scrolls[current.slug]}
              prev={allBooks[at - 1]}
              next={allBooks[at + 1]}
              onPick={pickBook}
            />
          ) : (
            <div className="qs-overview">
              <p className="qs-ref">{sec.halfTitle}</p>
              <h3 className="qs-title">{sec.title}</h3>
              <p className="qs-desc">{sec.blurb}</p>
              <p className="qs-facts">
                {plural(secBooks.length, 'book', 'books')} · {secBooks.filter((b) => written(b.slug)).length} with a Quick Scroll
              </p>
              <p className="qs-empty">Choose a book on the left.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function BookPlate({ b, f, scroll, prev, next, onPick }) {
  const main = scroll?.main;
  const comps = scroll?.companions ?? [];
  return (
    <article className="qs-detail">
      <p className="qs-ref">{b.group}</p>
      <div className="qs-plate-head">
        <h3 className="qs-title">{b.name}</h3>
        {b.heb && <span className="qs-heb" lang="he" dir="rtl">{b.heb}</span>}
      </div>
      {b.tr && (
        <p className="qs-tr">
          {b.tr}{b.means && <> · <span className="qs-means">“{b.means}”</span></>}
        </p>
      )}
      {b.notice ? (
        <>
          <h4 className="qs-sub-head">{estherHeading('Quick Scroll')}</h4>
          <p className="qs-desc">{ESTHER_NOTICE.body}</p>
          <ul className="qs-comp">
            {ESTHER_NOTICE.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </>
      ) : <>
      <p className="qs-desc">{b.desc}</p>
      <p className="qs-facts">{plural(f.chapters ?? 0, 'chapter', 'chapters')} · {plural(f.verses ?? 0, 'verse', 'verses')}</p>

      <h4 className="qs-sub-head">The Quick Scroll</h4>
      {main ? (
        <div className="qs-card">
          <a className="qs-card-title" href={main.url}>{main.title}</a>
          {main.subtitle && <p className="qs-subtitle">{main.subtitle}</p>}
          {main.deck && <p className="qs-deck">{main.deck}</p>}
          <a className="qs-read" href={main.url}>Read the Quick Scroll</a>
        </div>
      ) : (
        <p className="qs-prep">The Quick Scroll for {b.name} is in preparation.</p>
      )}

      {comps.length > 0 && (
        <>
          <h4 className="qs-sub-head">Deeper in {b.name}</h4>
          <ul className="qs-comp">
            {comps.map((c) => <li key={c.url}><a href={c.url}>{c.title}</a></li>)}
          </ul>
        </>
      )}

      {f.peah > 0 && (
        <>
          <h4 className="qs-sub-head">Pe'ah on {b.name}</h4>
          <p className="qs-peah">
            {plural(f.peah, 'verse study', 'verse studies')} in the corner of the field.{' '}
            <a href={f.peahHref}>Open them in the commentary</a>
          </p>
        </>
      )}
      </>}

      <nav className="qs-pn" aria-label="Previous and next book">
        {prev ? <button type="button" onClick={() => onPick(prev.slug)}>&larr; {prev.name}</button> : <span />}
        {next ? <button type="button" onClick={() => onPick(next.slug)}>{next.name} &rarr;</button> : <span />}
      </nav>
    </article>
  );
}
