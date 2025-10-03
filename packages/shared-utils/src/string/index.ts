import { capitalize as _capitalize, truncate as _truncate, kebabCase } from 'lodash-es'

export function capitalize(str: string): string {
  return _capitalize(str)
}

export function truncate(str: string, length = 50): string {
  return _truncate(str, { length })
}

export function slugify(str: string): string {
  return kebabCase(str)
}

export function initials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
