import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://www.sizeconverterglobal.com';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(DIST_DIR, 'index.html');
const LAST_VERIFIED = '2026-12-31';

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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function unescapeJsString(str) {
  return str
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
}

function renderMarkdownBold(str) {
  return escapeHtml(str).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function stripMarkdownBold(str) {
  return str.replace(/\*\*([^*]+)\*\*/g, '$1');
}

/**
 * Parse a single string field from a route object block (`    field: '...'` or multiline `"..."`).
 */
function parseStringField(block, field) {
  const rx = new RegExp(`^    ${field}:\\s*\\n?\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`, 'm');
  const m = block.match(rx);
  return m ? unescapeJsString(m[2]) : '';
}

function parseBreadcrumb(block) {
  const m = block.match(/^    breadcrumb:\s*\[([\s\S]*?)\n    \],/m);
  if (!m) return [];
  const items = [];
  const itemRx = /\{\s*name:\s*(['"])((?:\\.|(?!\1).)*)\1,\s*path:\s*(['"])((?:\\.|(?!\3).)*)\3\s*\}/g;
  let im;
  while ((im = itemRx.exec(m[1])) !== null) {
    items.push({ name: unescapeJsString(im[2]), path: unescapeJsString(im[4]) });
  }
  return items;
}

function parseFaqs(block) {
  const m = block.match(/^    faqs:\s*\[([\s\S]*?)\n    \],/m);
  if (!m) return [];
  const items = [];
  const faqRx = /question:\s*(['"])((?:\\.|(?!\1).)*)\1,\s*\n\s*answer:\s*\n?\s*(['"])((?:\\.|(?!\3).)*)\3/g;
  let fm;
  while ((fm = faqRx.exec(m[1])) !== null) {
    items.push({
      question: unescapeJsString(fm[2]),
      answer: unescapeJsString(fm[4]),
    });
  }
  return items;
}

function parseLinks(block, field) {
  const m = block.match(new RegExp(`^    ${field}:\\s*\\[([\\s\\S]*?)\\n    \\],`, 'm'));
  if (!m) return [];
  const items = [];
  const linkRx = /label:\s*(['"])((?:\\.|(?!\1).)*)\1,\s*href:\s*(['"])((?:\\.|(?!\3).)*)\3/g;
  let lm;
  while ((lm = linkRx.exec(m[1])) !== null) {
    items.push({ label: unescapeJsString(lm[2]), href: unescapeJsString(lm[4]) });
  }
  return items;
}

function parseRoutesFromSource(source) {
  const routes = [];
  // Split strictly on 2-space indented route object openings (`  {`)
  const parts = source.split(/\n  \{\n/);
  for (let i = 1; i < parts.length; i++) {
    const block = parts[i];
    const routePath = parseStringField(block, 'path');
    const title = parseStringField(block, 'title');
    const description = parseStringField(block, 'description');
    if (!routePath || !title || !description) continue;
    const h1 = parseStringField(block, 'h1') || title;
    const quickAnswer = parseStringField(block, 'quickAnswer') || description;
    const pageType = parseStringField(block, 'pageType') || 'converter';
    const isLegalPage = /^    isLegalPage:\s*true/m.test(block);
    const breadcrumb = parseBreadcrumb(block);
    const faqs = parseFaqs(block);
    const adjacentLinks = parseLinks(block, 'adjacentLinks');
    routes.push({
      path: routePath,
      title,
      description,
      h1,
      quickAnswer,
      pageType,
      isLegalPage,
      breadcrumb: breadcrumb.length > 0 ? breadcrumb : [{ name: 'Home', path: '/' }],
      faqs,
      adjacentLinks,
      lastVerified: LAST_VERIFIED,
    });
  }
  return routes;
}

function buildJsonLd(route, lang, canonicalPath) {
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'SizeConverterGlobal',
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/icon-512.png`,
      description:
        'Global apparel, shoe, bra, ring, hat, glove, belt, plus-size, kids, maternity, and brand-to-brand size conversion reference portal.',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: 'SizeConverterGlobal',
      inLanguage: lang,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      description:
        'Metric-anchored international size converters and brand fit intelligence charts across 40 languages.',
    },
    {
      '@type': route.isLegalPage ? 'WebPage' : 'WebApplication',
      name: route.h1,
      url: canonicalUrl,
      inLanguage: lang,
      description: route.description,
      dateModified: route.lastVerified,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      ...(route.isLegalPage
        ? {}
        : {
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'All',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumb.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${SITE_ORIGIN}${lang === 'en' ? b.path : `/${lang}${b.path}`}`,
      })),
    },
  ];

  if (route.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: stripMarkdownBold(f.answer),
        },
      })),
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function buildSemanticFallbackHtml(route) {
  const breadcrumbHtml = route.breadcrumb
    .map((b, i) =>
      i === route.breadcrumb.length - 1
        ? `<span>${escapeHtml(b.name)}</span>`
        : `<a href="${escapeHtml(b.path)}">${escapeHtml(b.name)}</a>`
    )
    .join(' &rsaquo; ');

  const faqsHtml =
    route.faqs.length > 0
      ? `<section aria-label="Frequently Asked Questions"><h2>Frequently Asked Questions</h2>${route.faqs
          .map(
            (f) =>
              `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`
          )
          .join('')}</section>`
      : '';

  const relatedLinksHtml =
    route.adjacentLinks && route.adjacentLinks.length > 0
      ? `<section aria-label="Related Size Converters"><h2>Related Converters</h2><ul>${route.adjacentLinks
          .map((l) => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`)
          .join('')}</ul></section>`
      : `<nav aria-label="Main Converters"><ul><li><a href="/shoe-size-converter/">Shoe Size Converter</a></li><li><a href="/clothing-size-converter/">Clothing Size Converter</a></li><li><a href="/plus-size-converter/">Plus Size Converter</a></li><li><a href="/kids-size-converter/">Kids &amp; Baby Size Converter</a></li><li><a href="/bra-size-converter/">Bra Size Converter</a></li><li><a href="/ring-size-converter/">Ring Size Converter</a></li><li><a href="/printable-sizers/">Printable Sizers</a></li><li><a href="/editorial-policy/">Editorial Policy</a></li></ul></nav>`;

  return `<main class="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" class="text-xs text-slate-500">${breadcrumbHtml}</nav>
      <h1 class="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">${escapeHtml(route.h1)}</h1>
      <p class="mt-2 text-xs text-slate-500">Last verified: <time datetime="${route.lastVerified}">${route.lastVerified}</time></p>
      <p class="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-slate-800">${renderMarkdownBold(route.quickAnswer)}</p>
      ${faqsHtml}
      ${relatedLinksHtml}
    </main>`;
}

function writeHtml(outRelPath, opts) {
  const dir = RTL_LOCALES.has(opts.lang) ? 'rtl' : 'ltr';
  const canonical = `${SITE_ORIGIN}${opts.canonicalPath}`;
  const hreflangBlock = buildHreflangBlock(opts.baseRoute);

  let html = template;
  html = html.replace(
    /<html\s+lang="[^"]*"\s+dir="[^"]*"(?:\s+prefix="[^"]*")?\s*>/i,
    `<html lang="${opts.lang}" dir="${dir}" prefix="og: https://ogp.me/ns#">`
  );
  if (opts.route?.title) {
    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(opts.route.title)}</title>`);
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:title" content="${escapeHtml(opts.route.title)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(opts.route.title)}" />`
    );
  }
  if (opts.route?.description) {
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="description" content="${escapeHtml(opts.route.description)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:description" content="${escapeHtml(opts.route.description)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(opts.route.description)}" />`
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

  // Replace static Organization JSON-LD with unified route @graph JSON-LD (zero duplicate Organization)
  if (opts.route) {
    const jsonLd = buildJsonLd(opts.route, opts.lang, opts.canonicalPath);
    html = html.replace(
      /<script type="application\/ld\+json" id="static-org-schema">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="dynamic-route-schema">${jsonLd}</script>`
    );
    // Inject real semantic HTML inside <div id="root"> for non-JS crawlers & AI Overviews
    // React createRoot().render() cleanly replaces this on hydration.
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${buildSemanticFallbackHtml(opts.route)}</div>`
    );
  }

  const outPath = path.join(DIST_DIR, outRelPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
}

// Parse all English SEO routes from both data files
const seoRoutes = parseRoutesFromSource(
  fs.readFileSync(path.resolve(process.cwd(), 'src/data/seoRoutes.ts'), 'utf8')
);
const exactRoutes = parseRoutesFromSource(
  fs.readFileSync(path.resolve(process.cwd(), 'src/data/exactSizeRoutes.ts'), 'utf8')
);
const allRoutes = [...seoRoutes, ...exactRoutes];

if (allRoutes.length < 65) {
  console.error(`Expected at least 65 SEO routes to prerender, found ${allRoutes.length}.`);
  process.exit(1);
}

const homeRoute = allRoutes.find((r) => r.path === '/') ?? allRoutes[0];

// 1. Pre-render root dist/index.html with unified schema, 41 hreflangs, and semantic content
writeHtml('index.html', {
  lang: 'en',
  canonicalPath: '/',
  baseRoute: '/',
  route: homeRoute,
});

// 2. Pre-render all 39 localized homepages with exact lang, dir="rtl", canonical, 41 hreflangs & semantic fallback
let count = 1;
for (const code of ALL_LOCALES) {
  if (code === 'en') continue;
  writeHtml(`${code}/index.html`, {
    lang: code,
    canonicalPath: `/${code}/`,
    baseRoute: '/',
    route: homeRoute,
  });
  count++;
}

// 3. Pre-render all English converter, brand, plus-size, kids, printable, exact-size & legal routes
for (const route of allRoutes) {
  if (route.path === '/') continue;
  const relOut = `${route.path.replace(/^\/+/, '').replace(/\/+$/, '')}/index.html`;
  writeHtml(relOut, {
    lang: 'en',
    canonicalPath: route.path,
    baseRoute: route.path,
    route,
  });
  count++;
}

console.log(
  `Pre-rendered ${count} static HTML entry points (${allRoutes.length} SEO routes + ${ALL_LOCALES.length - 1} locale homepages) with semantic HTML, unified @graph JSON-LD, canonicals, RTL dir, and 41-entry hreflang clusters.`
);
