'use client'

import { usePathname, useRouter } from 'next/navigation'
import { LOCALE_CONFIGS, type Locale } from '@repo/shared-i18n'

interface LanguageSwitcherProps {
  currentLocale: Locale
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handleLocaleChange = (newLocale: Locale) => {
    const segments = pathname.split('/').filter(Boolean)
    segments[0] = newLocale
    router.push('/' + segments.join('/'))
  }

  return (
    <div className="flex gap-2">
      {Object.values(LOCALE_CONFIGS).map((locale) => (
        <button
          key={locale.code}
          onClick={() => handleLocaleChange(locale.code)}
          className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
            currentLocale === locale.code
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {locale.flag} {locale.name}
        </button>
      ))}
    </div>
  )
}
