import { NextRequest, NextResponse } from 'next/server'
import type { LoginResponse, Role } from '@repo/shared-types'

/**
 * Mock user database for demo purposes
 * In production, replace with actual database queries
 */
const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@internal.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'INT' as Role,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    email: 'customer@external.com',
    password: 'customer123',
    name: 'Customer User',
    role: 'EXT' as Role,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

/**
 * POST /api/auth/login
 * Authenticates user and returns user data with token
 *
 * Request body:
 * - email: string
 * - password: string
 *
 * Response:
 * - user: AuthUser
 * - token: string (base64 encoded payload)
 * - role: 'INT' | 'EXT'
 * - expiresIn: number (seconds)
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user (in production, use proper password hashing)
    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Generate mock token (in production, use JWT)
    const expiresIn = 60 * 60 * 24 * 7 // 7 days in seconds
    const tokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + expiresIn,
    }

    const token = Buffer.from(JSON.stringify(tokenPayload)).toString('base64')

    const response: LoginResponse = {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      token,
      role: user.role,
      expiresIn,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
