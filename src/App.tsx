import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Compass, Download } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { ComparisonTable } from './components/ComparisonTable';
import { Footer } from './components/Footer';
import { GeoBanner } from './components/GeoBanner';
import { Header } from './components/Header';
import { LegalContent } from './components/LegalContent';
import { UniversalConverter } from './components/UniversalConverter';
import { getDataset, getSubCategory } from './data';
import { INSEAM_TIERS, MATERNITY_TRIMESTER_GUIDE } from './data/kidsMaternityPetite';
import {
  findRouteConfig,
  TRENDING_EXACT_SIZE_LINKS,
  TRENDING_GLOBAL_CONVERSIONS,
  TRENDING_KIDS_PRINTABLE_LINKS,
  TRENDING_PLUS_SIZE_CONVERSIONS,
} from './data/seoRoutes';
import {
  REGIONS,
  type FamilyMemberSize,
  type RegionKey,
  type SizeCategory,
} from './data/types';
import { EN_DICT } from './i18n/en';
import { loadDictionary } from './i18n/loader';
import {
  buildLocalizedPath,
  extractLocaleFromPath,
  getLocaleMeta,
  LOCALE_CODES,
  type LocaleMeta,
} from './i18n/locales';
import type { TranslationDict } from './i18n/types';
import { initAnalytics, trackPageView } from './utils/analytics';
import { applyDynamicSeo } from './utils/seo';

const BrandMatcher = lazy(() =>
  import('./components/BrandMatcher').then((m) => ({ default: m.BrandMatcher }))
);
const FamilyVault = lazy(() =>
  import('./components/FamilyVault').then((m) => ({ default: m.FamilyVault }))
);
const FindMyFitHelper = lazy(() =>
  import('./components/FindMyFitHelper').then((m) => ({ default: m.FindMyFitHelper }))
);
const PrintableSizers = lazy(() =>
  import('./components/PrintableSizers').then((m) => ({ default: m.PrintableSizers }))
);
const VisualRuler = lazy(() =>
  import('./components/VisualRuler').then((m) => ({ default: m.VisualRuler }))
);

function SectionSkeleton({ heightClass = 'h-48' }: { heightClass?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`${heightClass} w-full animate-pulse rounded-2xl border border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/60`}
    />
  );
}

const VAULT_STORAGE_KEY = 'scg_family_vault_v1';
const GEO_DISMISS_KEY = 'scg_geo_banner_dismissed';
const THEME_KEY = 'scg_theme';

