import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const isDisabled = title.trim().length === 0

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = title.trim().replace(/\s+/g, ' ')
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
          aria-label="Titre de la tache"
          autoComplete="off"
          maxLength={80}
          onChange={(event) => {
            setTitle(event.target.value)
            if (error) setError('')
          }}
        />
        <button type="submit" aria-label="Ajouter la tache" disabled={isDisabled}>
          Ajouter
        </button>
      </div>
      {error ? <p className="error">{error}</p> : null}
    </form>
  )
}

export default TaskInput
