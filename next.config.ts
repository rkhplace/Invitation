import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    // Photo-heavy pages — serve modern formats.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
