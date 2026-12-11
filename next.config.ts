import type { NextConfig } from "next";

// Same rule as SITE_INDEXABLE in src/lib/site.ts.
const onRealDomain = /(^|\.)uevals\.com\.au$/.test((process.env.VERCEL_PROJECT_PRODUCTION_URL || "").toLowerCase());
const indexable = process.env.SITE_INDEXABLE === "true" || (process.env.SITE_INDEXABLE !== "false" && process.env.VERCEL_ENV === "production" && onRealDomain);

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    // Old WordPress URLs keep their search rankings and links.
    return [
      { source: "/warning", destination: "/qualified-valuer/", permanent: true },
      { source: "/testimonial", destination: "/testimonials/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/wp-content/uploads/:path*", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
    ];
  },
  async headers() {
    const headers = [{ source: "/:path*", headers: securityHeaders }];
    if (!indexable) headers.push({ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] });
    return headers;
  },
};

export default nextConfig;
