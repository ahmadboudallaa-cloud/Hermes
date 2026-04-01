import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = title.trim()
    if (!value) {
      setError('Le champ ne doit pas etre vide.')
      return
    }
    onAdd(value)
    setTitle('')
    setError('')
  }

  return (
    <form className="task-input" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          placeholder="Ajouter une tache..."
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            if (error) setError('')
          }}
        />
        <button type="submit">Ajouter</button>
      </div>
      {error ? <p className="error">{error}</p> : null}
    </form>
  )
}

export default TaskInput
