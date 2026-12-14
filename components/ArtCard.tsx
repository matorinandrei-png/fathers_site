import Image from 'next/image';
import Link from 'next/link';
import { priceLabel, type Artwork } from '../lib/artworks';
import { localePath, workTitleAlt, type Locale } from '../lib/i18n';
export default function ArtCard({ art, locale }: { art: Artwork; locale: Locale }) {
  const href = localePath(locale, '/works/' + art.slug);
  const muted = art.status !== 'available' || art.price === null;
  return <article className="art-card">
    <Link href={href} className="art-image"><Image src={art.images[0]} alt={workTitleAlt(locale, art.title)} width={1200} height={900} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"/></Link>
    <div className="art-caption">
      <h3><Link href={href}>{art.title}</Link></h3>
      <p>{[art.year, art.size].filter(Boolean).join(' · ')}</p>
      <p className={`art-price${muted ? ' is-muted' : ''}`}>{priceLabel(art, locale)}</p>
    </div>
  </article>;
}

