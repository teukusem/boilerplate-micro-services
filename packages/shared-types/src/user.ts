import { ID, Timestamp } from './common'
import { Role } from './auth'

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'

export interface User {
  id: ID
  email: string
  name: string
  role: Role
  status: UserStatus
  avatar?: string
  createdAt: Timestamp
  updatedAt: Timestamp
}

export type CreateUserInput = Omit<User, 'id' | 'createdAt' | 'updatedAt'>

export type UpdateUserInput = Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>
