// card-url 1212 V1.js
// resolveCardUrl, moved out of BaseLayout.astro so other components (the home
// Spotlight) can find a page's card the same way. Unchanged logic.
// `rel` is the card's path under public/og/ without the version, e.g.
// "blog/what-the-trinity-takes-away". Returns the highest `<stem>.vN.png` on
// disk, else `<stem>.png`, else undefined.
import fs from 'node:fs';

export function resolveCardUrl(rel) {
  if (!rel) return undefined;
  const i = rel.lastIndexOf('/');
  const subdir = i >= 0 ? rel.slice(0, i) : '';
  const stem = i >= 0 ? rel.slice(i + 1) : rel;
  let best = 0;
  try {
    for (const f of fs.readdirSync(`public/og${subdir ? '/' + subdir : ''}`)) {
      const m = f.match(/^(.+)\.v(\d+)\.png$/);
      if (m && m[1] === stem) best = Math.max(best, Number(m[2]));
    }
  } catch { /* no card dir for this page */ }
  if (best) return `/og/${rel}.v${best}.png`;
  return fs.existsSync(`public/og/${rel}.png`) ? `/og/${rel}.png` : undefined;
}
