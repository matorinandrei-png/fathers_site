import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inquiryOutcome, inquiryPageUrl } from '../lib/inquiry.ts';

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
