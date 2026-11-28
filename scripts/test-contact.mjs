#!/usr/bin/env node
/**
 * Contact validation unit tests (no Workers runtime required).
 */
import assert from 'node:assert/strict';
import {
  BUDGET_VALUES,
  CONTACT_FROM,
  CONTACT_TO,
  LIMITS,
  PROJECT_TYPE_VALUES,
  buildEnquiryEmail,
  escapeHtml,
  isValidEmail,
  sanitizeHeaderValue,
  validateContactPayload,
} from '../app/utils/contactValidation.js';

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`ok - ${name}`);
  } catch (error) {
    console.error(`fail - ${name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

test('fixed sender and destination constants', () => {
  assert.equal(CONTACT_FROM, 'hello@ritessh.dev');
  assert.equal(CONTACT_TO, 'nikamritesh778@gmail.com');
});

test('rejects header injection in name/email', () => {
  assert.equal(sanitizeHeaderValue('Jane\r\nBcc: evil@x.com', 100), 'Jane Bcc: evil@x.com');
  assert.equal(isValidEmail('jane@x.com\nbad'), false);
});

test('escapeHtml escapes markup', () => {
  assert.equal(escapeHtml('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;');
});

test('valid payload passes', () => {
  const result = validateContactPayload({
    name: 'Jane Doe',
    email: 'jane@company.com',
    projectType: PROJECT_TYPE_VALUES[0],
    budget: BUDGET_VALUES[2],
    message: 'Looking for a voice AI agent for outbound sales.',
    company_url: '',
    startedAt: Date.now() - 5000,
  });
  assert.equal(result.ok, true);
  assert.equal(result.data.email, 'jane@company.com');
  assert.match(result.data.subject, /Portfolio enquiry/);
});

test('honeypot rejects bot submissions silently', () => {
  const result = validateContactPayload({
    name: 'Bot',
    email: 'bot@spam.com',
    projectType: PROJECT_TYPE_VALUES[0],
    budget: '',
    message: 'Buy now cheap pills and crypto deals today.',
    company_url: 'https://spam.example',
    startedAt: Date.now() - 5000,
  });
  assert.equal(result.ok, false);
  assert.equal(result.status, 400);
});

test('rejects too-short message and invalid email', () => {
  assert.equal(
    validateContactPayload({
      name: 'Jane',
      email: 'not-an-email',
      projectType: PROJECT_TYPE_VALUES[0],
      budget: '',
      message: 'Hello there, this is long enough.',
      startedAt: Date.now() - 5000,
    }).ok,
    false,
  );
  assert.equal(
    validateContactPayload({
      name: 'Jane',
      email: 'jane@company.com',
      projectType: PROJECT_TYPE_VALUES[0],
      budget: '',
      message: 'Too short',
      startedAt: Date.now() - 5000,
    }).ok,
    false,
  );
});

test('rejects instant submits via startedAt', () => {
  const result = validateContactPayload({
    name: 'Jane Doe',
    email: 'jane@company.com',
    projectType: PROJECT_TYPE_VALUES[0],
    budget: '',
    message: 'Looking for a voice AI agent for outbound sales.',
    startedAt: Date.now(),
  });
  assert.equal(result.ok, false);
});

test('rejects unknown project type / budget', () => {
  assert.equal(
    validateContactPayload({
      name: 'Jane Doe',
      email: 'jane@company.com',
      projectType: 'Hack the planet',
      budget: '',
      message: 'Looking for a voice AI agent for outbound sales.',
      startedAt: Date.now() - 5000,
    }).ok,
    false,
  );
});

test('enforces message length limit', () => {
  const result = validateContactPayload({
    name: 'Jane Doe',
    email: 'jane@company.com',
    projectType: PROJECT_TYPE_VALUES[0],
    budget: '',
    message: 'x'.repeat(LIMITS.message + 50),
    startedAt: Date.now() - 5000,
  });
  assert.equal(result.ok, true);
  assert.equal(result.data.message.length, LIMITS.message);
});

test('buildEnquiryEmail escapes HTML and includes fields', () => {
  const built = buildEnquiryEmail({
    name: '<b>Jane</b>',
    email: 'jane@company.com',
    projectType: 'AI Product / Agent',
    budget: '$5k – $15k',
    message: 'Hello <script>',
    subject: 'Portfolio enquiry: AI Product / Agent — Jane',
    submittedAt: '2026-11-28T12:00:00.000Z',
  });
  assert.match(built.html, /&lt;b&gt;Jane&lt;\/b&gt;/);
  assert.match(built.html, /&lt;script&gt;/);
  assert.match(built.text, /jane@company.com/);
  assert.match(built.text, /2026-11-28T12:00:00.000Z/);
  assert.equal(built.subject.includes('\n'), false);
});

if (process.exitCode) {
  console.error('\nContact validation tests failed.');
  process.exit(1);
}

console.log(`\n${passed} tests passed.`);
