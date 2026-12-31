import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://www.sizeconverterglobal.com';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Missing dist/index.html — run vite build before prerender-routes.mjs');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const ALL_LOCALES = [
  'en', 'hi', 'es', 'fr', 'de', 'ar', 'pt', 'ru', 'ja', 'ko',
  'zh', 'it', 'nl', 'pl', 'tr', 'vi', 'th', 'id', 'ms', 'bn',
  'ur', 'fa', 'he', 'sv', 'da', 'no', 'fi', 'cs', 'ro', 'hu',
  'el', 'uk', 'bg', 'hr', 'sk', 'sl', 'sr', 'et', 'lv', 'lt',
];
const RTL_LOCALES = new Set(['ar', 'ur', 'fa', 'he']);

function buildHreflangBlock(routePath) {
  const clean = routePath.endsWith('/') ? routePath : `${routePath}/`;
  const links = ALL_LOCALES.map((code) => {
    const href = code === 'en' ? `${SITE_ORIGIN}${clean}` : `${SITE_ORIGIN}/${code}${clean}`;
    return `    <link rel="alternate" hreflang="${code}" href="${href}" />`;
  });
  links.push(`    <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${clean}" />`);
  return links.join('\n');
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function writeHtml(outRelPath, opts) {
  const dir = RTL_LOCALES.has(opts.lang) ? 'rtl' : 'ltr';
  const canonical = `${SITE_ORIGIN}${opts.canonicalPath}`;
  const hreflangBlock = buildHreflangBlock(opts.baseRoute);

  let html = template;
  html = html.replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${opts.lang}" dir="${dir}">`);
  if (opts.title) {
    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttr(opts.title)}</title>`);
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:title" content="${escapeAttr(opts.title)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:title" content="${escapeAttr(opts.title)}" />`
    );
  }
  if (opts.description) {
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="description" content="${escapeAttr(opts.description)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:description" content="${escapeAttr(opts.description)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:description" content="${escapeAttr(opts.description)}" />`
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${canonical}" />\n${hreflangBlock}`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${canonical}" />`
  );

  const outPath = path.join(DIST_DIR, outRelPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

// 1. Inject 41-entry hreflang cluster into root dist/index.html
writeHtml('index.html', {
  lang: 'en',
  canonicalPath: '/',
  baseRoute: '/',
});

// 2. Pre-render key locale homepages so raw HTML carries exact lang, dir="rtl", canonical & 41 hreflangs
let count = 1;
for (const code of ALL_LOCALES) {
  if (code === 'en') continue;
  writeHtml(`${code}/index.html`, {
    lang: code,
    canonicalPath: `/${code}/`,
    baseRoute: '/',
  });
  count++;
}

// 3. Parse English SEO routes from src/data/seoRoutes.ts and src/data/exactSizeRoutes.ts
const seoSources = [
  fs.readFileSync(path.resolve(process.cwd(), 'src/data/seoRoutes.ts'), 'utf8'),
  fs.readFileSync(path.resolve(process.cwd(), 'src/data/exactSizeRoutes.ts'), 'utf8'),
];
const routeBlockRegex = /^    path:\s*'([^']+)'[\s\S]*?^    title:\s*(['"])((?:\\.|(?!\2).)*)\2[\s\S]*?^    description:\s*\n?\s*(['"])((?:\\.|(?!\4).)*)\4/gm;
let routeCount = 0;
for (const seoSource of seoSources) {
  routeBlockRegex.lastIndex = 0;
  let match;
  while ((match = routeBlockRegex.exec(seoSource)) !== null) {
    const routePath = match[1];
    const title = match[3].replace(/\\(['"])/g, '$1');
    const description = match[5].replace(/\\(['"])/g, '$1');
    routeCount++;
    if (routePath === '/') continue;
    const relOut = `${routePath.replace(/^\/+/, '').replace(/\/+$/, '')}/index.html`;
    writeHtml(relOut, {
      lang: 'en',
      canonicalPath: routePath,
      baseRoute: routePath,
      title,
      description,
    });
    count++;
  }
}

if (routeCount < 60) {
  console.error(`Expected at least 60 SEO routes to prerender, found ${routeCount}.`);
  process.exit(1);
}

console.log(`Pre-rendered ${count} static HTML entry points (${routeCount} SEO routes + ${ALL_LOCALES.length - 1} locale homepages) with canonicals, RTL dir, and 41-entry hreflang clusters.`);
