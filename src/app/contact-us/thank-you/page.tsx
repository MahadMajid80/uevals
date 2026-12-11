import Link from "next/link";
import { PageHead } from "@/components/Parts";
import { CONTACT } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("thanks");

export default function ThankYou() {
  return (
    <>
      <PageHead routeKey="thanks" parent="contact" h1="Thank you, we have your enquiry" lead={<p>A Qualified Valuer will be in touch, usually the same day. If it&rsquo;s urgent, call {CONTACT.phone}.</p>} />
      <section className="section section--tight">
        <div className="wrap">
          <Link className="btn btn--ghost" href="/">
            Back to the home page
          </Link>
        </div>
      </section>
    </>
  );
}
