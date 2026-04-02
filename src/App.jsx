import { useEffect, useMemo, useState } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import Filter from './components/Filter'
import { generateId } from './utils/id'
import { formatDate } from './utils/date'
import './App.css'

const STORAGE_KEY = 'productivity_tasks_v1'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        setTasks(parsed)
      }
    } catch {
      // If parsing fails, keep an empty list.
      setTasks([])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed)
    }
    if (filter === 'pending') {
      return tasks.filter((task) => !task.completed)
    }
    return tasks
  }, [tasks, filter])

  const addTask = (title) => {
    const newTask = {
      id: generateId(),
      title,
      completed: false,
      created_at: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((task) => task.completed).length
    const percent = total === 0 ? 0 : Math.round((done / total) * 100)
    return { total, done, percent }
  }, [tasks])

  const lastUpdated = useMemo(() => {
    if (tasks.length === 0) return ''
    const latest = tasks
      .map((task) => task.created_at)
      .sort()
      .slice(-1)[0]
    return formatDate(latest)
  }, [tasks])

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Productivity Dashboard</h1>
          <p>Gerez vos taches simplement, une etape a la fois.</p>
        </div>
        <div className="stats">
          <div>
            <span className="label">Total</span>
            <span className="value">{stats.total}</span>
          </div>
          <div>
            <span className="label">Terminees</span>
            <span className="value">{stats.done}</span>
          </div>
          <div>
            <span className="label">% Complete</span>
            <span className="value">{stats.percent}%</span>
          </div>
        </div>
      </header>

      <main className="card">
        <TaskInput onAdd={addTask} />
        <Filter
          value={filter}
          onChange={setFilter}
          counts={{ all: stats.total, completed: stats.done, pending: stats.total - stats.done }}
        />
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </main>

      <footer className="footer">
        <small>Les donnees sont sauvegardees dans le navigateur.</small>
        {lastUpdated ? (
          <small>Derniere tache ajoutee: {lastUpdated}</small>
        ) : null}
      </footer>
    </div>
  )
}

export default App
