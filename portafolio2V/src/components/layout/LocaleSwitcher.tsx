'use client'

import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from '@/i18n/routing'
import { Globe } from 'lucide-react'

export default function LocaleSwitcher() {
  const t = useTranslations('localeSwitcher')
  const router = useRouter()
  const locale = useLocale()

  const nextLocale = locale === 'es' ? 'en' : 'es'

  function handleToggle() {
    router.replace('/', { locale: nextLocale })
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="flex items-center gap-1.5 rounded p-2 text-on-surface-variant transition-colors duration-100 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      aria-label={t('label')}
    >
      <Globe className="size-5" aria-hidden="true" />
      <span className="hidden text-xs font-semibold uppercase sm:inline">{locale}</span>
    </button>
  )
}
