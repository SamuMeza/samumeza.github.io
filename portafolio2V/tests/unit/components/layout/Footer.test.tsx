import { describe, expect, it, vi } from 'vitest'
import Footer from '@/components/layout/Footer'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'

vi.mock('next-intl/server', () => ({
  getTranslations: async () => (key: string) => {
    const translations: Record<string, string> = {
      madeBy: 'Hecho por Samuel Meza',
      year: '2025',
      studio: 'SamuMeza Studio',
    }
    return translations[key] ?? key
  },
}))

describe('Footer', () => {
  it('renders a contentinfo landmark', async () => {
    renderWithIntl(await Footer())

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the author credit and studio name', async () => {
    renderWithIntl(await Footer())

    expect(screen.getByText('Hecho por Samuel Meza · 2025')).toBeInTheDocument()
    expect(screen.getByText('SamuMeza Studio')).toBeInTheDocument()
  })
})
