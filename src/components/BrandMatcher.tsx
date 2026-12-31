import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { getDataset } from '../data';
import { convertBrandIndex, getBrandsByCategory } from '../data/brands';
import { REGIONS, type FitStatus, type SizeCategory } from '../data/types';
import type { TranslationDict } from '../i18n/types';
import { PlusBrandMatcherPanel } from './PlusBrandMatcherPanel';

interface BrandMatcherProps {
  category: SizeCategory;
  subCategoryId: string;
  selectedIndex: number;
  sourceBrandId: string;
  targetBrandId: string;
  dict: TranslationDict;
  onChangeBrandCategory: (cat: 'shoes' | 'clothing' | 'plus-size') => void;
  onChangeSourceBrand: (id: string) => void;
  onChangeTargetBrand: (id: string) => void;
  onSelectIndex: (idx: number) => void;
}

function fitTextClass(status: FitStatus): string {
  switch (status) {
    case 'small':
    case 'narrow':
      return 'text-amber-700 dark:text-amber-400';
    case 'large':
      return 'text-indigo-700 dark:text-indigo-400';
    case 'wide':
    case 'true':
    default:
      return 'text-emerald-700 dark:text-emerald-400';
  }
}

export function BrandMatcher({
  category,
  subCategoryId,
  selectedIndex,
  sourceBrandId,
  targetBrandId,
  dict,
  onChangeBrandCategory,
  onChangeSourceBrand,
  onChangeTargetBrand,
  onSelectIndex,
}: BrandMatcherProps) {
  const [brandQuery, setBrandQuery] = useState('');
  const [matcherMode, setMatcherMode] = useState<'shoes' | 'clothing' | 'plus'>(() =>
    category === 'plus-size' || category === 'big-tall'
      ? 'plus'
      : category === 'clothing'
      ? 'clothing'
      : 'shoes'
  );

  useEffect(() => {
    if (category === 'plus-size' || category === 'big-tall') {
      setMatcherMode('plus');
    } else if (category === 'clothing') {
      setMatcherMode('clothing');
    } else if (category === 'shoes') {
      setMatcherMode('shoes');
    }
  }, [category]);

  const brandCategory: 'shoes' | 'clothing' = matcherMode === 'clothing' ? 'clothing' : 'shoes';
  const brands = getBrandsByCategory(brandCategory);

  const filteredBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.origin.toLowerCase().includes(q) ||
        b.fitBadge.toLowerCase().includes(q)
    );
  }, [brands, brandQuery]);

  const sourceBrand = brands.find((b) => b.id === sourceBrandId) ?? brands[0];
  const targetBrand =
    brands.find((b) => b.id === targetBrandId && b.id !== sourceBrand.id) ??
    brands.find((b) => b.id !== sourceBrand.id) ??
    brands[0];

  const dataset = getDataset(brandCategory);
  const activeSub =
    dataset.subCategories.find((s) => s.id === subCategoryId) ?? dataset.subCategories[0];

  const safeIdx = Math.min(selectedIndex, activeSub.rows.length - 1);
  const sourceRow = activeSub.rows[safeIdx] ?? activeSub.rows[0];
  const match = convertBrandIndex(safeIdx, sourceBrand, targetBrand, activeSub.rows.length);
  const targetRow = activeSub.rows[match.recommendedIndex] ?? sourceRow;

  const srcRegion = activeSub.regions.includes(sourceBrand.primaryRegion)
    ? sourceBrand.primaryRegion
    : activeSub.defaultFrom;
  const tgtRegion = activeSub.regions.includes(targetBrand.primaryRegion)
    ? targetBrand.primaryRegion
    : activeSub.defaultTo;

  const srcSizeVal = sourceRow.values[srcRegion] ?? sourceRow.values.us ?? '';
  const tgtSizeVal = targetRow.values[tgtRegion] ?? targetRow.values.eu ?? '';

  return (
    <section
      id="brand-matcher"
      aria-label={dict.brands.title}
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {matcherMode === 'plus'
              ? 'Torrid & Plus-Size Brand Fit Matcher'
              : dict.brands.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {matcherMode === 'plus'
              ? 'Instant Torrid 00–6 conversion, extended bra calculator, and 11 inclusive brand fit notes.'
              : `${dict.brands.subtitle} (${brands.length} ${brandCategory === 'shoes' ? 'footwear' : 'apparel'} brands)`}
          </p>
        </div>

        {/* Category segmented switcher for Brand Matcher */}
        <div className="inline-flex flex-wrap rounded-lg bg-slate-100 p-1 dark:bg-slate-800 self-start">
          <button
            type="button"
            onClick={() => {
              setBrandQuery('');
              setMatcherMode('shoes');
              onChangeBrandCategory('shoes');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              matcherMode === 'shoes'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Footwear (18)
          </button>
          <button
            type="button"
            onClick={() => {
              setBrandQuery('');
              setMatcherMode('clothing');
              onChangeBrandCategory('clothing');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              matcherMode === 'clothing'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Apparel (18)
          </button>
          <button
            type="button"
            onClick={() => {
              setBrandQuery('');
              setMatcherMode('plus');
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              matcherMode === 'plus'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            Plus / Torrid (11)
          </button>
        </div>
      </div>

      {matcherMode === 'plus' ? (
        <PlusBrandMatcherPanel defaultTab={subCategoryId === 'plus-bra' ? 'bra' : 'torrid'} />
      ) : (
        <>

      {/* Controls */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="scg-brand-from"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            {dict.brands.currentBrand}
          </label>
          <select
            id="scg-brand-from"
            value={sourceBrand.id}
            onChange={(e) => onChangeSourceBrand(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.origin})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="scg-brand-size"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            {dict.brands.yourSize} ({REGIONS[srcRegion].shortLabel})
          </label>
          <select
            id="scg-brand-size"
            value={safeIdx}
            onChange={(e) => onSelectIndex(Number(e.target.value))}
            className="num-tabular h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {activeSub.rows.map((r, i) => (
              <option key={r.id} value={i}>
                {sourceBrand.name} {REGIONS[srcRegion].shortLabel}{' '}
                {r.values[srcRegion] ?? r.measureCm} ({r.measureCm} cm)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="scg-brand-to"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            {dict.brands.targetBrand}
          </label>
          <select
            id="scg-brand-to"
            value={targetBrand.id}
            onChange={(e) => onChangeTargetBrand(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.origin})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Match Result Band */}
      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:p-5 md:grid-cols-[1fr_auto_1fr] md:items-center dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span>{sourceBrand.name}</span>
            <span aria-hidden="true">·</span>
            <span>{sourceBrand.origin}</span>
            <span aria-hidden="true">·</span>
            <span className="num-tabular font-mono">
              {sourceBrand.confidenceScore}% fit confidence
            </span>
          </div>
          <div className="num-tabular mt-0.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {REGIONS[srcRegion].shortLabel} {srcSizeVal}
          </div>
          <p className={`mt-1 text-xs font-medium ${fitTextClass(sourceBrand.fitStatus)}`}>
            {sourceBrand.fitBadge}
          </p>
        </div>

        <div className="hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900">
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span>{dict.brands.recommendedFit}</span>
            <span aria-hidden="true">·</span>
            <span>{targetBrand.name}</span>
            <span aria-hidden="true">·</span>
            <span className="num-tabular font-mono">
              {targetBrand.confidenceScore}% ({targetBrand.confidenceLabel})
            </span>
          </div>
          <div className="num-tabular mt-0.5 font-mono text-2xl font-extrabold text-indigo-700 dark:text-indigo-400">
            {REGIONS[tgtRegion].shortLabel} {tgtSizeVal}
          </div>
          <p className={`mt-1 text-xs font-medium ${fitTextClass(targetBrand.fitStatus)}`}>
            {targetBrand.fitBadge}
          </p>
        </div>
      </div>

      {/* Fit Intelligence Note */}
      <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        <strong className="font-semibold text-slate-900 dark:text-slate-200">
          Fit Intelligence:
        </strong>{' '}
        {match.explanation} {targetBrand.fitNote}
        {targetBrand.widthsAvailable ? ` Widths: ${targetBrand.widthsAvailable}.` : ''}
      </p>

      {/* Searchable Brand Directory */}
      <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Select any brand below to compare ({filteredBrands.length} shown)
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              placeholder={`Filter ${brandCategory === 'shoes' ? 'footwear' : 'apparel'} brands...`}
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 ps-8 pe-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid max-h-72 grid-cols-1 gap-x-6 gap-y-1.5 overflow-y-auto pe-1 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          {filteredBrands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => onChangeTargetBrand(b.id)}
              className={`flex flex-col items-start text-start rounded-lg px-2.5 py-2 transition-colors cursor-pointer ${
                b.id === targetBrand.id
                  ? 'bg-indigo-50 dark:bg-indigo-950/50'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className="flex w-full items-baseline justify-between gap-2 font-semibold text-slate-900 dark:text-white">
                <span className="truncate">
                  {b.name}{' '}
                  <span className="font-normal text-xs text-slate-400">· {b.origin}</span>
                </span>
                <span className="num-tabular font-mono text-[11px] font-medium text-slate-400 shrink-0">
                  {b.confidenceScore}%
                </span>
              </span>
              <span className={`text-xs ${fitTextClass(b.fitStatus)}`}>{b.fitBadge}</span>
            </button>
          ))}
        </div>
      </div>
        </>
      )}
    </section>
  );
}
