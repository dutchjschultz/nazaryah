// quick-scroll-canon 1210 V5.js
// V5 (Etsy Esther Removal 1210 V1): Esther carries `notice: true` — it stays in the list, but opening it
// shows "Why Esther Has No Quick Scroll" (src/data/esther-notice.js) in place of its plate.
// V4 (Dutch 1205): TWELVE TABS BY KIND OF BOOK, in the order of the English Bible. Hebrew Scriptures: Torah,
// Conquest (Joshua, Judges, Ruth), Kingdom (Samuel and Kings, Chronicles), Exile & Return (Ezra, Nehemiah,
// Esther), Poetry & Wisdom (Job to Song of Songs), Major Prophets (Isaiah to Daniel, Lamentations with
// Jeremiah), Minor Prophets (the Twelve). New Testament: Gospels, Acts on its own, Paul, General Letters,
// Revelation. Books, slugs and descriptions are unchanged from V3; V3's Hebrew-order note below is superseded.
// V3 (Dutch 1205): EVERY BOOK STANDS ALONE. The twenty-two-book count (Jerome), its letters and its note are
// gone: Judges & Ruth, Samuel, Kings, Jeremiah & Lamentations, Chronicles and The Twelve no longer bind books
// together. The seven tabs stay. Each tab holds plain groups (Former Prophets, Latter Prophets, The Twelve ...),
// each group a list of single books, 66 in all. The Hebrew Scriptures keep their Hebrew order: Torah, Prophets,
// Writings, so Ruth and Lamentations sit among the Five Scrolls and Daniel among the Writings. Every book now
// carries a one-line description (`desc`), and the Hebrew books their Hebrew name (`heb`), its transliteration
// (`tr`) and, where the name is a word and not a person, its meaning (`means`). `kjv` names the book as
// src/data/bible/verse-counts.json and Pe'ah spell it, where that differs from `name`.
// Slugs: samuel, kings, chronicles became 1-samuel / 2-samuel, 1-kings / 2-kings, 1-chronicles / 2-chronicles
// (no study used the old three). Every other slug is unchanged.
// V2 (Genesis Quick Scroll Handoff 1102 V1): a section may carry `intro: "<post slug>"` — an opening study read
// before the books of that section. The Torah takes five-books-one-walk. A missing slug simply shows nothing.
//
// ── STATUS IS NEVER TYPED INTO THIS FILE ──
// This file holds only the shape of the Bible. A book has a Quick Scroll on /quick-scroll
// when a published study is its Quick Scroll:
//   - the main study of a book study series (`series: "<slug>"` + `seriesRole: "main"`,
//     the series registered in src/lib/study-series.js), or
//   - a study carrying `scrollBook: "<slug>"` (books with no series yet).
// Companions are read from the series data file, in its order. Slugs below are
// the only values `scrollBook` accepts (src/content/config.ts); a typo fails the build.

const bk = (slug, name, desc, more = {}) => ({ slug, name, desc, ...more });

