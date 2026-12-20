/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Page-to-page cross-fade with React <ViewTransition> (progressive: browsers without it just navigate).
  experimental: { viewTransition: true },
};
export default nextConfig;
