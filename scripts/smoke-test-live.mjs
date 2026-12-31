const LIVE_ORIGIN = process.env.SITE_URL || 'https://www.sizeconverterglobal.com';
const NON_WWW_ORIGIN = LIVE_ORIGIN.replace('://www.', '://');

const errors = [];
const warnings = [];

function pass(msg) {
  console.log(`  PASS  ${msg}`);
}
function fail(msg) {
  console.error(`  FAIL  ${msg}`);
  errors.push(msg);
}
function warn(msg) {
  console.warn(`  WARN  ${msg}`);
  warnings.push(msg);
}

async function checkRoute200(pathname, validate) {
  const url = `${LIVE_ORIGIN}${pathname}`;
  try {
    const res = await fetch(url, { redirect: 'manual' });
    if (res.status !== 200) {
      fail(`${pathname} returned HTTP ${res.status} (expected 200)`);
      return;
    }
    const contentType = res.headers.get('content-type') || '';
    const body = await res.text();
    pass(`${pathname} -> 200 OK (${contentType})`);
    if (validate) validate({ contentType, body, headers: res.headers });
  } catch (err) {
    fail(`${pathname} request failed: ${err.message}`);
  }
}

async function checkNonWwwRedirect() {
  if (NON_WWW_ORIGIN === LIVE_ORIGIN) {
    warn('Skipping non-www redirect test (custom SITE_URL has no www prefix)');
    return;
  }
  try {
    const res = await fetch(`${NON_WWW_ORIGIN}/`, { redirect: 'manual' });
    const loc = res.headers.get('location') || '';
    if ((res.status === 301 || res.status === 308) && loc.startsWith(LIVE_ORIGIN)) {
      pass(`Non-www single-hop redirect: ${res.status} -> ${loc}`);
    } else {
      fail(`Non-www redirect unexpected: HTTP ${res.status}, Location: "${loc}"`);
    }
  } catch (err) {
    fail(`Non-www redirect check failed: ${err.message}`);
  }
}

console.log(`Running live smoke test against ${LIVE_ORIGIN}\n`);

