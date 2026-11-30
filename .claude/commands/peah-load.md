---
description: Load new Pe'ah (Corner of the Field) entries from an attached JSON file onto nazaryah.com
argument-hint: [json file name]
---

# Pe'ah Load: Standing Instructions

Standing procedure for loading Pe'ah entries onto nazaryah.com. It applies to every load, any book, any day. The JSON file to load is attached to the message or named in the arguments: $ARGUMENTS

## Source and schema
1. Use the same Pe'ah data source and schema already used for the Jude and Galatians loads. Do not create a new data file or a new schema.
2. Map the JSON fields onto the existing field names: id, title, reference, book, chapter, verse, verseEnd, group, dateAdded, deck, keyVerse, verses, body (paragraph array). Do not add new fields. Leave out "set" and "wordCount" if the schema has no place for them.
2a. When the JSON carries deck, keyVerse, or verses, use them exactly as given. When it does not, fill them the way the Galatians loads did, without stopping to ask:
   - deck: one sentence copied word for word from the study.
   - keyVerse: the KJV text of the verse that carries the study's point, with LORD/GOD to Yahuah, Jesus to Yahushua, and Christ to Messiah. If that verse is only half a sentence in the KJV, use the next verse in the range that completes the thought.
   - verses: the study's own citations, in the order they appear.
3. "verse" carries the first verse of a range so entries sort in Bible order. "verseEnd" carries the last verse.

## Duplicates and existing entries
4. Before adding anything, check every incoming "id" and "reference" against the live data.
   - Same id or same reference already live: skip it, do not overwrite, and list it in the report.
   - The incoming range overlaps a live entry (for example, a live Galatians 3:16 against an incoming 3:15-17): stop and ask Dutch before loading that entry.
5. Never edit or delete an existing entry unless the attached file is marked as an update (file name contains "updates" or "backfill"). In that case replace only the entries whose id matches, word for word.

## Content rules
6. Body text goes in exactly as written. Do not edit wording, punctuation, names (Yahuah, Yahushua, Messiah), or quotation marks. Paragraphs stay as separate paragraphs.
7. Reference format stays exactly as given, such as "Galatians 2:14" or "Galatians 2:15-16".
8. Group values must match the existing subject chips character for character: Law, One God, Calendar and Feasts, Prophecy, Scripture. If an incoming group matches none of them, stop and ask.
9. Do not touch associations.js.

## Housekeeping
10. If the Pe'ah data file is hand-maintained, bump its line-1 version comment per the house rule and note the book, verse span, and entry count added.
11. Commit message: "Pe'ah: add [Book] [first ch:v]-[last ch:v] ([N] entries)". Push so Netlify deploys.

## Checks after build
12. The book's count in the book drop-down rises by the number of entries added, in Bible order.
13. The new entries appear at the top of the newest-added row, newest dateAdded first.
14. Every existing entry for that book is unchanged and still sorts in Bible order.
15. Each new entry page shows its full verse range in the title area.

## Report back to Dutch
16. Short list: entries added, entries skipped as duplicates, anything held for a question, and the live link to the book's Pe'ah list.

## If something does not fit
17. If the schema needs a field the JSON does not have and rule 2a does not cover, stop and ask Dutch with plain choices he can paste back. Do not invent content.
