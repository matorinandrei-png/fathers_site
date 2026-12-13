import Link from 'next/link';
import { localePath, ui, type Locale } from '../lib/i18n';

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = ui(locale).notFound;
  return <div className="wrap page-space"><div className="page-heading"><span className="eyebrow">{t.eyebrow}</span><h1>{t.title}</h1><p>{t.text}</p><Link href={localePath(locale, '/works')} className="text-link">{t.link}</Link></div></div>;
}
