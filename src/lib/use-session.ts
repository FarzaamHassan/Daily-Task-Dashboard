'use client'

import { useEffect, useState } from 'react'
import type { SessionPayload } from '@/lib/types'

export function useSession() {
  const [session, setSession] = useState<SessionPayload | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await fetch('/api/session', { cache: 'no-store' })
        const data = await res.json()
        if (!cancelled) setSession(data.session ?? null)
      } catch {
        if (!cancelled) setSession(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  return { session, loading }
}
