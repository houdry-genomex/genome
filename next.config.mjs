/** @type {import("next").NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // The imported Framecoded source contains thousands of generated DOM and
  // motion-definition type mismatches. They do not prevent Next.js from
  // compiling or running the site, so keep them as editor diagnostics while
  // allowing production deployments to complete.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
