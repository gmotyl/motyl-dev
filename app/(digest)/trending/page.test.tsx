import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, within } from '@testing-library/react'

vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh: vi.fn() }) }))
vi.mock('@/lib/auth/require-super-admin', () => ({ requireSuperAdmin: vi.fn(async () => undefined) }))
vi.mock('@/lib/trends/trends', () => ({ getHomepageFeed: vi.fn(async () => ({ trendings: [], lastWeekSummary: null })) }))
vi.mock('@/components/trending-list', () => ({ TrendingList: () => <div data-testid="trending-list" /> }))

import TrendingPage, { dynamic } from './page'
import { requireSuperAdmin } from '@/lib/auth/require-super-admin'
import { getHomepageFeed } from '@/lib/trends/trends'

const item = {
  id: '1',
  title: 'Some trend',
  description: null,
  linkUrl: 'https://example.com',
  voteCount: 3,
  category: 'ai',
  sourceDomain: 'example.com',
}

describe('TrendingPage', () => {
  beforeEach(() => vi.clearAllMocks())

  it('is never statically cached', () => {
    expect(dynamic).toBe('force-dynamic')
  })

  it('guards with requireSuperAdmin before fetching the feed', async () => {
    vi.mocked(requireSuperAdmin).mockRejectedValueOnce(new Error('REDIRECT'))

    await expect(TrendingPage()).rejects.toThrow('REDIRECT')
    expect(requireSuperAdmin).toHaveBeenCalledWith('/trending')
    expect(getHomepageFeed).not.toHaveBeenCalled()
  })

  it('Trending header shows the week label and Reset weekly votes', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 24, 12) })
    try {
      render(await TrendingPage())
    } finally {
      vi.useRealTimers()
    }

    const header = screen.getByRole('heading', { level: 1, name: 'Trending' }).closest('section')!
    expect(within(header).getByText('Week 2026-W52')).toBeVisible()
    expect(within(header).getByRole('button', { name: 'Reset weekly votes' })).toBeEnabled()
    // The week label alone: the page computes no vote total.
    expect(header).not.toHaveTextContent(/\d+ votes/)
  })

  it('renders the trending list when the feed has items', async () => {
    vi.mocked(getHomepageFeed).mockResolvedValueOnce({ trendings: [item], lastWeekSummary: null } as never)

    render(await TrendingPage())

    expect(screen.getByTestId('trending-list')).toBeInTheDocument()
  })

  it('renders the empty state when the feed is empty', async () => {
    render(await TrendingPage())

    expect(screen.queryByTestId('trending-list')).not.toBeInTheDocument()
    expect(
      screen.getByText('No trending items yet this week. Vote on news articles to surface trends!')
    ).toBeInTheDocument()
  })
})
