import { useMemo, useState } from 'react';
import { Check, Compass, Save, SlidersHorizontal, X } from 'lucide-react';
import { getSubCategory } from '../data';
import { getSisterSizes } from '../data/bra';
import type { FamilyMemberSize, RegionKey, SizeCategory } from '../data/types';

type FitCategoryKey = 'shoes-men' | 'shoes-women' | 'clothing' | 'bra' | 'plus-size';
type FitPref = 'snug' | 'regular' | 'relaxed';
type InputMode = 'measurement' | 'brand';

interface BrandOption {
  id: string;
  label: string;
  categories: FitCategoryKey[];
  /** Positive = runs small (size up), Negative = runs large (size down) */
  rowOffset: number;
  note: string;
}

const HELPER_BRANDS: BrandOption[] = [
  { id: 'nike', label: 'Nike', categories: ['shoes-men', 'shoes-women'], rowOffset: 0, note: 'Athletic standard; narrow midfoot on runners.' },
  { id: 'adidas', label: 'Adidas', categories: ['shoes-men', 'shoes-women'], rowOffset: -1, note: 'Slightly roomier forefoot than Nike in Originals.' },
  { id: 'converse', label: 'Converse', categories: ['shoes-men', 'shoes-women'], rowOffset: -1, note: 'Chuck Taylors run ~0.5 size large.' },
  { id: 'new-balance', label: 'New Balance', categories: ['shoes-men', 'shoes-women'], rowOffset: 0, note: 'True to size with wide 2E/4E options.' },
  { id: 'zara', label: 'Zara', categories: ['clothing'], rowOffset: 1, note: 'Slim European cut—consider sizing up.' },
  { id: 'hm', label: 'H&M', categories: ['clothing'], rowOffset: 0, note: 'Consistent international relaxed grading.' },
  { id: 'uniqlo', label: 'Uniqlo', categories: ['clothing'], rowOffset: 0, note: 'True to EU/US basics; Japanese lines run trim.' },
  { id: 'torrid', label: 'Torrid', categories: ['plus-size'], rowOffset: 0, note: 'Inclusive 00–6 curve-friendly block.' },
  { id: 'lane-bryant', label: 'Lane Bryant', categories: ['plus-size'], rowOffset: 0, note: 'True US plus grading with generous hip room.' },
];

const CATEGORY_META: Record<
  FitCategoryKey,
  {
    label: string;
    sizeCategory: SizeCategory;
    subId: string;
    measurePrompt: string;
    defaultCm: number;
    minCm: number;
    maxCm: number;
    stepCm: number;
    primaryRegion: RegionKey;
    secondaryRegions: RegionKey[];
  }
