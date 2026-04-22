import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "http", // Change this to 'https' if your images are served over HTTPS
        hostname: "api.tapipe.in",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http", // Change this to 'https' if your images are served over HTTPS
        hostname: "dev.tapipe.in",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http", // Change this to 'https' if your images are served over HTTPS
        hostname: "uat.tapipe.in",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http", // Change this to 'https' if your images are served over HTTPS
        hostname: "uat.tapicashless.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https", // Change this to 'https' if your images are served over HTTPS
        hostname: "uat.tapicashless.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http", // Change this to 'https' if your images are served over HTTPS
        hostname: "engine.tapicashless.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https", // Change this to 'https' if your images are served over HTTPS
        hostname: "engine.tapicashless.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
