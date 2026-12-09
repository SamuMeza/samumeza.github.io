import { describe, expect, it, vi } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import Contact from '@/components/sections/Contact'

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

describe('Contact', () => {
  it('renders the section heading', async () => {
    renderWithIntl(await Contact())

    expect(
      screen.getByRole('heading', { level: 2, name: /Conversamos sobre tu próximo proyecto/i })
    ).toBeInTheDocument()
  })

  it('renders a mailto link with the personal email', async () => {
    renderWithIntl(await Contact())

    expect(screen.getByRole('link', { name: /samu12meza@gmail.com/i })).toHaveAttribute(
      'href',
      'mailto:samu12meza@gmail.com'
    )
  })
})
