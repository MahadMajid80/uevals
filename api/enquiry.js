/*
  Unit Entitlement Valuations: contact form handler (Vercel serverless function, Node.js).

  POST /api/enquiry/   JSON (from assets/js/site.js) or a normal form post (no JavaScript).
  GET  /api/enquiry/   status check: which settings are present (never their values).
  GET  /api/enquiry/?check=smtp   also logs in to the mail server (sends nothing).

  Settings (Vercel > Project > Settings > Environment Variables):
    SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS   the website@uevals.com.au mailbox
    QUOTE_TO_EMAIL                     who receives enquiries (comma separated)
    MAIL_FROM                          optional, defaults to SMTP_USER
    RECAPTCHA_CHECKBOX_SECRET_KEY      reCAPTCHA v2 secret (the site key is in contact-us/index.html)
    MAIL_TRANSPORT=mock + MAIL_MOCK_DIR   local testing only: writes messages to a folder instead of sending
*/
const fs = require("node:fs");
const path = require("node:path");

const PHONE = "0418 259 750";
const HONEYPOT = "company_website";
const MIN_FILL_MS = 2500;
const RATE_MAX = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const TYPES = {
  "new-strata-plan": "Valuer's Certificate for a new strata plan",
  subdivision: "Valuer's Certificate for a strata plan of subdivision",
  community: "Valuer's Certificate for a community title plan",
  reallocation: "Expert report to reallocate unit entitlements",
  other: "Another valuation question",
};
const PREFERENCES = { call: "Call me back", email: "Email me back" };
const LIMITS = { name: 120, phone: 40, email: 200, preference: 10, type: 40, plan: 200, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const env = (k) => (process.env[k] || "").trim();
const list = (v) => v.split(",").map((s) => s.trim()).filter((s) => EMAIL_RE.test(s));
const recipients = () => list(env("QUOTE_TO_EMAIL") || env("ENQUIRY_TO") || env("CONTACT_TO"));
const fromAddress = () => env("MAIL_FROM") || env("SMTP_USER");
const isMock = () => env("MAIL_TRANSPORT") === "mock";
const smtpReady = () => !!(env("SMTP_HOST") && env("SMTP_USER") && env("SMTP_PASS"));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const reference = () => Math.random().toString(36).slice(2, 10).toUpperCase();

/* ---------- validation (same rules as assets/js/site.js) ---------- */

function clean(raw) {
  const v = {};
  for (const [k, max] of Object.entries(LIMITS)) v[k] = typeof raw[k] === "string" ? raw[k].trim().slice(0, max) : "";
  return v;
}

function validate(v) {
  const e = {};
  if (v.name.length < 2) e.name = "Enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone) e.phone = "Enter a phone number we can call you on.";
  else if (digits.length < 8 || !/^[+\d\s()-]+$/.test(v.phone)) e.phone = "Enter a phone number with at least 8 digits, for example 0418 259 750.";
  if (!v.email) e.email = "Enter your email address.";
  else if (!EMAIL_RE.test(v.email)) e.email = "Enter an email address like name@example.com.";
  if (!PREFERENCES[v.preference]) e.preference = "Choose how you'd like us to reply.";
  if (!TYPES[v.type]) e.type = "Choose what your enquiry is about.";
  return e;
}

/* ---------- request helpers ---------- */

async function readBody(req) {
  const type = String(req.headers["content-type"] || "");
  let body = req.body; // Vercel parses JSON and form posts already
  if (body === undefined) {
    const chunks = [];
    let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > 20000) return null;
      chunks.push(c);
    }
    body = Buffer.concat(chunks).toString("utf8");
  }
  if (typeof body === "string") {
    if (type.includes("application/json")) {
      try {
        body = JSON.parse(body);
      } catch {
        return null;
      }
    } else {
      body = Object.fromEntries(new URLSearchParams(body));
    }
  }
  return body && typeof body === "object" ? { data: body, isForm: !type.includes("application/json") } : null;
}

function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "unknown";
}

