import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the build in `out/` can be hosted anywhere.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [720, 1440, 2400],
    imageSizes: [560],
  },
};

export default nextConfig;
