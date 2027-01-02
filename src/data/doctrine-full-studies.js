// doctrine-full-studies 0101 V1.js
// V1: the full study and the video for each doctrine, linked from its card and its pages.
//
// One line per doctrine, keyed by its DEPARTURE slug (never by number; numbers have moved before).
//   study   the slug of the full study in src/content/posts
//   video   the full YouTube link, or null until the video is published
// A doctrine with no line here shows no links. A null video shows the study link alone.
// A study slug that does not exist fails the build.
//
// To add a doctrine:        "the-rapture": { study: "<slug>", video: null },
// When its video is up:     change null to "https://youtu.be/<id>"
export const DOCTRINE_FULL = {
  "hell":            { study: "nobody-is-in-hell-yet",  video: null },
  "calendar-feasts": { study: "it-is-not-the-new-year", video: null },
};
