import { DEFAULT_LOCALE, isValidLocale } from './config'
import type { Locale } from './types'

export function getLocaleFromPath(pathname: string): Locale {
  const segments = pathname.split('/').filter(Boolean)
  const maybeLocale = segments[0]

  if (maybeLocale && isValidLocale(maybeLocale)) {
    return maybeLocale
  }

  return DEFAULT_LOCALE
}

export function removeLocaleFromPath(pathname: string, locale: Locale): string {
  const segments = pathname.split('/').filter(Boolean)
  if (segments[0] === locale) {
    segments.shift()
  }
  return '/' + segments.join('/')
}

export function addLocaleToPath(pathname: string, locale: Locale): string {
  const withoutLocale = removeLocaleFromPath(pathname, locale)
  return `/${locale}${withoutLocale}`
}
