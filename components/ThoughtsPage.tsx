import Link from 'next/link';
import { earlierThoughts, statementExcerpts } from '../lib/artist';
import { localePath, ui, type Locale } from '../lib/i18n';

export default function ThoughtsPage({ locale }: { locale: Locale }) {
  const t = ui(locale).thoughts;
  return <div className="wrap page-space">
    <div className="page-heading"><span className="eyebrow">{t.eyebrow}</span><h1>{t.title}</h1><p>{t.intro[0]}<br/>{t.intro[1]}</p></div>
    <div className="thoughts-list">
      <section aria-labelledby="statement-thoughts"><h2 className="thoughts-section-title" id="statement-thoughts">{t.statementTitle}</h2>
        {statementExcerpts[locale].map((text, i) => <blockquote className={i === 0 || i === 2 ? 'large-thought' : ''} key={text}>{text}</blockquote>)}
        <Link className="text-link small thoughts-full-link" href={`${localePath(locale, '/studio')}#about`}>{t.fullText}</Link>
      </section>
      <section className="earlier-thoughts" aria-labelledby="earlier-thoughts"><h2 className="thoughts-section-title" id="earlier-thoughts">{t.earlierTitle}</h2>
        {earlierThoughts[locale].map(text => <blockquote key={text}>{text}</blockquote>)}
      </section>
    </div>
    <Link className="text-link" href={localePath(locale, '/works')}>{t.back}</Link>
  </div>;
}
