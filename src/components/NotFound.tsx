import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-xl text-muted-foreground">{t('app:errors.pageNotFound')}</p>
      <Link to="/" className="mt-6 text-primary hover:underline">
        {t('app:errors.goBackHome')}
      </Link>
    </div>
  )
}
