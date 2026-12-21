import { NextRequest, NextResponse } from 'next/server'
import { sessionFromCookieHeader } from '@/lib/session'

export async function GET(request: NextRequest) {
  const session = sessionFromCookieHeader(request.headers.get('cookie'))
  if (session) {
    return NextResponse.json({ success: true, session })
  }
  return NextResponse.json({ success: false })
}
