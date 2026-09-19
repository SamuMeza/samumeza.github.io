'use client'

import { useTranslations } from 'next-intl'
import { Sun, Moon } from 'lucide-react'
import useTheme from '@/hooks/useTheme'

export default function ThemeToggle() {
  const t = useTranslations('themeToggle')
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="rounded-md p-2 text-foreground/60 transition-colors hover:text-foreground"
      aria-label={theme === 'dark' ? t('light') : t('dark')}
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}
