import { artistEmail } from './artist';
import { formatPrice, getArtworks, isPriced, type Artwork } from './artworks';
import { defaultLocale, localePath, locales, ui, type Locale } from './i18n';
import { basePath } from './paths';

// Canonical origin of the published site. When the site is built for the
// GitHub project Pages URL (NEXT_PUBLIC_BASE_PATH is set) the documented Pages
// origin is used unless NEXT_PUBLIC_SITE_URL overrides it. The custom-domain
// build uses the domain directly.
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
export const siteOrigin = configuredOrigin || (basePath ? 'https://mohoinad.github.io' : 'https://andrei-matorin.art');

// Absolute URL that keeps the deployment base path. Used for canonical links,
// hreflang and the sitemap so all of them agree with the published location.
export const absoluteUrl = (path: string) => `${siteOrigin}${basePath}${path.startsWith('/') ? path : `/${path}`}`;
// The site is exported with trailing slashes (out/works/index.html), so page
// URLs end with a slash to match the canonical location.
const canonicalPath = (path: string) => (path.endsWith('/') ? path : `${path}/`);
export const pageUrl = (locale: Locale, path = '/') => absoluteUrl(canonicalPath(localePath(locale, path)));
// Artwork image paths already include the base path through assetPath().
export const assetUrl = (path: string) => `${siteOrigin}${path}`;

export const defaultShareImage = '/art/og/cover.jpg';
export const artworkShareImage = (slug: string) => `/art/og/${slug}.jpg`;

// hreflang links for the same page in all four languages, fully absolute.
export const languageAlternates = (path = '/'): Record<string, string> => ({
  ...Object.fromEntries(locales.map(locale => [locale, pageUrl(locale, path)])),
  'x-default': pageUrl(defaultLocale, path),
});

export const ogAlternateLocales = (locale: Locale) =>
  locales.filter(other => other !== locale).map(other => ui(other).meta.ogLocale);

// Honest, factual description built only from data stored in the catalog:
// title, series, year, size, medium. Nothing is invented for search engines.
export function artworkDescription(art: Artwork, locale: Locale): string {
  const t = ui(locale).work;
  const colon = locale === 'fr' ? ' : ' : ': ';
  const details = [
    art.year ? `${t.year}${colon}${art.year}.` : '',
    art.size ? `${t.size}${colon}${art.size}.` : '',
    art.medium ? `${t.medium}${colon}${art.medium}.` : '',
  ].filter(Boolean).join(' ');
  const availability = art.status === 'sold'
    ? t.metaSold
    : art.status === 'reserved'
      ? t.metaReserved
      : isPriced(art)
        ? t.metaPrice.replace('{price}', formatPrice(art.price, locale, art.currency))
        : t.metaEnd;
  return [
    t.metaLead.replace('{title}', art.title).replace('{series}', art.series),
    details,
    availability,
  ].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

type SharePreview = { locale: Locale; path: string; title: string; description: string; image?: string; imageAlt?: string; section?: string };

export const openGraph = ({ locale, path, title, description, image = defaultShareImage, imageAlt, section }: SharePreview) => {
  const meta = ui(locale).meta;
  return {
    type: 'website' as const,
    url: pageUrl(locale, path),
    siteName: meta.titleDefault,
    title,
    description,
    locale: meta.ogLocale,
    alternateLocale: ogAlternateLocales(locale),
    images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: imageAlt ?? title }],
    ...(section ? { article: { section } } : {}),
  };
};

export const twitterCard = (title: string, description: string, image = defaultShareImage) => ({
  card: 'summary_large_image' as const,
  title,
  description,
  images: [absoluteUrl(image)],
});

// Schema.org identifiers shared by the site-wide graph and page-level graphs.
export const artistId = `${siteOrigin}/#artist`;
export const websiteId = `${siteOrigin}/#website`;

export function artistNode(locale: Locale) {
  const t = ui(locale);
  return {
    '@type': 'Person',
    '@id': artistId,
    name: t.meta.artistName,
    alternateName: t.meta.artistNameAlt,
    jobTitle: t.meta.jobTitle,
    description: t.meta.description,
    url: pageUrl(locale, '/'),
    image: absoluteUrl('/art/artist.webp'),
    email: `mailto:${artistEmail}`,
    workLocation: { '@type': 'Place', name: t.meta.location },
    knowsAbout: [t.works.eyebrow, t.home.series.energy, t.home.series.flowers],
  };
}

export function websiteNode(locale: Locale) {
  const meta = ui(locale).meta;
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: pageUrl(locale, '/'),
    name: meta.titleDefault,
    description: meta.description,
    inLanguage: locale,
    about: { '@id': artistId },
    publisher: { '@id': artistId },
  };
}

export const siteGraph = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@graph': [artistNode(locale), websiteNode(locale)],
});

export function artworkNode(art: Artwork, locale: Locale) {
  const url = pageUrl(locale, `/works/${art.slug}`);
  const availability = art.status === 'sold'
    ? 'SoldOut'
    : art.status === 'reserved'
      ? 'LimitedAvailability'
      : 'InStock';
  return {
    '@type': 'VisualArtwork',
    '@id': `${url}#artwork`,
    name: art.title,
    url,
    description: artworkDescription(art, locale),
    image: art.images.map(assetUrl),
    thumbnailUrl: assetUrl(art.images[0]),
    ...(art.year ? { dateCreated: String(art.year) } : {}),
    ...(art.medium ? { artMedium: art.medium } : {}),
    artform: 'Painting',
    inLanguage: locale,
    creator: { '@id': artistId },
    isPartOf: {
      '@type': 'CollectionPage',
      name: art.series,
      url: pageUrl(locale, '/works'),
    },
    offers: {
      '@type': 'Offer',
      url,
      availability: `https://schema.org/${availability}`,
      itemCondition: 'https://schema.org/NewCondition',
      businessFunction: 'https://schema.org/Sell',
      seller: { '@id': artistId },
      ...(isPriced(art) ? { price: art.price, priceCurrency: art.currency } : {}),
    },
  };
}

export function breadcrumbNode(art: Artwork, locale: Locale) {
  const t = ui(locale);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.footer.name, item: pageUrl(locale, '/') },
      { '@type': 'ListItem', position: 2, name: t.works.title, item: pageUrl(locale, '/works') },
      { '@type': 'ListItem', position: 3, name: art.title, item: pageUrl(locale, `/works/${art.slug}`) },
    ],
  };
}

export const artworkGraph = (art: Artwork, locale: Locale) => ({
  '@context': 'https://schema.org',
  '@graph': [artworkNode(art, locale), breadcrumbNode(art, locale)],
});

export function collectionGraph(locale: Locale) {
  const t = ui(locale);
  const artworks = getArtworks(locale);
  const url = pageUrl(locale, '/works');
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name: t.works.title,
    description: t.works.metaDescription,
    url,
    inLanguage: locale,
    about: { '@id': artistId },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: artworks.length,
      itemListElement: artworks.map((art, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: pageUrl(locale, `/works/${art.slug}`),
        name: art.title,
      })),
    },
  };
}

export function studioGraph(locale: Locale) {
  const t = ui(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: t.studio.metaTitle,
    description: t.studio.metaDescription,
    url: pageUrl(locale, '/studio'),
    inLanguage: locale,
    mainEntity: { '@id': artistId },
  };
}
