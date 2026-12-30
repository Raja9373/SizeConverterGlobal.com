import { EN_DICT } from './en';
import type { PartialTranslationDict, TranslationDict } from './types';

function mergeDict(partial?: PartialTranslationDict): TranslationDict {
  if (!partial) return EN_DICT;
  return {
    nav: { ...EN_DICT.nav, ...partial.nav },
    categories: { ...EN_DICT.categories, ...partial.categories },
    converter: { ...EN_DICT.converter, ...partial.converter },
    ruler: { ...EN_DICT.ruler, ...partial.ruler },
    brands: { ...EN_DICT.brands, ...partial.brands },
    table: { ...EN_DICT.table, ...partial.table },
    vault: { ...EN_DICT.vault, ...partial.vault },
    sections: { ...EN_DICT.sections, ...partial.sections },
    banner: { ...EN_DICT.banner, ...partial.banner },
    searchLanguage: partial.searchLanguage ?? EN_DICT.searchLanguage,
  };
}

const PACK_LOADERS: Record<string, () => Promise<{ PACK: Record<string, PartialTranslationDict> }>> = {
  // South & SE Asia
  hi: () => import('./dictionaries/southAsia'),
  bn: () => import('./dictionaries/southAsia'),
  id: () => import('./dictionaries/southAsia'),
  ms: () => import('./dictionaries/southAsia'),
  th: () => import('./dictionaries/southAsia'),
  vi: () => import('./dictionaries/southAsia'),
  // Romance
  es: () => import('./dictionaries/romance'),
  fr: () => import('./dictionaries/romance'),
  it: () => import('./dictionaries/romance'),
  pt: () => import('./dictionaries/romance'),
  ro: () => import('./dictionaries/romance'),
  // Germanic
  de: () => import('./dictionaries/germanic'),
  nl: () => import('./dictionaries/germanic'),
  sv: () => import('./dictionaries/germanic'),
  da: () => import('./dictionaries/germanic'),
  no: () => import('./dictionaries/germanic'),
  // RTL
  ar: () => import('./dictionaries/rtl'),
  ur: () => import('./dictionaries/rtl'),
  fa: () => import('./dictionaries/rtl'),
  he: () => import('./dictionaries/rtl'),
  // East Asia
  ja: () => import('./dictionaries/eastAsia'),
  ko: () => import('./dictionaries/eastAsia'),
  zh: () => import('./dictionaries/eastAsia'),
  // Slavic & Baltic
  ru: () => import('./dictionaries/slavicBaltic'),
  uk: () => import('./dictionaries/slavicBaltic'),
  pl: () => import('./dictionaries/slavicBaltic'),
  cs: () => import('./dictionaries/slavicBaltic'),
  sk: () => import('./dictionaries/slavicBaltic'),
  bg: () => import('./dictionaries/slavicBaltic'),
  hr: () => import('./dictionaries/slavicBaltic'),
  sl: () => import('./dictionaries/slavicBaltic'),
  sr: () => import('./dictionaries/slavicBaltic'),
  et: () => import('./dictionaries/slavicBaltic'),
  lv: () => import('./dictionaries/slavicBaltic'),
  lt: () => import('./dictionaries/slavicBaltic'),
  // Other EU / Eurasian
  tr: () => import('./dictionaries/otherEu'),
  fi: () => import('./dictionaries/otherEu'),
  hu: () => import('./dictionaries/otherEu'),
  el: () => import('./dictionaries/otherEu'),
};

const cache = new Map<string, TranslationDict>();
cache.set('en', EN_DICT);

export async function loadDictionary(locale: string): Promise<TranslationDict> {
  if (cache.has(locale)) return cache.get(locale)!;
  const loader = PACK_LOADERS[locale];
  if (!loader) return EN_DICT;
  try {
    const mod = await loader();
    const merged = mergeDict(mod.PACK[locale]);
    cache.set(locale, merged);
    return merged;
  } catch {
    return EN_DICT;
  }
}
