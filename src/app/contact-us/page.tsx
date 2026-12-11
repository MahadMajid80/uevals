import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/Parts";
import { CONTACT, PEOPLE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contact");

export default function Contact() {
  return (
    <>
      <PageHead
        routeKey="contact"
        h1="Request a unit entitlement valuation"
        lead={<p>Tell us about the plan and how to reach you. A Qualified Valuer will reply, usually the same day. For anything urgent, call {CONTACT.phone}.</p>}
      />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2 className="visually-hidden">Enquiry form</h2>
            <ContactForm />
          </div>
          <aside className="contact-card" aria-labelledby="details-title">
            <h2 id="details-title">Contact details</h2>
            <dl>
              <div>
                <dt>Phone, {CONTACT.hours}</dt>
                <dd>
                  <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </dd>
              </div>
              {PEOPLE.map((p) => (
                <div key={p.id}>
                  <dt>{p.name}, {p.role}</dt>
                  <dd>
                    <a href={`mailto:${p.email}`}>{p.email}</a>
                  </dd>
                </div>
              ))}
              <div>
                <dt>Office</dt>
                <dd>
                  <address style={{ fontStyle: "normal" }}>
                    {CONTACT.street}
                    <br />
                    {CONTACT.suburb} {CONTACT.state} {CONTACT.postcode}
                  </address>
                  <a href={CONTACT.mapUrl} rel="noopener" target="_blank" style={{ fontWeight: 400, fontSize: "0.95rem" }}>
                    Open in Google Maps
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
