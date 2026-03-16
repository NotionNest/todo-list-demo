import { useMemo, useState } from 'react'
import { loadTodos, saveTodos } from './storage'
import type { Todo, TodoFilter } from './types'
import { createId, filterTodos, sortTodos } from './utils'
import { normalizeTitle, validateTitle } from './validators'

type CreateTodoInput = {
  title: string
  description?: string
}

type UpdateTodoInput = {
  title?: string
  description?: string
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => sortTodos(loadTodos()))
  const [filter, setFilter] = useState<TodoFilter>('all')
  const [error, setError] = useState<string | null>(null)

  const visibleTodos = useMemo(() => filterTodos(todos, filter), [todos, filter])

  function commitTodos(nextTodos: Todo[]) {
    const result = saveTodos(nextTodos)

    if (!result.ok) {
      setError(`保存失败：${result.error}`)
      return false
    }

    setTodos(sortTodos(nextTodos))
    setError(null)
    return true
  }

  function createTodo(input: CreateTodoInput) {
    try {
      validateTitle(input.title)
      const now = new Date().toISOString()
      const nextTodo: Todo = {
        id: createId(),
        title: normalizeTitle(input.title),
        description: input.description?.trim() || undefined,
        status: 'todo',
        createdAt: now,
        updatedAt: now,
      }

      return commitTodos([nextTodo, ...todos])
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '创建待办失败')
      return false
    }
  }

  function updateTodo(id: string, patch: UpdateTodoInput) {
    try {
      if (patch.title !== undefined) {
        validateTitle(patch.title)
      }

      const nextTodos = todos.map((todo) => {
        if (todo.id !== id) return todo

        return {
          ...todo,
          title: patch.title !== undefined ? normalizeTitle(patch.title) : todo.title,
          description: patch.description !== undefined ? patch.description.trim() || undefined : todo.description,
          updatedAt: new Date().toISOString(),
        }
      })

      return commitTodos(nextTodos)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : '更新待办失败')
      return false
    }
  }

  function toggleTodo(id: string) {
    const nextTodos: Todo[] = todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            status: todo.status === 'done' ? 'todo' : 'done',
            updatedAt: new Date().toISOString(),
          }
        : todo,
    )

    return commitTodos(nextTodos)
  }

  function removeTodo(id: string) {
    const nextTodos = todos.filter((todo) => todo.id !== id)
    return commitTodos(nextTodos)
  }

  return {
    todos,
    filter,
    visibleTodos,
    error,
    setFilter,
    createTodo,
    updateTodo,
    toggleTodo,
    removeTodo,
  }
}
