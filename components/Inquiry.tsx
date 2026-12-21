'use client';
import { useRef, useState } from 'react';
import { artistEmail } from '../lib/artist';
import { inquirySubject, ui, type Locale } from '../lib/i18n';
import { inquiryChannelTimeoutMs, inquiryKeys, inquiryPageUrl, inquiryReply, inquiryRoutes, inquirySlowNoticeMs, type InquiryData, type InquiryOutcome } from '../lib/inquiry';
type MailFallback = { subject: string; body: string };
const mailtoHref = ({ subject, body }: MailFallback) =>
  `mailto:${artistEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export default function Inquiry({ locale, artwork = '', compact = false }: { locale: Locale; artwork?: string; compact?: boolean }) {
  const t = ui(locale).inquiry;
  const [status, setStatus] = useState('');
  const [fallback, setFallback] = useState<MailFallback | null>(null);
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);
  // Channels are tried in order: EmailJS answers in seconds through the
  // artist's own Gmail, Formspree backs it up, FormSubmit is the slow last
  // resort. A failed channel hands the same message to the next one.
  async function deliver(data: InquiryData): Promise<InquiryOutcome | 'unreachable'> {
    const routes = inquiryRoutes(data, { ...inquiryKeys, formSubmitEmail: artistEmail });
    let replied: InquiryOutcome | null = null;
    for (const route of routes) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), inquiryChannelTimeoutMs[route.channel]);
      try {
        const response = await fetch(route.endpoint, { ...route.request, signal: controller.signal });
        const outcome = inquiryReply(route.channel, response.ok, await response.text());
        if (outcome === 'success') return 'success';
        if (outcome === 'activation' || !replied) replied = outcome;
      } catch {
        // Network failure or timeout: try the next channel.
      } finally { clearTimeout(timeout); }
    }
    return replied || 'unreachable';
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
    const data: InquiryData = {
      name, contact, artwork: painting || t.none, message, subject,
      pageUrl: inquiryPageUrl(window.location.href),
    };
    const directMail: MailFallback = {
      subject,
      body: [`${t.mail.name}: ${name}`, `${t.mail.contact}: ${contact}`, painting ? `${t.mail.painting}: ${painting}` : '', message ? `${t.mail.message}: ${message}` : '']
        .filter(Boolean).join('\n\n'),
    };
    sending.current = true; setBusy(true); setStatus(t.waiting); setFallback(null);
    // The slow notice covers the whole chain, not a single request.
    const slowNotice = setTimeout(() => { setFallback(directMail); setStatus(t.slow); }, inquirySlowNoticeMs);
    try {
      const outcome = await deliver(data);
      if (outcome === 'success') {
        setFallback(null);
        setStatus(t.success);
        form.reset();
        return;
      }
      setFallback(directMail);
      setStatus(outcome === 'activation' ? t.activation.replace('{email}', artistEmail) : outcome === 'error' ? t.error : t.timeout);
    } finally { clearTimeout(slowNotice); sending.current = false; setBusy(false); }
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

