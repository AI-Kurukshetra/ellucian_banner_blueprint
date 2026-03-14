const validRoles = new Set(['student', 'faculty', 'admin'])

export function normalizeRole(role) {
  if (validRoles.has(role)) return role
  return 'student'
}

export function roleHomePath(role) {
  const normalized = normalizeRole(role)
  if (normalized === 'faculty') return '/faculty/dashboard'
  if (normalized === 'admin') return '/admin/dashboard'
  return '/student/dashboard'
}
