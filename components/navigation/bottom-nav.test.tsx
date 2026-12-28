import { readFileSync } from 'node:fs'
import { beforeEach, describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'

const mockPathname = vi.fn()
const mockUseSession = vi.fn()
const mockUseUnseenCount = vi.fn()
vi.mock('next/navigation', () => ({ usePathname: () => mockPathname() }))
vi.mock('next-auth/react', () => ({ useSession: () => mockUseSession() }))
vi.mock('@/hooks/use-unseen-count', () => ({
  useUnseenCount: (enabled: boolean) => mockUseUnseenCount(enabled),
}))

import Footer from '@/components/footer'
import { BottomNav } from './bottom-nav'

type Role = 'visitor' | 'reader' | 'owner'

function renderBar(role: Role, pathname = '/') {
  mockPathname.mockReturnValue(pathname)
  mockUseSession.mockReturnValue(
    role === 'visitor'
      ? { data: null, status: 'unauthenticated' }
      : { data: { user: { isSuperAdmin: role === 'owner' } }, status: 'authenticated' }
  )
  return render(<BottomNav />)
}

const bar = () => screen.getByRole('navigation')
const tabs = () =>
  within(bar())
    .getAllByRole('link')
    .map((link) => [link.textContent, link.getAttribute('href')])
const readTab = () => screen.getByRole('link', { name: /^Read/ })
const currentTabs = () =>
  within(bar())
    .getAllByRole('link')
    .filter((link) => link.hasAttribute('aria-current'))
    .map((link) => link.textContent)
const indicator = () => bar().querySelector(':scope > div')

beforeEach(() => {
  vi.clearAllMocks()
  mockPathname.mockReturnValue('/')
  mockUseSession.mockReturnValue({ data: null, status: 'unauthenticated' })
  mockUseUnseenCount.mockReturnValue(null)
})

// NOTE ON SCOPE: these assert the *markup*, not a hydration mismatch. React's
// hydration check compares `domElement.getAttribute("style")` byte-for-byte
// against its own serialization of the style prop, and jsdom — like Chrome and
// Firefox — hands back that attribute verbatim, so the mismatch cannot be
// provoked here. What is testable, and what actually regressed, is that the
// safe-area padding is a class rather than an inline style: with no style
// attribute in the server HTML there is nothing for React to diff.
describe('BottomNav — safe-area padding stays out of the inline style', () => {
  it('carries the safe-area padding as a utility class with a 0px fallback', () => {
    render(<BottomNav />)

    expect(bar()).toHaveClass('pb-[env(safe-area-inset-bottom,0px)]')
  })

  it('emits no inline style attribute on the nav in the server HTML', () => {
    const html = renderToStaticMarkup(<BottomNav />)

    const navTag = html.slice(0, html.indexOf('>') + 1)
    expect(navTag).toContain('<nav')
    expect(navTag).not.toContain('style=')
    expect(html).not.toContain('padding-bottom')
  })
})

describe('BottomNav — tabs by role', () => {
  it('owner bottom bar is Home, News, Read, Blog, Me', () => {
    renderBar('owner')

    expect(tabs()).toEqual([
      ['Home', '/'],
      ['News', '/news?unseen=true'],
      ['Read', '/read-all-news'],
      ['Blog', '/articles'],
      ['Me', '/me'],
    ])
    // Every tab has its own icon.
    expect(bar().querySelectorAll('a svg')).toHaveLength(5)
  })

  it('Read is the primary tab, links to Read all news and shows the unseen count', () => {
    mockUseUnseenCount.mockReturnValue(12)
    renderBar('owner')

    expect(mockUseUnseenCount).toHaveBeenLastCalledWith(true)
    expect(readTab()).toHaveAttribute('href', '/read-all-news')
    expect(readTab()).toHaveAccessibleName('Read, 12 unread')
    expect(within(readTab()).getByText('12')).toBeVisible()

    // Raised above the bar and filled; the only tab that is.
    const raised = bar().querySelectorAll('[data-raised]')
    expect(raised).toHaveLength(1)
    expect(readTab()).toContainElement(raised[0] as HTMLElement)
    expect(raised[0]).toHaveClass('bg-primary', '-mt-6', 'rounded-full')
  })

  it.each([0, null])('Read has no number at zero or unknown and stays a link (%s)', (count) => {
    mockUseUnseenCount.mockReturnValue(count)
    renderBar('owner')

    expect(readTab()).toHaveAccessibleName('Read')
    expect(readTab()).toHaveAttribute('href', '/read-all-news')
  })

  it.each(['visitor', 'reader'] as const)(
    'visitor and reader bottom bar is Home, Newsletter, Blog, Me (%s)',
    (role) => {
      renderBar(role)

      expect(tabs()).toEqual([
        ['Home', '/'],
        ['Newsletter', '/newsletter'],
        ['Blog', '/articles'],
        ['Me', '/me'],
      ])
      expect(bar().querySelectorAll('a svg')).toHaveLength(4)
      expect(mockUseUnseenCount).toHaveBeenLastCalledWith(false)
    }
  )

  it('shows the visitor tabs while the session loads', () => {
    mockUseSession.mockReturnValue({ data: undefined, status: 'loading' })
    render(<BottomNav />)

    expect(tabs().map(([label]) => label)).toEqual(['Home', 'Newsletter', 'Blog', 'Me'])
  })
})

describe('BottomNav — where it shows', () => {
  it('the bar is hidden from lg up, not from sm', () => {
    renderBar('visitor')

    expect(bar()).toHaveClass('flex', 'lg:hidden')
    expect(bar()).not.toHaveClass('sm:hidden')
  })

  it('page and footer clearance for the bar ends where the bar does', () => {
    const css = readFileSync('app/globals.css', 'utf8')
    expect(css).toMatch(/@media \(max-width: 1023px\) \{\s*main \{\s*padding-bottom:/)
    expect(css).not.toContain('639px')

    // The footer is the last thing on the page, so it is what the bar covers.
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveClass('pb-[5.5rem]', 'lg:pb-8')
  })
})

describe('BottomNav — the raised Read tab and the reader bar', () => {
  /** Tailwind spacing step of the one class matching `pattern`, in px. */
  const step = (element: Element, pattern: RegExp) => {
    const values = [...element.classList].flatMap((name) => pattern.exec(name)?.[1] ?? [])
    expect(values).toHaveLength(1)
    return Number(values[0]) * 4
  }

  it('the reader bar offset clears the circle, its ring and the count badge', () => {
    mockUseUnseenCount.mockReturnValue(128)
    renderBar('owner')
    const circle = bar().querySelector('[data-raised]')!
    const label = within(readTab()).getByText('Read')
    const badge = within(readTab()).getByText('128')
    expect(label).toHaveClass('text-xs')
    expect(bar()).toHaveClass('border-t')

    // jsdom has no layout, so this repeats the flex arithmetic: the column
    // (circle less its negative margin, plus the label) is centred in the bar
    // under its 1px border. text-xs has a 16px line.
    const navHeight = step(bar(), /^h-(\d+)$/)
    const lift = step(circle, /^-mt-(\d+)$/)
    const column = step(circle, /^h-(\d+)$/) - lift + step(label, /^mt-(\d+)$/) + 16
    const circleTop = 1 + (navHeight - 1 - column) / 2 - lift
    const ring = step(circle, /^ring-(\d+)$/) / 4
    const aboveCircle = Math.max(ring, step(badge, /^-top-([\d.]+)$/))
    const reach = navHeight - circleTop + aboveCircle

    const css = readFileSync('app/globals.css', 'utf8')
    const offset = /--reader-bar-offset: ([\d.]+)rem;/.exec(css)
    expect(offset).not.toBeNull()
    const gap = Number(offset![1]) * 16 - reach
    // Clear of the tab, and not floating far above it.
    expect(gap).toBeGreaterThanOrEqual(4)
    expect(gap).toBeLessThanOrEqual(12)
  })
})

describe('BottomNav — active tab', () => {
  it.each([
    // Third of four tabs -> 50% + 12.5%.
    ['visitor', '/articles', 'Blog', '62.5%'],
    ['visitor', '/newsletter/2026-w01', 'Newsletter', '37.5%'],
    // Five tabs: the centre is 50%, neighbours are 20% apart.
    ['owner', '/', 'Home', '10%'],
    ['owner', '/news/some-item', 'News', '30%'],
    ['owner', '/articles/some-post', 'Blog', '70%'],
    ['owner', '/me', 'Me', '90%'],
  ] as const)('%s at %s: %s is current and the indicator sits at %s', (role, path, label, left) => {
    renderBar(role, path)

    expect(currentTabs()).toEqual([label])
    expect(indicator()).toHaveStyle({ left: `calc(${left} - 16px)` })
  })

  it('the active indicator skips the Read tab', () => {
    renderBar('owner', '/read-all-news')

    expect(indicator()).toBeNull()
    expect(currentTabs()).toEqual([])
    for (const link of within(bar()).getAllByRole('link')) {
      expect(link).not.toHaveClass('text-primary')
    }
  })

  it('the owner News tab is not active on /newsletter', () => {
    renderBar('owner', '/newsletter')

    expect(indicator()).toBeNull()
    expect(currentTabs()).toEqual([])
  })
})
