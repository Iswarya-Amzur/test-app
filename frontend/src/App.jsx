import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState({ title: '', description: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/api/tasks`)
      setTasks(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to fetch tasks. Make sure the backend is running.')
      console.error('Error fetching tasks:', err)
    } finally {
      setLoading(false)
    }
  }

  const createTask = async (e) => {
    e.preventDefault()
    if (!newTask.title.trim()) return

    try {
      const response = await axios.post(`${API_URL}/api/tasks`, newTask)
      setTasks([...tasks, response.data])
      setNewTask({ title: '', description: '' })
      setError(null)
    } catch (err) {
      setError('Failed to create task')
      console.error('Error creating task:', err)
    }
  }

  const toggleTask = async (taskId) => {
    try {
      const task = tasks.find(t => t.id === taskId)
      const response = await axios.put(`${API_URL}/api/tasks/${taskId}`, {
        completed: !task.completed
      })
      setTasks(tasks.map(t => t.id === taskId ? response.data : t))
      setError(null)
    } catch (err) {
      setError('Failed to update task')
      console.error('Error updating task:', err)
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/api/tasks/${taskId}`)
      setTasks(tasks.filter(t => t.id !== taskId))
      setError(null)
    } catch (err) {
      setError('Failed to delete task')
      console.error('Error deleting task:', err)
    }
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading tasks...</div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Task Manager</h1>
        <p className="subtitle">Full-stack app with FastAPI + React</p>

        {error && (
          <div className="error">
            {error}
            <button onClick={fetchTasks} className="retry-btn">Retry</button>
          </div>
        )}

        <form onSubmit={createTask} className="task-form">
          <input
            type="text"
            placeholder="Task title..."
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            className="input"
          />
          <input
            type="text"
            placeholder="Description (optional)..."
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            className="input"
          />
          <button type="submit" className="btn btn-primary">
            ➕ Add Task
          </button>
        </form>

        <div className="tasks-container">
          <h2>Tasks ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Create one above!</p>
          ) : (
            <ul className="tasks-list">
              {tasks.map(task => (
                <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <div className="task-content">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="checkbox"
                    />
                    <div className="task-details">
                      <h3>{task.title}</h3>
                      {task.description && <p>{task.description}</p>}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="btn btn-danger"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="footer">
          <p>Connected to: {API_URL}</p>
          <p>🐳 Dockerized with Docker MCP</p>
        </div>
      </div>
    </div>
  )
}

export default App
