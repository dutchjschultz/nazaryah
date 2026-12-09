// src/data/trinity-files.js · 1209 V11
// V11 (Etsy Load Trinity Files Six 1209 V1): six written and linked — Matthew 25:31-32, Acts 20:28,
// 2 Thessalonians 2:13-14 ["VII"], Titus 2:13 ["III"], Hebrews 1:3, 1 Peter 3:14-16 ["IX"]. List total unchanged at 161.
// V10 (Etsy Handoff John 5-18 1125 V1): John 5:18 written and linked — "The Charge and the Answer"
// (trinity-files-john-5-18). foundations ["VI"] — The Authority He Was Given. List total unchanged at 161.
// V9 (Trinity Cleanup Upload 1123 V1): six coming "I am" entries removed (Matthew 14:27, John 4:14, 26, John 6:20,
// John 8:24, 28, John 13:18-19, John 14:6); John 8:58 foundations cleared (Foundation IV, I AM, retired). Foundation ids
// remapped to the renumbered list (VI->V, VII->VI, X->IX). List total 167 -> 161.
// V8 (Trinity Files Upload 1122 V2): Mark 12:29-30 written and linked — "One Lord, Our God" (trinity-files-mark-12-29-30).
// foundations ["II", "X"] — The "Us" Passages and The One Sent in His Name. List total unchanged at 167.
// V7 (Etsy Handoff Philippians 2-5-8 1122 V1): Philippians 2:5-8 written and linked — "The Hand That Did Not Reach"
// (trinity-files-philippians-2-5-8). foundations [] — it cites none of the Foundations. List total unchanged at 167.
// V6 (Torah Quick Scroll Handoff 1115 V1): Numbers 6:24-27 added and written — "One Name on the People"
// (trinity-files-numbers-6-24-27). It was not on the list, so it goes in at its canonical place after Genesis 35:7.
// foundations [] — it leans on none of Foundations I to VII. List total 166 -> 167; everything after it renumbers itself.
// V5 (Dutch 1016): John 2:19-21 (#49, "The Temple He Would Raise") and John 10:17-18
// (#57, "The Commandment He Received") written and linked; both cite Foundation VII,
// The Authority He Was Given. List total unchanged at 166.
// V4 (Dutch 1014): two COMING entries added — John 2:19-21 (after John 1:18, now
// #49) and John 10:17-18 (after John 10:1-16, now #57). No slug or link yet: the
// papers are drafts awaiting Dutch. Numbers are by position, so everything after
// each insert renumbers itself; the list is now 166.
// V3: Hebrews 9:16-17 added and written — "A Will Nobody Wrote"
// (trinity-files-hebrews-9-16-17). It was not on the list, so it goes in at its
// canonical place after Hebrews 9:14. foundations [] — it cites the go'el-kopher
// study, which is not one of the Trinity Foundations I to VI.
// V2: `foundations` added to every entry for the Sort by Foundation control —
// ids from src/data/trinity-foundations.js ("I" to "VII"). Written entries take
// them from the study's own Reference Piece pointer ("Foundation: … →"); coming
// entries carry [] until the Trinity project's tag list arrives.
// V1: first build — every proof text on one numbered list, written and coming, in canonical order.
//
// HOW THIS FILE WORKS
//  - One object per Trinity File, in canonical (Bible-book) order. Order = the number on the page.
//    Numbers are assigned by position at build time; never type a number by hand.
//  - A file is WRITTEN when it has a slug. A file with no slug shows as COMING.
//  - To publish a new study: find its entry, delete the `claim` line, add `title`, `deck`, `slug`.
//    The count ("X of Y written"), the link, and the filters all rebuild themselves.
//  - To add a verse not on the list: insert it at its canonical place with `ref`, `section`, `claim`.
//  - `section` must be one of these four strings, character for character:
//      "Tanakh" | "Gospels" | "Acts & Letters" | "Revelation"
//  - `foundations` = the Trinity Foundations the study cites, by id ("I" to "IX"),
//    lowest first. Names and links come from src/data/trinity-foundations.js;
//    never type a foundation name here. Must match the study's Reference Piece.
//  - `claim` = the words its defenders quote, KJV wording. Shown only while the file is coming.
//

