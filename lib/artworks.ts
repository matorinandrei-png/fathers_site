import data from './artworks.json';
import { assetPath } from './paths';
import { artworkTranslation } from './artworkTranslations';
import { ui, type Locale } from './i18n';

export type SeriesKey = 'energy' | 'flowers';
export type ArtworkStatus = 'available' | 'reserved' | 'sold';

export const priceCurrency = 'EUR';
// Russian pages show the same retail prices in rubles at a fixed display rate.
// Base prices and the pricing formula stay in EUR; update this rate for RU.
export const rubPerEur = 90;
export const rubCurrency = 'RUB';
const statusValues: ArtworkStatus[] = ['available', 'reserved', 'sold'];

export type Artwork = {
  slug: string;
  title: string;
  // Localized series name for display; seriesKey is language-independent.
  series: string;
  seriesKey: SeriesKey;
  year: number | null;
  size: string | null;
  medium: string | null;
  // The artist's own text about the work, one entry per paragraph.
  // Empty when the artist has not written about the work yet.
  description: string[];
  // Retail price in the artwork currency. null means "price on request"
  // (for example when the size is not confirmed yet).
  price: number | null;
  currency: string;
  status: ArtworkStatus;
  images: string[];
};

// A work is only shown with a public price when it is both available and priced.
export const isPriced = (art: Artwork): art is Artwork & { price: number } =>
  art.status === 'available' && typeof art.price === 'number' && art.price > 0;

const priceLocales: Record<Locale, string> = {
  ru: 'ru-RU',
  en: 'en-GB',
  fr: 'fr-FR',
  es: 'es-ES',
};

export function formatPrice(price: number, locale: Locale, currency = priceCurrency): string {
  return new Intl.NumberFormat(priceLocales[locale], {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export const statusLabel = (status: ArtworkStatus, locale: Locale) => ui(locale).work.status[status];

export function priceLabel(art: Artwork, locale: Locale): string {
  const t = ui(locale).work;
  if (art.status === 'sold') return t.status.sold;
  if (art.status === 'reserved') return t.status.reserved;
  return isPriced(art) ? formatPrice(art.price, locale, art.currency) : t.price;
}

const localizePrice = (art: typeof data[number], locale: Locale) => {
  const price = typeof art.price === 'number' ? art.price : null;
  const currency = art.currency || priceCurrency;
  if (price === null || locale !== 'ru') return { price, currency };
  return { price: Math.round(price * rubPerEur), currency: rubCurrency };
};

const localize = (art: typeof data[number], locale: Locale): Artwork => {
  const translation = artworkTranslation(art.slug, locale);
  const displayPrice = localizePrice(art, locale);
  // Not every work has the artist's text yet, so the fields are optional in JSON.
  const descriptionRu = 'description' in art ? art.description : [];
  const descriptionEn = 'descriptionEn' in art ? art.descriptionEn : [];
  return {
    slug: art.slug,
    title: translation?.title ?? (locale === 'en' ? art.titleEn : art.title),
    series: ui(locale).home.series[art.seriesKey as SeriesKey],
    seriesKey: art.seriesKey as SeriesKey,
    year: art.year,
    size: translation ? translation.size ?? null : locale === 'en' ? art.sizeEn : art.size,
    medium: translation ? translation.medium ?? null : locale === 'en' ? art.mediumEn : art.medium,
    description: translation ? translation.description ?? [] : locale === 'en' ? descriptionEn : descriptionRu,
    price: displayPrice.price,
    currency: displayPrice.currency,
    status: statusValues.includes(art.status as ArtworkStatus) ? (art.status as ArtworkStatus) : 'available',
    images: art.images.map(assetPath),
  };
};

export const getArtworks = (locale: Locale): Artwork[] => data.map(art => localize(art, locale));
export const getArtwork = (slug: string, locale: Locale) => getArtworks(locale).find(a => a.slug === slug);
export const featuredSlugs = ['reaction', 'hello', 'night-lanterns'];
export const getFeatured = (locale: Locale) => featuredSlugs.map(slug => getArtwork(slug, locale)!);

