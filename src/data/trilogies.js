// trilogies 1229 V10.js
// V10 (Nobody Is in Hell Yet Etsy Package 1229 V1): Asleep Until the Trumpet added first (nobody-is-in-hell-yet, two-passages-against-four-doctrines, one-raiser-not-three). Unnumbered.
// V9 (Courtroom of Heaven Etsy Package 1223 V2): Court Appeal II named as the finished book names it. One link label, nothing else.
// V8 (Backward Humility Etsy Package 1214 V1): Backward Humility added first (a-summons-not-a-home, the-heel-grabber-within, saints-not-sinners). Unnumbered. The entry has one line slot: it carries the batch deck; the batch subtitle (Three Christian Sayings That Sound Humble and Stand Backward) has no field.
// V7 (Mistaken Identity Etsy Package 1206 V1): Mistaken Identity: Wisdom and Mistaken Identity: The Word added first, under one umbrella. New optional fields: accent, kicker, numbered, umbrella.
// V6 (Deep and the Pit Etsy Package 1206 V1): The Sea, the Deep, and the Dragon added first (the-sea, the-deep-and-the-pit, king-over-the-proud).
// V5 (associations batch 79): Blessing and Cursing added first (the-tree-between-the-mountains, cursed-while-claiming-the-blessing, the-law-that-carries-his-name).
// V4 (Etsy Batch 1105 V1): The Serpent and the Lamb added first (king-over-the-proud, behold-now-behemoth, behold-the-lamb).
// V3: The Making of Lucifer's subtitle line (Dutch 1023). Every trilogy now has one.
// V2 (trilogy-subtitles 1023 V1): stage subtitle lines for ten trilogies.
// V1: first build — trilogy list for the triptych page and nav mega-menu
//
// THE ONE LIST OF TRILOGIES — studies that stand alone but belong together,
// curated by hand. Read by the Trilogies page and the Berean Studies menu
// (TrilogyTriptych), by the Trilogy panel at the top of each member study
// (ReadingSet, through src/data/reading-sets.js), by the homepage pin, and by
// the studies map count. Bump the version header on every edit.
//
// Order of entries = order of the tabs. Newest trilogy first.
//
// Each entry:
//   id       slug; the page anchor (/trilogies#the-tenth-day)
//   title    the trilogy title as Dutch names it
//   line     one-sentence subtitle for the stage (left empty until written; an
//            empty line simply does not show)
//   studies  exactly three, in display order. A study names its `slug`; its
//            title comes from the study's own frontmatter, and `deck` here is the
//            trilogy's own line for it (it overrides the study's deck). Book
//            material outside the posts collection names `href` + `title` instead.
//   home     optional: pins the trilogy as one Featured Picks card (home-pieces)
//            — { deck, group, location, date, featuredAt, featuredUntil }
//   accent   optional: the trilogy's own color (hex) — its study cards' left border
//            and kicker, its panel, its tab's top edge. Without one, the house look.
//   kicker   optional, with accent: the small line above the title on its study cards
//   numbered optional: true shows Part 1 / 2 / 3 (each part builds on the one before)
//   umbrella optional: a label shared by sister trilogies. List them next to each
//            other: their tabs sit together under it and their panels link across.
//
// One study may sit in several trilogies. The build fails on a slug with no live
// study, and on a trilogy without exactly three studies (src/lib/trilogies.js).

