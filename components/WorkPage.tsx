import { notFound } from 'next/navigation';
import Link from 'next/link';
import ArtCard from './ArtCard';
import ArtGallery from './ArtGallery';
import Inquiry from './Inquiry';
import { getArtwork, getArtworks } from '../lib/artworks';
import { localePath, seriesLinkLabel, ui, type Locale } from '../lib/i18n';

export default function WorkPage({ slug, locale }: { slug: string; locale: Locale }) {
  const art = getArtwork(slug, locale);
  if (!art) notFound();
  const t = ui(locale).work;
  const related = getArtworks(locale).filter(a => a.seriesKey === art.seriesKey && a.slug !== art.slug).slice(0, 3);
  const worksHref = localePath(locale, '/works');
  return <div className="wrap page-space"><Link className="text-link small back-link" href={worksHref}>{t.back}</Link><div className="work-layout"><ArtGallery images={art.images} title={art.title} locale={locale}/><div className="work-info"><Link className="eyebrow" href={`${worksHref}?series=${art.seriesKey}`}>{seriesLinkLabel(locale, art.series)}</Link><h1>{art.title}</h1><dl>{art.year && <><dt>{t.year}</dt><dd>{art.year}</dd></>}{art.size && <><dt>{t.size}</dt><dd>{art.size}</dd></>}{art.medium && <><dt>{t.medium}</dt><dd>{art.medium}</dd></>}</dl><div className="purchase"><p>{t.price}</p><a className="button" href="#contact">{t.ask}</a><p className="secondary">{t.secondary}</p></div></div></div><Inquiry locale={locale} artwork={art.title} compact/><section className="section"><div className="section-heading"><h2>{t.sameSeries}</h2></div><div className="art-grid">{related.map(a => <ArtCard art={a} key={a.slug} locale={locale}/>)}</div></section></div>;
}
