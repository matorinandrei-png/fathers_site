import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from './JsonLd';
import { assetPath } from '../lib/paths';
import { artistEmail, artistStatements } from '../lib/artist';
import { studioGraph } from '../lib/seo';
import { localePath, ui, type Locale } from '../lib/i18n';

export default function StudioPage({ locale }: { locale: Locale }) {
  const t = ui(locale).studio;
  return <div className="wrap page-space">
    <JsonLd data={studioGraph(locale)}/>
    <div className="page-heading">
      <span className="eyebrow">{t.eyebrow}</span>
      <h1>{t.title}</h1>
      <p>{t.intro[0]}<br/>{t.intro[1]}</p>
      <p className="studio-location">{t.location}</p>
      <a className="text-link small studio-about-link" href="#about">{t.aboutLink}</a>
    </div>
    <Image className="studio-cover" src={assetPath('/art/artist.webp')} alt={t.coverAlt} width={1800} height={1200} priority sizes="100vw"/>
    <article className="author-statement" id="about" aria-labelledby="about-title">
      <header className="author-statement-heading">
        <span className="eyebrow">{t.statementEyebrow}</span>
        <h2 id="about-title">{t.statementTitle}</h2>
        <p className="statement-lead">{t.lead}</p>
      </header>
      <div className="statement-body">
        {artistStatements[locale].map(section => <section key={section.title}>
          <h3>{section.title}</h3>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
        <div className="statement-signature"><span>{ui(locale).footer.name}</span><a href={'mailto:' + artistEmail}>{artistEmail}</a></div>
        <Link className="text-link small" href={localePath(locale, '/thoughts')}>{t.thoughtsLink}</Link>
      </div>
    </article>
    <div className="studio-photo-grid">
      <figure><Image src={assetPath('/art/awakening-2.webp')} alt={t.captionAwakening} width={1200} height={800} sizes="(max-width: 640px) 100vw, 50vw"/><figcaption>{t.captionAwakening}</figcaption></figure>
      <figure><Image src={assetPath('/art/depth-1.webp')} alt={t.captionDepth} width={1200} height={800} sizes="(max-width: 640px) 100vw, 50vw"/><figcaption>{t.captionDepth}</figcaption></figure>
    </div>
    <div className="studio-end"><h2>{t.endLines.map((line, i) => <Fragment key={line}>{line}{i < t.endLines.length - 1 && <br/>}</Fragment>)}</h2><Link className="text-link" href={localePath(locale, '/works')}>{t.endLink}</Link></div>
  </div>;
}
