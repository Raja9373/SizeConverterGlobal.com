export interface LocaleMeta {
  code: string;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  defaultRegion?: string;
}

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', defaultRegion: 'us' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr', defaultRegion: 'india' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr', defaultRegion: 'fr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl', defaultRegion: 'eu' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr', defaultRegion: 'jp' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr', defaultRegion: 'jp' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr', defaultRegion: 'cn' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr', defaultRegion: 'it' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', dir: 'ltr', defaultRegion: 'uk' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr', defaultRegion: 'india' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', dir: 'rtl', defaultRegion: 'india' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', dir: 'rtl', defaultRegion: 'eu' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', dir: 'rtl', defaultRegion: 'eu' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'cs', name: 'Czech', nativeName: 'Čeština', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'sr', name: 'Serbian', nativeName: 'Српски', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', dir: 'ltr', defaultRegion: 'eu' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', dir: 'ltr', defaultRegion: 'eu' },
];

export const LOCALE_CODES = new Set(SUPPORTED_LOCALES.map((l) => l.code));

export function getLocaleMeta(code: string): LocaleMeta {
  return SUPPORTED_LOCALES.find((l) => l.code === code) ?? SUPPORTED_LOCALES[0];
}

export function extractLocaleFromPath(pathname: string): {
  locale: string;
  routePath: string;
} {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && LOCALE_CODES.has(parts[0]) && parts[0] !== 'en') {
    const rest = parts.slice(1).join('/');
    return {
      locale: parts[0],
      routePath: rest ? `/${rest}/` : '/',
    };
  }
  const joined = parts.join('/');
  return {
    locale: 'en',
    routePath: joined ? `/${joined}/` : '/',
  };
}

export function buildLocalizedPath(locale: string, routePath: string): string {
  const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
  const withSlash = cleanRoute.endsWith('/') ? cleanRoute : `${cleanRoute}/`;
  if (!locale || locale === 'en') return withSlash;
  return `/${locale}${withSlash}`;
}
