import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // One canonical host. www.sammedtech.com permanently redirects to the apex
  // domain so search engines only ever index https://sammedtech.com.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sammedtech.com" }],
        destination: "https://sammedtech.com/:path*",
        permanent: true,
      },
      {
        source: "/software-development-kumasi",
        destination: "/services",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentUpgrade: "latest",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
