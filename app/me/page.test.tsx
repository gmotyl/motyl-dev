import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

type Session = { user: { name: string; email: string; isSuperAdmin: boolean } }

const { auth, mockUseUnseenCount, mockSignIn, mockSignOut } = vi.hoisted(() => ({
  auth: { current: { data: null as unknown, status: 'unauthenticated' } },
  mockUseUnseenCount: vi.fn(),
  mockSignIn: vi.fn(),
  mockSignOut: vi.fn(),
}))
vi.mock('next-auth/react', () => ({
  useSession: () => auth.current,
  signIn: mockSignIn,
  signOut: mockSignOut,
}))
vi.mock('@/hooks/use-unseen-count', () => ({
  useUnseenCount: (enabled: boolean) => mockUseUnseenCount(enabled),
}))
vi.mock('@/components/header', () => ({ default: () => null }))
vi.mock('@/components/footer', () => ({ default: () => null }))
vi.mock('@/components/tts-voice-settings', () => ({
  default: ({ isSuperAdmin }: { isSuperAdmin?: boolean }) => (
    <div data-testid="voice-settings" data-super-admin={String(!!isSuperAdmin)} />
  ),
}))

import MePage from './page'

const OWNER: Session = { user: { name: 'Ada Lovelace', email: 'ada@example.com', isSuperAdmin: true } }
const READER: Session = { user: { name: 'Bob', email: 'bob@example.com', isSuperAdmin: false } }

function signedInAs(session: Session | null) {
  auth.current = { data: session, status: session ? 'authenticated' : 'unauthenticated' }
}

const sectionNames = () => screen.queryAllByRole('heading', { level: 3 }).map((h) => h.textContent)
const section = (name: string) => screen.getByRole('region', { name })
const hrefs = (name: string) =>
  within(section(name))
    .queryAllByRole('link')
    .map((link) => link.getAttribute('href'))

/** What the browser fires once per page load when the app can be installed. */
function offerInstall() {
  const prompt = vi.fn(async () => {})
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), { prompt })
  act(() => void window.dispatchEvent(event))
  return prompt
}

const scrollIntoView = vi.mocked(window.HTMLElement.prototype.scrollIntoView)

