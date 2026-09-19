import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithIntl } from '../../helpers/render-with-intl'
import LocaleSwitcher from '@/components/layout/LocaleSwitcher'

const mockReplace = vi.fn()

vi.mock('@/i18n/routing', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: mockReplace,
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/es',
}))

describe('LocaleSwitcher', () => {
  beforeEach(() => {
    mockReplace.mockClear()
  })

  it('renders a button with accessible label', () => {
    renderWithIntl(<LocaleSwitcher />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-label')
  })

  it('shows the current locale abbreviation', () => {
    renderWithIntl(<LocaleSwitcher />, { locale: 'es' })

    expect(screen.getByText('es')).toBeInTheDocument()
  })

  it('calls router.replace with "/" and next locale on click', async () => {
    const user = userEvent.setup()
    renderWithIntl(<LocaleSwitcher />, { locale: 'es' })

    const button = screen.getByRole('button')
    await user.click(button)

    expect(mockReplace).toHaveBeenCalledWith('/', { locale: 'en' })
  })
})