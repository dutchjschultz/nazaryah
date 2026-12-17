// investigations 1204 V15.js
// V15: Why Was He Sent? goes live — nucleus + eight witnesses, the columns shape
// (four left, four right), placed after The Tree in the Midst. Witness blurbs are
// the hub's own "Eight Answers, One Work" lines; anchors are each study's epigraph.
// V14: The Tree in the Midst goes live — nucleus + five witnesses, the columns shape
// (three left, two right), placed after The Trees of Judges. Witness blurbs are the
// hub's own "Five Witnesses" lines; card lines as Dutch gave them.
// V13: The Trees of Judges goes live — nucleus + four witnesses (The Vine, The Fig
// Tree, The Olive Tree, The Bramble), the orbit shape, placed after The Sealed Count.
// Witness blurbs are the hub's own "Four Witnesses" lines.
// V12 (Spoken in Hebrew Replace and Add 1014): Spoken in Hebrew gains Witness
// Eight · Heard — The Tongue of Heaven (Acts 26:14 / Zephaniah 3:9); eight
// witnesses, four a side. Witness Two's passage moves off Acts 26:14 (now Witness
// Eight's) to Acts 22:2; every blurb re-read from the rewritten hub.
// V11: The Sealed Count goes live — nucleus + five witnesses, the columns shape
// (three left, two right), placed after Spoken in Hebrew. Its nucleus carries the
// optional passage/anchor lines (ConvergingColumns V3).
// V10: Spoken in Hebrew question reads "Seven witnesses answer."; Witness Seven's
// blurb is now the hub study's own line for it (the V8 rule: blurbs are the
// hub's descriptions).
// V9: Spoken in Hebrew gains Witness Seven · Names — Two Names, One Man (Acts 13:9 /
// Genesis 17:5). Already the columns shape; the card takes the next slot (left
// column four, right three). No other witness, and no hub text, changed.
// V8: Spoken in Hebrew joins the file — the second 'columns' case, six witnesses
// (three a side). New optional field `orderNote`: the small line under the
// columns. It was hard-coded "Numbered in sermon order", true only of The
// Mountain Message, which keeps that wording as the default. Witness blurbs are
// the hub's own one-line descriptions of its six witnesses; the nucleus blurb is
// the hub's claim paragraph.
// V7: new field `shortTitle` on every investigation — the name printed as the
// gold label on the study card of every piece in the case (hub and witnesses),
// in place of the study's own topic category. Read through cardLabelOf() in
// src/data/collections.js; the studies' frontmatter category is untouched.
// V6: new field `teaching` on every investigation — the false teaching the case
// answers, stated as the church states it. Rendered on the index card above the
// question, under the label "The teaching on trial". The End Times Gap's fourth
// witness renamed to name the operation, not the result: Doubled / The Second
// War -> Split / The Split Oracle (the set now reads Paused, Postponed,
// Delayed, Split); its blurb rewritten to match. Link line stays Gog and Magog.
// V5: The End Times Gap goes live. soon -> false; the nucleus and all four
// witnesses resolve (The Seventieth Week, The Reign Is Now, The Short Season,
// Gog and Magog), and each witness now carries its `study` link line. Its
// question field asks a question, so the index card matches its siblings. New
// optional field `nucleusStyle`: 'broken' draws the nucleus as a ring with a
// wedge cut out (Orbit.astro). Absent = the closed circle, unchanged.
// V4: added `enterLabel`, the words on the index card's link. It was hard-coded
// as "Enter the orbit" on the index, which is layout-specific and stopped being
// true the moment a second shape existed. It is a field here now. The Living
// Temple and The End Times Gap keep "Enter the orbit" exactly; the columns case
// reads "Enter the case".
// V3: The Mountain Message joins the file, and with it a second SHAPE. The orbit
// ring was built for four witnesses; ten do not fit it and their cards carry four
// lines rather than three. So an investigation now names its own layout —
// 'orbit' (the ring, the default, what The Living Temple and The End Times Gap
// keep) or 'columns' (five cards left, five right, hairlines converging on the
// nucleus). Two shapes, one data file, one route. Do not refactor either into the
// other. The V2 note below still stands unchanged.
// V2 (0825): Living Temple hrefs verified against the live post slugs; witness
// names carry the plain-English idea with the study title on the link line.
// One entry per investigation. Adding an investigation means adding an entry here —
// no new page, no new component. The dynamic route and the Topics nav both read this file.
//
// An investigation is not an association. An association is a subject tag: automatic,
// unordered, membership grows by tagging. An investigation is a curated case: it has one
// question, one nucleus study that argues the method, and three or four vantage points
// that close the case from different directions. It has an end.
//
// FIELDS
//   slug        url segment -> /investigations/[slug]
//   title       displayed name
//   shortTitle  the card label on every study in this case (collections.js)
//   deck        one line under the title, 8-14 words
//   teaching    the false teaching on trial, stated as the church states it.
//               Shown on the index card above the question.
//   question    the claim, shown in the caption when nothing is hovered
//   soon        true = listed in nav and index with a Coming Soon pill, page not built
//   layout      'orbit' (default) or 'columns' — see THE TWO SHAPES below
//   orderNote   optional, 'columns' only: the small line under the columns.
//               Absent = "Numbered in sermon order · read in any order".
//   enterLabel  the index card's link words. Not decoration: it names the shape
//               the reader is about to walk into, so it moves with `layout`.
//               A record without one falls back to "Enter the orbit".
//   nucleusStyle optional. 'broken' = the nucleus ring is drawn with a wedge
//               missing (orbit shape only). Omit for the closed circle.
//   nucleus     { label, title, href, blurb }  the centre circle
//   witnesses[] { tag, name, study?, status, href, blurb, hebrew?, passage?, anchor? }
//                 name  = the plain-English idea, what the reader is getting into
//                 study = the study's own title, shown small underneath as the link line
//                 A reader who does not know Hebrew must still know what a chip offers,
//                 so the concept leads and the title follows.
//                 status "live"    -> chip is solid, href goes to the study
//                 status "pending" -> chip is dashed, href may be "#"
//
// hebrew is optional. The Living Temple uses it because its four operations are named by
// Hebrew verbs. Investigations without a Hebrew spine leave it off.
//
// THE TWO SHAPES
//   'orbit'   — a nucleus with three or four witnesses carried round it on a ring.
//               Card face: tag, name, link line (the study title). Orbit.astro.
//   'columns' — a nucleus at centre with five cards stacked either side and a
//               hairline from each to the middle. Card face: tag, title, passage,
//               anchor. ConvergingColumns.astro.
//               `passage` and `anchor` are the third and fourth card lines and
//               belong ONLY to this shape; the ring ignores them. `anchor` is the
//               study's own masthead epigraph reference, not a fresh choice.
// The shape is chosen by size, not by taste: a ring cannot hold ten cards and a
// column pair looks thin under four. Everything else — the index card, the
// nucleus treatment, the piece count, the footer bar — is identical in both.

