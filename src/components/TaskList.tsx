'use client'

import { useEffect, useState } from 'react'
import type { Task } from '@/lib/types'

type Props = {
  userId: string
}

export default function TaskList({ userId }: Props) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'hobby' | 'idea'>('all')

  useEffect(() => {
    async function load() {
      try {
        const params = filter === 'all' ? '' : `?filter=${filter}`
        const res = await fetch(`/api/tasks${params}`)
        const data = await res.json()
        if (data.success && Array.isArray(data.tasks)) setTasks(data.tasks)
      } catch {
        // ignore
      } finally {
        setLoading(false)
      }
    }
    load()
    window.addEventListener('tasks-updated', load)
    return () => window.removeEventListener('tasks-updated', load)
  }, [filter, userId])

  const filtered = tasks.filter((t) => {
    if (filter === 'pending') return !t.completed
    if (filter === 'completed') return t.completed
    if (filter === 'hobby') return t.type === 'hobby'
    if (filter === 'idea') return t.type === 'idea'
    return true
  })

  async function toggleTask(task: Task) {
    const res = await fetch('/api/tasks', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: task.id,
        completed: !task.completed,
      }),
    })
    const data = await res.json()
    if (data.success) setTasks(tasks.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)))
  }

  async function deleteTask(id: string) {
    if (!confirm('Delete this task?')) return
    const res = await fetch('/api/tasks', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    const data = await res.json()
    if (data.success) setTasks(tasks.filter((t) => t.id !== id))
  }

  if (loading) return <p className="text-gray-500">Loading tasks...</p>

  if (tasks.length === 0) return (
    <p className="text-center py-8 text-gray-500">No tasks yet. Add your first task above.</p>
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900">Your Tasks</h2>
        <div className="flex gap-2">
          {(['all', 'pending', 'completed', 'hobby', 'idea'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded text-sm font-medium border ${filter === f ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-gray-600 border-b">Task</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-600 border-b">Type</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-600 border-b">Status</th>
              <th className="px-4 py-3 text-sm font-medium text-gray-600 border-b">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 border-b">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task)}
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className={task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}>
                      {task.title}
                    </span>
                  </div>
                  {task.description && <p className="text-sm text-gray-500 mt-1">{task.description}</p>}
                </td>
                <td className="px-4 py-3 border-b">
                  <span className={`text-xs font-medium rounded-full px-2 py-1 ${task.type === 'hobby' ? 'bg-indigo-100 text-indigo-700' : task.type === 'idea' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                    {task.type === 'hobby' ? 'Hobby' : task.type === 'idea' ? 'Idea' : 'Task'}
                  </span>
                </td>
                <td className="px-4 py-3 border-b">
                  <span className={`text-xs font-medium ${task.completed ? 'text-green-600' : 'text-gray-600'}`}>
                    {task.completed ? 'Done' : 'Pending'}
                  </span>
                </td>
                <td className="px-4 py-3 border-b">
                  <button onClick={() => deleteTask(task.id)} className="text-xs text-red-600 hover:text-red-800 underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
