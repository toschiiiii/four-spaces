import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  devIndicators: { position: "bottom-right" },
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;