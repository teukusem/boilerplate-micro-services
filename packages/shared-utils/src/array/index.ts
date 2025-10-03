import { groupBy as _groupBy, sortBy as _sortBy, uniqBy as _uniqBy } from 'lodash-es'

export function groupBy<T>(array: T[], key: keyof T | ((item: T) => string)): Record<string, T[]> {
  return _groupBy(array, key)
}

export function sortBy<T>(array: T[], keys: Array<keyof T | ((item: T) => unknown)>): T[] {
  return _sortBy(array, keys)
}

export function uniqBy<T>(array: T[], key: keyof T | ((item: T) => unknown)): T[] {
  return _uniqBy(array, key)
}

export function chunk<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}
