import { createHmac, timingSafeEqual } from 'crypto'
import type { SessionPayload } from './types'

const SECRET = process.env.AUTH_SECRET || 'dev-secret-change-me-in-production'

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

export const SESSION_COOKIE_NAME = 'session'
export const SESSION_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 // seconds

export function createSessionToken(payload: SessionPayload): string {
  const body = Buffer.from(JSON.stringify({ ...payload, iat: Date.now() })).toString('base64url')
  const sig = createHmac('sha256', SECRET).update(body).digest('base64url')
  return `${body}.${sig}`
}

export function validateSessionToken(
  token: string | null | undefined
): SessionPayload | null {
  if (!token) return null
  try {
    const [body, sig] = token.split('.')
    if (!body || !sig) return null
    const expected = createHmac('sha256', SECRET).update(body).digest('base64url')
    const a = Buffer.from(sig)
    const b = Buffer.from(expected)
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
    if (typeof data.iat !== 'number') return null
    if (Date.now() - data.iat > SESSION_MAX_AGE_MS) return null
    if (typeof data.userId !== 'string' || typeof data.email !== 'string') return null
    return {
      userId: data.userId,
      email: data.email,
      name: typeof data.name === 'string' ? data.name : '',
    }
  } catch {
    return null
  }
}

/** Extracts and validates the session from a raw Cookie header. */
export function sessionFromCookieHeader(
  cookieHeader: string | null
): SessionPayload | null {
  if (!cookieHeader) return null
  const match = cookieHeader.match(/(?:^|;\s*)session=([^;]+)/)
  if (!match) return null
  return validateSessionToken(decodeURIComponent(match[1]))
}