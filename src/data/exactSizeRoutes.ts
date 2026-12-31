import type { InternalLinkItem, SeoRouteConfig } from './types';

export const TRENDING_EXACT_SIZE_LINKS: InternalLinkItem[] = [
  { label: 'Men US 8 to EU (41)', href: '/shoe-size-converter/men-us-8-to-eu/', meta: 'UK 7 · 25.6 cm' },
  { label: 'Men US 9 to EU (42.5)', href: '/shoe-size-converter/men-us-9-to-eu/', meta: 'UK 8 · 26.5 cm' },
  { label: 'Men US 10 to EU (44)', href: '/shoe-size-converter/men-us-10-to-eu/', meta: 'UK 9 · 27.3 cm' },
  { label: 'Men US 10 to UK (9)', href: '/shoe-size-converter/men-us-10-to-uk/', meta: 'EU 44 · 27.3 cm' },
  { label: 'Women US 7 to EU (37.5)', href: '/shoe-size-converter/women-us-7-to-eu/', meta: 'UK 4.5 · 23.4 cm' },
  { label: 'Women US 8 to EU (39)', href: '/shoe-size-converter/women-us-8-to-eu/', meta: 'UK 5.5 · 24.2 cm' },
  { label: 'EU 42 to US Shoe Size', href: '/shoe-size-converter/eu-42-to-us/', meta: 'Men 8.5 · Women 10.5' },
  { label: 'EU 43 to US Shoe Size', href: '/shoe-size-converter/eu-43-to-us/', meta: 'Men 9.5 · Women 11' },
  { label: '34C Sister Sizes', href: '/bra-size-converter/34c-sister-size/', meta: '32D & 36B · 75C EU' },
  { label: '36D Sister Sizes', href: '/bra-size-converter/36d-sister-size/', meta: '34DD & 38C · 80D EU' },
  { label: 'Ring US 7 to MM (17.3)', href: '/ring-size-converter/us-7-to-mm/', meta: '54.4 mm Circ · UK N½' },
  { label: 'Ring US 7 to India (14)', href: '/ring-size-converter/us-7-to-india/', meta: 'EU 54.5 · 17.3 mm' },
];

const SHOE_ADJACENT_FALLBACK: InternalLinkItem[] = [
  { label: 'Men US 10 to EU (44)', href: '/shoe-size-converter/men-us-10-to-eu/', meta: 'UK 9 · 27.3 cm' },
  { label: 'Women US 8 to EU (39)', href: '/shoe-size-converter/women-us-8-to-eu/', meta: 'UK 5.5 · 24.2 cm' },
  { label: 'EU 42 to US Shoe Size', href: '/shoe-size-converter/eu-42-to-us/', meta: 'Men 8.5 · 26.0 cm' },
];

const BRA_ADJACENT_FALLBACK: InternalLinkItem[] = [
  { label: '34B Sister Sizes', href: '/bra-size-converter/34b-sister-size/', meta: '32C & 36A' },
  { label: '34C Sister Sizes', href: '/bra-size-converter/34c-sister-size/', meta: '32D & 36B' },
  { label: '36D Sister Sizes', href: '/bra-size-converter/36d-sister-size/', meta: '34DD & 38C' },
];

const RING_ADJACENT_FALLBACK: InternalLinkItem[] = [
  { label: 'Ring US 6 to MM', href: '/ring-size-converter/us-6-to-mm/', meta: '16.5 mm · India 12' },
  { label: 'Ring US 7 to MM', href: '/ring-size-converter/us-7-to-mm/', meta: '17.3 mm · India 14' },
  { label: 'Calibrated Ring Sizer', href: '/printable-sizers/ring-sizer/', meta: '85.6 mm Card Scale' },
];

/**
 * 27 High-Intent Specific-Size & Sister-Size Programmatic SEO Routes
 * Strictly formatted with 4-space indented path, title, and description keys
 * so scripts/prerender-routes.mjs extracts every route cleanly.
 */
