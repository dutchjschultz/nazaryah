// section-cards 1223 V2.js
// V2 (Dutch 1223): One Letter Changes Everything joins the Trinity list (/trinity/letters).
// V1 (Dutch 1216): the one list of what sits under Torah and under Trinity.
//
// Read by the header menu (src/data/nav.js) and checked against the cards on
// /torah and /trinity after every build (scripts/check-section-cards.mjs).
// Add a card to either page: add it here too, or the build prints a warning.
// Label = the page's own title (its <h1>), the standing menu rule. Legal Lexicon
// keeps the short name it has under Lexicons.

export const torahCards = [
  { label: 'Torah Testimonies', href: '/torah/testimonies', desc: 'The passages used to abolish the Law, each returned to its own argument.' },
  { label: 'Legal Lexicon', href: '/torah/legal-lexicon', desc: 'The courtroom words of Scripture, defined from the Law.' },
  { label: 'Paul’s Laws', href: '/torah/pauls-laws', desc: 'One word, ten jobs. Separate them and Romans stops contradicting itself.' },
  { label: 'Abolition Problems', href: '/torah/abolition-problems', desc: 'Verses the abolitionist must explain.' },
];

export const trinityCards = [
  { label: 'Trinity Files', href: '/trinity/files', desc: 'Every verse used to defend the doctrine, examined one file at a time.' },
  { label: 'The Foundations', href: '/foundations', desc: 'The arguments that come up in verse after verse, answered once, in full.' },
  { label: 'Trinity Problems', href: '/trinity/trinity-problems', desc: 'Verses the Trinitarian must explain.' },
  { label: 'Five Titles, One Christ', href: '/trinity/roles', desc: 'Five titles the church gave to the wrong one.' },
  { label: 'The Bearer', href: '/trinity/bearer', desc: 'The one who carries the Father is not the Father.' },
  { label: 'Trinity History', href: '/trinity/history', desc: 'The historic trail, from Babel to Nicaea and the Reformation.' },
  { label: 'One Letter Changes Everything', href: '/trinity/letters', desc: 'The Father and the Son, seen in the front letter of a Hebrew word.' },
];
