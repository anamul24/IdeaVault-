

const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true
  },
  typescript: {
    ignoreBuildErrors: true
  },
  images: {
    remotePatterns: [
    {
      protocol: 'https',
      hostname: 'picsum.photos'
    }]

  },
  output: 'standalone',
  transpilePackages: ['motion']
};

export default nextConfig;