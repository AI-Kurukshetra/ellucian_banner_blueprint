export function FormError({ message }) {
  if (!message) return null

  return (
    <p className="mt-1 text-sm font-medium text-rose-600" role="alert">
      {message}
    </p>
  )
}
