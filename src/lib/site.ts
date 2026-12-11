/**
 * Business facts, page metadata and shared content for uevals.com.au.
 * Everything a visitor reads about the firm comes from here, so a fact changes in one place.
 */

const rawSiteUrl = (process.env.SITE_URL || "https://www.uevals.com.au").replace(/\/+$/, "");
export const SITE_URL = rawSiteUrl;

/** Pages are indexable only when SITE_INDEXABLE=true, or automatically on the Vercel production domain. */
const onRealDomain = /(^|\.)uevals\.com\.au$/.test((process.env.VERCEL_PROJECT_PRODUCTION_URL || "").toLowerCase());
export const SITE_INDEXABLE =
  process.env.SITE_INDEXABLE === "true" ||
  (process.env.SITE_INDEXABLE !== "false" && process.env.VERCEL_ENV === "production" && onRealDomain);

export const BRAND = {
  name: "Unit Entitlement Valuations",
  legalName: "Unit Entitlement Valuations Pty Limited",
  short: "UEV",
  tagline: "The last piece in the strata registration puzzle",
  since: 1984,
} as const;

export const CONTACT = {
  phone: "0418 259 750",
  phoneHref: "tel:+61418259750",
  phoneIntl: "+61 418 259 750",
  email: "uevals@uevals.com.au",
  hours: "8 am to 8 pm, seven days",
  hoursSpec: { opens: "08:00", closes: "20:00" },
  street: "89A Baker Street",
  suburb: "Carlingford",
  state: "NSW",
  postcode: "2118",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=89A+Baker+Street+Carlingford+NSW+2118",
  areaServed: "New South Wales",
} as const;

export type RouteKey =
  | "home"
  | "services"
  | "newPlans"
  | "subdivision"
  | "community"
  | "reallocation"
  | "qualified"
  | "guide"
  | "about"
  | "testimonials"
  | "contact"
  | "thanks"
  | "privacy";

export interface RouteMeta {
  path: string;
  /** Shown in menus and breadcrumbs. */
  label: string;
  /** <title>: 60 characters or fewer, brand added by the layout template where it fits. */
  title: string;
  description: string;
  /** Pages that should never appear in search. */
  noindex?: boolean;
}

export const routes: Record<RouteKey, RouteMeta> = {
  home: {
    path: "/",
    label: "Home",
    title: "Unit Entitlement Valuations NSW | Valuer's Certificates",
    description:
      "Qualified Valuers for NSW strata and community plans since 1984. Valuer's Certificates and Schedules of Unit Entitlement, ready for NSW LRS, often within 24 hours.",
  },
  services: {
    path: "/services/",
    label: "Services",
    title: "Unit Entitlement Valuation Services in NSW",
    description:
      "Valuer's Certificates for new strata plans, strata plans of subdivision and community title plans, and expert reports to reallocate unit entitlements at NCAT.",
  },
  newPlans: {
    path: "/services/new-strata-plans/",
    label: "New Strata Plans",
    title: "Valuer's Certificate for a New Strata Plan (NSW)",
    description:
      "Schedule of Unit Entitlement and Valuer's Certificate for a new NSW strata plan, including development lots and staged schemes, prepared for lodgment at NSW LRS.",
  },
  subdivision: {
    path: "/services/strata-plans-of-subdivision/",
    label: "Strata Plans of Subdivision",
    title: "Unit Entitlements for Strata Plans of Subdivision",
    description:
      "The right Valuer's Certificate for a strata plan of subdivision or consolidation in NSW, whether it affects common property, a development lot or neither.",
  },
  community: {
    path: "/services/community-title-plans/",
    label: "Community Title Plans",
    title: "Community Title Unit Entitlements | Valuer's Certificate",
    description:
      "Unit entitlement valuations for community, precinct and neighbourhood plans under the Community Land Development Act 2021, by a Qualified Valuer.",
  },
  reallocation: {
    path: "/services/unit-entitlement-reallocation/",
    label: "Reallocation of Unit Entitlements",
    title: "Reallocation of Unit Entitlements | NCAT Expert Report",
    description:
      "Think your unit entitlements are unreasonable? A two-stage service: an opinion first, then an Expert Witness Report under section 236 for the NSW Tribunal.",
  },
  qualified: {
    path: "/qualified-valuer/",
    label: "Is Your Valuer Qualified?",
    title: "Is Your Valuer a Qualified Valuer? NSW Strata Warning",
    description:
      "Only a Qualified Valuer under the Strata Schemes Development Act 2015 can sign a Valuer's Certificate. How to check membership before you lodge your plan.",
  },
  guide: {
    path: "/unit-entitlements-explained/",
    label: "Unit Entitlements Explained",
    title: "Unit Entitlements Explained: NSW Guide for 2026",
    description:
      "What unit entitlements are, how a Qualified Valuer calculates them on a market value basis, what they decide in a strata scheme, and how they can be changed.",
  },
  about: {
    path: "/about/",
    label: "About",
    title: "About Wal Dobrow & Paul Sarkany | Strata Valuers",
    description:
      "Unit Entitlement Valuations is led by Wal Dobrow, FAPI FRICS, who helped shape NSW strata law, and Paul Sarkany. Court and Tribunal tested since 1984.",
  },
  testimonials: {
    path: "/testimonials/",
    label: "Testimonials",
    title: "Client Testimonials | Unit Entitlement Valuations",
    description:
      "What developers, builders and surveyors say about our Valuer's Certificates: same-day reports, clear timings and Qualified Valuers who answer the phone.",
  },
  contact: {
    path: "/contact-us/",
    label: "Contact",
    title: "Contact Us | Request a Unit Entitlement Valuation",
    description:
      "Call 0418 259 750, 8 am to 8 pm seven days, or send your plan details online. Unit Entitlement Valuations, 89A Baker Street, Carlingford NSW 2118.",
  },
  thanks: {
    path: "/contact-us/thank-you/",
    label: "Thank you",
    title: "Thank You | Enquiry Received",
    description: "Your enquiry has been received by Unit Entitlement Valuations.",
    noindex: true,
  },
  privacy: {
    path: "/privacy/",
    label: "Privacy",
    title: "Privacy Policy | Unit Entitlement Valuations",
    description: "How Unit Entitlement Valuations Pty Limited collects, uses and protects personal information sent through this website.",
  },
};

