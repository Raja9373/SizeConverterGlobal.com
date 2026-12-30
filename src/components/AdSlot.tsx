interface AdSlotProps {
  slotId: string;
  format: 'horizontal' | 'rectangle' | 'sidebar';
  hidden?: boolean;
}

export function AdSlot({ slotId, format, hidden }: AdSlotProps) {
  if (hidden) return null;

  const sizeClass =
    format === 'horizontal'
      ? 'min-h-[90px] w-full'
      : format === 'sidebar'
      ? 'min-h-[250px] w-full'
      : 'min-h-[120px] w-full';

  return (
    <aside
      aria-label="Advertisement"
      data-ad-client="ca-pub-9048615701580913"
      data-ad-slot={slotId}
      className={`no-print flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-100/60 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-900/40 ${sizeClass}`}
    >
      <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
        Advertisement · Google AdSense ({slotId})
      </span>
      <span className="mt-0.5 font-mono text-[10px] text-slate-400/80 dark:text-slate-600">
        pub-9048615701580913 · Responsive slot
      </span>
    </aside>
  );
}
