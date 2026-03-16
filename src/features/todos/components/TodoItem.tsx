import { useEffect, useState } from 'react'
import type { Todo } from '../types'
import styles from './TodoItem.module.css'

type TodoItemProps = {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, patch: { title?: string; description?: string }) => boolean
}

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description ?? '')

  useEffect(() => {
    if (!isEditing) {
      setTitle(todo.title)
      setDescription(todo.description ?? '')
    }
  }, [todo.title, todo.description, isEditing])

  function handleSave() {
    const success = onUpdate(todo.id, { title, description })

    if (success) {
      setIsEditing(false)
    }
  }

  function handleCancel() {
    setTitle(todo.title)
    setDescription(todo.description ?? '')
    setIsEditing(false)
  }

  return (
    <article className={styles.item}>
      <div className={styles.main}>
        <label className={styles.checkboxRow}>
          <input type="checkbox" checked={todo.status === 'done'} onChange={() => onToggle(todo.id)} />
          <span className={todo.status === 'done' ? styles.doneTitle : styles.title}>{todo.title}</span>
        </label>

        {isEditing ? (
          <div className={styles.editor}>
            <input className={styles.input} value={title} onChange={(e) => setTitle(e.target.value)} />
            <textarea
              className={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
        ) : todo.description ? (
          <p className={styles.description}>{todo.description}</p>
        ) : null}
      </div>

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button type="button" className={styles.secondary} onClick={handleSave}>
              保存
            </button>
            <button type="button" className={styles.secondary} onClick={handleCancel}>
              取消
            </button>
          </>
        ) : (
          <button type="button" className={styles.secondary} onClick={() => setIsEditing(true)}>
            编辑
          </button>
        )}
        <button type="button" className={styles.danger} onClick={() => onDelete(todo.id)}>
          删除
        </button>
      </div>
    </article>
  )
}
