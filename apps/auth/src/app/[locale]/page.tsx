import type { Locale } from '@repo/shared-i18n'
import { LoginForm } from '@/components/LoginForm'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">Auth Portal</h1>
          <LanguageSwitcher currentLocale={locale as Locale} />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-4">
        <LoginForm />
      </main>
    </div>
  )
}
