import type { Todo, TodoFilter } from '../types'
import { TodoItem } from './TodoItem'
import styles from './TodoList.module.css'

type TodoListProps = {
  todos: Todo[]
  currentFilter: TodoFilter
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, patch: { title?: string; description?: string }) => boolean
}

export function TodoList({ todos, currentFilter, onToggle, onDelete, onUpdate }: TodoListProps) {
  if (!todos.length) {
    const emptyMessage =
      currentFilter === 'all'
        ? '还没有待办，先添加一条。'
        : currentFilter === 'active'
          ? '没有进行中的待办。'
          : '还没有已完成的待办。'

    return <div className={styles.empty}>{emptyMessage}</div>
  }

  return (
    <div className={styles.list}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  )
}
