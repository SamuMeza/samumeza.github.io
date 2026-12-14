import { describe, expect, it, vi } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import About from '@/components/sections/About'

vi.mock('next-intl/server', async () => {
  const { default: es } = await import('@/messages/es.json')
  const get = (namespace: string, key: string) =>
    key
      .split('.')
      .reduce<unknown>((acc, part) => (acc as Record<string, unknown>)?.[part], (es as Record<string, unknown>)[namespace])

  return {
    getTranslations: async (namespace: string) => (key: string) => get(namespace, key),
  }
})

describe('About', () => {
  it('renders the section heading', async () => {
    renderWithIntl(await About())

    expect(screen.getByRole('heading', { level: 2, name: 'Sobre mí' })).toBeInTheDocument()
  })

  it('renders the grouped skill chips', async () => {
    renderWithIntl(await About())

    for (const skill of ['React', 'Next.js', 'Tailwind CSS', 'Supabase', 'REST API', 'Vitest']) {
      expect(screen.getByText(skill)).toBeInTheDocument()
    }

    expect(screen.getAllByText('TypeScript').length).toBeGreaterThan(0)
  })

  it('renders the education summary with hours', async () => {
    renderWithIntl(await About())

    expect(screen.getAllByText(/EDteam/i).length).toBeGreaterThan(0)
    expect(screen.getByText('Frontend con JavaScript')).toBeInTheDocument()
    expect(screen.getByText(/46h/)).toBeInTheDocument()
    expect(screen.getByText('Programación desde cero')).toBeInTheDocument()
    expect(screen.getByText(/33h/)).toBeInTheDocument()
  })

  it('renders the language levels', async () => {
    renderWithIntl(await About())

    expect(screen.getByText(/Inglés básico/i)).toBeInTheDocument()
  })
})
