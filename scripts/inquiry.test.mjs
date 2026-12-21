import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  emailJsEndpoint, emailJsParams, emailJsRequest, formspreeEndpoint, formspreeRequest,
  formSubmitRequest, inquiryChannelTimeoutMs, inquiryKeys, inquiryOutcome, inquiryPageUrl,
  inquiryReply, inquiryRoutes, inquirySlowNoticeMs,
} from '../lib/inquiry.ts';

const keys = {
  emailJsServiceId: 'service_test', emailJsTemplateId: 'template_test', emailJsPublicKey: 'public_test',
  formspreeId: 'form_test', formSubmitEmail: 'artist@example.test',
};
const data = {
  name: 'Андрей', contact: 'visitor+test@example.test', artwork: '«Глубина» & свет',
  message: 'Цена = ?\nПервая + вторая строка', subject: 'Запрос о картине',
  pageUrl: 'https://example.test/works/depth/',
};

test('configured channels are offered in the order EmailJS → Formspree → FormSubmit', () => {
  const routes = inquiryRoutes(data, keys);
  assert.deepEqual(routes.map((route) => route.channel), ['emailjs', 'formspree', 'formsubmit']);
  assert.deepEqual(routes.map((route) => route.endpoint), [
    'https://api.emailjs.com/api/v1.0/email/send-form',
    'https://formspree.io/f/form_test',
    'https://formsubmit.co/ajax/artist@example.test',
  ]);
  assert.equal(emailJsEndpoint, 'https://api.emailjs.com/api/v1.0/email/send-form');
  assert.equal(formspreeEndpoint('form_test'), 'https://formspree.io/f/form_test');
});

test('an unconfigured channel is skipped instead of failing the submission', () => {
  assert.deepEqual(inquiryRoutes(data, { ...keys, formspreeId: '' }).map((route) => route.channel), ['emailjs', 'formsubmit']);
  assert.deepEqual(inquiryRoutes(data, { ...keys, emailJsPublicKey: '' }).map((route) => route.channel), ['formspree', 'formsubmit']);
  assert.deepEqual(inquiryRoutes(data, { ...keys, formSubmitEmail: '' }).map((route) => route.channel), ['emailjs', 'formspree']);
  const empty = { emailJsServiceId: '', emailJsTemplateId: '', emailJsPublicKey: '', formspreeId: '', formSubmitEmail: '' };
  assert.deepEqual(inquiryRoutes(data, empty), []);
  for (const value of Object.values(inquiryKeys)) assert.equal(typeof value, 'string');
});

test('EmailJS request is multipart without preflight headers and carries the template variables', async () => {
  const init = emailJsRequest(data, keys);
  assert.equal(init.method, 'POST');
  assert.equal(init.keepalive, true);
  assert.equal(init.mode, 'cors');
  assert.equal(init.credentials, 'omit');
  assert.equal(init.redirect, 'error');
  assert.equal(init.headers, undefined);
  const request = new Request(emailJsEndpoint, init);
  // Only the boundary header the browser adds itself: no preflight-triggering headers.
  assert.deepEqual([...request.headers.keys()], ['content-type']);
  assert.match(request.headers.get('content-type') || '', /^multipart\/form-data; boundary=/);
  const body = await request.formData();
  assert.equal(body.get('service_id'), 'service_test');
  assert.equal(body.get('template_id'), 'template_test');
  assert.equal(body.get('user_id'), 'public_test');
  // Multipart encoding normalises line breaks to CRLF, text itself stays intact.
  for (const [name, value] of Object.entries(emailJsParams(data))) {
    assert.equal(String(body.get(name)).replace(/\r\n/g, '\n'), value.replace(/\r\n/g, '\n'), name);
  }
  assert.equal(body.get('reply_to'), 'visitor+test@example.test');
  assert.equal(body.get('subject'), 'Запрос о картине');
  assert.equal(body.get('from_name'), 'Андрей');
  assert.equal(body.get('page_url'), 'https://example.test/works/depth/');
  // A phone number must not become a broken Reply-To address.
  assert.equal(emailJsParams({ ...data, contact: '+7 900 000-00-00' }).reply_to, undefined);
});