export const CANON = [
  {
    half: "tanak", halfTitle: "Tanak", halfSub: "The Hebrew Scriptures",
    sections: [
      { id: "torah", tab: "Torah", title: "Torah — The Law", intro: "five-books-one-walk",
        blurb: "The five books of Moses. Every later book of Scripture stands on this foundation and calls the reader back to it.",
        groups: [
          { books: [
            bk("genesis", "Genesis", "Creation, the fall, the flood, and the covenant promise to Abraham, Isaac, and Jacob.", { heb: "בראשית", tr: "Bereshit", means: "In the beginning" }),
            bk("exodus", "Exodus", "Yahuah brings Israel out of Egypt, gives the Law at Sinai, and dwells among them in the tabernacle.", { heb: "שמות", tr: "Shemot", means: "Names" }),
            bk("leviticus", "Leviticus", "The offerings, the priesthood, and the walk of a people set apart to Yahuah.", { heb: "ויקרא", tr: "Vayikra", means: "And He called" }),
            bk("numbers", "Numbers", "Israel counted, tested, and kept forty years in the wilderness on the way to the land.", { heb: "במדבר", tr: "Bamidbar", means: "In the wilderness" }),
            bk("deuteronomy", "Deuteronomy", "Moses sets the Law before a new generation on the plains of Moab: choose life.", { heb: "דברים", tr: "Devarim", means: "Words" }),
          ]},
        ]},
      { id: "conquest", tab: "Conquest", title: "The Conquest and the Judges",
        blurb: "Israel enters the land, and then, with no king, drifts from Yahuah and is called back again and again.",
        groups: [
          { books: [
            bk("joshua", "Joshua", "Israel crosses the Jordan and takes the land promised to the fathers.", { heb: "יהושע", tr: "Yehoshua" }),
            bk("judges", "Judges", "Every man does what is right in his own eyes, and Yahuah raises deliverers again and again.", { heb: "שופטים", tr: "Shoftim", means: "Judges" }),
            bk("ruth", "Ruth", "A Moabite widow clings to Naomi and to Naomi's Elohim, and enters the line of David.", { heb: "רות", tr: "Rut" }),
          ]},
        ]},
      { id: "kingdom", tab: "Kingdom", title: "The Kingdom",
        blurb: "The kings of Israel and Judah, told twice: once by the prophets in Samuel and Kings, once from the side of the temple in Chronicles.",
        groups: [
          { label: "Samuel and Kings", books: [
            bk("1-samuel", "1 Samuel", "Samuel the last judge, Saul the king the people asked for, and David anointed in his place.", { heb: "שמואל א", tr: "Shemuel" }),
            bk("2-samuel", "2 Samuel", "David's reign, the covenant of an everlasting throne, and the cost of his sin.", { heb: "שמואל ב", tr: "Shemuel" }),
            bk("1-kings", "1 Kings", "Solomon builds the temple, the kingdom splits in two, and Elijah stands against Baal.", { heb: "מלכים א", tr: "Melakhim", means: "Kings" }),
            bk("2-kings", "2 Kings", "Elisha's work, the fall of Israel to Assyria, and Judah carried away to Babylon.", { heb: "מלכים ב", tr: "Melakhim", means: "Kings" }),
          ]},
          { label: "Chronicles", books: [
            bk("1-chronicles", "1 Chronicles", "The generations from Adam, and David's reign told from the side of the temple and the priesthood.", { heb: "דברי הימים א", tr: "Divrei HaYamim", means: "The words of the days" }),
            bk("2-chronicles", "2 Chronicles", "Solomon's temple and the kings of Judah, down to the exile and the decree of Cyrus.", { heb: "דברי הימים ב", tr: "Divrei HaYamim", means: "The words of the days" }),
          ]},
        ]},
      { id: "return", tab: "Exile & Return", title: "Exile and Return",
        blurb: "The people carried away to Babylon and Persia, and the remnant brought home to rebuild.",
        groups: [
          { books: [
            bk("ezra", "Ezra", "The return from Babylon, the temple rebuilt, and the Law taught again.", { heb: "עזרא", tr: "Ezra" }),
            bk("nehemiah", "Nehemiah", "The walls of Jerusalem rebuilt, and the people turned back to the Law and the Sabbath.", { heb: "נחמיה", tr: "Nechemyah" }),
            bk("esther", "Esther", "A Hebrew queen in Persia stands in the gap, and her people are delivered from destruction.", { heb: "אסתר", tr: "Ester", notice: true }),
          ]},
        ]},
      { id: "wisdom", tab: "Poetry & Wisdom", title: "Poetry and Wisdom",
        blurb: "The songs and the wisdom of Israel: how a man walks with Yahuah in joy, in grief, and in the plain business of life.",
        groups: [
          { books: [
            bk("job", "Job", "A righteous man loses everything, and Yahuah answers him out of the whirlwind.", { heb: "איוב", tr: "Iyov" }),
            bk("psalms", "Psalms", "The songbook of Israel: praise, lament, and the Law delighted in day and night.", { heb: "תהלים", tr: "Tehillim", means: "Praises" }),
            bk("proverbs", "Proverbs", "Short sayings on wisdom, which begins with the fear of Yahuah.", { heb: "משלי", tr: "Mishlei", means: "Proverbs" }),
            bk("ecclesiastes", "Ecclesiastes", "All under the sun is vapor; fear Yahuah and keep His commandments.", { heb: "קהלת", tr: "Kohelet", means: "The Preacher" }),
            bk("song-of-songs", "Song of Songs", "A song of love between the bride and her beloved.", { kjv: "Song of Solomon", heb: "שיר השירים", tr: "Shir HaShirim", means: "Song of songs" }),
          ]},
        ]},
      { id: "major", tab: "Major Prophets", title: "The Major Prophets",
        blurb: "The longer prophets, warning Judah before Babylon and speaking to the exiles after it, with Lamentations, the funeral song for Jerusalem.",
        groups: [
          { books: [
            bk("isaiah", "Isaiah", "Judgment on Judah and the nations, the Servant who bears the sin of many, and new heavens and a new earth.", { heb: "ישעיהו", tr: "Yeshayahu" }),
            bk("jeremiah", "Jeremiah", "The weeping prophet warns Judah before Babylon falls on it, and promises a new covenant written on the heart.", { heb: "ירמיהו", tr: "Yirmeyahu" }),
            bk("lamentations", "Lamentations", "Five laments over Jerusalem laid waste by Babylon.", { heb: "איכה", tr: "Eikhah", means: "How!" }),
            bk("ezekiel", "Ezekiel", "A priest in exile sees the glory leave the temple, and sees it return.", { heb: "יחזקאל", tr: "Yechezkel" }),
            bk("daniel", "Daniel", "Faithful men in Babylon, the four kingdoms, the little horn, and the seventy weeks.", { heb: "דניאל", tr: "Daniyel" }),
          ]},
        ]},
      { id: "minor", tab: "Minor Prophets", title: "The Minor Prophets",
        blurb: "Twelve shorter books, kept by Israel as one scroll called The Twelve. Short in length, not in weight.",
        groups: [
          { books: [
            bk("hosea", "Hosea", "A prophet marries an unfaithful wife, a living picture of Israel's harlotry and Yahuah's faithful love.", { heb: "הושע", tr: "Hoshea" }),
            bk("joel", "Joel", "A plague of locusts becomes the warning of the day of Yahuah, and the promise of His Spirit poured out.", { heb: "יואל", tr: "Yoel" }),
            bk("amos", "Amos", "A herdman from Tekoa calls out the injustice and empty worship of the northern kingdom.", { heb: "עמוס", tr: "Amos" }),
            bk("obadiah", "Obadiah", "Edom's pride and fall, for standing against its brother Jacob.", { heb: "עבדיה", tr: "Ovadyah" }),
            bk("jonah", "Jonah", "A prophet runs from his commission, and Nineveh repents at his word.", { heb: "יונה", tr: "Yonah" }),
            bk("micah", "Micah", "Judgment on Samaria and Jerusalem, and a ruler to come out of Bethlehem.", { heb: "מיכה", tr: "Mikhah" }),
            bk("nahum", "Nahum", "The fall of Nineveh, the city that once repented and turned back to its violence.", { heb: "נחום", tr: "Nachum" }),
            bk("habakkuk", "Habakkuk", "A prophet questions Yahuah's ways and learns that the just shall live by his belief.", { heb: "חבקוק", tr: "Chavakuk" }),
            bk("zephaniah", "Zephaniah", "The great day of Yahuah, and a humble remnant left in the land.", { heb: "צפניה", tr: "Tsefanyah" }),
            bk("haggai", "Haggai", "The returned exiles are told to stop building their own houses and build Yahuah's.", { heb: "חגי", tr: "Chaggai" }),
            bk("zechariah", "Zechariah", "Night visions, the Branch, and the King who comes riding on a donkey.", { heb: "זכריה", tr: "Zekharyah" }),
            bk("malachi", "Malachi", "The last of the prophets calls the priests back to the covenant and promises Elijah before the great day.", { heb: "מלאכי", tr: "Malakhi" }),
          ]},
        ]},
    ],
  },
  {
    half: "brit", halfTitle: "Brit Chadashah", halfSub: "The New Testament",
    sections: [
      { id: "gospels", tab: "Gospels", title: "The Gospels",
        blurb: "Four witnesses to the life, death, and rising of Yahushua.",
        groups: [
          { books: [
            bk("matthew", "Matthew", "Yahushua the promised King, son of David and son of Abraham, who came not to destroy the Law but to fulfil it."),
            bk("mark", "Mark", "The short, swift account of Yahushua's works, His death, and His rising."),
            bk("luke", "Luke", "An orderly account written to Theophilus, from the birth of John to the ascension."),
            bk("john", "John", "Written that the reader might believe that Yahushua is the Messiah, the Son of Elohim."),
          ]},
        ]},
      { id: "acts", tab: "Acts", title: "Acts of the Apostles",
        blurb: "The witness carried from Jerusalem to Rome, and the assembly growing among Israel and the nations.",
        groups: [
          { books: [
            bk("acts", "Acts", "The witness carried from Jerusalem to Rome, and the assembly growing among Israel and the nations."),
          ]},
        ]},
      { id: "paul", tab: "Paul", title: "Letters of Paul",
        blurb: "Thirteen letters, to assemblies and to men, written to keep the nations walking in the covenant they were brought into.",
        groups: [
          { label: "To the Assemblies", books: [
            bk("romans", "Romans", "The just shall live by belief, the Law is holy, and the nations are grafted into Israel's olive tree."),
            bk("1-corinthians", "1 Corinthians", "A divided assembly corrected on order, on the Supper, and on the resurrection of the dead."),
            bk("2-corinthians", "2 Corinthians", "Paul defends his calling and the ministry of the new covenant."),
            bk("galatians", "Galatians", "The promise came through one Seed, Messiah, and circumcision of the flesh is not the door into the covenant."),
            bk("ephesians", "Ephesians", "The nations, once far off, brought near by the blood and made one body with Israel."),
            bk("philippians", "Philippians", "A letter of joy written from prison: work out your own deliverance with fear and trembling."),
            bk("colossians", "Colossians", "Messiah the head of the body, and no man to judge the believer for keeping the feasts and the Sabbaths."),
            bk("1-thessalonians", "1 Thessalonians", "Waiting for Messiah's return, when the dead in Messiah rise first."),
            bk("2-thessalonians", "2 Thessalonians", "That day will not come until the falling away, and the man of sin is revealed."),
          ]},
          { label: "To Men", books: [
            bk("1-timothy", "1 Timothy", "Order in the assembly, and charges to a young overseer."),
            bk("2-timothy", "2 Timothy", "Paul's last letter: all Scripture is given by inspiration; preach the word."),
            bk("titus", "Titus", "Setting the assemblies of Crete in order, with sound teaching that shows in a sound walk."),
            bk("philemon", "Philemon", "A runaway slave sent back, no longer a servant but a brother."),
          ]},
        ]},
      { id: "general", tab: "General Letters", title: "Hebrews & the General Letters",
        blurb: "Hebrews and the letters of James, Peter, John, and Jude, written to believers scattered abroad.",
        groups: [
          { books: [
            bk("hebrews", "Hebrews", "Yahushua, High Priest after the order of Melchizedek, entering the heavenly sanctuary by His own blood."),
            bk("james", "James", "Belief without works is dead: be doers of the word, and not hearers only."),
            bk("1-peter", "1 Peter", "Strangers scattered abroad, suffering for well doing, made a royal priesthood."),
            bk("2-peter", "2 Peter", "False teachers, Paul's letters twisted, and the day of Yahuah coming as a thief in the night."),
            bk("1-john", "1 John", "He that saith he knows Him and keeps not His commandments is a liar."),
            bk("2-john", "2 John", "Walk after His commandments, and do not receive the deceiver."),
            bk("3-john", "3 John", "A short letter commending Gaius and warning against Diotrephes."),
            bk("jude", "Jude", "Contend for the belief once delivered, against men who turn favor into lewdness."),
          ]},
        ]},
      { id: "revelation", tab: "Revelation", title: "Revelation",
        blurb: "The closing book of Scripture, where the Law and the Prophets come together in one unveiling.",
        groups: [
          { books: [
            bk("revelation", "Revelation", "The unveiling of Yahushua Messiah: the Lamb, the beast, the fall of Babylon, and the new heavens and new earth."),
          ]},
        ]},
    ],
  },
];

export const TOTAL_BOOKS = 66;

// Every book slug, in canon order — the values `scrollBook` may take.
export const BOOK_SLUGS = CANON.flatMap((h) => h.sections.flatMap((s) => s.groups.flatMap((g) => g.books.map((b) => b.slug))));