export const serviceKeys = ["newPlans", "subdivision", "community", "reallocation"] as const;
export type ServiceKey = (typeof serviceKeys)[number];

/** Short service summaries used in lists, menus and the footer. */
export const serviceSummary: Record<ServiceKey, { line: string; law: string }> = {
  newPlans: {
    line: "Valuer's Certificate, Schedule of Unit Entitlement and Statement of Reasoning for a new strata plan, including development lots.",
    law: "Strata Schemes Development Act 2015, Sch 2",
  },
  subdivision: {
    line: "The correct certificate for subdivision or consolidation, depending on whether common property or a development lot is involved.",
    law: "Strata Schemes Development Act 2015, ss 13–15",
  },
  community: {
    line: "Unit entitlements for community, precinct and neighbourhood scheme plans and their subdivisions.",
    law: "Community Land Development Act 2021",
  },
  reallocation: {
    line: "A two-stage service: our opinion on whether the entitlements are unreasonable, then an Expert Witness Report for the Tribunal.",
    law: "Strata Schemes Management Act 2015, s 236",
  },
};

export const PEOPLE = [
  {
    id: "wal-dobrow",
    name: "Wal Dobrow",
    role: "Managing Director",
    credentials: "FAPI, FRICS",
    email: "Wal@UEVals.com.au",
    summary:
      "A valuer since the 1980s who has specialised in strata and community title for his whole career, including the unit entitlements of some of the largest schemes in NSW.",
    points: [
      "Fellow of the Australian Property Institute and Fellow of the Royal Institution of Chartered Surveyors",
      "Member of the NSW Strata Industry Working Group, where he pressed for unit entitlements to be set by Qualified Valuers on a market value basis",
      "Author of the Common Property Memorandum (AG520000), whose principles were adopted into NSW strata law",
      "Helped shape the change from 11 December 2023 to Valuer's Certificates for strata plans of subdivision involving common property; NSW LRS uses the certificate he drafted",
      "Has served on the API's Professional Standards Sub Committee on Strata, its National Expert Witness Committee and the API NSW State Board",
    ],
  },
  {
    id: "paul-sarkany",
    name: "Paul Sarkany",
    role: "Director",
    credentials: "B.Bus & Comm (Property), Distinction",
    email: "Paul@UEVals.com.au",
    summary: "Carrying out valuation research and analysis for unit entitlement assessments since 2016.",
    points: [
      "Bachelor of Business and Commerce (Property) with distinction, Western Sydney University",
      "Dean's Medal 2018, and Dean's Merit List in 2015 and 2016",
    ],
  },
] as const;

