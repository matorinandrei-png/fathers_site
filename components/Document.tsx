import type { ReactNode } from 'react';
import { Header, Footer } from './Shell';
import JsonLd from './JsonLd';
import Pwa from './Pwa';
import { assetPath } from '../lib/paths';
import { siteGraph } from '../lib/seo';
import { ui, type Locale } from '../lib/i18n';
import '../app/globals.css';

// Shared root document for each language. Both app/(ru) and app/(en) layouts use it,
// so the exported HTML carries the correct lang attribute and localized navigation.
export default function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = ui(locale);
  return <html lang={locale}>
    <head>
      <link rel="stylesheet" href={assetPath('/fonts/fonts.css')} />
      <link rel="manifest" href={assetPath('/manifest.webmanifest')} />
      <meta name="theme-color" content="#fafaf9" />
      <link rel="icon" href={assetPath('/icons/icon-192.png')} />
      <link rel="apple-touch-icon" href={assetPath('/icons/apple-touch-icon.png')} />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-title" content={t.meta.appleTitle} />
    </head>
    <body>
      <a className="skip" href="#main">{t.a11y.skip}</a>
      <Header locale={locale} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <JsonLd data={siteGraph(locale)} />
      <Pwa locale={locale} />
    </body>
  </html>;
}
