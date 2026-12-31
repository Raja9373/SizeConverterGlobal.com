export interface TranslationDict {
  nav: {
    shoes: string;
    clothing: string;
    plusSize: string;
    sizers: string;
    brands: string;
    vault: string;
    guides: string;
  };
  categories: {
    shoes: string;
    clothing: string;
    'plus-size': string;
    'big-tall': string;
    kids: string;
    maternity: string;
    'petite-tall': string;
    bra: string;
    ring: string;
    hat: string;
    glove: string;
    belt: string;
  };
  converter: {
    fromRegion: string;
    toRegion: string;
    selectSize: string;
    swap: string;
    copyLink: string;
    copied: string;
    saveToVault: string;
    saved: string;
    embedWidget: string;
    allRegionsTitle: string;
    quickAnswerLabel: string;
    resultSummary: string;
  };
  ruler: {
    title: string;
    subtitle: string;
    recommendedSize: string;
  };
  brands: {
    title: string;
    subtitle: string;
    currentBrand: string;
    targetBrand: string;
    yourSize: string;
    recommendedFit: string;
  };
  table: {
    title: string;
    clickHint: string;
  };
  vault: {
    title: string;
    subtitle: string;
    addMember: string;
    printCard: string;
    downloadPng: string;
    emptyTitle: string;
    emptyDesc: string;
    localNote: string;
  };
  sections: {
    faqTitle: string;
    adjacentTitle: string;
    trendingTitle: string;
  };
  banner: {
    switchPrompt: string;
    switchBtn: string;
    dismissBtn: string;
  };
  searchLanguage: string;
}

export type PartialTranslationDict = {
  [K in keyof TranslationDict]?: Partial<TranslationDict[K]>;
};
