import data from './artworks.json';
import { assetPath } from './paths';
import { artworkTranslation } from './artworkTranslations';
import { ui, type Locale } from './i18n';

export type SeriesKey = 'energy' | 'flowers';

export type Artwork = {
  slug: string;
  title: string;
  // Localized series name for display; seriesKey is language-independent.
  series: string;
  seriesKey: SeriesKey;
  year: number | null;
  size: string | null;
  medium: string | null;
  images: string[];
};

const localize = (art: typeof data[number], locale: Locale): Artwork => {
  const translation = artworkTranslation(art.slug, locale);
  return {
    slug: art.slug,
    title: translation?.title ?? (locale === 'en' ? art.titleEn : art.title),
    series: ui(locale).home.series[art.seriesKey as SeriesKey],
    seriesKey: art.seriesKey as SeriesKey,
    year: art.year,
    size: translation ? translation.size ?? null : locale === 'en' ? art.sizeEn : art.size,
    medium: translation ? translation.medium ?? null : locale === 'en' ? art.mediumEn : art.medium,
    images: art.images.map(assetPath),
  };
};

export const getArtworks = (locale: Locale): Artwork[] => data.map(art => localize(art, locale));
export const getArtwork = (slug: string, locale: Locale) => getArtworks(locale).find(a => a.slug === slug);
export const featuredSlugs = ['reaction', 'hello', 'night-lanterns'];
export const getFeatured = (locale: Locale) => featuredSlugs.map(slug => getArtwork(slug, locale)!);

