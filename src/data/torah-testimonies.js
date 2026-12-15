// src/data/torah-testimonies.js · 1215 V4
// A-002 Colossians 2:14, C-001 Colossians 2:16–17, C-002 Colossians 2:20–23 written; A-003 Colossians 2:17 merged into C-001.
// V3 (1018):
// G-004 Luke 16:16 written (slug luke-16-16); F-15 added to its foundations.
// V2 (1005):
// Added `foundations` to every entry for the Sort by Foundation control.
//
// HOW THIS FILE WORKS
//  - One object per testimony, in canonical Bible order. Order = the number on the page.
//    Numbers are assigned by position at build time; never type a number by hand.
//  - A testimony is WRITTEN when it has a slug. An entry with no slug shows as COMING (grayed, no link).
//  - To publish a testimony: find its entry, delete `claim`, add `title`, `deck`, `slug`.
//    The count, the link, and the filters all rebuild themselves. Climb the version header.
//  - To add a passage not on the list: insert it at its canonical place with `id`, `ref`, `section`, `claim`.
//    A new id takes the next free number in its group letter.
//    Every new entry needs `foundations` too.
//  - `id` = the testimony number printed in the testimony header (TESTIMONY D-003). Never shown on the list.
//  - `section` must match one of the seven section strings below, character for character:
//      "Abolished & Nailed"  "Not Under Law"  "Sabbath"  "Clean & Unclean"
//      "Circumcision"        "Love & Spirit"  "Dividing Line"
//  - `foundations` = the Foundations the testimony cites, by id ("F-01" to "F-16"), lowest first.
//    Names and links come from the existing Foundations data; never type a foundation name here.
//    A written testimony's list must match its own Foundations Cited section.
//  - `claim` = the one line shown while the testimony is coming: the argument the passage is used to make.
//  - `slug` links to /torah/testimonies/<slug>.
//  - Count testimonies, not verses. A testimony covering several verses counts once.

