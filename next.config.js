/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Allow easy local hosting of images without external optimization dependencies
  },
};

module.exports = nextConfig;
