import { describe, expect, it, vi } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import Navbar from '@/components/layout/Navbar'

vi.mock('@/i18n/routing', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/es',
  Link: ({ children, href, ...props }: React.ComponentProps<'a'> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

vi.mock('next-intl/server', () => ({
  getTranslations: async () => (key: string) => {
    const translations: Record<string, string> = {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      contact: 'Contacto',
      menu: 'Menú de navegación',
    }
    return translations[key] ?? key
  },
}))

describe('Navbar', () => {
  it('renders a navigation landmark', async () => {
    renderWithIntl(await Navbar())

    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('renders translated navigation links', async () => {
    renderWithIntl(await Navbar())

    expect(screen.getByText('Inicio')).toBeInTheDocument()
    expect(screen.getByText('Sobre mí')).toBeInTheDocument()
    expect(screen.getByText('Proyectos')).toBeInTheDocument()
    expect(screen.getAllByText('Contacto').length).toBeGreaterThan(0)
  })

  it('contains ThemeToggle and LocaleSwitcher buttons', async () => {
    renderWithIntl(await Navbar())

    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThanOrEqual(2)
  })

  it('renders the mobile menu toggle collapsed by default', async () => {
    renderWithIntl(await Navbar())

    const toggle = screen.getByRole('button', { name: 'Menú de navegación' })

    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-nav-panel')
  })
})
