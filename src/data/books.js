// books.js 1223 V6
// V6 (Courtroom of Heaven Etsy Package 1223 V2): `courtroom` matched to the finished book: chapter 21's
// title, ledger and subtitle, and the ledgers of 3 and 22. Added `courtroomExtras` (introduction, exhibits
// A-E, appeals I and II, author page) for the book's own reader. Nothing else changes.
// V5 (Front Page Rotation Brief 1202 V1): `courtroom` — The Courtroom of Heaven's
// 22 chapters, moved here from books/revelation.astro (the page imports it), so
// the front page's Book Chapters slot reads every book from this one file.
// Its chapters open in the book's own reader at /books/revelation#chapter-N.
// V4: two additions for the Books collection card on the Studies index; nothing
// existing changes. `pulpitBuried` — What the Pulpit Buried's Contents, moved
// here from books/pulpit-buried.astro (the page now imports it), so all four
// chapter lists live in one file. It is deliberately NOT in ALL: its blog cards
// keep their own titles, as they always have. `BOOK_SHELF` — the four books that
// have chapters on the blog, in shelf order, each with its /books page and its
// chapter slugs; collections.js reads it (the Books collection and its labels).
// V3: added the `oneThrone` master chapter list for Volume V — One God, One Name,
// One Throne (8 chapters). Extended ROMAN to VIII. Wired oneThrone into
// masterTitleBySlug, chapterMetaBySlug, and the per-chapter description map
// (renamed to descBySlug, with bearerDescBySlug kept as an alias so existing
// imports do not break).
//
// Master chapter lists for the multi-part book studies. Each book's Contents on its
// Books page is the single source of truth; the intro pages and the blog-index card
// titles all conform to these. Order is I → VIII by `num` (never by publish date).

export const courtroom = [
  { num: 1,  title: 'Summons to the Court',         templeledger: 'Lampstands Inspected', subtitle: 'The gavel falls; the King calls all.' },
  { num: 2,  title: 'Letters as Indictments',        templeledger: 'Charges Filed',         subtitle: 'Seven charges, no defense counsel.' },
  { num: 3,  title: 'Witness of the Faithful',       templeledger: 'Martyr Blood on Altar',   subtitle: 'Blood speaks louder than swords.' },
  { num: 4,  title: 'The Throne Convened',           templeledger: 'Court Assembled',       subtitle: 'Heaven stands; earth trembles.' },
  { num: 5,  title: 'The Lamb Takes Exhibit A',      templeledger: 'Worthiness Confirmed',  subtitle: 'Wounds entered as evidence; the Scroll yields.' },
  { num: 6,  title: 'Seals Break the Case',          templeledger: 'Case Seals Broken',     subtitle: 'Each seal snaps; the case unravels.' },
  { num: 7,  title: 'Protected Under Oath',          templeledger: 'Firstfruits Sealed',    subtitle: 'Sealed in the record, shielded from sentence.' },
  { num: 8,  title: 'Trumpets Sound Contempt',       templeledger: 'Warnings Issued',       subtitle: 'Before the blaze — seven warnings on the record.' },
  { num: 9,  title: 'Woe Sentence Announced',        templeledger: 'Abyss Unsealed',        subtitle: 'When the pit breathes, the court goes silent.' },
  { num: 10, title: 'Open Scroll Testimony',         templeledger: 'Scroll Consumed',       subtitle: 'Sweet to receive, bitter to testify.' },
  { num: 11, title: 'Measured and Marked',           templeledger: 'Courts Measured',       subtitle: 'The court is measured; the remnant stands.' },
  { num: 12, title: 'War Over Custody',              templeledger: 'Dragon Cast Down',      subtitle: 'The dragon contests; the court overrules.' },
  { num: 13, title: 'False Claims Enforced',         templeledger: 'Strange Fire Offered',  subtitle: 'A forged crown demands your allegiance.' },
  { num: 14, title: 'Harvest of the Convicted',      templeledger: 'Sickle Through Vine',   subtitle: 'Ripe rebellion meets the blade.' },
  { num: 15, title: 'Bowls of Final Wrath',          templeledger: 'Bowls Emptied',         subtitle: 'Cup by cup, the sentence pours.' },
  { num: 16, title: 'It Is Done',                    templeledger: 'Final Word Spoken',     subtitle: 'Final word — no appeal.' },
  { num: 17, title: 'Babylon Found Guilty',          templeledger: 'Harlot Judged Unclean',  subtitle: 'The perfume fades; the chains hold.' },
  { num: 18, title: 'Merchants\u2019 Court Lament',  templeledger: 'Commerce Condemned',    subtitle: 'Gold weeps when idols burn.' },
  { num: 19, title: 'The Rider\u2019s Verdict',      templeledger: 'King Rides in White',   subtitle: 'Truth takes the stand; falsehood is sentenced.' },
  { num: 20, title: 'The Binding Order',             templeledger: 'Serpent Chained',       subtitle: 'Chained for a season; released for a final test.' },
  { num: 21, title: 'The Dwelling Declared',         templeledger: 'Holy City Descends',    subtitle: 'Old order vacated; every tear wiped.' },
  { num: 22, title: 'New Creation Decree',           templeledger: 'River of Life Flows',   subtitle: 'Old world ends; new dawn sings.' },
];

