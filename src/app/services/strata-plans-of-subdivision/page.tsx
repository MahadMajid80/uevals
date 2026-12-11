import Link from "next/link";
import { ServicePage, type FaqItem } from "@/components/ServicePage";
import { LAW, routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("subdivision");

const faqs: FaqItem[] = [
  {
    q: "Do the unit entitlements of the other lots change when I subdivide my lot?",
    a: "Not when the subdivision only divides your lot. The new lots share the original lot's entitlement, so their total equals what the original lot had. When common property is involved, the entitlements of all lots in the scheme can be altered and the aggregate can change.",
  },
  {
    q: "What about consolidating two lots into one?",
    a: "A strata plan of consolidation also needs a schedule for the new lot, and the entitlement of the consolidated lot comes from the lots that were combined. We confirm the right certificate for your plan before we start.",
  },
  {
    q: "Is the Valuer's Certificate for a subdivision the same as for a new plan?",
    a: "No. The type of certificate depends on whether the subdivision affects common property, a development lot, or neither. Using the wrong one is a common reason for a requisition from NSW LRS.",
  },
  {
    q: "What changed on 11 December 2023?",
    a: "Strata law changes from 11 December 2023 altered how the Valuer's Certificate is produced for strata plans of subdivision dealing with common property. Our managing director, Wal Dobrow, helped shape that change, and NSW LRS uses the certificate he drafted.",
  },
];

export default function Subdivision() {
  return (
    <ServicePage
      routeKey="subdivision"
      serviceType="Unit entitlement valuation for a strata plan of subdivision or consolidation"
      h1="Unit entitlements for strata plans of subdivision"
      lead={<p>Subdividing a lot, adding lots from common property, or subdividing a development lot? Each needs a different Valuer&rsquo;s Certificate and a different way of calculating the entitlements.</p>}
      law="Strata Schemes Development Act 2015, sections 13–15"
      faqs={faqs}
    >
      <h2>Three situations, three methods</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">The subdivision</th>
            <th scope="col">What happens to the entitlements</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A lot is subdivided, with no common property involved</td>
            <td>The new lots share the original lot&rsquo;s entitlement. Their total must equal the entitlement of the lot they came from.</td>
          </tr>
          <tr>
            <td>The subdivision involves common property</td>
            <td>The entitlements of every lot in the scheme can be altered, and the aggregate can change.</td>
          </tr>
          <tr>
            <td>A development lot is subdivided</td>
            <td>The development lot&rsquo;s entitlement is apportioned among the new lots under the rules for staged development.</td>
          </tr>
        </tbody>
      </table>
      <p>
        These rules come from the <a href={LAW.ssda}>Strata Schemes Development Act 2015</a> and the{" "}
        <a href={LAW.lrsChange}>Registrar General&rsquo;s guidelines</a>. Getting the category wrong means the wrong certificate, and that means a requisition and a delay.
      </p>

      <h2>A specialised area we know well</h2>
      <p>
        Subdivision work is where valuers most often trip up. The certificate wording, the valuation day and the method all depend on the facts of the plan. Our managing director helped shape the Valuer&rsquo;s Certificate now used for strata plans of subdivision involving common property, after the law changed on 11 December 2023.
      </p>

      <h2>Consolidations</h2>
      <p>
        Combining lots, for example two apartments joined into one, needs a strata plan of consolidation and a schedule for the consolidated lot. We prepare that too.
      </p>

      <h2>What we need from you</h2>
      <ul>
        <li>The strata plan number and the surveyor&rsquo;s draft plan of subdivision or consolidation</li>
        <li>Whether any common property is being converted, added or affected</li>
        <li>The current Schedule of Unit Entitlement, if you have it</li>
        <li>Your lodgment deadline</li>
      </ul>
      <p>
        Not sure which category your plan falls into? <Link href={routes.contact.path}>Ask us</Link>, it takes a few minutes on the phone.
      </p>
    </ServicePage>
  );
}
