import Link from "next/link";
import { ServicePage, type FaqItem } from "@/components/ServicePage";
import { LAW, routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("newPlans");

const faqs: FaqItem[] = [
  {
    q: "Who prepares the Schedule of Unit Entitlement for a new strata plan?",
    a: "The surveyor shows the schedule on the plan's administration sheet, but each lot's unit entitlement must be determined by a Qualified Valuer on a market value basis, and the Valuer's Certificate certifies it. A developer can no longer choose the numbers.",
  },
  {
    q: "How long does a Valuer's Certificate take?",
    a: "It depends on the number of lots and how complete the information is. Straightforward plans are often finished within 24 hours, and we confirm a time when you send the plan.",
  },
  {
    q: "What happens if the plan includes a development lot?",
    a: "The schedule is apportioned differently and the valuation method changes, because the development lot will be subdivided later. When the development scheme concludes, the owners corporation may lodge a revised schedule of unit entitlement, which also needs a Qualified Valuer's certificate.",
  },
  {
    q: "Do unit entitlements have to add up to a round number?",
    a: "No particular total is required. Each entitlement must be a whole number, and together they make up the aggregate unit entitlement shown at the foot of the schedule.",
  },
];

export default function NewStrataPlans() {
  return (
    <ServicePage
      routeKey="newPlans"
      serviceType="Valuer's Certificate and Schedule of Unit Entitlement for a new strata plan"
      h1="Valuer's Certificate for a new strata plan"
      lead={<p>The Schedule of Unit Entitlement, Valuer&rsquo;s Certificate and Statement of Reasoning your plan needs to be lodged at NSW Land Registry Services, prepared by a Qualified Valuer.</p>}
      law="Strata Schemes Development Act 2015, Schedule 2"
      faqs={faqs}
    >
      <h2>What you receive</h2>
      <ul>
        <li>
          <strong>The Valuer&rsquo;s Certificate</strong>, completed with the details NSW LRS checks at lodgment: the valuer&rsquo;s name and company, confirmation they are a Qualified Valuer, their professional body, membership class and number, and the valuation day.
        </li>
        <li>
          <strong>The Schedule of Unit Entitlement</strong>, with every lot&rsquo;s entitlement as a whole number, apportioned on a market value basis and totalling the aggregate unit entitlement.
        </li>
        <li>
          <strong>A Statement of Reasoning</strong> explaining how the entitlements were reached, as our professional standards require. If a lot owner ever questions the schedule, the reasoning is on file.
        </li>
      </ul>

      <h2>How we value the lots</h2>
      <p>
        Unit entitlements must reflect the relative market value of each lot at the valuation day. We look at what a buyer would pay for each lot compared with the others: floor area, level and outlook, aspect and light, number of bedrooms, car spaces and storage included in the lot, courtyards and terraces, and whether the lot is residential, retail or commercial.
      </p>
      <p>
        The result is a schedule that is fair to the first buyers and to everyone who buys after them, because levies and voting will follow these numbers for the life of the scheme.
      </p>

      <h2>Plans with a development lot</h2>
      <p>
        A new strata plan can include a development lot that will be subdivided later, as part of a staged development. That changes both the schedule and the method of valuation, and very few valuers deal with it often. We do.
      </p>
      <p>
        When the development scheme concludes, the owners corporation may replace the original schedule with a revised one that reflects market value, lodged within 2 years of the conclusion with a Qualified Valuer&rsquo;s certificate (section 90 of the Act). We prepare those too.
      </p>

      <h2>What we need from you</h2>
      <ul>
        <li>The surveyor&rsquo;s draft strata plan, or the floor plans with lot numbers</li>
        <li>Lot areas, including any car spaces, storage and courtyards that form part of each lot</li>
        <li>The intended use of each lot (residential, retail, commercial)</li>
        <li>Whether the plan includes a development lot or is part of a staged development</li>
        <li>Your deadline for lodgment</li>
      </ul>
      <p>
        Don&rsquo;t have everything yet? <Link href={routes.contact.path}>Send what you have</Link> and we&rsquo;ll tell you what&rsquo;s missing.
      </p>

      <div className="callout">
        <p>
          <strong>Check before you engage anyone.</strong> Only a Qualified Valuer as defined in the{" "}
          <a href={LAW.ssda}>Strata Schemes Development Act 2015</a> can sign this certificate. <Link href={routes.qualified.path}>How to check</Link>.
        </p>
      </div>
    </ServicePage>
  );
}
