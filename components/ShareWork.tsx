'use client';

import { useState } from 'react';
import { ui, type Locale } from '../lib/i18n';

type Props = { locale: Locale; url: string; image: string; title: string };

// Collector-friendly share row: native share sheet where supported, plus
// Telegram, Pinterest, WhatsApp and e-mail, and a clipboard fallback.
export default function ShareWork({ locale, url, image, title }: Props) {
  const t = ui(locale).share;
  const [status, setStatus] = useState('');
  const text = `${title} — ${ui(locale).meta.artistName}`;
  const links = {
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(text)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    email: `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(`${text}\n${url}`)}`,
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus(t.copied);
      return;
    } catch {
      // Clipboard API needs HTTPS; fall back to a temporary selection.
    }
    try {
      const field = document.createElement('textarea');
      field.value = url;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(field);
      setStatus(ok ? t.copied : t.failed);
    } catch {
      setStatus(t.failed);
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) {
      await copy();
      return;
    }
    try {
      await navigator.share({ title: text, url });
    } catch {
      // The visitor cancelled the sheet — nothing to report.
    }
  };

  return <section className="share" aria-label={t.title}>
    <span className="share-title">{t.title}</span>
    <div className="share-actions">
      <button type="button" className="share-button" onClick={nativeShare}>{t.native}</button>
      <button type="button" className="share-button" onClick={copy}>{t.copy}</button>
      <a className="share-button" href={links.telegram} target="_blank" rel="noopener noreferrer">{t.telegram}</a>
      <a className="share-button" href={links.pinterest} target="_blank" rel="noopener noreferrer">{t.pinterest}</a>
      <a className="share-button" href={links.whatsapp} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
      <a className="share-button" href={links.email}>{t.email}</a>
    </div>
    <p className="share-status" role="status">{status}</p>
  </section>;
}
