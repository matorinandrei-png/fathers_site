import type { Metadata } from 'next';
import { assetPath } from '../lib/paths';
import './globals.css';

// Global 404 for the static export. The site has two root layouts (app/(ru) and app/(en)),
// so unmatched URLs cannot use either layout and get this bilingual page instead.
export const metadata: Metadata = {
  title: '404 — Андрей Маторин · Andrey Matorin',
  description: 'Страница не найдена. Page not found.',
};

export default function GlobalNotFound() {
  return <html lang="ru">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="stylesheet" href={assetPath('/fonts/fonts.css')} />
      <meta name="theme-color" content="#fafaf9" />
      <link rel="manifest" href={assetPath('/manifest.webmanifest')} />
      <link rel="icon" href={assetPath('/icons/icon-192.png')} />
      <link rel="apple-touch-icon" href={assetPath('/icons/apple-touch-icon.png')} />
    </head>
    <body>
      <main id="main" className="wrap page-space">
        <div className="page-heading">
          <span className="eyebrow">Страница не найдена · Page not found</span>
          <h1>Здесь пока пусто.<br/>Nothing here yet.</h1>
          <p>Возможно, работа находится в другом разделе.<br/>The work may be in another section.</p>
          <p className="not-found-links">
            <a className="text-link small" href={assetPath('/')} hrefLang="ru" lang="ru">На главную</a>
            <a className="text-link small" href={assetPath('/en/')} hrefLang="en" lang="en">English site</a>
          </p>
        </div>
      </main>
    </body>
  </html>;
}
