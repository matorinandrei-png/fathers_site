// The form must not depend on a single third-party service. From Russian
// networks FormSubmit confirmed a POST after 30–80 seconds, answered HTTP 500
// or did not answer at all (the site itself timed out after 20 seconds), and
// Gmail filed its letters under Spam. A message therefore walks an ordered
// chain of channels: EmailJS (sends through the artist's own Gmail, so the
// letter lands in the Inbox) → Formspree → FormSubmit. The next channel is
// tried only after the previous one fails to confirm the submission.

// Measured waiting times: a FormSubmit answer took up to 73 seconds, so the
// last channel in the chain keeps the old two-minute limit; the quick channels
// hand over to the next one after 15 seconds instead of hanging.
export const inquiryChannelTimeoutMs = { emailjs: 15000, formspree: 15000, formsubmit: 120000 } as const;

export type InquiryChannel = keyof typeof inquiryChannelTimeoutMs;

// After this pause the visitor gets the filled mailto fallback while the chain
// keeps waiting, so a slow service never leaves the form stuck without a way out.
export const inquirySlowNoticeMs = 12000;

export type InquiryData = {
  name: string; contact: string; artwork: string; message: string; subject: string; pageUrl: string;
};

// Public client-side identifiers. The EmailJS public key and a Formspree form
// id are meant to be embedded in a page, exactly like the FormSubmit address,
// so they are not secrets. The EmailJS private key, SMTP passwords and other
// mail-provider secrets must never appear here (see SECURITY.md).
export type InquiryKeys = {
  emailJsServiceId: string; emailJsTemplateId: string; emailJsPublicKey: string;
  formspreeId: string; formSubmitEmail: string;
};

export const inquiryKeys: InquiryKeys = {
  emailJsServiceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
  emailJsTemplateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
  emailJsPublicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '',
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || '',
  formSubmitEmail: '',
};

export const emailJsEndpoint = 'https://api.emailjs.com/api/v1.0/email/send-form';
export const formspreeEndpoint = (formId: string) => `https://formspree.io/f/${formId}`;
export const formSubmitEndpoint = (email: string) => `https://formsubmit.co/ajax/${email}`;

const emailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Shared options: no cookies, no cached replies, no redirects that could carry
// the message to another address. keepalive lets a POST finish when the tab closes.
const requestBase: RequestInit = {
  method: 'POST', mode: 'cors', keepalive: true,
  credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'strict-origin',
};


// EmailJS /send-form takes multipart/form-data, so unlike JSON it needs no
// cross-origin OPTIONS preflight. Template variables are plain form fields
// next to the three ids. The template in the EmailJS dashboard uses
// {{subject}}, {{from_name}}, {{reply_to}}, {{name}}, {{contact}},
// {{artwork}}, {{message}} and {{page_url}}.
export function emailJsParams(data: InquiryData): Record<string, string> {
  const params: Record<string, string> = {
    subject: data.subject, from_name: data.name, name: data.name, contact: data.contact,
    artwork: data.artwork, message: data.message, page_url: data.pageUrl,
  };
  // Reply-To is only set for a real address; a phone number there would make
  // the template render an invalid reply address.
  if (emailAddress.test(data.contact)) params.reply_to = data.contact;
  return params;
}

export function emailJsRequest(data: InquiryData, keys: InquiryKeys): RequestInit {
  const body = new FormData();
  body.set('service_id', keys.emailJsServiceId);
  body.set('template_id', keys.emailJsTemplateId);
  body.set('user_id', keys.emailJsPublicKey);
  for (const [name, value] of Object.entries(emailJsParams(data))) body.set(name, value);
  return { ...requestBase, body };
}

// Formspree also uses standard form encoding (no preflight) and answers with
// JSON when asked. email and _subject are its special fields, _gotcha is its
// hidden spam trap and stays empty for a visitor.
export function formspreeRequest(data: InquiryData): RequestInit {
  const payload: Record<string, string> = {
    name: data.name, contact: data.contact, artwork: data.artwork, message: data.message,
    _subject: data.subject, _gotcha: '',
  };
  if (emailAddress.test(data.contact)) payload.email = data.contact;
  return { ...requestBase, headers: { Accept: 'application/json' }, body: new URLSearchParams(payload) };
}

// FormSubmit keeps the same fields its activated address already accepted.
export function formSubmitRequest(data: InquiryData): RequestInit {
  const payload: Record<string, string> = {
    name: data.name, contact: data.contact, artwork: data.artwork, message: data.message,
    _subject: data.subject, _url: data.pageUrl, _template: 'table', _honey: '',
  };
  if (emailAddress.test(data.contact)) payload.email = data.contact;
  return { ...requestBase, headers: { Accept: 'application/json' }, body: new URLSearchParams(payload) };
}

export type InquiryRoute = { channel: InquiryChannel; endpoint: string; request: RequestInit };

// Only configured channels are offered; an unconfigured one is skipped instead
// of failing. FormSubmit stays the last resort: it is slow and its letters may
// land in Spam, while EmailJS and Formspree answer in seconds.
export function inquiryRoutes(data: InquiryData, keys: InquiryKeys = inquiryKeys): InquiryRoute[] {
  const routes: InquiryRoute[] = [];
  if (keys.emailJsServiceId && keys.emailJsTemplateId && keys.emailJsPublicKey) {
    routes.push({ channel: 'emailjs', endpoint: emailJsEndpoint, request: emailJsRequest(data, keys) });
  }
  if (keys.formspreeId) {
    routes.push({ channel: 'formspree', endpoint: formspreeEndpoint(keys.formspreeId), request: formspreeRequest(data) });
  }
  if (keys.formSubmitEmail) {
    routes.push({ channel: 'formsubmit', endpoint: formSubmitEndpoint(keys.formSubmitEmail), request: formSubmitRequest(data) });
  }
  return routes;
}

// Only send the page address: query parameters and fragments may contain
// private data and are not needed to identify the painting.
export function inquiryPageUrl(href: string) {
  const url = new URL(href);
  return url.origin + url.pathname;
}

export type InquiryOutcome = 'success' | 'activation' | 'error';

// Each service confirms acceptance in its own way; HTTP 200 alone is never
// treated as success. EmailJS answers text "OK"; Formspree answers JSON with
// {"ok": true} or a non-empty "errors" list; FormSubmit answers {"success": "true"}.
export function inquiryReply(channel: InquiryChannel, ok: boolean, raw: string): InquiryOutcome {
  const text = raw.trim();
  if (channel === 'emailjs') return ok && /^ok$/i.test(text) ? 'success' : 'error';
  let value: unknown = null;
  try { value = JSON.parse(text); } catch { value = null; }
  if (channel === 'formspree') {
    const result = value as { ok?: unknown; errors?: unknown } | null;
    if (!ok || !result || typeof result !== 'object' || Array.isArray(result)) return 'error';
    const errors = result.errors;
    const failed = Array.isArray(errors) ? errors.length > 0 : !!errors;
    return result.ok === true && !failed ? 'success' : 'error';
  }
  return inquiryOutcome(ok, value);
}

export function inquiryOutcome(ok: boolean, value: unknown): InquiryOutcome {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'error';
  const result = value as { success?: unknown; message?: unknown };
  if (typeof result.message === 'string' && /activat/i.test(result.message)) return 'activation';
  return ok && (result.success === true || result.success === 'true') ? 'success' : 'error';
}


