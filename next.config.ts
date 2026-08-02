import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  images: {
    // The logo marquee assets are small transparent PNGs served from /public.
    // AVIF/WebP conversion keeps them sharp while cutting bytes on mobile data.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 430, 640, 828, 1080, 1200],
    imageSizes: [32, 48, 64, 96, 128, 192, 256],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
