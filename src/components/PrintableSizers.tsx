import { useEffect, useState } from 'react';
import { CreditCard, Printer, Ruler, Scissors } from 'lucide-react';
import { RING_SIZER_CIRCLES } from '../data/kidsMaternityPetite';

interface PrintableSizersProps {
  defaultTab?: 'ring' | 'foot' | 'tape';
}

const CREDIT_CARD_MM = 85.6;

export function PrintableSizers({ defaultTab = 'ring' }: PrintableSizersProps) {
  const [activeTab, setActiveTab] = useState<'ring' | 'foot' | 'tape'>(defaultTab);
  // Default CSS pixel density: 96 dpi / 25.4 mm per inch ≈ 3.7795 px/mm
  const [pxPerMm, setPxPerMm] = useState<number>(3.78);
  const [selectedRingIdx, setSelectedRingIdx] = useState<number>(4); // US 7 default

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const cardWidthPx = Math.round(CREDIT_CARD_MM * pxPerMm);
  const cardHeightPx = Math.round(53.98 * pxPerMm);
  const activeRing = RING_SIZER_CIRCLES[selectedRingIdx] ?? RING_SIZER_CIRCLES[4];

  return (
    <section
      aria-label="Interactive Printable Measurement Sizers"
      className="print-card rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Tab Header & Print CTA */}
      <div className="no-print flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="inline-flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('ring')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'ring'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Ring Sizer (1:1 Screen)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('foot')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'foot'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Foot Length Chart (A4)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tape')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'tape'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            Waist / Head Tape Strip
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
        >
          <Printer className="h-4 w-4" />
          Print at 100% Scale (A4 / Letter)
        </button>
      </div>

      <div className="p-5 sm:p-6">
        {/* 1. Ring Sizer (Screen & Paper Calibrated) */}
        {activeTab === 'ring' && (
          <div className="space-y-6">
            <div className="no-print rounded-xl border border-indigo-200/80 bg-indigo-50/60 p-4 sm:p-5 dark:border-indigo-900/50 dark:bg-indigo-950/25">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                <CreditCard className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Step 1: Calibrate Screen with Any Standard Credit Card (85.60 mm wide)
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Hold a standard debit/credit card or driver&apos;s license flat against the outline
                below and drag the slider until the left and right edges align exactly.
              </p>

              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="overflow-x-auto pb-1">
                  <div
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-600 bg-white text-center shadow-xs dark:border-indigo-400 dark:bg-slate-950 transition-[width,height] duration-75 shrink-0"
                    style={{ width: `${cardWidthPx}px`, height: `${cardHeightPx}px` }}
                  >
                    <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      85.60 mm × 53.98 mm
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-500">
                      Match card width here
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-2 min-w-[200px]">
                  <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-slate-300 num-tabular">
                    <span>Scale Calibration</span>
                    <span>{pxPerMm.toFixed(2)} px/mm ({Math.round((pxPerMm / 3.7795) * 100)}%)</span>
                  </div>
                  <input
                    type="range"
                    min={2.6}
                    max={5.4}
                    step={0.02}
                    value={pxPerMm}
                    onChange={(e) => setPxPerMm(parseFloat(e.target.value))}
                    aria-label="Calibrate screen scale using a standard 85.6mm credit card"
                    className="ruler-slider w-full"
                  />
                  <button
                    type="button"
                    onClick={() => setPxPerMm(3.78)}
                    className="text-[11px] font-semibold text-indigo-700 hover:underline dark:text-indigo-400 cursor-pointer"
                  >
                    Reset to default 96 DPI (100%)
                  </button>
                </div>
              </div>
            </div>

            {/* Active Ring Result Preview */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="num-tabular font-mono text-sm font-bold text-emerald-900 dark:text-emerald-200">
                Selected: US {activeRing.us} · UK {activeRing.uk} · EU {activeRing.eu} · India {activeRing.india}
              </div>
              <div className="num-tabular font-mono text-xs text-emerald-800 dark:text-emerald-300">
                Inner Ø {activeRing.diameterMm.toFixed(1)} mm · Circumference {activeRing.circumferenceMm.toFixed(1)} mm
              </div>
            </div>

            {/* 1:1 Screen & Print Ring Circles Grid */}
            <div className="print-only mb-2 text-xs text-slate-600">
              SizeConverterGlobal.com · Print at 100% scale (Actual Size / No Scaling). Verify 85.6 mm card line below.
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {RING_SIZER_CIRCLES.map((ring, idx) => {
                const diamPx = Math.round(ring.diameterMm * pxPerMm);
                const isSelected = idx === selectedRingIdx;
                return (
                  <button
                    key={ring.us}
                    type="button"
                    onClick={() => setSelectedRingIdx(idx)}
                    className={`flex flex-col items-center justify-center rounded-xl border p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/60 dark:border-emerald-500 dark:bg-emerald-950/30'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/40'
                    }`}
                  >
                    <div
                      className="flex items-center justify-center rounded-full border-2 border-slate-900 dark:border-emerald-400"
                      style={{ width: `${diamPx}px`, height: `${diamPx}px` }}
                    >
                      <span className="num-tabular font-mono text-[10px] font-bold text-slate-900 dark:text-white">
                        US {ring.us}
                      </span>
                    </div>
                    <div className="num-tabular mt-2 font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                      UK {ring.uk} · EU {ring.eu}
                    </div>
                    <div className="num-tabular font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      IN {ring.india} · {ring.diameterMm} mm
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Printable Foot Length Guide (A4 / US Letter) */}
        {activeTab === 'foot' && (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <Ruler className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
              <p>
                Print on <strong>A4 or US Letter paper at 100% scale (&ldquo;Actual Size&rdquo;)</strong>.
                Place the bottom heel line flush against a wall, stand barefoot with weight evenly
                balanced, and read the longest toe mark directly in centimeters and shoe size.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-950">
              <svg
                viewBox="0 0 760 220"
                className="w-full min-w-[680px]"
                aria-label="Printable foot length measurement guide from 0 to 30 cm"
              >
                {/* Heel Stop Line */}
                <line x1="40" y1="20" x2="40" y2="195" stroke="#059669" strokeWidth="4" />
                <text x="40" y="14" fontSize="12" fontWeight="bold" fill="#059669" fontFamily="monospace">
                  HEEL LINE (0 cm)
                </text>

                {/* Base Ruler Line */}
                <line x1="40" y1="120" x2="730" y2="120" stroke="#0f172a" strokeWidth="2" />

                {/* 0..30 cm ticks (23px per cm in SVG viewBox) */}
                {Array.from({ length: 61 }).map((_, half) => {
                  const cm = half * 0.5;
                  const x = 40 + cm * 23;
                  const isMajor = half % 2 === 0;
                  const h = isMajor ? 24 : 12;
                  return (
                    <g key={half}>
                      <line
                        x1={x}
                        x2={x}
                        y1={120 - h}
                        y2={120 + (isMajor ? 10 : 0)}
                        stroke={isMajor ? '#0f172a' : '#94a3b8'}
                        strokeWidth={isMajor ? 1.5 : 1}
                      />
                      {isMajor && cm % 2 === 0 && (
                        <text
                          x={x}
                          y="148"
                          textAnchor="middle"
                          fontSize="11"
                          fill="#0f172a"
                          fontFamily="monospace"
                          fontWeight="600"
                        >
                          {cm}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Direct Shoe Size Markers */}
                {[
                  { cm: 12.1, label: 'Toddler 5C', y: 48, color: '#4f46e5' },
                  { cm: 16.5, label: 'Kids 10C', y: 74, color: '#4f46e5' },
                  { cm: 21.6, label: '3Y / W5', y: 48, color: '#059669' },
                  { cm: 24.2, label: 'W8 / EU39', y: 74, color: '#059669' },
                  { cm: 27.3, label: 'M10 / EU44', y: 48, color: '#0f172a' },
                  { cm: 29.8, label: 'M13 / EU47.5', y: 74, color: '#0f172a' },
                ].map((mark) => {
                  const x = 40 + mark.cm * 23;
                  return (
                    <g key={mark.label}>
                      <line x1={x} x2={x} y1={mark.y + 6} y2={120} stroke={mark.color} strokeWidth="1" strokeDasharray="3,3" />
                      <circle cx={x} cy={mark.y + 6} r="3" fill={mark.color} />
                      <text x={x} y={mark.y} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={mark.color} fontFamily="sans-serif">
                        {mark.label}
                      </text>
                    </g>
                  );
                })}

                <text x="40" y="182" fontSize="11" fill="#475569" fontFamily="monospace">
                  Scale Verification: Distance from 0 cm to 10 cm must measure exactly 100 mm (3.94 in) when printed at 100%.
                </text>
                <text x="40" y="200" fontSize="10" fill="#64748b" fontFamily="sans-serif">
                  Inches: 1 in ≈ 2.54 cm · 4 in = 10.2 cm · 8 in = 20.3 cm · 10 in = 25.4 cm · 12 in = 30.5 cm
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* 3. Printable Waist / Chest / Head Tape Strip */}
        {activeTab === 'tape' && (
          <div className="space-y-5">
            <div className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <Scissors className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
              <p>
                Print on <strong>A4 or US Letter paper at 100% scale</strong>. Cut along the dashed
                borders and overlap the grey <strong>TAPE JOIN</strong> tabs to assemble a flexible
                home measuring tape for <strong>head, waist, chest, hip, or calf</strong> sizing.
              </p>
            </div>

            {[
              { title: 'Strip A (0 cm – 50 cm / 0" – 19.7")', startCm: 0, endCm: 50 },
              { title: 'Strip B (50 cm – 100 cm / 19.7" – 39.4")', startCm: 50, endCm: 100 },
              { title: 'Strip C (100 cm – 150 cm / 39.4" – 59.1")', startCm: 100, endCm: 150 },
            ].map((strip) => (
              <div
                key={strip.title}
                className="rounded-xl border-2 border-dashed border-slate-400 bg-white p-3 dark:border-slate-600 dark:bg-slate-950"
              >
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  <span>✂ {strip.title}</span>
                  <span className="font-mono text-slate-400">Glue/Tape Join →</span>
                </div>
                <div className="overflow-x-auto">
                  <svg
                    viewBox="0 0 760 66"
                    className="w-full min-w-[640px]"
                    aria-label={strip.title}
                  >
                    <rect x="0" y="0" width="760" height="66" fill="#ffffff" />
                    {Array.from({ length: 51 }).map((_, offset) => {
                      const cm = strip.startCm + offset;
                      const x = 18 + offset * 14.4;
                      const isTen = cm % 10 === 0;
                      const isFive = cm % 5 === 0 && !isTen;
                      return (
                        <g key={cm}>
                          <line
                            x1={x}
                            x2={x}
                            y1={0}
                            y2={isTen ? 26 : isFive ? 19 : 12}
                            stroke="#0f172a"
                            strokeWidth={isTen ? 1.8 : 1}
                          />
                          {(isTen || isFive) && (
                            <text
                              x={x}
                              y="40"
                              textAnchor="middle"
                              fontSize={isTen ? '10' : '9'}
                              fontWeight={isTen ? 'bold' : 'normal'}
                              fill="#0f172a"
                              fontFamily="monospace"
                            >
                              {cm}
                            </text>
                          )}
                          {cm % 10 === 0 && (
                            <text
                              x={x}
                              y="56"
                              textAnchor="middle"
                              fontSize="8.5"
                              fill="#059669"
                              fontFamily="monospace"
                            >
                              {(cm / 2.54).toFixed(1)}&quot;
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
