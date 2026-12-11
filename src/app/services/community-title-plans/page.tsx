import Link from "next/link";
import { ServicePage, type FaqItem } from "@/components/ServicePage";
import { LAW, routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("community");

const faqs: FaqItem[] = [
  {
    q: "Which law applies to community title unit entitlements now?",
    a: "The Community Land Development Act 2021 and its 2021 Regulation, which replaced the 1989 Acts. The Valuer's Certificate must confirm the valuer is a qualified valuer as defined in that Act.",
  },
  {
    q: "What is the valuation day for a community scheme plan?",
    a: "For a scheme plan, the Regulation sets the valuation day as a day within 2 months before the application for the subdivision certificate. We confirm the right day for your plan type before we value.",
  },
  {
    q: "Can community unit entitlements be revised later?",
    a: "Yes. When development of a community, precinct or neighbourhood scheme is complete, the initial schedule may no longer reflect the values of the lots, and a revised schedule can be lodged. A Qualified Valuer's revaluation supports it.",
  },
];

export default function Community() {
  return (
    <ServicePage
      routeKey="community"
      serviceType="Unit entitlement valuation for community title plans"
      h1="Unit entitlements for community title plans"
      lead={<p>Valuer&rsquo;s Certificates and schedules for community, precinct and neighbourhood scheme plans and their subdivisions, under the Community Land Development Act 2021.</p>}
      law="Community Land Development Act 2021"
      faqs={faqs}
    >
      <h2>Community schemes work differently</h2>
      <p>
        A community scheme layers associations: a community scheme over precinct, neighbourhood and strata schemes, often built in stages over many years. The schedule of unit entitlement for each scheme plan, and for each later subdivision, must be based on the comparative market value of the lots as determined by a Qualified Valuer.
      </p>

      <h2>What the certificate must contain</h2>
      <p>
        Under the <a href={LAW.lrsCommunity}>Registrar General&rsquo;s guidelines for community schemes</a>, the Valuer&rsquo;s Certificate gives:
      </p>
      <ul>
        <li>the valuer&rsquo;s full name and the company they work for</li>
        <li>confirmation that they are a qualified valuer as defined in the <a href={LAW.clda}>Community Land Development Act 2021</a></li>
        <li>their professional body, class of membership and membership number</li>
        <li>the valuation day, set by section 31 of the Community Land Development Regulation 2021</li>
      </ul>

      <h2>Staged schemes and revised schedules</h2>
      <p>
        As stages are completed and development lots are subdivided, entitlements are apportioned again. At the end of the development, the initial schedule may no longer reflect the values of the lots, and a revised schedule can be lodged to share contributions fairly. We value at each of those points.
      </p>

      <h2>Experience with large schemes</h2>
      <p>
        Wal Dobrow has assessed the unit entitlements of some of the largest community and strata schemes in NSW. Talk to us early in the planning of a staged community scheme and the schedules will line up from the first stage to the last.
      </p>
      <p>
        <Link href={routes.contact.path}>Tell us about your scheme</Link>.
      </p>
    </ServicePage>
  );
}
