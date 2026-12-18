// FormSubmit answers slowly from some networks: a browser POST from Russia was
// confirmed with success: true only after 30–80 seconds. The earlier 12-second
// abort cancelled the request before the service confirmed it, so visitors only
// saw an error and messages could be lost. Wait long enough for the answer.
export const inquiryTimeoutMs = 120000;

// After this pause the visitor gets the filled mailto fallback while the request
// keeps waiting, so a slow service never leaves the form stuck without a way out.
export const inquirySlowNoticeMs = 12000;

// FormSubmit also accepts standard form encoding. Unlike application/json,
// this Content-Type does not require a cross-origin OPTIONS preflight.
export function inquiryRequest(payload: Record<string, string>, signal: AbortSignal): RequestInit {
  return {
    method: 'POST', mode: 'cors', headers: { Accept: 'application/json' },
    body: new URLSearchParams(payload), signal, keepalive: true,
    credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'strict-origin',
  };
}

// Only send the page address: query parameters and fragments may contain
// private data and are not needed to identify the painting.
export function inquiryPageUrl(href: string) {
  const url = new URL(href);
  return url.origin + url.pathname;
}

export function inquiryOutcome(ok: boolean, value: unknown): 'success' | 'activation' | 'error' {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'error';
  const result = value as { success?: unknown; message?: unknown };
  if (typeof result.message === 'string' && /activat/i.test(result.message)) return 'activation';
  return ok && (result.success === true || result.success === 'true') ? 'success' : 'error';
}
