import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Validate ads.txt & robots.txt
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

// 2. Validate sitemap index
const sitemapPath = path.join(root, 'public', 'sitemap.xml');
check(fs.existsSync(sitemapPath), 'Missing public/sitemap.xml (run scripts/generate-sitemaps.mjs)');

// 3. Validate index.html canonical & JSON-LD
const indexPath = path.join(root, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
check(
  html.includes('href="https://www.sizeconverterglobal.com/"'),
  'index.html missing www canonical link'
);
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

// 4. Validate SEO route title/description/quickAnswer lengths in src/data/seoRoutes.ts
const seoSource = fs.readFileSync(path.join(root, 'src', 'data', 'seoRoutes.ts'), 'utf8');
const titles = [...seoSource.matchAll(/title:\s*(['"])(.*?)\1/g)].map((m) => m[2]);
const descs = [...seoSource.matchAll(/description:\s*\n?\s*(['"])(.*?)\1/g)].map((m) => m[2]);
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

// 5. Validate dist/ output exists if built
const distIndex = path.join(root, 'dist', 'index.html');
if (!fs.existsSync(distIndex)) {
  errors.push('Missing dist/index.html (run npm run build first)');
}

// 6. Validate vercel.json
const vercelPath = path.join(root, 'vercel.json');
check(fs.existsSync(vercelPath), 'Missing vercel.json');
if (fs.existsSync(vercelPath)) {
  try {
    const v = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
    check(Array.isArray(v.redirects) && v.redirects.length > 0, 'vercel.json missing redirects');
    check(Array.isArray(v.rewrites) && v.rewrites.length > 0, 'vercel.json missing rewrites');
  } catch (e) {
    errors.push(`Invalid vercel.json: ${e.message}`);
  }
}

if (errors.length > 0) {
  console.error('Launch verification FAILED:');
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  `Launch verification PASSED (${titles.length} routes inspected, ads.txt, robots.txt, sitemap.xml, vercel.json, dist/ verified).`
);
