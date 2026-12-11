import { CtaBand, PageHead, Quotes } from "@/components/Parts";
import { TESTIMONIALS } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("testimonials");

export default function Testimonials() {
  return (
    <>
      <PageHead
        routeKey="testimonials"
        h1="What our clients say"
        lead={<p>Developers, builders, surveyors and property groups on working with Unit Entitlement Valuations, in their own words.</p>}
      />
      <section className="section">
        <div className="wrap">
          <Quotes items={TESTIMONIALS} three featureFirst />
        </div>
      </section>
      <CtaBand title="Ready when your deadline is" />
    </>
  );
}
