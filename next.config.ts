import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'self'" },
        { key: "Permissions-Policy", value: "camera=(), microphone=()" },
      ],
    }];
  },
  images: {
    // AVIF d'abord (mieux compressé, sans perte visible sur les photos
    // patrimoniales), WebP en repli pour les navigateurs qui ne le
    // supportent pas encore.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
