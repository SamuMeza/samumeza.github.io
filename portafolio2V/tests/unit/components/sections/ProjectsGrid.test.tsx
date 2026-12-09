import { describe, expect, it } from 'vitest'
import { renderWithIntl } from '../../helpers/render-with-intl'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ProjectsGrid from '@/components/sections/ProjectsGrid'
import { projects } from '@/lib/projects'

describe('ProjectsGrid', () => {
  it('renders every project by default', () => {
    renderWithIntl(<ProjectsGrid projects={projects} />)

    expect(screen.getByRole('heading', { name: 'Lava-Dora' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cal-cu-la-dora' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'To-do list' })).toBeInTheDocument()
  })

  it('filters projects by landing page category', async () => {
    const user = userEvent.setup()
    renderWithIntl(<ProjectsGrid projects={projects} />)

    await user.click(screen.getByRole('button', { name: 'Landing Page' }))

    expect(screen.getByRole('heading', { name: 'Lava-Dora' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Cal-cu-la-dora' })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'To-do list' })).not.toBeInTheDocument()
  })

  it('filters projects by web app category', async () => {
    const user = userEvent.setup()
    renderWithIntl(<ProjectsGrid projects={projects} />)

    await user.click(screen.getByRole('button', { name: 'App Web' }))

    expect(screen.queryByRole('heading', { name: 'Lava-Dora' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cal-cu-la-dora' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'To-do list' })).toBeInTheDocument()
  })

  it('links each project to its live demo and repository', () => {
    renderWithIntl(<ProjectsGrid projects={projects} />)

    expect(screen.getByRole('link', { name: /Ver proyecto.*Lava-Dora/i })).toHaveAttribute(
      'href',
      'https://lava-dora.netlify.app/'
    )
    expect(screen.getByRole('link', { name: /Ver repositorio: Lava-Dora/i })).toHaveAttribute(
      'href',
      'https://github.com/SamuMeza/landing-page-lavadora'
    )
  })
})
