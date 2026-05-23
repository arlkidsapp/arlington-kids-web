/** @type {import('next').NextConfig} */
const nextConfig = {
  // Revalidate data every hour
  experimental: {
    staleTimes: {
      dynamic: 3600,
    },
  },
};

export default nextConfig;