// What stands between the chapters in the book. `after` is the chapter it follows (0 = before chapter 1).
export const courtroomExtras = [
  {"after": 0, "id": "introduction", "code": "Intro", "kicker": "", "title": "Introduction", "subtitle": "", "filed": ""},
  {"after": 2, "id": "court-appeal-1", "code": "I", "kicker": "Court Appeal I", "title": "Jurisdiction Reassigned", "subtitle": "The Nation Is No Longer the Unit", "filed": "Filed Between Chapters 2 and 3"},
  {"after": 7, "id": "exhibit-a", "code": "A", "kicker": "Court Exhibit A", "title": "The Feast Calendar as Evidence", "subtitle": "Seven Divine Appointments, One Unfolding Story", "filed": "Filed Between Chapters 7 and 8"},
  {"after": 10, "id": "exhibit-b", "code": "B", "kicker": "Court Exhibit B", "title": "Three Cameras, One Conflict", "subtitle": "Revelation 11, 12, and 13 in Synchronized View", "filed": "Filed Between Chapters 10 and 11"},
  {"after": 12, "id": "exhibit-c", "code": "C", "kicker": "Court Exhibit C", "title": "One Enemy, Many Views", "subtitle": "Revelation Tells the Same Story More Than Once", "filed": "Filed Between Chapters 12 and 13"},
  {"after": 15, "id": "exhibit-d", "code": "D", "kicker": "Court Exhibit D", "title": "One War, Three Visions", "subtitle": "The Gathering, the Appearing, and the Execution", "filed": "Filed Between Chapters 15 and 16"},
  {"after": 16, "id": "exhibit-e", "code": "E", "kicker": "Court Exhibit E", "title": "One Story, Four Angles", "subtitle": "Babylon, the Beast, and the Kingdom", "filed": "Filed Between Chapters 16 and 17"},
  {"after": 17, "id": "court-appeal-2", "code": "II", "kicker": "Court Appeal II", "title": "Same Players, Same Roles", "subtitle": "The Court Identifies the Coalition", "filed": "Filed Between Chapters 17 and 18"},
  {"after": 22, "id": "about-the-author", "code": "—", "kicker": "", "title": "About the Author", "subtitle": "", "filed": ""},
];

export const fiveTitles = [
  { num: 1, title: 'One Held the Covenant, the Other Bled for It',        topic: 'The Bridegroom',  href: '/blog/misplaced-titles-1-bridegroom' },
  { num: 2, title: 'The Herald They Made Into the King',                  topic: 'The Gospel',      href: '/blog/the-herald-they-made-into-the-king' },
  { num: 3, title: 'The Redeemer Who Never Needed Redeeming',             topic: 'The Redeemer',    href: '/blog/the-redeemer-who-never-needed-redeeming' },
  { num: 4, title: 'He Was Named in the Will, Not the One Who Sealed It', topic: 'The Inheritance', href: '/blog/joint-heirs-with-the-king' },
  { num: 5, title: 'The Man Between the Veil and the Throne',             topic: 'The High Priest', href: '/blog/the-man-between-the-veil-and-the-throne' },
];

