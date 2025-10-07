/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "https://thumbnail.image.rakuten.co.jp",
      },
      {
        protocol: "https",
        hostname: "https://item-shopping.c.yimg.jp",
      },
    ],
    domains: [
      "thumbnail.image.rakuten.co.jp",
      "item-shopping.c.yimg.jp",
      "images.pexels.com",
    ],
  },
};

module.exports = nextConfig;
