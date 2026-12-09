import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
      {children}
    </p>
  )
}
