export type SizeCategory =
  | 'shoes'
  | 'clothing'
  | 'plus-size'
  | 'big-tall'
  | 'kids'
  | 'maternity'
  | 'petite-tall'
  | 'bra'
  | 'ring'
  | 'hat'
  | 'glove'
  | 'belt';

export type RegionKey =
  | 'us'
  | 'uk'
  | 'eu'
  | 'cm'
  | 'in_meas'
  | 'jp'
  | 'cn'
  | 'au'
  | 'it'
  | 'fr'
  | 'india'
  | 'intl'
  | 'torrid';

export interface RegionMeta {
  key: RegionKey;
  label: string;
  shortLabel: string;
  flag: string;
}

export const REGIONS: Record<RegionKey, RegionMeta> = {
  us: { key: 'us', label: 'US / Canada', shortLabel: 'US', flag: '🇺🇸' },
  uk: { key: 'uk', label: 'UK', shortLabel: 'UK', flag: '🇬🇧' },
  eu: { key: 'eu', label: 'EU / Europe', shortLabel: 'EU', flag: '🇪🇺' },
  cm: { key: 'cm', label: 'CM (Metric)', shortLabel: 'CM', flag: '📏' },
  in_meas: { key: 'in_meas', label: 'Inches', shortLabel: 'IN (")', flag: '📐' },
  jp: { key: 'jp', label: 'Japan (JP)', shortLabel: 'JP', flag: '🇯🇵' },
  cn: { key: 'cn', label: 'China (CN)', shortLabel: 'CN', flag: '🇨🇳' },
  au: { key: 'au', label: 'Australia (AU)', shortLabel: 'AU', flag: '🇦🇺' },
  it: { key: 'it', label: 'Italy (IT)', shortLabel: 'IT', flag: '🇮🇹' },
  fr: { key: 'fr', label: 'France (FR)', shortLabel: 'FR', flag: '🇫🇷' },
  india: { key: 'india', label: 'India (IN)', shortLabel: 'India', flag: '🇮🇳' },
  intl: { key: 'intl', label: 'International', shortLabel: 'INTL', flag: '🌐' },
  torrid: { key: 'torrid', label: 'Torrid (00–6)', shortLabel: 'Torrid', flag: '✦' },
};

export interface SizeRow {
  id: string;
  values: Partial<Record<RegionKey, string>>;
  /** Numeric anchor in centimeters (or mm for rings) for the visual ruler slider */
  measureCm: number;
  /** Optional display label override for secondary metric */
  measureNote?: string;
}

export interface SubCategoryData {
  id: string;
  label: string;
  measureLabel: string;
  measureUnit: 'cm' | 'mm';
  rulerMinCm: number;
  rulerMaxCm: number;
  rulerStepCm: number;
  regions: RegionKey[];
  defaultFrom: RegionKey;
  defaultTo: RegionKey;
  rows: SizeRow[];
}

export interface CategoryDataset {
  category: SizeCategory;
  label: string;
  shortLabel: string;
  subCategories: SubCategoryData[];
}

export type FitStatus = 'true' | 'small' | 'large' | 'narrow' | 'wide';

export interface BrandFitProfile {
  id: string;
  name: string;
  category: 'shoes' | 'clothing';
  subType: 'men' | 'women' | 'unisex';
  origin: string;
  /**
   * Offset relative to standard US baseline row index.
   * Positive means the brand RUNS SMALL (user should size UP by this offset to match standard fit).
   * Negative means the brand RUNS LARGE (user should size DOWN).
   */
  sizeOffset: number;
  fitStatus: FitStatus;
  fitBadge: string;
  fitNote: string;
  primaryRegion: RegionKey;
  widthsAvailable?: string;
  /** Fit confidence percentage (e.g., 94) based on grading consistency across lines */
  confidenceScore: number;
  confidenceLabel: 'High' | 'Good' | 'Varies by line';
}

export interface FamilyMemberSize {
  id: string;
  memberName: string;
  relation: 'Self' | 'Spouse / Partner' | 'Child' | 'Parent' | 'Gift';
  category: SizeCategory;
  subCategory: string;
  region: RegionKey;
  sizeValue: string;
  cmValue: string;
  brandNote?: string;
  /** Optional Plus Size / Wide-Fit profile measurements */
  isPlusProfile?: boolean;
  bustCm?: string;
  waistCm?: string;
  hipCm?: string;
  shoeWidth?: string;
  calfCm?: string;
  /** Optional Kids Growth Tracker fields */
  ageNote?: string;
  lastMeasured?: string;
  updatedAt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InternalLinkItem {
  label: string;
  href: string;
  meta: string;
}

export interface SeoRouteConfig {
  path: string;
  category?: SizeCategory;
  subCategory?: string;
  defaultFrom?: RegionKey;
  defaultTo?: RegionKey;
  defaultBrandFrom?: string;
  defaultBrandTo?: string;
  defaultValIndex?: number;
  defaultSizerTab?: 'ring' | 'foot' | 'tape';
  isLegalPage?: boolean;
  pageType: 'hub' | 'converter' | 'brand' | 'legal' | 'sizer';
  h1: string;
  /** Strictly 50–62 characters */
  title: string;
  /** Strictly 140–158 characters */
  description: string;
  /** Strictly 40–60 words for Featured Snippets / AI Overviews */
  quickAnswer: string;
  breadcrumb: { name: string; path: string }[];
  faqs: FaqItem[];
  adjacentLinks: InternalLinkItem[];
  trendingLinks: InternalLinkItem[];
  /** Optional ISO date string (YYYY-MM-DD) for content freshness tracking */
  lastVerified?: string;
}
