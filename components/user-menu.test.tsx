import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const mockSignOut = vi.fn()
const mockUseUnseenCount = vi.fn()
vi.mock('next-auth/react', () => ({ signOut: (options: unknown) => mockSignOut(options) }))
vi.mock('@/hooks/use-unseen-count', () => ({
  useUnseenCount: (enabled: boolean) => mockUseUnseenCount(enabled),
}))

import { UserMenu } from './user-menu'

const OWNER = { name: 'Ada Lovelace', email: 'ada@example.com', isSuperAdmin: true }
const READER = { name: 'Bob', email: 'bob@example.com', isSuperAdmin: false }

const READER_ITEMS = ['Bookmarks', 'Voice', 'Sign out']

/** What the browser fires once per page load when the app can be installed. */
function offerInstall(outcome: 'accepted' | 'dismissed' = 'accepted') {
  const prompt = vi.fn(async () => {})
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    prompt,
    userChoice: Promise.resolve({ outcome, platform: 'web' }),
  })
  act(() => void window.dispatchEvent(event))
  return prompt
}

async function openMenu(user: typeof OWNER) {
  const actor = userEvent.setup()
  render(<UserMenu user={user} />)
  await actor.click(screen.getByRole('button', { name: 'Account menu' }))
  return { actor, menu: await screen.findByRole('menu') }
}

const itemLabels = (container: HTMLElement) =>
  within(container)
    .getAllByRole('menuitem')
    .map((item) => item.textContent)

describe('UserMenu', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockUseUnseenCount.mockReturnValue(null)
  })

  it('owner menu lists Reading, Admin, App and Sign out in order', async () => {
    const { menu } = await openMenu(OWNER)

    const groups = within(menu).getAllByRole('group')
    expect(groups.map((group) => group.getAttribute('aria-labelledby'))).not.toContain(null)
    expect(
      ['Reading', 'Admin', 'App'].map((name) => groups.indexOf(within(menu).getByRole('group', { name })))
    ).toEqual([0, 1, 2])
    expect(itemLabels(groups[0])).toEqual(['Read all news', 'Bookmarks', 'Mark everything as read'])
    expect(itemLabels(groups[1])).toEqual(['Pattern stats', 'Reset weekly votes'])
    expect(itemLabels(groups[2])).toEqual(['Voice'])
    expect(itemLabels(menu).at(-1)).toBe('Sign out')
    expect(itemLabels(menu)).toHaveLength(7)
  })

  it('Read all news carries the unseen count and Bookmarks carries none', async () => {
    mockUseUnseenCount.mockReturnValue(12)
    const { menu } = await openMenu(OWNER)

    const read = within(menu).getByRole('menuitem', { name: 'Read all news, 12 unread' })
    expect(within(read).getByText('12')).toBeVisible()
    expect(read).toHaveAttribute('href', '/read-all-news')
    expect(within(menu).getByRole('menuitem', { name: 'Bookmarks' })).toHaveTextContent(/^Bookmarks$/)
    expect(mockUseUnseenCount).toHaveBeenLastCalledWith(true)
  })

  it('reader menu has no Admin group', async () => {
    const { menu } = await openMenu(READER)

    expect(itemLabels(menu)).toEqual(READER_ITEMS)
    expect(within(menu).queryByText('Admin')).not.toBeInTheDocument()
    expect(mockUseUnseenCount).not.toHaveBeenCalledWith(true)
  })

  it('Reset weekly votes links to Trending without opening a dialog', async () => {
    const { actor, menu } = await openMenu(OWNER)

    const reset = within(menu).getByRole('menuitem', { name: 'Reset weekly votes' })
    expect(reset.tagName).toBe('A')
    expect(reset).toHaveAttribute('href', '/trending')
    // jsdom cannot navigate; the click only has to open nothing.
    reset.addEventListener('click', (event) => event.preventDefault())
    await actor.click(reset)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  })

  it('Voice links to the voice settings', async () => {
    const { menu } = await openMenu(READER)
    const voice = within(menu).getByRole('menuitem', { name: 'Voice' })
    expect(voice.tagName).toBe('A')
    expect(voice).toHaveAttribute('href', '/me#voice')
  })

  it('Sign out signs out to the home page', async () => {
    const { actor, menu } = await openMenu(READER)
    await actor.click(within(menu).getByRole('menuitem', { name: 'Sign out' }))
    expect(mockSignOut).toHaveBeenCalledExactlyOnceWith({ callbackUrl: '/' })
  })

  it.each(['accepted', 'dismissed'] as const)(
    'offers Install app after Voice, even when the browser offered before the menu mounted (%s)',
    async (outcome) => {
      const prompt = offerInstall(outcome)
      const { actor, menu } = await openMenu(READER)
      expect(itemLabels(menu)).toEqual(['Bookmarks', 'Voice', 'Install app', 'Sign out'])

      await actor.click(within(menu).getByRole('menuitem', { name: 'Install app' }))
      expect(prompt).toHaveBeenCalledTimes(1)

      // The browser's offer is single use.
      await actor.click(screen.getByRole('button', { name: 'Account menu' }))
      expect(itemLabels(await screen.findByRole('menu'))).toEqual(READER_ITEMS)
    }
  )
})