export const theBearer = [
  { num: 1, title: 'He Is the Light, the Son Is the Lamp',              topic: 'The Light',  href: '/blog/the-bearer-1-light-and-lamp',
    desc: 'Yahuah commanded light before there was a sun to carry it. The Son is the lamp that brings it into the world, and a lamp is always lit by something greater than itself. Part 1 of 5: The Bearer.' },
  { num: 2, title: 'He Is the Unseen, the Son Is the Image',            topic: 'The Image',  href: '/blog/the-bearer-2-unseen-and-image',
    desc: 'An image is never the one it images. No man hath seen the Father at any time — which is precisely why the Son is called His likeness. Part 2 of 5: The Bearer.' },
  { num: 3, title: 'He Is the Word, the Son Is the Flesh',              topic: 'The Word',   href: '/blog/the-bearer-3-word-and-flesh',
    desc: "A word spoken belongs to the one who speaks it. The Son carried the Father's word in flesh and said plainly that the word was not His own. Part 3 of 5: The Bearer." },
  { num: 4, title: 'He Is the Presence, the Son Is the Temple',         topic: 'The Temple', href: '/blog/the-bearer-4-presence-and-temple',
    desc: 'A temple houses the Presence. It is not the Presence. The dwelling and the One who dwells in it are never the same figure. Part 4 of 5: The Bearer.' },
  { num: 5, title: 'He Is the Plan, the Son Is the Lamb on the Altar',  topic: 'The Lamb',   href: '/blog/the-bearer-5-lamb-on-the-altar',
    desc: 'The lamb does not purpose the offering. The Father purposed it, and the Son was the price laid on the altar. Part 5 of 5: The Bearer.' },
];

// Volume V — One God, One Name, One Throne: Six More Words the Pulpit Buried.
// Six word studies, a synthesis chapter, and a closing parable.
//
// The `one-throne-` prefix is LOAD-BEARING, not decorative. This is the companion
// volume to What the Pulpit Buried, which is also a six-word excavation and already
// owns `/blog/the-whole-counsel` — its own Chapter 7 synthesis, on a different six
// words (faith, grace, justification, righteousness, mercy, sanctification). Checked
// against all existing post slugs on 26 Aug 2026: with the prefix there are no
// collisions. Drop it and chapter VII lands on top of the other book's capstone.
export const oneThrone = [
  { num: 1, title: "The Mediator's Word",       topic: 'Prayer',              href: '/blog/one-throne-1-the-mediators-word',
    desc: 'Ask a believer what prayer is and the answer is talking to God. The Hebrew palal says judgment and mediation — a man standing between and pleading. Part 1 of 8: One God, One Name, One Throne.' },
  { num: 2, title: 'The Bended Knee',           topic: 'Blessed',             href: '/blog/one-throne-2-the-bended-knee',
    desc: 'Blessed does not mean good things happened. Barak means to kneel, and every time it appears the motion runs one direction. Part 2 of 8: One God, One Name, One Throne.' },
  { num: 3, title: 'The Charge Carried Away',   topic: 'Forgive',             href: '/blog/one-throne-3-the-charge-carried-away',
    desc: 'English has one word for forgiveness. Hebrew has six, and not one of them is a feeling. Part 3 of 8: One God, One Name, One Throne.' },
  { num: 4, title: 'The Weight on the Throne',  topic: 'Glory',               href: '/blog/one-throne-4-the-weight-on-the-throne',
    desc: 'Kavod is heaviness, not brightness. Glory is the substance of the One who sits, and it was never the atmosphere in a room. Part 4 of 8: One God, One Name, One Throne.' },
  { num: 5, title: 'The Missing Mark',          topic: 'Sin',                 href: '/blog/one-throne-5-the-missing-mark',
    desc: 'To miss a mark there must be a mark. Set the Torah aside and sin has nothing left to be measured against. Part 5 of 8: One God, One Name, One Throne.' },
  { num: 6, title: 'The Counterfeit Throne',    topic: 'World',               href: '/blog/one-throne-6-the-counterfeit-throne',
    desc: "Kosmos is not the planet and not the people on it. In John's hands it is a rival order — human life organized without Yahuah. Part 6 of 8: One God, One Name, One Throne." },
  { num: 7, title: 'Six Words, One Throne',     topic: 'The Whole Counsel',   href: '/blog/one-throne-7-six-words-one-throne',
    desc: 'The six words were never separate. Misread one and the slide starts in the other five. Part 7 of 8: One God, One Name, One Throne.' },
  { num: 8, title: 'The Debt of Wendell Hollis', topic: 'The Closing Parable', href: '/blog/one-throne-8-the-debt-of-wendell-hollis',
    desc: 'A parable of two houses and the measure on the wall. A man carried his debt everywhere but the one place that could settle it. Part 8 of 8: One God, One Name, One Throne.' },
];

