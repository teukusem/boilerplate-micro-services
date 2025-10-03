import { useTranslations } from 'next-intl'
import { Card, CardHeader, CardTitle, CardContent } from '@repo/shared-ui'

export default function DashboardPage() {
  const t = useTranslations()

  return (
    <div className="container mx-auto p-8">
      <h1 className="mb-8 text-3xl font-bold">{t('title')}</h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('welcome')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{t('description')}</p>
        </CardContent>
      </Card>
    </div>
  )
}
