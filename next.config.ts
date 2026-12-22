import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  // Home resolves all 180 units at build time ("~N min" per lesson): well over the 60 s default.
  staticPageGenerationTimeout: 600,
};

export default nextConfig;
