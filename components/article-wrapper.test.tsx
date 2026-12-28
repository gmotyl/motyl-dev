import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ArticleWrapper } from './article-wrapper'
import { ItemType } from '@/lib/content/types'
import { getContentCategory } from '@/lib/content/og'

const mockUseContinuousReader = vi.fn()
let latestReaderItems: any[] = []
let latestReaderOptions: any
let latestTTSProps: { voice?: string } | undefined
type VoteStripProps = {
  heading: string
  link: { url: string; title: string } | null
  category?: string
  patternName?: string
}
let latestStripProps: VoteStripProps | undefined
let latestMarkdownProps: { category?: string; patternName?: string } | undefined

vi.mock('@/hooks/use-continuous-reader', () => ({
  useContinuousReader: (items: any[], options: any) => {
    latestReaderItems = items
    latestReaderOptions = options
    return mockUseContinuousReader(items, options)
  },
}))

vi.mock('next-auth/react', () => ({
  useSession: () => ({ data: { user: { isSuperAdmin: true } } }),
}))

const { useVoiceSetting } = vi.hoisted(() => ({ useVoiceSetting: vi.fn() }))
vi.mock('@/hooks/use-voice-setting', () => ({ useVoiceSetting }))

vi.mock('@/hooks/use-section-visibility', () => ({
  useSectionVisibility: () => ({
    hiddenSections: new Set(),
    toggleSection: vi.fn(),
    isHydrated: true,
  }),
}))

vi.mock('@/components/article-section-toggle', () => ({
  ArticleSectionToggle: () => <div data-testid="section-toggle" />,
}))

vi.mock('@/components/share-ai-button', () => ({
  ShareAIButton: () => <div data-testid="share-ai" />,
}))

vi.mock('@/components/tts-player', () => ({
  TTSPlayer: (props: { voice?: string }) => {
    latestTTSProps = props
    return <div data-testid="compact-player" />
  },
}))

// Mock the inner controls only; the real ReaderControlBar wraps them in the
// floating panel (data-reader-floating), so its presence proves the bar mounts.
// An engine-fallback render delegates to the real controls, so the host's
// wiring of `engineFallback` is observed through the real accessible name.
vi.mock('@/components/continuous-reader-controls', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/components/continuous-reader-controls')>()
  return {
    ContinuousReaderControls: (props: any) => {
      if (props.engineFallback) return <actual.ContinuousReaderControls {...props} />
      const { onPlayPause, onNext, onMarkRead, onToggleSettings, canNext = true, canPlay = true } = props
      return (
        <div role="group" aria-label="Continuous reader controls">
          <button onClick={onMarkRead} disabled={!onMarkRead}>
            Mark read
          </button>
          <button onClick={onPlayPause} disabled={!canPlay}>Play</button>
          <button onClick={onNext} disabled={!canNext}>Next</button>
          <button onClick={onToggleSettings}>Settings</button>
        </div>
      )
    },
  }
})

vi.mock('@/components/markdown-content', () => ({
  MarkdownContent: (props: { content: string; category?: string; patternName?: string }) => {
    latestMarkdownProps = props
    return <div data-testid="markdown-content">{props.content}</div>
  },
}))

// Records what the bar's strip is told to vote for; the strip itself is
// covered by its own tests.
vi.mock('@/components/reader-vote-strip', () => ({
  ReaderVoteStrip: (props: VoteStripProps) => {
    latestStripProps = props
    return <div data-testid="reader-vote-strip" />
  },
}))

vi.mock('@/components/markdown-with-cta', () => ({
  MarkdownWithCTA: () => <div data-testid="blog-markdown" />,
}))

const makeReaderState = () => ({
  isPlaying: false,
  isBuffering: false,
  currentIndex: 0,
  currentItem: undefined,
  canNext: true,
  play: vi.fn(),
  pause: vi.fn(),
  next: vi.fn(),
  playFromHere: vi.fn(),
  rate: 1.2,
  setRate: vi.fn(),
})

const article = (itemType: ItemType, hashtags = ['#en'], content?: string) => ({
  slug: 'news-one',
  title: 'News One',
  content: content ?? '# News One\n\n## First section\n\nFirst text.\n\n## Second section\n\nSecond text.',
  itemType,
  hashtags,
})

