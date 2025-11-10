import PlatformInfo from '~/components/PlatformInfo'
import { useTranslation } from 'react-i18next'

export default function Dashboard() {
  const { t } = useTranslation()
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{t('app:dashboard.title')}</h1>
        <p className="mt-4 text-muted-foreground">{t('app:dashboard.welcome')}</p>
      </div>

      <PlatformInfo />
    </div>
  )
}
