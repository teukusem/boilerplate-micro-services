import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

const nextConfig: NextConfig = {
  transpilePackages: ['@repo/shared-ui', '@repo/shared-utils', '@repo/shared-types', '@repo/shared-i18n'],
  env: {
    NEXT_PUBLIC_INT_URL: process.env.NEXT_PUBLIC_INT_URL || 'http://localhost:3001',
    NEXT_PUBLIC_EXT_URL: process.env.NEXT_PUBLIC_EXT_URL || 'http://localhost:3002',
  },
}

export default withNextIntl(nextConfig)
