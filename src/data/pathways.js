// pathways 1202 V1.js
// V1 (Front Page Rotation Brief 1202 V1): the pathway cards, moved here out of
// PathwayLanding.jsx so the front page's Pathway slot can read the same list.
// PathwayLanding imports it; nothing on /pathway changed. A pathway with
// status 'active' is published and joins the front-page Pathway pool.
// History: 1127 The Grave and the Gate retired; Torah Dismissal is Pathway B.
// 1129 A Pure Lip added as Pathway C.
// 1204 One Unbroken Week added as Pathway 06 (The Seven-Year Tribulation).
// 1204 The Wicked Consumed added as Pathway 04 (Hell card).
// 1205 The Garment Kept added as Pathway 15 (Imputed Righteousness).
// 1209 Faith Made Perfect added as Pathway 13 (Faith Alone).

export const PATHWAYS = [
  {
    slug: 'name-and-nature',
    letter: 'A',
    name: 'The Name and the Nature',
    tagline: 'Who is Yahuah, and how has the church been mistranslating his Name?',
    description:
      "Most Christians don't know that the Father has a personal Name — let alone what it is. We start at the very beginning, in Genesis 1, with the word everyone uses without thinking: God. Then we work our way to the Name itself, what it means, and how to call on it.",
    stops: [
      { num: 1, title: 'The One Living Elohim', status: 'active', minutes: 10 },
      { num: 2, title: 'The Name', status: 'active', minutes: 12 },
      { num: 3, title: 'Call on His Name', status: 'active', minutes: 11 },
      { num: 4, title: 'The Authority in His Name', status: 'active', minutes: 12 },
      { num: 5, title: 'The Roles of the Father and the Son', status: 'active', minutes: 12 },
      { num: 6, title: 'The Seed of the Woman', status: 'active', minutes: 14 },
      { num: 7, title: 'Trinity Proof-Texts Dismantled', status: 'active', minutes: 18 },
      { num: 8, title: 'Ruach — The Spirit', status: 'active', minutes: 16 },
      { num: 9, title: 'Lord — The Cover-Up', status: 'active', minutes: 18 },
      { num: 10, title: 'The Original Faith', status: 'active', minutes: 22 },
    ],
    status: 'active',
    route: '/pathway/name-and-nature',
    buttonText: 'Enter Pathway',
  },
  {
    slug: 'torah-dismissal',
    letter: 'B',
    name: 'Torah Dismissal',
    tagline: 'The Walk After the Door',
    description:
      'Deliverance opens it; Torah is what walking looks like. Most believers have been told the Law was nailed to the cross. Walk it back to Scripture one waymark at a time and see what the Word actually says.',
    stops: [],
    status: 'active',
    route: '/pathway/torah-dismissal',
    buttonText: 'Enter Pathway',
  },
  {
    slug: 'a-pure-lip',
    letter: 'C',
    name: 'A Pure Lip',
    tagline: 'Tongue Talking',
    description:
      'Babel confused the lip; Shavuot restored it; the pure lip calls on His Name. Many churches teach a heavenly prayer language as proof of the Spirit. Test it against Scripture, from Babel to Acts 2 to 1 Corinthians 14.',
    stops: [],
    status: 'active',
    route: '/pathway/a-pure-lip',
    buttonText: 'Enter Pathway',
  },
  {
    slug: 'one-unbroken-week',
    letter: '06',
    name: 'One Unbroken Week',
    tagline: 'The Seven-Year Tribulation',
    description:
      "Daniel's seventy weeks ran as one unbroken count, and the last week was fulfilled in Messiah. Most believers have been taught a future seven-year tribulation. Count the weeks yourself, from the decree to the cross, and see where the saints stand when trouble comes.",
    stops: [],
    status: 'active',
    route: '/pathway/one-unbroken-week',
    buttonText: 'Enter Pathway',
  },
  {
    slug: 'the-wicked-consumed',
    letter: '04',
    name: 'The Wicked Consumed',
    tagline: 'Hell',
    description:
      'The wages of sin is death; the fire finishes its work; life forever is a gift only Yahuah can give. Most believers were taught that the lost burn forever. Walk it back through the Law, the Prophets, and the Greek words the New Testament borrowed.',
    stops: [],
    status: 'active',
    route: '/pathway/the-wicked-consumed',
    buttonText: 'Enter Pathway',
  },
  {
    slug: 'the-garment-kept',
    letter: '15',
    name: 'The Garment Kept',
    tagline: 'Imputed Righteousness',
    description:
      "Belief is counted at the door; the walk keeps the garment clean. Most believers were taught that Messiah's record is posted to their account so their own life no longer counts. Follow the garment from Zechariah's high priest to the bride's fine linen and see what Scripture says.",
    stops: [],
    status: 'active',
    route: '/pathway/the-garment-kept',
    buttonText: 'Enter Pathway',
  },
  {
    slug: 'faith-made-perfect',
    letter: '13',
    name: 'Faith Made Perfect',
    tagline: 'Faith Alone',
    description:
      "Deliverance begins at the blood and finishes in the walk. Most believers were taught that belief alone saves and nothing they do can add to it or take from it. Sit at Melchizedek's table, find the word Luther added to Romans 3:28, and see what James meant by faith made perfect.",
    stops: [],
    status: 'active',
    route: '/pathway/faith-made-perfect',
    buttonText: 'Enter Pathway',
  },
];
