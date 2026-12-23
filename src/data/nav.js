// nav 1222 V29.js
// V29 (Sanctuary Kids 1222 V3): the Kids Game line under Walk the Sanctuary now names all seven paths.
// V28 (Sanctuary Kids 1222 V1): the Kids Game line under Walk the Sanctuary opens /sanctuary-game-kids.
// V27 (Eden Kids 1222 V3): the Kids Game line under Eden to Patmos now names all twelve places.
// V26 (Eden Kids 1221 V2): the Kids Game line under Eden to Patmos now names Eden and The Ark, 40 questions each.
// V25 (Dutch 1221): one Games tab replaces Walk the Sanctuary and Play: Eden to Patmos and Walk the Sanctuary, each with an Adult Game and a Kids Game, then The Sanctuary in Pictures (/sanctuary) set apart as a study. It also stays in Restored Truth.
// V24 (Eden Kids 1221 V1): Play gains Eden to Patmos Kids (/eden-to-patmos-kids), under Eden to Patmos.
// V23 (Dutch 1219): new tab Walk the Sanctuary with two choices, The Sanctuary Pictures (/sanctuary) and The Badge Game (/sanctuary-game); Play keeps Eden to Patmos.
// V22 (Sanctuary game 1218 V1): Play becomes a panel tab with two games, Eden to Patmos and Walk the Sanctuary: The Badge Game (/sanctuary-game).
// V21 (Walk the Sanctuary 1216 V6): Restored Truth gains Walk the Sanctuary (/sanctuary), right after The Five Offerings.
// V20 (Eden to Patmos 1216 V2): new top tab Play (/eden-to-patmos), the Bible trivia game. Plain link, last in the row.
// V19 (Dutch 1216): TORAH and TRINITY become panel tabs like the rest, listing every
// card on their pages from src/data/section-cards.js (checked against the pages after every build).
// Each panel's header opens the section page. Trinity Problems and Abolition Problems
// leave Lexicons for their own tabs; Legal Lexicon is in both Torah and Lexicons.
// V18 (Dutch 1205): new COMMENTARY panel tab (/commentary) after Berean Studies, holding The Quick Scroll and Pe'ah. Both leave Berean Studies.
// V17 (Etsy, 1127): Pathway (/pathway) moves from Berean Studies to Restored Truth, last in the panel. Label, href, desc unchanged.
// V16 (Etsy Handoff Counterfeit 1102 V1): Counterfeits gains Counterfeit (/counterfeit), label = its h1, last in the panel.
// V15 (Quick Scroll Book Page 1029 V1): Berean Studies gains The Quick Scroll (/quick-scroll), after Studies.
// V14: Counterfeits item renamed "Spirit of Truth or Seducing Spirits?" (was Christian or Demonic?); desc names the practices with no count (Dutch 1024). Href unchanged.
// V13 (Trilogy Triptych brief 1023 V1): Berean Studies carries `trilogies: true` — its dropdown becomes a
// mega-menu with the Trilogies triptych beside the links (Header V22).
// V12 (Etsy Block Abolition Problems 1018 V1): Lexicons gains Abolition Problems
// (/torah/abolition-problems), label = its h1, directly under Trinity Problems.
// V11 (Etsy Riddles Board 1018 V1): Riddles (/riddles), label = its h1, directly
// under Close to the Hip.
// V10 (Trinity Problems Etsy Block 1014 V1): Lexicons gains Trinity Problems
// (/trinity/trinity-problems), label = its h1, under LXX vs Masoretic.
// V9 (Header — Lexicons tab, Dutch 1013): the Symbol Lexicon and LXX vs Masoretic
// top tabs are replaced by one LEXICONS panel tab holding Legal Lexicon
// (/torah/legal-lexicon — its existing page), Symbol Lexicon and LXX vs
// Masoretic, each with Dutch's one-line description. Labels are Dutch's short
// names; the Legal Lexicon and Symbol Lexicon pages carry longer h1s, so
// check-nav-titles warns on those two (flagged to Dutch). Panel sublabel
// "Words, symbols, and texts" is a placeholder, not supplied.
// V8 (Page titles 1013): labels follow the new page titles — Doctrines (was Two Roads From
// the Same Verses), Greek Influence (was Words Your Bible Borrowed), Investigations (was One
// Lie, Many Witnesses), Pathway (was the Stop being told… line); the top tab Edited After the
// Cross → LXX vs Masoretic (stacks LXX vs / Masoretic in the desktop row). URLs unchanged.
// V7: The Five Offerings joins Restored Truth (Five Offerings Etsy Block 1012 V1).
// V6: STANDING RULE (Dutch, 1012) — every dropdown item's label is the title of
// the page it opens, exactly as the page shows it (its <h1>); the page title wins.
// Twelve items renamed to match (Doctrines, Foreign Fire, Catholicism, Holidays,
// Spirit of Truth or Seducing Spirits?, the Calendar, Ekklesia, Pe'ah, Investigations,
// Pathways, Hidden Gems, Books). New menu items take their page's title.
// scripts/check-nav-titles.mjs reports any drift after a build.
// V5 (Homepage spec 1012 V3, A6): "Hebrew Word Studies" → "The Hebrew Tongue",
// matching the page it opens. NAV_DIVIDERS is the switch for the trial hairline
// between top-level tabs (A5): true shows it, false hides it.
// V4: The Symbol Lexicon moves out of Restored Truth to its own tab beside Edited
// After the Cross (Dutch).
// V3: The Symbol Lexicon joins Restored Truth (Etsy Build Sheet Symbol Lexicon 1011 V1).
// V2: Voices gets its description (Dutch)
//
// V1: header rework: seven tabs, panel menus, Doctrines in two panels
//
// The ONE source for every site menu: the desktop header row, its panels, the
// phone menu, and the footer's link list all read this file. Never hand-code a
// menu link into a component — add it here.
//
// A tab is either a plain link ({ label, href }) or a panel ({ label, links }).
// Every panel link carries { label, href, desc }. `pinned: true` sets a link
// first and apart from the links beneath it (Doctrines). A panel with more than
// six links sets them in two columns. A panel's optional `href` turns its header
// (label + sublabel) into a link to the section's front page.
//
// Descriptions: live wording kept wherever the old menus had one. New drafts
// (awaiting Dutch's approval): Doctrines, Books. Voices written by Dutch.