describe('ArticleWrapper', () => {
  beforeEach(() => {
    latestReaderItems = []
    latestReaderOptions = undefined
    latestTTSProps = undefined
    latestStripProps = undefined
    latestMarkdownProps = undefined
    useVoiceSetting.mockReturnValue({ loaded: true, voice: null, options: [], setVoice: vi.fn() })
    mockUseContinuousReader.mockReset()
    mockUseContinuousReader.mockReturnValue(makeReaderState())
  })

  it('News Article renders the floating reader bar and no inline reader controls', async () => {
    const user = userEvent.setup()

    render(<ArticleWrapper article={article(ItemType.News)} translatePrompt="prompt" />)

    // Reader controls live only inside the floating bar.
    const floatingBar = document.querySelector('[data-reader-floating]')
    expect(floatingBar).not.toBeNull()
    const group = screen.getByRole('group', { name: 'Continuous reader controls' })
    expect(floatingBar).toContainElement(group)

    // ShareAIButton still renders in the inline action row; compact player gone.
    expect(screen.getByTestId('share-ai')).toBeInTheDocument()
    expect(screen.queryByTestId('compact-player')).not.toBeInTheDocument()

    // Reader still fed the reviewed sections and Next drives reader.next.
    expect(latestReaderItems.map((item) => item.title)).toEqual(['First section', 'Second section'])
    expect(latestReaderItems.map((item) => item.sourceSlug)).toEqual(['news-one', 'news-one'])

    await user.click(within(group).getByRole('button', { name: 'Next' }))
    expect(mockUseContinuousReader.mock.results[0].value.next).toHaveBeenCalledOnce()
  })

  it('News Article with no readable sections disables Play/Pause', () => {
    render(
      <ArticleWrapper
        article={article(ItemType.News, ['#en'], '# News One\n\nJust an intro paragraph, no reviewed sections.')}
        translatePrompt="prompt"
      />,
    )

    expect(latestReaderItems).toHaveLength(0)
    expect(screen.getByRole('button', { name: 'Play' })).toBeDisabled()
    // Empty queue: no Section being read, so the bar carries no strip.
    expect(screen.queryByTestId('reader-vote-strip')).not.toBeInTheDocument()
  })

  it('Blog Article still renders the compact TTSPlayer and no reader bar', () => {
    render(<ArticleWrapper article={article(ItemType.Article, ['pl'])} translatePrompt="prompt" />)

    expect(screen.queryByRole('group', { name: 'Continuous reader controls' })).not.toBeInTheDocument()
    expect(document.querySelector('[data-reader-floating]')).toBeNull()
    expect(screen.getByTestId('blog-markdown')).toBeInTheDocument()
    expect(screen.getByTestId('compact-player')).toBeInTheDocument()
    expect(latestTTSProps?.voice).toBe('pl-PL-MarekNeural')
  })

  it("article page strip uses the article's category and pattern", () => {
    const hashtags = ['#react', '#typescript']
    mockUseContinuousReader.mockImplementation((items: unknown[]) => ({
      ...makeReaderState(),
      currentIndex: 1,
      currentItem: items[1],
    }))

    render(
      <ArticleWrapper
        article={{
          ...article(
            ItemType.News,
            hashtags,
            '# News One\n\n## First section\n\nSee [First](https://first.dev).\n\n## Second section\n\nSee [Second link](https://second.dev/post) and [Later](https://later.dev).',
          ),
          sourcePattern: 'weekly-digest',
        }}
        translatePrompt="prompt"
      />,
    )

    expect(document.querySelector('[data-reader-floating]')).toContainElement(screen.getByTestId('reader-vote-strip'))
    expect(getContentCategory(hashtags)).not.toBe('general')
    expect(latestStripProps).toEqual({
      heading: 'Second section',
      link: { url: 'https://second.dev/post', title: 'Second link' },
      category: getContentCategory(hashtags),
      patternName: 'weekly-digest',
    })
    // Exactly what the article's MarkdownContent (and so its inline VoteButton) gets.
    expect(latestStripProps?.category).toBe(latestMarkdownProps?.category)
    expect(latestStripProps?.patternName).toBe(latestMarkdownProps?.patternName)
  })

  it('article page reader has no queue-end options', () => {
    render(<ArticleWrapper article={article(ItemType.News)} translatePrompt="prompt" />)

    expect(latestReaderOptions).toBeDefined()
    expect(latestReaderOptions.moreMayCome).toBeUndefined()
    expect(latestReaderOptions.requestMore).toBeUndefined()
    expect(latestReaderOptions.closingLine).toBeUndefined()
  })

  it('names Play/Pause with the Edge reason when the reader fell back', () => {
    mockUseContinuousReader.mockReturnValue({ ...makeReaderState(), engineFallback: true })

    render(<ArticleWrapper article={article(ItemType.News)} translatePrompt="prompt" />)

    expect(
      screen.getByRole('button', { name: 'Play, reading with Edge: SPOCK did not answer' })
    ).toBeInTheDocument()
  })

  it("choosing a speed in the bar sets the reader's rate", async () => {
    const reader = makeReaderState()
    mockUseContinuousReader.mockReturnValue(reader)
    render(<ArticleWrapper article={article(ItemType.News)} translatePrompt="prompt" />)

    await userEvent.click(screen.getByRole('button', { name: 'Settings' }))
    expect(screen.getByRole('button', { name: '1.2×' })).toHaveAttribute('aria-pressed', 'true')
    // The voice choices follow the viewer's role.
    expect(useVoiceSetting).toHaveBeenLastCalledWith(true)

    await userEvent.click(screen.getByRole('button', { name: '1.5×' }))
    expect(reader.setRate).toHaveBeenCalledExactlyOnceWith(1.5)
  })
})
