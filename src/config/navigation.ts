import type { UserRole } from '../types/roles'

export interface NavigationItem {
  label: string
  path: string
  allowedRoles: UserRole[]
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Dashboard',
    path: '/dashboard',
  allowedRoles: [
  'campus_admin',
  'hod',
  'faculty',
],
  },
  {
    label: 'Hall Booking',
    path: '/hall-booking',
    allowedRoles: [
      'campus_admin',
      'faculty',
    ],
  },
  {
    label: 'Gate Pass',
    path: '/gate-pass',
    allowedRoles: [
      'campus_admin',
      'hod',
      'faculty',
      'student',
      'security',
    ],
  },
]

export function getNavigationForRole(role: UserRole) {
  return navigationItems.filter((item) =>
    item.allowedRoles.includes(role),
  )
}