'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { loginSchema } from '@/schemas/auth.schema'
import type { LoginResponse, Role } from '@repo/shared-types'

interface LoginState {
  errors?: {
    email?: string[]
    password?: string[]
  }
  error?: string
}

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
 * Server Action for handling user login
 * Uses Next.js 15 async cookies API and Server Actions
 * Stores token in httpOnly cookie for security
 */
export async function loginAction(
  _prevState: LoginState | null,
  formData: FormData
): Promise<LoginState> {
  // Validate form data with Zod
  const validatedFields = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  try {
    const { email, password } = validatedFields.data

    // Find user (in production, use proper password hashing)
    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    )

    if (!user) {
      return { error: 'Invalid email or password' }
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

    // Store token in httpOnly cookie (Next.js 15 async API)
    const cookieStore = await cookies()
    cookieStore.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax', // Changed from 'strict' to 'lax' for cross-origin redirects
      maxAge: expiresIn,
      path: '/',
    })

    // Redirect based on role
    const intUrl = process.env.NEXT_PUBLIC_INT_APP_URL || 'http://localhost:3001'
    const extUrl = process.env.NEXT_PUBLIC_EXT_APP_URL || 'http://localhost:3002'

    if (user.role === 'INT') {
      redirect(`${intUrl}/en`)
    } else if (user.role === 'EXT') {
      redirect(`${extUrl}/en`)
    }

    return { error: 'Invalid role' }
  } catch (error) {
    console.error('Login error:', error)

    // Check if error is a redirect (expected behavior)
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }

    return { error: 'Something went wrong. Please try again.' }
  }
}

/**
 * Server Action for logging out
 * Clears the auth token cookie
 */
export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete('auth_token')
  redirect('/en')
}
