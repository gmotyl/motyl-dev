import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { READER_LOG_FLAG, clearReaderLog, readReaderLog } from '@/lib/reader/diagnostic-log'
import { resetLinkVotesForTests } from '@/lib/votes/use-link-vote'

import { ReaderControlBar } from './reader-control-bar'
import { VoteButton } from './vote-button'

// The vote store raises an impact toast after a successful vote.
vi.mock('sonner', () => ({ toast: { success: vi.fn() } }))

/**
 * The flag is enabled by writing the real key. An INSTANCE spy on
 * `window.localStorage` is inert in this repo's jsdom 27 — `Storage` is a
 * Proxy, so `vi.spyOn(window.localStorage, 'setItem')` stores an item under the
 * key `"setItem"` while the real method keeps running.
 */
const enableFlag = () => window.localStorage.setItem(READER_LOG_FLAG, '1')

/**
 * Drives `window.location.search` the way a real visit would: jsdom implements
 * `history.replaceState`, so the URL (and therefore `location.search`) really
 * changes — no non-configurable `window.location` to redefine and restore.
 */
const visitWith = (search: string) => window.history.replaceState({}, '', `/${search}`)

const baseProps = {
  isPlaying: false,
  onPlayPause: vi.fn(),
  onNext: vi.fn(),
  rate: 1.2,
  onRateChange: vi.fn(),
  isSuperAdmin: false,
} as const

beforeEach(() => {
  // The ring buffer is module-level and survives between tests; the flag lives
  // in localStorage and is read per event. Clear both, and start from a URL
  // that carries no parameter.
  window.localStorage.clear()
  clearReaderLog()
  visitWith('')
})

afterEach(() => {
  visitWith('')
  vi.unstubAllGlobals()
  resetLinkVotesForTests()
})

