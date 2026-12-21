import { createHash, randomUUID } from 'crypto'

export type User = {
  id: string
  email: string
  name: string
  passwordHash: string
}

// In-memory user store (demo). Swap for a real database before production.
const usersByEmail = new Map<string, User>()

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function hashPassword(password: string): string {
  return createHash('sha256').update(`daily-task-dashboard::${password}`).digest('hex')
}

export function registerUser(email: string, name: string, password: string): User | null {
  const key = normalizeEmail(email)
  if (usersByEmail.has(key)) return null
  const user: User = {
    id: randomUUID(),
    email: key,
    name: name.trim(),
    passwordHash: hashPassword(password),
  }
  usersByEmail.set(key, user)
  return user
}

export function authenticateUser(email: string, password: string): User | null {
  const key = normalizeEmail(email)
  const user = usersByEmail.get(key)
  if (!user) return null
  return user.passwordHash === hashPassword(password) ? user : null
}
