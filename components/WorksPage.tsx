import { Fragment, Suspense } from 'react';
import Catalog from './Catalog';
import JsonLd from './JsonLd';
import { collectionGraph } from '../lib/seo';
import { ui, type Locale } from '../lib/i18n';

export default function WorksPage({ locale }: { locale: Locale }) {
  const t = ui(locale).works;
  // Every intro line is its own line in one paragraph, so the copy can grow
  // without touching the layout.
  const intro = t.intro.map((line, index) => <Fragment key={index}>{index > 0 && <br/>}{line}</Fragment>);
  return <div className="wrap page-space"><JsonLd data={collectionGraph(locale)}/><div className="page-heading"><span className="eyebrow">{t.eyebrow}</span><h1>{t.title}</h1><p>{intro}</p></div><Suspense fallback={<p>{t.loading}</p>}><Catalog locale={locale}/></Suspense><p className="catalog-note">{t.note}</p></div>;
}
