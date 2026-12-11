import type { MetadataRoute } from "next";
import { absoluteUrl, routes } from "@/lib/site";

export const dynamic = "force-static";

const PRIORITY: Partial<Record<keyof typeof routes, number>> = { home: 1, services: 0.9, newPlans: 0.9, subdivision: 0.9, community: 0.8, reallocation: 0.8, guide: 0.8, qualified: 0.7, contact: 0.7 };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-08");
  return (Object.keys(routes) as (keyof typeof routes)[])
    .filter((k) => !routes[k].noindex)
    .map((k) => ({ url: absoluteUrl(routes[k].path), lastModified, changeFrequency: "monthly", priority: PRIORITY[k] ?? 0.5 }));
}
