import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Careers form: résumés up to 5 MB, plus room for the rest of the form.
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
  cacheComponents: true,
  // AVIF first (smaller), WebP for browsers without it; optimised copies are cached for a month.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  // The product roadmap page became Reports.
  async redirects() {
    return [{ source: "/company/roadmap", destination: "/reports", permanent: true },
      { source: "/students/features", destination: "/students/featured", permanent: true },
      { source: "/programs/mentorship", destination: "/programs/workshops", permanent: true }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
