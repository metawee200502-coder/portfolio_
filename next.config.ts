import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the build in `out/` can be hosted anywhere.
  output: "export",
  // /works becomes works/index.html, which every static host serves the same way.
  trailingSlash: true,
  // Set when the site lives in a folder, such as /portfolio_ on GitHub Pages.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [720, 1440, 2400],
    imageSizes: [560],
  },
};

export default nextConfig;
