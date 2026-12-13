'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getArtworks, type SeriesKey } from '../lib/artworks';
import { ui, workCount, type Locale } from '../lib/i18n';
import ArtCard from './ArtCard';
type Filter = 'all' | SeriesKey;
export default function Catalog({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const params = useSearchParams();
  const initial = params.get('series');
  const [series, setSeries] = useState<Filter>(initial === 'energy' || initial === 'flowers' ? initial : 'all');
  const artworks = getArtworks(locale);
  const list = series === 'all' ? artworks : artworks.filter(a => a.seriesKey === series);
  const filters: [Filter, string][] = [['all', t.works.all], ['energy', t.home.series.energy], ['flowers', t.home.series.flowers]];
  return <><div className="catalog-toolbar"><div className="filters" aria-label={t.works.filterLabel}>{filters.map(([key, label]) => <button key={key} onClick={() => { setSeries(key); const u = new URL(window.location.href); if (key === 'all') u.searchParams.delete('series'); else u.searchParams.set('series', key); window.history.replaceState(null, '', u); }} aria-pressed={series === key}>{label}</button>)}</div><span>{workCount(locale, list.length)}</span></div><div className="art-grid catalog-grid">{list.map(a => <ArtCard key={a.slug} art={a} locale={locale}/>)}</div></>;
}

