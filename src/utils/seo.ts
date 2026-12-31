import { SITE_ORIGIN } from '../data/seoRoutes';
import type { SeoRouteConfig } from '../data/types';
import { buildLocalizedPath, getLocaleMeta, SUPPORTED_LOCALES } from '../i18n/locales';

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function upsertLink(id: string, rel: string, href: string, hreflang?: string) {
  let el = document.head.querySelector(`link[data-seo-id="${id}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('data-seo-id', id);
    document.head.appendChild(el);
  }
  el.rel = rel;
  el.href = href;
  if (hreflang) el.hreflang = hreflang;
}

export function applyDynamicSeo(route: SeoRouteConfig, locale: string) {
  const localeMeta = getLocaleMeta(locale);
  const localizedPath = buildLocalizedPath(locale, route.path);
  const canonicalUrl = `${SITE_ORIGIN}${localizedPath}`;

  // Update HTML lang and dir (preserving Western numerals everywhere via CSS)
  document.documentElement.lang = localeMeta.code;
  document.documentElement.dir = localeMeta.dir;

  // Title & meta description
  document.title = route.title;
  upsertMeta('meta[name="description"]', { name: 'description', content: route.description });
  upsertMeta('meta[property="og:site_name"]', {
    property: 'og:site_name',
    content: 'SizeConverterGlobal',
  });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: route.title });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: route.description,
  });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: `${SITE_ORIGIN}/og-image.jpg`,
  });
  upsertMeta('meta[property="og:image:secure_url"]', {
    property: 'og:image:secure_url',
    content: `${SITE_ORIGIN}/og-image.jpg`,
  });
  upsertMeta('meta[property="og:image:type"]', {
    property: 'og:image:type',
    content: 'image/jpeg',
  });
  upsertMeta('meta[property="og:image:width"]', {
    property: 'og:image:width',
    content: '1200',
  });
  upsertMeta('meta[property="og:image:height"]', {
    property: 'og:image:height',
    content: '630',
  });
  upsertMeta('meta[property="og:image:alt"]', {
    property: 'og:image:alt',
    content: 'SizeConverterGlobal — Global Shoe, Clothing, Bra, Ring & Plus Size Converter',
  });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: route.title });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: route.description,
  });
  upsertMeta('meta[name="twitter:image"]', {
    name: 'twitter:image',
    content: `${SITE_ORIGIN}/og-image.jpg`,
  });

  // Self-referencing canonical pointing to www domain
  upsertLink('canonical', 'canonical', canonicalUrl);

  // Clean previous hreflang links and emit full cluster with x-default English
  document.head.querySelectorAll('link[data-seo-hreflang="true"]').forEach((n) => n.remove());
  for (const loc of SUPPORTED_LOCALES) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = loc.code;
    link.href = `${SITE_ORIGIN}${buildLocalizedPath(loc.code, route.path)}`;
    link.setAttribute('data-seo-hreflang', 'true');
    document.head.appendChild(link);
  }
  const xDefault = document.createElement('link');
  xDefault.rel = 'alternate';
  xDefault.hreflang = 'x-default';
  xDefault.href = `${SITE_ORIGIN}${buildLocalizedPath('en', route.path)}`;
  xDefault.setAttribute('data-seo-hreflang', 'true');
  document.head.appendChild(xDefault);

  // Remove static placeholder Org schema so crawlers never see duplicate Organization nodes
  document.getElementById('static-org-schema')?.remove();

  // Structured data JSON-LD: Organization, WebSite, WebApplication, BreadcrumbList, FAQPage
  const graph: Record<string, unknown>[] = [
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
      inLanguage: localeMeta.code,
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      description:
        'Metric-anchored international size converters and brand fit intelligence charts across 40 languages.',
    },
    {
      '@type': 'WebApplication',
      name: route.h1,
      url: canonicalUrl,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      inLanguage: localeMeta.code,
      description: route.description,
      dateModified: route.lastVerified ?? '2026-12-31',
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumb.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${SITE_ORIGIN}${buildLocalizedPath(locale, b.path)}`,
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
          text: f.answer,
        },
      })),
    });
  }

  let schemaEl = document.getElementById('dynamic-route-schema') as HTMLScriptElement | null;
  if (!schemaEl) {
    schemaEl = document.createElement('script');
    schemaEl.id = 'dynamic-route-schema';
    schemaEl.type = 'application/ld+json';
    document.head.appendChild(schemaEl);
  }
  schemaEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
