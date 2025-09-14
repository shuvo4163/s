/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure for Replit environment
  // Remove allowedHosts - it's handled by Next.js dev server options
  
  // Configure server options for development
  devIndicators: {
    buildActivity: false,
  },
  
  // Handle headers for proxy compatibility
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
    ]
  },
};

module.exports = nextConfig;
