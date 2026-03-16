import type { TodoFilter } from '../types'
import styles from './TodoFilters.module.css'

const options: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '进行中' },
  { value: 'completed', label: '已完成' },
]

type TodoFiltersProps = {
  current: TodoFilter
  onChange: (filter: TodoFilter) => void
}

export function TodoFilters({ current, onChange }: TodoFiltersProps) {
  return (
    <div className={styles.group} aria-label="筛选待办">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={option.value === current ? styles.active : styles.button}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
