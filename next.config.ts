import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/md%20nafis%20hasan%20tonmoy_resume.pdf",
        destination: "/resume.pdf",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
