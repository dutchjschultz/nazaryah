// home-feature 1229 V2.js
// V2: the file is now a list, so the next feature can be loaded early and takes over on its own
//     start date with no new deploy. Nobody Is in Hell Yet added, 1/4 through 1/10.
// V1: The Dragon and the Seed, pointing into the Born of a Woman trilogy. One week on the front page.
// Drives HomeFeature.astro, the band at the very top of the front page. For the next
// feature, add an entry; keep the dates from overlapping. Outside start/end an entry shows nothing.
// The trilogy's title and studies come from src/data/trilogies.js by id.
export const HOME_FEATURES = [
{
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
},
{
  slug:    "nobody-is-in-hell-yet",
  kicker:  "SPECIAL FEATURE",
  title:   "Nobody Is in Hell Yet",
  deck:    "Nobody is in heaven either. The dead are asleep, waiting for a voice.",
  cta:     "Read the Study",
  trilogy: "asleep-until-the-trumpet",
  trilogyKicker: "NOW READ THE TRILOGY",
  start:   "2027-01-04",   // first day shown
  end:     "2027-01-11",   // first day NOT shown (seven days: 1/4 through 1/10)
  tz:      "America/Chicago",
},
];
