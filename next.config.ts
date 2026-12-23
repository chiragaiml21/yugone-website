import type { NextConfig } from 'next';

// Static export: `npm run build` writes a plain website to out/ that any static host can serve.
// For a sub-folder host such as GitHub Pages, build with NEXT_PUBLIC_BASE_PATH=/yugone-website
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