function send(res, status, body, extraHeaders = {}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extraHeaders });
  res.end(JSON.stringify(body));
}

/** JSON for the page's JavaScript; a redirect for a form posted without JavaScript. */
function respond(res, isForm, status, body, extraHeaders) {
  if (isForm) {
    const to = body.ok ? "/contact-us/thank-you/" : `/contact-us/?error=${encodeURIComponent(body.code || "failed")}`;
    res.writeHead(303, { Location: to, "Cache-Control": "no-store" });
    return res.end();
  }
  return send(res, status, body, extraHeaders);
}

/* ---------- rate limit (per server instance) ---------- */

const hits = new Map();
function rateLimit(ip) {
  const now = Date.now();
  const b = hits.get(ip);
  if (!b || b.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { ok: true };
  }
  b.count++;
  return { ok: b.count <= RATE_MAX, retry: Math.ceil((b.resetAt - now) / 1000) };
}

/* ---------- reCAPTCHA ---------- */

async function verifyRecaptcha(token, ip) {
  const secret = env("RECAPTCHA_CHECKBOX_SECRET_KEY");
  if (!secret) return "skipped";
  if (typeof token !== "string" || !token) return "rejected";
  try {
    const r = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token.slice(0, 4000), remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    });
    const d = await r.json();
    if (d.success) return "verified";
    const codes = d["error-codes"] || [];
    if (codes.includes("invalid-input-secret") || codes.includes("missing-input-secret")) {
      console.warn("[enquiry] RECAPTCHA_CHECKBOX_SECRET_KEY is wrong; not being checked");
      return "skipped";
    }
    return "rejected";
  } catch {
    console.warn("[enquiry] could not reach Google to verify reCAPTCHA; accepted without it");
    return "skipped";
  }
}

/* ---------- the email ---------- */

function buildEmail(v, ref, site) {
  const rows = [
    ["Name", v.name],
    ["Phone", v.phone],
    ["Email", v.email],
    ["Reply by", PREFERENCES[v.preference]],
    ["Enquiry", TYPES[v.type]],
    ["Plan number or address", v.plan || "Not given"],
    ["Message", v.message || "No message"],
  ];
  const from = `https://${site}/contact-us/`;
  const text = `New website enquiry (${ref})\n\n${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nSent from ${from}`;
  const call =
    v.preference === "call"
      ? `<p style="margin:20px 0 0"><a href="tel:${esc(v.phone.replace(/[^\d+]/g, ""))}" style="display:inline-block;padding:10px 16px;background:#d0281b;color:#ffffff;text-decoration:none;border-radius:999px;font-weight:bold">Call ${esc(v.name.split(" ")[0])}</a></p>`
      : "";
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f3f6fb;font-family:Arial,Helvetica,sans-serif;color:#0f1b3d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6fb;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e1e7f0;border-top:4px solid #d0281b">
<tr><td style="padding:24px 28px 8px"><p style="margin:0;font-size:20px;font-weight:bold;color:#1b2a5e">Unit Entitlement Valuations</p>
<p style="margin:6px 0 0;font-size:14px;color:#5f6a82">New website enquiry, reference ${ref}</p></td></tr>
<tr><td style="padding:12px 28px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
${rows.map(([k, val]) => `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #e1e7f0;color:#5f6a82;vertical-align:top;width:34%">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #e1e7f0;vertical-align:top;white-space:pre-wrap">${esc(val)}</td></tr>`).join("")}
</table>${call}</td></tr></table>
<p style="font-size:12px;color:#5f6a82">Sent from ${esc(from)}</p>
</td></tr></table></body></html>`;
  return { text, html };
}

function transport() {
  const nodemailer = require("nodemailer");
  const port = Number(env("SMTP_PORT") || 465);
  return nodemailer.createTransport({
    host: env("SMTP_HOST"),
    port,
    secure: env("SMTP_SECURE") ? env("SMTP_SECURE") === "true" : port === 465,
    auth: { user: env("SMTP_USER"), pass: process.env.SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

async function deliver(mail) {
  if (isMock()) {
    const dir = path.resolve(env("MAIL_MOCK_DIR") || ".mail-outbox");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${Date.now()}-${mail.reference}.json`), JSON.stringify({ transport: "mock", from: fromAddress() || "mock@localhost", ...mail }, null, 2));
    return true;
  }
  if (!smtpReady()) return false;
  try {
    const info = await transport().sendMail({
      from: { name: "Unit Entitlement Valuations Website", address: fromAddress() },
      to: mail.to,
      replyTo: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      headers: { "X-Enquiry-Reference": mail.reference },
    });
    return info.accepted && info.accepted.length > 0 && !(info.rejected && info.rejected.length);
  } catch (err) {
    console.error(`[enquiry] ${mail.reference}: SMTP failed: ${err.code || err.message}`);
    return false;
  }
}

