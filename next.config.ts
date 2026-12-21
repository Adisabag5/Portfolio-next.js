import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  reactStrictMode: true,
  reactCompiler: true,
  // Off on purpose (P-06): Next.js does not support Cache Components with
  // `output: 'export'` yet (node_modules/next/dist/docs/app/guides/static-exports.md,
  // "Unsupported Features"). A static site has no request-time data to cache anyway.
  cacheComponents: false,
};

export default nextConfig;
