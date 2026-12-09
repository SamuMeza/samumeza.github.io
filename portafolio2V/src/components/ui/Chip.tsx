import type { HTMLAttributes, ReactNode } from 'react'

type ChipVariant = 'outline' | 'badge' | 'active'

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: ChipVariant
  children: ReactNode
}

const baseStyles = 'inline-flex items-center gap-1.5 whitespace-nowrap'

const variantStyles: Record<ChipVariant, string> = {
  outline:
    'rounded border border-outline-variant bg-surface-container-lowest px-3 py-1 font-mono text-xs font-medium text-on-surface-variant',
  badge:
    'rounded-full bg-surface-variant px-3 py-1 text-xs font-semibold text-primary',
  active: 'rounded bg-secondary px-3 py-1 text-xs font-semibold text-on-secondary',
}

export default function Chip({ variant = 'outline', children, className = '', ...props }: ChipProps) {
  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </span>
  )
}
