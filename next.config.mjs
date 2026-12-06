/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  agentRules: false,

  experimental: {
      agentUpgrade: false
  }
};

export default nextConfig;
