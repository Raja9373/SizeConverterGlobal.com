import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://www.sizeconverterglobal.com';
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const TODAY = new Date().toISOString().split('T')[0];

const CONVERTER_ROUTES = [
  '/',
  '/shoe-size-converter/',
  '/shoe-size-converter/us-to-uk/men/',
  '/shoe-size-converter/us-to-eu/women/',
  '/clothing-size-converter/',
  '/plus-size-converter/',
  '/plus-size-converter/women-us-to-uk/',
  '/plus-size-converter/women-us-to-eu/',
  '/plus-size-converter/torrid-size-chart/',
  '/plus-size-converter/big-and-tall-chart/',
  '/plus-size-converter/wide-shoe-width-chart/',
  '/plus-size-converter/wide-calf-boot-chart/',
  '/plus-size-converter/plus-size-bra-chart/',
  '/kids-size-converter/',
  '/kids-size-converter/baby-clothes-chart/',
  '/kids-size-converter/kids-shoe-size-chart/',
  '/maternity-size-converter/',
  '/petite-tall-size-converter/',
  '/printable-sizers/',
  '/printable-sizers/ring-sizer/',
  '/printable-sizers/foot-measuring-chart/',
  '/bra-size-converter/',
  '/ring-size-converter/',
  '/hat-size-converter/',
  '/glove-size-converter/',
  '/belt-size-converter/',
];

const EXACT_SIZE_ROUTES = [
  '/shoe-size-converter/men-us-8-to-eu/',
  '/shoe-size-converter/men-us-9-to-eu/',
  '/shoe-size-converter/men-us-10-to-eu/',
  '/shoe-size-converter/men-us-10-to-uk/',
  '/shoe-size-converter/men-us-11-to-eu/',
  '/shoe-size-converter/men-us-12-to-eu/',
  '/shoe-size-converter/women-us-6-to-eu/',
  '/shoe-size-converter/women-us-7-to-eu/',
  '/shoe-size-converter/women-us-8-to-eu/',
  '/shoe-size-converter/women-us-9-to-eu/',
  '/shoe-size-converter/eu-40-to-us/',
  '/shoe-size-converter/eu-41-to-us/',
  '/shoe-size-converter/eu-42-to-us/',
  '/shoe-size-converter/eu-43-to-us/',
  '/shoe-size-converter/eu-44-to-us/',
  '/bra-size-converter/32c-sister-size/',
  '/bra-size-converter/34b-sister-size/',
  '/bra-size-converter/34c-sister-size/',
  '/bra-size-converter/34d-sister-size/',
  '/bra-size-converter/36c-sister-size/',
  '/bra-size-converter/36d-sister-size/',
  '/bra-size-converter/38dd-sister-size/',
  '/ring-size-converter/us-6-to-mm/',
  '/ring-size-converter/us-7-to-mm/',
  '/ring-size-converter/us-8-to-mm/',
  '/ring-size-converter/us-9-to-mm/',
  '/ring-size-converter/us-7-to-india/',
];

const BRAND_ROUTES = [
  '/brand-size/nike-to-adidas/',
  '/brand-size/nike-to-new-balance/',
  '/brand-size/converse-to-vans/',
  '/brand-size/asics-to-nike/',
  '/brand-size/crocs-size-chart/',
  '/brand-size/birkenstock-size-chart/',
  '/brand-size/zara-to-hm/',
  '/brand-size/levis-waist-chart/',
  '/brand-size/levis-to-uniqlo/',
];

const LEGAL_ROUTES = [
  '/about/',
  '/methodology/',
  '/editorial-policy/',
  '/privacy-policy/',
  '/terms/',
  '/contact/',
];

const LOCALES = [
  'en', 'hi', 'es', 'fr', 'de', 'ar', 'pt', 'ru', 'ja', 'ko',
  'zh', 'it', 'nl', 'pl', 'tr', 'vi', 'th', 'id', 'ms', 'bn',
  'ur', 'fa', 'he', 'sv', 'da', 'no', 'fi', 'cs', 'ro', 'hu',
  'el', 'uk', 'bg', 'hr', 'sk', 'sl', 'sr', 'et', 'lv', 'lt',
];

function localizedUrl(locale, route) {
  return locale === 'en' ? `${SITE_ORIGIN}${route}` : `${SITE_ORIGIN}/${locale}${route}`;
}

function buildUrlSet(routes, localeList, priority) {
  const entries = [];
  for (const loc of localeList) {
    for (const route of routes) {
      const alternates = LOCALES.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt}" href="${localizedUrl(alt, route)}" />`
      ).join('\n');
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl('en', route)}" />`;
      entries.push(`  <url>
    <loc>${localizedUrl(loc, route)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
${alternates}
${xDefault}
  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

if (!fs.existsSync(PUBLIC_DIR)) fs.mkdirSync(PUBLIC_DIR, { recursive: true });

// Split sitemaps cleanly by category & locale group
const files = [
  {
    name: 'sitemap-converters-en.xml',
    content: buildUrlSet([...CONVERTER_ROUTES, ...BRAND_ROUTES], ['en'], '1.0'),
  },
  {
    name: 'sitemap-exact-sizes-en.xml',
    content: buildUrlSet(EXACT_SIZE_ROUTES, ['en'], '0.9'),
  },
  {
    name: 'sitemap-legal-en.xml',
    content: buildUrlSet(LEGAL_ROUTES, ['en'], '0.5'),
  },
  {
    name: 'sitemap-locales-tier1.xml',
    content: buildUrlSet(
      [...CONVERTER_ROUTES, ...EXACT_SIZE_ROUTES],
      ['hi', 'es', 'fr', 'de', 'ar', 'pt', 'ru', 'ja', 'ko', 'zh', 'it', 'nl', 'pl', 'tr'],
      '0.8'
    ),
  },
  {
    name: 'sitemap-locales-tier2.xml',
    content: buildUrlSet(
      [...CONVERTER_ROUTES, ...EXACT_SIZE_ROUTES],
      [
        'vi', 'th', 'id', 'ms', 'bn', 'ur', 'fa', 'he', 'sv', 'da', 'no', 'fi', 'cs',
        'ro', 'hu', 'el', 'uk', 'bg', 'hr', 'sk', 'sl', 'sr', 'et', 'lv', 'lt',
      ],
      '0.7'
    ),
  },
];

for (const file of files) {
  fs.writeFileSync(path.join(PUBLIC_DIR, file.name), file.content, 'utf8');
}

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${files
  .map(
    (f) => `  <sitemap>
    <loc>${SITE_ORIGIN}/${f.name}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`
  )
  .join('\n')}
</sitemapindex>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), indexXml, 'utf8');
console.log(`Generated sitemap.xml index + ${files.length} split sitemaps in public/`);
