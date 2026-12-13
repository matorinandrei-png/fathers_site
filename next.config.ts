import type { NextConfig } from 'next';
// Serve the prepared WebP files directly: loading artwork must not depend on
// an on-demand image transformation succeeding for every catalog item.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  poweredByHeader: false,
  images: { unoptimized: true },
  // The site has two root layouts (app/(ru) and app/(en)); this file renders 404.html.
  experimental: { globalNotFound: true },
};
export default config;
