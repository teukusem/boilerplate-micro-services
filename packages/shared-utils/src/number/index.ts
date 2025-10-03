import { clamp as _clamp } from 'lodash-es'

export function formatCurrency(amount: number, currency = 'USD', locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount)
}

export function formatNumber(num: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale).format(num)
}

export function clamp(num: number, min: number, max: number): number {
  return _clamp(num, min, max)
}

export function percentage(value: number, total: number): number {
  if (total === 0) return 0
  return (value / total) * 100
}

export function formatPercentage(value: number, total: number, decimals = 2): string {
  return `${percentage(value, total).toFixed(decimals)}%`
}
