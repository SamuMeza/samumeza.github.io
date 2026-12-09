import { renderHook } from '@testing-library/react'
import useLocaleHook from '@/hooks/useLocale'

vi.mock('next-intl', () => ({
  useLocale: vi.fn(),
}))

import { useLocale } from 'next-intl'
const mockedUseLocale = vi.mocked(useLocale)

describe('useLocale', () => {
  it('returns the current locale from next-intl', () => {
    mockedUseLocale.mockReturnValue('es')
    const { result } = renderHook(() => useLocaleHook())
    expect(result.current).toBe('es')
  })

  it('returns "en" when locale is English', () => {
    mockedUseLocale.mockReturnValue('en')
    const { result } = renderHook(() => useLocaleHook())
    expect(result.current).toBe('en')
  })
})
