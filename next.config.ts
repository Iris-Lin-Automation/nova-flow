import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Prefer inline display for case covers; attachment can break some browsers.
    contentDispositionType: "inline",
  },
};

export default nextConfig;
