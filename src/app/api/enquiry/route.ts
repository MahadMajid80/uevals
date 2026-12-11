import { NextResponse, type NextRequest } from "next/server";
import { ENQUIRY_TYPES, HONEYPOT, MIN_FILL_MS, PREFERENCES, clean, labelFor, validate, type EnquiryInput } from "@/lib/enquiry";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { mailStatus, recipientsFor, sendMail, verifySmtp } from "@/lib/server/mail";
import { recaptchaSecretSet, verifyRecaptcha } from "@/lib/server/recaptcha";
import { BRAND, CONTACT, SITE_URL, routes } from "@/lib/site";

export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function reference() {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

function buildEmail(v: EnquiryInput, ref: string) {
  const rows: [string, string][] = [
    ["Name", v.name],
    ["Phone", v.phone],
    ["Email", v.email || "Not given"],
    ["Reply by", labelFor(PREFERENCES, v.preference)],
    ["Enquiry", labelFor(ENQUIRY_TYPES, v.type)],
    ["Plan number or address", v.plan || "Not given"],
    ["Message", v.message || "No message"],
  ];
  const text = `New website enquiry (${ref})\n\n${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nSent from ${SITE_URL}${routes.contact.path}`;
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f4f4f2;font-family:Arial,Helvetica,sans-serif;color:#231e1e">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f2;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e2e0dc;border-top:4px solid #c2271b">
<tr><td style="padding:24px 28px 8px"><p style="margin:0;font-family:Georgia,serif;font-size:20px;color:#231e1e">${esc(BRAND.name)}</p>
<p style="margin:6px 0 0;font-size:14px;color:#696262">New website enquiry, reference ${ref}</p></td></tr>
<tr><td style="padding:12px 28px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
${rows
  .map(
    ([k, val]) =>
      `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #e2e0dc;color:#696262;vertical-align:top;width:34%">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #e2e0dc;vertical-align:top;white-space:pre-wrap">${esc(val)}</td></tr>`,
  )
  .join("")}
</table>
${v.preference === "call" ? `<p style="margin:20px 0 0"><a href="tel:${esc(v.phone.replace(/[^\d+]/g, ""))}" style="display:inline-block;padding:10px 16px;background:#c2271b;color:#ffffff;text-decoration:none;border-radius:4px;font-weight:bold">Call ${esc(v.name.split(" ")[0])}</a></p>` : ""}
</td></tr></table>
<p style="font-size:12px;color:#696262">Sent from ${esc(SITE_URL)}${routes.contact.path}</p>
</td></tr></table></body></html>`;
  return { text, html };
}

function clientIp(req: NextRequest) {
  return (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

/** Status check for whoever deploys the site: settings names only, never values. */
export async function GET(req: NextRequest) {
  // ?check=smtp also logs in to the mail server (no message is sent) to confirm the password works.
  const smtp = req.nextUrl.searchParams.get("check") === "smtp" ? await verifySmtp() : {};
  return NextResponse.json({ ok: true, ...mailStatus(), ...smtp, recaptchaSecretKeySet: recaptchaSecretSet() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const isJson = (req.headers.get("content-type") || "").includes("application/json");
  let body: Record<string, unknown> = {};
  try {
    body = isJson ? await req.json() : Object.fromEntries((await req.formData()).entries());
  } catch {
    body = {};
  }

  // Without JavaScript the form posts here directly; answer with a page instead of JSON.
  const respond = (status: number, payload: Record<string, unknown>) => {
    if (isJson) return NextResponse.json(payload, { status });
    const target = payload.ok ? routes.thanks.path : `${routes.contact.path}?error=${encodeURIComponent(String(payload.code || "failed"))}`;
    return NextResponse.redirect(new URL(target, req.url), 303);
  };

  // Spam traps: a filled honeypot or an impossibly fast submission look like success but send nothing.
  const started = Number(body.startedAt || 0);
  if (typeof body[HONEYPOT] === "string" && body[HONEYPOT]) return respond(200, { ok: true, reference: reference() });
  if (isJson && started && Date.now() - started < MIN_FILL_MS) return respond(200, { ok: true, reference: reference() });

  const rate = await checkRateLimit("contact", clientIp(req));
  if (!rate.allowed) return respond(429, { ok: false, code: "rate", message: "Too many messages from this connection. Please call us instead." });

  const values = clean(body as Record<string, unknown>);
  const errors = validate(values);
  if (Object.keys(errors).length) return respond(422, { ok: false, code: "invalid", errors });

  const captcha = await verifyRecaptcha(body["g-recaptcha-response"], clientIp(req));
  if (captcha === "rejected") return respond(400, { ok: false, code: "captcha", message: "Please tick “I'm not a robot” and try again." });

  const ref = reference();
  const { text, html } = buildEmail(values, ref);
  const result = await sendMail({
    form: "contact",
    to: recipientsFor("contact"),
    replyTo: values.email || undefined,
    subject: `Website enquiry: ${labelFor(ENQUIRY_TYPES, values.type)} (${values.name})`,
    text,
    html,
    reference: ref,
  });
  if (!result.ok) {
    return respond(result.reason === "unconfigured" ? 503 : 502, {
      ok: false,
      code: result.reason,
      message: `Your message could not be sent. Please call us on ${CONTACT.phone}.`,
    });
  }
  return respond(200, { ok: true, reference: ref });
}
