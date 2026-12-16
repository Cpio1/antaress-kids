import type { NextConfig } from "next";

// На GitHub Pages сайт живёт в подпапке репозитория (/repo), на своём домене — в корне.
// Значение подставляет workflow, поэтому название репозитория нигде не прописано.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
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
