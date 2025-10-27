/** @type {import('next').NextConfig} */
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@heroui/react"],
  },
};

module.exports = withBundleAnalyzer(nextConfig);
