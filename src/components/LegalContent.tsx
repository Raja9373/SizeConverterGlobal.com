import { useState } from 'react';
import { Check } from 'lucide-react';
import type { SeoRouteConfig } from '../data/types';

interface LegalContentProps {
  route: SeoRouteConfig;
}

export function LegalContent({ route }: LegalContentProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      {route.path === '/about/' && (
        <>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Built for Fast, Private Global Sizing
            </h2>
            <p className="mt-2">
              SizeConverterGlobal.com was created to end guesswork when ordering footwear, clothing,
              bras, rings, hats, gloves, or belts across international retailers. Every conversion
              runs directly in your browser using static, verified metric-anchored tables—no signups,
              no tracking profiles, and zero server latency.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Coverage at a Glance
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 ps-5">
              <li>7 product categories covering Men, Women, Kids, and Toddler sizing.</li>
              <li>12 regional scales: US, UK, EU, CM, Inches, JP, CN, AU, IT, FR, India, and INTL.</li>
              <li>11 global brand fit profiles with practical run-small / run-narrow guidance.</li>
              <li>40 localized language subfolders with native RTL support and Western numerals.</li>
            </ul>
          </section>
        </>
      )}

      {route.path === '/methodology/' && (
        <>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Metric-First Anchoring (CM &amp; MM)
            </h2>
            <p className="mt-2">
              Rather than chaining approximate regional formulas together, every table row on
              SizeConverterGlobal.com anchors to a physical measurement in centimeters (Mondo Point
              heel-to-toe length for footwear, ISO 8653 circumference for rings, chest/bust/waist
              circumference for garments, and palm/head circumference for accessories).
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Brand-to-Brand Fit Offsets
            </h2>
            <p className="mt-2">
              Brand recommendations evaluate average last taper, European vs. American grading
              blocks, and fabric stretch (such as rigid 100% cotton denim versus elastane blends).
              When transitioning between two brands with differing grading steps, we display the
              closest matching label alongside a plain-English Fit Intelligence note.
            </p>
          </section>
        </>
      )}

      {route.path === '/privacy-policy/' && (
        <>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Local-Only Data Storage
            </h2>
            <p className="mt-2">
              All entries saved inside your Family Size Vault, along with your dark/light theme
              selection and language preference banner dismissal, are stored strictly in your
              browser&apos;s localStorage. We do not operate user accounts or transmit your saved
              sizes to external servers.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Advertising &amp; Cookies
            </h2>
            <p className="mt-2">
              Non-embed converter pages reserve responsive placeholder slots for Google AdSense
              (publisher ID: pub-9048615701580913). Third-party advertising services may use cookies
              subject to your regional consent settings. Trust/policy pages and{' '}
              <code>?embed=true</code> widgets never display ads.
            </p>
          </section>
        </>
      )}

      {route.path === '/terms/' && (
        <>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Informational Sizing Guidance
            </h2>
            <p className="mt-2">
              All charts, calculators, and fit intelligence guidance are provided for informational
              purposes. Manufacturers periodically change shoe lasts, fabric shrinkage tolerances,
              and vanity sizing. Verify exact garment specifications with the retailer before final
              purchase.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Free Embed Usage
            </h2>
            <p className="mt-2">
              Shopify merchants, journalists, and bloggers may embed any SizeConverterGlobal.com
              route using the <code>?embed=true</code> query parameter at no cost, provided no
              misleading ownership claims are attached.
            </p>
          </section>
        </>
      )}

      {route.path === '/contact/' && (
        <section>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Send a Fit Note or Feedback
          </h2>
          <p className="mt-1.5 text-slate-600 dark:text-slate-400">
            Email us directly at{' '}
            <a
              href="mailto:hello@sizeconverterglobal.com"
              className="font-medium text-emerald-700 underline dark:text-emerald-400"
            >
              hello@sizeconverterglobal.com
            </a>{' '}
            or submit your note below.
          </p>

          {submitted ? (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              <Check className="h-4 w-4 shrink-0" />
              Thank you. This static demo noted your message—for direct replies, please email
              hello@sizeconverterglobal.com.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-4 space-y-3.5 max-w-lg"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Name
                </label>
                <input
                  type="text"
                  required
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Message (brand, line, measured CM)
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="h-10 rounded-lg bg-emerald-600 px-5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </section>
      )}
    </article>
  );
}
