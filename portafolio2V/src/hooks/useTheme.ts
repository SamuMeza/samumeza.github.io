'use client'

import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'dark' || stored === 'light') return stored
  return null
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.remove('dark', 'light')
  root.classList.add(theme)
}

function subscribe(callback: () => void) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', callback)
  return () => {
    window.matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', callback)
  }
}

function getSnapshot() {
  return getStoredTheme() ?? getSystemTheme()
}

function getServerSnapshot() {
  return 'dark' as Theme
}

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem(STORAGE_KEY, next)
    applyTheme(next)
    window.dispatchEvent(new Event('storage'))
  }, [theme])

  return { theme, toggleTheme }
}
