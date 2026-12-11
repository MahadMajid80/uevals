import Link from "next/link";
import { CtaBand, PageHead, ServiceLedger } from "@/components/Parts";
import { CONTACT, routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("services");

export default function Services() {
  return (
    <>
      <PageHead
        routeKey="services"
        h1="Unit entitlement valuation services"
        lead={
          <p>
            We do one thing: unit entitlements for NSW strata and community plans. That focus is why surveyors, developers and strata lawyers send their plans to us, and why our certificates go through NSW LRS without fuss.
          </p>
        }
      />
      <section className="section">
        <div className="wrap">
          <ServiceLedger headingLevel={2} />
        </div>
      </section>
      <section className="section section--panel" aria-labelledby="how-title">
        <div className="wrap feature">
          <div>
            <h2 id="how-title">How we work</h2>
          </div>
          <div className="prose">
            <ul>
              <li>
                <strong>You speak to a valuer.</strong> Call {CONTACT.phone} and you reach a Qualified Valuer, not a call centre, {CONTACT.hours}.
              </li>
              <li>
                <strong>Clear timing.</strong> We tell you when the certificate will be ready before we start, and urgent plans can often be done within 24 hours.
              </li>
              <li>
                <strong>Documents that lodge.</strong> Every Valuer&rsquo;s Certificate carries the details NSW LRS checks: membership class and number, company and valuation day.
              </li>
              <li>
                <strong>Reasoning on file.</strong> A Statement of Reasoning sits behind every schedule, in case it&rsquo;s ever questioned.
              </li>
            </ul>
            <p>
              Not sure which service fits your plan? Read <Link href={routes.guide.path}>unit entitlements explained</Link> or <Link href={routes.contact.path}>send us the details</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
