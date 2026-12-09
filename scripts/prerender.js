import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toAbsolute = (p) => path.resolve(__dirname, '..', p);
const SITE_URL = 'https://metaforma-ai.com';

const fileFor = (url) => {
  if (url === '/') return 'dist/index.html';
  return `dist${url}.html`;
};

async function build() {
  const template = fs.readFileSync(toAbsolute('dist/index.html'), 'utf-8');
  const { render, getRoutes, getRoutePairs } = await import(toAbsolute('dist-server/entry-server.js'));

  for (const url of getRoutes()) {
    const context = {};
    const appHtml = render(url, context);
    const { helmet } = context;

    // React 19 renders <title>, <meta> and <link> inline and hoists them into <head> itself on the
    // client; move them there for crawlers. JSON-LD stays where React rendered it: React does not
    // hoist scripts, so moving it would break hydration (and search engines read it anywhere).
    const headTags = [];
    const body = appHtml.replace(
      /<title>[\s\S]*?<\/title>|<meta [^>]*\/?>|<link rel="(?:canonical|alternate)"[^>]*\/?>/g,
      (tag) => { headTags.push(tag); return ''; },
    );
    const lang = url === '/de' || url.startsWith('/de/') ? 'de' : url === '/es' || url.startsWith('/es/') ? 'es' : 'en';

    let html = template
      .replace(/<html[^>]*>/, `<html lang="${lang}">`)
      .replace(/<title>[\s\S]*?<\/title>\s*/, '')
      .replace('</head>', `${headTags.join('\n')}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

    const filePath = toAbsolute(fileFor(url));
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, html);
    console.log(`Pre-rendered ${url}`);
  }

  // Sitemap with hreflang pairs, generated from the same route list as the pages.
  const today = new Date().toISOString().split('T')[0];
  const entries = getRoutePairs().flatMap((pair) =>
    [pair.en, pair.de, pair.es].map((loc) => `  <url>
    <loc>${SITE_URL}${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${pair.en}"/>
    <xhtml:link rel="alternate" hreflang="de" href="${SITE_URL}${pair.de}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${SITE_URL}${pair.es}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${pair.en}"/>
    <lastmod>${today}</lastmod>
  </url>`),
  );
  fs.writeFileSync(
    toAbsolute('dist/sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
  );
  console.log('Sitemap written.');
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
