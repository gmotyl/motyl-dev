import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

vi.mock('@/components/header', () => ({ default: () => null }))
vi.mock('@/components/footer', () => ({ default: () => null }))
vi.mock('@/components/article-wrapper', () => ({ ArticleWrapper: () => null }))
vi.mock('@/components/article-view-tracker', () => ({ ArticleViewTracker: () => null }))
vi.mock('@/components/article-scroll-handler', () => ({ ArticleScrollHandler: () => null }))
vi.mock('@/components/article-external-links', () => ({ ArticleExternalLinks: () => null }))
vi.mock('@/components/buy-me-a-coffee-button', () => ({ BuyMeACoffeeButton: () => null }))
vi.mock('@/components/hero-image', () => ({ HeroImage: () => null }))

import ContentPage from './content-page'
import { type Content, ItemType } from '@/lib/content/types'

const article = (itemType: ItemType) =>
  ({
    slug: 'an-item',
    title: 'An item',
    excerpt: '',
    content: '',
    hashtags: [],
    publishedAt: '2026-01-01',
    itemType,
  }) as unknown as Content

describe('ContentPage — clearance for the floating bars', () => {
  it('a News Article clears the bottom bar and the reader bar below lg', async () => {
    render(await ContentPage({ article: article(ItemType.News), prevArticle: null, nextArticle: null }))

    expect(screen.getByRole('main')).toHaveClass('pb-[calc(var(--reader-bar-offset)+9.75rem)]', 'lg:pb-[3.75rem]')
    expect(screen.getByRole('main')).not.toHaveClass('sm:pb-[3.75rem]')
  })

  it('a blog article has no reader bar to clear', async () => {
    render(await ContentPage({ article: article(ItemType.Article), prevArticle: null, nextArticle: null }))

    expect(screen.getByRole('main').className).not.toContain('pb-[')
  })
})