export const trinityFiles = [
  { ref: "Genesis 1:1-2", section: "Tanakh", foundations: [], title: "In the Beginning, Elohim", deck: "The plural name that wears a single hand", slug: "trinity-files-genesis-1-1-2" },
  { ref: "Genesis 1:26", section: "Tanakh", foundations: ["II"], title: "“Let Us Make Man”", deck: "A King announces to His court, then creates alone", slug: "trinity-files-genesis-1-26" },
  { ref: "Genesis 3:22", section: "Tanakh", foundations: ["II"], title: "“Like One of Us”", deck: "One of a company, not one inside the Almighty", slug: "trinity-files-genesis-3-22" },
  { ref: "Genesis 11:7", section: "Tanakh", foundations: ["II"], title: "“Let Us Go Down”", deck: "Wrapped on both sides by the One who acts alone", slug: "trinity-files-genesis-11-7" },
  { ref: "Genesis 18-19", section: "Tanakh", foundations: [], title: "Three Came to the Tent", deck: "The visitor who bore the Name was sent by the One who owns it", slug: "trinity-files-genesis-18-19" },
  { ref: "Genesis 20:13", section: "Tanakh", foundations: ["II"], title: "The Hand That Led Abraham", deck: "A plural verb is the dress of the language, not a count of gods", slug: "trinity-files-genesis-20-13" },
  { ref: "Genesis 35:7", section: "Tanakh", foundations: ["II"], title: "Where God Appeared", deck: "One Maker met Jacob, however the verb is spelled", slug: "trinity-files-genesis-35-7" },
  { ref: "Numbers 6:24-27", section: "Tanakh", foundations: [], title: "One Name on the People", deck: "Three lines of blessing, one name, one speaker who says “I”", slug: "trinity-files-numbers-6-24-27" },
  { ref: "2 Samuel 7:23", section: "Tanakh", foundations: ["II"], title: "The One Who Went to Redeem", deck: "David’s plural verb counts letters, never persons", slug: "trinity-files-2-samuel-7-23" },
  { ref: "Psalm 45:6-7", section: "Tanakh", foundations: [], title: "A Throne, and a God Above It", deck: "The king hailed as god still bows to a God of his own", slug: "trinity-files-psalm-45-6-7" },
  { ref: "Psalm 58:11", section: "Tanakh", foundations: ["II"], title: "The Bench of One Judge", deck: "A plural form is the fullness of His justice, not a second judge", slug: "trinity-files-psalm-58-11" },
  { ref: "Psalm 110:1", section: "Tanakh", foundations: [], title: "My Lord, the Other Lord", deck: "The second “lord” is a man at the right hand, not Yahuah", slug: "trinity-files-psalm-110-1" },
  { ref: "Proverbs 30:4", section: "Tanakh", foundations: [], title: "The Name of the Son", deck: "A riddle to humble proud men, answered by a firstborn people", slug: "trinity-files-proverbs-30-4" },
  { ref: "Ecclesiastes 12:1", section: "Tanakh", foundations: ["II"], title: "“Remember Thy Creator”", deck: "Hebrew lays its grandest plural like a crown on the Maker", slug: "trinity-files-ecclesiastes-12-1" },
  { ref: "Isaiah 6:8", section: "Tanakh", foundations: ["II"], title: "“Who Will Go For Us?”", deck: "A King speaks, and His court is already in the room", slug: "trinity-files-isaiah-6-8" },
  { ref: "Isaiah 9:6", section: "Tanakh", foundations: [], title: "The Names the Child Would Bear", deck: "A throne-name that proclaims the Father, laid on the Son", slug: "trinity-files-isaiah-9-6" },
  { ref: "Isaiah 40:13-14", section: "Tanakh", foundations: [], title: "The Mind No One Taught", deck: "The Spirit of Yahuah is His own mind, not a second counselor", slug: "trinity-files-isaiah-40-13-14" },
  { ref: "Isaiah 48:16", section: "Tanakh", foundations: [], title: "The Sender and the Sent", deck: "One Sender, His own Spirit, and a comma the Hebrew never wrote", slug: "trinity-files-isaiah-48-16" },
  { ref: "Isaiah 61:1", section: "Tanakh", foundations: [], title: "Anointed, Filled, and Sent", deck: "The servant who is anointed has Another who anoints him", slug: "trinity-files-isaiah-61-1" },
  { ref: "Isaiah 63:8-10", section: "Tanakh", foundations: [], title: "His Presence, His Own Spirit", deck: "A single possessive binds the messenger and the Spirit to the One", slug: "trinity-files-isaiah-63-8-10" },
  { ref: "Jeremiah 23:5-6", section: "Tanakh", foundations: [], title: "The Name the Branch Would Carry", deck: "A title that honors Yahuah, as cities and altars bore His name", slug: "trinity-files-jeremiah-23-5-6" },
  { ref: "Daniel 7:13-14", section: "Tanakh", foundations: [], title: "“And There Was Given Him”", deck: "One led in and handed a kingdom is no equal of the Giver", slug: "trinity-files-daniel-7-13-14" },
  { ref: "Hosea 1:6-7", section: "Tanakh", foundations: [], title: "Saved by Their God", deck: "Yahuah delivering by Yahuah’s own hand, fulfilled in history", slug: "trinity-files-hosea-1-6-7" },
  { ref: "Micah 5:2", section: "Tanakh", foundations: [], title: "Whose Goings Forth Are of Old", deck: "Foreknown in the Father’s plan, not pre-existing as a second God", slug: "trinity-files-micah-5-2" },
  { ref: "Zechariah 2:8-11", section: "Tanakh", foundations: [], title: "Sent by the One Who Bears the Name", deck: "The messenger speaks with Yahuah’s authority, under Yahuah’s command", slug: "trinity-files-zechariah-2-8-11" },
  { ref: "Zechariah 14:9", section: "Tanakh", foundations: [], title: "One Name in All the Earth", deck: "The day the idols fall and Yahuah alone is known", slug: "trinity-files-zechariah-14-9" },
  { ref: "Matthew 3:13-17", section: "Gospels", foundations: [], title: "The Anointing at the Jordan", deck: "A Priest, a King, and the Father’s Oil", slug: "trinity-files-matthew-3-13-17" },
  { ref: "Matthew 5:21-44", section: "Gospels", foundations: [], claim: "“But I say unto you” — authority over the Law" },
  { ref: "Matthew 9:2", section: "Gospels", foundations: [], claim: "“Thy sins be forgiven thee”" },
  { ref: "Matthew 12:6, 8", section: "Gospels", foundations: [], claim: "Greater than the temple, Lord of the Sabbath" },
  { ref: "Matthew 12:32", section: "Gospels", foundations: [], claim: "Blasphemy against the Holy Ghost" },
  { ref: "Matthew 16:27", section: "Gospels", foundations: [], claim: "“He shall reward every man according to his works”" },
  { ref: "Matthew 19:17-21", section: "Gospels", foundations: [], claim: "“Come and follow me”" },
  { ref: "Matthew 21:9", section: "Gospels", foundations: [], claim: "“He that cometh in the name of the Lord”" },
  { ref: "Matthew 23:9-10", section: "Gospels", foundations: [], claim: "One Father, one Master" },
  { ref: "Matthew 23:37-39", section: "Gospels", foundations: [], claim: "“As a hen gathereth her chickens”" },
  { ref: "Matthew 25:31-32", section: "Gospels", foundations: [], title: "The Shepherd on the Throne", deck: "A man on the judgment seat, and the One who seated Him.", slug: "trinity-files-matthew-25-31-32" },
  { ref: "Matthew 26:64", section: "Gospels", foundations: [], claim: "“Sitting on the right hand of power”" },
  { ref: "Matthew 28:19", section: "Gospels", foundations: [], claim: "“In the name of the Father, and of the Son, and of the Holy Ghost”" },
  { ref: "Mark 2:5-7", section: "Gospels", foundations: [], title: "Authority Lent, Not Owned", deck: "The doubters’ premise, undone by a Son who was given the right", slug: "trinity-files-mark-2-5-7" },
  { ref: "Mark 12:29-30", section: "Gospels", foundations: ["II", "IX"], title: "One Lord, Our God", deck: "The Master recited the Shema and called Yahuah “our God.” The worshipper is never the One He worships.", slug: "trinity-files-mark-12-29-30" },
  { ref: "Mark 13:32", section: "Gospels", foundations: [], title: "The One Thing the Son Did Not Know", deck: "A day kept back from the Son and held by the Father alone", slug: "trinity-files-mark-13-32" },
  { ref: "Luke 1:35", section: "Gospels", foundations: [], claim: "“The power of the Highest shall overshadow thee”" },
  { ref: "Luke 4:18", section: "Gospels", foundations: [], claim: "“The Spirit of the Lord is upon me”" },
  { ref: "Luke 7:16", section: "Gospels", foundations: [], claim: "“God hath visited his people”" },
  { ref: "John 1:1", section: "Gospels", foundations: [], title: "“The Word Was God”", deck: "A man’s word is not a second man; Yahuah’s Word is Yahuah speaking", slug: "trinity-files-john-1-1" },
  { ref: "John 1:14", section: "Gospels", foundations: [], claim: "“The Word was made flesh”" },
  { ref: "John 1:18", section: "Gospels", foundations: [], claim: "“The only begotten Son” — or “only begotten God”" },
  { ref: "John 2:19-21", section: "Gospels", foundations: ["VI"], title: "The Temple He Would Raise", deck: "Destroy or raise up — the same two words stand over every believer’s temple.", slug: "trinity-files-john-2-19-21" },
  { ref: "John 5:18", section: "Gospels", foundations: ["VI"], title: "The Charge and the Answer", deck: "Two accusations, one sentence, and the Father named in the middle of it", slug: "trinity-files-john-5-18" },
  { ref: "John 7:37-38", section: "Gospels", foundations: [], claim: "“Rivers of living water”" },
  { ref: "John 8:58", section: "Gospels", foundations: [], title: "“Before Abraham Was, I Am”", deck: "Plain Greek words for being, not the divine Name of Exodus", slug: "trinity-files-john-8-58" },
  { ref: "John 10:1-16", section: "Gospels", foundations: [], claim: "“I am the good shepherd”" },
  { ref: "John 10:17-18", section: "Gospels", foundations: ["VI"], title: "The Commandment He Received", deck: "The right to take life again — given to the Son, offered to every believer.", slug: "trinity-files-john-10-17-18" },
  { ref: "John 10:22-39", section: "Gospels", foundations: [], title: "One With the Father", deck: "A oneness of mission claimed by the Son who was sent", slug: "trinity-files-john-10-22-39" },
  { ref: "John 11:25", section: "Gospels", foundations: [], title: "The Resurrection and the Life", deck: "A role the Father gave, not a nature the Son owned", slug: "trinity-files-john-11-25" },
  { ref: "John 12:13", section: "Gospels", foundations: [], claim: "“Blessed is the King of Israel that cometh in the name of the Lord”" },
  { ref: "John 12:38-41", section: "Gospels", foundations: [], claim: "“When he saw his glory, and spake of him”" },
  { ref: "John 14:9-11", section: "Gospels", foundations: [], claim: "“He that hath seen me hath seen the Father”" },
  { ref: "John 14:16-17, 26", section: "Gospels", foundations: [], claim: "“Another Comforter”" },
  { ref: "John 15:26", section: "Gospels", foundations: [], claim: "“The Spirit of truth, which proceedeth from the Father”" },
  { ref: "John 16:7, 13", section: "Gospels", foundations: [], claim: "“When he, the Spirit of truth, is come”" },
  { ref: "John 17:5", section: "Gospels", foundations: [], title: "The Glory Kept in Waiting", deck: "A glory promised in the Father’s plan before the world was made", slug: "trinity-files-john-17-5" },
  { ref: "John 20:22", section: "Gospels", foundations: [], claim: "“He breathed on them”" },
  { ref: "John 20:28", section: "Gospels", foundations: [], title: "“My Lord and My God”", deck: "The same chapter names whose God Thomas meant", slug: "trinity-files-john-20-28" },
  { ref: "John 21:17", section: "Gospels", foundations: [], claim: "“Lord, thou knowest all things”" },
  { ref: "Acts 1:11-12", section: "Acts & Letters", foundations: [], claim: "“This same Jesus … shall so come”" },
  { ref: "Acts 2:17-18, 33", section: "Acts & Letters", foundations: [], claim: "“He hath shed forth this”" },
  { ref: "Acts 3:14", section: "Acts & Letters", foundations: [], claim: "“The Holy One and the Just”" },
  { ref: "Acts 5:3-4, 9", section: "Acts & Letters", foundations: [], claim: "“Lie to the Holy Ghost … not unto men, but unto God”" },
  { ref: "Acts 7:52", section: "Acts & Letters", foundations: [], claim: "“The coming of the Just One”" },
  { ref: "Acts 7:59", section: "Acts & Letters", foundations: [], claim: "“Lord Jesus, receive my spirit”" },
  { ref: "Acts 10:43", section: "Acts & Letters", foundations: [], claim: "“Through his name whosoever believeth”" },
  { ref: "Acts 20:28", section: "Acts & Letters", foundations: [], title: "The Price of the Flock", deck: "Whose blood does Scripture call “his own”?", slug: "trinity-files-acts-20-28" },
  { ref: "Acts 22:14", section: "Acts & Letters", foundations: [], claim: "“See that Just One”" },
  { ref: "Acts 28:25-27", section: "Acts & Letters", foundations: [], claim: "“Well spake the Holy Ghost by Esaias”" },
  { ref: "Romans 1:3-4", section: "Acts & Letters", foundations: [], claim: "Son of David, declared to be the Son of God" },
  { ref: "Romans 8:2", section: "Acts & Letters", foundations: [], claim: "“The law of the Spirit of life”" },
  { ref: "Romans 8:9-29", section: "Acts & Letters", foundations: [], claim: "The Spirit of God, the Spirit of Christ" },
  { ref: "Romans 8:35-39", section: "Acts & Letters", foundations: [], claim: "The love of Christ, the love of God" },
  { ref: "Romans 9:1", section: "Acts & Letters", foundations: [], claim: "“I say the truth in Christ … in the Holy Ghost”" },
  { ref: "Romans 9:5", section: "Acts & Letters", foundations: [], title: "Blessed Be the God Over All", deck: "A doxology that a misplaced comma lifts to a second God", slug: "trinity-files-romans-9-5" },
  { ref: "Romans 9:32-33", section: "Acts & Letters", foundations: [], claim: "“A stumblingstone and rock of offence”" },
  { ref: "Romans 10:13", section: "Acts & Letters", foundations: [], claim: "“Whosoever shall call upon the name of the Lord”" },
  { ref: "Romans 10:20", section: "Acts & Letters", foundations: [], claim: "“I was found of them that sought me not”" },
  { ref: "Romans 14:6-9", section: "Acts & Letters", foundations: [], claim: "“Lord both of the dead and living”" },
  { ref: "Romans 15:30", section: "Acts & Letters", foundations: [], claim: "“For the Lord Jesus Christ’s sake, and for the love of the Spirit”" },
  { ref: "1 Corinthians 2:10-11", section: "Acts & Letters", foundations: [], title: "As a Man Knows His Own Mind", deck: "The Spirit of Yahuah is His own self, as your spirit is yours", slug: "trinity-files-1-corinthians-2-10-11" },
  { ref: "1 Corinthians 2:16", section: "Acts & Letters", foundations: [], claim: "“We have the mind of Christ”" },
  { ref: "1 Corinthians 8:4-6", section: "Acts & Letters", foundations: [], title: "One God, One Lord", deck: "Paul splits the confession and keeps “God” for the Father", slug: "trinity-files-1-corinthians-8-4-6" },
  { ref: "1 Corinthians 12:4-11", section: "Acts & Letters", foundations: [], claim: "Same Spirit, same Lord, same God" },
  { ref: "2 Corinthians 1:21-22", section: "Acts & Letters", foundations: [], claim: "Stablished, anointed, and sealed" },
  { ref: "2 Corinthians 3:17", section: "Acts & Letters", foundations: [], title: "The Lord Who Is the Spirit", deck: "The Spirit of Yahuah and Yahuah are one presence, not two", slug: "trinity-files-2-corinthians-3-17" },
  { ref: "2 Corinthians 4:4", section: "Acts & Letters", foundations: [], claim: "“Christ, who is the image of God”" },
  { ref: "2 Corinthians 5:10", section: "Acts & Letters", foundations: [], claim: "“The judgment seat of Christ”" },
  { ref: "2 Corinthians 10:17", section: "Acts & Letters", foundations: [], title: "Glory in the Lord", deck: "A line lifted from the prophet, where the Name was already spoken", slug: "trinity-files-2-corinthians-10-17" },
  { ref: "2 Corinthians 13:14", section: "Acts & Letters", foundations: [], title: "And the Love of God", deck: "The Father, the Son, and the Father’s Breath", slug: "trinity-files-2-corinthians-13-14" },
  { ref: "Galatians 4:4-6", section: "Acts & Letters", foundations: [], title: "“The Spirit of His Son”", deck: "One Spirit — the Father’s — that filled the Son and now fills you", slug: "trinity-files-galatians-4-4-6" },
  { ref: "Galatians 6:14", section: "Acts & Letters", foundations: [], title: "Glory in the Cross", deck: "The boast the Messiah Himself named His hour of glory", slug: "trinity-files-galatians-6-14" },
  { ref: "Ephesians 1:3-14", section: "Acts & Letters", foundations: [], title: "Blessed Be the God and Father", deck: "The Blessing That Names Its God", slug: "trinity-files-ephesians-1-3-14" },
  { ref: "Ephesians 2:18-5:20", section: "Acts & Letters", foundations: [], title: "One God and Father of All", deck: "The Three Named Together, and the One Above All", slug: "trinity-files-ephesians-2-18-5-20" },
  { ref: "Ephesians 4:8", section: "Acts & Letters", foundations: [], title: "The Spoils Handed Down", deck: "How Yahuah’s triumph became gifts in the Messiah’s hands", slug: "trinity-files-ephesians-4-8" },
  { ref: "Philippians 2:5-8", section: "Acts & Letters", foundations: [], title: "The Hand That Did Not Reach", deck: "Two sons in the image of God, and the one who would not grab", slug: "trinity-files-philippians-2-5-8" },
  { ref: "Philippians 2:10-11", section: "Acts & Letters", foundations: [], claim: "“Every knee should bow”" },
  { ref: "Philippians 3:3", section: "Acts & Letters", foundations: [], claim: "“Worship God in the spirit, and rejoice in Christ Jesus”" },
  { ref: "Colossians 1:15", section: "Acts & Letters", foundations: [], claim: "“The image of the invisible God”" },
  { ref: "Colossians 1:16", section: "Acts & Letters", foundations: [], claim: "“By him were all things created”" },
  { ref: "Colossians 2:2", section: "Acts & Letters", foundations: [], claim: "“The mystery of God, and of the Father, and of Christ”" },
  { ref: "Colossians 2:9", section: "Acts & Letters", foundations: [], title: "All the Fulness, Bodily", deck: "The Father set His dwelling in the Son, as once in the temple", slug: "trinity-files-colossians-2-9" },
  { ref: "1 Thessalonians 1:3-6", section: "Acts & Letters", foundations: [], claim: "God the Father, the Lord Jesus, and the Holy Ghost" },
  { ref: "2 Thessalonians 1:12", section: "Acts & Letters", foundations: [], claim: "“Our God and the Lord Jesus Christ”" },
  { ref: "2 Thessalonians 2:13-14", section: "Acts & Letters", foundations: ["VII"], title: "Chosen by One", deck: "Three names in one sentence, and only one is called God.", slug: "trinity-files-2-thessalonians-2-13-14" },
  { ref: "2 Thessalonians 3:5", section: "Acts & Letters", foundations: [], claim: "“The Lord direct your hearts into the love of God”" },
  { ref: "1 Timothy 2:5-6", section: "Acts & Letters", foundations: [], title: "One God, One Mediator", deck: "A man stands in the middle — and a man is not the God he carries us to", slug: "trinity-files-1-timothy-2-5-6" },
  { ref: "1 Timothy 3:16", section: "Acts & Letters", foundations: [], claim: "“God was manifest in the flesh”" },
  { ref: "2 Timothy 4:18", section: "Acts & Letters", foundations: [], claim: "“To whom be glory for ever and ever”" },
  { ref: "Titus 2:13", section: "Acts & Letters", foundations: ["III"], title: "The Glory That Appears", deck: "What believers are really watching for on the day He returns.", slug: "trinity-files-titus-2-13" },
  { ref: "Titus 3:5-6", section: "Acts & Letters", foundations: [], claim: "Renewing of the Holy Ghost, shed through Jesus Christ" },
  { ref: "Hebrews 1:2", section: "Acts & Letters", foundations: [], claim: "“By whom also he made the worlds”" },
  { ref: "Hebrews 1:3", section: "Acts & Letters", foundations: [], title: "The Stamp and the Seal", deck: "A king’s seal leaves a perfect mark. Is the mark the king?", slug: "trinity-files-hebrews-1-3" },
  { ref: "Hebrews 1:6", section: "Acts & Letters", foundations: [], claim: "“Let all the angels of God worship him”" },
  { ref: "Hebrews 1:8-9", section: "Acts & Letters", foundations: [], claim: "“Thy throne, O God, is for ever and ever”" },
  { ref: "Hebrews 1:10-12", section: "Acts & Letters", foundations: [], claim: "“Thou, Lord, in the beginning hast laid the foundation of the earth”" },
  { ref: "Hebrews 3:1-4", section: "Acts & Letters", foundations: [], claim: "“He that built all things is God”" },
  { ref: "Hebrews 3:7-11", section: "Acts & Letters", foundations: [], claim: "“As the Holy Ghost saith”" },
  { ref: "Hebrews 9:14; 10:29-30", section: "Acts & Letters", foundations: [], claim: "“Through the eternal Spirit”" },
  { ref: "Hebrews 9:16-17", section: "Acts & Letters", foundations: [], title: "A Will Nobody Wrote", deck: "A blood covenant, not a lawyer's will — read the dying 'testator' again.", slug: "trinity-files-hebrews-9-16-17" },
  { ref: "Hebrews 13:20", section: "Acts & Letters", foundations: [], claim: "“That great shepherd of the sheep”" },
  { ref: "Hebrews 13:21", section: "Acts & Letters", foundations: [], claim: "“To whom be glory for ever and ever”" },
  { ref: "1 Peter 1:2", section: "Acts & Letters", foundations: [], claim: "Foreknowledge of the Father, sanctification of the Spirit" },
  { ref: "1 Peter 2:8", section: "Acts & Letters", foundations: [], claim: "“A stone of stumbling”" },
  { ref: "1 Peter 3:14-16", section: "Acts & Letters", foundations: ["IX"], title: "Set Apart in the Heart", deck: "Isaiah’s words, Peter’s pen, and the Son who trusts Yahuah.", slug: "trinity-files-1-peter-3-14-16" },
  { ref: "1 Peter 4:11", section: "Acts & Letters", foundations: [], claim: "“To whom be praise and dominion”" },
  { ref: "1 Peter 4:14", section: "Acts & Letters", foundations: [], claim: "“The spirit of glory and of God”" },
  { ref: "1 Peter 5:4", section: "Acts & Letters", foundations: [], claim: "“The chief Shepherd”" },
  { ref: "2 Peter 1:1", section: "Acts & Letters", foundations: ["III"], title: "God, and Savior", deck: "A single title and a textual seam, read to fuse Father and Son", slug: "trinity-files-2-peter-1-1" },
  { ref: "2 Peter 1:21", section: "Acts & Letters", foundations: [], claim: "“Moved by the Holy Ghost”" },
  { ref: "2 Peter 3:18", section: "Acts & Letters", foundations: [], claim: "“To him be glory both now and for ever”" },
  { ref: "1 John 5:7", section: "Acts & Letters", foundations: [], title: "The Verse That Was Never There", deck: "The Comma Johanneum and the Manufactured Witness", slug: "trinity-files-1-john-5-7" },
  { ref: "1 John 5:20", section: "Acts & Letters", foundations: [], claim: "“This is the true God, and eternal life”" },
  { ref: "2 John 7-9", section: "Acts & Letters", foundations: [], claim: "“He hath both the Father and the Son”" },
  { ref: "Jude 4-5", section: "Acts & Letters", foundations: ["I"], title: "The Master and the Lord", deck: "What Jude meant by the two titles — and the name your modern Bible swapped into verse five", slug: "trinity-files-jude-4-5" },
  { ref: "Jude 25", section: "Acts & Letters", foundations: [], title: "Through, Not To", deck: "The doxology that calls the only God the Saviour — and His Son the road the glory travels", slug: "trinity-files-jude-25" },
  { ref: "Revelation 1:17-18", section: "Revelation", foundations: ["V"], title: "Was Dead, and Alive", deck: "The First and the Last, defined by a grave", slug: "trinity-files-revelation-1-17-18" },
  { ref: "Revelation 2:8", section: "Revelation", foundations: ["V"], title: "The First and the Last", deck: "Smyrna’s title — who died, and is alive", slug: "trinity-files-revelation-2-8" },
  { ref: "Revelation 2:23", section: "Revelation", foundations: [], claim: "“I am he which searcheth the reins and hearts”" },
  { ref: "Revelation 3:7", section: "Revelation", foundations: ["V"], title: "The Key of David", deck: "Holy, true, and holding a steward’s key", slug: "trinity-files-revelation-3-7" },
  { ref: "Revelation 5:6", section: "Revelation", foundations: [], claim: "A Lamb in the midst of the throne" },
  { ref: "Revelation 5:9", section: "Revelation", foundations: [], claim: "“They sung a new song”" },
  { ref: "Revelation 5:11-14", section: "Revelation", foundations: [], claim: "“Worthy is the Lamb”" },
  { ref: "Revelation 7:17", section: "Revelation", foundations: [], claim: "“The Lamb … shall feed them”" },
  { ref: "Revelation 11:15", section: "Revelation", foundations: [], claim: "“He shall reign for ever and ever”" },
  { ref: "Revelation 17:14; 19:16", section: "Revelation", foundations: ["V"], title: "A Name Written On Him", deck: "King of kings — crowned, not self-made", slug: "trinity-files-revelation-17-14-19-16" },
  { ref: "Revelation 20:6", section: "Revelation", foundations: [], claim: "“Priests of God and of Christ”" },
  { ref: "Revelation 21:9", section: "Revelation", foundations: [], claim: "“The bride, the Lamb’s wife”" },
  { ref: "Revelation 21:22", section: "Revelation", foundations: [], claim: "“The Lord God Almighty and the Lamb are the temple”" },
  { ref: "Revelation 22:1, 3", section: "Revelation", foundations: [], claim: "“The throne of God and of the Lamb”" },
  { ref: "Revelation 22:3-5", section: "Revelation", foundations: [], claim: "“His servants shall serve him”" },
  { ref: "Revelation 22:6-7, 16", section: "Revelation", foundations: [], claim: "“The Lord God of the holy prophets”" },
  { ref: "Revelation 22:12", section: "Revelation", foundations: [], claim: "“To give every man according as his work shall be”" },
  { ref: "Revelation 22:13", section: "Revelation", foundations: ["V"], title: "Alpha and Omega — Who Speaks?", deck: "The disputed voice of Revelation’s last chapter", slug: "trinity-files-revelation-22-13" },
];
