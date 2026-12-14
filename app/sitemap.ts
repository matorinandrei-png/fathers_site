import type { MetadataRoute } from 'next';
import { getArtworks } from '../lib/artworks';
import { assetUrl, languageAlternates, pageUrl } from '../lib/seo';
import { locales } from '../lib/i18n';

type Page = { path: string; priority: number; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly' };

const pages: Page[] = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/works', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/studio', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/thoughts', priority: 0.5, changeFrequency: 'monthly' },
];

// Static export turns this into out/sitemap.xml. Every language variant of
// every page is listed, with absolute hreflang alternates and the artwork
// photographs attached as image sitemap entries.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const artworks = getArtworks('ru');
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      entries.push({
        url: pageUrl(locale, page.path),
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages: languageAlternates(page.path) },
      });
    }
    for (const art of artworks) {
      const path = `/works/${art.slug}`;
      entries.push({
        url: pageUrl(locale, path),
        lastModified,
        changeFrequency: 'yearly',
        priority: 0.8,
        alternates: { languages: languageAlternates(path) },
        images: art.images.map(assetUrl),
      });
    }
  }

  return entries;
}
