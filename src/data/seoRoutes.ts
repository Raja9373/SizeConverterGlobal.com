import { EXACT_SIZE_ROUTES, TRENDING_EXACT_SIZE_LINKS } from './exactSizeRoutes';
import type { SeoRouteConfig } from './types';

export { EXACT_SIZE_ROUTES, TRENDING_EXACT_SIZE_LINKS };
export const SITE_ORIGIN = 'https://www.sizeconverterglobal.com';

export const TRENDING_GLOBAL_CONVERSIONS = [
  { label: "Men's US to UK Shoe Size", href: '/shoe-size-converter/us-to-uk/men/', meta: 'Footwear · Men' },
  { label: "Women's US to EU Shoe Size", href: '/shoe-size-converter/us-to-eu/women/', meta: 'Footwear · Women' },
  { label: 'Shoe Size Converter (All)', href: '/shoe-size-converter/', meta: 'Footwear · Men/Women/Kids' },
  { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'Apparel · US/UK/EU/JP' },
  { label: 'Bra Band & Cup Converter', href: '/bra-size-converter/', meta: 'Lingerie · Sister Sizes' },
  { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'Jewelry · ISO/US/UK/IN' },
  { label: 'Hat & Cap Size Chart', href: '/hat-size-converter/', meta: 'Headwear · CM/Inches' },
  { label: 'Glove Size Converter', href: '/glove-size-converter/', meta: 'Accessories · Palm CM' },
  { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Accessories · Waist/CM' },
  { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Brands · Sneakers' },
  { label: 'Nike to New Balance', href: '/brand-size/nike-to-new-balance/', meta: 'Brands · Wide Fit' },
  { label: 'Converse to Vans Size', href: '/brand-size/converse-to-vans/', meta: 'Brands · Skate/Canvas' },
  { label: 'Asics to Nike Running', href: '/brand-size/asics-to-nike/', meta: 'Brands · Runners' },
  { label: 'Crocs Size Chart', href: '/brand-size/crocs-size-chart/', meta: 'Brands · Clogs' },
  { label: 'Zara to H&M Fit Guide', href: '/brand-size/zara-to-hm/', meta: 'Brands · Fast Fashion' },
  { label: "Levi's to Uniqlo Chart", href: '/brand-size/levis-to-uniqlo/', meta: 'Brands · Denim/Basics' },
];

export const TRENDING_PLUS_SIZE_CONVERSIONS = [
  { label: 'Plus Size Converter Hub', href: '/plus-size-converter/', meta: '0X–6X · 12W–34W' },
  { label: 'Women Plus US to UK', href: '/plus-size-converter/women-us-to-uk/', meta: 'Curves · UK 14–36' },
  { label: 'Women Plus US to EU', href: '/plus-size-converter/women-us-to-eu/', meta: 'Curves · EU 42–64' },
  { label: 'Torrid Size Chart (00–6)', href: '/plus-size-converter/torrid-size-chart/', meta: 'Numeric ↔ US 10–30' },
  { label: 'Big & Tall Size Chart', href: '/plus-size-converter/big-and-tall-chart/', meta: '1XL–6XL · Suits 46–64' },
  { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/', meta: '2E / 4E / 6E Guide' },
  { label: 'Wide-Calf Boot Chart', href: '/plus-size-converter/wide-calf-boot-chart/', meta: '34–50+ cm Shafts' },
  { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'Bands 38–54 · D–K' },
];

export const TRENDING_KIDS_PRINTABLE_LINKS = [
  { label: 'Kids & Baby Converter', href: '/kids-size-converter/', meta: 'Clothes & Shoes' },
  { label: 'Baby Clothes Chart', href: '/kids-size-converter/baby-clothes-chart/', meta: 'Preemie–5T · kg/cm' },
  { label: 'Kids Shoe Size Chart', href: '/kids-size-converter/kids-shoe-size-chart/', meta: 'Crib 0C–Youth 7Y' },
  { label: 'Maternity Converter', href: '/maternity-size-converter/', meta: 'XS–4XL & Nursing Bra' },
  { label: 'Petite & Tall Chart', href: '/petite-tall-size-converter/', meta: '0P–18P · Inseams' },
  { label: 'Printable Sizers Hub', href: '/printable-sizers/', meta: 'Ring · Foot · Tape' },
  { label: 'Calibrated Ring Sizer', href: '/printable-sizers/ring-sizer/', meta: '85.6 mm Card Scale' },
  { label: 'Foot Measuring Chart', href: '/printable-sizers/foot-measuring-chart/', meta: 'A4 / US Letter PDF' },
];

const SHARED_TRENDING = TRENDING_GLOBAL_CONVERSIONS.slice(0, 6);

export const SEO_ROUTES: SeoRouteConfig[] = [
  {
    path: '/',
    pageType: 'hub',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 8,
    h1: 'Universal Shoe, Clothing & Brand Size Converter',
    title: 'Size Converter Global – Shoe, Clothing & Brand Charts',
    description:
      'Convert US, UK, EU, CM, JP, CN, AU, and IN shoe, clothing, bra, ring, hat, glove, and belt sizes instantly. Compare brands and save your family chart.',
    quickAnswer:
      'A standard **Men’s US 10** shoe equals **UK 9, EU 44, JP 28, and 27.3 cm** foot length. Select any category below—shoes, clothing, bra, ring, hat, glove, or belt—to convert instantly across twelve international sizing systems without reloading the page.',
    breadcrumb: [{ name: 'Home', path: '/' }],
    faqs: [
      {
        question: 'Which size measurement is most accurate across countries?',
        answer:
          'Direct body length in centimeters (CM) or inches is the most reliable cross-border standard because US, UK, and EU label scales shift between men, women, and individual brands.',
      },
      {
        question: 'How much do US and UK shoe sizes differ?',
        answer:
          'For men, UK shoe sizes are typically 1 full size smaller than US sizes (US 10 = UK 9). For women, UK sizes are usually 2 to 2.5 sizes smaller than US sizes depending on the brand.',
      },
      {
        question: 'Do my saved Family Size Vault entries leave my device?',
        answer:
          'No. Your Family Size Vault stores measurements strictly in your browser localStorage with zero accounts, logins, or external server uploads required.',
      },
    ],
    adjacentLinks: [
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'Men, Women, Kids' },
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'Tops, Dresses, Suits' },
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'ISO, US, UK, JP' },
      { label: 'Hat & Cap Size Chart', href: '/hat-size-converter/', meta: 'Head Circumference' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/shoe-size-converter/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 8,
    h1: 'International Shoe Size Converter (Men, Women & Kids)',
    title: 'Shoe Size Converter – US, UK, EU, CM & India Charts',
    description:
      'Convert men, women, kids, and toddler shoe sizes between US, UK, EU, CM, Inches, JP, CN, AU, IT, FR, and India with a live foot-length ruler slider.',
    quickAnswer:
      'A **Men’s US 10** converts to **EU 44, UK 9, and 27.3 cm**, while a **Women’s US 8** converts to **EU 39, UK 5.5, and 24.2 cm**. Always measure from heel to longest toe against a wall when switching between athletic and dress lasts.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
    ],
    faqs: [
      {
        question: 'Should I measure my feet in the morning or evening?',
        answer:
          'Measure in the late afternoon or evening when feet naturally expand by up to half a size from walking and standing throughout the day.',
      },
      {
        question: 'Why are CM and JP shoe sizes almost identical?',
        answer:
          'Japan (JP) uses Mondo Point sizing based directly on foot length in centimeters. A 27.0 cm foot corresponds directly to JP 27.',
      },
      {
        question: 'What if my left and right feet are different lengths?',
        answer:
          'Always buy shoes matching the longer foot and adjust volume with socks or a thin forefoot insole on the slightly smaller side.',
      },
    ],
    adjacentLinks: [
      { label: "Men's US to UK Shoes", href: '/shoe-size-converter/us-to-uk/men/', meta: 'Exact Offset Chart' },
      { label: "Women's US to EU Shoes", href: '/shoe-size-converter/us-to-eu/women/', meta: 'EU 35–44 Matrix' },
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Sneaker Fit Check' },
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Accessories' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/shoe-size-converter/us-to-uk/men/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 8,
    h1: "Men's US to UK Shoe Size Converter & Chart",
    title: "Men's US to UK Shoe Size Converter & Length Chart",
    description:
      "Convert men's US shoe sizes to UK, EU, CM, JP, and India sizes instantly. Compare Nike, Adidas, and New Balance fit notes with full length measurements.",
    quickAnswer:
      "For **men's footwear**, subtract **1 full size** from the US size to estimate the UK equivalent—for example, **US 10 equals UK 9**, **US 9 equals UK 8**, and **US 11 equals UK 10**. Always check the exact CM/JP tag inside your sneakers.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Men US to UK', path: '/shoe-size-converter/us-to-uk/men/' },
    ],
    faqs: [
      {
        question: "What is a men's US 10 in UK shoe size?",
        answer:
          "A standard men's US 10 equals UK 9, EU 44, and approximately 27.3 cm in foot length across most mainstream footwear brands.",
      },
      {
        question: 'Are Indian men shoe sizes the same as UK sizes?',
        answer:
          'Yes. Indian shoe sizing mirrors British (UK) sizing closely, meaning a UK 9 is almost universally sold as India 9.',
      },
      {
        question: 'Why does Adidas show a half-size difference from Nike?',
        answer:
          'Adidas maps US 10 to UK 9.5 on many athletic silhouettes, whereas Nike maps US 10 to UK 9. Compare the JP or CM number to stay consistent.',
      },
    ],
    adjacentLinks: [
      { label: "Women's US to EU Shoes", href: '/shoe-size-converter/us-to-eu/women/', meta: 'Women Footwear' },
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Brand Comparison' },
      { label: 'All Shoe Categories', href: '/shoe-size-converter/', meta: 'Men, Women, Kids' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/shoe-size-converter/us-to-eu/women/',
    pageType: 'converter',
    category: 'shoes',
    subCategory: 'women',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 6,
    h1: "Women's US to EU Shoe Size Converter & Chart",
    title: "Women's US to EU Shoe Size Converter & CM Length Chart",
    description:
      "Convert women's US shoe sizes to EU, UK, IT, FR, AU, JP, and CM instantly. Find accurate heel-to-toe lengths for boots, sandals, and running shoes.",
    quickAnswer:
      "A **Women’s US 8** converts to **EU 39, UK 5.5, and 24.2 cm**. Women’s **US 7** aligns with **EU 37.5**, while **US 9** aligns with **EU 40**. Italian shoe lasts can run a half size shorter than standard German or French EU charts.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Women US to EU', path: '/shoe-size-converter/us-to-eu/women/' },
    ],
    faqs: [
      {
        question: "What is a women's US 8 in EU shoe size?",
        answer:
          "A standard women's US 8 equals EU 39, UK 5.5, AU 6.5, and 24.2 cm foot length, though pointed-toe heels may require EU 39.5 or 40.",
      },
      {
        question: 'Are EU shoe sizes unisex?',
        answer:
          'Yes, European Paris Point sizing is measured directly off shoe last length regardless of gender, making EU numbers consistent across men and women.',
      },
      {
        question: 'How does AU women shoe sizing compare to US?',
        answer:
          'Australian women shoe sizes generally sit 1.5 sizes below US women sizing (for example, US 8 corresponds to AU 6.5).',
      },
    ],
    adjacentLinks: [
      { label: "Men's US to UK Shoes", href: '/shoe-size-converter/us-to-uk/men/', meta: 'Men Footwear' },
      { label: 'Bra Size Converter', href: '/bra-size-converter/', meta: 'Band + Cup' },
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'Dresses & Tops' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/clothing-size-converter/',
    pageType: 'converter',
    category: 'clothing',
    subCategory: 'tops',
    defaultFrom: 'intl',
    defaultTo: 'eu',
    defaultValIndex: 3,
    h1: 'International Clothing Size Converter (US, UK, EU, JP)',
    title: 'Clothing Size Converter – Tops, Dresses & Suit Charts',
    description:
      'Convert men and women clothing sizes across US, UK, EU, IT, FR, AU, JP, CN, IN, and XXS–5XL. Includes tops, dresses, waist jeans, and suit jackets.',
    quickAnswer:
      'A **Men’s International Medium (M)** corresponds to **US/UK 38–40, EU 48–50, and a 99 cm chest**. For **women’s dresses**, **US 8** converts to **UK 12, EU 40, and IT 44**. Use the live chest or waist slider below to match your exact tape measurement.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Clothing Size Converter', path: '/clothing-size-converter/' },
    ],
    faqs: [
      {
        question: 'Why are Italian women clothing sizes higher than EU sizes?',
        answer:
          'Italian apparel sizing runs roughly 4 points numerically higher than French/German EU labels—for instance, EU 38 corresponds to IT 42.',
      },
      {
        question: 'Do Asian clothing sizes run smaller than US sizes?',
        answer:
          'Yes. Domestic Japan (JP) and China (CN) labels typically run one full letter smaller than US equivalents, so a US Medium often equals Asia Large.',
      },
      {
        question: 'How should I measure my chest for shirts and jackets?',
        answer:
          'Wrap a flexible tape flat around the fullest part of your chest directly under the arms while exhaling normally, without pulling tightly.',
      },
    ],
    adjacentLinks: [
      { label: 'Zara to H&M Fit Guide', href: '/brand-size/zara-to-hm/', meta: 'Brand Sizing' },
      { label: "Levi's Waist & Jeans Chart", href: '/brand-size/levis-waist-chart/', meta: 'Denim Chart' },
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Waist Match' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/bra-size-converter/',
    pageType: 'converter',
    category: 'bra',
    subCategory: 'band-cup',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 16,
    h1: 'International Bra Size Converter (Band, Cup & Sisters)',
    title: 'Bra Size Converter – US, UK, EU, FR, AU & Cup Chart',
    description:
      'Convert bra band and cup sizes across US, UK, EU, FR, IT, AU, JP, CN, and India with instant sister-size matches and underbust CM measurements.',
    quickAnswer:
      'A **US 34C** bra equals **UK 34C, EU 75C, FR 90C, AU 12C, and JP D75**. Cup letters diverge noticeably above a D cup—US **DD/DDD** translate to **E/F** in EU charts. Use the underbust band slider below and view instant sister sizes.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Bra Size Converter', path: '/bra-size-converter/' },
    ],
    faqs: [
      {
        question: 'What is the difference between EU and FR bra band sizes?',
        answer:
          'French (FR) and Spanish bands add exactly 15 to the European (EU) band number. An EU 75 band always converts directly to FR 90.',
      },
      {
        question: 'What are sister sizes and when should I use them?',
        answer:
          'Sister sizes hold the same cup volume across neighboring bands. If a 34C band feels too tight, try going up a band and down a cup to 36B.',
      },
      {
        question: 'Why do Japanese bra cup labels look one letter larger?',
        answer:
          'Japanese sizing starts its cup-to-band differential slightly smaller than US/EU systems, so a US C cup typically fits like a Japanese D cup.',
      },
    ],
    adjacentLinks: [
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'Women Dresses' },
      { label: "Women's US to EU Shoes", href: '/shoe-size-converter/us-to-eu/women/', meta: 'EU Matrix' },
      { label: 'Zara to H&M Fit Guide', href: '/brand-size/zara-to-hm/', meta: 'Apparel Brands' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/ring-size-converter/',
    pageType: 'converter',
    category: 'ring',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 6,
    h1: 'International Ring Size Converter (US, UK, EU, JP, IN)',
    title: 'Ring Size Converter – US, UK, EU, JP, IN & MM Chart',
    description:
      'Convert ring sizes between US, UK/AU, EU/ISO circumference, Italy, Japan, China, India, CM, and inches using an interactive finger circumference slider.',
    quickAnswer:
      'A **US 7** ring equals **UK/AU N½, EU/ISO 54.5, Japan 14, India 14, and 5.44 cm** inside circumference. For wide wedding bands above 6 mm, consider choosing a half size up for easier movement over the knuckle.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Ring Size Converter', path: '/ring-size-converter/' },
    ],
    faqs: [
      {
        question: 'How do I measure ring size accurately at home?',
        answer:
          'Wrap a non-stretchy strip of paper snugly around the finger base, mark where it overlaps, measure length in millimeters, and match the ISO/EU circumference.',
      },
      {
        question: 'Do temperature and time of day change ring size?',
        answer:
          'Yes. Cold weather shrinks fingers slightly while heat, exercise, and salt intake cause mild swelling. Measure at room temperature late in the day.',
      },
      {
        question: 'Are UK and Australian ring sizes identical?',
        answer:
          'Yes. Both the United Kingdom and Australia use the exact same alphabetical A–Z ring sizing system including half sizes.',
      },
    ],
    adjacentLinks: [
      { label: 'Glove Size Converter', href: '/glove-size-converter/', meta: 'Hand Sizing' },
      { label: 'Hat Size Converter', href: '/hat-size-converter/', meta: 'Head Circumference' },
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Accessories' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/hat-size-converter/',
    pageType: 'converter',
    category: 'hat',
    subCategory: 'standard',
    defaultFrom: 'cm',
    defaultTo: 'us',
    defaultValIndex: 4,
    h1: 'Hat & Cap Size Converter (US, UK, EU, CM & Inches)',
    title: 'Hat Size Converter – Cap, Fitted & Head Size Chart',
    description:
      'Convert fitted hat and cap sizes across US, UK, EU, CM, Inches, and S–4XL letter sizes instantly using our live head circumference ruler slider.',
    quickAnswer:
      'A **57 cm** head circumference equals **22.4 inches, US 7⅛, UK 7, and Medium (M)**. Measure around the widest part of your head about 1 cm above the eyebrows and ears for an accurate fitted cap match.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Hat Size Converter', path: '/hat-size-converter/' },
    ],
    faqs: [
      {
        question: 'Where should the tape measure sit when sizing a hat?',
        answer:
          'Position the tape horizontally roughly 1 cm (3/8 inch) above your eyebrows and ears across the fullest curve at the back of your head.',
      },
      {
        question: 'What is the difference between US and UK fitted hat sizes?',
        answer:
          'UK fitted hat sizes sit exactly 1/8 inch below US fitted sizes—for example, US 7¼ converts directly to UK 7⅛ (58 cm).',
      },
      {
        question: 'What should I do if I am between two fitted cap sizes?',
        answer:
          'Choose the larger size for comfort and add a thin foam sizing strip inside the sweatband if you prefer a firmer hold.',
      },
    ],
    adjacentLinks: [
      { label: 'Glove Size Converter', href: '/glove-size-converter/', meta: 'Palm Sizing' },
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Waist Length' },
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'Circumference' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/glove-size-converter/',
    pageType: 'converter',
    category: 'glove',
    subCategory: 'standard',
    defaultFrom: 'intl',
    defaultTo: 'cm',
    defaultValIndex: 4,
    h1: 'Glove Size Converter (Palm CM, Inches & US/EU)',
    title: 'Glove Size Converter – Palm Measure & Hand Chart',
    description:
      'Convert winter, driving, leather, and work glove sizes using palm circumference in cm or inches across US, UK, EU, JP, CN, and International labels.',
    quickAnswer:
      'A **20.3 cm (8.0 inch)** dominant palm circumference corresponds to **Medium (M)** and numerical glove size **8** across US, UK, and European dress glove scales. Measure around the knuckles excluding the thumb for best accuracy.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glove Size Converter', path: '/glove-size-converter/' },
    ],
    faqs: [
      {
        question: 'Which hand should I measure for glove size?',
        answer:
          'Always measure your dominant hand (right if right-handed), which is typically slightly larger than the non-dominant hand.',
      },
      {
        question: 'Are numerical glove sizes the same as inches?',
        answer:
          'Yes. Traditional US, UK, and EU glove sizes (6 to 11) match your palm circumference measured directly in inches.',
      },
      {
        question: 'Should winter gloves be sized up?',
        answer:
          'If wearing insulated liners or between sizes, going up half a size traps a thin insulating air layer and keeps fingers warmer.',
      },
    ],
    adjacentLinks: [
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'Finger Sizing' },
      { label: 'Hat Size Converter', href: '/hat-size-converter/', meta: 'Headwear' },
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Waist Belt' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/belt-size-converter/',
    pageType: 'converter',
    category: 'belt',
    subCategory: 'standard',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 2,
    h1: 'Belt Size Converter (US Pant Waist to EU CM Chart)',
    title: 'Belt Size Converter – US Waist to EU CM Length Chart',
    description:
      'Convert belt lengths between US/UK inches, EU/IT centimeters, China, Japan, and S–4XL letter tags. Find the right belt notch for jeans or dress pants.',
    quickAnswer:
      'For **belt sizing**, order **2 inches larger than your pant waist size**—for example, a **W32 jeans waist** pairs with a **US 34 / EU 85 cm belt**. Belt sizes measure from the buckle fold to the center hole.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Belt Size Converter', path: '/belt-size-converter/' },
    ],
    faqs: [
      {
        question: 'Why do belt sizes sit 2 inches above my jeans size?',
        answer:
          'Pants sit around your body while belts wrap outside the waistband thickness plus shirt layers, requiring roughly 5 cm (2 inches) of extra reach.',
      },
      {
        question: 'What is an EU 90 belt in US size?',
        answer:
          'An EU/IT 90 cm belt corresponds to US/UK size 36, which best fits someone wearing size 34 waist trousers.',
      },
      {
        question: 'Which hole on a belt indicates the true size?',
        answer:
          'A properly fitted belt fastens comfortably on the middle (third) hole of a standard five-hole strap.',
      },
    ],
    adjacentLinks: [
      { label: "Levi's Waist & Jeans Chart", href: '/brand-size/levis-waist-chart/', meta: 'Denim Waist' },
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'Suits & Jeans' },
      { label: 'Hat Size Converter', href: '/hat-size-converter/', meta: 'Accessories' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/nike-to-adidas/',
    pageType: 'brand',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 8,
    defaultBrandFrom: 'nike',
    defaultBrandTo: 'adidas',
    h1: 'Nike to Adidas Shoe Size Converter & Fit Guide',
    title: 'Nike to Adidas Shoe Size Converter & Fit Comparison',
    description:
      'Convert Nike sneakers to Adidas sizes instantly with Fit Intelligence notes. Compare US, UK, EU, and CM lasts across Samba, Ultraboost, and Air Force 1.',
    quickAnswer:
      'If you wear **Nike US 10 (UK 9 / EU 44)**, most shoppers choose **Adidas US 9.5 or 10** depending on width. Nike toe boxes generally taper tighter than Adidas; always double-check the **JP/CM tag** (e.g., 27.5–28 cm) inside both shoes.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Nike to Adidas', path: '/brand-size/nike-to-adidas/' },
    ],
    faqs: [
      {
        question: 'Does Nike run smaller than Adidas?',
        answer:
          'Slightly. Many Nike running and retro models have a narrower forefoot taper, so wide-footed buyers often go up half a size compared to Adidas.',
      },
      {
        question: 'How do Nike and Adidas UK conversions differ?',
        answer:
          'On many models, Adidas labels US 10 as UK 9.5 while Nike labels US 10 as UK 9. Comparing the CM/JP measurement eliminates that discrepancy.',
      },
      {
        question: 'Should I size down in Adidas Samba or Gazelle?',
        answer:
          'Both fit close to true length, though narrow-footed wearers sometimes prefer a half size down if wearing very thin socks.',
      },
    ],
    adjacentLinks: [
      { label: "Men's US to UK Shoes", href: '/shoe-size-converter/us-to-uk/men/', meta: 'Offset Chart' },
      { label: 'Zara to H&M Fit Guide', href: '/brand-size/zara-to-hm/', meta: 'Apparel Brands' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'All Brands' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/zara-to-hm/',
    pageType: 'brand',
    category: 'clothing',
    subCategory: 'tops',
    defaultFrom: 'intl',
    defaultTo: 'eu',
    defaultValIndex: 3,
    defaultBrandFrom: 'zara',
    defaultBrandTo: 'hm',
    h1: 'Zara to H&M Size Converter & Fit Comparison',
    title: 'Zara to H&M Size Converter – Fit Comparison & Charts',
    description:
      'Compare Zara and H&M shirt, dress, and trouser sizing instantly. Check whether to size up or down with European chest, waist, and hip measurements.',
    quickAnswer:
      'Zara tailored pieces fit roughly **half to one full size trimmer** than H&M basics. If you wear a **Zara Large (EU 52)**, an **H&M Medium or slim Large** usually gives a comparable chest and shoulder fit.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Clothing Size Converter', path: '/clothing-size-converter/' },
      { name: 'Zara to H&M', path: '/brand-size/zara-to-hm/' },
    ],
    faqs: [
      {
        question: 'Why does Zara feel tighter than H&M in the same letter size?',
        answer:
          'Zara cuts garments on a slim European block with narrower shoulders and higher armholes, while H&M maintains looser international grading.',
      },
      {
        question: 'Do Zara oversized coats require sizing down?',
        answer:
          'Yes. Zara explicitly designs certain outerwear silhouettes to drape loosely; dropping one size gives a closer tailored shoulder line.',
      },
      {
        question: 'Is H&M Divided sizing different from regular H&M?',
        answer:
          'Yes. H&M Divided targets younger demographics with a slightly slimmer cut closer to Zara than H&M Modern Classic.',
      },
    ],
    adjacentLinks: [
      { label: "Levi's Waist & Jeans Chart", href: '/brand-size/levis-waist-chart/', meta: 'Denim Chart' },
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'All Apparel' },
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Sneakers' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/levis-waist-chart/',
    pageType: 'brand',
    category: 'clothing',
    subCategory: 'jeans',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    defaultBrandFrom: 'levis',
    defaultBrandTo: 'hm',
    h1: "Levi's Waist & Jeans Size Chart (W28–W42)",
    title: "Levi's Waist & Jeans Size Chart – US, EU & CM Guide",
    description:
      "Convert Levi's denim waist sizes W28 through W42 to EU, UK, IT, FR, JP, CM, and inches. Compare rigid 501 cotton fit versus stretch 511 and 512 jeans.",
    quickAnswer:
      "A **Levi's W32** measures roughly **81 cm (32 inches)** at the waistband and aligns with **EU 48 / FR 42 / International M**. Rigid 100% cotton **501 Original** jeans feel snug at first and stretch slightly with wear.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Clothing Size Converter', path: '/clothing-size-converter/' },
      { name: "Levi's Waist Chart", path: '/brand-size/levis-waist-chart/' },
    ],
    faqs: [
      {
        question: "Should I size up in Levi's 501 rigid denim?",
        answer:
          'If between waist sizes, pick the larger number for 100% cotton non-stretch 501s because rigid denim has minimal give before softening.',
      },
      {
        question: "What is a Levi's W34 in European trouser sizing?",
        answer:
          "A Levi's W34 matches approximately EU 50, IT 50, FR 44, and an 86.5 cm waist circumference.",
      },
      {
        question: 'How much do stretch Levi jeans expand?',
        answer:
          'Jeans containing 1% to 2% elastane stretch roughly half a waist size within a few hours of wear and usually fit true to your measured waist.',
      },
    ],
    adjacentLinks: [
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Pair a Belt' },
      { label: 'Zara to H&M Fit Guide', href: '/brand-size/zara-to-hm/', meta: 'Apparel Brands' },
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'All Apparel' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/nike-to-new-balance/',
    pageType: 'brand',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 8,
    defaultBrandFrom: 'nike',
    defaultBrandTo: 'new-balance',
    h1: 'Nike to New Balance Shoe Size Converter & Fit Guide',
    title: 'Nike to New Balance Size Converter & Width Fit Guide',
    description:
      'Convert Nike sneakers to New Balance sizes with width notes. Compare US, UK, EU, and CM lengths across Air Force 1, Pegasus, 990v6, 574, and 1080 models.',
    quickAnswer:
      'If you wear **Nike US 10**, most shoppers choose **New Balance US 9.5 or 10 (Standard D)** depending on toe room. New Balance offers a noticeably **wider forefoot** plus dedicated **2E and 4E** widths for relaxed everyday comfort.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Nike to New Balance', path: '/brand-size/nike-to-new-balance/' },
    ],
    faqs: [
      {
        question: 'Does New Balance run wider than Nike?',
        answer:
          'Yes. New Balance lasts provide noticeably more forefoot volume and true 2E/4E wide options compared to standard Nike sneakers.',
      },
      {
        question: 'Should I size down moving from Nike to New Balance 574?',
        answer:
          'Most buyers keep the same US size, or step down half a size only if they sized up in Nike strictly for narrow width.',
      },
      {
        question: 'What is New Balance US 10 in EU and CM?',
        answer:
          'New Balance men US 10 aligns with EU 44, UK 9.5, and 28.0 cm insole length (approximately 27.3–28 cm foot length).',
      },
    ],
    adjacentLinks: [
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Sneakers' },
      { label: 'Asics to Nike Running', href: '/brand-size/asics-to-nike/', meta: 'Running Shoes' },
      { label: "Men's US to UK Shoes", href: '/shoe-size-converter/us-to-uk/men/', meta: 'Footwear' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/converse-to-vans/',
    pageType: 'brand',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 6,
    defaultBrandFrom: 'converse',
    defaultBrandTo: 'vans',
    h1: 'Converse to Vans Shoe Size Converter & Fit Guide',
    title: 'Converse to Vans Size Converter & Classic Fit Chart',
    description:
      'Convert Converse Chuck Taylor sizes to Vans Old Skool, Authentic, and Slip-On sizes instantly. Compare US, UK, EU, and CM lengths with sizing tips.',
    quickAnswer:
      'Converse Chuck Taylors run roughly **half a size large** compared to Vans. If you wear **Converse US 9**, try **Vans US 9.5** for a comparable toe length—Vans skate collars add cushioning around the heel and ankle.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Converse to Vans', path: '/brand-size/converse-to-vans/' },
    ],
    faqs: [
      {
        question: 'Are Vans true to size compared to Converse?',
        answer:
          'Yes. Vans Old Skool and Era sneakers run true to standard US athletic sizing, whereas Chuck Taylor classics run about 0.5 size long.',
      },
      {
        question: 'Should I size up for Vans Slip-On shoes?',
        answer:
          'If you have high insteps or wide feet, consider adding +0.5 US size in Vans Classic Slip-Ons to relieve elastic collar pressure.',
      },
      {
        question: 'How does Converse Chuck 70 compare to regular All Stars?',
        answer:
          'Chuck 70s use thicker canvas and a slightly narrower toe box, though most wearers still buy the same half-size down as standard All Stars.',
      },
    ],
    adjacentLinks: [
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Sneakers' },
      { label: 'Crocs Size Chart', href: '/brand-size/crocs-size-chart/', meta: 'Casual Footwear' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'All Brands' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/levis-to-uniqlo/',
    pageType: 'brand',
    category: 'clothing',
    subCategory: 'jeans',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    defaultBrandFrom: 'levis',
    defaultBrandTo: 'uniqlo',
    h1: "Levi's to Uniqlo Size Converter (Jeans & Tops)",
    title: "Levi's to Uniqlo Size Converter & Global Fit Guide",
    description:
      "Convert Levi's denim and apparel sizes to Uniqlo US, EU, and Japan tags instantly. Check waist inches, chest CM, and Asia versus US sizing offsets.",
    quickAnswer:
      "A **Levi's W32** waist aligns with **Uniqlo US/EU Medium (31–32)** and **Uniqlo Japan Large (L)** when shopping in Asia. Domestic Japanese Uniqlo garments run one full letter smaller than US or European store tags.",
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Clothing Size Converter', path: '/clothing-size-converter/' },
      { name: "Levi's to Uniqlo", path: '/brand-size/levis-to-uniqlo/' },
    ],
    faqs: [
      {
        question: 'Why are Uniqlo Japan sizes smaller than Uniqlo US sizes?',
        answer:
          'Uniqlo Japan cuts for domestic proportions—usually one letter smaller than US/EU stock (Japan L roughly equals US Medium).',
      },
      {
        question: "How does Uniqlo waist sizing compare to Levi's 511?",
        answer:
          "Uniqlo selvedge and stretch denim match Levi's numeric waist tags closely once broken in, with slightly softer waistbands.",
      },
      {
        question: 'Which measurement matters most for Uniqlo outerwear?',
        answer:
          'Check chest circumference in centimeters (CM) and sleeve length, especially if ordering Asian regional imports.',
      },
    ],
    adjacentLinks: [
      { label: "Levi's Waist & Jeans Chart", href: '/brand-size/levis-waist-chart/', meta: 'Denim Chart' },
      { label: 'Zara to H&M Fit Guide', href: '/brand-size/zara-to-hm/', meta: 'Apparel Brands' },
      { label: 'Belt Size Converter', href: '/belt-size-converter/', meta: 'Waist Belt' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/crocs-size-chart/',
    pageType: 'brand',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 8,
    defaultBrandFrom: 'crocs',
    defaultBrandTo: 'nike',
    h1: 'Crocs Size Chart & Fit Guide (Men, Women & Kids)',
    title: 'Crocs Size Chart – Men, Women M/W, EU & CM Guide',
    description:
      'Decode dual Crocs M/W sizes across US, UK, EU, JP, and CM foot lengths. Find whether to size down or up in Classic Clogs, Echo, and LiteRide styles.',
    quickAnswer:
      'Crocs Classic Clogs use **whole US dual-gender tags** such as **M10 / W12 (EU 43–44 / 27.3 cm)**. Because Crocs builds a wide, roomy footbed, shoppers sitting at a **half size** usually **size down** for a snugger heel-strap fit.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Crocs Size Chart', path: '/brand-size/crocs-size-chart/' },
    ],
    faqs: [
      {
        question: 'Do Crocs run big or small for half sizes?',
        answer:
          'Crocs Classic Clogs run roomy. Most half-size shoppers step down to the nearest whole size unless wearing thick winter socks.',
      },
      {
        question: 'What does M8 / W10 mean on the bottom of Crocs?',
        answer:
          'M8 stands for Men US 8 and W10 stands for Women US 10—they share the exact same unisex molded length (approx. EU 41–42).',
      },
      {
        question: 'Are Birkenstock and Crocs EU sizes comparable?',
        answer:
          'Both offer wide forefoots and generous length, though Birkenstock footbed rims require slightly more heel-to-toe clearance.',
      },
    ],
    adjacentLinks: [
      { label: 'Birkenstock Size Chart', href: '/brand-size/birkenstock-size-chart/', meta: 'Footbeds' },
      { label: 'Converse to Vans Size', href: '/brand-size/converse-to-vans/', meta: 'Casual Shoes' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'All Brands' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/birkenstock-size-chart/',
    pageType: 'brand',
    category: 'shoes',
    subCategory: 'women',
    defaultFrom: 'eu',
    defaultTo: 'us',
    defaultValIndex: 6,
    defaultBrandFrom: 'birkenstock',
    defaultBrandTo: 'crocs',
    h1: 'Birkenstock Size Chart – EU to US, UK & Width Guide',
    title: 'Birkenstock Size Chart – EU to US & Width Fit Guide',
    description:
      'Convert Birkenstock EU sizes (35–46) to US Men, US Women, UK, and CM insole lengths. Learn when to pick Regular versus Narrow footbed widths.',
    quickAnswer:
      'Birkenstock **EU 39** equals **Women’s US 8–8.5 / Men’s US 6–6.5 (250 mm)**. Allow **5 mm behind the heel** and **10 mm ahead of the toes** inside the cork rim; choose the **filled footprint icon** for Narrow or outline for Regular.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Birkenstock Size Chart', path: '/brand-size/birkenstock-size-chart/' },
    ],
    faqs: [
      {
        question: 'What is the difference between solid and outlined Birkenstock icons?',
        answer:
          'The solid filled footprint represents Narrow/Medium width, while the hollow outline icon represents Regular/Wide width.',
      },
      {
        question: 'Should toes touch the front rim of Birkenstocks?',
        answer:
          'No. Proper Birkenstock fit leaves roughly 5 mm space at the heel and 10 mm in front of the toes so the arch contour aligns cleanly.',
      },
      {
        question: 'Do Birkenstock Boston clogs fit like Arizona sandals?',
        answer:
          'Most buyers wear the identical EU size in both models, though thick socks with Boston clogs sometimes favor the Regular width.',
      },
    ],
    adjacentLinks: [
      { label: 'Crocs Size Chart', href: '/brand-size/crocs-size-chart/', meta: 'Casual Footwear' },
      { label: "Women's US to EU Shoes", href: '/shoe-size-converter/us-to-eu/women/', meta: 'EU Matrix' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'All Brands' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/brand-size/asics-to-nike/',
    pageType: 'brand',
    category: 'shoes',
    subCategory: 'men',
    defaultFrom: 'us',
    defaultTo: 'jp',
    defaultValIndex: 8,
    defaultBrandFrom: 'asics',
    defaultBrandTo: 'nike',
    h1: 'Asics to Nike Shoe Size Converter & Runner Fit Guide',
    title: 'Asics to Nike Size Converter & Running Fit Chart',
    description:
      'Convert Asics Gel-Kayano, Nimbus, and SportStyle sizes to Nike Pegasus and Vomero instantly. Compare JP/CM, US, UK, and EU running shoe fits.',
    quickAnswer:
      'Asics and Nike both run slightly snug across the midfoot. If you wear **Asics US 10 (JP 28.0 cm)**, **Nike US 10** is the closest length match; runners training for long distances often add **+0.5 US** for toe swelling.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Shoe Size Converter', path: '/shoe-size-converter/' },
      { name: 'Asics to Nike', path: '/brand-size/asics-to-nike/' },
    ],
    faqs: [
      {
        question: 'Are Asics smaller than Nike?',
        answer:
          'Both fit slightly snug compared to New Balance or Brooks. Checking the exact JP/CM number inside the tongue keeps the two aligned.',
      },
      {
        question: 'Does Asics offer wider options than Nike?',
        answer:
          'Yes. Flagship Asics trainers like Gel-Kayano and Gel-Nimbus routinely stock both Wide (2E) and Extra Wide (4E) editions.',
      },
      {
        question: 'How much thumb room should running shoes have?',
        answer:
          'Aim for roughly one thumb width (1–1.5 cm) between your longest toe and the shoe tip to prevent black toenails on descents.',
      },
    ],
    adjacentLinks: [
      { label: 'Nike to New Balance', href: '/brand-size/nike-to-new-balance/', meta: 'Wide Fit' },
      { label: 'Nike to Adidas Matcher', href: '/brand-size/nike-to-adidas/', meta: 'Sneakers' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'All Brands' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  // Plus Size, Big & Tall, and Wide-Fit Routes
  {
    path: '/plus-size-converter/',
    pageType: 'hub',
    category: 'plus-size',
    subCategory: 'women-dresses',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 4,
    h1: 'Plus Size, Big & Tall & Wide-Fit Size Converter',
    title: 'Plus Size Converter – US, UK, EU, AU, Torrid & India',
    description:
      'Convert women plus sizes (0X–6X, 12W–34W), men Big & Tall, extended bras, wide-fit shoes, and wide-calf boots across US, UK, EU, AU, and India charts.',
    quickAnswer:
      'A standard **US Plus 20W (2X)** converts to **UK 22–24, EU 50–52, AU 22–24, Torrid Size 2, and India 4XL / 48"**, anchored to a **122 cm (48") bust** and **130 cm (51") hip**. Switch tabs below for dresses, jeans, Big & Tall, plus bras, wide shoes, or wide-calf boots.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
    ],
    faqs: [
      {
        question: 'How do US Plus sizes convert to UK and EU curve sizes?',
        answer:
          'US plus sizes generally sit 2 to 4 numbers below UK tags and about 30 to 32 numbers below EU tags. For example, US 18W–20W (2X) aligns closely with UK 22–24 and EU 50–52.',
      },
      {
        question: 'Is a US 1X the same as XL?',
        answer:
          'No. Plus-size 1X (16W–18W) is cut with more bust, waist, and hip ease than straight-size XL (14–16), giving noticeably roomier armhole and thigh proportions.',
      },
      {
        question: 'Which body measurement should I prioritize when buying plus-size clothing?',
        answer:
          'Match your largest circumference first: bust for button-down tops and structured dresses, hips for non-stretch jeans, and waist for high-rise trousers and belts.',
      },
    ],
    adjacentLinks: [
      { label: 'Women Plus US to UK', href: '/plus-size-converter/women-us-to-uk/', meta: '12W–34W ↔ UK 14–36' },
      { label: 'Women Plus US to EU', href: '/plus-size-converter/women-us-to-eu/', meta: '0X–6X ↔ EU 42–64' },
      { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/', meta: 'Sizes 00–6' },
      { label: 'Big & Tall Chart', href: '/plus-size-converter/big-and-tall-chart/', meta: '1XL–6XL · Suits' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(2, 8),
  },
  {
    path: '/plus-size-converter/women-us-to-uk/',
    pageType: 'converter',
    category: 'plus-size',
    subCategory: 'women-dresses',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 4,
    h1: "Women's Plus Size US to UK Converter & Curve Chart",
    title: "Women's Plus Size US to UK Converter & Curve Chart",
    description:
      'Convert US plus sizes 12W–34W (0X–6X) to UK 14–36 curves with exact bust, waist, and hip measurements in cm and inches for dresses, tops, and denim.',
    quickAnswer:
      'To convert **US Plus to UK**, add **4 numeric sizes**: **US 16W (1X) = UK 20**, **US 20W (2X) = UK 24**, and **US 24W (3X) = UK 28**. Always cross-check bust and hip centimeters when switching between US brands like Torrid and UK retailers like ASOS Curve or M&S.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Women US to UK', path: '/plus-size-converter/women-us-to-uk/' },
    ],
    faqs: [
      {
        question: 'What is a US 2X in UK plus size?',
        answer:
          'A US 2X (typically 18W–20W) matches a UK 22–24 across most mainstream UK curve brands including ASOS Curve and Marks & Spencer.',
      },
      {
        question: 'Are UK and AU plus sizes the same?',
        answer:
          'Yes. UK and Australian (AU) women’s plus-size numbers map 1:1, so a UK 24 equals an AU 24 and roughly a US 20W.',
      },
      {
        question: 'Why does ASOS Curve sometimes feel smaller than US brands?',
        answer:
          'Many UK retailers draft woven garments with less stretch ease through the bust and upper arm than US retailers like Lane Bryant or Old Navy Plus.',
      },
    ],
    adjacentLinks: [
      { label: 'Women Plus US to EU', href: '/plus-size-converter/women-us-to-eu/', meta: 'EU 42–64' },
      { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/', meta: '00–6 Numeric' },
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'D–K Cups' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  {
    path: '/plus-size-converter/women-us-to-eu/',
    pageType: 'converter',
    category: 'plus-size',
    subCategory: 'women-tops',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    h1: "Women's Plus Size US to EU Converter & Sizing Chart",
    title: "Women's Plus Size US to EU Converter & Sizing Chart",
    description:
      "Convert US women's plus sizes 12W–34W (0X–6X) to EU 42–64, IT, FR, and AU sizes with bust, waist, and hip specs in centimeters and inches instantly.",
    quickAnswer:
      'A **US Plus 18W (1X–2X)** equals **EU 48–50**, **US 20W (2X)** equals **EU 50–52**, and **US 24W (3X)** equals **EU 54–56**. Italian (IT) tags usually read 4 numbers higher than EU, while French (FR) tags read 2 numbers higher than EU.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Women US to EU', path: '/plus-size-converter/women-us-to-eu/' },
    ],
    faqs: [
      {
        question: 'What is EU 52 in US plus size?',
        answer:
          'EU 52 corresponds to roughly US 20W (2X), UK 24, and a 122–125 cm bust / 104–107 cm waist measurement depending on garment ease.',
      },
      {
        question: 'How do Italian and French plus sizes differ from EU?',
        answer:
          'Add +2 to an EU tag for France (FR) and +4 for Italy (IT). Thus EU 50 converts to roughly FR 52 and IT 54.',
      },
      {
        question: 'Does H&M+ run true to EU sizing?',
        answer:
          'H&M+ runs slightly straighter through the hip than US-first curve brands, so shoppers with fuller hips often verify hip centimeters first.',
      },
    ],
    adjacentLinks: [
      { label: 'Women Plus US to UK', href: '/plus-size-converter/women-us-to-uk/', meta: 'UK 14–36' },
      { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/', meta: '00–6 Numeric' },
      { label: 'Plus Size Hub', href: '/plus-size-converter/', meta: 'All Scales' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  {
    path: '/plus-size-converter/torrid-size-chart/',
    pageType: 'brand',
    category: 'plus-size',
    subCategory: 'women-dresses',
    defaultFrom: 'torrid',
    defaultTo: 'us',
    defaultValIndex: 4,
    h1: 'Torrid Size Chart – Convert 00–6 to US, UK, EU & CM',
    title: 'Torrid Size Chart – Convert 00–6 to US, UK & EU Fit',
    description:
      'Instant Torrid size chart mapping numeric sizes 00 through 6 directly to US 10–30, UK 14–34, EU 42–62, AU, India, and bust, waist, and hip cm specs.',
    quickAnswer:
      'Torrid uses a unique **00 to 6** numeric scale: **00 = US 10 (M/L)**, **0 = US 12 (L)**, **1 = US 14–16 (1X)**, **2 = US 18–20 (2X)**, **3 = US 22–24 (3X)**, **4 = US 26 (4X)**, **5 = US 28 (5X)**, and **6 = US 30 (6X)**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Torrid Size Chart', path: '/plus-size-converter/torrid-size-chart/' },
    ],
    faqs: [
      {
        question: 'What size is a Torrid 2 in regular US numbers?',
        answer:
          'A Torrid Size 2 equals US 18–20 (2X), UK 22–24, and EU 50–52, fitting roughly a 122 cm (48") bust and 132 cm (52") hip.',
      },
      {
        question: 'Is Torrid 00 considered plus size?',
        answer:
          'Torrid 00 maps to a US 10 (Medium/Large) with curvier hip and bust proportions than standard straight-size Misses 10.',
      },
      {
        question: 'How does Torrid compare to Lane Bryant sizing?',
        answer:
          'Lane Bryant runs slightly more relaxed in knitwear; many shoppers wear Torrid 2 in dresses and either 18/20 or 16/18 at Lane Bryant.',
      },
    ],
    adjacentLinks: [
      { label: 'Women Plus US to UK', href: '/plus-size-converter/women-us-to-uk/', meta: 'UK 14–36' },
      { label: 'Women Plus US to EU', href: '/plus-size-converter/women-us-to-eu/', meta: 'EU 42–64' },
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'D–K Cups' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  {
    path: '/plus-size-converter/big-and-tall-chart/',
    pageType: 'converter',
    category: 'big-tall',
    subCategory: 'big-shirts',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 1,
    h1: "Men's Big & Tall Size Chart – 1XL–6XL, Tall & Suits",
    title: "Men's Big & Tall Size Chart – 1XL–6XL, Tall & Suits",
    description:
      "Convert men's Big & Tall shirts (1XL–6XL, 2XB–6XB, LT–4XLT), suit jackets (46–64 US/EU), and jeans waists (38–60 inches) with chest and neck charts.",
    quickAnswer:
      'In **Men’s Big & Tall**, **Big (`1XL–6XL / 2XB–6XB`)** adds chest and midsection room at standard heights, while **Tall (`LT–4XLT`)** adds **+2" torso length and +1.5" sleeves** for men 6\'2" and taller. A **US 50 suit jacket** equals **EU 60**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Big & Tall Chart', path: '/plus-size-converter/big-and-tall-chart/' },
    ],
    faqs: [
      {
        question: 'What is the difference between 2XL and 2XB?',
        answer:
          'A 2XB ("Big") carries extra room through the chest, stomach, and armhole compared to standard retail 2XL, ideal for relaxed waist fit.',
      },
      {
        question: 'How tall do you need to be for XLT or 2XLT shirts?',
        answer:
          'Tall (T) cuts generally suit frames 6\'2" (188 cm) and taller, adding roughly 2 inches to hem length and 1.5 inches to sleeves.',
      },
      {
        question: 'How do US suit jacket numbers convert to EU?',
        answer:
          'Add +10 to the US/UK chest number to get the European suit size. For example, US 48 converts to EU 58 and US 54 converts to EU 64.',
      },
    ],
    adjacentLinks: [
      { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/', meta: '2E / 4E / 6E' },
      { label: "Levi's Waist Chart", href: '/brand-size/levis-waist-chart/', meta: 'Denim Fit' },
      { label: 'Plus Size Hub', href: '/plus-size-converter/', meta: 'All Scales' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  {
    path: '/plus-size-converter/wide-shoe-width-chart/',
    pageType: 'converter',
    category: 'plus-size',
    subCategory: 'wide-shoe',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 4,
    h1: 'Wide-Fit Shoe Width Chart – 2E, 4E, 6E & CM Guide',
    title: 'Wide Shoe Width Chart – 2E, 4E, 6E & Foot Fit Guide',
    description:
      'Compare Narrow (2A/B), Standard (B/D), Wide (D/2E), Extra Wide (2E/4E), and XX-Wide (6E) shoe widths alongside US, UK, EU, and cm foot length sizes.',
    quickAnswer:
      'Standard retail width is **B (Women) / D (Men)**. Step up to **Wide (`D` Women / `2E` Men)** for roughly **+0.6 cm** extra forefoot room, **Extra Wide (`2E / 4E`)** for **+1.2 cm**, and **XX-Wide (`6E`)** for **+1.8 cm** across the ball of the foot.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Wide Shoe Width Chart', path: '/plus-size-converter/wide-shoe-width-chart/' },
    ],
    faqs: [
      {
        question: 'Is 2E wider than D in shoes?',
        answer:
          'Yes. For men, D is Standard/Medium while 2E (EE) is Wide and 4E is Extra Wide. For women, B is Medium, D is Wide, and 2E is Extra Wide.',
      },
      {
        question: 'Should I size up in length if I have wide feet?',
        answer:
          'No—sizing up in length leaves excess heel slip. Choose your true CM foot length paired with a Wide (2E) or Extra Wide (4E) last from New Balance or Brooks.',
      },
      {
        question: 'Which running brands stock true 4E and 6E widths?',
        answer:
          'New Balance, Brooks, Asics, and Skechers consistently produce genuine 2E, 4E, and select 6E trainers built on wider platforms.',
      },
    ],
    adjacentLinks: [
      { label: 'Wide-Calf Boot Chart', href: '/plus-size-converter/wide-calf-boot-chart/', meta: '34–50+ cm' },
      { label: 'Nike to New Balance', href: '/brand-size/nike-to-new-balance/', meta: 'Wide Fit Check' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'Length Chart' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  {
    path: '/plus-size-converter/wide-calf-boot-chart/',
    pageType: 'converter',
    category: 'plus-size',
    subCategory: 'wide-calf',
    defaultFrom: 'cm',
    defaultTo: 'us',
    defaultValIndex: 4,
    h1: 'Wide-Calf Boot Size Chart – Standard to Extra Wide',
    title: 'Wide-Calf Boot Size Chart – Standard to Extra Wide',
    description:
      'Measure your calf in cm or inches to match Standard (34–38 cm), Wide Calf (39–43 cm), and Extra Wide Calf (44–50+ cm) tall boot shafts with ease.',
    quickAnswer:
      'Measure the fullest part of your bare calf (or over jeans). **Standard Calf** boots fit **34–38 cm (13.4"–15.0")**, **Wide Calf (WC)** fits **39–43 cm (15.4"–16.9")**, and **Extra Wide Calf (XW)** fits **44–50+ cm (17.3"–19.7"+)** shaft circumferences.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Wide-Calf Boot Chart', path: '/plus-size-converter/wide-calf-boot-chart/' },
    ],
    faqs: [
      {
        question: 'Where should I measure my calf for tall boots?',
        answer:
          'Sit with feet flat on the floor and measure around the widest muscle point of each calf while wearing the socks or jeans you plan to tuck in.',
      },
      {
        question: 'What if my left and right calves differ in size?',
        answer:
          'Order the boot width tier that accommodates your larger calf and look for styles with concealed elastic goring panels for a tailored hold.',
      },
      {
        question: 'Do Wide Calf boots also have a Wide foot bed?',
        answer:
          'Not always. Some brands widen only the shaft while keeping a standard foot width—check for "WW / Wide Foot + Wide Calf" labels when you need both.',
      },
    ],
    adjacentLinks: [
      { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/', meta: '2E / 4E / 6E' },
      { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/', meta: 'Wide-Calf Boots' },
      { label: 'Plus Size Hub', href: '/plus-size-converter/', meta: 'All Scales' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  {
    path: '/plus-size-converter/plus-size-bra-chart/',
    pageType: 'converter',
    category: 'plus-size',
    subCategory: 'plus-bra',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 2,
    h1: 'Plus Size Bra Converter – Bands 38–54 & Cups D–K',
    title: 'Plus Size Bra Size Converter – Bands 38–54 & Cups D–K',
    description:
      'Convert extended plus-size bra bands (US/UK 38–54, EU 85–125, FR 100–140, AU 16–32) and cups D through K with an instant sister-size fit calculator.',
    quickAnswer:
      'Extended plus-size bands convert cleanly: **US/UK 42 = EU 95 = FR 110 = AU 20 = India 42**. Note that US and UK cup letters diverge after DD—for example, a **US 42DDD/F** matches a **UK 42E** and **EU 95F**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Plus Size Converter', path: '/plus-size-converter/' },
      { name: 'Plus Size Bra Chart', path: '/plus-size-converter/plus-size-bra-chart/' },
    ],
    faqs: [
      {
        question: 'Why do US and UK plus-size cup letters differ past DD?',
        answer:
          'UK sizing uses double letters (DD, E, F, FF, G, GG, H), whereas US brands progress singly (DD, DDD/F, G, H, I, J, K). A US H cup equals a UK FF cup.',
      },
      {
        question: 'How do sister sizes work in extended bands like 42–50?',
        answer:
          'Go down one band and up one cup (e.g., 44DDD → 42G) for a firmer band with identical cup volume, or up one band and down one cup (44DDD → 46DD) for comfort.',
      },
      {
        question: 'Where does most bra support come from in larger cups?',
        answer:
          'Roughly 80% of lift should come from a snug, level band resting parallel to the floor—not from over-tightened shoulder straps.',
      },
    ],
    adjacentLinks: [
      { label: 'Standard Bra Converter', href: '/bra-size-converter/', meta: 'Bands 30–46' },
      { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/', meta: 'Plus Fit' },
      { label: 'Plus Size Hub', href: '/plus-size-converter/', meta: 'All Scales' },
    ],
    trendingLinks: TRENDING_PLUS_SIZE_CONVERSIONS.slice(0, 6),
  },
  // Phase 3: Kids / Baby / Toddler, Maternity, Petite / Tall & Printable Sizers
  {
    path: '/kids-size-converter/',
    pageType: 'hub',
    category: 'kids',
    subCategory: 'baby-clothes',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    h1: 'Kids, Baby & Toddler Size Converter (Clothes & Shoes)',
    title: 'Kids, Baby & Toddler Size Converter – Clothes & Shoes',
    description:
      'Convert baby, toddler, and kids clothing (Preemie–16) and shoe sizes (0C–7Y) across US, UK, EU, JP, AU, CN, and India with height and weight charts.',
    quickAnswer:
      'European children’s clothing labels map directly to **body height in centimeters** (e.g., **6–12M = EU 74–80 cm**, **3T = EU 98 cm**, **Kids 8 = EU 128–134 cm**). For shoes, add **+0.5 to 1.0 cm** of toe growth room beyond bare foot length.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Kids Size Converter', path: '/kids-size-converter/' },
    ],
    faqs: [
      {
        question: 'Should I shop kids clothing by age or by height in centimeters?',
        answer:
          'Height in centimeters is far more accurate than age labels because children of the same age vary widely in torso length and weight.',
      },
      {
        question: 'How fast do toddler feet grow?',
        answer:
          'Between ages 1 and 3, toddler feet typically jump one half-size every 3 to 4 months, so re-measure bare foot length each season.',
      },
      {
        question: 'When does a child transition from C/Youth sizes to adult shoes?',
        answer:
          'Kids Big Kid size 7Y (25.4 cm) matches Men’s US 7 and Women’s US 8.5, where most athletic brands transition into adult lasts.',
      },
    ],
    adjacentLinks: [
      { label: 'Baby Clothes Chart', href: '/kids-size-converter/baby-clothes-chart/', meta: 'Preemie–5T' },
      { label: 'Kids Shoe Size Chart', href: '/kids-size-converter/kids-shoe-size-chart/', meta: '0C–7Y' },
      { label: 'Printable Foot Chart', href: '/printable-sizers/foot-measuring-chart/', meta: 'A4 / Letter' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(2, 8),
  },
  {
    path: '/kids-size-converter/baby-clothes-chart/',
    pageType: 'converter',
    category: 'kids',
    subCategory: 'baby-clothes',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 4,
    h1: 'Baby & Toddler Clothes Size Chart (Preemie to 5T)',
    title: 'Baby Clothes Size Chart – Newborn to 5T by Weight & CM',
    description:
      'Complete baby and toddler clothing chart mapping Preemie, 0–3M, 6–12M, 18–24M, and 2T–5T across US, UK, EU height cm, JP, AU, CN, and weight kg/lbs.',
    quickAnswer:
      'A **0–3M baby outfit** fits roughly **4.0–5.7 kg (9–12.5 lbs)** and **54–62 cm (EU 56–62)** height, while a **Toddler 2T** fits **13–14.5 kg (29–32 lbs)** and **EU 92 cm**. When between sizes, pick the taller size to accommodate diapers.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Kids Size Converter', path: '/kids-size-converter/' },
      { name: 'Baby Clothes Chart', path: '/kids-size-converter/baby-clothes-chart/' },
    ],
    faqs: [
      {
        question: 'What is the difference between 24M and 2T?',
        answer:
          '24M (18–24M) is cut wider at the seat for bulky diapers and slightly shorter in length, while 2T is slimmer and longer for newly potty-training toddlers.',
      },
      {
        question: 'What do EU baby clothing numbers like 62, 68, and 74 mean?',
        answer:
          'They correspond directly to the baby’s maximum height in centimeters—for example, EU 74 fits babies up to roughly 74 cm (29 inches) tall.',
      },
      {
        question: 'What is AU 0000 and 000 in US baby sizes?',
        answer:
          'Australian 0000 equals Newborn (50 cm), 000 equals 0–3M, 00 equals 3–6M, and size 0 equals 6–12M.',
      },
    ],
    adjacentLinks: [
      { label: 'Kids Shoe Size Chart', href: '/kids-size-converter/kids-shoe-size-chart/', meta: '0C–7Y' },
      { label: 'Kids & Baby Hub', href: '/kids-size-converter/', meta: 'All Ages' },
      { label: 'Maternity Converter', href: '/maternity-size-converter/', meta: 'Expecting Moms' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  {
    path: '/kids-size-converter/kids-shoe-size-chart/',
    pageType: 'converter',
    category: 'kids',
    subCategory: 'kids-shoes',
    defaultFrom: 'us',
    defaultTo: 'eu',
    defaultValIndex: 2,
    h1: 'Kids Shoe Size Chart – Crib, Toddler & Youth (0C–7Y)',
    title: 'Kids Shoe Size Chart – Crib, Toddler & Youth US to EU',
    description:
      'Convert baby crib (0–12M), toddler (1C–10C), little kid (10.5C–3Y), and big kid (3.5Y–7Y) shoe sizes across US, UK, EU, CM, JP, and growth room tips.',
    quickAnswer:
      'Kids US shoes progress from **Crib (0C–3C)** to **Toddler (4C–10C)**, **Little Kid (10.5C–3Y)**, and **Big Kid (3.5Y–7Y)**. A **12C Little Kid** equals **UK 11, EU 29.5, and 18.1 cm** foot length—always allow **+0.8–1.0 cm** extra toe room.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Kids Size Converter', path: '/kids-size-converter/' },
      { name: 'Kids Shoe Size Chart', path: '/kids-size-converter/kids-shoe-size-chart/' },
    ],
    faqs: [
      {
        question: 'How much growing room should kids shoes have?',
        answer:
          'Leave 0.5 cm for soft crib shoes and roughly 0.8 to 1.0 cm (about a thumb width) for toddlers and growing school-age walkers.',
      },
      {
        question: 'What does the C and Y mean on kids shoe boxes?',
        answer:
          'C stands for Child (infant/toddler through 13.5C) and Y stands for Youth (Big Kids 1Y through 7Y). After 13.5C, the next size up is 1Y.',
      },
      {
        question: 'Is a Big Kid 6Y the same as Women’s 7.5?',
        answer:
          'Yes. Subtract 1.5 from a Women’s US shoe size to find the matching Big Kid Youth (Y) size when feet are 22.9 cm to 25.4 cm long.',
      },
    ],
    adjacentLinks: [
      { label: 'Baby Clothes Chart', href: '/kids-size-converter/baby-clothes-chart/', meta: 'Preemie–5T' },
      { label: 'Printable Foot Chart', href: '/printable-sizers/foot-measuring-chart/', meta: 'A4 / Letter' },
      { label: 'Kids & Baby Hub', href: '/kids-size-converter/', meta: 'All Ages' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  {
    path: '/maternity-size-converter/',
    pageType: 'converter',
    category: 'maternity',
    subCategory: 'maternity-apparel',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 2,
    h1: 'Maternity Size Converter & Trimester Bra Shift Guide',
    title: 'Maternity Size Converter – Pre-Pregnancy to US, UK, EU',
    description:
      'Convert your pre-pregnancy size to maternity dresses, tops, and jeans (XS–4XL) across US, UK, EU, AU, and India plus trimester bra band shift guides.',
    quickAnswer:
      'Most maternity brands are engineered around your **pre-pregnancy size**: if you wore **US M (8–10)** before pregnancy, buy **Maternity M (UK 12–14, EU 40–42)**. Expect bra bands to expand **+1 to +2 sizes** and cups **+1 to +2 letters** by trimester 3.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Maternity Size Converter', path: '/maternity-size-converter/' },
    ],
    faqs: [
      {
        question: 'Should I size up when buying maternity clothes?',
        answer:
          'Generally no. Dedicated maternity garments already add extra front drape, elastic side ruching, and belly panels based on your pre-pregnancy size.',
      },
      {
        question: 'When should I buy nursing or maternity bras?',
        answer:
          'Wait until mid-second trimester for everyday maternity bras, and around weeks 35–38 for nursing bras—choosing a snug fit on the loosest hook.',
      },
      {
        question: 'Over-the-belly vs. under-the-belly maternity jeans—which is better?',
        answer:
          'Under-the-belly panels feel cooler in early trimesters and summer, while full over-the-belly bands add extra lower-back support in trimester 3.',
      },
    ],
    adjacentLinks: [
      { label: 'Baby Clothes Chart', href: '/kids-size-converter/baby-clothes-chart/', meta: 'Preemie–5T' },
      { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/', meta: 'D–K Cups' },
      { label: 'Printable Tape Strip', href: '/printable-sizers/', meta: 'Belly / Chest' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  {
    path: '/petite-tall-size-converter/',
    pageType: 'converter',
    category: 'petite-tall',
    subCategory: 'women-petite',
    defaultFrom: 'us',
    defaultTo: 'uk',
    defaultValIndex: 3,
    h1: "Women's Petite & Tall Size Converter & Inseam Chart",
    title: 'Petite & Tall Size Converter – 0P–18P & Inseam Chart',
    description:
      "Convert women's Petite (163 cm and under, 0P–18P) and Tall (175 cm and above) sizes across US, UK, and EU with Short, Regular, Long, Extra Long inseams.",
    quickAnswer:
      '**Petite (`0P–18P`)** serves frames **5\'4" (163 cm) and under** with **Short 27–28" inseams** and shorter torsos—not smaller waist widths. **Tall** serves frames **5\'9" (175 cm) and above** with **Long 33–34"** or **Extra Long 36"** inseams and **+1.5" sleeve length**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Petite & Tall Converter', path: '/petite-tall-size-converter/' },
    ],
    faqs: [
      {
        question: 'Does Petite mean narrower or skinnier than Regular sizes?',
        answer:
          'No. A US 8P has the same bust, waist, and hip girth as a Regular US 8—only the vertical proportions (rise, waist height, sleeves, and hem) are shorter.',
      },
      {
        question: 'What inseam length should I buy for Petite, Regular, or Tall?',
        answer:
          'Petite/Short averages 27–28" (69–71 cm), Regular averages 30–31" (76–79 cm), Long/Tall averages 33–34" (84–86 cm), and Extra Long reaches 36" (91 cm).',
      },
      {
        question: 'How do US Petite dress sizes convert to UK Petite?',
        answer:
          'Add +4 to the US Petite number to match UK Petite—for example, US 6P converts to UK 10P and EU 38P.',
      },
    ],
    adjacentLinks: [
      { label: 'Clothing Size Converter', href: '/clothing-size-converter/', meta: 'Regular Fit' },
      { label: 'Plus Size Converter', href: '/plus-size-converter/', meta: '0X–6X' },
      { label: 'Big & Tall Chart', href: '/plus-size-converter/big-and-tall-chart/', meta: 'Men LT–4XLT' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  {
    path: '/printable-sizers/',
    pageType: 'sizer',
    defaultSizerTab: 'ring',
    h1: 'Interactive Printable Ring, Foot & Tape Sizers',
    title: 'Printable Ring, Foot & Tape Sizers – 100% Scale Guides',
    description:
      'Free print-calibrated ring sizer (with 85.6 mm credit-card screen calibration), A4 foot length chart, and cut-and-tape waist, chest, and head rulers.',
    quickAnswer:
      'Measure accurately at home with zero special tools. Use the **85.60 mm credit-card calibration slider** to size rings **1:1 right on your screen**, or print the **A4 / US Letter foot guide and cut-and-tape cm/inch ruler strips** at exactly **100% scale**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Printable Sizers', path: '/printable-sizers/' },
    ],
    faqs: [
      {
        question: 'How do I make sure my printer outputs exact 100% scale?',
        answer:
          'In your browser print dialog, set Scale to "100%" or "Actual Size" and turn off "Fit to Page" or "Shrink to Fit". Check the 10 cm line with a ruler after printing.',
      },
      {
        question: 'Why does the ring sizer ask for a credit card?',
        answer:
          'Every standard bank/ID card follows ISO/IEC 7810 ID-1 width (85.60 mm), letting you calibrate any laptop, tablet, or phone screen to true physical scale.',
      },
      {
        question: 'Can I measure my head, waist, or calf with the paper tape strip?',
        answer:
          'Yes. Cut along the dashed lines and tape Strips A, B, and C end-to-end to build a continuous 0–150 cm (59 inch) flexible measuring tape.',
      },
    ],
    adjacentLinks: [
      { label: 'Calibrated Ring Sizer', href: '/printable-sizers/ring-sizer/', meta: 'US 3–13 / IN 1–28' },
      { label: 'Foot Measuring Chart', href: '/printable-sizers/foot-measuring-chart/', meta: 'A4 / Letter' },
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'Full Matrix' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  {
    path: '/printable-sizers/ring-sizer/',
    pageType: 'sizer',
    category: 'ring',
    defaultSizerTab: 'ring',
    h1: 'Printable & On-Screen Calibrated Ring Sizer (1:1)',
    title: 'Printable Ring Sizer – Credit Card Calibrated US/UK/EU',
    description:
      'Calibrate your screen with any 85.6 mm credit card to measure your ring 1:1 in US (3–13), UK (F–Z), EU (44–70), and India (1–28) sizes, or print A4.',
    quickAnswer:
      'Drag the calibration slider until a standard **85.60 mm credit card** matches the dashed box edge-to-edge. Then lay an existing ring directly over the circles below so the **inside metal edge** aligns cleanly with **US 3–13, UK F–Z, EU 44–70, or India 1–28**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Printable Sizers', path: '/printable-sizers/' },
      { name: 'Ring Sizer', path: '/printable-sizers/ring-sizer/' },
    ],
    faqs: [
      {
        question: 'Should I align the inside or outside edge of my ring with the circle?',
        answer:
          'Always align the inner circumference edge of your ring directly over the dark outline of the circle—band thickness does not affect finger size.',
      },
      {
        question: 'What if my ring sits between two circles?',
        answer:
          'Choose the slightly larger size, especially for wide bands (6 mm+) or if your fingers swell in warm weather.',
      },
      {
        question: 'Is this accurate on mobile phones and high-DPI laptops?',
        answer:
          'Yes—once calibrated against a physical 85.60 mm credit card, Retina/4K and mobile screen densities are automatically corrected.',
      },
    ],
    adjacentLinks: [
      { label: 'Ring Size Converter', href: '/ring-size-converter/', meta: 'ISO 8653 Table' },
      { label: 'Foot Measuring Chart', href: '/printable-sizers/foot-measuring-chart/', meta: 'A4 / Letter' },
      { label: 'Printable Sizers Hub', href: '/printable-sizers/', meta: 'All 3 Tools' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  {
    path: '/printable-sizers/foot-measuring-chart/',
    pageType: 'sizer',
    category: 'shoes',
    defaultSizerTab: 'foot',
    h1: 'Printable Foot Measuring Chart (A4 & US Letter CM)',
    title: 'Printable Foot Measuring Chart – A4 & Letter CM Ruler',
    description:
      'Print this free A4 and US Letter foot measuring chart at 100% scale with heel-line markers, cm/inch ticks, and instant Men, Women, and Kids shoe sizes.',
    quickAnswer:
      'Print this page at **100% scale (Actual Size)** on **A4 or US Letter paper**. Align the green **HEEL LINE (0 cm)** flat against a wall, stand barefoot with weight even, and mark your longest toe to read exact **cm, inches, Toddler, Women’s, and Men’s shoe sizes**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Printable Sizers', path: '/printable-sizers/' },
      { name: 'Foot Measuring Chart', path: '/printable-sizers/foot-measuring-chart/' },
    ],
    faqs: [
      {
        question: 'Should I stand up or sit down while measuring my foot?',
        answer:
          'Always stand upright with your full weight evenly distributed—feet lengthen by roughly 3 to 5 mm under standing load.',
      },
      {
        question: 'When is the best time of day to measure feet?',
        answer:
          'Measure in the late afternoon or evening when natural swelling peaks, ensuring your new shoes feel comfortable all day long.',
      },
      {
        question: 'How do I measure a squirmy toddler’s foot?',
        answer:
          'Place the printed heel line against a firm wall while your toddler stands briefly, then mark both feet right at the longest toe and buy for the longer one.',
      },
    ],
    adjacentLinks: [
      { label: 'Kids Shoe Size Chart', href: '/kids-size-converter/kids-shoe-size-chart/', meta: '0C–7Y' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'Men/Women/Kids' },
      { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/', meta: '2E / 4E / 6E' },
    ],
    trendingLinks: TRENDING_KIDS_PRINTABLE_LINKS.slice(0, 6),
  },
  // Trust & Legal Pages (no ads rendered)
  {
    path: '/about/',
    pageType: 'legal',
    isLegalPage: true,
    h1: 'About SizeConverterGlobal.com',
    title: 'About SizeConverterGlobal.com – Global Sizing Hub',
    description:
      'Learn how SizeConverterGlobal.com builds fast, zero-tracking, multilingual shoe, clothing, bra, ring, and brand-to-brand size conversion tools.',
    quickAnswer:
      '**SizeConverterGlobal.com** is an independent, client-side sizing utility helping shoppers convert apparel, footwear, jewelry, plus-size, kids, and accessory measurements across **12+ regional standards**, **48 brand fit profiles**, and **40 languages** without user accounts, paywalls, or server-side tracking profiles.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about/' },
    ],
    faqs: [
      {
        question: 'Is SizeConverterGlobal.com free to use?',
        answer:
          'Yes. Every converter, ruler slider, brand comparison tool, and printable Family Size Vault feature is completely free with no registration required.',
      },
      {
        question: 'Can e-commerce stores embed the converter widget?',
        answer:
          'Yes. Append ?embed=true to any converter route to render a lightweight, ad-free iframe widget suitable for Shopify stores and fashion blogs.',
      },
      {
        question: 'How often are brand fit tables reviewed?',
        answer:
          'Core regional ISO/Mondo standards remain stable, and brand fit guidance is audited periodically whenever major brands publish updated size blocks.',
      },
    ],
    adjacentLinks: [
      { label: 'Methodology', href: '/methodology/', meta: 'Data Standards' },
      { label: 'Privacy Policy', href: '/privacy-policy/', meta: 'Data Storage' },
      { label: 'Contact', href: '/contact/', meta: 'Feedback' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/methodology/',
    pageType: 'legal',
    isLegalPage: true,
    h1: 'Conversion Methodology & Fit Intelligence',
    title: 'Size Conversion Methodology & Brand Fit Standards',
    description:
      'How SizeConverterGlobal.com anchors US, UK, EU, JP, CN, AU, and India size charts to ISO centimeters and evaluates brand-to-brand fit offsets.',
    quickAnswer:
      'Every conversion on **SizeConverterGlobal.com** anchors to physical **metric measurements (centimeters and millimeters)**—including ISO/TS 19407 Mondo Point foot length, ISO 8653 ring circumference, and garment chest, bust, waist, and hip tape specifications—before mapping directly to regional label scales.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Methodology', path: '/methodology/' },
    ],
    faqs: [
      {
        question: 'Why anchor tables to centimeters instead of US sizes?',
        answer:
          'US label numbers shift differently between men, women, and children. Centimeters represent a universal physical length immune to marketing vanity sizing.',
      },
      {
        question: 'How are brand fit offsets determined?',
        answer:
          'Brand offsets reflect published last/garment dimensions and consistent fit guidance patterns across flagship lines such as Nike, Adidas, Zara, and Levi’s.',
      },
      {
        question: 'Why might two calculators disagree by half a size?',
        answer:
          'European Paris Point increments (6.67 mm) do not divide evenly into US/UK steps (8.47 mm), causing rounding differences of up to 0.5 size on transitional lengths.',
      },
    ],
    adjacentLinks: [
      { label: 'About Us', href: '/about/', meta: 'Platform Overview' },
      { label: 'Editorial Policy', href: '/editorial-policy/', meta: 'Review Process' },
      { label: 'Shoe Size Converter', href: '/shoe-size-converter/', meta: 'Try the Tool' },
      { label: 'Contact', href: '/contact/', meta: 'Report a Fit Note' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/editorial-policy/',
    pageType: 'legal',
    isLegalPage: true,
    h1: 'Editorial Policy, Review Process & Standards',
    title: 'Editorial Policy & Standards – SizeConverterGlobal',
    description:
      'Read SizeConverterGlobal editorial review rules, ISO/EN/ASTM sizing references, independence disclosure, corrections process, and verification cadence.',
    quickAnswer:
      '**SizeConverterGlobal.com** maintains metric-anchored sizing tables independently of retail sponsors. Our charts reference published **ISO/TS 19407**, **ISO 8653**, **EN 13402**, and **ASTM D5585 / D6240** measurement structures, with zero fabricated reviews, no paid brand offsets, and transparent update dates.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Editorial Policy', path: '/editorial-policy/' },
    ],
    faqs: [
      {
        question: 'Do brands pay to influence fit recommendations?',
        answer:
          'No. SizeConverterGlobal.com accepts zero paid placements inside sizing charts or brand fit offsets. Recommendations stay independent from display advertising.',
      },
      {
        question: 'Which international standards inform these charts?',
        answer:
          'Footwear follows ISO/TS 19407 Mondo Point conventions, rings follow ISO 8653 millimeter circumference, and garments reference EN 13402 and ASTM D5585 / D6240 structures.',
      },
      {
        question: 'How can readers submit a verified size correction?',
        answer:
          'Email hello@sizeconverterglobal.com with the brand, style line, tag size, and direct centimeter measurement so our editorial team can check and queue an update.',
      },
    ],
    adjacentLinks: [
      { label: 'Methodology', href: '/methodology/', meta: 'CM/MM Anchoring' },
      { label: 'About Us', href: '/about/', meta: 'Ownership & Mission' },
      { label: 'Contact', href: '/contact/', meta: 'Report a Discrepancy' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/privacy-policy/',
    pageType: 'legal',
    isLegalPage: true,
    h1: 'Privacy Policy',
    title: 'Privacy Policy – SizeConverterGlobal.com Data Usage',
    description:
      'Read how SizeConverterGlobal.com handles browser localStorage for your Family Size Vault, cookies, Google AdSense advertising, and user privacy.',
    quickAnswer:
      '**SizeConverterGlobal.com** does not collect personal user accounts, sell visitor data, or store Family Size Vault measurements on external servers. All saved family sizes, language banner choices, and dark/light theme preferences remain strictly inside your own browser **localStorage**.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy/' },
    ],
    faqs: [
      {
        question: 'Where is my Family Size Vault stored?',
        answer:
          'All saved profiles live exclusively in your browser localStorage. Clearing browser site data removes those entries immediately.',
      },
      {
        question: 'Does the site use advertising cookies?',
        answer:
          'Standard non-embed pages include Google AdSense placeholder slots (pub-9048615701580913). Ad delivery and consent follow applicable Google publisher policies.',
      },
      {
        question: 'Are embed widgets ad-free?',
        answer:
          'Yes. Loading any route with ?embed=true disables header navigation, footer links, and all advertising placements.',
      },
    ],
    adjacentLinks: [
      { label: 'Terms of Service', href: '/terms/', meta: 'Usage Terms' },
      { label: 'About Us', href: '/about/', meta: 'Overview' },
      { label: 'Contact', href: '/contact/', meta: 'Privacy Inquiries' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/terms/',
    pageType: 'legal',
    isLegalPage: true,
    h1: 'Terms of Service',
    title: 'Terms of Service – SizeConverterGlobal.com Guide',
    description:
      'Terms of use governing SizeConverterGlobal.com size conversion charts, brand fit intelligence guidance, and free embeddable e-commerce widgets.',
    quickAnswer:
      'Conversion charts and brand fit intelligence notes on **SizeConverterGlobal.com** are provided as general shopping guidance. Because manufacturers alter lasts and fabrics seasonally, confirm final dimensions with each retailer before purchasing.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms/' },
    ],
    faqs: [
      {
        question: 'May I embed the size converter on my blog or store?',
        answer:
          'Yes. You may embed any converter URL using the ?embed=true parameter provided the widget is not misrepresented as belonging to a third-party brand.',
      },
      {
        question: 'Are trademarks like Nike, Adidas, or Zara affiliated with this site?',
        answer:
          'No. Brand names appear strictly for factual size-comparison reference and belong exclusively to their respective trademark owners.',
      },
      {
        question: 'Can I rely solely on a chart for custom-tailored garments?',
        answer:
          'No. Always obtain exact tape measurements or consult a professional tailor for bespoke suits, bridal dresses, and fine jewelry.',
      },
    ],
    adjacentLinks: [
      { label: 'Privacy Policy', href: '/privacy-policy/', meta: 'Privacy' },
      { label: 'Methodology', href: '/methodology/', meta: 'Standards' },
      { label: 'Contact', href: '/contact/', meta: 'Legal Contact' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
  {
    path: '/contact/',
    pageType: 'legal',
    isLegalPage: true,
    h1: 'Contact SizeConverterGlobal.com',
    title: 'Contact SizeConverterGlobal.com – Fit Notes & Press',
    description:
      'Reach SizeConverterGlobal.com to report brand fit updates, suggest a new regional chart, request translation fixes, or ask about store embed widgets.',
    quickAnswer:
      'Have a verified brand sizing correction, language translation fix, press question, or e-commerce embed inquiry? Reach the **SizeConverterGlobal.com** editorial reference team directly using the form below or by emailing **hello@sizeconverterglobal.com** with the brand name and centimeter measurement.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
    faqs: [
      {
        question: 'How do I report a brand sizing discrepancy?',
        answer:
          'Include the brand name, exact product line, tagged US/EU/CM size, and your measured length so our editorial table check can verify it.',
      },
      {
        question: 'Do you accept suggestions for additional languages?',
        answer:
          'Yes. We support 40 languages out of the box and welcome terminology refinements from native speakers worldwide.',
      },
      {
        question: 'Can I request a custom chart embed?',
        answer:
          'Use the embed snippet button on any converter page with ?embed=true to customize category, gender, and default unit parameters immediately.',
      },
    ],
    adjacentLinks: [
      { label: 'About Us', href: '/about/', meta: 'Mission' },
      { label: 'Methodology', href: '/methodology/', meta: 'Standards' },
      { label: 'Privacy Policy', href: '/privacy-policy/', meta: 'Privacy' },
    ],
    trendingLinks: SHARED_TRENDING,
  },
];

export const ALL_SEO_ROUTES: SeoRouteConfig[] = [...SEO_ROUTES, ...EXACT_SIZE_ROUTES];

export function findRouteConfig(normalizedPath: string): SeoRouteConfig {
  const clean = normalizedPath.endsWith('/') ? normalizedPath : `${normalizedPath}/`;
  return (
    ALL_SEO_ROUTES.find((r) => r.path === clean) ??
    SEO_ROUTES[0]
  );
}
