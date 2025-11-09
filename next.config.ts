import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable Cache Components (Next.js 16)
  cacheComponents: true,

  // Enable React Compiler for automatic optimization
  // reactCompiler: true, // Temporalmente desactivado

  // Experimental features for Next.js 16
  experimental: {
    turbopackFileSystemCacheForDev: true, // Faster dev restarts
  },

  // Optimizations
  images: {
    domains: ['localhost'],
    formats: ['image/webp', 'image/avif'],
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}

export default nextConfig