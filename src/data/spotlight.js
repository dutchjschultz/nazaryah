// spotlight 1223 V8.js
// V8: the band moves off the front page to /trinity and /trinity/letters. Kaf, Lamed, and Tav added.
// V7: Waw is the main letter, and it stays. A "Choose a letter" menu in the letter half
//     lets the reader switch to any other loaded letter. The 3-day turn is retired.
//     Bet added; the Waw and Aleph wording follows the revised studies.
// V6 (1216): Trinity left, letters right. V1 (1212): What the Trinity Takes Away, alone.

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

// RIGHT SIDE, the detail. MAIN_LETTER is the one every visitor sees first; to change
// it, put another key here. The menu lists every letter below whose post exists in
// src/content/posts, so a letter can be added here before its study is loaded.
export const MAIN_LETTER = "waw";

export const LETTERS_KICKER = "NOW SEE IT IN THE HEBREW";

// Alphabet order. This is the order in the menu and on /hebrew.
export const LETTERS = [
  {
    key:    "aleph",
    slug:   "i-will-and-he-shall",
    letter: "א",
    name:   "Aleph and Yod",
    title:  "I Will and He Shall",
    deck:   "Change one letter, and the Father is speaking of His Son.",
    cta:    "See Who Is Speaking",
  },
  {
    key:    "bet",
    slug:   "in-his-fathers-name",
    letter: "ב",
    name:   "Bet",
    title:  "In His Father's Name",
    deck:   "The name belongs to the Father. The Son came in it.",
    cta:    "See Whose Name It Is",
  },
  {
    key:    "waw",
    slug:   "the-hook-between-them",
    letter: "ו",
    name:   "Waw",
    title:  "The Hook Between Them",
    deck:   "The Father on one side, His people on the other, the Son between.",
    cta:    "See What Joins Them",
  },
  {
    key:    "kaf",
    slug:   "like-father-like-son",
    letter: "כ",
    name:   "Kaf",
    title:  "Like Father, Like Son",
    deck:   "A son can look just like his father because he is not him.",
    cta:    "See Whose Image",
  },
  {
    key:    "lamed",
    slug:   "every-road-leads-to-the-father",
    letter: "ל",
    name:   "Lamed",
    title:  "Every Road Leads to the Father",
    deck:   "A sign points to the city. It is never the city.",
    cta:    "See Where It Points",
  },
  {
    key:    "mem",
    slug:   "put-an-m-on-it",
    letter: "מ",
    name:   "Mem",
    title:  "Put an M on It",
    deck:   "The Father is the word. The Son is the letter that carries it.",
    cta:    "See How It Works",
  },
  {
    key:    "tav",
    slug:   "signed-and-finished",
    letter: "ת",
    name:   "Tav",
    title:  "Signed and Finished",
    deck:   "The signature is not the man. It says the work is done.",
    cta:    "See Whose Signature",
  },
];
