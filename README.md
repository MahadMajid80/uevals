# Unit Entitlement Valuations (uevals.com.au)

Plain **HTML, CSS and JavaScript**. No framework and no build step. One small serverless function sends the contact form.

```
public/                 the website (Vercel serves this folder as-is)
  index.html            homepage; every other page is <folder>/index.html
  assets/css/site.css   all styles (brand colours and sizes at the top, in :root)
  assets/js/site.js     Services menu, mobile menu, contact form
  assets/fonts/         Plus Jakarta Sans and Inter (self-hosted)
  images/               photos (640/1200/2000 px), logo, share image
  404.html  robots.txt  sitemap.xml
api/enquiry.js          contact form → email (POST /api/enquiry/), status check (GET /api/enquiry/?check=smtp)
vercel.json             static site settings, redirects, security headers, noindex on *.vercel.app
dev-server.js           local preview: npm install && npm run dev → http://localhost:3000
```

## Environment variables (Vercel → Settings → Environment Variables)

| Key | What |
|---|---|
| SMTP_HOST / SMTP_PORT / SMTP_SECURE | rs00023.pa.smartservers.com.au / 465 / true |
| SMTP_USER / SMTP_PASS | website@uevals.com.au and its password (enquiries are sent from this mailbox) |
| QUOTE_TO_EMAIL | who receives enquiries (comma separated) |
| RECAPTCHA_CHECKBOX_SECRET_KEY | reCAPTCHA v2 secret (the site key is in `public/contact-us/index.html`) |

Check after a deploy: `/api/enquiry/?check=smtp` should show `"emailDelivery":"smtp"`, `"smtpLogin":"ok"`, `"recaptchaSecretKeySet":true`.

## Editing

Each page is a normal HTML file. The header, menu and footer are repeated in every page, so change them with a
find-and-replace across `public/`. Push to `main` and Vercel publishes it in about a minute.

The previous Next.js version is kept on the `nextjs-version` branch.
