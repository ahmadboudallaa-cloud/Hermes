import { formatDate } from '../utils/date'

function TaskItem({ task, onToggle, onDelete }) {
  const dateLabel = formatDate(task.created_at)

  return (
    <li className={task.completed ? 'task done' : 'task'}>
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="title">{task.title}</span>
      </label>
      <span className="date">{dateLabel}</span>
      <button className="delete" onClick={() => onDelete(task.id)}>
        Supprimer
      </button>
    </li>
  )
}

export default TaskItem
