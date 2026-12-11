import Link from "next/link";
import { ServicePage, type FaqItem } from "@/components/ServicePage";
import { LAW, routes } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("reallocation");

const faqs: FaqItem[] = [
  {
    q: "When can the Tribunal reallocate unit entitlements?",
    a: "Under section 236 of the Strata Schemes Management Act 2015, the NSW Civil and Administrative Tribunal may order a new allocation if it considers the existing allocation was unreasonable, for example when the strata plan or a strata plan of subdivision was registered. The power is discretionary.",
  },
  {
    q: "Who can apply?",
    a: "The Act gives standing to certain persons, including the owners corporation and lot owners. A strata lawyer can confirm whether you can apply and how; we provide the valuation evidence.",
  },
  {
    q: "Why do you offer two stages?",
    a: "Because an Expert Witness Report is a significant cost, and not every schedule that feels unfair is unreasonable at law. Stage 1 tells you whether the case is worth pursuing before you commit to Stage 2.",
  },
  {
    q: "What happens if an expert report doesn't meet the Tribunal's standards?",
    a: "It may not be admitted, or it may be given little weight. Our reports are prepared under the Tribunal's expert witness code of conduct by valuers with specialised knowledge of strata unit entitlements.",
  },
];

export default function Reallocation() {
  return (
    <ServicePage
      routeKey="reallocation"
      serviceType="Expert witness valuation for reallocation of unit entitlements"
      h1="Reallocation of existing unit entitlements"
      lead={<p>If the entitlements in your scheme don&rsquo;t reflect the values of the lots, the Tribunal can reallocate them. We tell you first whether you have a case, then provide the expert evidence.</p>}
      law="Strata Schemes Management Act 2015, section 236"
      faqs={faqs}
    >
      <h2>A two-stage, cost-effective approach</h2>
      <h3>Stage 1: Is the schedule unreasonable?</h3>
      <p>
        We review the existing Schedule of Unit Entitlement against the relative values of the lots and give you our opinion on whether it was unreasonable and whether it should be changed. If the answer is no, you have saved the cost of a full report.
      </p>
      <h3>Stage 2: Expert Witness Report</h3>
      <p>
        If you decide to proceed, we prepare an Expert Witness Valuation Report in accordance with the Tribunal&rsquo;s code of conduct for experts, including a proposed schedule apportioned on a market value basis. Our valuers can give evidence if the matter is heard.
      </p>

      <h2>What the Tribunal looks at</h2>
      <p>
        Under <a href={LAW.ssmaS236}>section 236 of the Strata Schemes Management Act 2015</a>, the Tribunal has regard to the respective values of the lots and to other matters it considers relevant. An application must be supported by a Qualified Valuer&rsquo;s certificate setting out the valuation of the lots. Even an unreasonable allocation is not changed automatically: the Tribunal has a discretion, which is why the quality of the evidence matters.
      </p>
      <blockquote>The true measure of a valuer&rsquo;s opinion is whether the Court or Tribunal accepts it.</blockquote>
      <p>
        Our valuers have been involved in unit entitlement and valuation matters in the Tribunal, the District Court and the Land and Environment Court. <Link href={`${routes.about.path}#cases`}>See the cases</Link>.
      </p>

      <h2>Other ways entitlements change</h2>
      <ul>
        <li>
          <strong>At the end of a development scheme:</strong> the owners corporation can lodge a revised schedule within 2 years of the scheme concluding, with a Qualified Valuer&rsquo;s certificate (section 90, Strata Schemes Development Act 2015).
        </li>
        <li>
          <strong>On a subdivision involving common property:</strong> the entitlements of all lots can be altered. See <Link href={routes.subdivision.path}>strata plans of subdivision</Link>.
        </li>
      </ul>
    </ServicePage>
  );
}
