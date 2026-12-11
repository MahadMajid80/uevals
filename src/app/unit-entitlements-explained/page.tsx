import Link from "next/link";
import { CtaBand, Faq, PageHead, ServiceAside } from "@/components/Parts";
import { LAW, routes } from "@/lib/site";
import { JsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("guide");

const UPDATED = "December 2026";

const faqs = [
  {
    q: "What is a unit entitlement?",
    a: "A whole number given to each lot in a strata or community scheme, shown in the Schedule of Unit Entitlement on the registered plan. It sets the lot's share of the scheme: how levies are divided, how some votes are counted and the lot's share of the land value.",
  },
  {
    q: "How are unit entitlements calculated in NSW?",
    a: "A Qualified Valuer values every lot on a market value basis at the valuation day and apportions the entitlements in proportion to those values, as whole numbers that add up to the aggregate unit entitlement.",
  },
  {
    q: "Can a developer set the unit entitlements?",
    a: "No. Since the 2016 strata reforms, the entitlements for a new strata plan must be determined by a Qualified Valuer on a market value basis, and a Valuer's Certificate must accompany the schedule.",
  },
  {
    q: "Can unit entitlements be changed after registration?",
    a: "Yes, in limited ways: by the Tribunal under section 236 of the Strata Schemes Management Act 2015 if the allocation was unreasonable, by a revised schedule at the conclusion of a development scheme, or on a subdivision or consolidation of lots.",
  },
  {
    q: "Do the 2026 strata law changes affect unit entitlements?",
    a: "The staged NSW reforms, including those starting on 1 April 2026 and 1 October 2026, focus on areas such as developer documentation and strata committee obligations. Unit entitlements are still apportioned on a market value basis and certified by a Qualified Valuer.",
  },
  {
    q: "Where can I find the unit entitlements for my lot?",
    a: "On the Schedule of Unit Entitlement in the registered strata plan, which can be searched through NSW LRS or an information broker. The owners corporation's records and a strata information certificate also show them.",
  },
];

export default function Guide() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHead
        routeKey="guide"
        h1="Unit entitlements explained"
        lead={<p>A plain-English guide for owners, developers and surveyors: what unit entitlements are, how a Qualified Valuer calculates them, what they decide, and how they can be changed in NSW.</p>}
        law={`Updated ${UPDATED}`}
      />
      <section className="section">
        <div className="wrap prose-layout">
          <article className="prose">
            <h2 id="what">What is a unit entitlement?</h2>
            <p>
              Every lot in a strata scheme is given a unit entitlement: a whole number listed against the lot in the <strong>Schedule of Unit Entitlement</strong> on the registered strata plan. The total of all the lots&rsquo; entitlements is the <strong>aggregate unit entitlement</strong>. A lot&rsquo;s entitlement divided by the aggregate is its share of the scheme.
            </p>
            <p>
              Community, precinct and neighbourhood schemes have schedules of unit entitlement too, under the <a href={LAW.clda}>Community Land Development Act 2021</a>.
            </p>

            <h2 id="decide">What unit entitlements decide</h2>
            <table>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">How the entitlement is used</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Levies</td>
                  <td>Contributions to the administrative fund and the capital works fund are generally levied in proportion to unit entitlement.</td>
                </tr>
                <tr>
                  <td>Voting</td>
                  <td>Some votes can be taken by unit entitlement, for example on a poll, instead of one vote per lot.</td>
                </tr>
                <tr>
                  <td>Rates and land tax</td>
                  <td>The Valuer General values the whole strata site; each lot&rsquo;s share of that land value follows its unit entitlement.</td>
                </tr>
                <tr>
                  <td>Ownership of common property</td>
                  <td>Owners hold the common property as tenants in common in shares proportional to their unit entitlements.</td>
                </tr>
              </tbody>
            </table>
            <p>Because these numbers stay with the scheme for decades, a schedule that is wrong at registration is wrong for every owner who comes after.</p>

            <h2 id="calculate">How unit entitlements are calculated</h2>
            <p>
              Under <a href={LAW.ssdaSch2}>Schedule 2 of the Strata Schemes Development Act 2015</a>, unit entitlements are apportioned on a <strong>market value basis</strong> at the <strong>valuation day</strong>. In practice, a Qualified Valuer:
            </p>
            <ol>
              <li>inspects or reviews the plans and the attributes of every lot,</li>
              <li>assesses each lot&rsquo;s market value relative to the others (area, level, views, aspect, car parking, storage, outdoor space and use),</li>
              <li>converts those values into whole-number entitlements that add up to the aggregate, and</li>
              <li>certifies the schedule in a Valuer&rsquo;s Certificate, with a Statement of Reasoning on file.</li>
            </ol>
            <div className="callout">
              <p>
                <strong>A simple example.</strong> In a building where one penthouse is worth twice as much as each of the other apartments, the penthouse should carry roughly twice the entitlement, and so pay roughly twice the levies. Before 2016, a developer could give a retained penthouse a low entitlement and pass costs to buyers. That is no longer allowed.
              </p>
            </div>

            <h2 id="who">Who can certify them</h2>
            <p>
              Only a <Link href={routes.qualified.path}>Qualified Valuer</Link> as defined in the Act: in short, members of the Australian Property Institute, the Australian Valuers Institute or the Royal Institution of Chartered Surveyors in qualifying classes of membership. &ldquo;Registered valuer&rdquo; has meant nothing in NSW since the Valuers Act 2003 was repealed in March 2016.
            </p>
            <p>
              The Valuer&rsquo;s Certificate must show the valuer&rsquo;s full name and company, confirm they are a qualified valuer, and give their professional body, membership class and number and the valuation day. NSW LRS checks these at lodgment.
            </p>

            <h2 id="when">When you need a Valuer&rsquo;s Certificate</h2>
            <ul>
              <li>
                <Link href={routes.newPlans.path}>Registering a new strata plan</Link>, including one with a development lot
              </li>
              <li>
                <Link href={routes.subdivision.path}>A strata plan of subdivision or consolidation</Link>
              </li>
              <li>
                <Link href={routes.community.path}>Community, precinct or neighbourhood scheme plans</Link>
              </li>
              <li>A revised schedule at the conclusion of a development scheme</li>
              <li>
                <Link href={routes.reallocation.path}>An application to the Tribunal to reallocate entitlements</Link>
              </li>
            </ul>

            <h2 id="change">How unit entitlements can be changed</h2>
            <h3>By the Tribunal</h3>
            <p>
              The NSW Civil and Administrative Tribunal may reallocate entitlements under <a href={LAW.ssmaS236}>section 236 of the Strata Schemes Management Act 2015</a> if it considers the allocation was unreasonable. It has regard to the respective values of the lots, needs a Qualified Valuer&rsquo;s certificate, and has a discretion whether to make the order.
            </p>
            <h3>At the end of a development scheme</h3>
            <p>
              Where a scheme was developed in stages, the owners corporation can lodge a revised schedule that reflects market value within 2 years of the development scheme concluding, with a Qualified Valuer&rsquo;s certificate.
            </p>
            <h3>On subdivision or consolidation</h3>
            <p>
              When a lot is subdivided without affecting common property, the new lots share the original entitlement. When common property is involved, every lot&rsquo;s entitlement can be altered and the aggregate can change.
            </p>

            <h2 id="2026">Strata law in 2026</h2>
            <p>
              NSW has been introducing strata reforms in stages since 11 December 2023, with further changes on 1 July 2025, 27 October 2025, 1 April 2026 and 1 October 2026. The 2026 stages cover matters such as standard-form documents from developers and training for strata committee members. The rule for unit entitlements stays the same: apportioned on a market value basis and certified by a Qualified Valuer. See NSW Fair Trading&rsquo;s summary of the <a href={LAW.fairTradingChanges}>strata law changes</a>.
            </p>
            <p className="updated">This guide is general information about NSW law as at {UPDATED}, not legal advice. For advice on a dispute, speak to a strata lawyer.</p>
          </article>
          <ServiceAside current="guide" />
        </div>
      </section>
      <section className="section section--panel" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="faq-title">Unit entitlement questions</h2>
          </div>
          <Faq items={faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
