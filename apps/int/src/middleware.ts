import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import createIntlMiddleware from 'next-intl/middleware'
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@repo/shared-i18n'
import type { TokenPayload } from '@repo/shared-types'

// Create i18n middleware
const intlMiddleware = createIntlMiddleware({
  locales: SUPPORTED_LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: 'always',
})

/**
 * Validates authentication token and extracts user data
 * @param token - Base64 encoded token
 * @returns TokenPayload if valid, null otherwise
 */
async function validateToken(token: string): Promise<TokenPayload | null> {
  try {
    const payload = JSON.parse(Buffer.from(token, 'base64').toString())

    // Check if token is expired
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return null
    }

    return payload as TokenPayload
  } catch {
    return null
  }
}

/**
 * Middleware for INT app
 * Features:
 * - i18n locale handling
 * - Authentication check using httpOnly cookies
 * - Role-based access control (INT role only)
 * - Next.js 15 async cookies API
 */
export async function middleware(request: NextRequest) {
  // First handle i18n
  const response = intlMiddleware(request)

  // Get auth token from httpOnly cookie (Next.js 15 async API)
  const cookieStore = await cookies()
  const token = cookieStore.get('auth_token')?.value

  // Redirect to auth app if no token
  if (!token) {
    const authUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL || 'http://localhost:3000'
    return NextResponse.redirect(new URL('/en', authUrl))
  }

  // Validate token and check role
  const payload = await validateToken(token)

  if (!payload || payload.role !== 'INT') {
    const authUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL || 'http://localhost:3000'
    return NextResponse.redirect(new URL('/en', authUrl))
  }

  // Set user info in headers for access in Server Components
  response.headers.set('x-user-id', payload.userId.toString())
  response.headers.set('x-user-email', payload.email)
  response.headers.set('x-user-role', payload.role)

  return response
}

export const config = {
  matcher: ['/', '/(en|id)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
}
