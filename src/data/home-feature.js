// home-feature 1228 V1.js
// V1: The Dragon and the Seed, pointing into the Born of a Woman trilogy. One week on the front page.
// Drives HomeFeature.astro, the band at the very top of the front page. For the next
// feature, change these lines only. Outside start/end the band renders nothing.
// The trilogy's title and studies come from src/data/trilogies.js by id.
export const HOME_FEATURE = {
  slug:    "the-dragon-and-the-seed",
  kicker:  "SPECIAL FEATURE",
  title:   "The Dragon and the Seed",
  deck:    "The enemy could not stop the birth. He changed what people believe instead.",
  cta:     "Read the Study",
  trilogy: "born-of-a-woman",
  trilogyKicker: "NOW READ THE TRILOGY",
  start:   "2026-12-28",   // first day shown
  end:     "2027-01-04",   // first day NOT shown (seven days: 12/28 through 1/3)
  tz:      "America/Chicago",
};
