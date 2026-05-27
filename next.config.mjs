/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/haclab-aq-auto',
  assetPrefix: '/haclab-aq-auto',
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
