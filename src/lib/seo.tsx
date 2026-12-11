import type { Metadata } from "next";
import { BRAND, CONTACT, PEOPLE, SITE_INDEXABLE, SITE_URL, absoluteUrl, routes, type RouteKey } from "./site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;
export const OG_IMAGE = { url: "/images/og-uevals.png", width: 1200, height: 630, alt: "Unit Entitlement Valuations: Valuer's Certificates for NSW strata plans" };

export const robotsMeta = (noindex = false): Metadata["robots"] =>
  SITE_INDEXABLE && !noindex ? { index: true, follow: true } : { index: false, follow: !noindex && SITE_INDEXABLE };

/** Page metadata from the route table: unique title, description, canonical, Open Graph and Twitter. */
export function pageMetadata(key: RouteKey): Metadata {
  const r = routes[key];
  return {
    title: { absolute: r.title },
    description: r.description,
    alternates: { canonical: r.path },
    robots: robotsMeta(r.noindex),
    openGraph: {
      type: "website",
      locale: "en_AU",
      siteName: BRAND.name,
      url: r.path,
      title: r.title,
      description: r.description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: r.title, description: r.description, images: [OG_IMAGE.url] },
  };
}

type Json = Record<string, unknown>;

export function organizationJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": ORG_ID,
    name: BRAND.name,
    legalName: BRAND.legalName,
    alternateName: "UEV",
    slogan: BRAND.tagline,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/uev-logo.png"),
    image: absoluteUrl(OG_IMAGE.url),
    telephone: CONTACT.phoneIntl,
    email: CONTACT.email,
    foundingDate: String(BRAND.since),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.street,
      addressLocality: CONTACT.suburb,
      addressRegion: CONTACT.state,
      postalCode: CONTACT.postcode,
      addressCountry: "AU",
    },
    areaServed: { "@type": "State", name: CONTACT.areaServed },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: CONTACT.hoursSpec.opens,
      closes: CONTACT.hoursSpec.closes,
    },
    founder: { "@id": `${SITE_URL}/about/#wal-dobrow` },
    employee: PEOPLE.map((p) => ({ "@id": `${SITE_URL}/about/#${p.id}` })),
    knowsAbout: [
      "Unit entitlement valuation",
      "Valuer's Certificate",
      "Schedule of Unit Entitlement",
      "Strata Schemes Development Act 2015",
      "Community Land Development Act 2021",
      "Reallocation of unit entitlements",
      "Expert witness valuation",
    ],
  };
}

export function websiteJsonLd(): Json {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": SITE_ID, name: BRAND.name, url: absoluteUrl("/"), inLanguage: "en-AU", publisher: { "@id": ORG_ID } };
}

export function peopleJsonLd(): Json[] {
  return PEOPLE.map((p) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/about/#${p.id}`,
    name: p.name,
    jobTitle: p.role,
    worksFor: { "@id": ORG_ID },
    description: p.summary,
    url: absoluteUrl(`/about/#${p.id}`),
  }));
}

export function serviceJsonLd(key: RouteKey, serviceType: string): Json {
  const r = routes[key];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(r.path)}#service`,
    name: r.label,
    serviceType,
    description: r.description,
    url: absoluteUrl(r.path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "State", name: CONTACT.areaServed },
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absoluteUrl(t.path) })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function JsonLd({ data }: { data: Json | Json[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
}
