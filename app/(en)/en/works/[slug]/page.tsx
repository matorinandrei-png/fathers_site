import type { Metadata } from 'next';
import WorkPage from '../../../../../components/WorkPage';
import artworks from '../../../../../lib/artworks.json';
import { getArtwork } from '../../../../../lib/artworks';
import { ui } from '../../../../../lib/i18n';
import { pageMetadata } from '../../../../../lib/meta';

export const dynamicParams = false;

export function generateStaticParams() {
  return artworks.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const art = getArtwork(slug, 'en');
  return pageMetadata('en', `/works/${slug}`, art?.title ?? ui('en').work.notFound);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <WorkPage slug={(await params).slug} locale="en"/>;
}
