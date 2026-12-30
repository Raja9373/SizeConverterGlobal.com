import { X } from 'lucide-react';
import type { LocaleMeta } from '../i18n/locales';
import type { TranslationDict } from '../i18n/types';

interface GeoBannerProps {
  suggestedLocale: LocaleMeta;
  dict: TranslationDict;
  onAccept: (code: string) => void;
  onDismiss: () => void;
}

export function GeoBanner({ suggestedLocale, dict, onAccept, onDismiss }: GeoBannerProps) {
  return (
    <div
      role="region"
      aria-label="Language suggestion"
      className="no-print border-b border-emerald-200 bg-emerald-50/90 dark:border-emerald-900/60 dark:bg-emerald-950/50"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 text-sm">
        <p className="text-slate-800 dark:text-slate-200">
          {dict.banner.switchPrompt}{' '}
          <strong className="font-semibold">
            {suggestedLocale.nativeName} ({suggestedLocale.name})
          </strong>
          .
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onAccept(suggestedLocale.code)}
            className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Switch to {suggestedLocale.nativeName}
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label={dict.banner.dismissBtn}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-emerald-100 dark:text-slate-300 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
