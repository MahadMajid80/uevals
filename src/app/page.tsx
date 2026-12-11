import Link from "next/link";
import { ScheduleCard } from "@/components/ScheduleCard";
import { CaseList, CtaBand, Quotes, ServiceLedger } from "@/components/Parts";
import { ArrowIcon, Icon, PhoneIcon, type IconName } from "@/components/Icons";
import { Photo } from "@/components/Photo";
import { Preloader } from "@/components/Preloader";
import { BRAND, CONTACT, LAW, TESTIMONIALS, routes } from "@/lib/site";
import { JsonLd, pageMetadata, peopleJsonLd } from "@/lib/seo";

export const metadata = pageMetadata("home");

const STATS: { icon: IconName; value: string; label: string }[] = [
  { icon: "award", value: `Since ${BRAND.since}`, label: "Valuing strata and community title in NSW" },
  { icon: "clock", value: "24 hours", label: "Turnaround when your lodgment can't wait" },
  { icon: "shield", value: "FAPI, FRICS", label: "Principal valuer is a Fellow of the API and RICS" },
  { icon: "map", value: "All of NSW", label: "Sydney, regional and rural plans" },
];

const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "send", title: "Send the plan", text: "The surveyor's draft plan, lot areas and any development lots. A phone call is fine to start." },
  { icon: "search", title: "We value the lots", text: "Each lot is assessed on a market value basis at the valuation day, considering size, level, aspect, parking and use." },
  { icon: "file", title: "Certificate and schedule", text: "You receive the Valuer's Certificate, the Schedule of Unit Entitlement and a Statement of Reasoning." },
  { icon: "stamp", title: "Lodge with NSW LRS", text: "The schedule goes on the plan's administration sheet, ready for registration and the issue of titles." },
];

const MATTERS: { icon: IconName; title: string; text: string }[] = [
  { icon: "coins", title: "Levies", text: "Contributions to the administrative and capital works funds are usually shared by unit entitlement." },
  { icon: "vote", title: "Voting", text: "Some resolutions and polls are counted by unit entitlement rather than one lot, one vote." },
  { icon: "land", title: "Land value", text: "Each lot's share of the scheme's land value, used for council rates and land tax, follows its entitlement." },
  { icon: "handshake", title: "Fairness", text: "A developer can no longer set low entitlements on lots it keeps. A market value basis protects every buyer." },
];

