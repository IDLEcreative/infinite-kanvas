/** @type {import('next').NextConfig} */
import { withBotId } from "botid/next/config";

const nextConfig = {
  devIndicators: false,
  webpack: (config) => {
    // Ignore canvas module which is required by Konva in Node environments
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;

    return config;
  },
  turbopack: {
    resolveAlias: {
      canvas: { browser: [] },
      encoding: { browser: [] },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fal.ai",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "fal.media",
      },
      {
        protocol: "https",
        hostname: "v3.fal.media",
      },
    ],
  },
};

export default withBotId(nextConfig);
