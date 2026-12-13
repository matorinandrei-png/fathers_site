import type { Metadata } from 'next';
import { defaultLocale, localePath, locales, ui, type Locale } from './i18n';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://andrei-matorin.art';

export function siteMetadata(locale: Locale): Metadata {
  const { meta } = ui(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.titleDefault, template: meta.titleTemplate },
    description: meta.description,
  };
}

// hreflang links for the same page in all four languages.
export function languageAlternates(path = '/'): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map(locale => [locale, localePath(locale, path)])),
    'x-default': localePath(defaultLocale, path),
  };
}

export const languageMetadata = (path = '/'): Metadata => ({ alternates: { languages: languageAlternates(path) } });

export const pageMetadata = (locale: Locale, path: string, title: string, description?: string): Metadata => ({
  title,
  ...(description ? { description } : {}),
  alternates: { languages: languageAlternates(path) },
});
