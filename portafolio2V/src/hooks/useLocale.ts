'use client'

import { usePathname } from '@/i18n/routing'

export default function useLocale() {
  const pathname = usePathname()
  const locale = pathname.startsWith('/en') ? 'en' : 'es'
  return locale
}
