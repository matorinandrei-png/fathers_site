'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useState } from 'react';
import { localeHref, localeLabels, localePath, locales, ui, type Locale } from '../lib/i18n';
import { basePath } from '../lib/paths';

const stripTrailingSlash = (path: string) => (path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path);
const withoutBasePath = (pathname: string) => (basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) || '/' : pathname);

function pageLinks(locale: Locale) {
  const t = ui(locale);
  return [
    [localePath(locale, '/works'), t.nav.works],
    [localePath(locale, '/thoughts'), t.nav.thoughts],
    [localePath(locale, '/studio'), t.nav.studio],
    [`${localePath(locale, '/')}#contact`, t.nav.contact],
  ] as [string, string][];
}

// Explicit options (RU / EN / FR / ES) so the language choice is visible in the
// header on every page, including the home page.
function LanguageSwitch({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const pathname = stripTrailingSlash(withoutBasePath(usePathname() || '/'));
  const names: Record<Locale, string> = { ru: t.a11y.langRu, en: t.a11y.langEn, fr: t.a11y.langFr, es: t.a11y.langEs };
  return <span className="lang-switch" role="group" aria-label={t.a11y.langSwitch}>
    {locales.map((target, i) => <Fragment key={target}>
      {i > 0 && <span className="lang-sep" aria-hidden="true">/</span>}
      {target === locale
        ? <span className="lang-current" aria-current="true">{localeLabels[target]}</span>
        : <Link href={localeHref(pathname, target)} hrefLang={target} lang={target} aria-label={names[target]}>{localeLabels[target]}</Link>}
    </Fragment>)}
  </span>;
}

export function Header({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const links = pageLinks(locale);
  const current = stripTrailingSlash(withoutBasePath(path));
  return <header className="header wrap">
    <Link href={localePath(locale, '/')} className="wordmark" onClick={() => setOpen(false)}>{t.footer.name}</Link>
    <div className="header-end">
      <nav id="navigation" className={open ? 'nav open' : 'nav'} aria-label={t.a11y.mainNav}>
        {links.map(([href, label]) => <Link aria-current={current === stripTrailingSlash(href.split('#')[0]) ? 'page' : undefined} href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <LanguageSwitch locale={locale}/>
      <button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? t.nav.close : t.nav.menu}</button>
    </div>
  </header>;
}

export function Footer({ locale }: { locale: Locale }) {
  const t = ui(locale);
  return <footer className="footer wrap"><Link href={localePath(locale, '/')} className="wordmark">{t.footer.name}</Link><p>{t.footer.tagline}</p><nav aria-label={t.a11y.footerNav}>{pageLinks(locale).map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}<LanguageSwitch locale={locale}/></nav></footer>;
}

