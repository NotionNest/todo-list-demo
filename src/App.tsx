import styles from './App.module.css'
import { TodoFilters } from './features/todos/components/TodoFilters'
import { TodoForm } from './features/todos/components/TodoForm'
import { TodoList } from './features/todos/components/TodoList'
import { useTodos } from './features/todos/useTodos'

function App() {
  const {
    todos,
    filter,
    visibleTodos,
    createTodo,
    updateTodo,
    toggleTodo,
    removeTodo,
    setFilter,
    error,
  } = useTodos()

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>Single-user MVP</p>
            <h1 className={styles.title}>TODO List</h1>
            <p className={styles.subtitle}>最小可上线版本，支持本地持久化。</p>
          </div>
          <div className={styles.summary}>
            <span>总计 {todos.length}</span>
            <span>进行中 {todos.filter((todo) => todo.status === 'todo').length}</span>
            <span>已完成 {todos.filter((todo) => todo.status === 'done').length}</span>
          </div>
        </header>

        <TodoForm onSubmit={createTodo} />

        <div className={styles.toolbar}>
          <TodoFilters current={filter} onChange={setFilter} />
        </div>

        {error ? <p className={styles.error}>{error}</p> : null}

        <TodoList
          todos={visibleTodos}
          currentFilter={filter}
          onToggle={toggleTodo}
          onDelete={removeTodo}
          onUpdate={updateTodo}
        />
      </section>
    </main>
  )
}

export default App
