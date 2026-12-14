'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { Menu, X } from 'lucide-react'

interface MobileNavLink {
  href: string
  label: string
}

interface MobileNavProps {
  links: MobileNavLink[]
  menuLabel: string
}

export default function MobileNav({ links, menuLabel }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = 'mobile-nav-panel'

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      buttonRef.current?.focus()
    }
  }

  return (
    <div className="md:hidden" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="grid size-9 place-items-center rounded-lg border border-outline-variant text-on-surface transition-colors duration-100 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full z-50 border-b border-outline-variant bg-background shadow-lg"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-4 py-2 sm:px-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-outline-variant py-3 text-sm font-medium text-on-surface transition-colors duration-100 last:border-b-0 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
