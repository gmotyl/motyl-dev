import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/auth/auth', () => ({ auth: vi.fn(async () => ({ user: { id: 'owner' } })) }))
vi.mock('@/lib/db/prisma', () => ({ prisma: { articleView: { findMany: vi.fn() } } }))

import { prisma } from '@/lib/db/prisma'
import { getUserViewedArticles } from './article-views'

describe('getUserViewedArticles when the database fails', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.mocked(prisma.articleView.findMany).mockRejectedValue(new Error('database down'))
  })

  afterEach(() => {
    vi.mocked(console.error).mockRestore()
  })

  it('answers an empty list by default', async () => {
    expect(await getUserViewedArticles()).toEqual([])
  })

  it('rethrows for a caller that opts in', async () => {
    await expect(getUserViewedArticles({ throwOnError: true })).rejects.toThrow('database down')
  })
})
