import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Image uploads (max 4 MB) travel through server actions.
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
