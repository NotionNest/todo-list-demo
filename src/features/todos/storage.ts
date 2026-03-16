import type { Todo } from './types'

export const STORAGE_KEY = 'todo-list:mvp'

export function loadTodos(): Todo[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
  } catch {
    return []
  }
}

export function saveTodos(todos: Todo[]) {
  if (typeof window === 'undefined') {
    return { ok: true as const }
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    return { ok: true as const }
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : '本地存储写入失败',
    }
  }
}
