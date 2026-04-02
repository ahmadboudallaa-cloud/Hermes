import { formatDate } from '../utils/date'

function TaskItem({ task, onToggle, onDelete }) {
  const dateLabel = formatDate(task.created_at)

  return (
    <li className={task.completed ? 'task done' : 'task'}>
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          aria-label={
            task.completed
              ? 'Marquer comme non terminee'
              : 'Marquer comme terminee'
          }
          onChange={() => onToggle(task.id)}
        />
        <span className="title">{task.title}</span>
      </label>
      <span className="date" title={task.created_at}>
        {dateLabel}
      </span>
      <button
        className="delete"
        onClick={() => onDelete(task.id)}
        aria-label={`Supprimer ${task.title}`}
        title="Supprimer la tache"
      >
        Supprimer
      </button>
    </li>
  )
}

export default TaskItem
