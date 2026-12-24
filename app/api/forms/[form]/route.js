import { FORM_FIELDS, HONEYPOT_FIELD, cleanFormData } from "@/lib/formFields";
import { FORM_WEBHOOKS } from "@/lib/formWebhooks";
import { FORM_LIMITS } from "@/lib/settings";
import { createRateLimiter } from "@/lib/rateLimit";

/*
  Receives every form of the site and passes it on to that form's webhook
  (lib/formWebhooks.js), so webhook addresses stay on the server.
  Checks, in order: known form, same origin, visitor limit, JSON and size,
  known and valid fields, honeypot, site-wide limit.
*/
const MAX_BYTES = 10_000;
const WEBHOOK_TIMEOUT_MS = 10_000;

const visitorLimiter = createRateLimiter({ limit: FORM_LIMITS.perVisitor, windowMs: FORM_LIMITS.windowMs });
const siteLimiter = createRateLimiter({ limit: FORM_LIMITS.perSite, windowMs: FORM_LIMITS.windowMs });

function reply(status) {
  return Response.json({ ok: status === 200 }, { status });
}

function isSameOrigin(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function visitorKey(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request, { params }) {
  const { form } = await params;
  const fields = Object.hasOwn(FORM_FIELDS, form) ? FORM_FIELDS[form] : null;
  if (!fields) return reply(404);
  if (!isSameOrigin(request)) return reply(403);
  if (!visitorLimiter.allow(visitorKey(request))) return reply(429);

  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415);
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return reply(413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return reply(400);

  const data = cleanFormData(fields, body);
  if (!data) return reply(400);

  // Bots fill the hidden field: they get a success and nothing is sent.
  if (body[HONEYPOT_FIELD]) return reply(200);
  if (!siteLimiter.allow("site")) return reply(429);

  const webhook = FORM_WEBHOOKS[form];
  if (!webhook) return reply(200);
  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, ...data }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    return reply(response.ok ? 200 : 502);
  } catch {
    return reply(502);
  }
}
