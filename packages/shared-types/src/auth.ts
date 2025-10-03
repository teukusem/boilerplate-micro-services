import { ID } from './common'

// Role as string literal type for better compatibility
export type Role = 'INT' | 'EXT'

export interface AuthUser {
  id: ID
  email: string
  name: string
  role: Role
  avatar?: string
  createdAt?: string
  updatedAt?: string
}

export interface TokenPayload {
  userId: ID
  email: string
  role: Role
  iat: number
  exp: number
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: AuthUser
  token: string
  role: Role
  expiresIn: number
}

export interface ValidateTokenResponse {
  valid: boolean
  user?: AuthUser
}
