import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable API routes
  api: {
    responseLimit: false,
  },

  // Headers for CORS and security
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Credentials",
            value: "true",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: process.env.CORS_ORIGIN || "http://localhost:3000",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,DELETE,PATCH,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value: "Content-Type, Authorization, Cookie",
          },
        ],
      },
    ];
  },

  // Rewrites for proxying backend requests if needed
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/api/ingest/:path*",
          destination: `${process.env.NEXT_PUBLIC_INGEST_UPLOAD_URL}/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