/* ---------- main ---------- */

module.exports = async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method === "GET") {
    const missing = [];
    if (!recipients().length) missing.push("QUOTE_TO_EMAIL");
    for (const k of ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"]) if (!isMock() && !env(k)) missing.push(k);
    const status = {
      ok: true,
      emailDelivery: isMock() ? "mock" : missing.length ? "not configured" : "smtp",
      missing,
      recaptchaSecretKeySet: !!env("RECAPTCHA_CHECKBOX_SECRET_KEY"),
    };
    const url = new URL(req.url, "http://localhost");
    if (url.searchParams.get("check") === "smtp") {
      if (isMock() || !smtpReady()) status.smtpLogin = "unconfigured";
      else {
        try {
          await transport().verify();
          status.smtpLogin = "ok";
        } catch (err) {
          status.smtpLogin = err.code === "EAUTH" || err.responseCode === 535 ? "auth-failed" : "connect-failed";
        }
      }
    }
    return send(res, 200, status);
  }
  if (req.method !== "POST") {
    res.writeHead(405, { Allow: "GET, POST" });
    return res.end();
  }

  const parsed = await readBody(req);
  if (!parsed) return send(res, 400, { ok: false, code: "bad_request", message: "The form could not be read. Refresh the page and try again." });
  const { data, isForm } = parsed;
  const ip = clientIp(req);

  // Spam traps: a filled hidden field, or a form completed impossibly fast, look like success but send nothing.
  const started = Number(data.startedAt || 0);
  if ((typeof data[HONEYPOT] === "string" && data[HONEYPOT]) || (!isForm && started && Date.now() - started < MIN_FILL_MS)) {
    return respond(res, isForm, 200, { ok: true, reference: reference() });
  }

  const rate = rateLimit(ip);
  if (!rate.ok) return respond(res, isForm, 429, { ok: false, code: "rate", message: "Too many messages from this connection. Please call us instead." }, { "Retry-After": String(rate.retry) });

  const values = clean(data);
  const errors = validate(values);
  if (Object.keys(errors).length) return respond(res, isForm, 422, { ok: false, code: "invalid", errors });

  if ((await verifyRecaptcha(data["g-recaptcha-response"], ip)) === "rejected") {
    return respond(res, isForm, 400, { ok: false, code: "captcha", message: "Please tick “I'm not a robot” and try again." });
  }

  const to = recipients();
  if (!to.length || (!isMock() && !smtpReady())) {
    return respond(res, isForm, 503, { ok: false, code: "unconfigured", message: `Your message could not be sent. Please call us on ${PHONE}.` });
  }

  const ref = reference();
  const site = String(req.headers.host || "www.uevals.com.au").replace(/:\d+$/, "");
  const { text, html } = buildEmail(values, ref, site);
  const ok = await deliver({
    to,
    replyTo: values.email,
    subject: `Website enquiry: ${TYPES[values.type]} (${values.name})`.slice(0, 180),
    text,
    html,
    reference: ref,
  });
  if (!ok) return respond(res, isForm, 502, { ok: false, code: "delivery", message: `Your message could not be sent. Please call us on ${PHONE}.` });
  return respond(res, isForm, 200, { ok: true, reference: ref });
};
