/** @type {import('next').NextConfig} */
const IMAGE_URL = process.env.NEXT_PUBLIC_BASE_IMAGE_URL || "";
const nextConfig = {
  output: "standalone",
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      // eBay images
      {
        protocol: "https",
        hostname: "i.ebayimg.com",
      },
      {
        protocol: "http",
        hostname: "i.ebayimg.com",
      },
      // Yahoo Shopping images (Japan)
      {
        protocol: "https",
        hostname: "item-shopping.c.yimg.jp",
      },
      {
        protocol: "http",
        hostname: "item-shopping.c.yimg.jp",
      },
      {
        protocol: "https",
        hostname: "shopping.c.yimg.jp",
      },
      {
        protocol: "http",
        hostname: "shopping.c.yimg.jp",
      },
      // Rakuten images (Japan)
      {
        protocol: "https",
        hostname: "thumbnail.image.rakuten.co.jp",
      },
      {
        protocol: "http",
        hostname: "thumbnail.image.rakuten.co.jp",
      },
      {
        protocol: "https",
        hostname: "image.rakuten.co.jp",
      },
      {
        protocol: "http",
        hostname: "image.rakuten.co.jp",
      },
      // Other common image hosts
      {
        protocol: "https",
        hostname: "t4.ftcdn.net",
      },
      {
        protocol: "https",
        hostname: "www.cined.com",
      },
      {
        protocol: "https",
        hostname: "www.comwave.net",
      },
      {
        protocol: "https",
        hostname: "secureir.ebaystatic.com",
      },
      {
        protocol: "http",
        hostname: IMAGE_URL,
      },
    ],
    unoptimized: false,
  },
  // Add service worker support
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
