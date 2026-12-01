export type UserRole =
  | 'campus_admin'
  | 'hod'
  | 'faculty'
  | 'student'
  | 'security'

export const ROLE_LABELS: Record<UserRole, string> = {
  campus_admin: 'Campus Administrator',
  hod: 'Head of Department',
  faculty: 'Faculty / Staff',
  student: 'Student',
  security: 'Security Personnel',
}