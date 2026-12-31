import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/redesign/index.html" }],
    };
  },
  transpilePackages: ["three"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
