import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  images: {
    unoptimized: true,
  },

  experimental: {
    serverActions: {
      bodySizeLimit: "200mb",
    },
  },

  async redirects() {
    return [
      {
        source: "/sessions",
        destination: "/production/sessions",
        permanent: true,
      },
      {
        source: "/daily-readings",
        destination: "/production/daily-readings",
        permanent: true,
      },
      {
        source: "/daily-readings/:id",
        destination: "/production/daily-readings/:id",
        permanent: true,
      },
      {
        source: "/inventory",
        destination: "/production/inventory",
        permanent: true,
      },
    ];
  },

  async rewrites() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";
    const storageUrl = process.env.NEXT_PUBLIC_STORAGE_URL || "http://localhost:8080/image";

    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/:path*`,
      },
      {
        source: "/image-proxy/:path*",
        destination: `${storageUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;