import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is used for the high-detail photographs in the Kainchi Dham chapter.
  images: { qualities: [75, 90] },
  // Old standalone routes now live inside the four core pages.
  async redirects() {
    return [
      { source: "/dining", destination: "/experiences#dining", permanent: true },
      { source: "/gallery", destination: "/#gallery", permanent: true },
      { source: "/location", destination: "/#location", permanent: true },
    ];
  },
};

export default nextConfig;
