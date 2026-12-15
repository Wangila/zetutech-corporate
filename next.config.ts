import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The case study moved when AssignNet became ZetuAid; old links and search results still point here.
  async redirects() {
    return [{ source: "/work/assignnet", destination: "/work/zetuaid", permanent: true }];
  },
};

export default nextConfig;
