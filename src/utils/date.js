export function formatDate(dateValue) {
  const date = new Date(dateValue)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
