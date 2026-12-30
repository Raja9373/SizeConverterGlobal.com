import { useState } from 'react';
import {
  ArrowLeftRight,
  BookmarkPlus,
  Check,
  Code2,
  Link2,
  Copy,
  X,
} from 'lucide-react';
import { CATEGORY_ORDER, getDataset } from '../data';
import { getSisterSizes } from '../data/bra';
import { REGIONS, type RegionKey, type SizeCategory, type SubCategoryData } from '../data/types';
import type { TranslationDict } from '../i18n/types';

interface UniversalConverterProps {
  category: SizeCategory;
  subCategory: SubCategoryData;
  fromRegion: RegionKey;
  toRegion: RegionKey;
  selectedIndex: number;
  dict: TranslationDict;
  embedMode: boolean;
  onChangeCategory: (cat: SizeCategory) => void;
  onChangeSubCategory: (subId: string) => void;
  onChangeFromRegion: (r: RegionKey) => void;
  onChangeToRegion: (r: RegionKey) => void;
  onSwapRegions: () => void;
  onSelectIndex: (idx: number) => void;
  onSaveToVault: () => void;
  vaultSavedFlash: boolean;
}

export function UniversalConverter({
  category,
  subCategory,
  fromRegion,
  toRegion,
  selectedIndex,
  dict,
  embedMode,
  onChangeCategory,
  onChangeSubCategory,
  onChangeFromRegion,
  onChangeToRegion,
  onSwapRegions,
  onSelectIndex,
  onSaveToVault,
  vaultSavedFlash,
}: UniversalConverterProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const dataset = getDataset(category);
  const activeRow = subCategory.rows[selectedIndex] ?? subCategory.rows[0];
  const fromValue = activeRow.values[fromRegion] ?? '—';
  const toValue = activeRow.values[toRegion] ?? '—';

  const sisterSizes =
    category === 'bra' && subCategory.id === 'band-cup'
      ? getSisterSizes(activeRow.id)
      : {};

  const embedUrl = `https://www.sizeconverterglobal.com${window.location.pathname}?cat=${category}&gender=${subCategory.id}&from=${fromRegion}&val=${encodeURIComponent(fromValue)}&embed=true`;
  const iframeSnippet = `<iframe src="${embedUrl}" width="100%" height="520" style="border:0;border-radius:12px;" loading="lazy" title="SizeConverterGlobal Widget"></iframe>`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(iframeSnippet);
      setCopiedEmbed(true);
      setTimeout(() => setCopiedEmbed(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <section
      aria-label="Universal Size Converter"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Category Segmented Bar */}
      <div className="border-b border-slate-200 px-3 py-3 sm:px-5 dark:border-slate-800">
        <div
          className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          role="tablist"
          aria-label="Size categories"
        >
          {CATEGORY_ORDER.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeCategory(cat)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {dict.categories[cat]}
              </button>
            );
          })}
        </div>

        {/* Sub-category / Gender selector when available */}
        {dataset.subCategories.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {dataset.subCategories.map((sub) => {
              const active = sub.id === subCategory.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onChangeSubCategory(sub.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Converter Controls */}
      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-[1fr_auto_1fr_1fr]">
          {/* From Region */}
          <div>
            <label
              htmlFor="scg-from-region"
              className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              {dict.converter.fromRegion}
            </label>
            <select
              id="scg-from-region"
              value={fromRegion}
              onChange={(e) => onChangeFromRegion(e.target.value as RegionKey)}
              className="h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {subCategory.regions.map((rk) => (
                <option key={rk} value={rk}>
                  {REGIONS[rk].flag} {REGIONS[rk].label}
                </option>
              ))}
            </select>
          </div>

          {/* Swap Regions button */}
          <button
            type="button"
            onClick={onSwapRegions}
            aria-label={dict.converter.swap}
            title={dict.converter.swap}
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          {/* To Region */}
          <div>
            <label
              htmlFor="scg-to-region"
              className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              {dict.converter.toRegion}
            </label>
            <select
              id="scg-to-region"
              value={toRegion}
              onChange={(e) => onChangeToRegion(e.target.value as RegionKey)}
              className="h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {subCategory.regions.map((rk) => (
                <option key={rk} value={rk}>
                  {REGIONS[rk].flag} {REGIONS[rk].label}
                </option>
              ))}
            </select>
          </div>

          {/* Size Value Selector */}
          <div>
            <label
              htmlFor="scg-size-select"
              className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              {dict.converter.selectSize} ({REGIONS[fromRegion].shortLabel})
            </label>
            <select
              id="scg-size-select"
              value={selectedIndex}
              onChange={(e) => onSelectIndex(Number(e.target.value))}
              className="num-tabular h-12 w-full rounded-lg border-2 border-emerald-500 bg-white px-3 font-mono text-base font-bold text-slate-900 focus:outline-none dark:bg-slate-950 dark:text-white"
            >
              {subCategory.rows.map((row, idx) => (
                <option key={row.id} value={idx}>
                  {REGIONS[fromRegion].shortLabel} {row.values[fromRegion] ?? row.measureCm} (
                  {row.measureCm} cm)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Highlighted Hero Conversion Readout */}
        <div className="mt-6 flex flex-col gap-5 rounded-xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {subCategory.label} · {dict.converter.resultSummary}
            </div>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <span className="num-tabular font-mono text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-200">
                {REGIONS[fromRegion].shortLabel} {fromValue}
              </span>
              <span className="text-slate-400 dark:text-slate-500 font-semibold">=</span>
              <span className="num-tabular font-mono text-3xl sm:text-4xl font-extrabold text-emerald-700 dark:text-emerald-400">
                {REGIONS[toRegion].shortLabel} {toValue}
              </span>
            </div>
            <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 num-tabular">
              {subCategory.measureLabel}:{' '}
              <strong className="font-mono text-slate-700 dark:text-slate-300">
                {activeRow.measureCm} cm ({(activeRow.measureCm / 2.54).toFixed(2)}&quot;)
              </strong>
              {activeRow.measureNote ? ` · ${activeRow.measureNote}` : ''}
              {(sisterSizes.smallerBand || sisterSizes.largerBand) && (
                <span className="ms-2">
                  · Sister sizes:{' '}
                  <strong className="font-mono text-indigo-600 dark:text-indigo-400">
                    {[sisterSizes.smallerBand, sisterSizes.largerBand].filter(Boolean).join(' / ')}
                  </strong>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  {dict.converter.copied}
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  {dict.converter.copyLink}
                </>
              )}
            </button>

            {!embedMode && (
              <>
                <button
                  type="button"
                  onClick={onSaveToVault}
                  className="flex h-10 items-center gap-2 rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {vaultSavedFlash ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      {dict.converter.saved}
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" />
                      {dict.converter.saveToVault}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setEmbedOpen((v) => !v)}
                  className="flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  {dict.converter.embedWidget}
                </button>
              </>
            )}
          </div>
        </div>

        {/* All Regional Equivalents Grid */}
        <div className="mt-5">
          <div className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            {dict.converter.allRegionsTitle}
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {subCategory.regions.map((rk) => {
              const isFrom = rk === fromRegion;
              const isTo = rk === toRegion;
              return (
                <button
                  key={rk}
                  type="button"
                  onClick={() => onChangeToRegion(rk)}
                  className={`rounded-lg border px-3 py-2.5 text-start transition-colors cursor-pointer ${
                    isTo
                      ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-500/80 dark:bg-emerald-950/50'
                      : isFrom
                      ? 'border-indigo-300 bg-indigo-50/70 dark:border-indigo-700 dark:bg-indigo-950/40'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <span>{REGIONS[rk].shortLabel}</span>
                    <span aria-hidden="true">{REGIONS[rk].flag}</span>
                  </div>
                  <div className="num-tabular mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-white truncate">
                    {activeRow.values[rk] ?? '—'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Embed Snippet Panel */}
        {embedOpen && !embedMode && (
          <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-900/70 dark:bg-indigo-950/30">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                Embed this ad-free widget on Shopify or your blog (?embed=true)
              </div>
              <button
                type="button"
                onClick={() => setEmbedOpen(false)}
                aria-label="Close embed panel"
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
              <code className="block flex-1 overflow-x-auto rounded-lg border border-indigo-200 bg-white px-3 py-2 font-mono text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                {iframeSnippet}
              </code>
              <button
                type="button"
                onClick={handleCopyEmbed}
                className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmbed ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedEmbed ? 'Copied' : 'Copy HTML'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
