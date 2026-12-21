import { NextRequest, NextResponse } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { createSessionToken } from '@/lib/session'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { action, email, password, name } = body

  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          try { cookieStore.set({ name, value, ...options }) } catch {}
        },
        remove(name: string, options: CookieOptions) {
          try { cookieStore.set({ name, value: '', ...options }) } catch {}
        },
      },
    }
  )

    if (action === 'login') {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error || !data.user) {
      return NextResponse.json({ success: false, message: error?.message || 'Invalid credentials' }, { status: 401 })
    }
    
    const res = NextResponse.json({ success: true, user: data.user })
    if (data.session) {
      res.headers.set(
        'Set-Cookie',
        `sb-session=${data.session.access_token}; Path=/; Max-Age=${Math.floor(data.session.expires_in)}; HttpOnly; SameSite=Lax`
      )
      const sessionToken = createSessionToken({
        userId: data.user.id,
        email: data.user.email || '',
        name: data.user.user_metadata?.name || '',
      })
      res.headers.set(
        'Set-Cookie',
        `session=${sessionToken}; Path=/; Max-Age=${Math.floor(data.session.expires_in)}; HttpOnly; SameSite=Lax`
      )
    }
    return res
  }

  if (action === 'register') {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    })
    if (error || !data.user) {
      return NextResponse.json({ success: false, message: error?.message || 'Email already exists' }, { status: 409 })
    }
    
    const res = NextResponse.json({ success: true, user: data.user })
    if (data.session) {
      res.headers.set(
        'Set-Cookie',
        `sb-session=${data.session.access_token}; Path=/; Max-Age=${Math.floor(data.session.expires_in)}; HttpOnly; SameSite=Lax`
      )
      const sessionToken = createSessionToken({
        userId: data.user.id,
        email: data.user.email || '',
        name: data.user.user_metadata?.name || '',
      })
      res.headers.set(
        'Set-Cookie',
        `session=${sessionToken}; Path=/; Max-Age=${Math.floor(data.session.expires_in)}; HttpOnly; SameSite=Lax`
      )
    }
    return res
  }

  return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 })
}

export async function GET() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {},
        remove(name: string, options: CookieOptions) {},
      },
    }
  )
  
  const { data: { session } } = await supabase.auth.getSession()
  if (session) {
    return NextResponse.json({ success: true, session })
  }
  return NextResponse.json({ success: false })
}

export async function DELETE() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {},
        remove(name: string, options: CookieOptions) {},
      },
    }
  )
  
  await supabase.auth.signOut()
  return NextResponse.json({ success: true })
}