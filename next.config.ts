import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files in out/, so any host can serve them.
  output: "export",
  // Next's image resizing needs a server; the pictures are already small WebP files.
  images: { unoptimized: true },
};

export default nextConfig;
