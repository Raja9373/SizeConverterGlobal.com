import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Validate ads.txt, robots.txt, IndexNow key, and social assets
const adsPath = path.join(root, 'public', 'ads.txt');
check(fs.existsSync(adsPath), 'Missing public/ads.txt');
if (fs.existsSync(adsPath)) {
  const ads = fs.readFileSync(adsPath, 'utf8').trim();
  check(
    ads === 'google.com, pub-9048615701580913, DIRECT, f08c47fec0942fa0',
    `Unexpected public/ads.txt content: ${ads}`
  );
}

const robotsPath = path.join(root, 'public', 'robots.txt');
check(fs.existsSync(robotsPath), 'Missing public/robots.txt');
if (fs.existsSync(robotsPath)) {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8').toLowerCase();
  for (const bot of ['facebookexternalhit', 'whatsapp', 'twitterbot', 'linkedinbot']) {
    check(
      !new RegExp(`user-agent:\\s*${bot}[\\s\\S]*?disallow:\\s*/\\s*$`, 'm').test(robotsTxt),
      `robots.txt appears to block social crawler: ${bot}`
    );
  }
}
check(
  fs.existsSync(path.join(root, 'public', 'sizeconverterglobal-indexnow-v1.txt')),
  'Missing public/sizeconverterglobal-indexnow-v1.txt'
);
const ogJpgPath = path.join(root, 'public', 'og-image.jpg');
check(fs.existsSync(ogJpgPath), 'Missing public/og-image.jpg');
if (fs.existsSync(ogJpgPath)) {
  const ogJpgBytes = fs.statSync(ogJpgPath).size;
  check(ogJpgBytes > 5000 && ogJpgBytes < 250 * 1024, `public/og-image.jpg size ${ogJpgBytes} bytes outside 5 KB - 250 KB`);
}
check(fs.existsSync(path.join(root, 'public', 'og-image.png')), 'Missing public/og-image.png');
check(
  fs.existsSync(path.join(root, 'public', 'pin-shoe-chart.png')),
  'Missing public/pin-shoe-chart.png'
);
check(
  fs.existsSync(path.join(root, 'public', 'pin-kids-shoe-chart.png')),
  'Missing public/pin-kids-shoe-chart.png'
);
check(
  fs.existsSync(path.join(root, 'public', 'pin-plus-size-chart.png')),
  'Missing public/pin-plus-size-chart.png'
);
check(
  fs.existsSync(path.join(root, 'public', 'pin-ring-sizer.png')),
  'Missing public/pin-ring-sizer.png'
);
for (const iconFile of [
  'favicon.svg',
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'site.webmanifest',
]) {
  check(fs.existsSync(path.join(root, 'public', iconFile)), `Missing public/${iconFile}`);
}
const manifestPath = path.join(root, 'public', 'site.webmanifest');
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    check(Boolean(manifest.name && manifest.short_name), 'site.webmanifest missing name/short_name');
    check(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'site.webmanifest missing icons');
  } catch (e) {
    errors.push(`Invalid site.webmanifest JSON: ${e.message}`);
  }
}

// 2. Validate sitemap index & split files
const sitemapPath = path.join(root, 'public', 'sitemap.xml');
check(fs.existsSync(sitemapPath), 'Missing public/sitemap.xml (run scripts/generate-sitemaps.mjs)');

// 3. Validate index.html canonical, og:image, twitter:image & JSON-LD
const indexPath = path.join(root, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
check(
  html.includes('href="https://www.sizeconverterglobal.com/"'),
  'index.html missing www canonical link'
);
for (const ogTag of [
  'property="og:image" content="https://www.sizeconverterglobal.com/og-image.jpg"',
  'property="og:image:secure_url" content="https://www.sizeconverterglobal.com/og-image.jpg"',
  'property="og:image:type" content="image/jpeg"',
  'property="og:image:width" content="1200"',
  'property="og:image:height" content="630"',
  'name="twitter:image" content="https://www.sizeconverterglobal.com/og-image.jpg"',
]) {
  check(html.includes(ogTag), `index.html missing OG tag: ${ogTag}`);
}
for (const tag of [
  'href="/favicon.svg"',
  'href="/favicon.ico"',
  'href="/favicon-32x32.png"',
  'href="/favicon-16x16.png"',
  'href="/apple-touch-icon.png"',
  'href="/site.webmanifest"',
  'name="theme-color" content="#0f172a"',
]) {
  check(html.includes(tag), `index.html missing head tag snippet: ${tag}`);
}
const titleMatch = html.match(/<title>([^<]+)<\/title>/);
check(Boolean(titleMatch), 'index.html missing <title>');
if (titleMatch) {
  const decodedTitle = titleMatch[1].replace(/&amp;/g, '&');
  check(
    decodedTitle.length >= 50 && decodedTitle.length <= 62,
    `index.html <title> length ${decodedTitle.length} outside 50-62 chars: "${decodedTitle}"`
  );
}
const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/);
check(Boolean(descMatch), 'index.html missing meta description');
if (descMatch) {
  const len = descMatch[1].length;
  check(len >= 140 && len <= 158, `index.html description length ${len} outside 140-158 chars`);
}
const jsonLdMatch = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
check(Boolean(jsonLdMatch), 'index.html missing JSON-LD script');
if (jsonLdMatch) {
  try {
    const parsed = JSON.parse(jsonLdMatch[1]);
    check(parsed['@type'] === 'Organization', 'index.html JSON-LD should be Organization');
  } catch (e) {
    errors.push(`Invalid index.html JSON-LD: ${e.message}`);
  }
}

