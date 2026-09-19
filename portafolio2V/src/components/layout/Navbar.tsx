import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import ThemeToggle from './ThemeToggle'
import LocaleSwitcher from './LocaleSwitcher'

export default async function Navbar() {
  const t = await getTranslations('nav')

  return (
    <nav className="flex items-center justify-between px-6 py-4">
      <Link href="/" className="text-lg font-bold text-primary">
        SM
      </Link>

      <ul className="flex items-center gap-6">
        <li>
          <Link
            href="/"
            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
          >
            {t('home')}
          </Link>
        </li>
        <li>
          <Link
            href="/projects"
            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
          >
            {t('projects')}
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
          >
            {t('contact')}
          </Link>
        </li>
      </ul>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        <LocaleSwitcher />
      </div>
    </nav>
  )
}