export const INVESTIGATIONS = [
  {
    slug: 'the-living-temple',
    title: 'The Living Temple',
    shortTitle: 'The Living Temple',
    deck: 'Four witnesses to one question, walked one at a time',
    // Optional `companion`: one related page linked above the footer bar.
    companion: { label: 'Walk the Sanctuary', href: '/sanctuary', note: 'The camp, the court, and the tent, piece by piece.' },
    layout: 'orbit',
    enterLabel: 'Enter the orbit',
    teaching:
      'You are the temple, the Spirit lives in you — handed down from the pulpit as a phrase with no teaching behind it. The believer is told a third person of a godhead has moved in, and is never shown the Most Holy Place, the High Priest who entered it, or the Torah that governs how any dwelling of Yahuah is ordered, cleansed, filled and kept.',
    question:
      'What did Yahushua actually do with the Law of Moses? Not which parts survived — what did He do to it? Scripture answers with four verbs, and the four are one house.',
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'The Living Temple',
      href: '/blog/the-living-temple',
      blurb:
        'The threefold division of the Law — moral, ceremonial, civil — is a medieval overlay, and it cannot handle a single command that does two jobs at once. Yahushua named His own method twice, in Matthew and in Daniel, and neither word means abolish.',
    },
    witnesses: [
      {
        tag: 'Witness One · Rest',
        name: 'The Offering at Rest',
        study: 'Shabath',
        hebrew: 'שבת',
        status: 'live',
        href: '/blog/shabath-the-finished-work',
        blurb:
          'Daniel says the sacrifice was caused to cease, and the verb is the Sabbath verb. What pointed forward entered its rest when the substance arrived. Rest is not abolition, and the difference is the whole argument.',
      },
      {
        tag: 'Witness Two · Fill',
        name: 'The Filled Hands',
        study: "Millu'im",
        hebrew: 'מלא',
        status: 'live',
        href: '/blog/milluim-the-filling',
        blurb:
          "Fulfil is pleroo — to fill full, not to finish off. The same filling that ordained a priest by filling his hands is what the offerings' living functions did when they were filled into the believer.",
      },
      {
        tag: 'Witness Three · Write',
        name: 'The Rewritten Law',
        study: 'The Two Tables',
        hebrew: 'כתב',
        status: 'live',
        href: '/blog/the-two-tables-and-the-book',
        blurb:
          'The same verb that cut the Law into stone writes it on the heart. Nothing was cancelled in the move. The tablet changed and the writing did not, which is what the New Covenant actually promised.',
      },
      {
        tag: 'Witness Four · Whole',
        name: 'The Undivided Heart',
        study: 'Shalom',
        hebrew: 'שלם',
        status: 'live',
        href: '/blog/shalom-whole-complete',
        blurb:
          'A carried Torah is only genuine in an undivided heart. Shalem is not a feeling and not a slogan about lacking nothing — it is the unblemished condition Yahuah required of anything brought to Him.',
      },
    ],
  },

  {
    slug: 'the-end-times-gap',
    title: 'The End Times Gap',
    shortTitle: 'The End Times Gap',
    deck: 'Four holes cut into prophecy — and who cut them',
    layout: 'orbit',
    enterLabel: 'Enter the orbit',
    teaching:
      'Nearly everything the prophets described is still ahead of us — the tribulation, the kingdom, the binding of the enemy, the last war. So the church spends its life waiting for what it was given to live in.',
    question:
      'Where did the church get a seven-year tribulation, a rebuilt temple, and a thousand-year kingdom still ahead of us? Every one of them needs a blank cut into a passage that has none.',
    soon: false,
    nucleusStyle: 'broken',
    nucleus: {
      label: 'The Nucleus',
      title: 'The End Times Gap',
      href: '/blog/the-end-times-gap',
      blurb:
        'Every believer has seen the chart: a line from the cross, then a blank stretch, then a tribulation and a kingdom. That blank is in none of the passages it claims. This study shows how the cutting works and how to test any passage for it.',
    },
    witnesses: [
      {
        tag: 'Witness One · Paused',
        name: 'The Paused Week',
        study: 'The Seventieth Week',
        status: 'live',
        href: '/blog/the-seventieth-week',
        blurb:
          "Daniel's seventieth week, lifted off the end of a counted prophecy and floated two thousand years forward. The original cut, and the one that makes every other cut possible.",
      },
      {
        tag: 'Witness Two · Postponed',
        name: 'The Postponed Kingdom',
        study: 'The Reign Is Now',
        status: 'live',
        href: '/blog/the-reign-is-now',
        blurb:
          'A thousand years moved out of this present age and set down as a future earthly reign. The prophets, the Messiah, and Peter all describe a king already seated.',
      },
      {
        tag: 'Witness Three · Delayed',
        name: 'The Delayed Binding',
        study: 'The Short Season',
        status: 'live',
        href: '/blog/the-short-season',
        blurb:
          'The chaining of the enemy pushed forward to a future date. The Messiah put it first — bind the strong man, then spoil his house — and said it while spoiling the house.',
      },
      {
        tag: 'Witness Four · Split',
        name: 'The Split Oracle',
        study: 'Gog and Magog',
        status: 'live',
        href: '/blog/gog-and-magog',
        blurb:
          'One unbroken oracle in Ezekiel, cut in half so its two ends can be set a thousand years apart. Read whole, it matches Revelation 20 detail for detail — the same names, the same gathering, the same fire.',
      },
    ],
  },

  {
    slug: 'the-mountain-message',
    title: 'The Mountain Message Christianity Never Preached',
    shortTitle: 'The Mountain Message',
    deck: 'Ten witnesses to one sermon, and the Law named at both ends',
    // Ten cards will not ride a ring, and each carries four lines rather than
    // three. This is the investigation the 'columns' shape was built for.
    layout: 'columns',
    enterLabel: 'Enter the case',
    teaching:
      'The Sermon on the Mount is the new and higher way Yahushua brought, replacing the Law He came to end — when every line of it is Torah, quoted and explained.',
    question:
      'What is the Sermon on the Mount actually made of? Not which parts are still binding — what was Yahushua quoting? Ten passages, and every one of them was already written.',
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'The Mountain Message Christianity Never Preached',
      href: '/blog/the-mountain-message',
      blurb:
        'The sermon is preached as the founding charter of a new religion, the place where a softer covenant begins. Matthew 5 through 7 is Torah exposition from beginning to end, and the law and the prophets are named by Yahushua at both ends of it. The hub states the claim; the studies prove it.',
    },
    // Sermon order, which is also the numbering. Witnesses one through five take
    // the left column, six through ten the right. `passage` is the third card
    // line, `anchor` the fourth — and `anchor` is the study's own masthead
    // epigraph reference, never chosen freshly here.
    witnesses: [
      {
        tag: 'Witness One · Quoted',
        name: 'Blessed Are',
        passage: 'Matthew 5:3-12',
        anchor: 'Psalm 1:1-2',
        status: 'live',
        href: '/blog/blessed-are',
        blurb: 'Eight blessings, eight passages already written by the prophets and the psalms.',
      },
      {
        tag: 'Witness Two · Seen',
        name: 'A City Set on a Hill',
        passage: 'Matthew 5:13-16',
        anchor: 'Deuteronomy 4:6',
        status: 'live',
        href: '/blog/a-city-set-on-a-hill',
        blurb:
          'Salt of the covenant, a lamp that makes no light of its own, and the good works Deuteronomy 4:6 already named.',
      },
      {
        tag: 'Witness Three · Settled',
        name: 'Not One Jot',
        passage: 'Matthew 5:17-20',
        anchor: 'Psalm 119:89',
        status: 'live',
        href: '/blog/not-one-jot',
        blurb: 'Fulfil means fill full, and the clock He set was heaven and earth, not the tree.',
      },
      {
        tag: 'Witness Four · Added',
        name: 'Ye Have Heard',
        passage: 'Matthew 5:21-48',
        anchor: 'Deuteronomy 4:2',
        status: 'live',
        href: '/blog/ye-have-heard',
        blurb: 'Six quotations of what men said, one of which Yahuah never said at all.',
      },
      {
        // The only card with two references, and the only one likely to wrap on
        // the passage line. Let it wrap; do not shrink the type.
        tag: 'Witness Five · Asked',
        name: 'This Is the Law and the Prophets',
        passage: 'Matthew 5:39-42 · 7:7-12',
        anchor: 'Deuteronomy 15:7-8',
        status: 'live',
        href: '/blog/this-is-the-law-and-the-prophets',
        blurb:
          'The cheek, the cloke, the second mile, the asking, and the golden rule sealed by naming the Law.',
      },
      {
        tag: 'Witness Six · Hidden',
        name: 'Enter Into Thy Closet',
        passage: 'Matthew 6:1-18',
        anchor: '1 Samuel 16:7',
        status: 'live',
        href: '/blog/enter-into-thy-closet',
        blurb: 'Alms, prayer, and fasting all kept; only the audience is corrected.',
      },
      {
        tag: 'Witness Seven · Divided',
        name: 'Ye Cannot Serve',
        passage: 'Matthew 6:19-34',
        anchor: 'Deuteronomy 8:3',
        status: 'live',
        href: '/blog/ye-cannot-serve',
        blurb: 'The evil eye is a Hebrew money idiom, and the manna was a test of walking in the Law.',
      },
      {
        tag: 'Witness Eight · Measured',
        name: 'Judge Not',
        passage: 'Matthew 7:1-6',
        anchor: 'Leviticus 19:15',
        status: 'live',
        href: '/blog/judge-not',
        blurb: 'A measure, not a ban, and the paragraph ends with the reader removing the mote.',
      },
      {
        tag: 'Witness Nine · Chosen',
        name: 'Strait Is the Gate',
        passage: 'Matthew 7:13-27',
        anchor: 'Deuteronomy 30:19',
        status: 'live',
        href: '/blog/strait-is-the-gate',
        blurb: 'Deuteronomy 30 and the Torah test for a false prophet.',
      },
      {
        tag: 'Witness Ten · Known',
        name: 'I Never Knew You',
        passage: 'Matthew 7:21-23',
        anchor: 'Psalm 40:8',
        status: 'live',
        href: '/blog/i-never-knew-you',
        blurb: 'The verdict is lawlessness, and every man rejected is inside the assembly.',
      },
    ],
  },
  {
    slug: 'spoken-in-hebrew',
    title: 'Spoken in Hebrew',
    shortTitle: 'Spoken in Hebrew',
    deck: 'The message beneath the Greek — and what the Greek carried in',
    // Eight witnesses (V12): the columns shape, four left, four right.
    layout: 'columns',
    enterLabel: 'Enter the case',
    orderNote: 'Numbered as the hub lists them · read in any order',
    teaching:
      'The New Testament was composed in Greek, and the Greek is the source: when a hard question comes up, the answer begins, “The Greek says…”',
    question:
      'Was the message of Yahushua first spoken in Greek, or in Hebrew — and what did the Greek carry in? Eight witnesses answer.',
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'Spoken in Hebrew',
      href: '/blog/spoken-in-hebrew',
      blurb:
        'The message of Yahushua was spoken in Hebrew, by Hebrews, to Hebrews, out of the Hebrew Scriptures — and, by the testimony of the earliest writers, at least part of it was first written in Hebrew. The Greek is a faithful carrier in many places, but it is a carrier.',
    },
    // The hub's order. One through three take the left column, four through six
    // the right. `anchor` is each study's own masthead epigraph reference.
    witnesses: [
      {
        tag: 'Witness One · Testified',
        name: 'The Witnesses',
        passage: 'Acts 24:5',
        anchor: 'Deuteronomy 19:15',
        status: 'live',
        href: '/blog/the-witnesses',
        blurb: 'What the earliest writers said about a Hebrew Matthew and a Hebrew letter to the Hebrews — and the late “Hebrew” texts that are not the original.',
      },
      {
        tag: 'Witness Two · Spoken',
        name: 'The Language of Judea',
        passage: 'Acts 22:2',
        anchor: 'Nehemiah 13:24',
        status: 'live',
        href: '/blog/the-language-of-judea',
        blurb: 'What Scripture itself records about the language spoken in Jerusalem, and the Hebrew words the Greek never translated.',
      },
      {
        tag: 'Witness Three · Hidden',
        name: 'Hebrew Beneath the Greek',
        passage: 'Matthew 2:23',
        anchor: 'Proverbs 25:2',
        status: 'live',
        href: '/blog/hebrew-beneath-the-greek',
        blurb: 'Hebrew sentence patterns, wordplay that only works in Hebrew, and quotations that follow the Hebrew prophets.',
      },
      {
        tag: 'Witness Four · Betrothed',
        name: 'The Bride and the Bridegroom',
        passage: 'John 14:2–3',
        anchor: 'Hosea 2:19',
        status: 'live',
        href: '/blog/the-bride-and-the-bridegroom',
        blurb: 'The marriage customs of Israel that the Greek reader could not see.',
      },
      {
        tag: 'Witness Five · Worn',
        name: 'Torah in Daily Life',
        passage: 'Matthew 9:20',
        anchor: 'Deuteronomy 6:6–7',
        status: 'live',
        href: '/blog/torah-in-daily-life',
        blurb: 'The hem, the sandal, the kinsman redeemer, the witnesses, the feast lambs — the Torah customs woven through the Gospels.',
      },
      {
        tag: 'Witness Six · Carried',
        name: 'What the Greek Carried',
        passage: 'Colossians 2:8',
        anchor: 'Exodus 23:13',
        status: 'live',
        href: '/blog/what-the-greek-carried',
        blurb: 'The Greek words that came into the New Testament already loaded with the meanings of the gods and the philosophers, and the full list on the page Words Your Bible Borrowed.',
      },
      {
        tag: 'Witness Seven · Names',
        name: 'Two Names, One Man',
        passage: 'Acts 13:9',
        anchor: 'Genesis 17:5',
        status: 'live',
        href: '/blog/two-names-one-man',
        blurb: 'Saul was never renamed. Luke says he was “also called Paul,” and the same pattern runs through Barnabas, Thomas Didymus, and Messias — Hebrew names the writers kept and glossed for Greek readers.',
      },
      {
        tag: 'Witness Eight · Heard',
        name: 'The Tongue of Heaven',
        passage: 'Acts 26:14',
        anchor: 'Zephaniah 3:9',
        status: 'live',
        href: '/blog/the-tongue-of-heaven',
        blurb: 'From the one lip before Babel to the voice on the Damascus road, the speech of heaven recorded as men heard it — in Hebrew.',
      },
    ],
  },
  {
    slug: 'the-sealed-count',
    title: 'The Sealed Count',
    shortTitle: 'The Sealed Count',
    deck: 'Five witnesses to one number, and the councils that changed it',
    // Five witnesses: the columns shape, three left, two right.
    layout: 'columns',
    enterLabel: 'Enter the case',
    orderNote: 'Numbered as the hub lists them · read in any order',
    teaching:
      'The church gave the world its Old Testament. Bishops at Hippo and Carthage decided which books belonged, and until they voted, the matter was open.',
    question:
      'Who closed the Old Testament — a church council, or the people to whom the oracles were committed? Five witnesses answer.',
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'The Sealed Count',
      href: '/blog/the-sealed-count',
      passage: 'Romans 3:2',
      anchor: 'Deuteronomy 4:2',
      blurb: 'The church inherited a sealed count of Scripture and only renumbered it.',
    },
    witnesses: [
      {
        tag: 'Witness One · Lampstand',
        name: 'The Almond Watch',
        passage: 'Exodus 25:33-34',
        anchor: 'Jeremiah 1:11-12',
        status: 'live',
        href: '/blog/the-almond-watch',
        blurb: 'Twenty-two almond cups stood watch before the Law, set in gold at Sinai.',
      },
      {
        tag: 'Witness Two · Ground',
        name: 'Letters in Stone',
        passage: 'Lamentations 2–4',
        anchor: 'Job 19:23-24',
        status: 'live',
        href: '/blog/letters-in-stone',
        blurb: "Clay, stone, and plaster from Israel's ground carry the twenty-two letters in order.",
      },
      {
        tag: 'Witness Three · Text',
        name: 'The Alphabet Psalms',
        passage: 'Psalm 119:1',
        anchor: 'Psalm 119:160',
        status: 'live',
        href: '/blog/the-alphabet-psalms',
        blurb: 'Scripture counts itself in twenty-two and gives the whole alphabet to the Law.',
      },
      {
        tag: 'Witness Four · Record',
        name: 'Twenty-Two Books',
        passage: 'Luke 24:44',
        anchor: 'Isaiah 34:16',
        status: 'live',
        href: '/blog/twenty-two-books',
        blurb: 'The count was written down three hundred years before any council met.',
      },
      {
        tag: 'Witness Five · Addition',
        name: 'The Greek Addition',
        passage: 'Romans 3:2',
        anchor: 'Proverbs 30:5-6',
        status: 'live',
        href: '/blog/the-greek-addition',
        blurb: 'The extra books came in through Greek copies that never agreed on a list.',
      },
    ],
  },
  {
    slug: 'the-trees-of-judges',
    title: 'The Trees of Judges',
    shortTitle: 'The Trees of Judges',
    deck: 'Three fruitful walks and one counterfeit',
    layout: 'orbit',
    enterLabel: 'Enter the orbit',
    teaching:
      "Jotham's riddle is a political fable and nothing more: the trees are Israel, the bramble is Abimelech, and the lesson ends in Judges 9.",
    question:
      "What do the three trees that refused the throne describe? Not a nation's politics — a believer's walk. Three trees are three parts of one walk, and the fourth is the counterfeit.",
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'The Trees of Judges',
      href: '/blog/the-trees-of-judges',
      blurb:
        "The three good trees of Jotham's riddle describe, in detail, how a believer walks. Each tree is one part of the same walk, and together they are the signs of a true believer. The bramble is the man who has none of the three and still wants the throne.",
    },
    witnesses: [
      {
        tag: 'Witness One · Entry',
        name: 'The Covenant Entry',
        study: 'The Vine',
        status: 'live',
        href: '/blog/the-vine',
        blurb: 'How a man gets in at all. The wine is the blood of the covenant, and the entry of one man cheers God and man.',
      },
      {
        tag: 'Witness Two · Law',
        name: 'The Walk in the Law',
        study: 'The Fig Tree',
        status: 'live',
        href: '/blog/the-fig-tree',
        blurb: 'How a man walks once he is in. The Law is sweet to him, and his life bears its fruit for all to see.',
      },
      {
        tag: 'Witness Three · Oil',
        name: 'The Anointed Walk',
        study: 'The Olive Tree',
        status: 'live',
        href: '/blog/the-olive-tree',
        blurb: 'What Yahuah pours into the man who walks. The oil sets him apart, makes him a light, and is spent on others.',
      },
      {
        tag: 'Witness Four · Counterfeit',
        name: 'The Counterfeit',
        study: 'The Bramble',
        status: 'live',
        href: '/blog/the-bramble',
        blurb: 'The man with none of the three. His shelter is a lie, his throne is bought, and his end is fire.',
      },
    ],
  },
  {
    slug: 'the-tree-in-the-midst',
    title: 'The Tree in the Midst',
    shortTitle: 'The Tree in the Midst',
    deck: 'Why Yahuah rebuilt the tree of life as an almond',
    // Five witnesses: the columns shape, three left, two right.
    layout: 'columns',
    enterLabel: 'Enter the case',
    orderNote: 'Numbered as the hub lists them · read in any order',
    teaching:
      'The tree of life was lost with Eden and comes back only in heaven — and the Law is the dead branch, freedom from it the living one.',
    question:
      'Where did the tree of life go after Eden? Every time Yahuah built it again, He built it as an almond, beside His Law. Five witnesses answer.',
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'The Tree in the Midst',
      href: '/blog/the-tree-in-the-midst',
      passage: 'Genesis 2:9',
      blurb: 'Every time Yahuah built the tree of life again, He built it as an almond. And every time, He set it beside His Law.',
    },
    witnesses: [
      {
        tag: 'Witness One · Eden',
        name: 'The Tree Without a Name',
        passage: 'Genesis 2:9; 3:22-24',
        anchor: 'Genesis 3:24',
        status: 'live',
        href: '/blog/the-tree-without-a-name',
        blurb: 'Eden’s tree is placed in the midst, then guarded at the east. It is kept, not destroyed, and its kind is never given.',
      },
      {
        tag: 'Witness Two · Bethel',
        name: 'The Gate at Almond',
        passage: 'Genesis 28:10-22; 35:1-15',
        anchor: 'Genesis 28:17',
        status: 'live',
        href: '/blog/the-gate-at-almond',
        blurb: 'Jacob sees the gate of heaven at Luz, the almond place, and Yahuah repeats His promise there.',
      },
      {
        tag: 'Witness Three · Lampstand',
        name: 'Rebuilt in Gold',
        passage: 'Exodus 25:31-40; 27:20-21',
        anchor: 'Exodus 25:31',
        status: 'live',
        href: '/blog/rebuilt-in-gold',
        blurb: 'Yahuah gives Moses the pattern of an almond tree of gold, set inside an Eden-shaped house, before the testimony.',
      },
      {
        tag: 'Witness Four · Rod',
        name: 'Dead Wood Lives',
        passage: 'Numbers 17; Joshua 8:33',
        anchor: 'Numbers 17:8',
        status: 'live',
        href: '/blog/dead-wood-lives',
        blurb: 'An almond rod buds, blossoms, and bears fruit overnight, and is kept with the tables of the Law.',
      },
      {
        tag: 'Witness Five · Almond',
        name: 'The Watching Tree',
        passage: 'Jeremiah 1:11-12; 31:28',
        anchor: 'Jeremiah 1:11-12',
        status: 'live',
        href: '/blog/the-watching-tree',
        blurb: 'The almond’s own name explains the pattern: Yahuah watches over His word to perform it.',
      },
    ],
  },
  {
    slug: 'why-was-he-sent',
    title: 'Why Was He Sent?',
    shortTitle: 'Why Was He Sent?',
    deck: 'Eight reasons Scripture gives for sending the Son',
    // Eight witnesses: the columns shape, four left, four right.
    layout: 'columns',
    enterLabel: 'Enter the case',
    orderNote: 'Numbered as the hub lists them · read in any order',
    teaching:
      'Jesus came down from heaven to earth to die on the cross — the cross is the reason He came.',
    question:
      'Why did Yahuah send His Son? The pulpit answers with one word. Scripture gives eight reasons, and each one holds up the others. Eight witnesses answer.',
    soon: false,
    nucleus: {
      label: 'The Nucleus',
      title: 'Why Was He Sent?',
      href: '/blog/why-was-he-sent',
      passage: 'Galatians 4:4',
      blurb: 'Born of a woman, then sent. Scripture gives eight reasons Yahuah sent His Son, and not one can be pulled out without the others falling with it.',
    },
    witnesses: [
      {
        tag: 'Witness One · Planned',
        name: 'To Fulfill the Prophets',
        passage: 'Acts 2:23; 1 Peter 1:20',
        anchor: 'Isaiah 46:10',
        status: 'live',
        href: '/blog/to-fulfill-the-prophets',
        blurb: 'The Father wrote the plan long before the Son was born, then sent Him to carry it out.',
      },
      {
        tag: 'Witness Two · Preached',
        name: 'To Preach the Kingdom',
        passage: 'Luke 4:43; Mark 1:15',
        anchor: 'Luke 4:43',
        status: 'live',
        href: '/blog/to-preach-the-kingdom',
        blurb: 'In His own words, “for therefore am I sent” — to announce the kingdom and call people to turn back.',
      },
      {
        tag: 'Witness Three · Walked',
        name: 'To Show How the Law Is Walked',
        passage: 'John 15:10; 1 John 2:6',
        anchor: 'Deuteronomy 18:18',
        status: 'live',
        href: '/blog/to-show-how-the-law-is-walked',
        blurb: 'He kept His Father’s commandments and left a pattern to follow.',
      },
      {
        tag: 'Witness Four · Offered',
        name: 'To Be the Spotless Lamb',
        passage: 'Hebrews 5:8-9; 1 Peter 1:19',
        anchor: 'Exodus 12:5',
        status: 'live',
        href: '/blog/to-be-the-spotless-lamb',
        blurb: 'A lamb had to live without blemish before it could be offered.',
      },
      {
        tag: 'Witness Five · Undone',
        name: 'To Destroy the Works of the Devil',
        passage: '1 John 3:4-8',
        anchor: 'Genesis 3:15',
        status: 'live',
        href: '/blog/to-destroy-the-works-of-the-devil',
        blurb: 'Those works are sin, and sin is the transgression of the Law.',
      },
      {
        tag: 'Witness Six · Gathered',
        name: 'To Gather Yahuah’s Scattered Sheep',
        passage: 'Matthew 15:24; John 10:16',
        anchor: 'Ezekiel 34:23',
        status: 'live',
        href: '/blog/to-gather-yahuahs-scattered-sheep',
        blurb: '“I am not sent but unto the lost sheep of the house of Israel.”',
      },
      {
        tag: 'Witness Seven · Shown',
        name: 'To Show What the Father Is Like',
        passage: 'John 14:9-10; John 17:6',
        anchor: 'Exodus 34:6',
        status: 'live',
        href: '/blog/to-show-what-the-father-is-like',
        blurb: 'He made the Father’s name and character known.',
      },
      {
        tag: 'Witness Eight · Last',
        name: 'To Be the Last Messenger',
        passage: 'Mark 12:1-9; Hebrews 1:1-2',
        anchor: 'Isaiah 5:7',
        status: 'live',
        href: '/blog/to-be-the-last-messenger',
        blurb: 'After servant upon servant, the owner of the vineyard “sent him also last.”',
      },
    ],
  },
];

// helpers
export const getInvestigation = (slug) =>
  INVESTIGATIONS.find((i) => i.slug === slug);

export const liveInvestigations = () => INVESTIGATIONS.filter((i) => !i.soon);

// count of pieces that actually resolve to a study, used for the footer line
export const liveCount = (inv) =>
  (inv.nucleus.href !== '#' ? 1 : 0) +
  inv.witnesses.filter((w) => w.status === 'live').length;
