// FormSubmit also accepts standard form encoding. Unlike application/json,
// this Content-Type does not require a cross-origin OPTIONS preflight.
export function inquiryRequest(payload: Record<string, string>, signal: AbortSignal): RequestInit {
  return {
    method: 'POST', mode: 'cors', headers: { Accept: 'application/json' },
    body: new URLSearchParams(payload), signal,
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
