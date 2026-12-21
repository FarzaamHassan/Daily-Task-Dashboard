import { randomUUID } from 'crypto'
import type { Task, TaskType } from './types'

// In-memory per-user task store (demo). Each user only sees their own tasks.
const tasksByUser = new Map<string, Task[]>()

export function listTasks(userId: string): Task[] {
  return tasksByUser.get(userId) ?? []
}

export function addTask(
  userId: string,
  input: { title: string; description: string; type: TaskType }
): Task {
  const task: Task = {
    id: randomUUID(),
    userId,
    title: input.title,
    description: input.description,
    type: input.type,
    completed: false,
    createdAt: new Date().toISOString(),
  }
  const list = tasksByUser.get(userId) ?? []
  list.unshift(task)
  tasksByUser.set(userId, list)
  return task
}

export function updateTask(
  userId: string,
  id: string,
  updates: Partial<Pick<Task, 'title' | 'description' | 'type' | 'completed'>>
): Task | null {
  const list = tasksByUser.get(userId)
  if (!list) return null
  const idx = list.findIndex((t) => t.id === id)
  if (idx === -1) return null
  list[idx] = { ...list[idx], ...updates }
  return list[idx]
}

export function deleteTask(userId: string, id: string): boolean {
  const list = tasksByUser.get(userId)
  if (!list) return false
  const idx = list.findIndex((t) => t.id === id)
  if (idx === -1) return false
  list.splice(idx, 1)
  return true
}
