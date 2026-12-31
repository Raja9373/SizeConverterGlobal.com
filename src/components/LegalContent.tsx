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
              <li>12 sizing systems covering Footwear, Clothing, Plus Size, Big &amp; Tall, Kids/Baby, Maternity, Petite/Tall, Bra, Ring, Hat, Glove, and Belt.</li>
              <li>12+ regional scales: US, UK, EU, CM, Inches, JP, CN, AU, IT, FR, India, INTL, and Torrid (00–6).</li>
              <li>48 brand fit profiles (36 footwear &amp; apparel + 12 inclusive/plus-size) with run-small / wide-fit guidance and confidence labels.</li>
              <li>40 localized language subfolders with native RTL support (`ar`, `ur`, `fa`, `he`) and Western numerals (0–9).</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Ownership &amp; Independence
            </h2>
            <p className="mt-2">
              SizeConverterGlobal.com is an independent reference utility. We are not owned by,
              affiliated with, or sponsored by any footwear, apparel, or jewelry brand referenced in
              our conversion tables. Brand trademarks belong exclusively to their respective owners.
            </p>
          </section>
        </>
      )}

      {route.path === '/editorial-policy/' && (
        <>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Editorial Review Process &amp; Accuracy Standards
            </h2>
            <p className="mt-2">
              Every sizing table and brand fit note on SizeConverterGlobal.com is maintained by the
              SizeConverterGlobal Editorial Reference Team. Tables are cross-checked against
              published international sizing standards and brand size-guide specifications rather
              than chained approximations.
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 ps-5">
              <li><strong>Footwear:</strong> Anchored to heel-to-toe length in centimeters (ISO/TS 19407 Mondo Point conventions).</li>
              <li><strong>Rings:</strong> Anchored to inside circumference and diameter in millimeters (ISO 8653 ring sizing).</li>
              <li><strong>Apparel &amp; Plus Size:</strong> Anchored to chest, bust, waist, and hip body measurements in cm/inches (referencing EN 13402 and ASTM D5585 / D6240 body-chart structures).</li>
              <li><strong>Brand Fit Notes:</strong> Reviewed periodically to reflect seasonal last changes, rigid vs. stretch fabric differences, and width availability.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Content Accuracy &amp; Corrections Disclosure
            </h2>
            <p className="mt-2">
              We do not publish fabricated reviews, fake star ratings, or paid brand placement
              inside fit recommendations. Fit confidence indicators reflect grading consistency across
              a brand&apos;s core lines, not guaranteed fit for every garment. To report a verified
              discrepancy, email{' '}
              <a
                href="mailto:hello@sizeconverterglobal.com"
                className="font-medium text-emerald-700 underline dark:text-emerald-400"
              >
                hello@sizeconverterglobal.com
              </a>{' '}
              with the brand, style line, tag size, and measured centimeters.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Update Cadence &amp; Advertising Separation
            </h2>
            <p className="mt-2">
              Core conversion tables and policy disclosures carry a visible last-verified date
              (currently <strong>December 31, 2026</strong>) and undergo automated structural QA on
              every release. Display ad slots never influence conversion outputs, brand offsets, or
              editorial recommendations.
            </p>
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
