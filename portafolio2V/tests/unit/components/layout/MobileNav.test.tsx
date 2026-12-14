import { describe, expect, it } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MobileNav from '@/components/layout/MobileNav'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#contacto', label: 'Contacto' },
]

describe('MobileNav', () => {
  it('starts collapsed and shows the links when opened', async () => {
    const user = userEvent.setup()
    renderWithIntl(<MobileNav links={links} menuLabel="Menú de navegación" />)

    const toggle = screen.getByRole('button', { name: 'Menú de navegación' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Inicio' })).not.toBeInTheDocument()

    await user.click(toggle)

    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '#inicio')
  })

  it('closes the panel after choosing a link', async () => {
    const user = userEvent.setup()
    renderWithIntl(<MobileNav links={links} menuLabel="Menú de navegación" />)

    await user.click(screen.getByRole('button', { name: 'Menú de navegación' }))
    await user.click(screen.getByRole('link', { name: 'Proyectos' }))

    expect(screen.queryByRole('link', { name: 'Proyectos' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Menú de navegación' })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
  })

  it('closes the panel with the Escape key', async () => {
    const user = userEvent.setup()
    renderWithIntl(<MobileNav links={links} menuLabel="Menú de navegación" />)

    await user.click(screen.getByRole('button', { name: 'Menú de navegación' }))
    await user.keyboard('{Escape}')

    expect(screen.queryByRole('link', { name: 'Inicio' })).not.toBeInTheDocument()
  })
})
