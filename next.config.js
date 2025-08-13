/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['opengraph.githubassets.com', 'avatars.githubusercontent.com'],
  },
  env: {
    GITHUB_TOKEN: process.env.GITHUB_TOKEN,
    GITHUB_USERNAME: process.env.GITHUB_USERNAME,
  },
}

export default nextConfig
