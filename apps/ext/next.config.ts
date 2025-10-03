import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

const nextConfig: NextConfig = {
  transpilePackages: ['@repo/shared-ui', '@repo/shared-utils', '@repo/shared-types', '@repo/shared-i18n'],
}

export default withNextIntl(nextConfig)