export const TRILOGIES = [
  {
    id: "asleep-until-the-trumpet",
    title: "Asleep Until the Trumpet",
    line: "Where the dead are, when they rise, and who raises them.",
    studies: [
      { slug: "nobody-is-in-hell-yet", deck: "Nobody is in heaven either. The dead are asleep, waiting for a voice." },
      { slug: "two-passages-against-four-doctrines", deck: "John 5 and 1 Corinthians 15: one hour, one coming, everyone raised." },
      { slug: "one-raiser-not-three", deck: "A dead man does not raise himself. The Father raised His Son." },
    ],
  },
  {
    id: "backward-humility",
    title: "Backward Humility",
    line: "Three sayings that sound humble and stand the Word on its head.",
    studies: [
      { slug: "a-summons-not-a-home", deck: "Guilt in Scripture is a debt that goes to the altar, not a mood." },
      { slug: "the-heel-grabber-within", deck: "Yahuah does know the heart — and He judges it by the fruit." },
      { slug: "saints-not-sinners", deck: "Paul called the believers saints. Why does the pulpit still call them sinners?" },
    ],
  },
  {
    id: "mistaken-identity-wisdom",
    title: "Mistaken Identity: Wisdom",
    line: "The wisdom came first, and it belonged to the Father. The Son came later and received it.",
    accent: "#A07C1F",
    kicker: "Mistaken Identity · Wisdom",
    numbered: true,
    umbrella: "Mistaken Identity — The Father’s Fingerprints",
    studies: [
      { slug: "mistaken-identity-wisdom-the-voice-in-the-street", deck: "Is the Wisdom of Proverbs really Yahushua? Proverbs 1–3 answers plainly." },
      { slug: "mistaken-identity-wisdom-before-the-hills", deck: "Proverbs 8 says Wisdom was there before the hills. Who was speaking?" },
      { slug: "mistaken-identity-wisdom-who-carries-her", deck: "Proverbs ends with wisdom living in a woman. The Son carried it fully." },
    ],
  },
  {
    id: "mistaken-identity-the-word",
    title: "Mistaken Identity: The Word",
    line: "The word belonged to the Father. The Son carried it.",
    accent: "#1F6F6B",
    kicker: "Mistaken Identity · The Word",
    numbered: true,
    umbrella: "Mistaken Identity — The Father’s Fingerprints",
    studies: [
      { slug: "mistaken-identity-word-and-yahuah-said", deck: "Yahuah's word does not describe things. It makes them happen, every time." },
      { slug: "mistaken-identity-word-in-the-beginning", deck: "John 1 retells Genesis 1: the Father's word, made flesh in a Son." },
      { slug: "mistaken-identity-word-words-that-were-not-his", deck: "Yahushua said his words were not his own. Whose were they, then?" },
    ],
  },
  {
    id: "the-sea-the-deep-and-the-dragon",
    title: "The Sea, the Deep, and the Dragon",
    line: "The world’s restless waters, the deep beneath them, and the king who rules from them.",
    studies: [
      { slug: "the-sea", deck: "The sea is the world. Hold the word steady and Revelation opens." },
      { slug: "the-deep-and-the-pit", deck: "The deep of Genesis is Revelation’s bottomless pit. One word, start to finish." },
      { slug: "king-over-the-proud", deck: "Leviathan is no loose end. He is the old serpent, king of the proud." },
    ],
  },
  {
    id: "blessing-and-cursing",
    title: "Blessing and Cursing",
    line: "Where the blessing and the curse were set, the half the pulpit claims, and the Name the Law carries.",
    studies: [
      { slug: "the-tree-between-the-mountains", deck: "One valley, two mountains, and the teacher’s tree where Israel chose." },
      { slug: "cursed-while-claiming-the-blessing", deck: "The pulpit claims Deuteronomy 28. The chapter before it ends in a curse." },
      { slug: "the-law-that-carries-his-name", deck: "Doing the Law and fearing the Name were never two duties — always one." },
    ],
  },
  {
    id: "the-serpent-and-the-lamb",
    title: "The Serpent and the Lamb",
    line: "The unseen king of the proud, the pride a man can see, and the Lamb who ends them both.",
    studies: [
      { slug: "king-over-the-proud", deck: "Leviathan is no loose end. He is the old serpent, king of the proud." },
      { slug: "behold-now-behemoth", deck: "Named only once in the Bible. His four marks run through all of Scripture." },
      { slug: "behold-the-lamb", deck: "The dragon and the beast are copies. Here is the real thing." },
    ],
  },
  {
    id: "the-making-of-lucifer",
    title: "The Making of Lucifer",
    line: "Two kings, one Latin word, and the fallen angel the church built from them.",
    studies: [
      { slug: "is-this-the-man", deck: "The verse preached as Satan’s fall is a taunt song over a dead king of Babylon." },
      { slug: "thou-art-a-man-and-not-el", deck: "The chapter preached as the devil’s life story names a king, a city, and his trade." },
      { slug: "the-lucifer-deception", deck: "How a Latin word for the morning star became the devil’s name." },
    ],
  },
  {
    id: "walking-in-the-vows",
    title: "Walking in the Vows",
    line: "The Ten Words as wedding vows: spoken in love, written within, and examined at the feast.",
    studies: [
      { slug: "given-in-love", deck: "Ten words spoken to a rescued people. Not a wall of rules, but a promise." },
      { slug: "written-on-the-heart", deck: "Same law, new place. The finger that wrote on stone now writes on hearts." },
      { slug: "examined-at-the-wedding", deck: "The same judgment seen from the wedding. The Bridegroom examines by the vows." },
    ],
  },
  {
    id: "awake-and-divided",
    title: "Awake and Divided",
    line: "Three famous revivals, and the divided churches each one left behind.",
    studies: [
      { slug: "the-first-awakening-northampton", deck: "The revival every pulpit praises left the colonies with rival churches in every town." },
      { slug: "the-second-awakening-cane-ridge", deck: "Camp meetings, the altar call, and a first seminary built to guard a creed." },
      { slug: "the-third-awakening-azusa-street", deck: "A tongues revival in an old Los Angeles stable, and the splits that followed." },
    ],
    home: {deck: "Three awakenings, three places, one pattern — the church woke up divided.", group: "buried-in-plain-sight", location: ["Berean Studies","Buried in Plain Sight"], date: "2026-10-19", featuredAt: "2026-10-19T19:00", featuredUntil: "2026-11-02"},
  },
  {
    id: "born-of-a-woman",
    title: "Born of a Woman",
    line: "Where the Son’s story begins: a promised seed, born of a woman in time.",
    studies: [
      { slug: "the-seed-war", deck: "The promise of Genesis 3:15 and the war waged against the seed of the woman." },
      { slug: "the-genesis-of-the-son", deck: "Where Matthew and Luke place His origin: begotten in Mary, not in eternity." },
      { slug: "incarnate", deck: "A god in flesh is pagan in a Hindu temple and gospel in a church pew." },
    ],
  },
  {
    id: "the-marriage-covenant",
    title: "The Marriage Covenant",
    line: "Marriage, jealousy, and unfaithfulness, read as the story of Yahuah and His bride.",
    studies: [
      { slug: "marriage-and-divorce", deck: "The writ Yahuah gave, the treachery He hates, and the bride brought home." },
      { slug: "the-law-of-jealousy", deck: "The bitter cup of Numbers 5, taken from the bride and handed to the Son." },
      { slug: "fornication-and-adultery", deck: "Two words, two covenants, two judgments: the divorced sister and the defiled one." },
    ],
  },
  {
    id: "the-star-of-your-god",
    title: "The Star of Your God",
    line: "The old star-gods of Babylon and Rome, still honored under new names.",
    studies: [
      { slug: "saturnalia", deck: "Saturn's star: Rome's December week, kept under a new name." },
      { slug: "ashtoreth", deck: "The queen of heaven: the goddess Israel would not put away." },
      { slug: "esther-ishtar-marduk", deck: "Ishtar and Marduk: the star names carried into the book of Esther." },
    ],
  },
  {
    id: "when-the-father-spoke",
    title: "When the Father Spoke",
    line: "Three times the Father’s voice is heard, and each time it points to the Son.",
    studies: [
      { slug: "two-mountains", deck: "Sinai and the high mountain: the voice Israel feared says, 'Hear ye him.'" },
      { slug: "trinity-files-matthew-3-13-17", deck: "The Jordan: the Father's voice names His beloved Son." },
      { slug: "yet-once-more", deck: "The last word: heaven shakes, and the kingdom remains." },
    ],
  },
  {
    id: "the-beast-of-revelation-13",
    title: "The Beast of Revelation 13",
    line: "A beast that copies the Son, and the court that names who stands behind it.",
    studies: [
      { href: "/books/revelation#chapter-13", title: "Chapter 13 — False Claims Enforced", deck: "The sea beast rises, receives the dragon's throne, and demands the world's allegiance." },
      { slug: "the-copy-of-the-son", deck: "Seven marks on the beast, every one lifted from the life of Yahushua." },
      { href: "/books/revelation#court-appeal-2", title: "Court Appeal II — Same Players, Same Roles", deck: "Rome, the Edomite layer, and the whole system: the court identifies the coalition." },
    ],
  },
  {
    id: "how-yahuah-speaks",
    title: "How Yahuah Speaks",
    line: "The sky, the letters, the parables, and the Son all carry one voice.",
    studies: [
      { slug: "heavens-letters-words-son", deck: "Four voices: the sky, the letters, the words, the Son." },
      { slug: "dark-sayings-of-old", deck: "The parables: meanings written long before they were spoken." },
      { slug: "prophets-and-prophecy", deck: "The last voice: why heaven has nothing left to add." },
    ],
  },
  {
    id: "the-tenth-day",
    title: "The Tenth Day",
    line: "One day in the seventh month holds a cover, two goats, and a trumpet of release.",
    studies: [
      { slug: "the-kapporet-atonement-cover", deck: "The cover: what the blood was sprinkled on, and why." },
      { slug: "goat-that-was-not-slain", deck: "The goats: one slain, one sent away." },
      { slug: "the-year-of-liberty", deck: "The trumpet: the Jubilee sounded on the same day." },
    ],
  },
  {
    id: "the-garment-and-the-blood",
    title: "The Garment and the Blood",
    line: "From Eden’s coat of skins to the firstborn’s robe, every covering has a cost.",
    studies: [
      { slug: "clothed-by-the-owner", deck: "The garment: who made the covering, and what it cost." },
      { slug: "goat-that-was-not-slain", deck: "The blood: two goats, one day, one finished work." },
      { slug: "the-robe-of-the-firstborn", deck: "Where the two meet: the firstborn's robe, dipped in blood." },
    ],
  },
];
