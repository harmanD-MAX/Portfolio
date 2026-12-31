import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/redesign/index.html", destination: "/", permanent: false },
    ];
  },
  transpilePackages: ["three"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
