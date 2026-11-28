/** Shared contact-form validation (pure — safe for Node tests and Workers). */

export const CONTACT_FROM = 'hello@ritessh.dev';
export const CONTACT_TO = 'nikamritesh778@gmail.com';

export const PROJECT_TYPE_VALUES = [
  'AI Product / Agent',
  'Full Stack Web App',
  'API & Automation',
  'Full-time Engineering Role',
  'Other',
];

export const BUDGET_VALUES = [
  '',
  'Under $1k',
  '$1k – $5k',
  '$5k – $15k',
  '$15k+',
  'Full-time Salary',
];

export const LIMITS = {
  name: 100,
  email: 254,
  projectType: 80,
  budget: 40,
  message: 5000,
  subject: 160,
};

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/** Strip CR/LF and other control chars that enable header injection. */
export function sanitizeHeaderValue(value, maxLen) {
  const cleaned = String(value ?? '')
    .replace(/[\r\n\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned.slice(0, maxLen);
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isValidEmail(email) {
  if (!email || email.length > LIMITS.email) return false;
  if (email.includes('\r') || email.includes('\n')) return false;
  return EMAIL_RE.test(email);
}

/**
 * @param {unknown} raw
 * @returns {{ ok: true, data: object } | { ok: false, error: string, status: number }}
 */
export function validateContactPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Invalid request body.', status: 400 };
  }

  const body = /** @type {Record<string, unknown>} */ (raw);

  // Honeypot — bots fill hidden fields; humans leave them empty.
  const honeypot = String(body.company_url ?? body.website ?? '').trim();
  if (honeypot) {
    return { ok: false, error: 'Unable to send message.', status: 400 };
  }

  const name = sanitizeHeaderValue(body.name, LIMITS.name);
  const email = sanitizeHeaderValue(body.email, LIMITS.email).toLowerCase();
  const projectType = sanitizeHeaderValue(body.projectType, LIMITS.projectType);
  const budget = sanitizeHeaderValue(body.budget, LIMITS.budget);
  const message = String(body.message ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim()
    .slice(0, LIMITS.message);

  if (!name || name.length < 2) {
    return { ok: false, error: 'Please enter your name.', status: 400 };
  }
  if (!isValidEmail(email)) {
    return { ok: false, error: 'Please enter a valid email address.', status: 400 };
  }
  if (!PROJECT_TYPE_VALUES.includes(projectType)) {
    return { ok: false, error: 'Please select a valid inquiry type.', status: 400 };
  }
  if (!BUDGET_VALUES.includes(budget)) {
    return { ok: false, error: 'Please select a valid budget range.', status: 400 };
  }
  if (!message || message.length < 10) {
    return { ok: false, error: 'Please enter a message (at least 10 characters).', status: 400 };
  }

  // Timing / anti-bot: reject instant submits (client sends startedAt ms).
  const startedAt = Number(body.startedAt);
  if (Number.isFinite(startedAt)) {
    const elapsed = Date.now() - startedAt;
    if (elapsed < 2000) {
      return { ok: false, error: 'Please wait a moment and try again.', status: 400 };
    }
    if (elapsed > 1000 * 60 * 60 * 6) {
      return { ok: false, error: 'This form session expired. Refresh and try again.', status: 400 };
    }
  }

  const subject = sanitizeHeaderValue(
    `Portfolio enquiry: ${projectType} — ${name}`,
    LIMITS.subject,
  );

  return {
    ok: true,
    data: { name, email, projectType, budget, message, subject },
  };
}

export function buildEnquiryEmail({ name, email, projectType, budget, message, subject, submittedAt }) {
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    projectType: escapeHtml(projectType),
    budget: escapeHtml(budget || 'Not specified'),
    message: escapeHtml(message).replace(/\n/g, '<br />'),
    subject: escapeHtml(subject),
    submittedAt: escapeHtml(submittedAt),
  };

  const text = [
    'New portfolio enquiry',
    '',
    `Submitted: ${submittedAt}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry type: ${projectType}`,
    `Budget: ${budget || 'Not specified'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.5; color: #111;">
  <h1 style="font-size: 18px; margin: 0 0 16px;">New portfolio enquiry</h1>
  <p style="margin: 0 0 12px; color: #555;">Submitted: ${safe.submittedAt}</p>
  <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
    <tr><td style="padding: 6px 0; color: #555; width: 120px;">Name</td><td style="padding: 6px 0;">${safe.name}</td></tr>
    <tr><td style="padding: 6px 0; color: #555;">Email</td><td style="padding: 6px 0;"><a href="mailto:${safe.email}">${safe.email}</a></td></tr>
    <tr><td style="padding: 6px 0; color: #555;">Inquiry</td><td style="padding: 6px 0;">${safe.projectType}</td></tr>
    <tr><td style="padding: 6px 0; color: #555;">Budget</td><td style="padding: 6px 0;">${safe.budget}</td></tr>
  </table>
  <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 20px 0;" />
  <p style="margin: 0 0 8px; color: #555;">Message</p>
  <p style="margin: 0; white-space: pre-wrap;">${safe.message}</p>
</body>
</html>`;

  return { text, html, subject };
}
