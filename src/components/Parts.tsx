import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND, CASES, CONTACT, routes, serviceKeys, serviceSummary, type RouteKey, type Testimonial } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { ArrowIcon, Icon, Mark, PhoneIcon, type IconName } from "./Icons";
import { Photo, type PhotoName } from "./Photo";

export const PAGE_PHOTO: Partial<Record<RouteKey, PhotoName>> = {
  services: "skyline",
  newPlans: "tower",
  subdivision: "townhouses",
  community: "aerial",
  reallocation: "walkup",
  qualified: "inspector",
  guide: "balconies",
  about: "hero",
  testimonials: "balconies",
  contact: "desk",
  thanks: "desk",
  privacy: "skyline",
};

export const SERVICE_ICON: Record<string, IconName> = { newPlans: "building", subdivision: "split", community: "community", reallocation: "scale" };

/** Inner-page header: breadcrumbs, the page's one H1, lead paragraph and optional legislation tag. */
export function PageHead({ routeKey, parent, h1, lead, law }: { routeKey: RouteKey; parent?: RouteKey; h1: ReactNode; lead: ReactNode; law?: string }) {
  const trail = [{ name: "Home", path: "/" }, ...(parent ? [{ name: routes[parent].label, path: routes[parent].path }] : []), { name: routes[routeKey].label, path: routes[routeKey].path }];
  return (
    <header className="page-head">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <Photo name={PAGE_PHOTO[routeKey] ?? "skyline"} alt="" className="page-head__photo" priority />
      <div className="wrap page-head__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            {trail.map((t, i) => (
              <li key={t.path}>{i < trail.length - 1 ? <Link href={t.path}>{t.name}</Link> : <span aria-current="page">{t.name}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1>{h1}</h1>
        <div className="lead">{lead}</div>
        {law ? <p className="page-head__law">{law}</p> : null}
      </div>
    </header>
  );
}

const SERVICE_PHOTO: Record<string, PhotoName> = { newPlans: "tower", subdivision: "townhouses", community: "aerial", reallocation: "walkup" };

export function ServiceLedger({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="svc-grid">
      {serviceKeys.map((k) => (
        <li key={k} className="svc">
          <div className="svc__media">
            <Photo name={SERVICE_PHOTO[k]} alt="" sizes="(min-width: 75em) 300px, (min-width: 40em) 50vw, 100vw" />
          </div>
          <div className="svc__body">
            <span className="svc__icon">
              <Icon name={SERVICE_ICON[k]} />
            </span>
            <H className="svc__title">
              <Link href={routes[k].path} className="svc__link">
                {routes[k].label}
              </Link>
            </H>
            <p>{serviceSummary[k].line}</p>
            <p className="svc__law">{serviceSummary[k].law}</p>
            <span className="svc__more" aria-hidden="true">
              Learn more <ArrowIcon />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Quotes({ items, three = false, featureFirst = false }: { items: Testimonial[]; three?: boolean; featureFirst?: boolean }) {
  return (
    <ul className={`quotes${three ? " quotes--three" : ""}`}>
      {items.map((t, i) => (
        <li key={t.name + i}>
          <figure className={`quote${featureFirst && i === 0 ? " quote--feature" : ""}`}>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              {t.company}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function CaseList() {
  return (
    <ul className="cases">
      {CASES.map((c) => (
        <li key={c.citation}>
          <a href={c.url} rel="noopener" target="_blank">
            <span className="cases__name">
              {c.name}
              <span className="visually-hidden"> (opens AustLII in a new tab)</span>
            </span>
            <span className="cases__court">{c.court}</span>
            <span className="cases__cite">{c.citation}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <div className="faq__answer">{f.a}</div>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Need a Valuer's Certificate for your plan?", text }: { title?: string; text?: ReactNode }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <Photo name="skyline" alt="" className="cta__photo" />
      <div className="wrap cta__grid">
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>
            {text ?? (
              <>
                Send us the draft plan, or call and talk it through with a Qualified Valuer. We answer from {CONTACT.hours.replace("seven days", "seven days a week")}, and urgent certificates can often be turned around within 24 hours.
              </>
            )}
          </p>
        </div>
        <div className="cta__actions">
          <Link className="btn btn--primary btn--lg" href={routes.contact.path}>
            Request a valuation
          </Link>
          <a className="btn btn--light btn--lg" href={CONTACT.phoneHref}>
            <PhoneIcon />
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Sidebar for service and guide pages. */
export function ServiceAside({ current }: { current?: RouteKey }) {
  return (
    <aside className="aside" aria-label="Related">
      <div className="aside__card">
        <h2>Talk to a Qualified Valuer</h2>
        <p>
          Call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>, {CONTACT.hours}. Have the plan number or the surveyor&rsquo;s draft plan handy if you can.
        </p>
        <Link className="btn btn--primary" href={routes.contact.path}>
          Request a valuation
        </Link>
      </div>
      <div className="aside__card">
        <h2>Our services</h2>
        <ul className="aside__links">
          {serviceKeys.map((k) => (
            <li key={k}>
              <Link href={routes[k].path} aria-current={current === k ? "page" : undefined}>
                {routes[k].label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={routes.guide.path} aria-current={current === "guide" ? "page" : undefined}>
              Unit entitlements explained
            </Link>
          </li>
          <li>
            <Link href={routes.qualified.path} aria-current={current === "qualified" ? "page" : undefined}>
              Is your valuer qualified?
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__about">
            <Link href="/" className="brand" aria-label={`${BRAND.name}, valuers since ${BRAND.since}, home`}>
              <Mark className="brand__mark" light />
              <span className="brand__text">
                <span className="brand__name">{BRAND.name}</span>
                <span className="brand__since">Valuers since {BRAND.since}</span>
              </span>
            </Link>
            <p>Qualified Valuers for the Schedule of Unit Entitlement on NSW strata and community plans. {BRAND.tagline}.</p>
          </div>
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services">Services</h2>
            <ul>
              {serviceKeys.map((k) => (
                <li key={k}>
                  <Link href={routes[k].path}>{routes[k].label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-firm">
            <h2 id="footer-firm">Guides and firm</h2>
            <ul>
              {(["guide", "qualified", "about", "testimonials", "privacy"] as const).map((k) => (
                <li key={k}>
                  <Link href={routes[k].path}>{routes[k].label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={CONTACT.mapUrl} rel="noopener" target="_blank">
                  {CONTACT.street}, {CONTACT.suburb} {CONTACT.state} {CONTACT.postcode}
                </a>
              </li>
              <li>{CONTACT.hours}</li>
            </ul>
          </div>
        </div>
        <div className="footer__base">
          <span>
            &copy; {year} {BRAND.legalName}
          </span>
          <span>Unit entitlement valuations across New South Wales</span>
        </div>
      </div>
    </footer>
  );
}
