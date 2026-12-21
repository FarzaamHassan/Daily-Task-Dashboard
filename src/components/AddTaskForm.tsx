'use client'

import { useState } from 'react'

type Props = {
  userId: string
}

export default function AddTaskForm({ userId }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [taskType, setTaskType] = useState<'task' | 'hobby' | 'idea'>('task')
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          title: title.trim(),
          description,
          type: taskType,
        }),
      })

      const data = await res.json()
      if (data.success) {
        setTitle('')
        setDescription('')
        setTaskType('task')
        setMessage({ type: 'success', text: 'Task added!' })
        setTimeout(() => setMessage(null), 3000)
        window.dispatchEvent(new Event('tasks-updated'))
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to add task' })
      }
    } catch {
      setMessage({ type: 'error', text: 'Server error' })
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Task</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Morning exercise"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add details..."
            rows={3}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
          <select
            value={taskType}
            onChange={(e) => setTaskType(e.target.value as any)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          >
            <option value="task">Task</option>
            <option value="hobby">Hobby</option>
            <option value="idea">Idea</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2.5 rounded hover:bg-indigo-700 font-medium transition"
        >
          Add Task
        </button>
      </form>

      {message && (
        <div className={`mt-4 p-3 rounded text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
          {message.text}
        </div>
      )}
    </div>
  )
}
