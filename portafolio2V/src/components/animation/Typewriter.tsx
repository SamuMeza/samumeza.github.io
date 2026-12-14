'use client'

import { useEffect, useRef } from 'react'

interface TypewriterProps {
  text: string
  className?: string
}

export default function Typewriter({ text, className }: TypewriterProps) {
  const outputRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const output = outputRef.current
    if (!output) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    output.textContent = ''
    let index = 0
    const interval = window.setInterval(() => {
      index += 1
      output.textContent = text.slice(0, index) + (index < text.length ? '▌' : '')
      if (index >= text.length) {
        window.clearInterval(interval)
      }
    }, 60)

    return () => window.clearInterval(interval)
  }, [text])

  return (
    <span className={className}>
      <span ref={outputRef} aria-hidden="true">
        {text}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}
