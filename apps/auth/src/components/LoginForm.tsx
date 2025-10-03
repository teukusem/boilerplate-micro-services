'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardContent } from '@repo/shared-ui'
import { loginAction } from '@/app/actions/auth'

/**
 * Submit button component that uses useFormStatus
 * to show loading state during form submission
 */
function SubmitButton() {
  const { pending } = useFormStatus()
  const t = useTranslations()

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <svg
            className="mr-2 h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {t('signingIn')}
        </>
      ) : (
        t('signIn')
      )}
    </button>
  )
}

/**
 * Login form using Next.js 15 Server Actions
 * Uses React 19's useActionState for progressive enhancement
 */
export function LoginForm() {
  const t = useTranslations()
  const [state, formAction] = useActionState(loginAction, null)

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-center">{t('title')}</CardTitle>
        <p className="text-center text-sm text-muted-foreground">{t('subtitle')}</p>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              {t('email')}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              placeholder={t('emailPlaceholder')}
            />
            {state?.errors?.email && (
              <p className="mt-1 text-sm text-red-600">
                {t(`errors.${state.errors.email[0]}`)}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              {t('password')}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              placeholder={t('passwordPlaceholder')}
            />
            {state?.errors?.password && (
              <p className="mt-1 text-sm text-red-600">
                {t(`errors.${state.errors.password[0]}`)}
              </p>
            )}
          </div>

          {state?.error && (
            <div className="rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-800">{state.error}</p>
            </div>
          )}

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  )
}
