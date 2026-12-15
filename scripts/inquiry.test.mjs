import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inquiryOutcome, inquiryPageUrl, inquiryRequest } from '../lib/inquiry.ts';

test('form request avoids preflight-triggering headers and preserves Unicode and special characters', async () => {
  const payload = {
    name: 'Андрей', contact: 'artist+test@example.test', artwork: '«Глубина» & свет',
    message: 'Цена = ?\nПервая + вторая строка', _subject: 'Запрос о картине',
    _url: 'https://example.test/works/depth/', _template: 'table', _honey: '',
  };
  const controller = new AbortController();
  const request = new Request('https://example.test/inquiry', inquiryRequest(payload, controller.signal));
  assert.equal(request.method, 'POST');
  assert.deepEqual([...request.headers.keys()].sort(), ['accept', 'content-type']);
  assert.equal(request.headers.get('accept'), 'application/json');
  assert.equal(request.headers.get('content-type'), 'application/x-www-form-urlencoded;charset=UTF-8');
  assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), payload);
  assert.equal(request.mode, 'cors');
  assert.equal(request.credentials, 'omit');
  assert.equal(request.redirect, 'error');
  controller.abort();
  assert.equal(request.signal.aborted, true);
});

test('only an explicit successful service response confirms acceptance', () => {
  for (const success of [true, 'true']) assert.equal(inquiryOutcome(true, { success }), 'success');
  for (const value of [null, [], 'true', {}, { success: 'false' }, { success: 1 }, { success: false }]) {
    assert.equal(inquiryOutcome(true, value), 'error');
  }
  assert.equal(inquiryOutcome(false, { success: true }), 'error');
});

test('activation is not delivery, even if the response contains success', () => {
  for (const success of [true, 'true', false, 'false']) {
    assert.equal(inquiryOutcome(true, { success, message: 'This form needs Activation' }), 'activation');
  }
});

test('private URL parameters never go to the mail provider', () => {
  assert.equal(inquiryPageUrl('https://example.test/works/depth/?email=private@example.test#private-message'), 'https://example.test/works/depth/');
  assert.equal(inquiryPageUrl('https://example.test/fathers_site/en/'), 'https://example.test/fathers_site/en/');
});
