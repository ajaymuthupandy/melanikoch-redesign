import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Fewer widths = fewer image variants Vercel has to transform and cache
  images: {
    deviceSizes: [640, 828, 1080, 1440, 2048],
    imageSizes: [128, 256, 384],
    qualities: [75],
    minimumCacheTTL: 2678400, // 31 days
  },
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
