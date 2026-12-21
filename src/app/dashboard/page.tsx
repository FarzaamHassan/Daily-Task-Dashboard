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
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-purple-100 to-pink-50 flex items-start">
      {/* Hero Section */}
      <div className="lg:pt-20 relative overflow-hidden w-full">
        <div className="absolute inset-0 bg-[url('https://www.figma.com/api/mcp/asset/69282e7f-6a7c-4c58-bb2c-d9f63734d106/23305adc97f08eaa.png')] bg-cover bg-center opacity-80 blur-xl" aria-hidden="true" />
        <div className="relative inset-0 flex flex-col items-center pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Daily Task Dashboard
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-xl">
            Organize your day, track hobbies & capture ideas
          </p>
          <div className="flex gap-4 flex-wrap">
            <span className="px-3 py-1 rounded text-sm font-medium bg-white/20 text-white">
              {session.name || 'User'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-1 gap-8">
          {/* Left: Stats & Add Task */}
          <div className="lg:col-span-1 space-y-6">
            {/* Task Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <p className="text-indigo-600 text-3xl font-bold" id="task-count">0</p>
                <p className="text-gray-500 text-sm mt-1">Total Tasks</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <p className="text-green-600 text-3xl font-bold" id="completed-count">0</p>
                <p className="text-gray-500 text-sm mt-1">Completed</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <p className="text-purple-600 text-3xl font-bold" id="hobby-count">0</p>
                <p className="text-gray-500 text-sm mt-1">Hobbies</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <p className="text-pink-600 text-3xl font-bold" id="idea-count">0</p>
                <p className="text-gray-500 text-sm mt-1">Ideas</p>
              </div>
            </div>

            {/* Add Task Form */}
            <AddTaskForm userId={session.userId} />
          </div>

          {/* Right: Task List */}
          <div className="lg:col-span-1 space-y-6">
            <TaskList userId={session.userId} />
          </div>
        </div>
      </div>
    </div>
  )
}