describe('MePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockUseUnseenCount.mockReturnValue(null)
    signedInAs(null)
    window.history.replaceState(null, '', '/me')
  })

  it('owner /me lists Reading, Admin, App and Site in order', () => {
    signedInAs(OWNER)
    render(<MePage />)

    expect(sectionNames()).toEqual(['Reading', 'Admin', 'App', 'Site'])
    expect(hrefs('Reading')).toEqual(['/read-all-news', '/bookmarks', '/visit-all'])
    expect(hrefs('Admin')).toEqual(['/admin/stats', '/trending'])
    expect(hrefs('Site')).toEqual(['/newsletter', '/trending'])
    expect(within(section('Site')).getByText('Newsletter')).toBeVisible()
    expect(within(section('Site')).getByText('Trending')).toBeVisible()
    for (const link of screen.getAllByRole('link')) {
      expect(link.querySelectorAll('svg')).toHaveLength(2) // its icon and the chevron
    }
  })

  it('only Read all news carries the unseen count', () => {
    mockUseUnseenCount.mockReturnValue(12)
    signedInAs(OWNER)
    render(<MePage />)

    expect(screen.getAllByText(', 12 unread')).toHaveLength(1)
    expect(screen.getByRole('link', { name: /^Read all news, 12 unread/ })).toHaveAttribute(
      'href',
      '/read-all-news'
    )
    expect(mockUseUnseenCount).toHaveBeenLastCalledWith(true)
  })

  it('Mark everything as read replaces Mark All as Read with a matching description', () => {
    signedInAs(OWNER)
    render(<MePage />)

    const link = screen.getByRole('link', { name: /Mark everything as read/ })
    expect(within(link).getByText('Mark every article as read')).toBeVisible()
    expect(screen.queryByText(/Mark All as Read/)).not.toBeInTheDocument()
  })

  it('/me carries no reset card', async () => {
    signedInAs(OWNER)
    render(<MePage />)

    const reset = within(section('Admin')).getByRole('link', { name: /Reset weekly votes/ })
    expect(reset).toHaveAttribute('href', '/trending')
    expect(screen.queryByRole('button', { name: /reset/i })).not.toBeInTheDocument()
    // jsdom cannot navigate; the click only has to open nothing.
    reset.addEventListener('click', (event) => event.preventDefault())
    await userEvent.click(reset)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('reader /me has no Admin group and a Site group with About', () => {
    signedInAs(READER)
    render(<MePage />)

    expect(sectionNames()).toEqual(['Reading', 'App', 'Site'])
    expect(hrefs('Reading')).toEqual(['/bookmarks'])
    expect(within(section('App')).getByTestId('voice-settings')).toHaveAttribute(
      'data-super-admin',
      'false'
    )
    expect(hrefs('Site')).toEqual(['/about'])
    expect(mockUseUnseenCount).not.toHaveBeenCalledWith(true)
  })

  it('visitor /me shows the sign-in prompt and no Reading group', async () => {
    render(<MePage />)

    await userEvent.click(screen.getByRole('button', { name: 'Sign in with GitHub' }))
    expect(mockSignIn).toHaveBeenCalledExactlyOnceWith('github')
    expect(sectionNames()).toEqual(['Site'])
    expect(hrefs('Site')).toEqual(['/about'])
    expect(screen.queryByTestId('voice-settings')).not.toBeInTheDocument()
  })

  it('shows no group until the role is known', () => {
    auth.current = { data: undefined, status: 'loading' }
    render(<MePage />)

    expect(sectionNames()).toEqual([])
    expect(screen.queryByRole('button', { name: 'Sign in with GitHub' })).not.toBeInTheDocument()
    expect(mockUseUnseenCount).not.toHaveBeenCalledWith(true)
  })

  describe('voice anchor', () => {
    it('the voice settings sit under the voice anchor', () => {
      signedInAs(OWNER)
      render(<MePage />)

      const anchor = document.getElementById('voice')
      expect(section('App')).toContainElement(anchor)
      expect(anchor).toContainElement(screen.getByTestId('voice-settings'))
      expect(screen.getByTestId('voice-settings')).toHaveAttribute('data-super-admin', 'true')
      // The card itself, not a link from the page to itself.
      expect(hrefs('App')).toEqual([])
      // Clears the 4rem sticky header.
      expect(anchor).toHaveClass('scroll-mt-20')
    })

    it('scrolls to the card once the session has loaded when the address asks for it', () => {
      window.history.replaceState(null, '', '/me#voice')
      auth.current = { data: undefined, status: 'loading' }
      const { rerender } = render(<MePage />)
      expect(scrollIntoView).not.toHaveBeenCalled()

      signedInAs(READER)
      rerender(<MePage />)
      rerender(<MePage />)

      expect(scrollIntoView).toHaveBeenCalledTimes(1)
      expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById('voice'))
    })

    it('does not scroll without the voice hash', () => {
      signedInAs(READER)
      render(<MePage />)
      expect(scrollIntoView).not.toHaveBeenCalled()
    })
  })

  // Each use consumes the offer, so no test leaves one behind.
  it('offers Install app in App, to visitors too', async () => {
    const readerPrompt = offerInstall()
    signedInAs(READER)
    const { unmount } = render(<MePage />)
    expect(sectionNames()).toEqual(['Reading', 'App', 'Site'])
    await userEvent.click(within(section('App')).getByRole('button', { name: /^Install app/ }))
    expect(readerPrompt).toHaveBeenCalledTimes(1)
    unmount()

    const visitorPrompt = offerInstall()
    signedInAs(null)
    render(<MePage />)
    expect(sectionNames()).toEqual(['App', 'Site'])
    await userEvent.click(within(section('App')).getByRole('button', { name: /^Install app/ }))
    expect(visitorPrompt).toHaveBeenCalledTimes(1)
    expect(sectionNames()).toEqual(['Site'])
  })
})
