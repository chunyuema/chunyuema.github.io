/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/',
        has: [{ type: 'query', key: 'tab', value: 'blogs' }],
        destination: '/blog',
        permanent: false,
      },
      {
        source: '/blog/2fae5d67dda680a0812cc4ce0c9dcf7f',
        destination: '/blog/numa-thread-placement',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
