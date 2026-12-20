/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/dennisboguslavskiyresume.pdf",
        destination: "/dennis-boguslavskiy.pdf",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