test('Formspree request avoids preflight, asks for JSON and uses its special fields', async () => {
  const controller = new AbortController();
  const request = new Request(formspreeEndpoint('form_test'), { ...formspreeRequest(data), signal: controller.signal });
  assert.equal(request.method, 'POST');
  assert.equal(request.keepalive, true);
  assert.deepEqual([...request.headers.keys()].sort(), ['accept', 'content-type']);
  assert.equal(request.headers.get('accept'), 'application/json');
  assert.equal(request.headers.get('content-type'), 'application/x-www-form-urlencoded;charset=UTF-8');
  assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
    name: 'Андрей', contact: 'visitor+test@example.test', artwork: '«Глубина» & свет',
    message: 'Цена = ?\nПервая + вторая строка', _subject: 'Запрос о картине', _gotcha: '',
    email: 'visitor+test@example.test',
  });
  assert.equal(request.credentials, 'omit');
  assert.equal(request.redirect, 'error');
  controller.abort();
  assert.equal(request.signal.aborted, true);
});

test('FormSubmit keeps the fields its activated address already accepted', async () => {
  const request = new Request('https://example.test/inquiry', formSubmitRequest(data));
  assert.equal(request.keepalive, true);
  assert.deepEqual([...request.headers.keys()].sort(), ['accept', 'content-type']);
  assert.equal(request.headers.get('accept'), 'application/json');
  assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
    name: 'Андрей', contact: 'visitor+test@example.test', artwork: '«Глубина» & свет',
    message: 'Цена = ?\nПервая + вторая строка', _subject: 'Запрос о картине',
    _url: 'https://example.test/works/depth/', _template: 'table', _honey: '',
    email: 'visitor+test@example.test',
  });
});

test('each service confirms acceptance only in its own explicit way', () => {
  assert.equal(inquiryReply('emailjs', true, 'OK'), 'success');
  assert.equal(inquiryReply('emailjs', true, 'ok\n'), 'success');
  for (const [ok, raw] of [[true, ''], [false, 'OK'], [true, '<html>Just a moment...</html>'], [true, 'The recipients address is corrupted'], [true, '{"status":200}']]) {
    assert.equal(inquiryReply('emailjs', ok, raw), 'error', `EmailJS ${ok} ${raw}`);
  }
  assert.equal(inquiryReply('formspree', true, '{"ok":true,"next":"thanks"}'), 'success');
  assert.equal(inquiryReply('formspree', true, '{"ok":true,"errors":[]}'), 'success');
  for (const [ok, raw] of [[true, '{"errors":[{"field":"email"}]}'], [true, '{"ok":true,"errors":[{"message":"bad"}]}'], [false, '{"ok":true}'], [true, '{"ok":"true"}'], [true, '<html>error</html>'], [true, '']]) {
    assert.equal(inquiryReply('formspree', ok, raw), 'error', `Formspree ${ok} ${raw}`);
  }
});

test('only an explicit successful FormSubmit response confirms acceptance', () => {
  for (const success of [true, 'true']) assert.equal(inquiryOutcome(true, { success }), 'success');
  for (const value of [null, [], 'true', {}, { success: 'false' }, { success: 1 }, { success: false }]) {
    assert.equal(inquiryOutcome(true, value), 'error');
  }
  assert.equal(inquiryOutcome(false, { success: true }), 'error');
  assert.equal(inquiryReply('formsubmit', true, '{"success":"true"}'), 'success');
  for (const success of [true, 'true', false, 'false']) {
    assert.equal(inquiryOutcome(true, { success, message: 'This form needs Activation' }), 'activation');
  }
  assert.equal(inquiryReply('formsubmit', true, '{"success":"false","message":"This form needs Activation"}'), 'activation');
});

test('quick channels hand over to the fallback in 15 seconds, FormSubmit still gets two minutes', () => {
  // FormSubmit from Russia confirmed success only after 73 seconds; the old
  // 12-second abort cancelled the POST before the service answered.
  assert.ok(inquiryChannelTimeoutMs.formsubmit >= 90000, 'FormSubmit timeout is shorter than a real answer');
  for (const channel of ['emailjs', 'formspree']) {
    assert.ok(inquiryChannelTimeoutMs[channel] > 0 && inquiryChannelTimeoutMs[channel] <= 20000, `${channel} timeout must fail over quickly`);
  }
  assert.ok(inquirySlowNoticeMs > 0 && inquirySlowNoticeMs < inquiryChannelTimeoutMs.emailjs);
});

test('private URL parameters never go to the mail provider', () => {
  assert.equal(inquiryPageUrl('https://example.test/works/depth/?email=private@example.test#private-message'), 'https://example.test/works/depth/');
  assert.equal(inquiryPageUrl('https://example.test/fathers_site/en/'), 'https://example.test/fathers_site/en/');
});

