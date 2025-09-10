import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      rules: {
        "*.less": {
          loaders: ["less-loader"],
          as: "*.css",
        },
      },
    },
  },
};

export default nextConfig;
