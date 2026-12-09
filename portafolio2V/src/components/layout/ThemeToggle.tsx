'use client'

import { useTranslations } from 'next-intl'
import { Sun, Moon } from 'lucide-react'
import useTheme from '@/hooks/useTheme'

export default function ThemeToggle() {
  const t = useTranslations('themeToggle')
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded p-2 text-on-surface-variant transition-colors duration-100 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      aria-label={theme === 'dark' ? t('light') : t('dark')}
    >
      {theme === 'dark' ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  )
}
