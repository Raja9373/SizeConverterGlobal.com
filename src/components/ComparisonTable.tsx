import { REGIONS, type RegionKey, type SubCategoryData } from '../data/types';
import type { TranslationDict } from '../i18n/types';

interface ComparisonTableProps {
  subCategory: SubCategoryData;
  fromRegion: RegionKey;
  toRegion: RegionKey;
  selectedIndex: number;
  dict: TranslationDict;
  onSelectIndex: (idx: number) => void;
}

export function ComparisonTable({
  subCategory,
  fromRegion,
  toRegion,
  selectedIndex,
  dict,
  onSelectIndex,
}: ComparisonTableProps) {
  return (
    <section
      aria-label={dict.table.title}
      className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 overflow-hidden"
    >
      <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {dict.table.title} — {subCategory.label}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">{dict.table.clickHint}</p>
      </div>

      <div className="table-scroll overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-start dark:border-slate-800 dark:bg-slate-950/70">
              {subCategory.regions.map((rk, colIdx) => {
                const isSticky = colIdx === 0;
                const isHighlightCol = rk === fromRegion || rk === toRegion;
                return (
                  <th
                    key={rk}
                    scope="col"
                    className={`whitespace-nowrap px-4 py-3 text-start text-xs font-semibold ${
                      isSticky
                        ? 'sticky start-0 z-10 bg-slate-50 shadow-[1px_0_0_0_rgba(226,232,240,1)] dark:bg-slate-950 dark:shadow-[1px_0_0_0_rgba(30,41,59,1)]'
                        : ''
                    } ${
                      isHighlightCol
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {REGIONS[rk].shortLabel}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {subCategory.rows.map((row, rowIdx) => {
              const isActive = rowIdx === selectedIndex;
              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectIndex(rowIdx)}
                  className={`cursor-pointer border-b border-slate-100 last:border-0 transition-colors dark:border-slate-800/70 ${
                    isActive
                      ? 'bg-emerald-50/90 font-semibold text-emerald-950 dark:bg-emerald-950/45 dark:text-emerald-100'
                      : 'hover:bg-slate-50 text-slate-700 dark:text-slate-300 dark:hover:bg-slate-800/40'
                  }`}
                >
                  {subCategory.regions.map((rk, colIdx) => {
                    const isSticky = colIdx === 0;
                    const isTarget = isActive && rk === toRegion;
                    return (
                      <td
                        key={rk}
                        className={`num-tabular whitespace-nowrap px-4 py-2.5 font-mono text-[13px] ${
                          isSticky
                            ? `sticky start-0 z-10 font-bold shadow-[1px_0_0_0_rgba(226,232,240,1)] dark:shadow-[1px_0_0_0_rgba(30,41,59,1)] ${
                                isActive
                                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                                  : 'bg-white text-slate-900 dark:bg-slate-900 dark:text-white'
                              }`
                            : ''
                        } ${
                          isTarget
                            ? 'text-emerald-700 dark:text-emerald-300 underline decoration-2 underline-offset-4'
                            : ''
                        }`}
                      >
                        {row.values[rk] ?? '—'}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