> = {
  'shoes-men': {
    label: "Men's Shoes",
    sizeCategory: 'shoes',
    subId: 'men',
    measurePrompt: 'Heel-to-toe foot length',
    defaultCm: 27.3,
    minCm: 24.0,
    maxCm: 31.5,
    stepCm: 0.1,
    primaryRegion: 'us',
    secondaryRegions: ['uk', 'eu', 'india', 'jp'],
  },
  'shoes-women': {
    label: "Women's Shoes",
    sizeCategory: 'shoes',
    subId: 'women',
    measurePrompt: 'Heel-to-toe foot length',
    defaultCm: 24.2,
    minCm: 21.6,
    maxCm: 27.6,
    stepCm: 0.1,
    primaryRegion: 'us',
    secondaryRegions: ['uk', 'eu', 'india', 'jp'],
  },
  clothing: {
    label: 'Clothing',
    sizeCategory: 'clothing',
    subId: 'women-tops',
    measurePrompt: 'Chest / Bust circumference',
    defaultCm: 92,
    minCm: 76,
    maxCm: 128,
    stepCm: 1,
    primaryRegion: 'us',
    secondaryRegions: ['uk', 'eu', 'intl', 'india'],
  },
  bra: {
    label: 'Bra & Sister Size',
    sizeCategory: 'bra',
    subId: 'band-cup',
    measurePrompt: 'Underbust ribcage measure',
    defaultCm: 75,
    minCm: 65,
    maxCm: 95,
    stepCm: 5,
    primaryRegion: 'us',
    secondaryRegions: ['uk', 'eu', 'fr', 'india'],
  },
  'plus-size': {
    label: 'Plus Size',
    sizeCategory: 'plus-size',
    subId: 'women-dresses',
    measurePrompt: 'Full bust circumference',
    defaultCm: 117,
    minCm: 102,
    maxCm: 158,
    stepCm: 1,
    primaryRegion: 'us',
    secondaryRegions: ['torrid', 'uk', 'eu', 'india'],
  },
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export interface FindMyFitHelperProps {
  onSaveToVault: (entry: Omit<FamilyMemberSize, 'id' | 'updatedAt'>) => void;
  defaultCategory?: FitCategoryKey;
  variant?: 'section' | 'modal';
  onClose?: () => void;
}

export function FindMyFitHelper({
  onSaveToVault,
  defaultCategory = 'shoes-men',
  variant = 'section',
  onClose,
}: FindMyFitHelperProps) {
  const [fitCat, setFitCat] = useState<FitCategoryKey>(defaultCategory);
  const [fitPref, setFitPref] = useState<FitPref>('regular');
  const [inputMode, setInputMode] = useState<InputMode>('measurement');
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [measureCm, setMeasureCm] = useState<number>(CATEGORY_META[defaultCategory].defaultCm);
  const [selectedBrandId, setSelectedBrandId] = useState<string>('nike');
  const [knownRowIdx, setKnownRowIdx] = useState<number>(4);
  const [savedFlash, setSavedFlash] = useState(false);

  const meta = CATEGORY_META[fitCat];
  const sub = useMemo(
    () => getSubCategory(meta.sizeCategory, meta.subId),
    [meta.sizeCategory, meta.subId]
  );

  const availableBrands = useMemo(
    () => HELPER_BRANDS.filter((b) => b.categories.includes(fitCat)),
    [fitCat]
  );

  const handleCategoryChange = (next: FitCategoryKey) => {
    setFitCat(next);
    setMeasureCm(CATEGORY_META[next].defaultCm);
    const matchingBrands = HELPER_BRANDS.filter((b) => b.categories.includes(next));
    if (matchingBrands.length > 0) {
      setSelectedBrandId(matchingBrands[0].id);
      if (inputMode === 'brand' && next === 'bra') setInputMode('measurement');
    } else {
      setInputMode('measurement');
    }
    setKnownRowIdx(Math.min(4, getSubCategory(CATEGORY_META[next].sizeCategory, CATEGORY_META[next].subId).rows.length - 1));
  };

  const result = useMemo(() => {
    const rows = sub.rows;
    let baseIdx = 0;
    let brandNote = '';

    if (inputMode === 'brand' && availableBrands.length > 0) {
      const brand = availableBrands.find((b) => b.id === selectedBrandId) ?? availableBrands[0];
      const safeKnown = clamp(knownRowIdx, 0, rows.length - 1);
      baseIdx = clamp(safeKnown + brand.rowOffset, 0, rows.length - 1);
      brandNote = `${brand.label}: ${brand.note}`;
    } else {
      let bestDist = Infinity;
      rows.forEach((r, idx) => {
        const dist = Math.abs(r.measureCm - measureCm);
        if (dist < bestDist) {
          bestDist = dist;
          baseIdx = idx;
        }
      });
    }

    // Apply Fit Preference adjustment (snug = -1 step on shoes/apparel if desired, relaxed = +1 step)
    const prefOffset = fitPref === 'relaxed' ? 1 : fitPref === 'snug' ? (fitCat === 'bra' ? 0 : -1) : 0;
    const finalIdx = clamp(baseIdx + prefOffset, 0, rows.length - 1);
    const row = rows[finalIdx];

    let tip = 'True-to-size recommendation based on your baseline measurement.';
    if (fitCat === 'bra') {
      const sisters = getSisterSizes(row.id);
      if (fitPref === 'snug' && sisters.smallerBand) {
        tip = `For a firmer band hold with identical cup volume, try sister size ${sisters.smallerBand}.`;
      } else if (fitPref === 'relaxed' && sisters.largerBand) {
        tip = `For extra ribcage ease with identical cup volume, try sister size ${sisters.largerBand}.`;
      } else {
        const pair = [sisters.smallerBand, sisters.largerBand].filter(Boolean).join(' or ');
        tip = pair
          ? `Nearest sister sizes (same cup volume): ${pair}.`
          : 'Confirm underbust snugly and measure bust at the fullest point.';
      }
    } else if (fitCat === 'shoes-men' || fitCat === 'shoes-women') {
      if (fitPref === 'relaxed') {
        tip = 'Adjusted +0.5 size up for thick socks, wide forefoot comfort, or long-distance swelling.';
      } else if (fitPref === 'snug') {
        tip = 'Adjusted −0.5 size down for barefoot/dress-sock precision. Verify heel slip before wear.';
      } else {
        tip = 'Balanced everyday fit with ~0.5 cm toe clearance beyond bare foot length.';
      }
    } else if (fitCat === 'plus-size') {
      tip =
        fitPref === 'relaxed'
          ? 'Moved up one curve tier for ease across bust, hips, and seated comfort.'
          : fitPref === 'snug'
          ? 'Picked the closest contoured tier—ideal for stretch knits and shapewear.'
          : 'Standard inclusive curve match—cross-check hip and bust cm on woven dresses.';
    } else if (fitPref === 'relaxed') {
      tip = 'Sized up one tier for effortless layering and relaxed drape.';
    } else if (fitPref === 'snug') {
      tip = 'Sized down one tier for a closer tailored silhouette.';
    }

    return { row, tip, brandNote };
  }, [sub.rows, inputMode, availableBrands, selectedBrandId, knownRowIdx, measureCm, fitPref, fitCat]);

  const handleSave = () => {
    const primaryVal = result.row.values[meta.primaryRegion] ?? String(result.row.measureCm);
    onSaveToVault({
      memberName: 'Fit Helper Result',
      relation: 'Self',
      category: meta.sizeCategory,
      subCategory: sub.label,
      region: meta.primaryRegion,
      sizeValue: primaryVal,
      cmValue: String(result.row.measureCm),
      brandNote: `Fit: ${fitPref[0].toUpperCase()}${fitPref.slice(1)}${
        inputMode === 'brand' && availableBrands.length > 0
          ? ` · ${availableBrands.find((b) => b.id === selectedBrandId)?.label ?? ''}`
          : ''
      }`,
      isPlusProfile: fitCat === 'plus-size' ? true : undefined,
    });
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const displayMeasure =
    unit === 'cm' ? `${measureCm.toFixed(meta.stepCm < 1 ? 1 : 0)} cm` : `${(measureCm / 2.54).toFixed(1)}"`;

  const cardBody = (
    <section
      id={variant === 'section' ? 'find-my-fit' : undefined}
      aria-label="Find My Fit Quick Helper"
      className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
        variant === 'modal' ? 'w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto' : 'shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Find My Fit — 3-Step Quick Helper
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              100% client-side, zero login. Instant global size, sister/half-size tip, and Vault save.
            </p>
          </div>
        </div>
        {variant === 'modal' && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Find My Fit helper"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr]">
        {/* Steps 1–3 */}
        <div className="space-y-4">
          {/* Step 1: Category */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              1. Category
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(Object.keys(CATEGORY_META) as FitCategoryKey[]).map((key) => {
                const active = fitCat === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCategoryChange(key)}
                    className={`h-8 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    {CATEGORY_META[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Fit Preference */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Fit Preference
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(['snug', 'regular', 'relaxed'] as FitPref[]).map((pref) => {
                const active = fitPref === pref;
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setFitPref(pref)}
                    className={`h-9 rounded-lg border text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                    }`}
                  >
                    {pref}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Body Measurement or Known Brand */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Measurement or Known Brand
              </div>
              {availableBrands.length > 0 && (
                <div className="inline-flex rounded-md bg-slate-100 p-0.5 text-[11px] font-semibold dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setInputMode('measurement')}
                    className={`rounded px-2 py-0.5 cursor-pointer ${
                      inputMode === 'measurement'
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Measure
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode('brand')}
                    className={`rounded px-2 py-0.5 cursor-pointer ${
                      inputMode === 'brand'
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Brand
                  </button>
                </div>
              )}
            </div>

            {inputMode === 'measurement' || availableBrands.length === 0 ? (
              <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {meta.measurePrompt}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="num-tabular font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      {displayMeasure}
                    </span>
                    <button
                      type="button"
                      onClick={() => setUnit((u) => (u === 'cm' ? 'in' : 'cm'))}
                      className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
                    >
                      {unit === 'cm' ? 'cm → in' : 'in → cm'}
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={meta.minCm}
                  max={meta.maxCm}
                  step={meta.stepCm}
                  value={measureCm}
                  onChange={(e) => setMeasureCm(Number(e.target.value))}
                  aria-label={meta.measurePrompt}
                  className="mt-3 w-full accent-emerald-600 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 num-tabular">
                  <span>{unit === 'cm' ? `${meta.minCm} cm` : `${(meta.minCm / 2.54).toFixed(1)}"`}</span>
                  <span>{unit === 'cm' ? `${meta.maxCm} cm` : `${(meta.maxCm / 2.54).toFixed(1)}"`}</span>
                </div>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <select
                  value={selectedBrandId}
                  onChange={(e) => setSelectedBrandId(e.target.value)}
                  aria-label="Known brand"
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {availableBrands.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
                <select
                  value={knownRowIdx}
                  onChange={(e) => setKnownRowIdx(Number(e.target.value))}
                  aria-label="Known size in brand"
                  className="h-10 rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  {sub.rows.map((r, i) => (
                    <option key={r.id} value={i}>
                      US {r.values[meta.primaryRegion] ?? r.measureCm} ({r.measureCm} cm)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Result Card */}
        <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Recommended Global Size
            </div>
            <div className="num-tabular mt-1.5 flex items-baseline gap-2.5">
              <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                {meta.primaryRegion.toUpperCase()} {result.row.values[meta.primaryRegion] ?? result.row.measureCm}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                {result.row.measureCm} cm
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {meta.secondaryRegions.map((reg) => {
                const v = result.row.values[reg];
                if (!v) return null;
                const label = reg === 'india' ? 'IN' : reg.toUpperCase();
                return (
                  <div
                    key={reg}
                    className="flex items-center justify-between rounded-md border border-emerald-200/70 bg-white/90 px-2.5 py-1.5 text-xs dark:border-emerald-900/50 dark:bg-slate-900/80"
                  >
                    <span className="text-slate-500 dark:text-slate-400">{label}</span>
                    <span className="num-tabular font-mono font-bold text-slate-900 dark:text-white">
                      {v}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 rounded-lg bg-white/80 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
              <span className="font-semibold text-indigo-700 dark:text-indigo-400">Fit Tip: </span>
              {result.tip}
            </p>
            {result.brandNote && (
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                {result.brandNote}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            {savedFlash ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Saved to Family Size Vault
              </>
            ) : (
              <>
                <Save className="h-3.5 w-3.5" />
                Save to Family Size Vault
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );

  if (variant === 'modal') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget && onClose) onClose();
        }}
      >
        {cardBody}
      </div>
    );
  }

  return cardBody;
}
