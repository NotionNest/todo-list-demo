export type TodoStatus = 'todo' | 'done'
export type TodoFilter = 'all' | 'active' | 'completed'

export type Todo = {
  id: string
  title: string
  description?: string
  status: TodoStatus
  createdAt: string
  updatedAt: string
}