import { torahCards, trinityCards } from './section-cards.js';
// Doctrines points to the paired Old Paths / Departure page. Never link to one
// half of the pair from the header.
const doctrines = {
  label: 'Doctrines',
  href: '/doctrines',
  desc: 'The Old Paths and The Departure side by side: what Scripture taught and where the church left it.',
  pinned: true,
};

// A5 trial: a thin muted-gold hairline between top-level tabs. One switch.
export const NAV_DIVIDERS = false;

// The Games panel: two games, each with an adult and a kids version, then the
// Sanctuary pictures set apart as a study (`study: true` gives the group its line,
// picture icon, and tag). `label` is the page's own title (read by the location line
// and the title check); `menu` is the name shown in the panel. A line with no `href`
// shows as plain text (a game still being built): add its href the day its page goes live.
const gameGroups = [
  {
    label: 'Eden to Patmos',
    links: [
      { label: 'Eden to Patmos: A Bible Trivia Journey', menu: 'Adult Game', href: '/eden-to-patmos', desc: 'Bible trivia from Eden onward, ten quick rounds at a time.' },
      { label: 'Eden to Patmos Kids', menu: 'Kids Game', href: '/eden-to-patmos-kids', desc: 'Twelve places from Eden to Patmos, with 40 questions each for young readers.' },
    ],
  },
  {
    label: 'Walk the Sanctuary',
    links: [
      { label: 'The Badge Game', menu: 'Adult Game', href: '/sanctuary-game', desc: 'Walk the seven paths of the sanctuary and earn a badge on each.' },
      { label: 'Walk the Sanctuary Kids', menu: 'Kids Game', href: '/sanctuary-game-kids', desc: 'Seven paths to color in, with 280 questions for young readers.' },
    ],
  },
  {
    label: 'Look and Learn',
    study: true,
    tag: 'Study, not a game',
    links: [
      { label: 'Walk the Sanctuary', menu: 'The Sanctuary in Pictures', href: '/sanctuary', desc: 'The camp, the High Priest, and the Ark. Choose any piece and read what it was and what it points to.' },
    ],
  },
];

