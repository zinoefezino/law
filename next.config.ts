import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The source photos in public/ are very large (about 32MB in
    // total, hero alone about 10MB). next/image serves resized,
    // modern format versions at the sizes each layout slot needs,
    // so visitors never download the originals. The original files
    // themselves still want compressing in the repo one day.
    formats: ["image/avif", "image/webp"],
    qualities: [60, 65, 70, 75],
    deviceSizes: [360, 480, 640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [256, 384, 512, 640, 828, 1080, 1200],
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
};

export default nextConfig;
