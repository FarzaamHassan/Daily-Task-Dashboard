'use client'

import Link from 'next/link'
import { useSession } from '@/lib/use-session'
import AddTaskForm from '@/components/AddTaskForm'
import TaskList from '@/components/TaskList'

export default function DashboardPage() {
  const { session, loading } = useSession()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (!session || !session.userId || !session.name) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-600 mb-4">Please sign in to continue</p>
        <a href="/login" className="text-indigo-600 hover:text-indigo-500">Go to login</a>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {session.name}!</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <AddTaskForm userId={session.userId} />
          <div className="mt-8">
            <TaskList userId={session.userId} />
          </div>
        </div>
      </div>
    </div>
  )
}
