import type { NextConfig } from "next";
import { basePath } from "./src/data/links";

const nextConfig: NextConfig = {
  // Vazio = bio na raiz do domínio. Para publicar em /bio, mude basePath em src/data/links.ts.
  basePath,
  async redirects() {
    // Com basePath, a raiz do domínio leva direto para a bio.
    return basePath
      ? [{ source: "/", destination: basePath, basePath: false, permanent: false }]
      : [];
  },
  cacheComponents: true,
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
