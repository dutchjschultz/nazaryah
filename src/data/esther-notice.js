// esther-notice 1212 V2.js
// V2 (Pe'ah Verse Counter 1212 V1): Esther counts as COMPLETE on /peah as one whole-book
// treatment (WHOLE_BOOKS, read by peahCoverage): its 167 verses toward the verse count, its
// 10 chapters toward chapters complete, and once toward books complete. wholeBookNote shows
// under the /peah notice.
// V1 (Etsy Esther Removal 1210 V1): the book of Esther is not used as Scripture anywhere on the
// Commentary. Esther stays in every book list, but opening it shows this notice in place of entries:
// on /peah ("Why Esther Has No Corner Studies") and /quick-scroll ("Why Esther Has No Quick Scroll").
// Wording is Dutch's; change it here and both pages follow.

export const NOTICE_BOOK = 'esther';

// Books counted complete as one block on /peah, not verse by verse.
export const WHOLE_BOOKS = ['Esther'];

export const ESTHER_NOTICE = {
  body: "The book of Esther never names Yahuah. Its two heroes carry the names of Babylon's chief goddess and god, Ishtar and Marduk. For that reason it is not used as Scripture on this site. The record behind it is laid out in Foreign Fire.",
  wholeBookNote: 'The whole book is addressed here as a single treatment, not verse by verse.',
  links: [
    { label: 'Read: Esther (Foreign Fire)', href: '/foreign-fire/esther' },
    { label: 'Read: Esther, Ishtar & Marduk', href: '/blog/esther-ishtar-marduk' },
  ],
};

export const estherHeading = (what) => `Why Esther Has No ${what}`;
