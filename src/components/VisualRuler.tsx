import { useEffect, useRef } from 'react';
import type { SizeRow, SubCategoryData } from '../data/types';
import type { TranslationDict } from '../i18n/types';
import { findClosestRowByCm } from '../data';

interface VisualRulerProps {
  subCategory: SubCategoryData;
  selectedIndex: number;
  dict: TranslationDict;
  onSelectIndex: (idx: number) => void;
}

export function VisualRuler({
  subCategory,
  selectedIndex,
  dict,
  onSelectIndex,
}: VisualRulerProps) {
  const activeRow: SizeRow = subCategory.rows[selectedIndex] ?? subCategory.rows[0];
  const cmVal = activeRow.measureCm;
  const inchVal = (cmVal / 2.54).toFixed(2);
  const trackRef = useRef<HTMLDivElement>(null);

  const min = subCategory.rulerMinCm;
  const max = subCategory.rulerMaxCm;
  const span = Math.max(0.1, max - min);
  const progressPct = Math.max(0, Math.min(100, ((cmVal - min) / span) * 100));

  // Generate clean SVG ruler tick marks
  const majorTicks = 6;
  const minorPerMajor = 4;
  const totalMinor = majorTicks * minorPerMajor;

  useEffect(() => {
    // Keep visual focus aligned smoothly on category switches
  }, [subCategory.id]);

  const primaryBadgeRegion = subCategory.defaultFrom;
  const secondaryBadgeRegion = subCategory.defaultTo;
  const primaryVal = activeRow.values[primaryBadgeRegion] ?? activeRow.values.cm ?? '';
  const secondaryVal = activeRow.values[secondaryBadgeRegion] ?? activeRow.values.eu ?? '';

  return (
    <section
      aria-label={dict.ruler.title}
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {dict.ruler.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {dict.ruler.subtitle} ({subCategory.measureLabel})
          </p>
        </div>

        <div className="flex items-baseline gap-4 shrink-0">
          <div className="text-start sm:text-end">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {subCategory.measureLabel}
            </div>
            <div className="num-tabular font-mono text-2xl font-bold text-slate-900 dark:text-white">
              {cmVal.toFixed(subCategory.rulerStepCm < 0.5 ? 1 : 1)} cm
              <span className="ms-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                / {inchVal}&quot;
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-emerald-50 px-3 py-1.5 text-end dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60">
            <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
              {dict.ruler.recommendedSize}
            </div>
            <div className="num-tabular font-mono text-sm font-bold text-emerald-900 dark:text-emerald-100 whitespace-nowrap">
              {primaryBadgeRegion.replace('_meas', '').toUpperCase()} {primaryVal} ·{' '}
              {secondaryBadgeRegion.replace('_meas', '').toUpperCase()} {secondaryVal}
            </div>
          </div>
        </div>
      </div>

      {/* Live SVG Precision Ruler */}
      <div className="mt-6" ref={trackRef} dir="ltr">
        <div className="relative mb-2 h-11 w-full select-none overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
          {/* Active filled progress bar */}
          <div
            className="h-full bg-emerald-500/15 dark:bg-emerald-400/15 border-r-2 border-emerald-600 dark:border-emerald-400 transition-[width] duration-150"
            style={{ width: `${progressPct}%` }}
          />
          {/* Tick marks overlay */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 1000 44"
          >
            {Array.from({ length: totalMinor + 1 }).map((_, i) => {
              const x = (i / totalMinor) * 1000;
              const isMajor = i % minorPerMajor === 0;
              const isMid = i % 2 === 0 && !isMajor;
              const h = isMajor ? 18 : isMid ? 12 : 7;
              return (
                <line
                  key={i}
                  x1={x}
                  x2={x}
                  y1={0}
                  y2={h}
                  className={
                    isMajor
                      ? 'stroke-slate-600 dark:stroke-slate-400'
                      : 'stroke-slate-300 dark:stroke-slate-700'
                  }
                  strokeWidth={isMajor ? 2 : 1}
                />
              );
            })}
          </svg>
          {/* Major cm labels along bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1 flex justify-between px-2 font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400 num-tabular">
            {Array.from({ length: majorTicks + 1 }).map((_, i) => {
              const val = min + (span * i) / majorTicks;
              return <span key={i}>{val.toFixed(1)} cm</span>;
            })}
          </div>
        </div>

        <input
          type="range"
          min={min}
          max={max}
          step={subCategory.rulerStepCm}
          value={cmVal}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            const idx = findClosestRowByCm(subCategory.rows, parsed);
            onSelectIndex(idx);
          }}
          aria-label={`Adjust ${subCategory.measureLabel} in centimeters`}
          className="ruler-slider w-full"
        />
        <div className="mt-1.5 flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-500 num-tabular">
          <span>
            {min.toFixed(1)} cm ({(min / 2.54).toFixed(1)}&quot;)
          </span>
          <span>
            {max.toFixed(1)} cm ({(max / 2.54).toFixed(1)}&quot;)
          </span>
        </div>
      </div>
    </section>
  );
}
