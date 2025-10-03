import { getRequestConfig } from 'next-intl/server'
import { DEFAULT_LOCALE, isValidLocale } from '@repo/shared-i18n'

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !isValidLocale(locale)) {
    locale = DEFAULT_LOCALE
  }

  return {
    locale,
    messages: {
      ...(await import(`./locales/${locale}/common.json`)).default,
      ...(await import(`./locales/${locale}/dashboard.json`)).default,
    },
  }
})
