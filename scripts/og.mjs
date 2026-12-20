// Build-time Open Graph images: one 1200x630 PNG per page, drawn from the page title with sharp (SVG to PNG).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { meta, guideMeta } from '../src/data/meta.js';
import { posts } from '../src/data/posts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'og');
fs.mkdirSync(out, { recursive: true });

const pages = [
  ...Object.values(meta),
  ...Object.entries(guideMeta).map(([k, v]) => ({ path: `/setup/iptv-${k}/`, title: v.title })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, title: p.title })),
];
const slugOf = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const lines = [];
  let line = '';
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
};

for (const pg of pages) {
  const lines = wrap(pg.title.replace(/^BunnyStream TV:?\s*/, '') || pg.title, 26);
  const text = lines.map((l, i) => `<text x="80" y="${290 + i * 84}" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700" fill="#F3EDF8">${esc(l)}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#1E1626"/><rect x="0" y="0" width="14" height="630" fill="#8FD3B6"/>
<rect x="80" y="70" width="64" height="64" rx="16" fill="none" stroke="#8FD3B6" stroke-width="5"/>
<path d="M102 88v28l22-14-22-14Z" fill="#8FD3B6"/>
<text x="164" y="116" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="700" fill="#F3EDF8">BunnyStream <tspan fill="#C9B6FF">TV</tspan></text>
${text}
<text x="80" y="580" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#C3B8D0">www.bunnystreamtv.vip</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(out, `bsv-${slugOf(pg.path)}.png`));
}
console.log(`og: ${pages.length} images`);
