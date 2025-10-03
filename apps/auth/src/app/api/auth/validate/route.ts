import { NextRequest, NextResponse } from 'next/server'
import type { ValidateTokenResponse } from '@repo/shared-types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token } = body

    if (!token) {
      return NextResponse.json<ValidateTokenResponse>({ valid: false }, { status: 401 })
    }

    // Decode mock token
    const payload = JSON.parse(Buffer.from(token, 'base64').toString())

    // Check expiration
    if (payload.exp < Date.now()) {
      return NextResponse.json<ValidateTokenResponse>({ valid: false }, { status: 401 })
    }

    const response: ValidateTokenResponse = {
      valid: true,
      user: {
        id: payload.userId,
        email: payload.email,
        name: payload.name || 'User',
        role: payload.role,
      },
    }

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json<ValidateTokenResponse>({ valid: false }, { status: 401 })
  }
}