// 4. Validate SEO route title/description/quickAnswer counts across seoRoutes.ts + exactSizeRoutes.ts
const seoSource =
  fs.readFileSync(path.join(root, 'src', 'data', 'seoRoutes.ts'), 'utf8') +
  '\n' +
  fs.readFileSync(path.join(root, 'src', 'data', 'exactSizeRoutes.ts'), 'utf8');
const titles = [...seoSource.matchAll(/^    title:\s*(['"])((?:\\.|(?!\1).)*)\1/gm)].map((m) => m[2]);
const descs = [...seoSource.matchAll(/^    description:\s*\n?\s*(['"])((?:\\.|(?!\1).)*)\1/gm)].map((m) => m[2]);
for (const t of titles) {
  if (t.length < 48 || t.length > 64) {
    console.warn(`WARN title length (${t.length}): ${t}`);
  }
}
for (const d of descs) {
  if (d.length < 135 || d.length > 162) {
    console.warn(`WARN description length (${d.length}): ${d}`);
  }
}

// 5. Validate dist/ output, 41-entry hreflang cluster, and /ar/ dir="rtl"
const distIndex = path.join(root, 'dist', 'index.html');
check(fs.existsSync(distIndex), 'Missing dist/index.html (run npm run build first)');
if (fs.existsSync(distIndex)) {
  const dHtml = fs.readFileSync(distIndex, 'utf8');
  const hreflangCount = (dHtml.match(/rel="alternate"\s+hreflang="/g) || []).length;
  check(hreflangCount === 41, `dist/index.html expected 41 hreflang entries, found ${hreflangCount}`);
  check(
    dHtml.includes('property="og:image" content="https://www.sizeconverterglobal.com/og-image.jpg"') &&
      dHtml.includes('property="og:image:width" content="1200"') &&
      dHtml.includes('property="og:image:height" content="630"'),
    'dist/index.html missing absolute og:image / width / height tags'
  );
}
const distSampleShoe = path.join(root, 'dist', 'shoe-size-converter', 'index.html');
const REQUIRED_OG_TAGS = [
  'property="og:type" content="website"',
  'property="og:site_name" content="SizeConverterGlobal"',
  'property="og:image" content="https://www.sizeconverterglobal.com/og-image.jpg"',
  'property="og:image:secure_url" content="https://www.sizeconverterglobal.com/og-image.jpg"',
  'property="og:image:type" content="image/jpeg"',
  'property="og:image:width" content="1200"',
  'property="og:image:height" content="630"',
  'property="og:image:alt" content="SizeConverterGlobal — Global Shoe, Clothing, Bra, Ring &amp; Plus Size Converter"',
  'name="twitter:card" content="summary_large_image"',
  'name="twitter:image" content="https://www.sizeconverterglobal.com/og-image.jpg"',
];
if (fs.existsSync(distIndex)) {
  const dHtml = fs.readFileSync(distIndex, 'utf8');
  for (const tag of REQUIRED_OG_TAGS) {
    check(dHtml.includes(tag), `dist/index.html missing OG/Twitter tag: ${tag}`);
  }
  const ogPos = dHtml.indexOf('property="og:image"');
  check(ogPos > 0 && ogPos < 2048, `dist/index.html og:image offset ${ogPos} must be < 2048 bytes`);
}
if (fs.existsSync(distSampleShoe)) {
  const sHtml = fs.readFileSync(distSampleShoe, 'utf8');
  for (const tag of REQUIRED_OG_TAGS) {
    check(sHtml.includes(tag), `dist/shoe-size-converter/index.html missing OG/Twitter tag: ${tag}`);
  }
  const ogPos = sHtml.indexOf('property="og:image"');
  check(
    ogPos > 0 && ogPos < 2048,
    `dist/shoe-size-converter/index.html og:image offset ${ogPos} must be < 2048 bytes`
  );
  check(
    sHtml.includes('property="og:url" content="https://www.sizeconverterglobal.com/shoe-size-converter/"'),
    'dist/shoe-size-converter/index.html missing exact route og:url'
  );
}
if (fs.existsSync(ogJpgPath)) {
  const buf = fs.readFileSync(ogJpgPath);
  check(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff, 'public/og-image.jpg is not a valid JPEG file');
  check(buf.byteLength < 200 * 1024, `public/og-image.jpg size ${buf.byteLength} bytes exceeds 200 KB target`);
}
const distAr = path.join(root, 'dist', 'ar', 'index.html');
check(fs.existsSync(distAr), 'Missing dist/ar/index.html');
if (fs.existsSync(distAr)) {
  const arHtml = fs.readFileSync(distAr, 'utf8');
  check(/dir="rtl"/i.test(arHtml), 'dist/ar/index.html missing dir="rtl"');
}
for (const sampleRoute of [
  'shoe-size-converter',
  'brand-size/nike-to-adidas',
  'brand-size/crocs-size-chart',
  'plus-size-converter',
  'plus-size-converter/torrid-size-chart',
  'kids-size-converter/kids-shoe-size-chart',
  'printable-sizers/ring-sizer',
  'shoe-size-converter/men-us-10-to-eu',
  'bra-size-converter/34c-sister-size',
  'ring-size-converter/us-7-to-mm',
]) {
  const p = path.join(root, 'dist', sampleRoute, 'index.html');
  check(fs.existsSync(p), `Missing prerendered dist/${sampleRoute}/index.html`);
  if (fs.existsSync(p)) {
    const rHtml = fs.readFileSync(p, 'utf8');
    check(
      rHtml.includes(`href="https://www.sizeconverterglobal.com/${sampleRoute}/"`),
      `dist/${sampleRoute}/index.html missing self-referencing canonical`
    );
    const rHreflangs = (rHtml.match(/rel="alternate"\s+hreflang="/g) || []).length;
    check(
      rHreflangs === 41,
      `dist/${sampleRoute}/index.html expected 41 hreflang entries, found ${rHreflangs}`
    );
  }
}

// 6. Validate vercel.json and .npmrc
const vercelPath = path.join(root, 'vercel.json');
check(fs.existsSync(vercelPath), 'Missing vercel.json');
if (fs.existsSync(vercelPath)) {
  try {
    const v = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
    check(Array.isArray(v.redirects) && v.redirects.length > 0, 'vercel.json missing redirects');
    check(Array.isArray(v.rewrites) && v.rewrites.length > 0, 'vercel.json missing rewrites');
    const spaIdx = v.rewrites.findIndex((r) => r.destination === '/index.html');
    const ogJpgIdx = v.rewrites.findIndex((r) => r.source === '/og-image.jpg');
    const ogPngIdx = v.rewrites.findIndex((r) => r.source === '/og-image.png');
    check(ogJpgIdx >= 0 && (spaIdx === -1 || ogJpgIdx < spaIdx), 'vercel.json must rewrite /og-image.jpg before SPA fallback');
    check(ogPngIdx >= 0 && (spaIdx === -1 || ogPngIdx < spaIdx), 'vercel.json must rewrite /og-image.png before SPA fallback');
    const ogJpgHeaders = (v.headers || []).find((h) => h.source === '/og-image\\.jpg');
    check(
      Boolean(ogJpgHeaders?.headers?.some((h) => h.key === 'Content-Type' && h.value === 'image/jpeg')),
      'vercel.json missing Content-Type: image/jpeg header for /og-image.jpg'
    );
    check(
      Boolean(ogJpgHeaders?.headers?.some((h) => h.key === 'Cache-Control' && h.value.includes('max-age=86400'))),
      'vercel.json missing public Cache-Control header for /og-image.jpg'
    );
  } catch (e) {
    errors.push(`Invalid vercel.json: ${e.message}`);
  }
}
check(fs.existsSync(path.join(root, '.npmrc')), 'Missing .npmrc');

if (errors.length > 0) {
  console.error('Launch verification FAILED:');
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  `Launch verification PASSED (${titles.length} routes, 41 hreflang entries, /ar/ RTL, og-image.jpg, og-image.png, pin-shoe-chart.png, ads.txt, robots.txt, sitemap.xml, vercel.json, .npmrc verified).`
);
