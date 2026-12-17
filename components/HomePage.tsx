import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ArtCard from './ArtCard';
import Inquiry from './Inquiry';
import { assetPath } from '../lib/paths';
import { getArtwork, getFeatured } from '../lib/artworks';
import { galleryZoomLabel, localePath, ui, type Locale } from '../lib/i18n';

export default function HomePage({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const home = t.home;
  const hero = getArtwork('awakening', locale)!;
  const featured = getFeatured(locale);
  const energy = getArtwork('crossroads', locale)!;
  const flowers = getArtwork('night-lanterns', locale)!;
  const worksHref = localePath(locale, '/works');
  return <>
    <section className="hero wrap"><div className="hero-copy"><span className="eyebrow">{home.eyebrow}</span><h1>{home.nameLines[0]}<br/>{home.nameLines[1]}</h1><blockquote>{home.quote}</blockquote><Link className="text-link" href={worksHref}>{home.ctaWorks}</Link></div><figure className="hero-art"><Link href={localePath(locale, '/works/awakening')} aria-label={galleryZoomLabel(locale, hero.title)}><Image src={hero.images[0]} alt={home.heroAlt} width={1800} height={1200} sizes="(max-width: 760px) 100vw, 60vw" priority/></Link><figcaption><span>{home.heroTitle}</span><p>{home.heroMaterials}</p></figcaption></figure></section>
    <div className="manifesto wrap">{home.manifesto}</div>
    <section className="section wrap"><div className="section-heading"><h2>{home.featuredTitle}</h2><Link className="text-link small" href={worksHref}>{home.allWorks}</Link></div><div className="art-grid">{featured.map(a => <ArtCard key={a.slug} art={a} locale={locale}/>)}</div></section>
    <section className="section wrap"><div className="section-heading"><h2>{home.seriesTitle}</h2><p>{home.seriesSubtitle}</p></div><div className="series-grid"><Link href={`${worksHref}?series=energy`} className="series-item"><Image src={energy.images[0]} alt={home.seriesAlt.energy} width={1200} height={900} sizes="(max-width: 640px) 100vw, 50vw"/><div><h3>{home.series.energy}</h3><span>{home.seriesNotes.energy}</span></div></Link><Link href={`${worksHref}?series=flowers`} className="series-item"><Image src={flowers.images[0]} alt={home.seriesAlt.flowers} width={1200} height={900} sizes="(max-width: 640px) 100vw, 50vw"/><div><h3>{home.series.flowers}</h3><span>{home.seriesNotes.flowers}</span></div></Link></div></section>
    <section className="quote-section wrap"><span className="eyebrow">{home.thoughtsEyebrow}</span><blockquote>{home.thoughtsQuote}</blockquote><Link className="text-link small" href={localePath(locale, '/thoughts')}>{home.readThoughts}</Link></section>
    <section className="section studio-preview wrap"><div className="section-heading"><h2>{home.studioTitle}</h2></div><div className="studio-grid"><Image src={assetPath('/art/artist.webp')} alt={home.studioAlt} width={1800} height={1200} sizes="(max-width: 760px) 100vw, 65vw"/><div><span className="eyebrow">{home.studioEyebrow}</span><h3>{home.studioLines.map((line, i) => <Fragment key={line}>{line}{i < home.studioLines.length - 1 && <>{' '}<br/></>}</Fragment>)}</h3><Link className="text-link small" href={localePath(locale, '/studio')}>{home.studioLink}</Link></div></div></section><Inquiry locale={locale}/>
  </>;
}
