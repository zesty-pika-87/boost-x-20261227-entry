// Audit helper for the 27 December Boost X edition.
// The entry itself is the set of quote posts listed in POSTS.json;
// this program only checks that list and prints a stable summary.
// No clock, no network, no randomness: two runs print the same bytes.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts?: unknown };
const posts: string[] = Array.isArray(parsed.posts)
  ? parsed.posts.filter((value): value is string => typeof value === 'string')
  : [];

function statusId(url: string): string {
  const match = url.match(/\/status\/(\d+)(?:[/?#]|$)/);
  return match ? match[1] : 'missing';
}

const ids = posts.map(statusId);
const distinct = new Set(ids);
console.log('Boost X 20261227 post list');
posts.forEach((url, index) => {
  console.log(`${index + 1}. status ${ids[index]} ${url}`);
});
console.log(`posts=${posts.length} distinct=${distinct.size}`);
const handles = posts.map((url) => {
  const match = url.match(/x\.com\/([^/]+)\/status\//);
  return match ? match[1].toLowerCase() : 'missing';
});
const oneAccount = new Set(handles).size <= 1 && !handles.includes('missing');
console.log(`handles=${[...new Set(handles)].join(',') || 'none'}`);
const countOk = posts.length >= 1 && posts.length <= 4;
const idsOk = ids.every((id) => id !== 'missing');
console.log(`ready=${countOk && idsOk && oneAccount && distinct.size === posts.length}`);
