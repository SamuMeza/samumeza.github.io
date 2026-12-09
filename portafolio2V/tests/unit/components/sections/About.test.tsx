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

  it('renders the current skills chips', async () => {
    renderWithIntl(await About())

    expect(screen.getByText('HTML5')).toBeInTheDocument()
    expect(screen.getByText('CSS3')).toBeInTheDocument()
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
    expect(screen.getByText('Responsive')).toBeInTheDocument()
    expect(screen.getByText('Git & GitHub')).toBeInTheDocument()
  })
})
