/**
 * Runs after `vite build`. GitHub Pages has no server rewrites, so this:
 *  - writes dist/projects/<slug>/index.html for every visible project (with its own title/description/OG tags)
 *  - writes dist/404.html (the SPA renders the custom 404 page)
 *  - writes sitemap.xml and robots.txt using the configured site URL
 *  - adds .nojekyll so Pages serves files as-is
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const siteUrl = (process.env.VITE_SITE_URL || readEnvFile('VITE_SITE_URL') || 'https://jeddausan.github.io/portfolio').replace(
  /\/$/,
  '',
);

function readEnvFile(key) {
  for (const f of ['.env.production.local', '.env.local', '.env.production', '.env']) {
    try {
      const line = readFileSync(join(root, f), 'utf8')
        .split('\n')
        .find((l) => l.startsWith(`${key}=`));
      if (line) return line.slice(key.length + 1).trim().replace(/^["']|["']$/g, '');
    } catch {
      /* file not present */
    }
  }
  return '';
}

/** Node 22.18+ strips TypeScript types natively, so the content file is imported as-is. */
async function readProjects() {
  const mod = await import(pathToFileURL(join(root, 'src/content/projects.ts')).href);
  return mod.visibleProjects;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function withMeta(html, { title, description, url }) {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
}

const index = readFileSync(join(dist, 'index.html'), 'utf8');
const projects = await readProjects();
if (projects.length === 0) throw new Error('postbuild: no projects parsed from src/content/projects.ts');

for (const p of projects) {
  const dir = join(dist, 'projects', p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, 'index.html'),
    withMeta(index, { title: `${p.title} | Jed Dausan`, description: p.description, url: `${siteUrl}/projects/${p.slug}/` }),
  );
}

writeFileSync(
  join(dist, '404.html'),
  withMeta(index, { title: 'Page not found | Jed Dausan', description: 'The page you are looking for does not exist.', url: `${siteUrl}/` }).replace(
    '<meta name="robots" content="index, follow" />',
    '<meta name="robots" content="noindex" />',
  ),
);

const today = new Date().toISOString().slice(0, 10);
const urls = [`${siteUrl}/`, ...projects.map((p) => `${siteUrl}/projects/${p.slug}/`)];
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${i === 0 ? '1.0' : '0.7'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
writeFileSync(join(dist, '.nojekyll'), '');

console.log(`postbuild: ${projects.length} project pages, 404.html, sitemap.xml, robots.txt → ${siteUrl}`);
