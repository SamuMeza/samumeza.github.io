import { describe, expect, it, vi } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import Hero from '@/components/sections/Hero'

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

describe('Hero', () => {
  it('renders the main heading with the name', async () => {
    renderWithIntl(await Hero())

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Samuel Meza')
  })

  it('renders the projects call to action pointing to the projects section', async () => {
    renderWithIntl(await Hero())

    expect(screen.getByRole('link', { name: /Explorar proyectos/i })).toHaveAttribute('href', '#proyectos')
  })

  it('renders the about call to action pointing to the about section', async () => {
    renderWithIntl(await Hero())

    expect(screen.getByRole('link', { name: /Sobre mí/i })).toHaveAttribute('href', '#sobre-mi')
  })

  it('renders the CV download call to action', async () => {
    renderWithIntl(await Hero())

    const cvLink = screen.getByRole('link', { name: /Descargar CV/i })

    expect(cvLink).toHaveAttribute('href', '/CV_SamuelMeza.pdf')
    expect(cvLink).toHaveAttribute('download', 'CV_SamuelMeza.pdf')
    expect(cvLink).toHaveAttribute('type', 'application/pdf')
  })
})
