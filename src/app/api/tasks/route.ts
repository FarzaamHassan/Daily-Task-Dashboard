import { NextRequest, NextResponse } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

function buildClient() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) { try { cookieStore.set({ name, value, ...options }) } catch {} },
        remove(name: string, options: CookieOptions) { try { cookieStore.set({ name, value: '', ...options }) } catch {} },
      },
    }
  )
}

export async function GET(request: NextRequest) {
  const supabase = buildClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ success: false, message: 'Not authenticated' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  let tasks = supabase.from('tasks').select('id, user_id, title, description, type, completed, created_at').eq('user_id', session.user.id).order('created_at', { ascending: false })

  const filter = searchParams.get('filter')
  if (filter === 'pending') tasks = tasks.eq('completed', false)
  if (filter === 'completed') tasks = tasks.eq('completed', true)
  if (filter === 'hobby') tasks = tasks.eq('type', 'hobby')
  if (filter === 'idea') tasks = tasks.eq('type', 'idea')

  return NextResponse.json({ success: true, tasks })
}

export async function POST(request: NextRequest) {
  const supabase = buildClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ success: false, message: 'Not authenticated' }, { status: 401 })

  const body = await request.json()
  if (!body.title) {
    return NextResponse.json({ success: false, message: 'Title is required' }, { status: 400 })
  }

  const type = body.type === 'hobby' || body.type === 'idea' ? body.type : 'task'

  const { data: task, error } = await supabase
    .from('tasks')
    .insert({
      user_id: session.user.id,
      title: body.title,
      description: body.description || '',
      type,
      completed: false,
    })
    .select('id, user_id, title, description, type, completed, created_at')
    .single()

  if (error) return NextResponse.json({ success: false, message: error.message }, { status: 500 })

  return NextResponse.json({ success: true, task })
}

export async function PUT(request: NextRequest) {
  const supabase = buildClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ success: false, message: 'Not authenticated' }, { status: 401 })

  const body = await request.json()
  if (!body.id) {
    return NextResponse.json({ success: false, message: 'Task ID required' }, { status: 400 })
  }

  const { data: task, error } = await supabase
    .from('tasks')
    .update({
      title: body.title,
      description: body.description,
      type: body.type,
      completed: body.completed,
    })
    .eq('id', body.id)
    .eq('user_id', session.user.id)
    .select('id, user_id, title, description, type, completed, created_at')
    .single()

  if (error) return NextResponse.json({ success: false, message: 'Task not found or not yours' }, { status: 404 })

  return NextResponse.json({ success: true, task })
}

export async function DELETE(request: NextRequest) {
  const supabase = buildClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.json({ success: false, message: 'Not authenticated' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) {
    return NextResponse.json({ success: false, message: 'Task ID required' }, { status: 400 })
  }

  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
    .eq('user_id', session.user.id)

  if (error) return NextResponse.json({ success: false, message: 'Task not found or not yours' }, { status: 404 })

  return NextResponse.json({ success: true })
}