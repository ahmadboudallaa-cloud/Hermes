const filters = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'pending', label: 'Pending' },
]

function Filter({ value, onChange }) {
  return (
    <div className="filters">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={value === filter.id ? 'active' : ''}
          onClick={() => onChange(filter.id)}
          type="button"
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default Filter
