import { FormEvent, useState } from 'react'
import styles from './TodoForm.module.css'

type TodoFormProps = {
  onSubmit: (input: { title: string; description?: string }) => boolean
}

export function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const success = onSubmit({ title, description })

    if (success) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <input
          className={styles.input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="输入待办标题"
          aria-label="待办标题"
        />
        <textarea
          className={styles.textarea}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="补充描述（可选）"
          aria-label="待办描述"
          rows={3}
        />
      </div>
      <button className={styles.button} type="submit">
        添加待办
      </button>
    </form>
  )
}
