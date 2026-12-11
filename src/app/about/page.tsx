import Link from "next/link";
import { CaseList, CtaBand, PageHead } from "@/components/Parts";
import { Photo } from "@/components/Photo";
import { BRAND, PEOPLE, routes } from "@/lib/site";
import { JsonLd, pageMetadata, peopleJsonLd } from "@/lib/seo";

export const metadata = pageMetadata("about");

export default function About() {
  return (
    <>
      <JsonLd data={peopleJsonLd()} />
      <PageHead
        routeKey="about"
        h1="The valuers who helped change the law"
        lead={
          <p>
            {BRAND.legalName} has valued strata and community title in NSW since {BRAND.since}. Our clients range from the largest developers in the state to builders registering their first small strata plan.
          </p>
        }
      />

      <section className="section">
        <div className="wrap feature">
          <div className="feature__aside">
            <h2>Why unit entitlements are now set by Qualified Valuers</h2>
            <Photo name="inspector" className="feature__photo" alt="Valuer taking notes on a balcony overlooking apartment buildings" sizes="(min-width: 60em) 40vw, 100vw" />
          </div>
          <div className="prose">
            <p>
              For years a developer could allocate whatever unit entitlements it chose, including a low entitlement on lots it kept, such as a penthouse, so that it paid less than its fair share of the levies. Owners were left to fight the allocation in the Tribunal, at real financial and personal cost.
            </p>
            <p>
              As a member of the NSW Strata Industry Working Group, Wal Dobrow pressed for the law to change so that only Qualified Valuers could assess unit entitlements, on a market value basis. The Australian Property Institute argued for the same reform, and it became law when the new strata legislation commenced on 30 November 2016.
            </p>
            <p>
              Wal also wrote the Common Property Memorandum (AG520000), which settles whether the owners corporation or the lot owner is responsible for repairing, maintaining or replacing each item, service or area in a scheme. It was written for two aims: harmonious living in strata, and fewer disputes. Its principles have been adopted into NSW strata law.
            </p>
            <p>
              Most recently he was instrumental in the change from 11 December 2023 to how the Valuer&rsquo;s Certificate is produced for strata plans of subdivision involving common property. NSW Land Registry Services uses the certificate he created.
            </p>
            <p>Simply put, we know our stuff.</p>
          </div>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="people-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="people-title">Our valuers</h2>
          </div>
          <div className="people">
            {PEOPLE.map((p) => (
              <article key={p.id} id={p.id} className="person">
                <h3 className="person__name">{p.name}</h3>
                <p className="person__role">
                  {p.role}, {p.credentials}
                </p>
                <p>{p.summary}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p>
                  <a href={`mailto:${p.email}`}>Email {p.name.split(" ")[0]}</a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="cases" aria-labelledby="cases-title">
        <div className="wrap feature">
          <div>
            <h2 id="cases-title">Court and Tribunal cases</h2>
            <p className="lead" style={{ marginTop: "1.25rem" }}>
              The true measure of a valuer&rsquo;s opinion is whether a Court or Tribunal accepts it. These are matters in which our valuers have been involved. Each link opens the judgment on AustLII.
            </p>
            <p>
              Need evidence for a reallocation? See <Link href={routes.reallocation.path}>reallocation of unit entitlements</Link>.
            </p>
          </div>
          <CaseList />
        </div>
      </section>

      <section className="section section--panel section--tight">
        <div className="wrap feature">
          <h2>Connected with the right people</h2>
          <div className="prose">
            <p>
              Strata registration is a chain: surveyor, certifier, valuer, lodgment. Our long working relationships with surveyors and strata certifiers mean we can point you to the right people to get the survey and certification done on time, so the last piece fits.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
