import Link from "next/link";
import { CtaBand, Faq, PageHead, ServiceAside } from "@/components/Parts";
import { LAW, routes } from "@/lib/site";
import { JsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("qualified");

const faqs = [
  {
    q: "Is there still such a thing as a registered valuer in NSW?",
    a: "No. The Valuers Act 2003 was repealed on 1 March 2016, and NSW no longer registers valuers. Strata and community title legislation uses the term qualified valuer instead.",
  },
  {
    q: "Does a valuer need to be a Certified Practising Valuer to sign a Valuer's Certificate?",
    a: "The strata legislation does not refer to Certified Practising Valuers. What matters is membership of a recognised professional body in a class of membership that the Act accepts.",
  },
  {
    q: "What happens if an unqualified person signs the certificate?",
    a: "The certificate does not meet the Act, which can delay registration and leave the schedule open to challenge. Knowingly making a false or misleading statement to obtain a financial advantage can also be a criminal offence under section 192G of the Crimes Act 1900.",
  },
];

export default function QualifiedValuer() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHead
        routeKey="qualified"
        h1="Is your valuer a Qualified Valuer?"
        lead={<p>Only a Qualified Valuer as defined in the Strata Schemes Development Act 2015 can sign the Valuer&rsquo;s Certificate for a strata or community plan. Here is how to check, before you rely on one.</p>}
        law="Strata Schemes Development Act 2015, section 4"
      />
      <section className="section">
        <div className="wrap prose-layout">
          <article className="prose">
            <h2>Why this matters</h2>
            <p>
              NSW stopped registering valuers when the Valuers Act 2003 was repealed on 1 March 2016. Since then there is no such thing as a &ldquo;registered valuer&rdquo; in NSW, and the Act requires a <em>Qualified Valuer</em> to provide the Valuer&rsquo;s Certificate for a Schedule of Unit Entitlement.
            </p>
            <p>
              We regularly hear from surveyors who have been approached by people claiming to be Qualified Valuers when they are not, and we see mistakes in other valuers&rsquo; advice, sometimes published on their own websites. A certificate from the wrong person can delay registration and weaken the schedule if it is ever challenged.
            </p>

            <h2>Who is a Qualified Valuer?</h2>
            <p>
              The definition is limited to members of specific professional bodies, in specific classes of membership. In summary, it includes members of the Australian Property Institute (other than student or provisional members) who hold membership as valuers, members of the Australian Valuers Institute (other than associate or student members), and Chartered Valuer members of the Royal Institution of Chartered Surveyors. Read the exact wording in <a href={LAW.ssdaS4}>section 4 of the Act</a>.
            </p>
            <div className="callout">
              <p>
                <strong>Certified Practising Valuer status is not the test.</strong> The strata legislation makes no reference to it. It is the class of membership that counts.
              </p>
            </div>

            <h2>How to check, in five minutes</h2>
            <ol>
              <li>Ask the valuer which professional body they belong to, their class of membership and their membership number. These must appear on the Valuer&rsquo;s Certificate anyway.</li>
              <li>
                Contact that body and confirm the person is a current member in a qualifying class: the <a href={LAW.api}>Australian Property Institute</a> or the <a href={LAW.rics}>Royal Institution of Chartered Surveyors</a>, for example.
              </li>
              <li>Get the confirmation in writing and keep it with your project file.</li>
            </ol>

            <h2>Experience with strata law matters too</h2>
            <p>
              Strata valuation is a specialised part of the profession. Valuing for unit entitlements means knowing the Strata Schemes Development Act, the Regulation, the Registrar General&rsquo;s requirements and the Court and Tribunal decisions that show how the law is applied. Time is easily lost with a valuer who is learning on your plan.
            </p>
            <p>
              Our managing director, Wal Dobrow, is a Fellow of the Australian Property Institute and a Fellow of the Royal Institution of Chartered Surveyors, and has specialised in strata and community title for his whole career. <Link href={routes.about.path}>About our valuers</Link>.
            </p>

            <h2>False certification is an offence</h2>
            <p>
              Under <a href={LAW.crimes192G}>section 192G of the Crimes Act 1900</a>, a person who dishonestly makes or publishes a false or misleading statement intending to obtain a financial advantage commits an offence carrying a maximum penalty of 5 years&rsquo; imprisonment.
            </p>
          </article>
          <ServiceAside current="qualified" />
        </div>
      </section>
      <section className="section section--panel" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="faq-title">Common questions</h2>
          </div>
          <Faq items={faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </div>
      </section>
      <CtaBand title="Want a Valuer's Certificate you won't have to double-check?" />
    </>
  );
}
