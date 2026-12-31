import {
  TRENDING_EXACT_SIZE_LINKS,
  TRENDING_GLOBAL_CONVERSIONS,
  TRENDING_KIDS_PRINTABLE_LINKS,
  TRENDING_PLUS_SIZE_CONVERSIONS,
} from '../data/seoRoutes';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClass =
    'text-sm text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors cursor-pointer';

  const navLink = (label: string, path: string) => (
    <a
      key={path}
      href={path}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      className={linkClass}
    >
      {label}
    </a>
  );

  return (
    <footer className="no-print mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        {/* Trending Global Conversions (16 high-intent links) */}
        <div className="mb-8 border-b border-slate-200 pb-8 dark:border-slate-800">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Trending Global Conversions
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
            {TRENDING_GLOBAL_CONVERSIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="text-xs text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors truncate"
              >
                {item.label}
              </a>
            ))}
          </div>

          <h3 className="font-display mt-7 text-sm font-bold text-slate-900 dark:text-white">
            Trending Plus Size &amp; Wide-Fit Conversions
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
            {TRENDING_PLUS_SIZE_CONVERSIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="text-xs text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors truncate"
              >
                {item.label}
              </a>
            ))}
          </div>

          <h3 className="font-display mt-7 text-sm font-bold text-slate-900 dark:text-white">
            Kids, Maternity, Petite/Tall &amp; Printable Sizers
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
            {TRENDING_KIDS_PRINTABLE_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="text-xs text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors truncate"
              >
                {item.label}
              </a>
            ))}
          </div>

          <h3 className="font-display mt-7 text-sm font-bold text-slate-900 dark:text-white">
            Popular Exact-Size &amp; Sister-Size Lookups
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
            {TRENDING_EXACT_SIZE_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="text-xs text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors truncate"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              SizeConverter<span className="text-emerald-600 dark:text-emerald-400">Global</span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-xs">
              Static, privacy-first international sizing charts across 12+ regional scales, Plus
              Size &amp; Big &amp; Tall, 48 brand fit profiles, and 40 languages. No signup required.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white">Converters</h3>
            {navLink('Shoe Size Converter', '/shoe-size-converter/')}
            {navLink('Clothing Size Converter', '/clothing-size-converter/')}
            {navLink('Plus Size Converter', '/plus-size-converter/')}
            {navLink('Big & Tall Chart', '/plus-size-converter/big-and-tall-chart/')}
            {navLink('Bra Size Converter', '/bra-size-converter/')}
            {navLink('Ring Size Converter', '/ring-size-converter/')}
            {navLink('Hat & Cap Sizes', '/hat-size-converter/')}
            {navLink('Glove Sizes', '/glove-size-converter/')}
            {navLink('Belt Size Converter', '/belt-size-converter/')}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white">Brand Matchers</h3>
            {navLink('Nike to Adidas', '/brand-size/nike-to-adidas/')}
            {navLink('Nike to New Balance', '/brand-size/nike-to-new-balance/')}
            {navLink('Converse to Vans', '/brand-size/converse-to-vans/')}
            {navLink('Asics to Nike', '/brand-size/asics-to-nike/')}
            {navLink('Crocs Size Chart', '/brand-size/crocs-size-chart/')}
            {navLink('Birkenstock Size Chart', '/brand-size/birkenstock-size-chart/')}
            {navLink('Zara to H&M', '/brand-size/zara-to-hm/')}
            {navLink("Levi's to Uniqlo", '/brand-size/levis-to-uniqlo/')}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-white">Company &amp; Legal</h3>
            {navLink('About Us', '/about/')}
            {navLink('Methodology', '/methodology/')}
            {navLink('Editorial Policy', '/editorial-policy/')}
            {navLink('Privacy Policy', '/privacy-policy/')}
            {navLink('Terms of Service', '/terms/')}
            {navLink('Contact', '/contact/')}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <span>© {new Date().getFullYear()} SizeConverterGlobal.com. All rights reserved.</span>
          <span>Zero-tracking client-side utility · https://www.sizeconverterglobal.com</span>
        </div>
      </div>
    </footer>
  );
}
