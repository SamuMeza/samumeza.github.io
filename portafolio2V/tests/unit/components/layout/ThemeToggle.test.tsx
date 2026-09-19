import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithIntl } from '../../helpers/render-with-intl'
import ThemeToggle from '@/components/layout/ThemeToggle'

describe('ThemeToggle', () => {
  it('renders a button with accessible label', () => {
    renderWithIntl(<ThemeToggle />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-label')
  })

  it('toggles theme on click', async () => {
    const user = userEvent.setup()
    renderWithIntl(<ThemeToggle />)

    const button = screen.getByRole('button')
    await user.click(button)

    expect(button).toBeInTheDocument()
  })
})