function renderBoldProse(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function parseInitialParams() {
  const params = new URLSearchParams(window.location.search);
  const { locale, routePath } = extractLocaleFromPath(window.location.pathname);
  const route = findRouteConfig(routePath);

  const embedMode = params.get('embed') === 'true';
  const catParam = params.get('cat') as SizeCategory | null;
  const validCats: SizeCategory[] = [
    'shoes',
    'clothing',
    'plus-size',
    'big-tall',
    'kids',
    'maternity',
    'petite-tall',
    'bra',
    'ring',
    'hat',
    'glove',
    'belt',
  ];
  const category: SizeCategory =
    catParam && validCats.includes(catParam) ? catParam : route.category ?? 'shoes';

  const ds = getDataset(category);
  const genderParam = params.get('gender');
  const subCategory =
    genderParam && ds.subCategories.some((s) => s.id === genderParam)
      ? genderParam
      : route.subCategory && ds.subCategories.some((s) => s.id === route.subCategory)
      ? route.subCategory
      : ds.subCategories[0].id;

  const activeSub = getSubCategory(category, subCategory);
  const fromParam = params.get('from') as RegionKey | null;
  const fromRegion: RegionKey =
    fromParam && activeSub.regions.includes(fromParam)
      ? fromParam
      : route.defaultFrom && activeSub.regions.includes(route.defaultFrom)
      ? route.defaultFrom
      : activeSub.defaultFrom;

  const toRegion: RegionKey =
    route.defaultTo && activeSub.regions.includes(route.defaultTo) && route.defaultTo !== fromRegion
      ? route.defaultTo
      : activeSub.defaultTo !== fromRegion
      ? activeSub.defaultTo
      : activeSub.regions.find((r) => r !== fromRegion) ?? activeSub.defaultTo;

  const valParam = params.get('val');
  let selectedIndex = Math.min(route.defaultValIndex ?? 4, activeSub.rows.length - 1);
  if (valParam) {
    const matchIdx = activeSub.rows.findIndex(
      (r) => String(r.values[fromRegion] ?? '').toLowerCase() === valParam.toLowerCase()
    );
    if (matchIdx !== -1) selectedIndex = matchIdx;
  }

  const brandParam = params.get('brand');
  const sourceBrandId = brandParam || route.defaultBrandFrom || (category === 'clothing' ? 'zara' : 'nike');
  const targetBrandId = route.defaultBrandTo || (category === 'clothing' ? 'hm' : 'adidas');

  return {
    locale,
    routePath,
    route,
    embedMode,
    category,
    subCategory,
    fromRegion,
    toRegion,
    selectedIndex,
    sourceBrandId,
    targetBrandId,
  };
}

export default function App() {
  const initial = useMemo(() => parseInitialParams(), []);

  const [locale, setLocale] = useState<string>(initial.locale);
  const [routePath, setRoutePath] = useState<string>(initial.routePath);
  const [dict, setDict] = useState<TranslationDict>(EN_DICT);
  const [embedMode, setEmbedMode] = useState<boolean>(initial.embedMode);

  const [category, setCategory] = useState<SizeCategory>(initial.category);
  const [subCategoryId, setSubCategoryId] = useState<string>(initial.subCategory);
  const [fromRegion, setFromRegion] = useState<RegionKey>(initial.fromRegion);
  const [toRegion, setToRegion] = useState<RegionKey>(initial.toRegion);
  const [selectedIndex, setSelectedIndex] = useState<number>(initial.selectedIndex);
  const [sourceBrandId, setSourceBrandId] = useState<string>(initial.sourceBrandId);
  const [targetBrandId, setTargetBrandId] = useState<string>(initial.targetBrandId);

  const [vaultSavedFlash, setVaultSavedFlash] = useState(false);
  const [vaultEntries, setVaultEntries] = useState<FamilyMemberSize[]>(() => {
    try {
      const raw = localStorage.getItem(VAULT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

  const [geoSuggestion, setGeoSuggestion] = useState<LocaleMeta | null>(null);
  const [fitModalOpen, setFitModalOpen] = useState<boolean>(false);

  const currentRoute = useMemo(() => findRouteConfig(routePath), [routePath]);
  const activeSub = useMemo(
    () => getSubCategory(category, subCategoryId),
    [category, subCategoryId]
  );
  const activeRow = activeSub.rows[selectedIndex] ?? activeSub.rows[0];
  const hideAds = embedMode || Boolean(currentRoute.isLegalPage);

  // Lazy-load non-default locale dictionary
  useEffect(() => {
    let cancelled = false;
    loadDictionary(locale).then((loaded) => {
      if (!cancelled) setDict(loaded);
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  // Update dynamic SEO head metadata, hreflang cluster & JSON-LD schemas
  useEffect(() => {
    if (!embedMode) {
      initAnalytics();
      applyDynamicSeo(currentRoute, locale);
      trackPageView(buildLocalizedPath(locale, currentRoute.path), currentRoute.title);
    } else {
      const meta = getLocaleMeta(locale);
      document.documentElement.lang = meta.code;
      document.documentElement.dir = meta.dir;
    }
  }, [currentRoute, locale, embedMode]);

  // Persist Family Size Vault entries locally
  useEffect(() => {
    try {
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(vaultEntries));
    } catch {
      // ignore storage quota errors
    }
  }, [vaultEntries]);

  // Sync converter state to URL query parameters (without cluttering legal pages)
  useEffect(() => {
    if (currentRoute.isLegalPage) return;
    const params = new URLSearchParams(window.location.search);
    params.set('cat', category);
    params.set('gender', subCategoryId);
    params.set('from', fromRegion);
    const val = activeRow.values[fromRegion] ?? '';
    if (val) params.set('val', val);
    if (category === 'shoes' || category === 'clothing') {
      params.set('brand', sourceBrandId);
    } else {
      params.delete('brand');
    }
    if (embedMode) params.set('embed', 'true');

    const nextUrl = `${buildLocalizedPath(locale, routePath)}?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }, [
    category,
    subCategoryId,
    fromRegion,
    activeRow,
    sourceBrandId,
    locale,
    routePath,
    embedMode,
    currentRoute.isLegalPage,
  ]);

  // Non-intrusive browser-language suggestion banner on English root `/`
  useEffect(() => {
    if (embedMode || locale !== 'en' || routePath !== '/') return;
    try {
      if (localStorage.getItem(GEO_DISMISS_KEY)) return;
      const browserLang = (navigator.language || '').split('-')[0].toLowerCase();
      if (browserLang && browserLang !== 'en' && LOCALE_CODES.has(browserLang)) {
        setGeoSuggestion(getLocaleMeta(browserLang));
      }
    } catch {
      // ignore
    }
  }, [embedMode, locale, routePath]);

  // Handle browser back/forward navigation
  useEffect(() => {
    function handlePopState() {
      const next = parseInitialParams();
      setLocale(next.locale);
      setRoutePath(next.routePath);
      setEmbedMode(next.embedMode);
      setCategory(next.category);
      setSubCategoryId(next.subCategory);
      setFromRegion(next.fromRegion);
      setToRegion(next.toRegion);
      setSelectedIndex(next.selectedIndex);
      setSourceBrandId(next.sourceBrandId);
      setTargetBrandId(next.targetBrandId);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (targetRoutePath: string, overrideLocale?: string) => {
      const nextLocale = overrideLocale ?? locale;
      const nextRoute = findRouteConfig(targetRoutePath);
      setLocale(nextLocale);
      setRoutePath(nextRoute.path);

      if (nextRoute.category) {
        const ds = getDataset(nextRoute.category);
        const subId = nextRoute.subCategory ?? ds.subCategories[0].id;
        const sub = getSubCategory(nextRoute.category, subId);
        setCategory(nextRoute.category);
        setSubCategoryId(sub.id);
        setFromRegion(nextRoute.defaultFrom ?? sub.defaultFrom);
        setToRegion(nextRoute.defaultTo ?? sub.defaultTo);
        setSelectedIndex(Math.min(nextRoute.defaultValIndex ?? 4, sub.rows.length - 1));
        if (nextRoute.defaultBrandFrom) setSourceBrandId(nextRoute.defaultBrandFrom);
        if (nextRoute.defaultBrandTo) setTargetBrandId(nextRoute.defaultBrandTo);
      }

      const targetUrl = buildLocalizedPath(nextLocale, nextRoute.path);
      window.history.pushState(null, '', embedMode ? `${targetUrl}?embed=true` : targetUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [locale, embedMode]
  );

  const handleSelectLocale = useCallback(
    (code: string) => {
      setGeoSuggestion(null);
      try {
        localStorage.setItem(GEO_DISMISS_KEY, code);
      } catch {
        // ignore
      }
      const targetUrl = buildLocalizedPath(code, routePath);
      const search = window.location.search;
      setLocale(code);
      window.history.pushState(null, '', `${targetUrl}${search}`);
    },
    [routePath]
  );

  const handleDismissGeo = useCallback(() => {
    setGeoSuggestion(null);
    try {
      localStorage.setItem(GEO_DISMISS_KEY, 'dismissed');
    } catch {
      // ignore
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleChangeCategory = useCallback((nextCat: SizeCategory) => {
    const ds = getDataset(nextCat);
    const sub = ds.subCategories[0];
    setCategory(nextCat);
    setSubCategoryId(sub.id);
    setFromRegion(sub.defaultFrom);
    setToRegion(sub.defaultTo);
    setSelectedIndex(Math.min(4, sub.rows.length - 1));
    if (nextCat === 'clothing') {
      setSourceBrandId('zara');
      setTargetBrandId('hm');
    } else if (nextCat === 'shoes') {
      setSourceBrandId('nike');
      setTargetBrandId('adidas');
    }
  }, []);

  const handleChangeSubCategory = useCallback(
    (subId: string) => {
      const sub = getSubCategory(category, subId);
      setSubCategoryId(sub.id);
      if (!sub.regions.includes(fromRegion)) setFromRegion(sub.defaultFrom);
      if (!sub.regions.includes(toRegion)) setToRegion(sub.defaultTo);
      setSelectedIndex(Math.min(selectedIndex, sub.rows.length - 1));
    },
    [category, fromRegion, toRegion, selectedIndex]
  );

  const handleSwapRegions = useCallback(() => {
    setFromRegion(toRegion);
    setToRegion(fromRegion);
  }, [fromRegion, toRegion]);

  const handleAddVaultEntry = useCallback(
    (entry: Omit<FamilyMemberSize, 'id' | 'updatedAt'>) => {
      const newItem: FamilyMemberSize = {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        updatedAt: new Date().toISOString(),
      };
      setVaultEntries((prev) => [newItem, ...prev]);
    },
    []
  );

  const handleQuickSaveFromConverter = useCallback(() => {
    handleAddVaultEntry({
      memberName: 'My Saved Size',
      relation: 'Self',
      category,
      subCategory: activeSub.label,
      region: fromRegion,
      sizeValue: activeRow.values[fromRegion] ?? String(activeRow.measureCm),
      cmValue: String(activeRow.measureCm),
      brandNote:
        category === 'shoes' || category === 'clothing'
          ? `${sourceBrandId.toUpperCase()} ref`
          : undefined,
    });
    setVaultSavedFlash(true);
    setTimeout(() => setVaultSavedFlash(false), 1800);
  }, [handleAddVaultEntry, category, activeSub.label, fromRegion, activeRow, sourceBrandId]);

  const handleDeleteVaultEntry = useCallback((id: string) => {
    setVaultEntries((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleScrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {!embedMode && geoSuggestion && (
        <GeoBanner
          suggestedLocale={geoSuggestion}
          dict={dict}
          onAccept={handleSelectLocale}
          onDismiss={handleDismissGeo}
        />
      )}

      {!embedMode && (
        <Header
          locale={locale}
          dict={dict}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
          onSelectLocale={handleSelectLocale}
          onScrollToSection={handleScrollToSection}
        />
      )}

      <main
        className={`flex-1 mx-auto w-full ${
          embedMode ? 'max-w-[920px] p-3 sm:p-4' : 'max-w-[1200px] px-4 py-7 sm:px-6 sm:py-10'
        }`}
      >
        {/* Embed Mode renders a sleek, ad-free standalone converter widget */}
        {embedMode ? (
          <div className="space-y-4">
            <UniversalConverter
              category={category}
              subCategory={activeSub}
              fromRegion={fromRegion}
              toRegion={toRegion}
              selectedIndex={selectedIndex}
              dict={dict}
              embedMode
              onChangeCategory={handleChangeCategory}
              onChangeSubCategory={handleChangeSubCategory}
              onChangeFromRegion={setFromRegion}
              onChangeToRegion={setToRegion}
              onSwapRegions={handleSwapRegions}
              onSelectIndex={setSelectedIndex}
              onSaveToVault={handleQuickSaveFromConverter}
              vaultSavedFlash={vaultSavedFlash}
            />
            <div className="text-center text-[11px] text-slate-400">
              Powered by{' '}
              <a
                href="https://www.sizeconverterglobal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                SizeConverterGlobal.com
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
            {/* Primary Column */}
            <div className="space-y-7 min-w-0">
              {/* Breadcrumb + H1 + Featured Snippet Quick Answer Box */}
              <div className="no-print space-y-3">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-1 text-xs text-slate-500 dark:text-slate-400"
                >
                  {currentRoute.breadcrumb.map((b, i) => {
                    const last = i === currentRoute.breadcrumb.length - 1;
                    return (
                      <span key={b.path} className="inline-flex items-center gap-1">
                        {last ? (
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {b.name}
                          </span>
                        ) : (
                          <>
                            <a
                              href={b.path}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavigate(b.path);
                              }}
                              className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                            >
                              {b.name}
                            </a>
                            <ChevronRight className="h-3 w-3 opacity-60 rtl:rotate-180" />
                          </>
                        )}
                      </span>
                    );
                  })}
                </nav>

                <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white leading-tight">
                  {currentRoute.h1}
                </h1>

                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Last verified: <time dateTime={currentRoute.lastVerified ?? '2026-12-31'}>December 31, 2026</time>
                  {' · '}
                  <a
                    href="/editorial-policy/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate('/editorial-policy/');
                    }}
                    className="underline decoration-slate-300 underline-offset-2 hover:text-emerald-700 dark:decoration-slate-700 dark:hover:text-emerald-400"
                  >
                    Editorial standards &amp; ISO/EN/ASTM references
                  </a>
                </p>

                {/* Quick Answer Box (40-60 words directly below H1 for Featured Snippets / AI Overviews) */}
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3.5 text-sm leading-relaxed text-slate-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-slate-300">
                  <span className="me-2 font-semibold text-emerald-800 dark:text-emerald-300">
                    {dict.converter.quickAnswerLabel}:
                  </span>
                  {renderBoldProse(currentRoute.quickAnswer)}
                </div>

                {!currentRoute.isLegalPage && (
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setFitModalOpen(true)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 text-xs font-semibold text-emerald-800 hover:border-emerald-400 hover:bg-emerald-50 dark:border-emerald-900/70 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-emerald-950/50 transition-colors cursor-pointer"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      Find My Fit (3-Step Helper)
                    </button>
                    {currentRoute.adjacentLinks
                      .filter((l) => /previous|next|same|smaller|larger/i.test(l.meta))
                      .slice(0, 2)
                      .map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(l.href);
                          }}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-500 transition-colors"
                        >
                          {/previous|smaller/i.test(l.meta) ? '← ' : ''}
                          {l.label}
                          {/next|larger/i.test(l.meta) ? ' →' : ''}
                        </a>
                      ))}
                  </div>
                )}
              </div>

              {currentRoute.isLegalPage ? (
                <LegalContent route={currentRoute} />
              ) : currentRoute.pageType === 'sizer' ? (
                <>
                  <Suspense fallback={<SectionSkeleton heightClass="h-[460px]" />}>
                    <PrintableSizers defaultTab={currentRoute.defaultSizerTab ?? 'ring'} />
                  </Suspense>
                  <AdSlot slotId="1002003001" format="horizontal" hidden={hideAds} />
                </>
              ) : (
                <>
                  {/* 1. Universal Instant Size Converter (Hero Tool) */}
                  <div className="no-print">
                    <UniversalConverter
                      category={category}
                      subCategory={activeSub}
                      fromRegion={fromRegion}
                      toRegion={toRegion}
                      selectedIndex={selectedIndex}
                      dict={dict}
                      embedMode={false}
                      onChangeCategory={handleChangeCategory}
                      onChangeSubCategory={handleChangeSubCategory}
                      onChangeFromRegion={setFromRegion}
                      onChangeToRegion={setToRegion}
                      onSwapRegions={handleSwapRegions}
                      onSelectIndex={setSelectedIndex}
                      onSaveToVault={handleQuickSaveFromConverter}
                      vaultSavedFlash={vaultSavedFlash}
                    />
                  </div>

                  {/* AdSense Slot 1: Below Hero Converter */}
                  <AdSlot slotId="1002003001" format="horizontal" hidden={hideAds} />

                  {/* 2. CM / Inch Live Visual Ruler Slider */}
                  <div className="no-print">
                    <Suspense fallback={<SectionSkeleton heightClass="h-44" />}>
                      <VisualRuler
                        subCategory={activeSub}
                        selectedIndex={selectedIndex}
                        dict={dict}
                        onSelectIndex={setSelectedIndex}
                      />
                    </Suspense>
                  </div>

                  {/* 3. Interactive Brand-to-Brand Fit Matcher */}
                  <div className="no-print">
                    <Suspense fallback={<SectionSkeleton heightClass="h-64" />}>
                      <BrandMatcher
                        category={category}
                        subCategoryId={subCategoryId}
                        selectedIndex={selectedIndex}
                        sourceBrandId={sourceBrandId}
                        targetBrandId={targetBrandId}
                        dict={dict}
                        onChangeBrandCategory={(nextCat) => {
                          handleChangeCategory(nextCat);
                        }}
                        onChangeSourceBrand={setSourceBrandId}
                        onChangeTargetBrand={setTargetBrandId}
                        onSelectIndex={setSelectedIndex}
                      />
                    </Suspense>
                  </div>

                  {/* 3.5. Interactive 3-Step Find My Fit Quick Helper on hub/home routes */}
                  {(currentRoute.pageType === 'hub' || routePath === '/shoe-size-converter/' || routePath === '/clothing-size-converter/' || routePath === '/plus-size-converter/' || routePath === '/bra-size-converter/') && (
                    <div className="no-print">
                      <Suspense fallback={<SectionSkeleton heightClass="h-72" />}>
                        <FindMyFitHelper
                          defaultCategory={
                            category === 'bra'
                              ? 'bra'
                              : category === 'plus-size' || category === 'big-tall'
                              ? 'plus-size'
                              : category === 'clothing'
                              ? 'clothing'
                              : subCategoryId === 'women'
                              ? 'shoes-women'
                              : 'shoes-men'
                          }
                          onSaveToVault={handleAddVaultEntry}
                        />
                      </Suspense>
                    </div>
                  )}

                  {/* 4. Responsive Comparison Table with Sticky First Column */}
                  <div className="no-print">
                    <ComparisonTable
                      subCategory={activeSub}
                      fromRegion={fromRegion}
                      toRegion={toRegion}
                      selectedIndex={selectedIndex}
                      dict={dict}
                      onSelectIndex={setSelectedIndex}
                    />
                  </div>

                  {/* Specialized Maternity Trimester Shift / Petite & Tall Inseam Quick Reference */}
                  {category === 'maternity' && (
                    <section className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        Maternity Bra &amp; Belly-Band Transition by Trimester
                      </h2>
                      <div className="mt-4 overflow-x-auto">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-slate-200 text-start text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                              <th className="py-2 pe-4 text-start">Stage</th>
                              <th className="py-2 px-3 text-start">Band Shift</th>
                              <th className="py-2 px-3 text-start">Cup Shift</th>
                              <th className="py-2 ps-3 text-start">Belly / Fit Guidance</th>
                            </tr>
                          </thead>
                          <tbody>
                            {MATERNITY_TRIMESTER_GUIDE.map((row) => (
                              <tr key={row.stage} className="border-b border-slate-100 last:border-0 dark:border-slate-800/70">
                                <td className="py-2.5 pe-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">{row.stage}</td>
                                <td className="py-2.5 px-3 font-mono text-xs text-emerald-700 dark:text-emerald-400 whitespace-nowrap">{row.bandShift}</td>
                                <td className="py-2.5 px-3 font-mono text-xs text-indigo-700 dark:text-indigo-400 whitespace-nowrap">{row.cupShift}</td>
                                <td className="py-2.5 ps-3 text-xs text-slate-600 dark:text-slate-400">{row.bellyNote}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}

                  {category === 'petite-tall' && (
                    <section className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        Inseam Length Guide (Short, Regular, Long &amp; Extra Long)
                      </h2>
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {INSEAM_TIERS.map((tier) => (
                          <div key={tier.label} className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                            <div className="text-xs font-semibold text-slate-900 dark:text-white">{tier.label}</div>
                            <div className="num-tabular mt-1 font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">{tier.rangeIn}</div>
                            <div className="num-tabular font-mono text-xs text-slate-500 dark:text-slate-400">{tier.rangeCm}</div>
                            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{tier.height}</div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* AdSense Slot 2: Between Table and FAQs */}
                  <AdSlot slotId="1002003002" format="rectangle" hidden={hideAds} />

                  {/* 5. Family Size Vault (Print + PNG Export) */}
                  <Suspense fallback={<SectionSkeleton heightClass="h-56" />}>
                    <FamilyVault
                      entries={vaultEntries}
                      currentCategory={category}
                      currentSubCategory={activeSub.label}
                      currentRegion={fromRegion}
                      currentSizeVal={activeRow.values[fromRegion] ?? String(activeRow.measureCm)}
                      currentCmVal={String(activeRow.measureCm)}
                      dict={dict}
                      onAddEntry={handleAddVaultEntry}
                      onDeleteEntry={handleDeleteVaultEntry}
                    />
                  </Suspense>
                </>
              )}

              {/* 6. Visible FAQs (matched 1:1 with FAQPage JSON-LD schema) */}
              <section
                aria-label={dict.sections.faqTitle}
                className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {dict.sections.faqTitle}
                </h2>
                <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                  {currentRoute.faqs.map((faq) => (
                    <details key={faq.question} className="group py-3.5 first:pt-0 last:pb-0" open>
                      <summary className="cursor-pointer list-none font-semibold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4">
                        <span>{faq.question}</span>
                        <span className="text-xs text-slate-400 group-open:rotate-90 transition-transform shrink-0">
                          ›
                        </span>
                      </summary>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>

              {/* 6.5. Adjacent Sizes & Related Brands Interactive Hop Bar */}
              {!currentRoute.isLegalPage && currentRoute.pageType !== 'sizer' && (
                <section
                  aria-label="Adjacent Sizes & Related Brands"
                  className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Adjacent Sizes &amp; Related Brands
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Jump cleanly between neighboring sizes or compare competing brand lasts.
                      </p>
                    </div>
                    {category === 'kids' ? (
                      <a
                        href="/pin-kids-shoe-chart.png"
                        download="sizeconverterglobal-kids-shoe-chart.png"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 self-start"
                      >
                        <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        Save Pinterest Kids Shoe Chart (PNG)
                      </a>
                    ) : category === 'plus-size' || category === 'big-tall' ? (
                      <a
                        href="/pin-plus-size-chart.png"
                        download="sizeconverterglobal-plus-size-chart.png"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 self-start"
                      >
                        <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        Save Pinterest Plus Size Chart (PNG)
                      </a>
                    ) : category === 'ring' ? (
                      <a
                        href="/pin-ring-sizer.png"
                        download="sizeconverterglobal-ring-sizer-chart.png"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 self-start"
                      >
                        <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        Save Pinterest Ring Chart (PNG)
                      </a>
                    ) : category === 'shoes' ? (
                      <a
                        href="/pin-shoe-chart.png"
                        download="sizeconverterglobal-shoe-chart.png"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 self-start"
                      >
                        <Download className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        Save Pinterest Shoe Chart (PNG)
                      </a>
                    ) : null}
                  </div>

                  {/* Adjacent size quick stepper */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {selectedIndex > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(selectedIndex - 1)}
                        className="num-tabular inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-emerald-500 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                        {REGIONS[fromRegion].shortLabel}{' '}
                        {activeSub.rows[selectedIndex - 1]?.values[fromRegion] ??
                          activeSub.rows[selectedIndex - 1]?.measureCm}
                      </button>
                    )}

                    <span className="num-tabular inline-flex h-9 items-center rounded-lg bg-emerald-600 px-3.5 font-mono text-xs font-bold text-white">
                      {REGIONS[fromRegion].shortLabel} {activeRow.values[fromRegion] ?? activeRow.measureCm}
                      <span className="mx-1.5 opacity-70">=</span>
                      {REGIONS[toRegion].shortLabel} {activeRow.values[toRegion] ?? '—'}
                    </span>

                    {selectedIndex < activeSub.rows.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(selectedIndex + 1)}
                        className="num-tabular inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-emerald-500 transition-colors cursor-pointer"
                      >
                        {REGIONS[fromRegion].shortLabel}{' '}
                        {activeSub.rows[selectedIndex + 1]?.values[fromRegion] ??
                          activeSub.rows[selectedIndex + 1]?.measureCm}
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </button>
                    )}
                  </div>

                  {/* Related competing brand links */}
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
                    {(category === 'plus-size' || category === 'big-tall'
                      ? [
                          { label: 'Women Plus US to UK', href: '/plus-size-converter/women-us-to-uk/' },
                          { label: 'Women Plus US to EU', href: '/plus-size-converter/women-us-to-eu/' },
                          { label: 'Torrid Size Chart', href: '/plus-size-converter/torrid-size-chart/' },
                          { label: 'Big & Tall Chart', href: '/plus-size-converter/big-and-tall-chart/' },
                          { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/' },
                          { label: 'Wide-Calf Boot Chart', href: '/plus-size-converter/wide-calf-boot-chart/' },
                          { label: 'Plus Size Bra (38–54)', href: '/plus-size-converter/plus-size-bra-chart/' },
                        ]
                      : category === 'clothing'
                      ? [
                          { label: 'Zara to H&M', href: '/brand-size/zara-to-hm/' },
                          { label: "Levi's Waist Chart", href: '/brand-size/levis-waist-chart/' },
                          { label: "Levi's to Uniqlo", href: '/brand-size/levis-to-uniqlo/' },
                          { label: 'Plus Size Converter', href: '/plus-size-converter/' },
                          { label: 'Belt Size Converter', href: '/belt-size-converter/' },
                        ]
                      : [
                          { label: 'Nike to Adidas', href: '/brand-size/nike-to-adidas/' },
                          { label: 'Nike to New Balance', href: '/brand-size/nike-to-new-balance/' },
                          { label: 'Converse to Vans', href: '/brand-size/converse-to-vans/' },
                          { label: 'Asics to Nike', href: '/brand-size/asics-to-nike/' },
                          { label: 'Crocs Size Chart', href: '/brand-size/crocs-size-chart/' },
                          { label: 'Birkenstock Size Chart', href: '/brand-size/birkenstock-size-chart/' },
                          { label: 'Wide Shoe Width Chart', href: '/plus-size-converter/wide-shoe-width-chart/' },
                        ]
                    ).map((bLink) => (
                      <a
                        key={bLink.href}
                        href={bLink.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(bLink.href);
                        }}
                        className="font-medium text-indigo-700 hover:text-indigo-900 hover:underline dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        {bLink.label} →
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* 7. Trending Global & Plus Size Conversions (on `/`) */}
              {routePath === '/' && (
                <section
                  aria-label="Trending Global Conversions"
                  className="no-print rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Trending Global Conversions
                    </h2>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Top 16 highest-demand charts &amp; brand matchers
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
                    {TRENDING_GLOBAL_CONVERSIONS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.href);
                        }}
                        className="group flex flex-col border-b border-slate-100 py-2.5 last:border-0 lg:last:border-b dark:border-slate-800/70"
                      >
                        <span className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400 transition-colors">
                          {item.label}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {item.meta}
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Trending Plus Size &amp; Wide-Fit Conversions
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Curves, Big &amp; Tall, Torrid, 2E/4E/6E &amp; Wide-Calf Boots
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
                      {TRENDING_PLUS_SIZE_CONVERSIONS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="group flex flex-col border-b border-slate-100 py-2.5 last:border-0 lg:last:border-b dark:border-slate-800/70"
                        >
                          <span className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400 transition-colors">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.meta}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Kids, Maternity, Petite/Tall &amp; Printable Sizers
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Family sizing guides &amp; 1:1 print-calibrated rulers
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
                      {TRENDING_KIDS_PRINTABLE_LINKS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="group flex flex-col border-b border-slate-100 py-2.5 last:border-0 lg:last:border-b dark:border-slate-800/70"
                        >
                          <span className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400 transition-colors">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.meta}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Popular Exact-Size, Sister-Size &amp; Ring Conversions
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Direct featured-snippet pages with adjacent size links
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-4">
                      {TRENDING_EXACT_SIZE_LINKS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="group flex flex-col border-b border-slate-100 py-2.5 last:border-0 lg:last:border-b dark:border-slate-800/70"
                        >
                          <span className="text-sm font-medium text-slate-900 group-hover:text-emerald-700 dark:text-slate-100 dark:group-hover:text-emerald-400 transition-colors">
                            {item.label}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.meta}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Printable / Pinterest Reference Chart Pack (Explicit width/height to prevent CLS) */}
                  <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Save &amp; Pin Reference Chart Pack (1000×1500 PNG)
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        High-contrast printable quick guides for Pinterest &amp; offline use
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {[
                        { src: '/pin-shoe-chart.png', alt: 'International Shoe Size Chart US UK EU CM', label: 'Shoe Size Chart' },
                        { src: '/pin-kids-shoe-chart.png', alt: 'Kids and Baby Shoe Size Chart 0C to 7Y', label: 'Kids Shoe Chart' },
                        { src: '/pin-plus-size-chart.png', alt: 'Plus Size and Big and Tall Conversion Chart', label: 'Plus Size Chart' },
                        { src: '/pin-ring-sizer.png', alt: 'International Ring Size Chart US UK EU India MM', label: 'Ring Size Chart' },
                      ].map((pin) => (
                        <a
                          key={pin.src}
                          href={pin.src}
                          download
                          className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-colors hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-950"
                        >
                          <img
                            src={pin.src}
                            alt={pin.alt}
                            width={1000}
                            height={1500}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full aspect-[2/3] object-cover"
                          />
                          <div className="flex items-center justify-between px-2.5 py-2 text-[11px] font-semibold text-slate-700 group-hover:text-emerald-700 dark:text-slate-300 dark:group-hover:text-emerald-400">
                            <span className="truncate">{pin.label}</span>
                            <Download className="h-3 w-3 shrink-0" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* 8. Internal Links Block: Adjacent Routes & Trending Conversions */}
              <section className="no-print grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {dict.sections.adjacentTitle}
                  </h2>
                  <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800/70">
                    {currentRoute.adjacentLinks.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="flex items-center justify-between py-2.5 text-sm hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                        >
                          <span>
                            <span className="font-medium text-slate-900 dark:text-slate-100">
                              {item.label}
                            </span>
                            <span className="block text-xs text-slate-500 dark:text-slate-400">
                              {item.meta}
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 rtl:rotate-180" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {dict.sections.trendingTitle}
                  </h2>
                  <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800/70">
                    {currentRoute.trendingLinks.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.href);
                          }}
                          className="flex items-center justify-between py-2.5 text-sm hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                        >
                          <span>
                            <span className="font-medium text-slate-900 dark:text-slate-100">
                              {item.label}
                            </span>
                            <span className="block text-xs text-slate-500 dark:text-slate-400">
                              {item.meta}
                            </span>
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 rtl:rotate-180" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* Desktop Sidebar (Quick Conversions + Ad Slot + Regional Summary) */}
            <aside className="no-print space-y-6">
              {!hideAds && (
                <div className="lg:sticky lg:top-24 space-y-6">
                  <AdSlot slotId="1002003003" format="sidebar" hidden={hideAds} />

                  <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Quick Jump Converters
                    </h3>
                    <div className="mt-3 flex flex-col divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
                      {[
                        { label: 'Shoe Size Converter', path: '/shoe-size-converter/' },
                        { label: 'Clothing Size Converter', path: '/clothing-size-converter/' },
                        { label: 'Plus Size Converter', path: '/plus-size-converter/' },
                        { label: 'Big & Tall Size Chart', path: '/plus-size-converter/big-and-tall-chart/' },
                        { label: 'Kids & Baby Converter', path: '/kids-size-converter/' },
                        { label: 'Maternity Converter', path: '/maternity-size-converter/' },
                        { label: 'Petite & Tall Chart', path: '/petite-tall-size-converter/' },
                        { label: 'Printable Sizers Hub', path: '/printable-sizers/' },
                        { label: 'Bra Size Converter', path: '/bra-size-converter/' },
                        { label: 'Ring Size Converter', path: '/ring-size-converter/' },
                      ].map((link) => (
                        <a
                          key={link.path}
                          href={link.path}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(link.path);
                          }}
                          className={`py-2 transition-colors ${
                            routePath === link.path
                              ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                          }`}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  {!currentRoute.isLegalPage && (
                    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        Active Selection
                      </h3>
                      <div className="mt-2.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 num-tabular">
                        <div className="flex justify-between">
                          <span>Category</span>
                          <span className="font-semibold text-slate-900 dark:text-white capitalize">
                            {category} ({activeSub.label})
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>{REGIONS[fromRegion].shortLabel}</span>
                          <span className="font-mono font-bold text-slate-900 dark:text-white">
                            {activeRow.values[fromRegion] ?? '—'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>{REGIONS[toRegion].shortLabel}</span>
                          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                            {activeRow.values[toRegion] ?? '—'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Metric Length</span>
                          <span className="font-mono text-slate-900 dark:text-white">
                            {activeRow.measureCm} cm
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentRoute.isLegalPage && (
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Trust &amp; Policies
                  </h3>
                  <div className="mt-3 flex flex-col divide-y divide-slate-100 dark:divide-slate-800/70 text-sm">
                    {[
                      { label: 'About Us', path: '/about/' },
                      { label: 'Methodology', path: '/methodology/' },
                      { label: 'Editorial Policy', path: '/editorial-policy/' },
                      { label: 'Privacy Policy', path: '/privacy-policy/' },
                      { label: 'Terms of Service', path: '/terms/' },
                      { label: 'Contact', path: '/contact/' },
                    ].map((link) => (
                      <a
                        key={link.path}
                        href={link.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(link.path);
                        }}
                        className={`py-2 transition-colors ${
                          routePath === link.path
                            ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}
      </main>

      {!embedMode && <Footer onNavigate={handleNavigate} />}

      {fitModalOpen && (
        <Suspense fallback={null}>
          <FindMyFitHelper
            variant="modal"
            defaultCategory={
              category === 'bra'
                ? 'bra'
                : category === 'plus-size' || category === 'big-tall'
                ? 'plus-size'
                : category === 'clothing'
                ? 'clothing'
                : subCategoryId === 'women'
                ? 'shoes-women'
                : 'shoes-men'
            }
            onSaveToVault={handleAddVaultEntry}
            onClose={() => setFitModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
