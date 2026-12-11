import type { NextConfig } from "next";

// Sitio 100% estático: todas las páginas se generan al compilar.
const nextConfig: NextConfig = {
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
