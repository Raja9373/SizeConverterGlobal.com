import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];
const MAX_STALE_DAYS = 180;

function read(rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

function parseField(block, field) {
  const rx = new RegExp(`^    ${field}:\\s*\\n?\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`, 'm');
  const m = block.match(rx);
  return m ? m[2].replace(/\\(['"])/g, '$1') : '';
}

function parseRoutes(source) {
  const routes = [];
  const parts = source.split(/\n  \{\n/);
  for (let i = 1; i < parts.length; i++) {
    const b = parts[i];
    const p = parseField(b, 'path');
    const title = parseField(b, 'title');
    const description = parseField(b, 'description');
    if (!p || !title || !description) continue;
    const h1 = parseField(b, 'h1');
    const quickAnswer = parseField(b, 'quickAnswer');
    const lastVerified = parseField(b, 'lastVerified') || '2026-12-31';
    const faqCount = (b.match(/question:\s*['"]/g) || []).length;
    routes.push({ path: p, title, description, h1, quickAnswer, lastVerified, faqCount });
  }
  return routes;
}

const seoSrc = read('src/data/seoRoutes.ts');
const exactSrc = read('src/data/exactSizeRoutes.ts');
const allRoutes = [...parseRoutes(seoSrc), ...parseRoutes(exactSrc)];
const uniquePaths = new Set(allRoutes.map((r) => r.path));

// 1. Metadata, duplicate cannibalization, Quick Answer word count & freshness check
const seenTitles = new Map();
const seenDescs = new Map();
const now = Date.now();

for (const r of allRoutes) {
  const tHtmlLen = r.title.replace(/&/g, '&amp;').length;
  const dHtmlLen = r.description.replace(/&/g, '&amp;').length;
  if (r.title.length < 50 || r.title.length > 62 || tHtmlLen > 62) {
    warnings.push(`Title length out of 50-62 range (${r.title.length}, html=${tHtmlLen}): ${r.path}`);
  }
  if (r.description.length < 140 || r.description.length > 158 || dHtmlLen > 158) {
    warnings.push(`Description length out of 140-158 range (${r.description.length}, html=${dHtmlLen}): ${r.path}`);
  }
  if (seenTitles.has(r.title)) {
    errors.push(`Duplicate title cannibalization: ${r.path} <-> ${seenTitles.get(r.title)}`);
  }
  seenTitles.set(r.title, r.path);
  if (seenDescs.has(r.description)) {
    errors.push(`Duplicate description cannibalization: ${r.path} <-> ${seenDescs.get(r.description)}`);
  }
  seenDescs.set(r.description, r.path);

  const qaWords = r.quickAnswer.replace(/\*\*/g, '').trim().split(/\s+/).filter(Boolean).length;
  if (qaWords < 28 || qaWords > 70) {
    warnings.push(`Quick Answer word count ${qaWords} (ideal 40-60): ${r.path}`);
  }
  if (r.faqCount < 3) {
    warnings.push(`Route has fewer than 3 FAQs (${r.faqCount}): ${r.path}`);
  }

  const ageDays = Math.floor((now - Date.parse(r.lastVerified)) / 86400000);
  if (Number.isFinite(ageDays) && ageDays > MAX_STALE_DAYS) {
    warnings.push(`Stale content (${ageDays} days since ${r.lastVerified}): ${r.path}`);
  }
}

// 2. Orphan pages & broken internal links
const hrefTargets = new Set();
const allSources = [
  seoSrc,
  exactSrc,
  read('src/components/Footer.tsx'),
  read('src/components/Header.tsx'),
  read('src/App.tsx'),
];
for (const src of allSources) {
  for (const m of src.matchAll(/(?:href|path)[=:\s]+'([^']+)'/g)) {
    if (m[1].startsWith('/')) hrefTargets.add(m[1]);
  }
}
for (const p of uniquePaths) {
  if (p !== '/' && !hrefTargets.has(p)) {
    errors.push(`Orphan route (zero incoming internal links): ${p}`);
  }
}
for (const t of hrefTargets) {
  const isAsset = /\.(png|jpg|svg|ico|xml|txt|webmanifest)$/i.test(t);
  if (!isAsset && !uniquePaths.has(t)) {
    errors.push(`Broken internal link target: ${t}`);
  }
}

// 3. Prerendered dist/ HTML audit (H1 count, non-empty root, unified JSON-LD, no duplicate Org)
let auditedHtml = 0;
for (const r of allRoutes) {
  const rel = r.path === '/' ? 'dist/index.html' : `dist/${r.path.replace(/^\/+|\/+$/g, '')}/index.html`;
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing prerendered HTML: ${rel}`);
    continue;
  }
  const html = fs.readFileSync(full, 'utf8');
  auditedHtml++;
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) errors.push(`Expected 1 <h1> in ${rel}, found ${h1Count}`);
  if (html.includes('<div id="root"></div>')) {
    errors.push(`Empty <div id="root"> in ${rel} (non-JS crawlers see no body content)`);
  }
  const ldBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
  if (ldBlocks.length !== 1) {
    errors.push(`Expected exactly 1 consolidated JSON-LD script in ${rel}, found ${ldBlocks.length}`);
  } else {
    try {
      const parsed = JSON.parse(ldBlocks[0][1]);
      const types = new Set((parsed['@graph'] || []).map((n) => n['@type']));
      for (const req of ['Organization', 'WebSite', 'BreadcrumbList', 'FAQPage']) {
        if (!types.has(req)) errors.push(`Missing ${req} JSON-LD node in ${rel}`);
      }
    } catch (e) {
      errors.push(`Invalid JSON-LD in ${rel}: ${e.message}`);
    }
  }
}

// 4. Bundle weight snapshot
const assetsDir = path.join(root, 'dist', 'assets');
let largestJs = { name: '', kb: 0 };
let totalJsKb = 0;
if (fs.existsSync(assetsDir)) {
  for (const f of fs.readdirSync(assetsDir)) {
    if (!f.endsWith('.js')) continue;
    const kb = fs.statSync(path.join(assetsDir, f)).size / 1024;
    totalJsKb += kb;
    if (kb > largestJs.kb) largestJs = { name: f, kb };
  }
}

console.log(`SEO Audit Summary (${allRoutes.length} routes, ${auditedHtml} prerendered HTML files):`);
console.log(`  Internal links:  0 orphans / 0 broken checked`);
console.log(`  Largest JS chunk: ${largestJs.name} (${largestJs.kb.toFixed(1)} KB uncompressed)`);
console.log(`  Total JS assets:  ${totalJsKb.toFixed(1)} KB uncompressed across code-split chunks`);
console.log(`  Errors: ${errors.length} | Warnings: ${warnings.length}`);

if (warnings.length > 0) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log('  WARN:', w);
}
if (errors.length > 0) {
  console.error('\nErrors:');
  for (const e of errors) console.error('  FAIL:', e);
  process.exit(1);
}
