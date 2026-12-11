// Checks the SMTP settings in .env.local: logs in to the mail server and sends one test email
// from SMTP_USER to QUOTE_TO_EMAIL. Run with: npm run test:smtp
import { readFileSync } from "node:fs";
import nodemailer from "nodemailer";

try {
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {
  console.error("No .env.local found. Copy .env.example to .env.local and fill in SMTP_PASS.");
  process.exit(1);
}
const { SMTP_HOST, SMTP_PORT = "465", SMTP_USER, SMTP_PASS, QUOTE_TO_EMAIL } = process.env;
if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !QUOTE_TO_EMAIL) {
  console.error("Missing one of SMTP_HOST, SMTP_USER, SMTP_PASS, QUOTE_TO_EMAIL in .env.local");
  process.exit(1);
}
const port = Number(SMTP_PORT);
const t = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
try {
  await t.verify();
  console.log(`Login OK: ${SMTP_USER} on ${SMTP_HOST}:${port}`);
  const info = await t.sendMail({
    from: `"Unit Entitlement Valuations Website" <${SMTP_USER}>`,
    to: QUOTE_TO_EMAIL,
    subject: "SMTP test from the uevals.com.au website",
    text: "This is a test message. If you can read it, the website can send enquiry emails.",
  });
  console.log(`Test email accepted for ${info.accepted.join(", ")}`);
} catch (err) {
  console.error(err.code === "EAUTH" ? "Login failed: the server rejected the email address or password." : `Failed: ${err.message}`);
  process.exit(1);
}
