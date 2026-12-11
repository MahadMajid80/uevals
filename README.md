# Unit Entitlement Valuations (uevals.com.au)

Next.js 16 site for Unit Entitlement Valuations Pty Limited: NSW unit entitlement valuations for strata and community title plans.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in SMTP_PASS (and reCAPTCHA keys if used)
npm run dev                  # http://localhost:3000
```

## Enquiry email

The contact form sends from `website@uevals.com.au` through `rs00023.pa.smartservers.com.au:465` (SSL) to `QUOTE_TO_EMAIL`.
Set the variables from `.env.example` in Vercel (Project → Settings → Environment Variables). Never commit the password.

- `npm run test:smtp`: logs in and sends one test email using `.env.local`.
- `GET /api/enquiry/?check=smtp` on the live site: confirms the mailbox login (`"smtpLogin":"ok"`); nothing is sent.

## Checks

```bash
npm run check      # typecheck, lint, build
npm run test:e2e   # Playwright: SEO, accessibility, menus, enquiry form
```
