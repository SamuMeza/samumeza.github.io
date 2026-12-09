import { describe, expect, it, vi } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import SecondaryRepos from '@/components/sections/SecondaryRepos'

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

describe('SecondaryRepos', () => {
  it('renders a compact card for each secondary repository', async () => {
    renderWithIntl(await SecondaryRepos())

    expect(screen.getByRole('heading', { name: 'delegaProject' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'DictionaryJS' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'BatApp-API' })).toBeInTheDocument()
  })

  it('links each card only to its GitHub repository', async () => {
    renderWithIntl(await SecondaryRepos())

    expect(screen.getByRole('link', { name: /Repo en GitHub: delegaProject/i })).toHaveAttribute(
      'href',
      'https://github.com/SamuMeza/delegaProject'
    )
    expect(screen.getByRole('link', { name: /Repo en GitHub: DictionaryJS/i })).toHaveAttribute(
      'href',
      'https://github.com/SamuMeza/DictionaryJS'
    )
    expect(screen.getByRole('link', { name: /Repo en GitHub: BatApp-API/i })).toHaveAttribute(
      'href',
      'https://github.com/SamuMeza/BatApp-API'
    )
  })

  it('does not include the books project', async () => {
    renderWithIntl(await SecondaryRepos())

    expect(screen.queryByText(/libros/i)).not.toBeInTheDocument()
  })
})