describe('ReaderControlBar', () => {
  it('renders forwarded reader controls with a Play control', async () => {
    const onPlayPause = vi.fn()
    const onNext = vi.fn()
    const onMarkRead = vi.fn()

    render(
      <ReaderControlBar
        {...baseProps}
        isPlaying={false}
        isBuffering={false}
        markReadDisabled={false}
        canPlay
        canNext
        onPlayPause={onPlayPause}
        onNext={onNext}
        onMarkRead={onMarkRead}
      />
    )

    const playPause = screen.getByRole('button', { name: 'Play' })
    expect(playPause).toHaveAttribute('data-reader-action', 'play-pause')

    await userEvent.click(playPause)
    expect(onPlayPause).toHaveBeenCalledTimes(1)

    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(onNext).toHaveBeenCalledTimes(1)

    await userEvent.click(screen.getByRole('button', { name: 'Mark read' }))
    expect(onMarkRead).toHaveBeenCalledTimes(1)
  })

  it('wrapper is the floating panel (data-reader-floating, fixed bottom on mobile, floating pill on desktop)', () => {
    const { container } = render(
      <ReaderControlBar {...baseProps} />
    )

    const wrapper = container.querySelector('[data-reader-floating]')
    expect(wrapper).not.toBeNull()
    expect(wrapper).toHaveClass('fixed', 'bottom-[var(--reader-bar-offset)]', 'sm:right-4')
  })

  it('the reader control bar offsets for the bottom bar below lg', () => {
    const { container } = render(<ReaderControlBar {...baseProps} />)

    const wrapper = container.querySelector('[data-reader-floating]')
    expect(wrapper).toHaveClass('bottom-[var(--reader-bar-offset)]', 'lg:bottom-6')
    expect(wrapper).not.toHaveClass('sm:bottom-6')
  })

  it('renders no diagnostic markup while the flag is unset', () => {
    const { container } = render(<ReaderControlBar {...baseProps} />)

    expect(container.querySelector('[data-reader-diagnostic]')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Copy log' })).not.toBeInTheDocument()
    // The controls are untouched by the flag being off.
    expect(screen.getByRole('group', { name: 'Continuous reader controls' })).toBeInTheDocument()
  })

  it('renders the diagnostic panel once the flag is set', () => {
    enableFlag()

    const { container } = render(<ReaderControlBar {...baseProps} />)

    expect(container.querySelector('[data-reader-diagnostic]')).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Copy log' })).toBeInTheDocument()
  })

  it('renders the diagnostic panel above the controls inside the bar', () => {
    enableFlag()

    const { container } = render(<ReaderControlBar {...baseProps} />)

    const floating = container.querySelector('[data-reader-floating]')
    const panel = container.querySelector('[data-reader-diagnostic]')
    const controls = screen.getByRole('group', { name: 'Continuous reader controls' })

    // Both live inside the bar's existing floating wrapper...
    expect(floating).toContainElement(panel as HTMLElement)
    expect(floating).toContainElement(controls)
    // ...and the panel comes FIRST. It is built to sit above the controls (it
    // emits its own `mb-2` and no positioning of its own); rendered below them
    // it would push the thumb targets off the bottom of a phone screen.
    expect(panel!.compareDocumentPosition(controls) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('persists the flag from a readerlog=1 URL and shows the panel without a reload', () => {
    // No stored flag: the URL is the only thing that can enable the panel.
    expect(window.localStorage.getItem(READER_LOG_FLAG)).toBeNull()
    visitWith('?readerlog=1')

    const { container } = render(<ReaderControlBar {...baseProps} />)

    expect(window.localStorage.getItem(READER_LOG_FLAG)).toBe('1')
    // THE POINT OF THIS TEST: the panel is there in this same render pass, with
    // no rerender and no second mount. React runs child effects before parent
    // effects, so a bar that applied the URL parameter inside its own
    // `useEffect` would persist the flag only AFTER the panel had already read
    // it as off — and since the panel subscribes to nothing, nothing would ever
    // re-render it. The operator would have to reload, which this change forbids.
    expect(container.querySelector('[data-reader-diagnostic]')).not.toBeNull()
  })

  it('clears the flag from a readerlog=0 URL', () => {
    enableFlag()
    visitWith('?readerlog=0')

    const { container } = render(<ReaderControlBar {...baseProps} />)

    expect(window.localStorage.getItem(READER_LOG_FLAG)).toBeNull()
    expect(container.querySelector('[data-reader-diagnostic]')).toBeNull()
  })

  it('leaves a stored flag alone when the URL carries no parameter', () => {
    enableFlag()

    const { container } = render(<ReaderControlBar {...baseProps} />)

    expect(window.localStorage.getItem(READER_LOG_FLAG)).toBe('1')
    expect(container.querySelector('[data-reader-diagnostic]')).not.toBeNull()
  })

  it('passes the reader error through to the panel', () => {
    enableFlag()

    const { container } = render(
      <ReaderControlBar {...baseProps} error={new Error('playback died while hidden')} />
    )

    const panel = container.querySelector('[data-reader-diagnostic]') as HTMLElement
    expect(within(panel).getByRole('alert')).toHaveTextContent('playback died while hidden')
  })

  it('shows the reader error to every listener, without the diagnostic flag', () => {
    const { container, rerender } = render(<ReaderControlBar {...baseProps} />)
    expect(container.querySelector('[data-reader-error]')).toBeNull()

    rerender(
      <ReaderControlBar
        {...baseProps}
        error={new Error('WebSocket closed before it opened (handshake refused, e.g. HTTP 403)')}
      />
    )

    expect(container.querySelector('[data-reader-diagnostic]')).toBeNull()
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Read-aloud stopped: WebSocket closed before it opened'
    )
  })

  it('records page lifecycle events exactly once per mounted bar', () => {
    enableFlag()

    render(<ReaderControlBar {...baseProps} />)

    document.dispatchEvent(new Event('freeze'))

    // One listener set, so one entry. A host that mounted its own
    // `useReaderLifecycleLog` next to the bar would double every entry.
    expect(readReaderLog().filter((entry) => entry.type === 'freeze')).toHaveLength(1)
  })

  describe('vote strip', () => {
    const link = { url: 'https://example.com/post', title: 'Example post' }
    const vote = { heading: 'Nowe funkcje w React 20', link, category: 'frontend' as const }

    const stripOf = (container: HTMLElement) =>
      container.querySelector<HTMLElement>('[data-reader-vote-strip]')

    it('renders the vote strip above the controls', () => {
      enableFlag()

      const { container } = render(<ReaderControlBar {...baseProps} vote={vote} />)

      const floating = container.querySelector('[data-reader-floating]') as HTMLElement
      const panel = container.querySelector('[data-reader-diagnostic]') as HTMLElement
      const strip = stripOf(container)
      const controls = screen.getByRole('group', { name: 'Continuous reader controls' })

      expect(strip).not.toBeNull()
      expect(strip).toHaveTextContent(vote.heading)
      expect(floating).toContainElement(strip)
      // Order inside the bar: diagnostic panel, then strip, then controls.
      expect(panel.compareDocumentPosition(strip!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
      expect(strip!.compareDocumentPosition(controls) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })

    it('renders no strip without a vote prop', () => {
      const { container } = render(<ReaderControlBar {...baseProps} />)

      expect(stripOf(container)).toBeNull()
      // Exactly the pre-strip structure: no spacer or wrapper element — the
      // controls group is the bar's only child while the diagnostic flag is off.
      const floating = container.querySelector('[data-reader-floating]') as HTMLElement
      const controls = screen.getByRole('group', { name: 'Continuous reader controls' })
      expect(floating.childElementCount).toBe(1)
      expect(floating.firstElementChild).toBe(controls)
    })

    it('strip and inline vote button share one vote state', async () => {
      const fetchMock = vi.fn(
        async () =>
          new Response(JSON.stringify({ vote: { voteCount: 42 }, isNew: false, newRank: 9 }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          }),
      )
      vi.stubGlobal('fetch', fetchMock)

      const renderBoth = () =>
        render(
          <>
            <ReaderControlBar {...baseProps} vote={vote} />
            <VoteButton linkUrl={link.url} title={link.title} category="frontend" initialVoteCount={41} />
          </>,
        )
      const inlineButton = () => screen.getByRole('button', { name: /^Upvote — / })

      // Strip -> inline button.
      const first = renderBoth()
      // The inline button seeds the shared count, so the strip shows it too.
      await waitFor(() => expect(stripOf(first.container)).toHaveTextContent('41'))

      await userEvent.click(stripOf(first.container)!)

      await waitFor(() => expect(inlineButton()).toHaveTextContent('42'))
      expect(inlineButton()).toHaveAttribute('aria-pressed', 'true')
      expect(stripOf(first.container)).toHaveAttribute('aria-pressed', 'true')
      expect(stripOf(first.container)).toHaveTextContent('42')
      expect(fetchMock).toHaveBeenCalledTimes(1)
      first.unmount()

      // Inline button -> strip, from a fresh store.
      resetLinkVotesForTests()
      fetchMock.mockClear()
      const second = renderBoth()
      await waitFor(() => expect(stripOf(second.container)).toHaveTextContent('41'))
      expect(stripOf(second.container)).toHaveAttribute('aria-pressed', 'false')

      await userEvent.click(inlineButton())

      await waitFor(() => expect(stripOf(second.container)).toHaveTextContent('42'))
      expect(stripOf(second.container)).toHaveAttribute('aria-pressed', 'true')
      expect(inlineButton()).toHaveAttribute('aria-pressed', 'true')
      expect(inlineButton()).toHaveTextContent('42')
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })
  })

  it('the marker lives inside Play/Pause and adds nothing to the bar', () => {
    const { container, rerender } = render(
      <ReaderControlBar {...baseProps} isPlaying engineFallback={false} />
    )
    const bar = container.querySelector('[data-reader-floating]') as HTMLElement
    const playPause = () => bar.querySelector('[data-reader-action="play-pause"]') as HTMLElement
    // Everything in the bar except the Play/Pause button's own subtree.
    const outsideButton = () =>
      Array.from(bar.querySelectorAll('*')).filter((el) => !playPause().contains(el)).length

    const before = outsideButton()
    expect(playPause()).toHaveClass('min-h-[56px]')
    expect(bar.querySelector('[data-reader-engine-marker]')).toBeNull()

    rerender(<ReaderControlBar {...baseProps} isPlaying engineFallback />)
    const marker = bar.querySelector('[data-reader-engine-marker]')
    expect(marker).not.toBeNull()
    expect(playPause()).toContainElement(marker as HTMLElement)
    expect(playPause()).toHaveClass('min-h-[56px]')
    expect(outsideButton()).toBe(before)
    expect(
      screen.getByRole('button', { name: 'Pause, reading with Edge: SPOCK did not answer' }),
    ).toBe(playPause())

    rerender(<ReaderControlBar {...baseProps} isPlaying engineFallback={false} />)
    expect(bar.querySelector('[data-reader-engine-marker]')).toBeNull()
    expect(playPause()).toHaveClass('min-h-[56px]')
    expect(outsideButton()).toBe(before)
  })

  describe('reading settings', () => {
    const link = { url: 'https://example.com/post', title: 'Example post' }
    const settingsButton = () => screen.getByRole('button', { name: /^Reading settings, speed / })
    const panel = () => screen.queryByRole('group', { name: 'Reading settings' })

    it('the settings button toggles the panel and reports expanded', async () => {
      const { container } = render(<ReaderControlBar {...baseProps} />)
      expect(settingsButton()).toHaveAttribute('aria-expanded', 'false')
      expect(panel()).toBeNull()

      await userEvent.click(settingsButton())
      expect(settingsButton()).toHaveAttribute('aria-expanded', 'true')
      expect(panel()).toBeInTheDocument()
      expect(settingsButton().getAttribute('aria-controls')).toBe(panel()!.id)
      // Speed, Voice and the way to the rest, all inside the bar.
      const bar = container.querySelector('[data-reader-floating]') as HTMLElement
      expect(bar).toContainElement(panel())
      const speeds = within(within(panel()!).getByRole('group', { name: 'Speed' })).getAllByRole('button')
      expect(speeds.map((b) => b.textContent)).toEqual(['0.8×', '1×', '1.2×', '1.5×', '2×'])
      expect(speeds.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.textContent))
        .toEqual(['1.2×'])
      expect(within(panel()!).getByRole('combobox', { name: 'Voice' })).toBeInTheDocument()
      expect(within(panel()!).getByRole('link', { name: 'All voice settings' })).toHaveAttribute('href', '/me#voice')

      await userEvent.click(settingsButton())
      expect(settingsButton()).toHaveAttribute('aria-expanded', 'false')
      expect(panel()).toBeNull()
      expect(settingsButton()).toHaveFocus()
    })

    it('the panel sits between the vote strip and the controls', async () => {
      enableFlag()
      const { container } = render(
        <ReaderControlBar
          {...baseProps}
          vote={{ heading: 'React 20', link }}
          error={new Error('no voice')}
        />
      )
      await userEvent.click(settingsButton())

      const inOrder = [
        container.querySelector('[data-reader-diagnostic]'),
        container.querySelector('[data-reader-error]'),
        container.querySelector('[data-reader-vote-strip]'),
        panel(),
        screen.getByRole('group', { name: 'Continuous reader controls' }),
      ] as HTMLElement[]
      inOrder.slice(1).forEach((element, i) => {
        expect(
          inOrder[i].compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING
        ).toBeTruthy()
      })
    })

    it('Escape closes the panel and returns focus to the settings button', async () => {
      render(<ReaderControlBar {...baseProps} />)
      await userEvent.click(settingsButton())
      await userEvent.click(within(panel()!).getByRole('button', { name: '1.2×' }))

      await userEvent.keyboard('{Escape}')
      expect(panel()).toBeNull()
      expect(settingsButton()).toHaveFocus()
    })

    it('Escape closes the panel while focus is still on the settings button', async () => {
      render(<ReaderControlBar {...baseProps} />)
      await userEvent.click(settingsButton())
      expect(settingsButton()).toHaveFocus()

      await userEvent.keyboard('{Escape}')
      expect(panel()).toBeNull()
      expect(settingsButton()).toHaveFocus()
    })

    it('Escape on another control of the bar closes the panel and focuses the settings button', async () => {
      render(<ReaderControlBar {...baseProps} canPlay />)
      await userEvent.click(settingsButton())
      screen.getByRole('button', { name: 'Play' }).focus()

      await userEvent.keyboard('{Escape}')
      expect(panel()).toBeNull()
      expect(settingsButton()).toHaveFocus()
    })

    it('one Escape inside the panel closes it once', async () => {
      render(<ReaderControlBar {...baseProps} />)
      await userEvent.click(settingsButton())
      within(panel()!).getByRole('button', { name: '1.2×' }).focus()
      // Closing always focuses the button, so its focus calls count the closes.
      const focus = vi.spyOn(settingsButton(), 'focus')

      await userEvent.keyboard('{Escape}')
      expect(panel()).toBeNull()
      expect(focus).toHaveBeenCalledTimes(1)
    })

    it('an Escape used up inside the panel leaves it open', async () => {
      render(<ReaderControlBar {...baseProps} />)
      await userEvent.click(settingsButton())
      const speed = within(panel()!).getByRole('button', { name: '1.2×' })
      speed.addEventListener('keydown', (event) => event.preventDefault())
      speed.focus()

      await userEvent.keyboard('{Escape}')
      expect(panel()).toBeInTheDocument()
      expect(speed).toHaveFocus()
    })

    it('Escape does nothing while the panel is closed', async () => {
      render(<ReaderControlBar {...baseProps} canPlay />)
      const play = screen.getByRole('button', { name: 'Play' })
      play.focus()

      await userEvent.keyboard('{Escape}')
      expect(panel()).toBeNull()
      expect(play).toHaveFocus()
    })

    it('opening the panel does not touch playback', async () => {
      const props = { onPlayPause: vi.fn(), onNext: vi.fn(), onMarkRead: vi.fn(), onRateChange: vi.fn() }
      render(<ReaderControlBar {...baseProps} {...props} isPlaying />)
      await userEvent.click(settingsButton())
      expect(panel()).toHaveTextContent('Applies from the next Play')
      await userEvent.click(settingsButton())
      await userEvent.click(settingsButton())
      await userEvent.click(within(panel()!).getByRole('button', { name: '2×' }))
      await userEvent.keyboard('{Escape}')

      expect(props.onRateChange.mock.calls).toEqual([[2]])
      expect(props.onPlayPause).not.toHaveBeenCalled()
      expect(props.onNext).not.toHaveBeenCalled()
      expect(props.onMarkRead).not.toHaveBeenCalled()
    })

    it('the open bar never outgrows the screen: the panel scrolls', async () => {
      const { container } = render(<ReaderControlBar {...baseProps} />)
      const bar = container.querySelector('[data-reader-floating]') as HTMLElement
      expect(bar).not.toHaveClass('flex-col')

      await userEvent.click(settingsButton())
      expect(bar).toHaveClass(
        'flex',
        'flex-col',
        'max-h-[calc(100dvh-var(--reader-bar-offset)-0.5rem)]',
        'lg:max-h-[calc(100dvh-2rem)]'
      )
      expect(panel()).toHaveClass('overflow-y-auto')
    })
  })
})
