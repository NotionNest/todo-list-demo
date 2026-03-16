import type { Todo, TodoFilter } from './types'

export function createId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `todo-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function sortTodos(todos: Todo[]) {
  return [...todos].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function filterTodos(todos: Todo[], filter: TodoFilter) {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => todo.status === 'todo')
    case 'completed':
      return todos.filter((todo) => todo.status === 'done')
    default:
      return todos
  }
}
