import { describe, expect, it, vi } from 'vitest'
import Footer from '@/components/layout/Footer'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'

vi.mock('next-intl/server', () => ({
  getTranslations: async () => (key: string) => {
    const translations: Record<string, string> = {
      copyright: '© 2026 Samuel Meza. Todos los derechos reservados.',
    }
    return translations[key] ?? key
  },
}))

describe('Footer', () => {
  it('renders a contentinfo landmark', async () => {
    renderWithIntl(await Footer())

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders translated copyright text', async () => {
    renderWithIntl(await Footer())

    expect(
      screen.getByText('© 2026 Samuel Meza. Todos los derechos reservados.')
    ).toBeInTheDocument()
  })
})
