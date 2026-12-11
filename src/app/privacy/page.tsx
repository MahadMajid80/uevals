import { PageHead } from "@/components/Parts";
import { BRAND, CONTACT } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy");

export default function Privacy() {
  return (
    <>
      <PageHead routeKey="privacy" h1="Privacy policy" lead={<p>How {BRAND.legalName} handles personal information sent through this website.</p>} />
      <section className="section">
        <div className="wrap">
          <article className="prose">
            <h2>What we collect</h2>
            <p>When you use the enquiry form we collect your name, phone number, email address (if given), your reply preference and the details you choose to tell us about your plan or property. We do not use tracking or advertising cookies.</p>
            <h2>Why we collect it</h2>
            <p>Only to answer your enquiry, quote for and carry out the valuation you ask for, and keep proper records of our professional work.</p>
            <h2>Who sees it</h2>
            <p>Our valuers and staff. We do not sell or rent personal information. Enquiries are delivered by email through our hosting and email providers, and the form uses Google reCAPTCHA to block spam, which is subject to Google&rsquo;s privacy policy.</p>
            <h2>Keeping it secure</h2>
            <p>The site uses encrypted connections (HTTPS). We keep enquiry records only as long as we need them for the purposes above and our professional obligations.</p>
            <h2>Access and correction</h2>
            <p>
              You can ask to see or correct the personal information we hold about you. Contact us on <a href={CONTACT.phoneHref}>{CONTACT.phone}</a> or <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, or write to {CONTACT.street}, {CONTACT.suburb} {CONTACT.state} {CONTACT.postcode}.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
