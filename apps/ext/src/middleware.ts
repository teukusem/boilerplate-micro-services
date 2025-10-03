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

// Protected paths that require authentication
const PROTECTED_PATHS = ['/profile', '/orders', '/wishlist']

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
 * Checks if the current path is protected
 */
function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PATHS.some((path) => pathname.includes(path))
}

/**
 * Middleware for EXT app
 * Features:
 * - i18n locale handling
 * - Conditional authentication (only for protected routes)
 * - Role-based access control (EXT role only for protected routes)
 * - Next.js 15 async cookies API
 */
export async function middleware(request: NextRequest) {
  // First handle i18n
  const response = intlMiddleware(request)

  const pathname = request.nextUrl.pathname
  const isProtected = isProtectedPath(pathname)

  // Only check auth for protected paths
  if (isProtected) {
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

    if (!payload || payload.role !== 'EXT') {
      const authUrl = process.env.NEXT_PUBLIC_AUTH_APP_URL || 'http://localhost:3000'
      return NextResponse.redirect(new URL('/en', authUrl))
    }

    // Set user info in headers for access in Server Components
    response.headers.set('x-user-id', payload.userId.toString())
    response.headers.set('x-user-email', payload.email)
    response.headers.set('x-user-role', payload.role)
  }

  return response
}

export const config = {
  matcher: ['/', '/(en|id)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
}
