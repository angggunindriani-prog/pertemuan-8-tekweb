import { useState } from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('semua')

  const addTodo = (text) => {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: crypto.randomUUID(), text, completed: false },
    ])
  }

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    )
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed
    if (filter === 'selesai') return todo.completed
    return true
  })

  return (
    <main className="todo-app">
      <h1>To-Do List</h1>
      <TodoForm onAddTodo={addTodo} />

      <section className="todo-summary" aria-label="Ringkasan tugas">
        <p>Total: <strong>{todos.length}</strong></p>
        <p>Selesai: <strong>{completedCount}</strong></p>
      </section>

      <nav className="todo-filter" aria-label="Filter tugas">
        {['semua', 'aktif', 'selesai'].map((option) => (
          <button
            type="button"
            key={option}
            className={filter === option ? 'active' : ''}
            onClick={() => setFilter(option)}
          >
            {option === 'semua' ? 'Semua' : option === 'aktif' ? 'Aktif' : 'Selesai'}
          </button>
        ))}
      </nav>

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  )
}

export default App
