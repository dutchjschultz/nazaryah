// spotlight 1216 V6.js
// V6: Trinity moves to the LEFT as the main idea; the letters turn on the RIGHT as
//     its detail in the Hebrew. LETTERS also fills the band on /hebrew. The sixth
//     letter is named Waw, as everywhere else on the site.
// V5 and earlier were never loaded. V1 (1212): What the Trinity Takes Away, alone.

export const TZ = "America/Chicago";

// LEFT SIDE, the main idea. To change the Trinity feature, change these lines.
export const TRINITY = {
  slug:   "what-the-trinity-takes-away",
  kicker: "SPECIAL FEATURE",
  title:  "What the Trinity Takes Away",
  deck:   "Who is really robbed when the Son is made Almighty God?",
  cta:    "Read the Study",
  start:  "2026-12-12",   // first day shown
  end:    null,           // null = stays up; or the first day NOT shown
};

// RIGHT SIDE, the detail. One entry per letter, shown in this order, then back to the top.
// An entry is skipped until its post exists in src/content/posts, so a letter
// can be added here before its study is loaded.
export const TURN_DAYS  = 3;
export const TURN_START = "2026-12-16";   // day one of the first entry

export const LETTERS_KICKER = "NOW SEE IT IN THE HEBREW";

export const LETTERS = [
  {
    slug:   "put-an-m-on-it",
    letter: "מ",
    name:   "Mem",
    title:  "Put an M on It",
    deck:   "The Father is the word. The Son is the letter that carries it.",
    cta:    "See How It Works",
  },
  {
    slug:   "i-will-and-he-shall",
    letter: "א",
    name:   "Aleph",
    title:  "I Will and He Shall",
    deck:   "Change one letter, and the Father is speaking of His Son.",
    cta:    "See Who Is Speaking",
  },
  {
    slug:   "the-hook-between-them",
    letter: "ו",
    name:   "Waw",
    title:  "The Hook Between Them",
    deck:   "Nobody thinks the bread is the butter.",
    cta:    "See What Holds Them",
  },
];
