import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardContent } from '@repo/shared-ui'

export default function HomePage() {
  const t = useTranslations()

  return (
    <div className="container mx-auto p-8">
      <h1 className="mb-8 text-3xl font-bold">{t('home')}</h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{t('subtitle')}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">{t('features.products')}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore our product catalog
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">{t('features.orders')}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Track your order history
              </p>
            </div>
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold">{t('features.profile')}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Update your account details
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
