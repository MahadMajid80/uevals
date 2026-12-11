import Link from "next/link";
import type { Metadata } from "next";
import { routes, serviceKeys } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "Page Not Found | Unit Entitlement Valuations" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Page not found</h1>
        <p className="lead" style={{ marginTop: "1rem" }}>
          The page may have moved when we rebuilt the website. These are the pages most people are looking for:
        </p>
        <ul>
          {serviceKeys.map((k) => (
            <li key={k}>
              <Link href={routes[k].path}>{routes[k].label}</Link>
            </li>
          ))}
          <li>
            <Link href={routes.qualified.path}>Is your valuer a Qualified Valuer?</Link>
          </li>
          <li>
            <Link href={routes.contact.path}>Contact us</Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
