import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Reveal from '@/components/animation/Reveal'

describe('Reveal', () => {
  it('renders its children', () => {
    render(
      <Reveal>
        <p>Contenido animado</p>
      </Reveal>
    )

    expect(screen.getByText('Contenido animado')).toBeInTheDocument()
  })
})
