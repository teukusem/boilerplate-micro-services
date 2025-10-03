import { format as dateFnsFormat, formatDistance, formatRelative } from 'date-fns'

export function formatDate(date: Date | string, formatStr = 'PPP'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateFnsFormat(dateObj, formatStr)
}

export function formatDateTime(date: Date | string, formatStr = 'PPP p'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return dateFnsFormat(dateObj, formatStr)
}

export function formatDateDistance(date: Date | string, baseDate: Date = new Date()): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return formatDistance(dateObj, baseDate, { addSuffix: true })
}

export function formatDateRelative(date: Date | string, baseDate: Date = new Date()): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return formatRelative(dateObj, baseDate)
}
