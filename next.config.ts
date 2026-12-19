import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({});

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  // View Transitions ditunda ke fase poles; Next 16.5.3 tidak mengekspos
  // flag experimental.viewTransition di tipe konfigurasi stabil.
};

export default withMDX(nextConfig);