export const torahTestimonies = [
  { id: "D-023", ref: "Genesis 1:29\u201330", section: "Clean & Unclean", foundations: ["F-10"], claim: "Every herb and fruit was given for meat at creation, so food distinctions were never part of the original order." },
  { id: "D-022", ref: "Genesis 9:3", section: "Clean & Unclean", foundations: ["F-10"], claim: "Noah was given every moving thing for food, so the clean and unclean categories were temporary and belonged only to Israel." },
  { id: "D-024", ref: "Deuteronomy 14:21", section: "Clean & Unclean", foundations: ["F-10", "F-14"], claim: "Unclean meat could be given to the stranger, so the food laws bound Israel alone." },
  { id: "C-026", ref: "Psalm 40:6 with Hebrews 10:5\u20138", section: "Sabbath", foundations: ["F-06", "F-16"], claim: "Sacrifice and offering He did not desire." },
  { id: "C-022", ref: "Isaiah 1:13\u201314", section: "Sabbath", foundations: ["F-16"], claim: "Yahuah hates the new moons and appointed feasts." },
  { id: "C-025", ref: "Jeremiah 7:21\u201323", section: "Sabbath", foundations: ["F-16"], claim: "Yahuah did not command sacrifice when He brought them out of Egypt." },
  { id: "A-023", ref: "Jeremiah 31:31\u201332", section: "Abolished & Nailed", foundations: ["F-05"], claim: "Yahuah Himself promised a NEW covenant, so the old is gone." },
  { id: "C-024", ref: "Ezekiel 20:25\u201326", section: "Sabbath", foundations: ["F-16"], claim: "Yahuah gave them statutes that were not good." },
  { id: "A-024", ref: "Ezekiel 36:26\u201327", section: "Abolished & Nailed", foundations: ["F-05"], claim: "A new heart and a new spirit replace the law of stone." },
  { id: "C-021", ref: "Hosea 2:11", section: "Sabbath", foundations: ["F-16"], claim: "Yahuah says He will cause her feast days and sabbaths to cease." },
  { id: "C-023", ref: "Amos 5:21\u201323", section: "Sabbath", foundations: ["F-16"], claim: "Yahuah despises their feast days and will not smell their assemblies." },
  { id: "G-001", ref: "Matthew 5:17", section: "Dividing Line", foundations: ["F-04", "F-13"], claim: "Yahushua fulfilled the Law, so it is finished and no longer needed." },
  { id: "G-002", ref: "Matthew 5:18", section: "Dividing Line", foundations: ["F-13"], claim: "Till all be fulfilled means it ended at the tree." },
  { id: "G-009", ref: "Matthew 5:31\u201332", section: "Dividing Line", foundations: ["F-13"], claim: "But I say unto you, showing He overturned Moses." },
  { id: "G-010", ref: "Matthew 5:38\u201339", section: "Dividing Line", foundations: ["F-13"], claim: "Eye for eye is replaced by turning the cheek." },
  { id: "G-003", ref: "Matthew 11:13", section: "Dividing Line", foundations: ["F-13", "F-15"], claim: "The law and prophets were until John." },
  { id: "C-006", ref: "Matthew 11:28\u201330", section: "Sabbath", foundations: ["F-09", "F-12"], claim: "Come unto Me and I will give you rest; He is the rest." },
  { id: "C-007", ref: "Matthew 12:1\u20138", section: "Sabbath", foundations: ["F-09"], claim: "Yahushua permitted His disciples to break the Sabbath." },
  { id: "D-004", ref: "Matthew 15:11, 17\u201320", section: "Clean & Unclean", foundations: ["F-09", "F-10"], title: "He Said It Plainly", deck: "The same conversation as Mark 7, ending with the subject stated outright", slug: "matthew-15-11" },  // written
  { id: "G-008", ref: "Matthew 19:8", section: "Dividing Line", foundations: ["F-13"], claim: "Moses permitted divorce because of hardness of heart, so Moses can be overridden." },
  { id: "F-001", ref: "Matthew 22:37\u201340", section: "Love & Spirit", foundations: ["F-01"], claim: "Two commandments replace the whole Law." },
  { id: "G-007", ref: "Matthew 27:51", section: "Dividing Line", foundations: ["F-06"], claim: "The veil tore, showing the whole system ended." },
  { id: "C-013", ref: "Matthew 28:1", section: "Sabbath", foundations: ["F-11"], claim: "The resurrection on the first day transferred the holy day." },
  { id: "C-008", ref: "Mark 2:23\u201328", section: "Sabbath", foundations: ["F-09"], claim: "The Sabbath was made for man, so man may set it aside." },
  { id: "D-001", ref: "Mark 7:1\u201313", section: "Clean & Unclean", foundations: ["F-09"], claim: "Yahushua overruled the food laws in the hand-washing dispute." },
  { id: "D-002", ref: "Mark 7:15", section: "Clean & Unclean", foundations: ["F-09", "F-10"], title: "The Fight Was About Hands", deck: "A rule men made up, and the word that is not in the verse", slug: "mark-7-15" },  // written
  { id: "D-003", ref: "Mark 7:19", section: "Clean & Unclean", foundations: ["F-10"], title: "What Reaches the Heart", deck: "One kind of unclean stops at the body. The other kind starts in the heart", slug: "mark-7-19" },  // written
  { id: "F-002", ref: "Mark 12:28\u201331", section: "Love & Spirit", foundations: ["F-01"], claim: "The greatest commandment supersedes the rest." },
  { id: "C-014", ref: "Mark 16:2, 9", section: "Sabbath", foundations: ["F-11"], claim: "First day of the week resurrection accounts." },
  { id: "C-009", ref: "Luke 6:1\u201311", section: "Sabbath", foundations: ["F-09"], claim: "Healing and reaping on the Sabbath show it was set aside." },
  { id: "D-021", ref: "Luke 10:7\u20138", section: "Clean & Unclean", foundations: ["F-10"], claim: "Eat such things as are set before you." },
  { id: "G-004", ref: "Luke 16:16", section: "Dividing Line", foundations: ["F-13", "F-15"], title: "Witness to John", deck: "The word nobody wrote, and the sentence that comes right after it", slug: "luke-16-16" },  // written
  { id: "A-022", ref: "Luke 22:20", section: "Abolished & Nailed", foundations: ["F-05"], claim: "The new covenant in His blood replaces the old." },
  { id: "C-015", ref: "Luke 24:1", section: "Sabbath", foundations: ["F-11"], claim: "The women came on the first day of the week." },
  { id: "G-005", ref: "John 1:17", section: "Dividing Line", foundations: ["F-01"], claim: "The law came by Moses; favor and truth by Yahushua." },
  { id: "C-010", ref: "John 5:16\u201318", section: "Sabbath", foundations: ["F-09"], claim: "The Jews sought to kill Him because He broke the Sabbath." },
  { id: "C-011", ref: "John 7:22\u201323", section: "Sabbath", foundations: ["F-09"], claim: "Circumcision on the Sabbath proves the Sabbath yields." },
  { id: "G-011", ref: "John 8:1\u201311", section: "Dividing Line", foundations: ["F-06", "F-13"], claim: "He refused to stone the adulteress, so He annulled the penalty." },
  { id: "C-012", ref: "John 9:14\u201316", section: "Sabbath", foundations: ["F-09"], claim: "He made clay on the Sabbath, therefore He is not of Yahuah." },
  { id: "F-003", ref: "John 13:34", section: "Love & Spirit", foundations: ["F-01"], claim: "A new commandment replaces the old ones." },
  { id: "F-004", ref: "John 15:12", section: "Love & Spirit", foundations: ["F-01"], claim: "This is My commandment, that ye love one another." },
  { id: "G-006", ref: "John 19:30", section: "Dividing Line", foundations: ["F-04", "F-06", "F-12"], claim: "It is finished, so the Law is finished." },
  { id: "C-016", ref: "John 20:1", section: "Sabbath", foundations: ["F-11"], claim: "Mary came to the tomb the first day of the week." },
  { id: "C-017", ref: "John 20:19", section: "Sabbath", foundations: ["F-11"], claim: "The disciples assembled on the first day of the week." },
  { id: "D-005", ref: "Acts 10:9\u201316", section: "Clean & Unclean", foundations: ["F-09", "F-10", "F-14"], title: "Three Times, Three Men", deck: "A vision he could not read, and the meaning he gave it himself", slug: "acts-10-9-16" },  // written
  { id: "D-006", ref: "Acts 10:28, 34\u201335", section: "Clean & Unclean", foundations: ["F-10", "F-14"], claim: "Yahuah has shown me not to call anything unclean." },
  { id: "G-021", ref: "Acts 10:44\u201348", section: "Dividing Line", foundations: ["F-14"], claim: "The Spirit fell on the uncircumcised, proving Torah is unnecessary." },
  { id: "D-007", ref: "Acts 11:1\u201318", section: "Clean & Unclean", foundations: ["F-10", "F-14"], claim: "Peter retold the vision as permission to eat anything." },
  { id: "B-033", ref: "Acts 13:38\u201339", section: "Not Under Law", foundations: ["F-03"], claim: "Believers are justified from all things from which the law of Moses could not justify." },
  { id: "E-001", ref: "Acts 15:1\u201311", section: "Circumcision", foundations: ["F-03", "F-14"], claim: "The Jerusalem council freed believers from the Law of Moses." },
  { id: "B-034", ref: "Acts 15:10", section: "Not Under Law", foundations: ["F-09", "F-14"], claim: "The law is a yoke neither we nor our fathers could bear." },
  { id: "D-008", ref: "Acts 15:19\u201320", section: "Clean & Unclean", foundations: ["F-09", "F-14"], claim: "Only four rules were given to the nations, so the rest is void." },
  { id: "E-002", ref: "Acts 15:24", section: "Circumcision", foundations: ["F-03", "F-14"], claim: "We gave no such commandment to keep the law." },
  { id: "D-009", ref: "Acts 15:28\u201329", section: "Clean & Unclean", foundations: ["F-14"], claim: "The Spirit imposed no greater burden than these four things." },
  { id: "G-017", ref: "Acts 17:30", section: "Dividing Line", foundations: ["F-14"], claim: "The times of this ignorance Yahuah winked at." },
  { id: "C-018", ref: "Acts 20:7", section: "Sabbath", foundations: ["F-11"], claim: "The early assembly met on the first day of the week to break bread." },
  { id: "E-010", ref: "Acts 21:20\u201325", section: "Circumcision", foundations: ["F-14"], claim: "The Torah-zealous believers are described as a Jewish faction only." },
  { id: "D-010", ref: "Acts 21:25", section: "Clean & Unclean", foundations: ["F-14"], claim: "The decree for the nations is repeated with no additions." },
  { id: "B-035", ref: "Romans 2:12\u201315", section: "Not Under Law", foundations: ["F-02", "F-14"], claim: "Gentiles without the law are a law unto themselves." },
  { id: "E-006", ref: "Romans 2:25\u201329", section: "Circumcision", foundations: ["F-05", "F-14"], claim: "Circumcision of the heart replaces circumcision of the flesh." },
  { id: "B-004", ref: "Romans 3:20", section: "Not Under Law", foundations: ["F-01", "F-03"], claim: "By the works of the law no flesh shall be justified." },
  { id: "B-005", ref: "Romans 3:21\u201322", section: "Not Under Law", foundations: ["F-03"], claim: "Righteousness comes apart from the law." },
  { id: "F-012", ref: "Romans 3:27", section: "Love & Spirit", foundations: ["F-01"], claim: "The law of belief replaced the law of works." },
  { id: "B-006", ref: "Romans 3:27\u201328", section: "Not Under Law", foundations: ["F-01", "F-03"], claim: "Justified by belief without the deeds of the law." },
  { id: "B-007", ref: "Romans 3:31", section: "Not Under Law", foundations: ["F-03", "F-13"], claim: "Do we then make void the law through faith? Read as if belief set the law aside." },
  { id: "B-008", ref: "Romans 4:5", section: "Not Under Law", foundations: ["F-03"], claim: "Yahuah justifies him that works not." },
  { id: "B-009", ref: "Romans 4:13\u201315", section: "Not Under Law", foundations: ["F-01", "F-03"], claim: "The promise was not through the law; where no law is, there is no transgression." },
  { id: "B-010", ref: "Romans 5:13", section: "Not Under Law", foundations: ["F-01"], claim: "Sin was in the world before the law but not imputed." },
  { id: "B-011", ref: "Romans 5:20", section: "Not Under Law", foundations: ["F-01"], claim: "The law entered that the offence might abound." },
  { id: "B-001", ref: "Romans 6:14", section: "Not Under Law", foundations: ["F-02", "F-03"], claim: "We are not under law but under grace." },
  { id: "B-002", ref: "Romans 6:15", section: "Not Under Law", foundations: ["F-02", "F-03"], claim: "Shall we sin because we are not under law? The question shows the law is gone." },
  { id: "B-003", ref: "Romans 6:23", section: "Not Under Law", foundations: ["F-03"], claim: "Eternal life is a free gift, not a wage, so obedience is irrelevant." },
  { id: "A-007", ref: "Romans 7:1\u20134", section: "Abolished & Nailed", foundations: ["F-02", "F-06"], claim: "We are dead to the Law through the body of Messiah." },
  { id: "A-008", ref: "Romans 7:6", section: "Abolished & Nailed", foundations: ["F-02"], claim: "We are delivered from the Law." },
  { id: "A-009", ref: "Romans 7:7\u201312", section: "Abolished & Nailed", foundations: ["F-01", "F-02"], claim: "The Law produced sin and death, so it had to go." },
  { id: "B-012", ref: "Romans 8:1\u20134", section: "Not Under Law", foundations: ["F-02", "F-03"], claim: "The law of the Spirit freed us from the law of sin and death." },
  { id: "B-013", ref: "Romans 8:7", section: "Not Under Law", foundations: ["F-01"], claim: "The carnal mind is not subject to the law, used to prove the law is fleshly." },
  { id: "B-014", ref: "Romans 9:31\u201332", section: "Not Under Law", foundations: ["F-03"], claim: "Israel sought the law of righteousness and failed." },
  { id: "B-015", ref: "Romans 10:4", section: "Not Under Law", foundations: ["F-04", "F-13"], claim: "Messiah is the end of the law." },
  { id: "B-016", ref: "Romans 11:6", section: "Not Under Law", foundations: ["F-03"], claim: "If by grace, then it is no more of works." },
  { id: "F-005", ref: "Romans 13:8\u201310", section: "Love & Spirit", foundations: ["F-01", "F-04"], claim: "Love is the fulfilling of the law, so love is all that remains." },
  { id: "D-011", ref: "Romans 14:2\u20133", section: "Clean & Unclean", foundations: ["F-08", "F-10"], claim: "One believes he may eat all things, another eats herbs." },
  { id: "C-004", ref: "Romans 14:5\u20136", section: "Sabbath", foundations: ["F-08", "F-10"], claim: "One man esteems one day above another; let every man be persuaded in his own mind." },
  { id: "D-012", ref: "Romans 14:14", section: "Clean & Unclean", foundations: ["F-09", "F-10"], title: "Nothing Unclean of Itself", deck: "The word Paul used, and the argument the chapter says he was settling", slug: "romans-14-14" },  // written
  { id: "D-013", ref: "Romans 14:17", section: "Clean & Unclean", foundations: ["F-10"], claim: "The kingdom is not meat and drink." },
  { id: "D-014", ref: "Romans 14:20\u201321", section: "Clean & Unclean", foundations: ["F-08", "F-10"], claim: "All things indeed are pure." },
  { id: "D-015", ref: "First Corinthians 6:12\u201313", section: "Clean & Unclean", foundations: ["F-10"], claim: "All things are lawful unto me." },
  { id: "E-005", ref: "First Corinthians 7:18\u201319", section: "Circumcision", foundations: ["F-14"], claim: "Circumcision is nothing, uncircumcision is nothing." },
  { id: "D-016", ref: "First Corinthians 8:4\u20138", section: "Clean & Unclean", foundations: ["F-10"], claim: "Meat does not commend us to Yahuah." },
  { id: "D-017", ref: "First Corinthians 10:23\u201327", section: "Clean & Unclean", foundations: ["F-10"], claim: "Whatsoever is sold in the market, eat, asking no question." },
  { id: "B-031", ref: "First Corinthians 15:56", section: "Not Under Law", foundations: ["F-02"], claim: "The strength of sin is the law." },
  { id: "C-019", ref: "First Corinthians 16:1\u20132", section: "Sabbath", foundations: ["F-11"], claim: "The collection was taken on the first day of the week." },
  { id: "F-013", ref: "Second Corinthians 3:3", section: "Love & Spirit", foundations: ["F-05"], claim: "Written not in tables of stone but in fleshly tables of the heart." },
  { id: "A-004", ref: "Second Corinthians 3:6", section: "Abolished & Nailed", foundations: ["F-01", "F-05"], claim: "The letter kills, the Spirit gives life, so the written Law is dead." },
  { id: "A-005", ref: "Second Corinthians 3:7\u201311", section: "Abolished & Nailed", foundations: ["F-04", "F-05"], claim: "What was written and engraven in stones is done away, so the Ten Commandments are abolished." },
  { id: "A-006", ref: "Second Corinthians 3:13\u201314", section: "Abolished & Nailed", foundations: ["F-05"], claim: "The veil is done away with the old covenant." },
  { id: "F-015", ref: "Second Corinthians 5:17", section: "Love & Spirit", foundations: ["F-03"], claim: "Old things are passed away, all things are become new." },
  { id: "E-009", ref: "Galatians 2:11\u201314", section: "Circumcision", foundations: ["F-09", "F-14"], claim: "Peter was rebuked for separating from Gentiles, proving Torah divides." },
  { id: "B-017", ref: "Galatians 2:16", section: "Not Under Law", foundations: ["F-01", "F-03"], claim: "By the works of the law shall no flesh be justified." },
  { id: "B-018", ref: "Galatians 2:19", section: "Not Under Law", foundations: ["F-02"], claim: "I through the law am dead to the law." },
  { id: "B-019", ref: "Galatians 2:21", section: "Not Under Law", foundations: ["F-03"], claim: "If righteousness comes by the law, Messiah died in vain." },
  { id: "B-020", ref: "Galatians 3:2, 5", section: "Not Under Law", foundations: ["F-01", "F-03"], claim: "Did you receive the Spirit by the works of the law?" },
  { id: "B-021", ref: "Galatians 3:10\u201313", section: "Not Under Law", foundations: ["F-02", "F-06"], claim: "Messiah redeemed us from the curse of the law." },
  { id: "A-010", ref: "Galatians 3:19", section: "Abolished & Nailed", foundations: ["F-01", "F-06"], claim: "The Law was added because of transgressions, a temporary measure." },
  { id: "B-022", ref: "Galatians 3:21", section: "Not Under Law", foundations: ["F-03"], claim: "If the law could give life, righteousness would be by the law." },
  { id: "A-011", ref: "Galatians 3:23\u201325", section: "Abolished & Nailed", foundations: ["F-02", "F-03"], claim: "The Law was a schoolmaster until Messiah; we are no longer under it." },
  { id: "G-018", ref: "Galatians 4:4\u20135", section: "Dividing Line", foundations: ["F-02", "F-06"], claim: "Made under the law to redeem them that were under the law." },
  { id: "C-003", ref: "Galatians 4:9\u201311", section: "Sabbath", foundations: ["F-08", "F-09"], claim: "Days, months, times, and years are weak and beggarly elements." },
  { id: "B-025", ref: "Galatians 4:21\u201331", section: "Not Under Law", foundations: ["F-03", "F-05"], claim: "Sinai is Hagar, the covenant of bondage." },
  { id: "B-023", ref: "Galatians 5:1\u20134", section: "Not Under Law", foundations: ["F-01", "F-03", "F-14"], claim: "Those who keep the law have fallen from favor and are severed from Messiah." },
  { id: "E-003", ref: "Galatians 5:2\u20136", section: "Circumcision", foundations: ["F-03", "F-14"], claim: "If you be circumcised, Messiah profits you nothing." },
  { id: "F-006", ref: "Galatians 5:14", section: "Love & Spirit", foundations: ["F-01", "F-04"], claim: "All the law is fulfilled in one word, love." },
  { id: "B-024", ref: "Galatians 5:18", section: "Not Under Law", foundations: ["F-02"], claim: "If led by the Spirit, you are not under the law." },
  { id: "F-007", ref: "Galatians 5:22\u201323", section: "Love & Spirit", foundations: ["F-01"], claim: "Against the fruit of the Spirit there is no law." },
  { id: "F-008", ref: "Galatians 6:2", section: "Love & Spirit", foundations: ["F-01", "F-13"], claim: "We are under the law of Messiah, a different law." },
  { id: "E-004", ref: "Galatians 6:15", section: "Circumcision", foundations: ["F-03"], claim: "Circumcision avails nothing, but a new creature." },
  { id: "G-014", ref: "Ephesians 1:10", section: "Dividing Line", foundations: ["F-15"], claim: "The dispensation of the fulness of times." },
  { id: "B-026", ref: "Ephesians 2:8\u20139", section: "Not Under Law", foundations: ["F-03"], claim: "Saved by favor, not of works, lest any man should boast." },
  { id: "E-011", ref: "Ephesians 2:11\u201313", section: "Circumcision", foundations: ["F-14"], claim: "Gentiles were once strangers to the covenants but are now brought near." },
  { id: "A-001", ref: "Ephesians 2:14\u201315", section: "Abolished & Nailed", foundations: ["F-01", "F-04", "F-14"], claim: "The Law of commandments was abolished in the flesh of Messiah." },
  { id: "G-013", ref: "Ephesians 3:2\u20136", section: "Dividing Line", foundations: ["F-14", "F-15"], claim: "The dispensation of favor is a new administration replacing the law." },
  { id: "B-027", ref: "Philippians 3:2\u20139", section: "Not Under Law", foundations: ["F-03", "F-14"], claim: "Paul counted his law-righteousness as dung." },
  { id: "E-008", ref: "Philippians 3:3", section: "Circumcision", foundations: ["F-14"], claim: "We are the circumcision who worship in the Spirit." },
  { id: "G-015", ref: "Colossians 1:25\u201326", section: "Dividing Line", foundations: ["F-14", "F-15"], claim: "A dispensation given to Paul, a hidden mystery now revealed." },
  { id: "E-007", ref: "Colossians 2:11", section: "Circumcision", foundations: ["F-14"], claim: "We are circumcised with the circumcision of Messiah." },
  { id: "A-002", ref: "Colossians 2:14", section: "Abolished & Nailed", foundations: ["F-01", "F-02", "F-06"], title: "The Bill, Not the Book", deck: "What exactly did Yahuah nail to the tree?", slug: "colossians-2-14" },  // written
  // merged 1215: Colossians 2:17 claim answered here (was A-003 Colossians 2:17, "Abolished & Nailed": "The Law was only a shadow; the body has come, so the shadow is gone.")
  { id: "C-001", ref: "Colossians 2:16\u201317", section: "Sabbath", foundations: ["F-07", "F-08", "F-09"], title: "Let No Man Judge You", deck: "Who was judging the Colossians \u2014 and for what?", slug: "colossians-2-16-17" },  // written
  { id: "C-002", ref: "Colossians 2:20\u201323", section: "Sabbath", foundations: ["F-08", "F-09", "F-10"], title: "Touch Not, Taste Not", deck: "Paul tells you whose rules these are.", slug: "colossians-2-20-23" },  // written
  { id: "B-030", ref: "First Timothy 1:8\u20139", section: "Not Under Law", foundations: ["F-01", "F-02"], claim: "The law is not made for a righteous man." },
  { id: "D-018", ref: "First Timothy 4:1\u20135", section: "Clean & Unclean", foundations: ["F-09", "F-10"], title: "Created to Be Received", deck: "Four words in the middle of the passage that decide the whole of it", slug: "first-timothy-4" },  // written
  { id: "B-029", ref: "Second Timothy 1:9", section: "Not Under Law", foundations: ["F-03"], claim: "Saved not according to our works." },
  { id: "G-012", ref: "Second Timothy 2:15", section: "Dividing Line", foundations: ["F-15"], claim: "Rightly dividing the word means dividing Israel from the church." },
  { id: "D-019", ref: "Titus 1:14\u201315", section: "Clean & Unclean", foundations: ["F-09", "F-10"], title: "Unto the Pure", deck: "The verse before it names what Paul was warning against", slug: "titus-1-15" },  // written
  { id: "B-028", ref: "Titus 3:5\u20138", section: "Not Under Law", foundations: ["F-03"], claim: "Not by works of righteousness which we have done." },
  { id: "G-019", ref: "Titus 3:9", section: "Dividing Line", foundations: ["F-09"], claim: "Avoid genealogies and strivings about the law." },
  { id: "G-016", ref: "Hebrews 1:1\u20132", section: "Dividing Line", foundations: ["F-13"], claim: "Yahuah spoke by prophets, but now by His Son, a change of voice." },
  { id: "C-005", ref: "Hebrews 4:1\u201310", section: "Sabbath", foundations: ["F-12"], claim: "Yahushua is our Sabbath rest, so the day is fulfilled." },
  { id: "A-012", ref: "Hebrews 7:11\u201312", section: "Abolished & Nailed", foundations: ["F-04", "F-06"], claim: "A change of the priesthood means a change of the Law." },
  { id: "A-013", ref: "Hebrews 7:18\u201319", section: "Abolished & Nailed", foundations: ["F-04", "F-06"], claim: "The former commandment was disannulled because it was weak and unprofitable." },
  { id: "A-014", ref: "Hebrews 8:6\u20137", section: "Abolished & Nailed", foundations: ["F-05"], claim: "A better covenant means the first was faulty." },
  { id: "A-016", ref: "Hebrews 8:10", section: "Abolished & Nailed", foundations: ["F-05"], claim: "Yahuah writes a new law within, replacing the old one." },
  { id: "A-015", ref: "Hebrews 8:13", section: "Abolished & Nailed", foundations: ["F-05", "F-06"], claim: "The old covenant decays and is ready to vanish away." },
  { id: "A-017", ref: "Hebrews 9:9\u201310", section: "Abolished & Nailed", foundations: ["F-06", "F-07"], claim: "Carnal ordinances were imposed only until the time of reformation." },
  { id: "A-021", ref: "Hebrews 9:15\u201317", section: "Abolished & Nailed", foundations: ["F-05"], claim: "A testament is only in force after the death of the testator, so the old one is closed." },
  { id: "A-018", ref: "Hebrews 10:1", section: "Abolished & Nailed", foundations: ["F-06", "F-07"], claim: "The Law was a shadow of good things to come." },
  { id: "A-019", ref: "Hebrews 10:9", section: "Abolished & Nailed", foundations: ["F-06"], claim: "He takes away the first that He may establish the second." },
  { id: "G-022", ref: "Hebrews 10:16\u201318", section: "Dividing Line", foundations: ["F-05", "F-06"], claim: "No more offering for sin means no more law." },
  { id: "A-020", ref: "Hebrews 12:18\u201324", section: "Abolished & Nailed", foundations: ["F-02", "F-05"], claim: "We came to Zion, not to Sinai, so Sinai's law is behind us." },
  { id: "D-020", ref: "Hebrews 13:9", section: "Clean & Unclean", foundations: ["F-06", "F-10"], claim: "Do not be carried about with divers doctrines concerning meats." },
  { id: "F-009", ref: "James 1:25", section: "Love & Spirit", foundations: ["F-01", "F-05"], claim: "The perfect law of liberty is a new law." },
  { id: "F-010", ref: "James 2:8", section: "Love & Spirit", foundations: ["F-01"], claim: "The royal law is love, not Moses." },
  { id: "B-032", ref: "James 2:10", section: "Not Under Law", foundations: ["F-01", "F-03"], claim: "Break one point and you are guilty of all, so no one can keep it." },
  { id: "F-011", ref: "James 2:12", section: "Love & Spirit", foundations: ["F-01", "F-05"], claim: "We will be judged by the law of liberty." },
  { id: "F-014", ref: "First John 3:23", section: "Love & Spirit", foundations: ["F-01"], claim: "His commandment is only to believe and to love." },
  { id: "C-020", ref: "Revelation 1:10", section: "Sabbath", foundations: ["F-11"], claim: "John was in the Spirit on the Lord's Day, meaning Sunday." },
];
