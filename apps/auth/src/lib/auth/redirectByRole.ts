import type { Role } from '@repo/shared-types'

export function getRedirectUrlByRole(role: Role, locale: string): string {
  const intUrl = process.env.NEXT_PUBLIC_INT_URL || 'http://localhost:3001'
  const extUrl = process.env.NEXT_PUBLIC_EXT_URL || 'http://localhost:3002'

  if (role === 'INT') {
    return `${intUrl}/${locale}`
  } else {
    return `${extUrl}/${locale}`
  }
}
