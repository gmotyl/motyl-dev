import fs from 'fs'
import path from 'path'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/auth/auth', () => ({ auth: vi.fn() }))
vi.mock('@/lib/content/articles', () => ({ getContentPageData: vi.fn() }))
vi.mock('@/lib/engagement/article-views', () => ({ getUserViewedArticles: vi.fn() }))
vi.mock('@/lib/db/prisma', () => ({ prisma: { articleView: { findMany: vi.fn() } } }))

import { auth } from '@/lib/auth/auth'
import { getContentPageData } from '@/lib/content/articles'
import { prisma } from '@/lib/db/prisma'
import { getUserViewedArticles } from '@/lib/engagement/article-views'
import { GET } from './route'

// `auth` is overloaded; narrow it to the call shape the route uses.
const mockedAuth = vi.mocked(auth as unknown as () => Promise<unknown>)

function signIn(user: { id: string; isSuperAdmin?: boolean } | null) {
  mockedAuth.mockResolvedValue(user ? { user } : null)
}

async function expectForbidden() {
  const response = await GET()
  expect(response.status).toBe(403)
  expect(await response.json()).not.toHaveProperty('count')
  expect(response.headers.get('Cache-Control')).toBe('no-store')
  expect(getUserViewedArticles).not.toHaveBeenCalled()
  expect(getContentPageData).not.toHaveBeenCalled()
}

describe('GET /api/content/unseen-count', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    signIn({ id: 'owner', isSuperAdmin: true })
    vi.mocked(getUserViewedArticles).mockResolvedValue(['seen-a', 'seen-b'])
    vi.mocked(getContentPageData).mockResolvedValue({
      items: [],
      totalItems: 12,
      totalPages: 12,
      currentPage: 1,
      hashtagCounts: {},
    })
  })

  it('answers 403 without a session', async () => {
    signIn(null)
    await expectForbidden()
  })

  it('answers 403 for a signed-in non-SuperAdmin', async () => {
    signIn({ id: 'reader', isSuperAdmin: false })
    await expectForbidden()
  })

  it('returns the unseen news total for the owner', async () => {
    const response = await GET()

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ count: 12 })
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(getContentPageData).toHaveBeenCalledTimes(1)
    expect(getContentPageData).toHaveBeenCalledWith(
      expect.objectContaining({
        contentType: 'news',
        filters: { showUnseen: true },
        visitedSlugs: new Set(['seen-a', 'seen-b']),
      })
    )
  })

  it('does not ask for article bodies', async () => {
    await GET()
    expect(vi.mocked(getContentPageData).mock.calls[0][0].includeContent).toBeFalsy()
  })

  it('answers 500 when the lookup throws', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const failures = [
      () => vi.mocked(getUserViewedArticles).mockRejectedValueOnce(new Error('database down')),
      () => vi.mocked(getContentPageData).mockRejectedValueOnce(new Error('content down')),
    ]
    for (const fail of failures) {
      fail()
      const response = await GET()
      expect(response.status).toBe(500)
      expect(await response.json()).not.toHaveProperty('count')
      expect(response.headers.get('Cache-Control')).toBe('no-store')
    }
    consoleError.mockRestore()
  })

  it('answers 500 when the database fails under the real viewed-articles helper', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const actual = await vi.importActual<typeof import('@/lib/engagement/article-views')>(
      '@/lib/engagement/article-views'
    )
    vi.mocked(getUserViewedArticles).mockImplementation(actual.getUserViewedArticles)
    vi.mocked(prisma.articleView.findMany).mockRejectedValue(new Error('database down'))

    const response = await GET()

    // Proves the failure came through the real helper.
    expect(prisma.articleView.findMany).toHaveBeenCalledTimes(1)
    expect(response.status).toBe(500)
    expect(await response.json()).not.toHaveProperty('count')
    consoleError.mockRestore()
  })

  it('is declared private in vercel.json', () => {
    const { headers } = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), 'vercel.json'), 'utf8')
    ) as { headers: { source: string; headers: { key: string; value: string }[] }[] }

    expect(headers.find((entry) => entry.source === '/api/content/unseen-count')?.headers).toEqual([
      { key: 'Cache-Control', value: 'private, no-store' },
      { key: 'CDN-Cache-Control', value: 'no-store' },
    ])
  })
})
