import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { NextConfig } from 'next'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  turbopack: {
    root: dirname,
  },
  async redirects() {
    return [
      {
        source: '/projetos',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/belo-horizonte',
        destination: '/',
        permanent: true,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
