import { notFound } from 'next/navigation';
import Link from 'next/link';
import ArtCard from './ArtCard';
import ArtGallery from './ArtGallery';
import Inquiry from './Inquiry';
import JsonLd from './JsonLd';
import ShareWork from './ShareWork';
import { formatPrice, getArtwork, getArtworks, isPriced, statusLabel } from '../lib/artworks';
import { localePath, seriesLinkLabel, ui, type Locale } from '../lib/i18n';
import { artworkGraph, artworkShareImage, absoluteUrl, pageUrl } from '../lib/seo';

export default function WorkPage({ slug, locale }: { slug: string; locale: Locale }) {
  const art = getArtwork(slug, locale);
  if (!art) notFound();
  const t = ui(locale).work;
  const related = getArtworks(locale).filter(a => a.seriesKey === art.seriesKey && a.slug !== art.slug).slice(0, 3);
  const worksHref = localePath(locale, '/works');
  const price = isPriced(art) ? art.price : null;
  const note = art.status === 'sold'
    ? t.soldNote
    : art.status === 'reserved'
      ? t.reservedNote
      : price !== null
        ? t.priceNote
        : t.secondary;
  const cta = art.status === 'sold' || art.status === 'reserved' ? t.askSimilar : price !== null ? t.buy : t.ask;
  return <div className="wrap page-space">
    <JsonLd data={artworkGraph(art, locale)}/>
    <Link className="text-link small back-link" href={worksHref}>{t.back}</Link>
    <div className="work-layout">
      <ArtGallery images={art.images} title={art.title} locale={locale}/>
      <div className="work-info">
        <Link className="eyebrow" href={`${worksHref}?series=${art.seriesKey}`}>{seriesLinkLabel(locale, art.series)}</Link>
        <h1>{art.title}</h1>
        <dl>
          {art.year && <><dt>{t.year}</dt><dd>{art.year}</dd></>}
          {art.size && <><dt>{t.size}</dt><dd>{art.size}</dd></>}
          {art.medium && <><dt>{t.medium}</dt><dd>{art.medium}</dd></>}
        </dl>
        <div className="purchase">
          {art.status !== 'available' && <p className="purchase-status">{statusLabel(art.status, locale)}</p>}
          {art.status === 'available' && (price !== null
            ? <p className="purchase-price">{formatPrice(price, locale, art.currency)}</p>
            : <p>{t.price}</p>)}
          <a className="button" href="#contact">{cta}</a>
          <p className="secondary">{note}</p>
        </div>
        <ShareWork locale={locale} url={pageUrl(locale, `/works/${art.slug}`)} image={absoluteUrl(artworkShareImage(art.slug))} title={art.title}/>
      </div>
    </div>
    {art.description.length > 0 && <section className="work-description">
      <h2>{t.about}</h2>
      {art.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </section>}
    <Inquiry locale={locale} artwork={art.title} compact/>
    <section className="section">
      <div className="section-heading"><h2>{t.sameSeries}</h2></div>
      <div className="art-grid">{related.map(a => <ArtCard art={a} key={a.slug} locale={locale}/>)}</div>
    </section>
  </div>;
}
