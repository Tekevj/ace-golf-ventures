/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  output: 'standalone', // ✅ Vercel needs this to bundle the app properly

  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],

  images: {
    unoptimized: true, // ✅ Optional: no need if you're using next/image properly
  },

  experimental: {
    serverActions: false,
    appDir: true, // ✅ Keep this true if you’re using the /app folder
  },
};

export default nextConfig;