export const mainNav = [
  {
    label: 'Counterfeits',
    sublabel: 'What to expose',
    glyph: '\u{1F702}', // 🜂 alchemical fire
    links: [
      doctrines,
      { label: 'Foreign Fire', href: '/foreign-fire', desc: 'Worship Yahuah never commanded, offered at His altar anyway.' },
      { label: 'Sun Worship', href: '/sun-worship', desc: 'The oldest counterfeit, traced from Babel to Easter morning.' },
      { label: 'Catholicism in Plain Sight', href: '/catholicism', desc: 'The church that crowned itself, and the daughters who never left home.' },
      { label: 'Hollywood', href: '/hollywood', desc: 'How the screen taught a generation to cheer for wizards and witches.' },
      { label: 'American Idolatry', href: '/american-idolatry', desc: 'When the flag stands on the pulpit and the nation becomes the covenant.' },
      { label: 'Unmasking the Holidays', href: '/holidays', desc: 'Christmas, Easter, and Sunday — days the church kept that Scripture never named.' },
      { label: 'Spirit of Truth or Seducing Spirits?', href: '/christian-or-demonic', desc: 'The practices every believer inherited, held up to the text.' },
      { label: 'The Paper Trail', href: '/on-these-two', desc: 'Every false teaching traced back up the tree to the root it grew from.' },
      { label: 'Greek Influence', href: '/doctrines/borrowed-words', desc: 'The Greek behind the doctrines.' },
      { label: 'Counterfeit', href: '/counterfeit', desc: 'The five major world religions: truth kept, then turned sideways.' },
    ],
  },
  {
    label: 'Restored Truth',
    sublabel: 'The Torah path',
    glyph: '✦',
    links: [
      doctrines,
      { label: 'The Hebrew Tongue', href: '/hebrew', desc: 'Restored names, root words, and the meanings translation flattened.' },
      { label: "Yahuah's Appointed Times", href: '/calendar', desc: 'Aviv, the renewed moon, and the Sabbath, read from the lights Yahuah set in the sky.' },
      { label: 'Is This the Ekklesia?', href: '/ekklesia', desc: 'What the assembly was meant to be before it became “church.”' },
      { label: 'Cosmology', href: '/cosmology', desc: 'The shape of what Yahuah made, from the firmament above to the earth below.' },
      { label: 'The Five Offerings', href: '/five-offerings', desc: 'The five offerings of Leviticus, what each one held, and why none of them is gone.' },
      { label: 'Walk the Sanctuary', href: '/sanctuary', desc: 'The camp, the court, and the tent: every piece opens what it was and what it points to.' },
      { label: 'Pathway', href: '/pathway', desc: 'Guided walks through one subject, waymark by waymark.' },
    ],
  },
  {
    label: 'Torah',
    sublabel: 'The covenant on trial',
    glyph: '✦',
    href: '/torah',
    links: torahCards,
  },
  {
    label: 'Trinity',
    sublabel: 'A critical examination',
    glyph: '✦',
    href: '/trinity',
    links: trinityCards,
  },
  {
    label: 'Berean Studies',
    sublabel: 'Acts 17:11',
    glyph: '✦',
    href: '/blog',
    // The dropdown is a mega-menu: these links, with the Trilogies triptych beside
    // them (TrilogyTriptych size="menu", from src/data/trilogies.js).
    trilogies: true,
    links: [
      { label: 'Studies', href: '/blog/topics', desc: 'Full Bible studies, one subject at a time, sorted by topic.' },
      { label: 'Trilogies', href: '/trilogies', desc: 'Three studies that belong together. Each one opens the other two wider.' },
      { label: 'Collections', href: '/blog/collections', desc: 'Studies that outgrew the page.' },
      { label: 'The Parables', href: '/parables', desc: 'Yahushua’s parables read from the Law and the Prophets, not the pulpit.' },
      { label: 'Investigations', href: '/investigations', desc: 'One claim put on the stand and examined witness by witness.' },
      { label: 'Hidden Gems of Scripture', href: '/hidden-gems', desc: 'The verses the pulpit flips past, and what they actually say.' },
      { label: 'Close to the Hip', href: '/close-to-the-hip', desc: 'Short answers and quick insights to carry into any conversation.' },
      { label: 'Riddles', href: '/riddles', desc: 'Three verses, one logical answer. Can you find it?' },
    ],
  },
  {
    label: 'Commentary',
    sublabel: 'Book by book, verse by verse',
    glyph: '✦',
    href: '/commentary',
    links: [
      { label: 'The Quick Scroll', href: '/quick-scroll', desc: 'The Holy Scriptures, book by book.' },
      { label: "Pe'ah", href: '/peah', desc: 'A short read on one verse, one point. Fits with morning coffee.' },
    ],
  },
  {
    label: 'Lexicons',
    sublabel: 'Words, symbols, and texts',
    glyph: '✦',
    links: [
      { label: 'Legal Lexicon', href: '/torah/legal-lexicon', desc: 'The courtroom words of Scripture, defined from the Law.' },
      { label: 'Symbol Lexicon', href: '/symbol-lexicon', desc: 'New Testament symbols traced back to their Old Testament picture.' },
      { label: 'LXX vs Masoretic', href: '/edited-after-the-cross', desc: 'What the apostles read, and what was rewritten after Messiah.' },
    ],
  },
  {
    label: 'Books',
    sublabel: 'Ancient Paths Restoration Press',
    glyph: '✦',
    links: [
      { label: 'Five works. One conviction.', href: '/books', desc: 'Titles from Ancient Paths Restoration Press.' },
      { label: 'Voices', href: '/voices', desc: 'Recommended teachings and channels, each one tested against Scripture.' },
    ],
  },
  {
    label: 'Games',
    sublabel: 'For adults and for kids',
    glyph: '✦',
    groups: gameGroups,
    links: gameGroups.flatMap((g) => g.links.filter((l) => l.href)),
  },
];

// Far right of the header row, smaller type; bottom of the phone menu; footer.
// About rides with Contact: it left the main row, and every old menu destination
// must stay reachable from the header.
export const utilityNav = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
