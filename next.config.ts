import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Real photography dropped into /public/media is served through next/image.
    // These breakpoints are tuned for an image-led editorial layout: single
    // near-fullbleed images on mobile, multi-column compositions on desktop.
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [96, 160, 240, 320, 480],
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 85 is used for the large object photography.
    qualities: [75, 85],
  },
  async redirects() {
    return [
      // /legal was the V1 placeholder notice. It is superseded by the real
      // imprint; the old path keeps working rather than 404ing.
      { source: "/legal", destination: "/impressum", permanent: true },
      // The privacy notice lives at its German path; the English one is kept
      // reachable so an external link to it never dead-ends.
      { source: "/privacy", destination: "/datenschutz", permanent: true },
    ];
  },
};

export default nextConfig;
