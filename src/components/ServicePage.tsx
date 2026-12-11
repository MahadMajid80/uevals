import type { ReactNode } from "react";
import { CtaBand, Faq, PageHead, ServiceAside } from "./Parts";
import { JsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import type { RouteKey } from "@/lib/site";

export interface FaqItem {
  q: string;
  /** Plain-text answer, used both on the page and in FAQPage structured data. */
  a: string;
}

/** Shared frame for a service page: header, article with sidebar, FAQs and the call to action. */
export function ServicePage({
  routeKey,
  serviceType,
  h1,
  lead,
  law,
  children,
  faqs,
  faqTitle = "Common questions",
}: {
  routeKey: RouteKey;
  serviceType: string;
  h1: ReactNode;
  lead: ReactNode;
  law: string;
  children: ReactNode;
  faqs: FaqItem[];
  faqTitle?: string;
}) {
  return (
    <>
      <JsonLd data={[serviceJsonLd(routeKey, serviceType), faqJsonLd(faqs)]} />
      <PageHead routeKey={routeKey} parent="services" h1={h1} lead={lead} law={law} />
      <section className="section">
        <div className="wrap prose-layout">
          <article className="prose">{children}</article>
          <ServiceAside current={routeKey} />
        </div>
      </section>
      <section className="section section--panel" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="faq-title">{faqTitle}</h2>
          </div>
          <Faq items={faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
