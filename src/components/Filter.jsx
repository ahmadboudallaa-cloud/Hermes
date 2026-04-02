const filters = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'pending', label: 'Pending' },
]

function Filter({ value, onChange, counts }) {
  return (
    <div className="filters">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={value === filter.id ? 'active' : ''}
          onClick={() => onChange(filter.id)}
          type="button"
          title={`Afficher ${filter.label.toLowerCase()}`}
        >
          {filter.label} ({counts?.[filter.id] ?? 0})
        </button>
      ))}
    </div>
  )
}

export default Filter
