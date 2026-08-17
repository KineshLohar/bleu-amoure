import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
    ],
  },
  allowedDevOrigins: ['6804-2405-201-202e-45-8073-c3cf-f84d-4dd5.ngrok-free.app'],
};

export default nextConfig;