// 1. Key HTML & Localized routes
for (const route of [
  '/',
  '/hi/',
  '/ar/',
  '/es/',
  '/shoe-size-converter/',
  '/brand-size/nike-to-adidas/',
  '/plus-size-converter/',
  '/plus-size-converter/torrid-size-chart/',
  '/kids-size-converter/kids-shoe-size-chart/',
  '/printable-sizers/ring-sizer/',
  '/shoe-size-converter/men-us-10-to-eu/',
  '/bra-size-converter/34c-sister-size/',
]) {
  await checkRoute200(route, ({ contentType, body }) => {
    if (!contentType.includes('text/html')) {
      fail(`${route} expected text/html, got ${contentType}`);
    }
    if (route === '/ar/') {
      if (/dir=["']rtl["']/i.test(body)) {
        pass('/ar/ raw HTML includes dir="rtl"');
      } else {
        fail('/ar/ raw HTML missing dir="rtl"');
      }
    }
  });
}

// 2. Embed mode check (verify query parameter route responds cleanly and contains no AdSense script tags)
await checkRoute200('/?cat=shoes&gender=men&from=us&val=10&embed=true', ({ body }) => {
  if (!body.includes('adsbygoogle.js') && !body.includes('<ins class="adsbygoogle"')) {
    pass('?embed=true response has no active AdSense ad units');
  } else {
    fail('?embed=true response contains active AdSense ad markup');
  }
});

// 3. Static crawler & monetization files (must NOT be caught by SPA index.html rewrite)
await checkRoute200('/ads.txt', ({ contentType, body }) => {
  if (!contentType.includes('text/plain')) {
    fail(`/ads.txt wrong Content-Type: ${contentType}`);
  }
  if (body.includes('pub-9048615701580913') && !body.toLowerCase().includes('<html')) {
    pass('/ads.txt contains pub-9048615701580913 and is plain text');
  } else {
    fail('/ads.txt content invalid or caught by SPA rewrite');
  }
});

await checkRoute200('/robots.txt', ({ contentType, body }) => {
  if (!contentType.includes('text/plain')) {
    fail(`/robots.txt wrong Content-Type: ${contentType}`);
  }
  if (body.includes('Sitemap:') && !body.toLowerCase().includes('<html')) {
    pass('/robots.txt contains Sitemap directive and is plain text');
  } else {
    fail('/robots.txt content invalid or caught by SPA rewrite');
  }
});

await checkRoute200('/sitemap.xml', ({ contentType, body }) => {
  if (!contentType.includes('xml')) {
    fail(`/sitemap.xml wrong Content-Type: ${contentType}`);
  }
  if (body.includes('<sitemapindex') && !body.toLowerCase().includes('<html')) {
    pass('/sitemap.xml is a valid XML sitemapindex');
  } else {
    fail('/sitemap.xml content invalid or caught by SPA rewrite');
  }
});

// 3.5. Verify raw HTML OpenGraph tags on / and /shoe-size-converter/
for (const ogRoute of ['/', '/shoe-size-converter/']) {
  await checkRoute200(ogRoute, ({ body }) => {
    const ok =
      body.includes('property="og:image" content="https://www.sizeconverterglobal.com/og-image.jpg"') &&
      body.includes('property="og:image:width" content="1200"') &&
      body.includes('property="og:image:height" content="630"');
    if (ok) {
      pass(`${ogRoute} raw HTML includes absolute og:image.jpg + 1200x630 tags`);
    } else {
      fail(`${ogRoute} raw HTML missing absolute og:image.jpg / 1200x630 tags`);
    }
  });
}

// 4. Visual social assets (verify og-image.jpg is image/jpeg and < 250 KB)
try {
  const ogRes = await fetch(`${LIVE_ORIGIN}/og-image.jpg`, { redirect: 'manual' });
  const ogType = ogRes.headers.get('content-type') || '';
  const ogBuf = Buffer.from(await ogRes.arrayBuffer());
  if (ogRes.status === 200 && ogType.includes('image/jpeg') && ogBuf.byteLength < 250 * 1024) {
    pass(`/og-image.jpg -> 200 OK (${ogType}, ${(ogBuf.byteLength / 1024).toFixed(1)} KB)`);
  } else {
    fail(`/og-image.jpg check failed: HTTP ${ogRes.status}, type="${ogType}", size=${ogBuf.byteLength} bytes`);
  }
} catch (err) {
  fail(`/og-image.jpg request failed: ${err.message}`);
}

for (const asset of [
  '/og-image.png',
  '/pin-shoe-chart.png',
  '/pin-kids-shoe-chart.png',
  '/pin-plus-size-chart.png',
  '/pin-ring-sizer.png',
]) {
  await checkRoute200(asset, ({ contentType }) => {
    if (contentType.includes('image/png')) {
      pass(`${asset} served with image/png`);
    } else {
      fail(`${asset} wrong Content-Type: ${contentType}`);
    }
  });
}

// 4.5. Favicons, Apple Touch Icon & Web App Manifest
for (const { asset, expectedType } of [
  { asset: '/favicon.svg', expectedType: 'svg' },
  { asset: '/favicon.ico', expectedType: 'icon' },
  { asset: '/apple-touch-icon.png', expectedType: 'image/png' },
  { asset: '/site.webmanifest', expectedType: 'json' },
]) {
  await checkRoute200(asset, ({ contentType, body }) => {
    if (body.trimStart().toLowerCase().startsWith('<!doctype html')) {
      fail(`${asset} was caught by SPA fallback rewrite`);
      return;
    }
    if (contentType.toLowerCase().includes(expectedType) || (asset === '/site.webmanifest' && contentType.includes('manifest'))) {
      pass(`${asset} served cleanly (${contentType})`);
    } else {
      warn(`${asset} unexpected Content-Type: ${contentType}`);
    }
  });
}

// 5. Non-www -> www single-hop redirect
await checkNonWwwRedirect();

console.log(`\nSmoke test summary: ${errors.length} failed, ${warnings.length} warnings.`);
if (errors.length > 0) {
  process.exit(1);
}
