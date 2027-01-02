// doctrine-full 0101 V1.js
// V1: turns a line of src/data/doctrine-full-studies.js into links.
//   fullLinks(departureSlug)  { studyHref, studyTitle, videoHref } or null
import { getEntry } from 'astro:content';
import { DOCTRINE_FULL } from '../data/doctrine-full-studies.js';
import { doctrines as PAIRS } from '../data/doctrines.data.js';
import { postHref } from './post-href.js';

const SLUGS = new Set(PAIRS.map((p) => p.departure.slug));
for (const key of Object.keys(DOCTRINE_FULL))
  if (!SLUGS.has(key)) throw new Error(`doctrine-full-studies: unknown doctrine slug "${key}"`);

export async function fullLinks(slug) {
  const f = DOCTRINE_FULL[slug];
  if (!f) return null;
  const post = await getEntry('posts', f.study);
  if (!post) throw new Error(`doctrine-full-studies ${slug}: no study "${f.study}" in src/content/posts`);
  return { studyHref: postHref(post), studyTitle: post.data.title, videoHref: f.video || null };
}
