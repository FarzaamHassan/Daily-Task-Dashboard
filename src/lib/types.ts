export type TaskType = 'task' | 'hobby' | 'idea'

export type Task = {
  id: string
  userId: string
  title: string
  description: string
  type: TaskType
  completed: boolean
  createdAt: string
}

export type SessionPayload = {
  userId: string
  email: string
  name: string
}