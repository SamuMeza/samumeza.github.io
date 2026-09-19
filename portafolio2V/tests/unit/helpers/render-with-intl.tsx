import React, { ReactElement } from 'react'
import { render, RenderOptions } from '@testing-library/react'
import { NextIntlClientProvider, AbstractIntlMessages } from 'next-intl'
import esMessages from '@/messages/es.json'

interface RenderWithIntlOptions extends Omit<RenderOptions, 'wrapper'> {
  locale?: string
  messages?: AbstractIntlMessages
}

/**
 * Helper para renderizar componentes de React Testing Library envueltos
 * con el proveedor de internacionalización de `next-intl`.
 */
export function renderWithIntl(
  ui: ReactElement,
  {
    locale = 'es',
    messages = esMessages,
    ...renderOptions
  }: RenderWithIntlOptions = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    )
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}
