// GitHub Pages serves plain files. Give every article its own page (with its
// title and description in the HTML for sharing and search), and a 404 page
// that loads the app for anything else.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const html = readFileSync('dist/index.html', 'utf8');
const src = readFileSync('src/lib/articles.ts', 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const re = /slug:\s*(['"])([^'"]+)\1[\s\S]*?title:\s*(['"`])([\s\S]*?)\3[\s\S]*?dek:\s*(['"`])([\s\S]*?)\5/g;
let m, n = 0;
while ((m = re.exec(src))) {
  const [, , slug, , title, , dek] = m;
  const t = esc(`${title} | Trips Decoded`), d = esc(dek);
  const page = html
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace('content="website"', 'content="article"');
  mkdirSync(`dist/articles/${slug}`, { recursive: true });
  writeFileSync(`dist/articles/${slug}/index.html`, page);
  n++;
}
writeFileSync('dist/404.html', html);
console.log(`Wrote ${n} article pages and 404.html`);