export const EXACT_SIZE_ROUTES: SeoRouteConfig[] = [
  // ---- MEN'S SHOES (6) ----
  {
    path: '/shoe-size-converter/men-us-8-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    h1: "Men's US 8 Shoe Size to EU, UK, JP & CM",
    title: "Men's US 8 to EU Shoe Size – EU 41, UK 7 & 25.6 cm",
    description:
      "A Men's US 8 shoe equals EU 41, UK 7, India 7, JP 26, and 25.6 cm foot length. Compare Nike, Adidas, and New Balance fit plus adjacent US 7.5 and 8.5 sizes.",
    quickAnswer:
      "**Men's US 8** equals **EU 41**, **UK 7**, **India 7**, **AU 7**, **JP 26**, and **CN 41**, matching a **25.6 cm (10.08 in)** foot length. In narrow silhouettes like Nike Air Max or Puma RS-X, consider going up half a size to **US 8.5 (EU 42)**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Men's US 8 to EU", path: '/shoe-size-converter/men-us-8-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU size is a Men's US 8 shoe?",
        answer: "A Men's US 8 converts to EU 41 on standard international sizing charts, corresponding to 25.6 cm (10.08 inches) of foot length.",
      },
      {
        question: "What is Men's US 8 in UK and India sizes?",
        answer: "Both UK and India use the same numeric footwear scale for men: a US 8 equals UK 7 and India 7.",
      },
      {
        question: 'Should I order EU 41 or EU 42 for wide feet?',
        answer: 'If you wear a 2E wide width or thick socks, sizing up to US 8.5 (EU 42 / 26.0 cm) prevents toe-box compression.',
      },
    ],
    adjacentLinks: [
      { label: 'EU 41 to US Shoe Size', href: '/shoe-size-converter/eu-41-to-us/', meta: 'Men 8 · Women 9.5' },
      { label: "Men's US 9 to EU (42.5)", href: '/shoe-size-converter/men-us-9-to-eu/', meta: 'Next size up' },
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Brand fit check' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/men-us-9-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 6,
    h1: "Men's US 9 Shoe Size to EU, UK, JP & CM",
    title: "Men's US 9 to EU Shoe Size – EU 42.5, UK 8 & 26.5 cm",
    description:
      "A Men's US 9 shoe equals EU 42.5, UK 8, India 8, JP 27, and 26.5 cm foot length. Check Nike, Adidas, and EU half-size rounding plus US 8.5 and 9.5 links.",
    quickAnswer:
      "**Men's US 9** converts to **EU 42.5**, **UK 8**, **India 8**, **AU 8**, **JP 27**, and **CN 42**, for a **26.5 cm (10.43 in)** foot length. Brands without half EU sizes usually tag Men's US 9 as **EU 42** or **EU 43**—check **27 cm JP** on the tongue label.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Men's US 9 to EU", path: '/shoe-size-converter/men-us-9-to-eu/' },
    ],
    faqs: [
      {
        question: "Is Men's US 9 equal to EU 42 or EU 43?",
        answer: 'True EU conversion for US 9 is EU 42.5 (26.5 cm). Adidas tags US 9 as EU 42⅔ while Nike tags it as EU 42.5.',
      },
      {
        question: "What is Men's US 9 in UK and Japan sizing?",
        answer: "Men's US 9 equals UK 8, India 8, and JP 27 (centimeters inner shoe reference).",
      },
      {
        question: 'How does Converse US 9 compare to standard US 9?',
        answer: 'Converse Chuck Taylor All Stars run half a size large, so a standard US 9 wearer typically buys US 8.5 in Converse.',
      },
    ],
    adjacentLinks: [
      { label: "Men's US 8 to EU (41)", href: '/shoe-size-converter/men-us-8-to-eu/', meta: 'Previous size' },
      { label: "Men's US 10 to EU (44)", href: '/shoe-size-converter/men-us-10-to-eu/', meta: 'Next size up' },
      { label: 'EU 42 to US Shoe Size', href: '/shoe-size-converter/eu-42-to-us/', meta: 'Reverse EU check' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/men-us-10-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 8,
    h1: "Men's US 10 Shoe Size to EU, UK, JP & CM",
    title: "Men's US 10 to EU Shoe Size – EU 44, UK 9 & 27.3 cm",
    description:
      "A Men's US 10 shoe equals EU 44, UK 9, India 9, JP 28, and 27.3 cm foot length. View instant regional conversions, Nike vs Adidas notes, and US 9.5/10.5.",
    quickAnswer:
      "**Men's US 10** equals **EU 44**, **UK 9**, **India 9**, **AU 9**, **JP 28**, and **CN 43.5**, fitting a **27.3 cm (10.75 in)** foot length. In Italian leather dress shoes, size down slightly to **IT 43**; in snug running shoes, consider **US 10.5 (EU 44.5)**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Men's US 10 to EU", path: '/shoe-size-converter/men-us-10-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU shoe size is a Men's US 10?",
        answer: "Men's US 10 converts to EU 44 in Nike, Adidas, Puma, Asics, and standard European charts, matching 27.3 cm foot length.",
      },
      {
        question: "Is Men's US 10 the same as UK 9?",
        answer: "Yes. Men's US 10 equals UK 9 and India 9, following the standard one-size offset between US and UK men's footwear.",
      },
      {
        question: "What is Men's US 10 in women's US shoe sizes?",
        answer: "Men's US 10 corresponds approximately to Women's US 11.5 to 12 in unisex sneaker sizing.",
      },
    ],
    adjacentLinks: [
      { label: "Men's US 10 to UK (9)", href: '/shoe-size-converter/men-us-10-to-uk/', meta: 'Same size in UK' },
      { label: "Men's US 9 to EU (42.5)", href: '/shoe-size-converter/men-us-9-to-eu/', meta: 'Previous size' },
      { label: "Men's US 11 to EU (45)", href: '/shoe-size-converter/men-us-11-to-eu/', meta: 'Next size up' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/men-us-10-to-uk/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 8,
    h1: "Men's US 10 Shoe Size to UK, India, EU & CM",
    title: "Men's US 10 to UK Shoe Size – UK 9, EU 44 & 27.3 cm",
    description:
      "A Men's US 10 shoe equals UK 9, India 9, EU 44, AU 9, JP 28, and 27.3 cm foot length. Instant British shoe size guide with brand-by-brand fit tips.",
    quickAnswer:
      "**Men's US 10** converts directly to **UK 9**, **India 9**, **AU 9**, **EU 44**, and **JP 28** for a **27.3 cm (10.75 in)** foot length. Remember that British brands like Clarks and Dr. Martens can run roomy—double-check the **28 cm / JP 28** heel-to-toe measurement before ordering.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Men's US 10 to UK", path: '/shoe-size-converter/men-us-10-to-uk/' },
    ],
    faqs: [
      {
        question: "What UK size is a Men's US 10?",
        answer: "A Men's US 10 equals UK 9 across Nike, New Balance, Reebok, and most athletic brands, though some dress shoes shift half a size.",
      },
      {
        question: 'Is India size 9 the same as UK 9?',
        answer: 'Yes. Indian men’s footwear follows the UK scale 1:1, so US 10 equals both UK 9 and India 9.',
      },
      {
        question: 'Why does Adidas list US 10 as UK 9.5 on some older tags?',
        answer: 'Adidas uses a half-size offset between US and UK on select originals and football boots—always check JP cm inside the tongue.',
      },
    ],
    adjacentLinks: [
      { label: "Men's US 10 to EU (44)", href: '/shoe-size-converter/men-us-10-to-eu/', meta: 'EU equivalent' },
      { label: 'EU 44 to US Shoe Size', href: '/shoe-size-converter/eu-44-to-us/', meta: 'Reverse EU check' },
      { label: 'Nike to New Balance', href: '/brand-size/nike-to-new-balance/', meta: 'Width & fit check' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/men-us-11-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 10,
    h1: "Men's US 11 Shoe Size to EU, UK, JP & CM",
    title: "Men's US 11 to EU Shoe Size – EU 45, UK 10 & 28.2 cm",
    description:
      "A Men's US 11 shoe equals EU 45, UK 10, India 10, JP 29, and 28.2 cm foot length. View global conversions, brand fit notes, and adjacent US 10.5/12 sizes.",
    quickAnswer:
      "**Men's US 11** equals **EU 45**, **UK 10**, **India 10**, **AU 10**, **JP 29**, and **CN 45**, fitting a **28.2 cm (11.10 in)** foot length. In Italian sizing, look for **IT 44**. If between sizes in performance runners, choose **US 11.5 (EU 45.5)** for toe room.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Men's US 11 to EU", path: '/shoe-size-converter/men-us-11-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU shoe size corresponds to Men's US 11?",
        answer: "A Men's US 11 equals EU 45 across standard sneaker and boot charts, corresponding to a 28.2 cm foot length.",
      },
      {
        question: "What is Men's US 11 in UK and Japan sizing?",
        answer: "Men's US 11 converts to UK 10, India 10, and JP 29 (29 cm inner insole benchmark).",
      },
      {
        question: 'Does Men’s US 11 fit wider in New Balance?',
        answer: 'Yes. New Balance stocks US 11 in standard D, wide 2E, and extra-wide 4E widths unlike many narrow European lasts.',
      },
    ],
    adjacentLinks: [
      { label: "Men's US 10 to EU (44)", href: '/shoe-size-converter/men-us-10-to-eu/', meta: 'Previous size' },
      { label: "Men's US 12 to EU (46)", href: '/shoe-size-converter/men-us-12-to-eu/', meta: 'Next size up' },
      { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/', meta: '2E / 4E / 6E guide' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/men-us-12-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 12,
    h1: "Men's US 12 Shoe Size to EU, UK, JP & CM",
    title: "Men's US 12 to EU Shoe Size – EU 46, UK 11 & 29.0 cm",
    description:
      "A Men's US 12 shoe equals EU 46, UK 11, India 11, JP 30, and 29.0 cm foot length. Instant global chart with wide-fit tips and nearby US 11 and 13 links.",
    quickAnswer:
      "**Men's US 12** equals **EU 46**, **UK 11**, **India 11**, **AU 11**, **JP 30**, and **CN 46**, corresponding to a **29.0 cm (11.42 in)** foot length. In Italian sizing, it maps to **IT 45**. For boots worn with thick hiking socks, compare **US 12** in wide (**2E**) widths.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Men's US 12 to EU", path: '/shoe-size-converter/men-us-12-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU shoe size is a Men's US 12?",
        answer: "Men's US 12 converts to EU 46 in nearly all athletic and casual footwear brands, matching 29.0 cm (11.42 inches).",
      },
      {
        question: "What is Men's US 12 in UK and AU sizes?",
        answer: "Men's US 12 equals UK 11, India 11, and Australia (AU) 11.",
      },
      {
        question: 'Is EU 46 larger than IT 46?',
        answer: 'Yes. Italian dress shoe sizing runs roughly one number smaller than EU sneaker sizing, so IT 45 fits like EU 46.',
      },
    ],
    adjacentLinks: [
      { label: "Men's US 11 to EU (45)", href: '/shoe-size-converter/men-us-11-to-eu/', meta: 'Previous size' },
      { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/', meta: 'D, 2E, 4E & 6E' },
      { label: 'EU 44 to US Shoe Size', href: '/shoe-size-converter/eu-44-to-us/', meta: 'EU comparison' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },

  // ---- WOMEN'S SHOES (4) ----
  {
    path: '/shoe-size-converter/women-us-6-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'women',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 2,
    h1: "Women's US 6 Shoe Size to EU, UK, JP & CM",
    title: "Women's US 6 to EU Shoe Size – EU 36.5, UK 3.5 & 22.5 cm",
    description:
      "A Women's US 6 shoe equals EU 36.5, UK 3.5, India 3.5, AU 4.5, JP 22.5, and 22.5 cm. Compare heels, flats, and sneakers with adjacent US 5.5 and 6.5.",
    quickAnswer:
      "**Women's US 6** equals **EU 36.5**, **UK 3.5**, **India 3.5**, **AU 4.5**, **JP 22.5**, and **CN 36**, matching a **22.5 cm (8.86 in)** foot length. Most European brands without half sizes map Women's US 6 to **EU 36** for snug flats or **EU 37** for socks and boots.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Women's US 6 to EU", path: '/shoe-size-converter/women-us-6-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU size is a Women's US 6 shoe?",
        answer: "Women's US 6 converts to EU 36.5 (22.5 cm). Brands that skip half sizes generally recommend EU 36 for narrow feet and EU 37 for wider feet.",
      },
      {
        question: "What is Women's US 6 in UK and India sizes?",
        answer: "Women's US 6 corresponds to UK 3.5 and India 3.5, while Australian women's sizing sits at AU 4.5.",
      },
      {
        question: 'Can a Women’s US 6 wear Kids Youth sizes?',
        answer: 'Yes. Women’s US 6 closely matches Big Kid Youth 4Y–4.5Y (22.3–22.7 cm), often at lower prices.',
      },
    ],
    adjacentLinks: [
      { label: "Women's US 7 to EU (37.5)", href: '/shoe-size-converter/women-us-7-to-eu/', meta: 'Next size up' },
      { label: 'Kids Shoe Size Chart', href: '/kids-size-converter/kids-shoe-size-chart/', meta: 'Compare Youth 4Y' },
      { label: 'Crocs Size Chart', href: '/brand-size/crocs-size-chart/', meta: 'Roomy clog sizing' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/women-us-7-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'women',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    h1: "Women's US 7 Shoe Size to EU, UK, JP & CM",
    title: "Women's US 7 to EU Shoe Size – EU 37.5, UK 4.5 & 23.4 cm",
    description:
      "A Women's US 7 shoe equals EU 37.5, UK 4.5, India 4.5, AU 5.5, JP 23.5, and 23.4 cm foot length. Check Nike, Zara, and EU 37 vs 38 fit recommendations.",
    quickAnswer:
      "**Women's US 7** converts to **EU 37.5**, **UK 4.5**, **India 4.5**, **AU 5.5**, **JP 23.5**, and **CN 37**, fitting a **23.4 cm (9.21 in)** foot length. When ordering from European retailers without half sizes, pick **EU 37** for open sandals and **EU 38** for sneakers or boots.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Women's US 7 to EU", path: '/shoe-size-converter/women-us-7-to-eu/' },
    ],
    faqs: [
      {
        question: "Is Women's US 7 equal to EU 37 or EU 38?",
        answer: 'Exact metric conversion sits at EU 37.5 (23.4 cm). Choose EU 37 for slim sandals or EU 38 for sneakers and closed-toe boots.',
      },
      {
        question: "What is Women's US 7 in UK and India sizes?",
        answer: "Women's US 7 matches UK 4.5 and India 4.5 (sometimes rounded to UK/India 5 in brands that omit half sizes).",
      },
      {
        question: "What is Women's US 7 in Kids Youth sizing?",
        answer: 'Women’s US 7 equals approximately Big Kid 5Y to 5.5Y, which measures around 23.1–23.5 cm.',
      },
    ],
    adjacentLinks: [
      { label: "Women's US 6 to EU (36.5)", href: '/shoe-size-converter/women-us-6-to-eu/', meta: 'Previous size' },
      { label: "Women's US 8 to EU (39)", href: '/shoe-size-converter/women-us-8-to-eu/', meta: 'Next size up' },
      { label: 'Birkenstock Size Chart', href: '/brand-size/birkenstock-size-chart/', meta: 'EU 37–38 footbed' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/women-us-8-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'women',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 6,
    h1: "Women's US 8 Shoe Size to EU, UK, JP & CM",
    title: "Women's US 8 to EU Shoe Size – EU 39, UK 5.5 & 24.2 cm",
    description:
      "A Women's US 8 shoe equals EU 39, UK 5.5, India 5.5, AU 6.5, JP 24.5, and 24.2 cm foot length. View exact sneaker, heel, and European boutique equivalents.",
    quickAnswer:
      "**Women's US 8** converts to **EU 39**, **UK 5.5**, **India 5.5**, **AU 6.5**, **JP 24.5**, and **CN 38.5**, for a **24.2 cm (9.53 in)** foot length. In Italian designers like Prada or Gucci, check **IT 38–38.5**, as Italian lasts often run slightly smaller than US labels.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Women's US 8 to EU", path: '/shoe-size-converter/women-us-8-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU shoe size is a Women's US 8?",
        answer: "A Women's US 8 equals EU 39 on international footwear charts (24.2 cm), though snug Nike styles sometimes label it EU 39 with 25 cm box text.",
      },
      {
        question: "What is Women's US 8 in UK and Australian sizes?",
        answer: "Women's US 8 equals UK 5.5 (or India 5.5) and AU 6.5.",
      },
      {
        question: "What is Women's US 8 in Men's US shoe sizes?",
        answer: "Subtract 1.5 sizes from Women's US to get Men's US: Women's US 8 equals roughly Men's US 6.5.",
      },
    ],
    adjacentLinks: [
      { label: "Women's US 7 to EU (37.5)", href: '/shoe-size-converter/women-us-7-to-eu/', meta: 'Previous size' },
      { label: "Women's US 9 to EU (40)", href: '/shoe-size-converter/women-us-9-to-eu/', meta: 'Next size up' },
      { label: 'EU 40 to US Shoe Size', href: '/shoe-size-converter/eu-40-to-us/', meta: 'Compare EU 40' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/women-us-9-to-eu/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'women',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 8,
    h1: "Women's US 9 Shoe Size to EU, UK, JP & CM",
    title: "Women's US 9 to EU Shoe Size – EU 40, UK 6.5 & 25.0 cm",
    description:
      "A Women's US 9 shoe equals EU 40, UK 6.5, India 6.5, AU 7.5, JP 25.5, and 25.0 cm foot length. Instant conversions for heels, boots, and global brands.",
    quickAnswer:
      "**Women's US 9** equals **EU 40**, **UK 6.5**, **India 6.5**, **AU 7.5**, **JP 25.5**, and **CN 40**, fitting a **25.0 cm (9.84 in)** foot length. In unisex sneakers, Women's US 9 matches **Men's US 7.5**—always verify **25.0 cm** foot length when switching between women's and unisex labels.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: "Women's US 9 to EU", path: '/shoe-size-converter/women-us-9-to-eu/' },
    ],
    faqs: [
      {
        question: "What EU shoe size is a Women's US 9?",
        answer: "Women's US 9 equals EU 40 (25.0 cm / 9.84 in) across standard international charts.",
      },
      {
        question: "Is Women's US 9 the same as Men's US 7.5?",
        answer: "Yes. Standard US athletic conversion is Men's size + 1.5 = Women's size, so Women's US 9 maps to Men's US 7.5.",
      },
      {
        question: "What UK and India size matches Women's US 9?",
        answer: "Women's US 9 converts to UK 6.5 and India 6.5 (round up to UK/India 7 in brands without half sizes).",
      },
    ],
    adjacentLinks: [
      { label: "Women's US 8 to EU (39)", href: '/shoe-size-converter/women-us-8-to-eu/', meta: 'Previous size' },
      { label: 'EU 40 to US Shoe Size', href: '/shoe-size-converter/eu-40-to-us/', meta: 'Reverse EU 40 check' },
      { label: 'Wide-Calf Boot Chart', href: '/plus-size-converter/wide-calf-boot-chart/', meta: 'Tall boot shafts' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },

  // ---- EU TO US SHOES (5) ----
  {
    path: '/shoe-size-converter/eu-40-to-us/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'eu',
    defaultTo: 'us',
    defaultValIndex: 2,
    h1: 'EU 40 Shoe Size to US (Men & Women), UK & CM',
    title: 'EU 40 to US Shoe Size – Men 7, Women 9 & 24.8–25.0 cm',
    description:
      'EU 40 shoe size equals Men US 7 (UK 6, 24.8 cm) or Women US 9 (UK 6.5, 25.0 cm). Compare Nike, Adidas, and Birkenstock EU 40 conversions instantly.',
    quickAnswer:
      "**EU 40** equals **Men's US 7 (UK 6, JP 25, 24.8 cm)** or **Women's US 9 (UK 6.5, JP 25.5, 25.0 cm)**. Because European sizing is unisex, verify whether the retailer displays men's or women's US labels before selecting your cart size.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'EU 40 to US', path: '/shoe-size-converter/eu-40-to-us/' },
    ],
    faqs: [
      {
        question: 'What is EU 40 in US men’s and women’s shoe sizes?',
        answer: 'EU 40 corresponds to Men’s US 7 and Women’s US 9 in standard athletic and casual conversion tables.',
      },
      {
        question: 'What UK and India size is EU 40?',
        answer: 'EU 40 maps to UK 6 / India 6 in men’s shoes and UK 6.5 / India 6.5 in women’s shoes.',
      },
      {
        question: 'What foot length matches EU 40?',
        answer: 'EU 40 fits feet measuring approximately 24.8 to 25.0 cm (9.76 to 9.84 inches) from heel to longest toe.',
      },
    ],
    adjacentLinks: [
      { label: "Women's US 9 to EU (40)", href: '/shoe-size-converter/women-us-9-to-eu/', meta: 'Same EU 40 size' },
      { label: 'EU 41 to US Shoe Size', href: '/shoe-size-converter/eu-41-to-us/', meta: 'Next size up' },
      { label: 'Birkenstock Size Chart', href: '/brand-size/birkenstock-size-chart/', meta: 'EU 40 fit guide' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/eu-41-to-us/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'eu',
    defaultTo: 'us',
    defaultValIndex: 4,
    h1: 'EU 41 Shoe Size to US (Men & Women), UK & CM',
    title: 'EU 41 to US Shoe Size – Men 8, Women 9.5 & 25.6 cm',
    description:
      'EU 41 shoe size equals Men US 8 (UK 7, 25.6 cm) or Women US 9.5 (UK 7, 25.5 cm). Instant UK, India, JP, and CM equivalents plus brand fit notes.',
    quickAnswer:
      "**EU 41** equals **Men's US 8 (UK 7, India 7, JP 26, 25.6 cm)** or **Women's US 9.5 (UK 7, JP 26, 25.5 cm)**. Both scales share the same **UK 7 / 25.5–25.6 cm** base—use the **26 cm JP** tag when shopping Japanese or Korean footwear.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'EU 41 to US', path: '/shoe-size-converter/eu-41-to-us/' },
    ],
    faqs: [
      {
        question: 'What is EU 41 in US men’s and women’s sizes?',
        answer: 'EU 41 equals Men’s US 8 and Women’s US 9.5 on standard international charts.',
      },
      {
        question: 'What UK and India size matches EU 41?',
        answer: 'EU 41 converts cleanly to UK 7 and India 7 across both men’s and women’s footwear lines.',
      },
      {
        question: 'Is EU 41 equal to 26 cm?',
        answer: 'The inner foot length is 25.6 cm (10.08 in), while JP/CM shoe box labels usually round up to 26 cm.',
      },
    ],
    adjacentLinks: [
      { label: 'EU 40 to US Shoe Size', href: '/shoe-size-converter/eu-40-to-us/', meta: 'Previous size' },
      { label: 'EU 42 to US Shoe Size', href: '/shoe-size-converter/eu-42-to-us/', meta: 'Next size up' },
      { label: "Men's US 8 to EU (41)", href: '/shoe-size-converter/men-us-8-to-eu/', meta: 'US → EU reverse' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/eu-42-to-us/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'eu',
    defaultTo: 'us',
    defaultValIndex: 5,
    h1: 'EU 42 Shoe Size to US (Men & Women), UK & CM',
    title: 'EU 42 to US Shoe Size – Men 8.5, Women 10.5 & 26 cm',
    description:
      'EU 42 shoe size equals Men US 8.5 (UK 7.5, 26.0 cm) or Women US 10.5 (UK 8, 26.3 cm). Compare EU 42 across Nike, Adidas, and Italian dress shoes.',
    quickAnswer:
      "**EU 42** equals **Men's US 8.5 (UK 7.5, India 7.5, JP 26.5, 26.0 cm)** or **Women's US 10.5 (UK 8, 26.3 cm)**. Note that Italian dress shoes marked **IT 42** run slightly longer than EU 42 sneakers—check heel-to-toe CM before buying online.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'EU 42 to US', path: '/shoe-size-converter/eu-42-to-us/' },
    ],
    faqs: [
      {
        question: 'Is EU 42 a Men’s US 8.5 or US 9?',
        answer: 'Standard conversion puts EU 42 at Men’s US 8.5 (26.0 cm). Some brands without EU 42.5 list US 9 as EU 42.',
      },
      {
        question: 'What is EU 42 in US women’s shoe sizes?',
        answer: 'EU 42 equals approximately Women’s US 10.5 (26.3 cm / UK 8).',
      },
      {
        question: 'What UK and India size corresponds to EU 42?',
        answer: 'EU 42 maps to UK 7.5 / India 7.5 in men’s lines (often rounded to UK 8 / India 8 in whole-size ranges).',
      },
    ],
    adjacentLinks: [
      { label: 'EU 41 to US Shoe Size', href: '/shoe-size-converter/eu-41-to-us/', meta: 'Previous size' },
      { label: 'EU 43 to US Shoe Size', href: '/shoe-size-converter/eu-43-to-us/', meta: 'Next size up' },
      { label: "Men's US 9 to EU (42.5)", href: '/shoe-size-converter/men-us-9-to-eu/', meta: 'Compare US 9' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/eu-43-to-us/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'eu',
    defaultTo: 'us',
    defaultValIndex: 7,
    h1: 'EU 43 Shoe Size to US (Men & Women), UK & CM',
    title: 'EU 43 to US Shoe Size – Men 9.5, Women 11 & 26.9 cm',
    description:
      'EU 43 shoe size equals Men US 9.5 (UK 8.5, 26.9 cm) or Women US 11 (UK 8.5, 26.7 cm). Instant conversion to UK, India, JP, and CM with brand fit notes.',
    quickAnswer:
      "**EU 43** equals **Men's US 9.5 (UK 8.5, India 8.5, JP 27.5, 26.9 cm)** or **Women's US 11 (UK 8.5, 26.7 cm)**. In brands that run small like Salomon or narrow Nike running shoes, EU 43 wearers often move up to **EU 44 (US 10)**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'EU 43 to US', path: '/shoe-size-converter/eu-43-to-us/' },
    ],
    faqs: [
      {
        question: 'What is EU 43 in US men’s and women’s shoe sizes?',
        answer: 'EU 43 converts to Men’s US 9.5 and Women’s US 11 on standard sizing tables.',
      },
      {
        question: 'What UK and India size is EU 43?',
        answer: 'EU 43 equals UK 8.5 / India 8.5 (frequently rounded to UK 9 in non-half-size brands).',
      },
      {
        question: 'How many centimeters is an EU 43 shoe?',
        answer: 'EU 43 fits a foot measuring 26.7 to 26.9 cm (10.51 to 10.59 inches) heel to toe.',
      },
    ],
    adjacentLinks: [
      { label: 'EU 42 to US Shoe Size', href: '/shoe-size-converter/eu-42-to-us/', meta: 'Previous size' },
      { label: 'EU 44 to US Shoe Size', href: '/shoe-size-converter/eu-44-to-us/', meta: 'Next size up' },
      { label: 'Asics to Nike Running', href: '/brand-size/asics-to-nike/', meta: 'Runner fit check' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },
  {
    path: '/shoe-size-converter/eu-44-to-us/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'eu',
    defaultTo: 'us',
    defaultValIndex: 8,
    h1: 'EU 44 Shoe Size to US (Men & Women), UK & CM',
    title: 'EU 44 to US Shoe Size – Men 10, Women 12 & 27.3 cm',
    description:
      'EU 44 shoe size equals Men US 10 (UK 9, 27.3 cm) or Women US 12 (UK 9.5, 27.6 cm). Convert EU 44 to UK, India, JP, and CM with Nike and Adidas tips.',
    quickAnswer:
      "**EU 44** equals **Men's US 10 (UK 9, India 9, JP 28, 27.3 cm)** or **Women's US 12 (UK 9.5, 27.6 cm)**. In wide-toe-box shoes like Birkenstock or Crocs, EU 44 gives a roomy fit; in sleek European boots, check if **EU 44.5** is offered.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'EU 44 to US', path: '/shoe-size-converter/eu-44-to-us/' },
    ],
    faqs: [
      {
        question: 'What is EU 44 in US men’s shoe size?',
        answer: 'EU 44 equals Men’s US 10 (UK 9 / India 9 / JP 28), corresponding to a 27.3 cm foot length.',
      },
      {
        question: 'What is EU 44 in US women’s shoe size?',
        answer: 'EU 44 converts to Women’s US 12 (27.6 cm / UK 9.5).',
      },
      {
        question: 'Is EU 44 the same as IT 44?',
        answer: 'No. Italian dress shoe sizing typically runs one size larger in feel, so EU 44 corresponds closer to IT 43.',
      },
    ],
    adjacentLinks: [
      { label: 'EU 43 to US Shoe Size', href: '/shoe-size-converter/eu-43-to-us/', meta: 'Previous size' },
      { label: "Men's US 10 to EU (44)", href: '/shoe-size-converter/men-us-10-to-eu/', meta: 'Reverse US check' },
      { label: "Men's US 11 to EU (45)", href: '/shoe-size-converter/men-us-11-to-eu/', meta: 'Next size up' },
    ],
    trendingLinks: SHOE_ADJACENT_FALLBACK,
  },

  // ---- BRA SISTER SIZES (7) ----
  {
    path: '/bra-size-converter/32c-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 9,
    h1: '32C Sister Sizes & International Bra Conversion Chart',
    title: '32C Sister Size – 30D & 34B Chart (EU 70C, UK 32C)',
    description:
      'The sister sizes for 32C are 30D (tighter band) and 34B (looser band). Convert 32C to EU 70C, FR 85C, UK 32C, AU 10C, and India 32C with bust guidance.',
    quickAnswer:
      "The exact **sister sizes for 32C** are **30D** (one band smaller, one cup larger) and **34B** (one band larger, one cup smaller). Internationally, **32C** converts to **UK 32C**, **India 32C**, **EU 70C**, **FR 85C**, **AU 10C**, and **JP D70** (~86 cm bust).",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '32C Sister Size', path: '/bra-size-converter/32c-sister-size/' },
    ],
    faqs: [
      {
        question: 'What are the sister sizes for a 32C bra?',
        answer: 'Sister sizes for 32C are 30D (snugger ribcage band, same cup volume) and 34B (looser band, same cup volume).',
      },
      {
        question: 'What is 32C in EU and French bra sizing?',
        answer: 'US/UK 32C equals EU 70C and French (FR) 85C, because France adds 15 cm to the European underbust band.',
      },
      {
        question: 'When should I pick 34B instead of 32C?',
        answer: 'Pick 34B if the 32C band digs into your ribs even on the loosest hook while the cups fit smoothly without gaping.',
      },
    ],
    adjacentLinks: [
      { label: '34B Sister Sizes', href: '/bra-size-converter/34b-sister-size/', meta: 'Larger band sister' },
      { label: '34C Sister Sizes', href: '/bra-size-converter/34c-sister-size/', meta: 'Next band up' },
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'Extended bands' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },
  {
    path: '/bra-size-converter/34b-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 15,
    h1: '34B Sister Sizes & International Bra Conversion Chart',
    title: '34B Sister Size – 32C & 36A Chart (EU 75B, UK 34B)',
    description:
      'The sister sizes for 34B are 32C (snugger band) and 36A (looser band). Convert 34B to EU 75B, FR 90B, UK 34B, AU 12B, and India 34B with exact fit tips.',
    quickAnswer:
      "The exact **sister sizes for 34B** are **32C** (tighter band, same cup volume) and **36A** (looser band, same cup volume). Globally, **34B** equals **UK 34B**, **India 34B**, **EU 75B**, **FR 90B**, **AU 12B**, and **JP C75** for roughly an **89 cm bust**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '34B Sister Size', path: '/bra-size-converter/34b-sister-size/' },
    ],
    faqs: [
      {
        question: 'Which sister size replaces a tight 34B band?',
        answer: 'Try 36A if the 34B band feels too snug and the cups already sit flush against your chest.',
      },
      {
        question: 'Which sister size fixes a riding-up 34B band?',
        answer: 'If the back band lifts up during the day, go down one band and up one cup to 32C for firmer support.',
      },
      {
        question: 'What is 34B in European and Indian sizes?',
        answer: 'US/UK 34B converts to EU 75B, FR 90B, AU 12B, and India 34B.',
      },
    ],
    adjacentLinks: [
      { label: '32C Sister Sizes', href: '/bra-size-converter/32c-sister-size/', meta: 'Tighter band sister' },
      { label: '34C Sister Sizes', href: '/bra-size-converter/34c-sister-size/', meta: 'Next cup up' },
      { label: 'Maternity Nursing Bra', href: '/maternity-size-converter/', meta: 'Trimester shifts' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },
  {
    path: '/bra-size-converter/34c-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 16,
    h1: '34C Sister Sizes & International Bra Conversion Chart',
    title: '34C Sister Size – 32D & 36B Chart (EU 75C, UK 34C)',
    description:
      'The sister sizes for 34C are 32D (smaller band) and 36B (larger band). Convert 34C to EU 75C, FR 90C, UK 34C, AU 12C, and India 34C with fit guidance.',
    quickAnswer:
      "The exact **sister sizes for 34C** are **32D** (one band down, one cup up) and **36B** (one band up, one cup down). Internationally, **34C** converts to **UK 34C**, **India 34C**, **EU 75C**, **FR 90C**, **AU 12C**, and **JP D75** (~91 cm bust).",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '34C Sister Size', path: '/bra-size-converter/34c-sister-size/' },
    ],
    faqs: [
      {
        question: 'What are the two sister sizes for 34C?',
        answer: '34C sister sizes are 32D (firmer ribcage hold) and 36B (extra ribcage ease). Both hold identical cup volume.',
      },
      {
        question: 'How do you convert 34C to European and French sizes?',
        answer: 'US/UK 34C equals EU 75C and FR 90C. Japanese sizing shifts one letter up to D75.',
      },
      {
        question: 'Is 36B bigger than 34C?',
        answer: 'No in cup volume—both hold the same cup volume, though the 36B band is roughly 2 inches (5 cm) wider around the ribcage.',
      },
    ],
    adjacentLinks: [
      { label: '34B Sister Sizes', href: '/bra-size-converter/34b-sister-size/', meta: 'Previous cup' },
      { label: '34D Sister Sizes', href: '/bra-size-converter/34d-sister-size/', meta: 'Next cup up' },
      { label: '36C Sister Sizes', href: '/bra-size-converter/36c-sister-size/', meta: 'Next band up' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },
  {
    path: '/bra-size-converter/34d-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 17,
    h1: '34D Sister Sizes & International Bra Conversion Chart',
    title: '34D Sister Size – 32DD & 36C Chart (EU 75D, UK 34D)',
    description:
      'The sister sizes for 34D are 32DD (tighter band) and 36C (looser band). Convert 34D to EU 75D, FR 90D, UK 34D, AU 12D, and India 34D with fit tips.',
    quickAnswer:
      "The exact **sister sizes for 34D** are **32DD (32E EU)** for a firmer band and **36C** for a roomier band. Globally, **34D** converts to **UK 34D**, **India 34D**, **EU 75D**, **FR 90D**, **AU 12D**, and **JP E75** (~93 cm bust).",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '34D Sister Size', path: '/bra-size-converter/34d-sister-size/' },
    ],
    faqs: [
      {
        question: 'What are the sister sizes for 34D?',
        answer: '34D sister sizes are 32DD (same volume, tighter band) and 36C (same volume, looser band).',
      },
      {
        question: 'What is 34D in European and French sizing?',
        answer: 'US/UK 34D converts to EU 75D and FR 90D. In Australia it maps to 12D.',
      },
      {
        question: 'Why does a 32DD sometimes fit better than a 34D?',
        answer: 'Because the bra band supplies ~80% of lift, sizing down to 32DD often improves support when a 34 band rides up.',
      },
    ],
    adjacentLinks: [
      { label: '34C Sister Sizes', href: '/bra-size-converter/34c-sister-size/', meta: 'Previous cup' },
      { label: '36C Sister Sizes', href: '/bra-size-converter/36c-sister-size/', meta: 'Looser sister size' },
      { label: '36D Sister Sizes', href: '/bra-size-converter/36d-sister-size/', meta: 'Next band up' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },
  {
    path: '/bra-size-converter/36c-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 23,
    h1: '36C Sister Sizes & International Bra Conversion Chart',
    title: '36C Sister Size – 34D & 38B Chart (EU 80C, UK 36C)',
    description:
      'The sister sizes for 36C are 34D (tighter band) and 38B (looser band). Convert 36C to EU 80C, FR 95C, UK 36C, AU 14C, and India 36C with bust measurements.',
    quickAnswer:
      "The exact **sister sizes for 36C** are **34D** (smaller band, same cup volume) and **38B** (larger band, same cup volume). Internationally, **36C** converts to **UK 36C**, **India 36C**, **EU 80C**, **FR 95C**, **AU 14C**, and **JP D80** (~96 cm bust).",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '36C Sister Size', path: '/bra-size-converter/36c-sister-size/' },
    ],
    faqs: [
      {
        question: 'What are the sister sizes for 36C?',
        answer: '36C sister sizes are 34D (firmer band) and 38B (roomier band), keeping cup volume unchanged.',
      },
      {
        question: 'What is 36C in EU, FR, and AU sizes?',
        answer: 'US/UK 36C maps to EU 80C, French 95C, and Australian 14C.',
      },
      {
        question: 'Can I go two bands away (e.g., 32DD or 40A)?',
        answer: 'Stick within one sister-size step when possible; jumping two bands changes cup shape and strap placement noticeably.',
      },
    ],
    adjacentLinks: [
      { label: '34D Sister Sizes', href: '/bra-size-converter/34d-sister-size/', meta: 'Tighter band sister' },
      { label: '36D Sister Sizes', href: '/bra-size-converter/36d-sister-size/', meta: 'Next cup up' },
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'Extended band guide' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },
  {
    path: '/bra-size-converter/36d-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 24,
    h1: '36D Sister Sizes & International Bra Conversion Chart',
    title: '36D Sister Size – 34DD & 38C Chart (EU 80D, UK 36D)',
    description:
      'The sister sizes for 36D are 34DD (snugger band) and 38C (looser band). Convert 36D to EU 80D, FR 95D, UK 36D, AU 14D, and India 36D with fit tips.',
    quickAnswer:
      "The exact **sister sizes for 36D** are **34DD (34E EU)** for firmer support and **38C** for extra band ease. Globally, **36D** converts to **UK 36D**, **India 36D**, **EU 80D**, **FR 95D**, **AU 14D**, and **JP E80** (~98 cm bust).",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '36D Sister Size', path: '/bra-size-converter/36d-sister-size/' },
    ],
    faqs: [
      {
        question: 'What are the sister sizes for 36D?',
        answer: '36D sister sizes are 34DD (tighter band, same volume) and 38C (looser band, same volume).',
      },
      {
        question: 'What is 36D in European and Indian sizes?',
        answer: 'US/UK 36D equals EU 80D, FR 95D, AU 14D, and India 36D.',
      },
      {
        question: 'Does a 36D bra equal 38C in bust circumference?',
        answer: 'Yes in cup volume, though the 38C band sits 2 inches wider around the underbust.',
      },
    ],
    adjacentLinks: [
      { label: '36C Sister Sizes', href: '/bra-size-converter/36c-sister-size/', meta: 'Previous cup' },
      { label: '38DD Sister Sizes', href: '/bra-size-converter/38dd-sister-size/', meta: 'Extended cup guide' },
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'Bands 38–54, D–K' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },
  {
    path: '/bra-size-converter/38dd-sister-size/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 32,
    h1: '38DD Sister Sizes & International Bra Conversion Chart',
    title: '38DD Sister Size – 36DDD & 40D Chart (EU 85E, UK 38DD)',
    description:
      'The sister sizes for 38DD are 36DDD/36E (tighter band) and 40D (looser band). Convert 38DD to EU 85E, FR 100E, UK 38DD, and India 38DD with fit tips.',
    quickAnswer:
      "The exact **sister sizes for 38DD (UK 38DD / EU 85E)** are **36DDD (UK 36E / EU 80F)** for firmer lift and **40D (EU 90D)** for a looser band. Internationally, **38DD** matches **FR 100E**, **AU 16DD**, **India 38DD**, and **JP F85** (~105 cm bust).",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
      { name: '38DD Sister Size', path: '/bra-size-converter/38dd-sister-size/' },
    ],
    faqs: [
      {
        question: 'What are the sister sizes for 38DD?',
        answer: '38DD sister sizes are US 36DDD (UK 36E) for a firmer band and 40D for a looser ribcage band.',
      },
      {
        question: 'Why does EU list 38DD as 85E?',
        answer: 'European sizing skips double letters after D (A, B, C, D, E, F), so US/UK DD maps directly to EU E.',
      },
      {
        question: 'Where can I convert bands 38–54 and cups D–K?',
        answer: 'Use our dedicated Plus Size Bra Chart (/plus-size-converter/plus-size-bra-chart/) for extended bands and cups.',
      },
    ],
    adjacentLinks: [
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'Extended cups D–K' },
      { label: '36D Sister Sizes', href: '/bra-size-converter/36d-sister-size/', meta: 'Smaller sister step' },
      { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/', meta: 'Plus apparel match' },
    ],
    trendingLinks: BRA_ADJACENT_FALLBACK,
  },

  // ---- RING SIZES (5) ----
  {
    path: '/ring-size-converter/us-6-to-mm/',
    pageType: 'converter',
    category: 'ring',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'cm',
    defaultValIndex: 4,
    h1: 'US Ring Size 6 in MM (Diameter & Circumference)',
    title: 'US Ring Size 6 to MM – 16.5 mm Diameter & 51.9 mm Circ',
    description:
      'US ring size 6 measures 16.5 mm inside diameter and 51.9 mm circumference. Equals UK L½, EU 52, JP 11, and India 12. Test fit with our screen ring sizer.',
    quickAnswer:
      "**US Ring Size 6** measures **16.5 mm inside diameter** and **51.9 mm (5.19 cm) inside circumference**. Internationally, US 6 equals **UK/AU L½**, **EU/FR 52**, **IT 12**, **JP 11**, **CN 12**, and **India 12**—one of the most common engagement ring sizes.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Ring Size Converter', path: '/ring-size-converter/' },
      { name: 'US 6 to MM', path: '/ring-size-converter/us-6-to-mm/' },
    ],
    faqs: [
      {
        question: 'How many millimeters is a US ring size 6?',
        answer: 'A US ring size 6 has a 16.5 mm inside diameter and a 51.9 mm (2.04 inch) inside circumference.',
      },
      {
        question: 'What is US 6 in UK, EU, and India ring sizes?',
        answer: 'US 6 equals UK L½, EU 52, and India 12.',
      },
      {
        question: 'Should I size up for wide wedding bands?',
        answer: 'Yes. Bands wider than 6 mm fit tighter across the knuckle, so many jewelers recommend US 6.5 (16.9 mm diameter).',
      },
    ],
    adjacentLinks: [
      { label: 'US 7 to MM (17.3 mm)', href: '/ring-size-converter/us-7-to-mm/', meta: 'Next size up' },
      { label: 'Calibrated Ring Sizer', href: '/printable-sizers/ring-sizer/', meta: 'Test circle on screen' },
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'All sizes US 4–13' },
    ],
    trendingLinks: RING_ADJACENT_FALLBACK,
  },
  {
    path: '/ring-size-converter/us-7-to-mm/',
    pageType: 'converter',
    category: 'ring',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'cm',
    defaultValIndex: 6,
    h1: 'US Ring Size 7 in MM (Diameter & Circumference)',
    title: 'US Ring Size 7 to MM – 17.3 mm Diameter & 54.4 mm Circ',
    description:
      'US ring size 7 measures 17.3 mm inside diameter and 54.4 mm circumference. Equals UK N½, EU 54.5, JP 14, and India 14. Check fit on our calibrated sizer.',
    quickAnswer:
      "**US Ring Size 7** measures **17.3 mm inside diameter** and **54.4 mm (5.44 cm) inside circumference**. Internationally, US 7 corresponds to **UK/AU N½**, **EU/FR 54.5**, **IT 14.5**, **JP 14**, **CN 14.5**, and **India 14**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Ring Size Converter', path: '/ring-size-converter/' },
      { name: 'US 7 to MM', path: '/ring-size-converter/us-7-to-mm/' },
    ],
    faqs: [
      {
        question: 'What is the diameter of a US size 7 ring in mm?',
        answer: 'A US size 7 ring has an inside diameter of 17.3 mm and an inside circumference of 54.4 mm (2.14 inches).',
      },
      {
        question: 'What is US 7 in EU, UK, and India sizes?',
        answer: 'US 7 converts to EU 54.5 (ISO 54), UK N½, and India 14.',
      },
      {
        question: 'How do I verify my ring size at home?',
        answer: 'Use our calibrated 85.6 mm credit-card screen ring sizer at /printable-sizers/ring-sizer/ to match an existing ring.',
      },
    ],
    adjacentLinks: [
      { label: 'US 7 to India (14)', href: '/ring-size-converter/us-7-to-india/', meta: 'Indian jewelry chart' },
      { label: 'US 6 to MM (16.5 mm)', href: '/ring-size-converter/us-6-to-mm/', meta: 'Previous size' },
      { label: 'US 8 to MM (18.1 mm)', href: '/ring-size-converter/us-8-to-mm/', meta: 'Next size up' },
    ],
    trendingLinks: RING_ADJACENT_FALLBACK,
  },
  {
    path: '/ring-size-converter/us-8-to-mm/',
    pageType: 'converter',
    category: 'ring',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'cm',
    defaultValIndex: 8,
    h1: 'US Ring Size 8 in MM (Diameter & Circumference)',
    title: 'US Ring Size 8 to MM – 18.1 mm Diameter & 57.0 mm Circ',
    description:
      'US ring size 8 measures 18.1 mm inside diameter and 57.0 mm circumference. Equals UK P½, EU 57, JP 16, and India 17. Verify fit on our screen ring sizer.',
    quickAnswer:
      "**US Ring Size 8** measures **18.1 mm inside diameter** and **57.0 mm (5.70 cm) inside circumference**. Internationally, US 8 equals **UK/AU P½**, **EU/FR 57**, **IT 17**, **JP 16**, **CN 17**, and **India 17**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Ring Size Converter', path: '/ring-size-converter/' },
      { name: 'US 8 to MM', path: '/ring-size-converter/us-8-to-mm/' },
    ],
    faqs: [
      {
        question: 'How many millimeters is a US ring size 8?',
        answer: 'US ring size 8 has an inside diameter of 18.1 mm and an inside circumference of 57.0 mm (2.24 inches).',
      },
      {
        question: 'What is US 8 in European and Indian ring sizes?',
        answer: 'US 8 equals EU 57, UK P½, and India 17.',
      },
      {
        question: 'Is US 8 a common men’s or women’s size?',
        answer: 'US 8 fits both larger women’s ring fingers and slimmer men’s ring fingers depending on hand width.',
      },
    ],
    adjacentLinks: [
      { label: 'US 7 to MM (17.3 mm)', href: '/ring-size-converter/us-7-to-mm/', meta: 'Previous size' },
      { label: 'US 9 to MM (18.9 mm)', href: '/ring-size-converter/us-9-to-mm/', meta: 'Next size up' },
      { label: 'Calibrated Ring Sizer', href: '/printable-sizers/ring-sizer/', meta: 'Print or screen test' },
    ],
    trendingLinks: RING_ADJACENT_FALLBACK,
  },
  {
    path: '/ring-size-converter/us-9-to-mm/',
    pageType: 'converter',
    category: 'ring',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'cm',
    defaultValIndex: 10,
    h1: 'US Ring Size 9 in MM (Diameter & Circumference)',
    title: 'US Ring Size 9 to MM – 18.9 mm Diameter & 59.5 mm Circ',
    description:
      'US ring size 9 measures 18.9 mm inside diameter and 59.5 mm circumference. Equals UK R½, EU 59.5, JP 18, and India 19. Check fit with our screen ring sizer.',
    quickAnswer:
      "**US Ring Size 9** measures **18.9 mm inside diameter** and **59.5 mm (5.95 cm) inside circumference**. Internationally, US 9 maps to **UK/AU R½**, **EU/FR 59.5**, **IT 19.5**, **JP 18**, **CN 19**, and **India 19**.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Ring Size Converter', path: '/ring-size-converter/' },
      { name: 'US 9 to MM', path: '/ring-size-converter/us-9-to-mm/' },
    ],
    faqs: [
      {
        question: 'What is US ring size 9 in millimeters?',
        answer: 'US size 9 measures 18.9 mm across (inside diameter) and 59.5 mm around (inside circumference).',
      },
      {
        question: 'What is US 9 in UK, EU, and India ring sizes?',
        answer: 'US 9 corresponds to UK R½, EU 59.5, and India 19.',
      },
      {
        question: 'When should I choose comfort-fit over flat-interior bands?',
        answer: 'Comfort-fit rings slide more smoothly over knuckles and can feel slightly roomier—measure at the end of the day when fingers are warmest.',
      },
    ],
    adjacentLinks: [
      { label: 'US 8 to MM (18.1 mm)', href: '/ring-size-converter/us-8-to-mm/', meta: 'Previous size' },
      { label: 'Calibrated Ring Sizer', href: '/printable-sizers/ring-sizer/', meta: 'Verify exact mm' },
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'Full US 4–13 chart' },
    ],
    trendingLinks: RING_ADJACENT_FALLBACK,
  },
  {
    path: '/ring-size-converter/us-7-to-india/',
    pageType: 'converter',
    category: 'ring',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'india',
    defaultValIndex: 6,
    h1: 'US Ring Size 7 to India Ring Size Chart (Size 14)',
    title: 'US 7 to India Ring Size – Indian 14, 17.3 mm & EU 54.5',
    description:
      'US ring size 7 equals India ring size 14 (17.3 mm inside diameter, 54.4 mm circumference). Also matches UK N½, EU 54.5, and JP 14 for gold jewelry.',
    quickAnswer:
      "**US Ring Size 7** converts directly to **India Ring Size 14** (matching **17.3 mm inside diameter** and **54.4 mm circumference**). It also equals **UK/AU N½**, **EU/FR 54.5**, **IT 14.5**, and **JP 14**—verify finger width before ordering gold or diamond bands.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Ring Size Converter', path: '/ring-size-converter/' },
      { name: 'US 7 to India', path: '/ring-size-converter/us-7-to-india/' },
    ],
    faqs: [
      {
        question: 'What is US ring size 7 in Indian jewelry stores?',
        answer: 'US ring size 7 equals Indian size 14 at Tanishq, CaratLane, Malabar Gold, and standard Indian jewelers.',
      },
      {
        question: 'Are Indian and Japanese ring sizes identical?',
        answer: 'They match closely on smaller sizes (US 4–7 both read 7–14), then diverge by 1–2 numbers above US 8.',
      },
      {
        question: 'How do I avoid sizing mistakes for wedding rings?',
        answer: 'Measure the exact inside diameter in millimeters (17.3 mm for US 7 / India 14) at room temperature using our screen ring sizer.',
      },
    ],
    adjacentLinks: [
      { label: 'US 7 to MM (17.3 mm)', href: '/ring-size-converter/us-7-to-mm/', meta: 'MM diameter guide' },
      { label: 'US 6 to MM (India 12)', href: '/ring-size-converter/us-6-to-mm/', meta: 'One size smaller' },
      { label: 'US 8 to MM (India 17)', href: '/ring-size-converter/us-8-to-mm/', meta: 'One size larger' },
    ],
    trendingLinks: RING_ADJACENT_FALLBACK,
  },
];