// Volume II — What the Pulpit Buried. Moved from books/pulpit-buried.astro (V4).
// Not in ALL below: these chapters keep their blog titles on cards.
export const pulpitBuried = [
  { num: 1, title: 'Faith',              topic: 'Emunah — the lean',                                      href: '/blog/faith-the-weight-of-what-it-means-to-believe' },
  { num: 2, title: 'Grace',              topic: 'Chen — the Judge\'s favorable regard',                   href: '/blog/grace-the-disposition-of-the-judge' },
  { num: 3, title: 'Righteousness',      topic: 'Tsedaqah — alignment with the standard',                 href: '/blog/righteousness-the-standard-and-the-measuring-line' },
  { num: 4, title: 'Justification',      topic: 'Tsadaq — the verdict',                                   href: '/blog/justification-the-verdict-buried-beneath-forgiveness' },
  { num: 5, title: 'Sanctification',     topic: 'Qadash — the separation',                                href: '/blog/sanctification-the-temple-life-of-a-claimed-people' },
  { num: 6, title: 'Mercy',              topic: 'Chesed — the penalty withheld',                          href: '/blog/mercy-the-act-buried-under-a-feeling' },
  { num: 7, title: 'The Whole Counsel',  topic: 'Unearthing the Complete Picture from the Dig Site',      href: '/blog/the-whole-counsel',                               capstone: true },
  { num: 8, title: 'The Parable of Ned', topic: 'A courtroom parable to close the dig',                   href: '/blog/the-case-of-ned-goodman',                         closing: true },
];

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
export const roman = (n) => ROMAN[n] || String(n);

const slugOf = (href) => href.replace('/blog/', '');

// The Books collection's shelf (Studies index -> /blog/c/books). One row per book
// that has chapters on the blog, in the /books shelf's order. `name` is the label
// every chapter card of that book prints; title/subtitle/accent match /books.
export const BOOK_SHELF = [
  { key: 'five-titles', name: 'Five Titles, One Christ', subtitle: 'How One Doctrine Erased the Father and Crowned the Son With Titles That Were Never His',
    accent: '#C9A961', href: '/books/five-titles', chapters: fiveTitles },
  { key: 'pulpit-buried', name: 'What the Pulpit Buried', subtitle: 'Six Hebrew Words Lost Beneath Centuries of Tradition',
    accent: '#B87333', href: '/books/pulpit-buried', chapters: pulpitBuried },
  { key: 'the-bearer', name: 'The Bearer', subtitle: 'Seeing the Father in the One Who Carries Him',
    accent: '#CE8E3F', href: '/books/the-bearer', chapters: theBearer },
  { key: 'one-god-one-name-one-throne', name: 'One God, One Name, One Throne', subtitle: 'Six More Words the Pulpit Buried',
    accent: '#B87333', href: '/books/one-god-one-name-one-throne', chapters: oneThrone },
].map((b) => ({ ...b, slugs: b.chapters.map((c) => slugOf(c.href)) }));

const ALL = [...fiveTitles, ...theBearer, ...oneThrone];

// slug -> master chapter title. Wherever a chapter of any of these books is shown as a
// card (intro pages, blog index), display this instead of the blog's own title.
export const masterTitleBySlug = Object.fromEntries(
  ALL.map((c) => [slugOf(c.href), c.title])
);

// slug -> full Contents-master meta (title, topic, num). The intro pages select and
// order chapters off the posts' series/seriesOrder frontmatter, then pull canonical
// titles/topics from here (never from the blog title or publish date).
export const chapterMetaBySlug = Object.fromEntries(
  ALL.map((c) => [slugOf(c.href), { title: c.title, topic: c.topic, num: c.num }])
);

// slug -> Contents-master chapter description, where the book supplies one. The Bearer
// and One God, One Name, One Throne carry per-chapter blurbs here; Five Titles blurbs
// live on the posts.
export const descBySlug = Object.fromEntries(
  ALL.filter((c) => c.desc).map((c) => [slugOf(c.href), c.desc])
);

// Back-compat alias for existing imports. NOTE: this map is no longer Bearer-only —
// it carries every book's blurbs. Callers key it by slug AFTER selecting their own
// chapters by series (see trinity/bearer.astro), so the extra keys are inert. Prefer
// `descBySlug` in new code.
export const bearerDescBySlug = descBySlug;
