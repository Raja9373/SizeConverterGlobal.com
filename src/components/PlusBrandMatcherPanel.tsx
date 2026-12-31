import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  getPlusBraSisterSizes,
  PLUS_BRA_BANDS,
  PLUS_BRA_CUPS,
  PLUS_SIZE_BRANDS,
  TORRID_MATCH_ROWS,
} from '../data/plusSize';
import type { FitStatus } from '../data/types';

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

interface PlusBrandMatcherPanelProps {
  defaultTab?: 'torrid' | 'bra';
  onSelectSizeCm?: (cm: number) => void;
}

export function PlusBrandMatcherPanel({
  defaultTab = 'torrid',
  onSelectSizeCm,
}: PlusBrandMatcherPanelProps) {
  const [torridIdx, setTorridIdx] = useState<number>(3); // Torrid 2 = US 18–20 default
  const [brandQuery, setBrandQuery] = useState('');
  const [selectedBrandId, setSelectedBrandId] = useState('torrid');
  const [bandIdx, setBandIdx] = useState(2); // 42 band
  const [cupIdx, setCupIdx] = useState(2); // DDD/F
  const [toolTab, setToolTab] = useState<'torrid' | 'bra'>(defaultTab);

  const activeTorrid = TORRID_MATCH_ROWS[torridIdx] ?? TORRID_MATCH_ROWS[0];
  const selectedBrand =
    PLUS_SIZE_BRANDS.find((b) => b.id === selectedBrandId) ?? PLUS_SIZE_BRANDS[0];

  const filteredBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    if (!q) return PLUS_SIZE_BRANDS;
    return PLUS_SIZE_BRANDS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.range.toLowerCase().includes(q)
    );
  }, [brandQuery]);

  const activeBand = PLUS_BRA_BANDS[bandIdx] ?? PLUS_BRA_BANDS[0];
  const activeCup = PLUS_BRA_CUPS[cupIdx] ?? PLUS_BRA_CUPS[0];
  const sister = getPlusBraSisterSizes(bandIdx, cupIdx);

  return (
    <div className="mt-5 space-y-5">
      {/* Sub-mode switcher: Torrid Instant Matcher vs Plus Bra Sister-Size Calculator */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setToolTab('torrid')}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            toolTab === 'torrid'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Torrid (00–6) ↔ US / UK / EU Matcher
        </button>
        <button
          type="button"
          onClick={() => setToolTab('bra')}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            toolTab === 'bra'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Plus Bra Calculator (38–54 · D–K)
        </button>
      </div>

      {toolTab === 'torrid' ? (
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            {TORRID_MATCH_ROWS.map((row, idx) => (
              <button
                key={row.torrid}
                type="button"
                onClick={() => {
                  setTorridIdx(idx);
                  onSelectSizeCm?.(row.bustCm);
                }}
                className={`num-tabular h-10 min-w-[54px] rounded-lg border px-2.5 font-mono text-sm font-bold transition-colors cursor-pointer ${
                  idx === torridIdx
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                {row.torrid}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-slate-200/80 bg-slate-50 p-4 sm:p-5 md:grid-cols-[1fr_auto_1.6fr] md:items-center dark:border-slate-800 dark:bg-slate-950/70">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Torrid Numeric Size ({activeTorrid.letter})
              </div>
              <div className="num-tabular mt-0.5 font-mono text-3xl font-extrabold text-slate-900 dark:text-white">
                Size {activeTorrid.torrid}
              </div>
              <div className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                US {activeTorrid.us} · Bust {activeTorrid.bustCm} cm ({(activeTorrid.bustCm / 2.54).toFixed(0)}&quot;)
              </div>
            </div>

            <div className="hidden md:flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900">
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: 'US Standard', val: activeTorrid.us },
                { label: 'UK / AU', val: activeTorrid.uk },
                { label: 'EU / Europe', val: activeTorrid.eu },
                { label: 'India', val: activeTorrid.india },
                { label: 'Bust', val: `${activeTorrid.bustCm} cm / ${(activeTorrid.bustCm / 2.54).toFixed(0)}"` },
                { label: 'Waist', val: `${activeTorrid.waistCm} cm / ${(activeTorrid.waistCm / 2.54).toFixed(0)}"` },
                { label: 'Hips', val: `${activeTorrid.hipCm} cm / ${(activeTorrid.hipCm / 2.54).toFixed(0)}"` },
                { label: 'Letter Eq.', val: activeTorrid.letter },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{cell.label}</div>
                  <div className="num-tabular font-mono text-xs font-bold text-slate-900 dark:text-white">
                    {cell.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="scg-plus-bra-band"
                className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Band Size (US / UK 38–54)
              </label>
              <select
                id="scg-plus-bra-band"
                value={bandIdx}
                onChange={(e) => setBandIdx(Number(e.target.value))}
                className="num-tabular h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {PLUS_BRA_BANDS.map((b, i) => (
                  <option key={b.usUk} value={i}>
                    US/UK {b.usUk} · EU {b.eu} · FR {b.fr} · AU {b.au} ({b.underbustCm})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="scg-plus-bra-cup"
                className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Cup Size (D–K Extended)
              </label>
              <select
                id="scg-plus-bra-cup"
                value={cupIdx}
                onChange={(e) => setCupIdx(Number(e.target.value))}
                className="num-tabular h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {PLUS_BRA_CUPS.map((c, i) => (
                  <option key={c.us} value={i}>
                    US {c.us} / UK {c.uk} / EU {c.eu} (+{c.bustDiffIn} over band)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 p-4 sm:grid-cols-3 lg:grid-cols-6 dark:border-slate-800 dark:bg-slate-950/70">
            {[
              { label: 'US Size', val: `${activeBand.usUk}${activeCup.us.split(' ')[0]}` },
              { label: 'UK Size', val: `${activeBand.usUk}${activeCup.uk}` },
              { label: 'EU Size', val: `${activeBand.eu}${activeCup.eu}` },
              { label: 'FR Size', val: `${activeBand.fr}${activeCup.fr}` },
              { label: 'AU Size', val: `${activeBand.au}${activeCup.au}` },
              { label: 'India (IN)', val: `${activeBand.india}${activeCup.us.split(' ')[0]}` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</div>
                <div className="num-tabular font-mono text-base font-extrabold text-emerald-700 dark:text-emerald-400">
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <strong className="text-slate-900 dark:text-white">Sister Sizes (Same Cup Volume):</strong>{' '}
            {sister.smallerBand ? (
              <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                {sister.smallerBand} (snugger band)
              </span>
            ) : (
              '—'
            )}
            {' · '}
            {sister.largerBand ? (
              <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                {sister.largerBand} (looser band)
              </span>
            ) : (
              '—'
            )}
          </p>
        </div>
      )}

      {/* Selected Plus-Size Brand Intelligence Highlight */}
      <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/25">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {selectedBrand.name}
            </span>
            <span className="ms-2 text-xs text-slate-500 dark:text-slate-400">
              {selectedBrand.range} · {selectedBrand.category}
            </span>
          </div>
          <span className="num-tabular font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            {selectedBrand.confidenceScore}% fit confidence
          </span>
        </div>
        <p className={`mt-1 text-xs font-semibold ${fitTextClass(selectedBrand.fitStatus)}`}>
          {selectedBrand.fitBadge}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {selectedBrand.fitNote} <strong className="font-semibold">{selectedBrand.conversionTip}</strong>
        </p>
      </div>

      {/* 11-Brand Inclusive Directory */}
      <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Plus-Size, Big &amp; Tall &amp; Inclusive Brands ({filteredBrands.length} shown)
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              placeholder="Filter Torrid, DXL, ASOS Curve..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 ps-8 pe-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          {filteredBrands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBrandId(b.id)}
              className={`flex flex-col items-start rounded-lg px-2.5 py-2 text-start transition-colors cursor-pointer ${
                b.id === selectedBrand.id
                  ? 'bg-indigo-50 dark:bg-indigo-950/50'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className="flex w-full items-baseline justify-between gap-2 font-semibold text-slate-900 dark:text-white">
                <span className="truncate">{b.name}</span>
                <span className="num-tabular font-mono text-[11px] font-medium text-slate-400 shrink-0">
                  {b.confidenceScore}%
                </span>
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">{b.range}</span>
              <span className={`text-xs ${fitTextClass(b.fitStatus)}`}>{b.fitBadge}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