export const CASES = [
  { name: "Antipas v Kutcher", court: "Land and Environment Court", citation: "[2006] NSWLEC 42", url: "https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/nsw/NSWLEC/2006/42.html" },
  { name: "The Owners SP 58146 v Faeghi", court: "District Court of NSW", citation: "[2012] NSWDC 13", url: "https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/nsw/NSWDC/2012/13.html" },
  { name: "Croyden & Anderson v SP 1583", court: "NSW Civil and Administrative Tribunal", citation: "[2015] NSWCATCD 104", url: "https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/nsw/NSWCATCD/2015/104.html" },
  { name: "Damjanovic v RTA", court: "Land and Environment Court", citation: "[2005] NSWLEC 371", url: "https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/nsw/NSWLEC/2005/371.html" },
  { name: "Chircop v Transport for NSW", court: "Land and Environment Court", citation: "[2014] NSWLEC 63", url: "https://www.austlii.edu.au/cgi-bin/viewdoc/au/cases/nsw/NSWLEC/2014/63.html" },
] as const;

export interface Testimonial {
  quote: string;
  name: string;
  company?: string;
}

/** As supplied by clients (light spelling fixes only). The first six are featured on the home page. */
export const TESTIMONIALS: Testimonial[] = [
  { name: "Jason Cursley", quote: "Exceptional service from UEV. Called on the last day of the year before the Christmas shutdown and received my report and Valuer's Certificate on the same day. I would highly recommend." },
  { name: "Rachel Brown", company: "Bannister & Hunter", quote: "We had a very tight time frame to meet at the same time as producing a quality outcome for our client with professional service, and Wal Dobrow delivered." },
  { name: "Sarah Hoang", company: "Hoang Group Pty Ltd", quote: "Paul was very efficient, set our expectations regarding timings, what to expect and what was required. Overall, great to deal with and we would not hesitate to recommend Unit Entitlement Valuations." },
  { name: "Tony Sauermann", company: "SMPR Property Group", quote: "We are very satisfied overall with the service provided within 24 hours. We would not hesitate to recommend Unit Entitlement Valuations to anyone." },
  { name: "Peta Fiorini", company: "Elpara Pty Ltd", quote: "We found both Paul and Wal to be extremely efficient and easy to deal with. We would highly recommend their services." },
  { name: "Dragana", quote: "Fantastic turnaround time, very professional and highly recommended. Will use again on our next project." },
  { name: "Steve Astifo", company: "Capital Build & Design", quote: "Professional, knowledgeable and approachable." },
  { name: "Thierry Grabara", company: "T. Grabara & Associates", quote: "Great product, knowledgeable, professional." },
  { name: "Tom Rappaport", company: "Alco Electrics Pty Ltd", quote: "Very good price, prompt, highly recommended." },
  { name: "Vince Zarriello", company: "Factory Central Pty Ltd", quote: "Approachable, professional, with prompt service." },
  { name: "Ghady Georges", company: "Ming Tian Real Property Pty Ltd", quote: "Keep it up, very professional service." },
  { name: "Lorenzo", quote: "Same day report and certificate. Approachable." },
  { name: "Aven", quote: "Same day service, very nice people to work with." },
  { name: "Wilson", quote: "Quick return. Prompt service." },
  { name: "Peter Young", quote: "Well done job with customer delight, and thanks to Gordon Wren for recommending me to you all." },
];

/** Official sources linked from the content. */
export const LAW = {
  ssda: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2015-051",
  ssdaSch2: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2015-051#sch.2",
  ssdaS4: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2015-051#sec.4",
  ssdr: "https://legislation.nsw.gov.au/view/html/inforce/current/sl-2016-0659",
  ssma: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2015-050",
  ssmaS236: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2015-050#sec.236",
  clda: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2021-006",
  crimes192G: "https://legislation.nsw.gov.au/view/html/inforce/current/act-1900-040#sec.192G",
  lrsValuer: "https://rg-guidelines.nswlrs.com.au/strata_schemes/preparing_the_plan/administration_sheets",
  lrsChange: "https://rg-guidelines.nswlrs.com.au/strata_schemes/after_scheme_commenced/change_of_unit_entitlements",
  lrsCommunity: "https://rg-guidelines.nswlrs.com.au/community_schemes/preparing_the_plan/Valuer%E2%80%99s-certificate",
  fairTradingChanges: "https://www.nsw.gov.au/housing-and-construction/strata/strata-laws",
  api: "https://www.api.org.au/",
  rics: "https://www.rics.org/",
} as const;

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;
