import { getCloudflareContext } from '@opennextjs/cloudflare';
import {
  CONTACT_FROM,
  CONTACT_TO,
  buildEnquiryEmail,
  validateContactPayload,
} from '../../utils/contactValidation';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 15 * 60 * 1000;

/** @type {Map<string, { count: number, resetAt: number }>} */
const rateBuckets = new Map();

function clientIp(request) {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

function allowRequest(key) {
  const now = Date.now();
  let entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + RATE_WINDOW_MS };
    rateBuckets.set(key, entry);
  }
  entry.count += 1;
  return {
    allowed: entry.count <= RATE_LIMIT,
    retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
  };
}

function json(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

function shouldConfirmDelivery(env, cf) {
  if (env?.EMAIL_DELIVERY === 'simulate') return false;
  if (env?.EMAIL_DELIVERY === 'live') return true;
  return process.env.NODE_ENV === 'production' && Boolean(cf?.colo);
}

export async function POST(request) {
  let raw;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON body.' }, 400);
  }

  const validated = validateContactPayload(raw);
  if (!validated.ok) {
    return json({ ok: false, error: validated.error }, validated.status);
  }

  const ip = clientIp(request);
  const rateKey = `${ip}:${validated.data.email}`;
  const rate = allowRequest(rateKey);
  if (!rate.allowed) {
    return json(
      { ok: false, error: 'Too many messages. Please try again later.' },
      429,
      { 'Retry-After': String(rate.retryAfterSec) },
    );
  }

  let env;
  let cf;
  try {
    const ctx = await getCloudflareContext({ async: true });
    env = ctx.env;
    cf = ctx.cf;
  } catch (error) {
    console.error('contact: Cloudflare context unavailable', error);
    return json(
      {
        ok: false,
        error: 'Email service is unavailable in this environment.',
        delivered: false,
      },
      503,
    );
  }

  if (!env?.EMAIL || typeof env.EMAIL.send !== 'function') {
    return json(
      {
        ok: false,
        error: 'Email service is not configured.',
        delivered: false,
      },
      503,
    );
  }

  const submittedAt = new Date().toISOString();
  const { text, html, subject } = buildEnquiryEmail({
    ...validated.data,
    submittedAt,
  });

  // Sender and destination are fixed server-side — never taken from the visitor.
  const message = {
    from: { email: CONTACT_FROM, name: 'Ritesh Nikam' },
    to: { email: CONTACT_TO, name: 'Ritesh Nikam' },
    replyTo: { email: validated.data.email, name: validated.data.name },
    subject,
    text,
    html,
  };

  try {
    const result = await env.EMAIL.send(message);
    const delivered = shouldConfirmDelivery(env, cf) && Boolean(result?.messageId);

    if (!delivered) {
      console.info('contact: local/simulated accept (not reporting delivery)', {
        messageId: result?.messageId ?? null,
        subject,
      });
      return json({
        ok: true,
        delivered: false,
        mode: 'local',
        error:
          'Message validated locally. Email delivery is only confirmed after production deployment.',
      });
    }

    return json({ ok: true, delivered: true });
  } catch (error) {
    console.error('contact: send failed', {
      code: error?.code,
      message: error?.message,
    });

    const code = error?.code;
    if (code === 'E_RATE_LIMIT_EXCEEDED' || code === 'E_DAILY_LIMIT_EXCEEDED') {
      return json(
        { ok: false, error: 'Email service is busy. Please try again later.', delivered: false },
        429,
      );
    }

    return json(
      {
        ok: false,
        error: 'Unable to send your message right now. Please try again later.',
        delivered: false,
      },
      502,
    );
  }
}

export async function GET() {
  return json({ ok: false, error: 'Method not allowed.' }, 405);
}
