'use client'

import { useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/i18n/routing'
import { Globe } from 'lucide-react'
import useLocale from '@/hooks/useLocale'

export default function LocaleSwitcher() {
  const t = useTranslations('localeSwitcher')
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()

  const nextLocale = locale === 'es' ? 'en' : 'es'

  function handleToggle() {
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-1.5 rounded-md p-2 text-foreground/60 transition-colors hover:text-foreground"
      aria-label={t('label')}
    >
      <Globe className="h-5 w-5" />
      <span className="text-xs font-semibold uppercase">{locale}</span>
    </button>
  )
}
