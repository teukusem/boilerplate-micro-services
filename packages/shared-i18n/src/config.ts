import type { Locale, LocaleConfig } from './types'

export const DEFAULT_LOCALE: Locale = 'en'

export const SUPPORTED_LOCALES: Locale[] = ['en', 'id']

export const LOCALE_CONFIGS: Record<Locale, LocaleConfig> = {
  en: {
    code: 'en',
    name: 'English',
    flag: '🇺🇸',
  },
  id: {
    code: 'id',
    name: 'Bahasa Indonesia',
    flag: '🇮🇩',
  },
}

export function isValidLocale(locale: string): locale is Locale {
  return SUPPORTED_LOCALES.includes(locale as Locale)
}
