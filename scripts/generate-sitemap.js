// Generates public/sitemap.xml from the files in /pages, stamping each URL with
// today's date as <lastmod>. Runs automatically before `npm run build`
// (see the "prebuild" script in package.json). No dependencies.
const fs = require('fs');
const path = require('path');

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kevinjuma.netlify.app').replace(/\/$/, '');
const PAGES_DIR = path.join(__dirname, '..', 'pages');
const OUT_FILE = path.join(__dirname, '..', 'public', 'sitemap.xml');

const EXCLUDE = new Set(['_app', '_document', '_error', '404', '500']);
const PRIORITY = { '/': 1.0, '/about': 0.8, '/projects': 0.8, '/services': 0.8, '/cv': 0.6, '/testimonials': 0.6 };
const WEEKLY = new Set(['/blog']);

function walk(dir, prefix = '') {
  let routes = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (entry.name === 'api') continue;
      routes = routes.concat(walk(path.join(dir, entry.name), `${prefix}/${entry.name}`));
    } else if (/\.(jsx?|tsx?)$/.test(entry.name)) {
      const name = entry.name.replace(/\.(jsx?|tsx?)$/, '');
      if (EXCLUDE.has(name)) continue;
      routes.push(name === 'index' ? prefix || '/' : `${prefix}/${name}`);
    }
  }
  return routes;
}

const today = new Date().toISOString().split('T')[0];
const routes = walk(PAGES_DIR).sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

const urls = routes
  .map((route) => {
    const priority = PRIORITY[route] ?? (route.startsWith('/services/') ? 0.7 : 0.7);
    return `  <url>
    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${WEEKLY.has(route) ? 'weekly' : 'monthly'}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`;
  })
  .join('\n');

fs.writeFileSync(
  OUT_FILE,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log(`sitemap.xml written with ${routes.length} URLs (lastmod ${today})`);
