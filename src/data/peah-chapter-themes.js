// peah-chapter-themes 1130 V1.js
// V1: new — chapter themes for the /peah book scroll menu (Galatians first).
//
// When a reader picks a book on /peah, its entries show as one scroll bar per
// chapter; each bar carries the chapter's theme from this file. Keys are the
// book spelled as src/data/bible-books.js spells it ("Psalm", "1 John"), then
// the chapter number. A chapter with no theme here shows "Chapter N" alone —
// nothing breaks. Themes are approved by Dutch before they go in.
export const CHAPTER_THEMES = {
  Galatians: {
    1: 'One Gospel, Received from Messiah',
    2: 'Paul Withstands Peter',
    3: 'The Promise and the One Seed',
    4: 'Sons and Heirs, Not Servants',
    5: 'Walk in the Spirit, Not the Flesh',
    6: 'Sow to the Spirit, Reap Life',
  },
};

export const chapterTheme = (book, chapter) => CHAPTER_THEMES[book]?.[chapter] ?? '';
