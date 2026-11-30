export type Locale = 'id' | 'en';

export const locales: Locale[] = ['id', 'en'];
export const defaultLocale: Locale = 'id';

export const localeNames: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

export const localeFlags: Record<Locale, string> = {
  id: '🇮🇩',
  en: '🇺🇸',
};

/**
 * Get alternate URLs for hreflang tags
 */
export function getAlternateUrls(pathname: string, siteUrl: string): Record<Locale, string> {
  // Remove current locale from path
  const pathWithoutLocale = pathname.replace(/^\/(id|en)/, '');
  
  return {
    id: `${siteUrl}/id${pathWithoutLocale}`,
    en: `${siteUrl}/en${pathWithoutLocale}`,
  };
}

