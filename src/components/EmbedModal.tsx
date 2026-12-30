import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';

interface EmbedModalProps {
  open: boolean;
  embedUrl: string;
  onClose: () => void;
}

export function EmbedModal({ open, embedUrl, onClose }: EmbedModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const snippet = `<iframe src="${embedUrl}" width="100%" height="540" style="border:0;border-radius:12px;overflow:hidden;" loading="lazy" title="SizeConverterGlobal Widget"></iframe>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="embed-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="embed-modal-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              Copy Embed Code
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Free, lightweight, ad-free widget for Shopify stores, product pages, and blogs.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close embed modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4">
          <label
            htmlFor="scg-embed-code-field"
            className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            HTML iframe snippet
          </label>
          <textarea
            id="scg-embed-code-field"
            readOnly
            rows={4}
            value={snippet}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <a
            href={embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          >
            Preview widget URL
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="flex h-10 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied Snippet' : 'Copy Embed Code'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
