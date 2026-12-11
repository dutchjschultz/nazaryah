// esther-notice 1210 V1.js
// V1 (Etsy Esther Removal 1210 V1): the book of Esther is not used as Scripture anywhere on the
// Commentary. Esther stays in every book list, but opening it shows this notice in place of entries:
// on /peah ("Why Esther Has No Corner Studies") and /quick-scroll ("Why Esther Has No Quick Scroll").
// Wording is Dutch's; change it here and both pages follow.

export const NOTICE_BOOK = 'esther';

export const ESTHER_NOTICE = {
  body: "The book of Esther never names Yahuah. Its two heroes carry the names of Babylon's chief goddess and god, Ishtar and Marduk. For that reason it is not used as Scripture on this site. The record behind it is laid out in Foreign Fire.",
  links: [
    { label: 'Read: Esther (Foreign Fire)', href: '/foreign-fire/esther' },
    { label: 'Read: Esther, Ishtar & Marduk', href: '/blog/esther-ishtar-marduk' },
  ],
};

export const estherHeading = (what) => `Why Esther Has No ${what}`;
