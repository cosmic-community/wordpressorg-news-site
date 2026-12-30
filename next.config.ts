import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "imgix.cosmicjs.com" },
      { protocol: "https", hostname: "cdn.cosmicjs.com" },
    ],
  },
};

export default nextConfig;

// Cosmic dashboard live preview
// frame-ancestors 'self' http://localhost:3040 http://localhost:3000 http://127.0.0.1:3040 https://app.cosmicjs.com https://*.cosmicjs.com
