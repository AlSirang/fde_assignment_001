import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No cacheComponents/partial prerendering: every page waits for its data and
  // sends complete HTML (decks and cards included), with no "Loading…" step.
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