export default function Home() {
  return (
    <>
      <Preloader />
      <JsonLd data={peopleJsonLd()} />
      <section className="hero" aria-labelledby="hero-title">
        <Photo name="hero" className="hero__photo" alt="" priority sizes="100vw" />
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="hero__badge">
              <span className="hero__dot" aria-hidden="true" />
              Qualified Valuers since {BRAND.since}
            </p>
            <h1 id="hero-title">Unit entitlement valuations for NSW strata and community plans</h1>
            <p className="lead hero__lead">
              Every strata plan lodged at NSW Land Registry Services needs a Schedule of Unit Entitlement certified by a Qualified Valuer. We prepare the Valuer&rsquo;s Certificate, the schedule and our reasoning, so your plan can be registered and titles issued without delay.
            </p>
            <div className="btn-row">
              <Link className="btn btn--primary btn--lg" href={routes.contact.path}>
                Request a valuation
                <ArrowIcon />
              </Link>
              <a className="btn btn--light btn--lg" href={CONTACT.phoneHref}>
                <PhoneIcon />
                Call {CONTACT.phone}
              </a>
            </div>
            <p className="hero__tagline">{BRAND.tagline}.</p>
          </div>
          <ScheduleCard />
        </div>
      </section>

      <section className="stats-wrap" aria-label="At a glance">
        <div className="wrap">
          <ul className="stats">
            {STATS.map((s) => (
              <li key={s.value}>
                <span className="icon-chip">
                  <Icon name={s.icon} />
                </span>
                <span>
                  <strong>{s.value}</strong>
                  {s.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section__head section__head--center">
            <p className="eyebrow">Our services</p>
            <h2 id="services-title">Valuer&rsquo;s Certificates for every kind of plan</h2>
            <p>
              The method changes with the plan. A development lot, common property in a subdivision, or a community scheme each call for a different certificate and a different way of valuing.
            </p>
          </div>
          <ServiceLedger />
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="qualified-title">
        <div className="wrap split">
          <div className="split__media">
            <Photo name="inspector" alt="Valuer taking notes on a balcony overlooking apartment buildings" sizes="(min-width: 60em) 50vw, 100vw" />
            <div className="float-card">
              <span className="icon-chip icon-chip--red">
                <Icon name="shield" />
              </span>
              <span>
                <strong>Qualified Valuer</strong>
                As defined in s 4 of the Strata Schemes Development Act 2015
              </span>
            </div>
          </div>
          <div className="split__copy">
            <p className="eyebrow">Before you engage anyone</p>
            <h2 id="qualified-title">Only a Qualified Valuer can sign your Valuer&rsquo;s Certificate</h2>
            <p className="lead">
              NSW stopped registering valuers in March 2016, so &ldquo;registered valuer&rdquo; no longer means anything. The <a href={LAW.ssdaS4}>Strata Schemes Development Act 2015</a> requires a <em>Qualified Valuer</em>: a member of a recognised valuers&rsquo; institute in a qualifying class of membership.
            </p>
            <div className="notice">
              <h3>What a compliant Valuer&rsquo;s Certificate shows</h3>
              <ul className="checklist">
                <li>The valuer&rsquo;s full name and company</li>
                <li>Confirmation they are a Qualified Valuer under the Act</li>
                <li>Their professional body, class of membership and membership number</li>
                <li>The valuation day the entitlements were apportioned at</li>
                <li>Unit entitlements in whole numbers, on a market value basis, adding up to the aggregate</li>
              </ul>
            </div>
            <Link className="text-link" href={routes.qualified.path}>
              How to check your valuer is qualified <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section__head section__head--center">
            <p className="eyebrow">How it works</p>
            <h2 id="process-title">From draft plan to lodgment</h2>
            <p>Most new strata plans follow the same four steps. We fit around your surveyor and certifier, and tell you up front when to expect the certificate.</p>
          </div>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.title}>
                <span className="steps__icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="matters-title">
        <div className="wrap">
          <div className="section__head section__head--split">
            <div>
              <p className="eyebrow eyebrow--light">Why it matters</p>
              <h2 id="matters-title">Unit entitlements decide what every owner pays, for years</h2>
            </div>
            <p>
              They look like a line on a plan, yet they set each owner&rsquo;s share of levies, votes and land value for as long as the scheme exists. <Link href={routes.guide.path}>Read our guide to unit entitlements</Link>.
            </p>
          </div>
          <ul className="matters">
            {MATTERS.map((m) => (
              <li key={m.title}>
                <span className="icon-chip icon-chip--glass">
                  <Icon name={m.icon} />
                </span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--panel" aria-labelledby="quotes-title">
        <div className="wrap">
          <div className="section__head section__head--split">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2 id="quotes-title">Same-day certificates, when the deadline is real</h2>
            </div>
            <p>
              Developers, builders and surveyors come back to us because we answer the phone and say when it will be done. <Link href={routes.testimonials.path}>Read all testimonials</Link>.
            </p>
          </div>
          <Quotes items={TESTIMONIALS.slice(0, 6)} three featureFirst />
        </div>
      </section>

      <section className="section" aria-labelledby="cases-title">
        <div className="wrap split split--reverse">
          <div className="split__copy">
            <p className="eyebrow">Experience</p>
            <h2 id="cases-title">Tested where it counts</h2>
            <p className="lead">
              The true measure of a valuer&rsquo;s opinion is whether a Court or Tribunal accepts it. These are some of the matters our valuers have been involved in.
            </p>
            <p>
              Wal Dobrow sits on the Strata Industry Working Group, wrote the Common Property Memorandum adopted into NSW strata law, and helped shape the Valuer&rsquo;s Certificate that NSW LRS uses for strata plans of subdivision.
            </p>
            <Link className="text-link" href={routes.about.path}>
              About our valuers <ArrowIcon />
            </Link>
          </div>
          <div className="card card--pad">
            <h3 className="card__title">Court and Tribunal matters</h3>
            <CaseList />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
