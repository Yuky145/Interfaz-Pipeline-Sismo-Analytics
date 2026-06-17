/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Genera una build standalone optimizada para Docker (imagen mínima).
  output: 'standalone',
};

module.exports = nextConfig;
