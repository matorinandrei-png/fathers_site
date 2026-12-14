import type { Metadata } from 'next';
import WorkPage from '../../../../../components/WorkPage';
import artworks from '../../../../../lib/artworks.json';
import { workMetadata } from '../../../../../lib/meta';

export const dynamicParams = false;

export function generateStaticParams() {
  return artworks.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return workMetadata('en', (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <WorkPage slug={(await params).slug} locale="en"/>;
}
