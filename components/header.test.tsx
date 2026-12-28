import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'

const mockUseSession = vi.fn()
const mockPathname = vi.fn()
const mockUseUnseenCount = vi.fn()
vi.mock('next-auth/react', () => ({ useSession: () => mockUseSession(), signIn: vi.fn() }))
vi.mock('next/navigation', () => ({ usePathname: () => mockPathname() }))
vi.mock('@/hooks/use-unseen-count', () => ({
  useUnseenCount: (enabled: boolean) => mockUseUnseenCount(enabled),
}))
vi.mock('@/components/user-menu', () => ({
  UserMenu: ({ user }: { user: { name?: string } }) => <button>{`Avatar of ${user.name}`}</button>,
}))

import Header from './header'

const ROLES = ['visitor', 'reader', 'owner'] as const
type Role = (typeof ROLES)[number]

function renderHeader(role: Role) {
  mockUseSession.mockReturnValue(
    role === 'visitor'
      ? { data: null, status: 'unauthenticated' }
      : { data: { user: { name: 'Ada', isSuperAdmin: role === 'owner' } }, status: 'authenticated' }
  )
  return render(<Header />)
}

const linkRow = () => screen.getByRole('navigation', { name: 'Main navigation' })
const labels = (elements: HTMLElement[]) => elements.map((element) => element.textContent)
const readButton = () => screen.getByRole('link', { name: /^Read all news/ })
/** Every link and button of the header, in document order. */
const controls = () =>
  Array.from(screen.getByRole('banner').querySelectorAll<HTMLElement>('a, button'))

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockPathname.mockReturnValue('/')
    mockUseUnseenCount.mockReturnValue(null)
  })

  it('owner header shows Newsletter, Blog, News, Trending and Read all news in order', () => {
    renderHeader('owner')

    expect(labels(controls())).toEqual([
      'motyl.dev',
      'Newsletter',
      'Blog',
      'News',
      'Trending',
      'Read all news',
      'Avatar of Ada',
    ])
    expect(readButton()).toHaveAttribute('href', '/read-all-news')
    expect(readButton()).toHaveClass('bg-primary')
  })

  it('owner header has no Home, About or Support', () => {
    renderHeader('owner')
    for (const name of [/^Home$/, /^About$/, /Support/]) {
      expect(screen.queryByRole('link', { name })).not.toBeInTheDocument()
    }
  })

  it('Read all news shows the unseen count when known', () => {
    mockUseUnseenCount.mockReturnValue(12)
    renderHeader('owner')

    expect(mockUseUnseenCount).toHaveBeenLastCalledWith(true)
    expect(within(readButton()).getByText('12')).toBeVisible()
    expect(readButton()).toHaveAccessibleName('Read all news, 12 unread')
  })

  it.each([0, null])('Read all news has no number at zero or unknown and stays a link (%s)', (count) => {
    mockUseUnseenCount.mockReturnValue(count)
    renderHeader('owner')

    expect(readButton()).toHaveAccessibleName('Read all news')
    expect(readButton()).toHaveTextContent(/^Read all news$/)
    expect(readButton()).toHaveAttribute('href', '/read-all-news')
  })

  it('visitor header shows Newsletter, Blog, About, Support and Sign in', () => {
    renderHeader('visitor')

    expect(labels(controls())).toEqual([
      'motyl.dev',
      'Newsletter',
      'Blog',
      'About',
      'Support',
      'Sign in',
    ])
    expect(mockUseUnseenCount).not.toHaveBeenCalledWith(true)
  })

  it('reader header shows the avatar instead of Sign in', () => {
    renderHeader('reader')

    expect(labels(controls())).toEqual([
      'motyl.dev',
      'Newsletter',
      'Blog',
      'About',
      'Support',
      'Avatar of Ada',
    ])
    expect(mockUseUnseenCount).not.toHaveBeenCalledWith(true)
  })

  it.each(ROLES)('no hamburger at any role (%s)', (role) => {
    const { container } = renderHeader(role)

    expect(screen.queryByRole('button', { name: /open menu|close menu/i })).not.toBeInTheDocument()
    expect(container.querySelector('#mobile-menu')).toBeNull()
    expect(screen.getAllByRole('navigation')).toHaveLength(1)
  })

  it('leaves the links and the Read button to the bottom bar below lg', () => {
    renderHeader('owner')
    expect(linkRow()).toHaveClass('hidden', 'lg:flex')
    expect(readButton()).toHaveClass('hidden', 'lg:inline-flex')
    expect(readButton()).not.toHaveClass('inline-flex')
  })

  it('keeps Support reachable at every width', () => {
    renderHeader('visitor')
    const support = screen.getByRole('link', { name: 'Support on Buy Me a Coffee' })
    expect(support).toHaveClass('inline-flex')
    expect(support).not.toHaveClass('hidden')
  })

  it('shows only public links and no auth control while the session loads', () => {
    mockUseSession.mockReturnValue({ data: undefined, status: 'loading' })
    render(<Header />)

    expect(labels(within(linkRow()).getAllByRole('link'))).toEqual(['Newsletter', 'Blog', 'About'])
    expect(screen.queryByRole('link', { name: /^Read all news/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(mockUseUnseenCount).not.toHaveBeenCalledWith(true)
  })

  it.each([
    ['/news/some-article', 'News'],
    ['/newsletter/issue-1', 'Newsletter'],
    ['/articles', 'Blog'],
  ])('marks only the current section at %s', (pathname, label) => {
    mockPathname.mockReturnValue(pathname)
    renderHeader('owner')

    const current = within(linkRow())
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'page')
    expect(labels(current)).toEqual([label])
  })
})
