'use client';
import { useRef, useState } from 'react';
import { artistEmail } from '../lib/artist';
import { inquirySubject, ui, type Locale } from '../lib/i18n';
import { inquiryOutcome, inquiryPageUrl } from '../lib/inquiry';
const formEndpoint = `https://formsubmit.co/ajax/${artistEmail}`;
const attemptTimeout = 12000;
type MailFallback = { subject: string; body: string };
const mailtoHref = ({ subject, body }: MailFallback) =>
  `mailto:${artistEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export default function Inquiry({ locale, artwork = '', compact = false }: { locale: Locale; artwork?: string; compact?: boolean }) {
  const t = ui(locale).inquiry;
  const [status, setStatus] = useState('');
  const [fallback, setFallback] = useState<MailFallback | null>(null);
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  async function post(payload: Record<string, string>) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), attemptTimeout);
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'strict-origin',
        body: JSON.stringify(payload), signal: controller.signal,
      });
      const raw = await response.text();
      let result: { success?: unknown; message?: unknown } | null = null;
      try { result = JSON.parse(raw); } catch { result = null; }
      return { response, result };
    } finally { clearTimeout(timeout); }
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    if (!navigator.onLine) { setStatus(t.offline); return; }
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get('_honey')) return;
    if (fields.get('consent') !== 'on' || !form.reportValidity()) return;
    const name = String(fields.get('name') || '').trim();
    const contact = String(fields.get('contact') || '').trim();
    if (!name || !contact) { setStatus(t.missing); return; }
    const painting = String(fields.get('artwork') || '').trim();
    const message = String(fields.get('message') || '').trim();
    const subject = inquirySubject(locale, painting || undefined);
    const payload: Record<string, string> = {
      name, contact, artwork: painting || t.none, message,
      _subject: subject, _url: inquiryPageUrl(window.location.href), _template: 'table', _honey: '',
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) payload.email = contact;
    const directMail: MailFallback = {
      subject,
      body: [`${t.mail.name}: ${name}`, `${t.mail.contact}: ${contact}`, painting ? `${t.mail.painting}: ${painting}` : '', message ? `${t.mail.message}: ${message}` : '']
        .filter(Boolean).join('\n\n'),
    };
    sending.current = true; setBusy(true); setStatus(''); setFallback(null);
    try {
      const { response, result } = await post(payload);
      const outcome = inquiryOutcome(response.ok, result);
      if (outcome === 'success') {
        setStatus(t.success);
        form.reset();
        return;
      }
      setFallback(directMail);
      setStatus(outcome === 'activation' ? t.activation.replace('{email}', artistEmail) : t.error);
    } catch {
      setFallback(directMail);
      setStatus(t.timeout);
    } finally { sending.current = false; setBusy(false); }
  }
  return <section className={compact ? 'inquiry compact' : 'inquiry section wrap'} id="contact">
    <div className="inquiry-intro"><span className="eyebrow">{t.eyebrow}</span><h2>{artwork ? t.titleArtwork : t.title}</h2>
      <p>{artwork ? t.introArtwork : t.intro}</p>
      <p className="inquiry-location">{t.location}</p>
      <a className="contact-email" href={'mailto:' + artistEmail}>{artistEmail}</a>
    </div>
    <form onSubmit={submit} aria-busy={busy}>
      <div hidden aria-hidden="true"><label>{t.hidden}<input name="_honey" tabIndex={-1} autoComplete="off"/></label></div>
      <label>{t.artwork} <span>{t.optional}</span><input name="artwork" defaultValue={artwork} maxLength={200}/></label>
      <div className="form-row"><label>{t.name}<input name="name" required autoComplete="name" maxLength={100}/></label><label>{t.contact}<input name="contact" required maxLength={200}/></label></div>
      <label>{t.message} <span>{t.optional}</span><textarea name="message" rows={3} maxLength={2000}/></label>
      <label className="form-consent"><input type="checkbox" required name="consent"/> <span>{t.consent}</span></label>
      <div className="form-actions"><button className="button" disabled={busy}>{busy ? t.sending : t.send}</button><span>{t.price}</span></div>
      <p role="status" className="form-status">{status}
        {fallback && <>{' '}<br/><a className="form-fallback" href={mailtoHref(fallback)}>{t.fallback} {artistEmail}</a></>}
      </p>
    </form>
  </section>;
}

