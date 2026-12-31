import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Globe, Moon, Search, Sun } from 'lucide-react';
import { SUPPORTED_LOCALES, getLocaleMeta } from '../i18n/locales';
import type { TranslationDict } from '../i18n/types';

interface HeaderProps {
  locale: string;
  dict: TranslationDict;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (routePath: string) => void;
  onSelectLocale: (code: string) => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Header({
  locale,
  dict,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectLocale,
  onScrollToSection,
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentMeta = getLocaleMeta(locale);

  const filteredLocales = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORTED_LOCALES;
    return SUPPORTED_LOCALES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    if (langOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [langOpen]);

  return (
    <header className="no-print sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/92">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="font-display whitespace-nowrap shrink-0 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          SizeConverter<span className="text-emerald-600 dark:text-emerald-400">Global</span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href="/shoe-size-converter/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/shoe-size-converter/');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors"
          >
            {dict.nav.shoes}
          </a>
          <a
            href="/clothing-size-converter/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/clothing-size-converter/');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors"
          >
            {dict.nav.clothing}
          </a>
          <a
            href="/plus-size-converter/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/plus-size-converter/');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors"
          >
            {dict.nav.plusSize}
          </a>
          <a
            href="/printable-sizers/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/printable-sizers/');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors"
          >
            {dict.nav.sizers}
          </a>
          <a
            href="/brand-size/nike-to-adidas/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/brand-size/nike-to-adidas/');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors"
          >
            {dict.nav.brands}
          </a>
          <button
            type="button"
            onClick={() => onScrollToSection('family-vault')}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors cursor-pointer"
          >
            {dict.nav.vault}
          </button>
          <a
            href="/methodology/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/methodology/');
            }}
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-white transition-colors"
          >
            {dict.nav.guides}
          </a>
        </nav>

        {/* Zone 3: Compact searchable Language Switcher + Theme toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-label="Select language"
              className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">{currentMeta.nativeName}</span>
              <span className="sm:hidden uppercase text-xs">{currentMeta.code}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60 shrink-0" />
            </button>

            {langOpen && (
              <div
                className="absolute end-0 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 z-50"
                role="menu"
              >
                <div className="border-b border-slate-200 p-2.5 dark:border-slate-800">
                  <div className="relative">
                    <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={dict.searchLanguage}
                      autoFocus
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 ps-9 pe-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto p-1.5">
                  {filteredLocales.length === 0 ? (
                    <p className="px-3 py-4 text-center text-xs text-slate-500">
                      No matching languages found.
                    </p>
                  ) : (
                    filteredLocales.map((loc) => {
                      const active = loc.code === locale;
                      return (
                        <button
                          key={loc.code}
                          type="button"
                          onClick={() => {
                            onSelectLocale(loc.code);
                            setLangOpen(false);
                            setQuery('');
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm transition-colors cursor-pointer ${
                            active
                              ? 'bg-emerald-50 text-emerald-800 font-semibold dark:bg-emerald-900/40 dark:text-emerald-300'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate">
                            {loc.nativeName}{' '}
                            <span className="text-xs font-normal text-slate-400">
                              ({loc.name})
                            </span>
                          </span>
                          <span className="font-mono text-xs uppercase text-slate-400 shrink-0 ms-2">
                            {loc.code}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
