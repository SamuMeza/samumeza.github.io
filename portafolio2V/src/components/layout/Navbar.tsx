import { getTranslations } from 'next-intl/server'
import ThemeToggle from './ThemeToggle'
import LocaleSwitcher from './LocaleSwitcher'
import MobileNav from './MobileNav'

export default async function Navbar() {
  const t = await getTranslations('nav')

  const links = [
    { href: '#inicio', label: t('home') },
    { href: '#sobre-mi', label: t('about') },
    { href: '#proyectos', label: t('projects') },
    { href: '#contacto', label: t('contact') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-outline-variant bg-background/95 backdrop-blur">
      <nav
        aria-label={t('menu')}
        className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <a href="#inicio" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded bg-primary font-display text-sm font-extrabold text-on-primary">
            SM
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-on-surface">
            SamuMeza
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium text-on-surface transition-colors duration-100 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-200 hover:text-primary hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <LocaleSwitcher />
          </div>

          <MobileNav links={links} menuLabel={t('menu')} />
        </div>
      </nav>
    </header>
  )
}
