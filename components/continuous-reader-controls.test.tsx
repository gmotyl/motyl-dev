import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ContinuousReaderControls } from './continuous-reader-controls'

const settingsProps = {
  rate: 1.2,
  settingsOpen: false,
  settingsPanelId: 'reader-settings',
  onToggleSettings: vi.fn(),
} as const

describe('ContinuousReaderControls', () => {
  it('renders the reader actions on desktop and mobile', () => {
    render(
      <ContinuousReaderControls
        {...settingsProps}
        isPlaying={false}
        onPlayPause={vi.fn()}
        onNext={vi.fn()}
        onMarkRead={vi.fn()}
      />
    )

    const controls = screen.getByRole('group', { name: 'Continuous reader controls' })
    expect(controls).toHaveClass('flex')

    expect(screen.getAllByRole('button').map((button) => button.textContent?.trim())).toEqual([
      'Mark read',
      'Play',
      'Next',
      '1.2×',
    ])
  })

  it('disables Mark read for a normal News Article', () => {
    render(
      <ContinuousReaderControls
        {...settingsProps}
        isPlaying={false}
        markReadDisabled
        onPlayPause={vi.fn()}
        onNext={vi.fn()}
      />
    )

    expect(screen.getByRole('button', { name: 'Mark read' })).toBeDisabled()
  })

  it('disables Play/Pause when canPlay is false', () => {
    render(
      <ContinuousReaderControls
        {...settingsProps}
        isPlaying={false}
        canPlay={false}
        onPlayPause={vi.fn()}
        onNext={vi.fn()}
        onMarkRead={vi.fn()}
      />
    )

    const playPause = document.querySelector('[data-reader-action="play-pause"]')
    expect(playPause).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Mark read' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
  })

  it('keeps Play/Pause enabled by default when canPlay is omitted', () => {
    render(
      <ContinuousReaderControls
        {...settingsProps}
        isPlaying={false}
        onPlayPause={vi.fn()}
        onNext={vi.fn()}
        onMarkRead={vi.fn()}
      />
    )

    const playPause = document.querySelector('[data-reader-action="play-pause"]')
    expect(playPause).toBeEnabled()
  })

  it('renders an active Mark read action for Read All News', async () => {
    const user = userEvent.setup()
    const onMarkRead = vi.fn()

    render(
      <ContinuousReaderControls
        {...settingsProps}
        isPlaying={false}
        onPlayPause={vi.fn()}
        onNext={vi.fn()}
        onMarkRead={onMarkRead}
      />
    )

    const markRead = screen.getByRole('button', { name: 'Mark read' })
    expect(markRead).toBeEnabled()

    await user.click(markRead)
    expect(onMarkRead).toHaveBeenCalledOnce()
  })

  describe('engine fallback marker', () => {
    const REASON = 'reading with Edge: SPOCK did not answer'
    const playPause = () => document.querySelector('[data-reader-action="play-pause"]') as HTMLElement

    it('shows the Edge marker and reason while in engine fallback', () => {
      const { rerender } = render(
        <ContinuousReaderControls {...settingsProps} isPlaying engineFallback onPlayPause={vi.fn()} onNext={vi.fn()} />
      )

      const pause = screen.getByRole('button', { name: `Pause, ${REASON}` })
      expect(pause).toBe(playPause())
      expect(pause).toHaveAttribute('title', `Pause, ${REASON}`)
      const marker = within(pause).getByText('Edge')
      expect(marker).toHaveAttribute('data-reader-engine-marker')
      // Playing = bg-primary (near-black light / near-white dark).
      expect(marker).toHaveClass('text-amber-300', 'dark:text-amber-800')
      expect(marker).not.toHaveClass('text-amber-700', 'dark:text-amber-400')
      // Under the label: the label and the marker share a column wrapper.
      expect(marker.parentElement).toHaveClass('flex-col')
      expect(marker.previousSibling?.textContent).toBe('Pause')

      rerender(
        <ContinuousReaderControls
          {...settingsProps}
          isPlaying={false}
          engineFallback
          onPlayPause={vi.fn()}
          onNext={vi.fn()}
        />
      )
      const play = screen.getByRole('button', { name: `Play, ${REASON}` })
      expect(play).toHaveAttribute('title', `Play, ${REASON}`)
      const pausedMarker = within(play).getByText('Edge')
      // Paused = outline on bg-background (white light / near-black dark).
      expect(pausedMarker).toHaveClass('text-amber-700', 'dark:text-amber-400')
      expect(pausedMarker).not.toHaveClass('text-amber-300', 'dark:text-amber-800')
    })

    it('renders no marker and the plain name otherwise', () => {
      const { rerender } = render(
        <ContinuousReaderControls
          {...settingsProps}
          isPlaying
          engineFallback={false}
          onPlayPause={vi.fn()}
          onNext={vi.fn()}
        />
      )
      expect(screen.getByRole('button', { name: 'Pause' })).toBe(playPause())
      expect(playPause()).not.toHaveAttribute('title')
      expect(document.querySelector('[data-reader-engine-marker]')).toBeNull()
      expect(screen.queryByText('Edge')).toBeNull()

      // Omitted behaves like false.
      rerender(<ContinuousReaderControls {...settingsProps} isPlaying={false} onPlayPause={vi.fn()} onNext={vi.fn()} />)
      expect(screen.getByRole('button', { name: 'Play' })).toBe(playPause())
      expect(document.querySelector('[data-reader-engine-marker]')).toBeNull()
    })

    it('controls stay in order with the marker shown', () => {
      render(
        <ContinuousReaderControls
          {...settingsProps}
          isPlaying
          engineFallback
          onPlayPause={vi.fn()}
          onNext={vi.fn()}
          onMarkRead={vi.fn()}
        />
      )

      const group = screen.getByRole('group', { name: 'Continuous reader controls' })
      const buttons = within(group).getAllByRole('button')
      expect(buttons.map((b) => b.getAttribute('data-reader-action'))).toEqual([
        'mark-read',
        'play-pause',
        'next',
        'settings',
      ])
      expect(buttons.map((b) => b.getAttribute('aria-label'))).toEqual([
        'Mark read',
        `Pause, ${REASON}`,
        'Next',
        'Reading settings, speed 1.2×',
      ])
    })
  })

  describe('settings button', () => {
    const renderControls = (props: Partial<Parameters<typeof ContinuousReaderControls>[0]> = {}) =>
      render(
        <ContinuousReaderControls
          {...settingsProps}
          isPlaying={false}
          onPlayPause={vi.fn()}
          onNext={vi.fn()}
          onMarkRead={vi.fn()}
          {...props}
        />
      )
    const settings = () => document.querySelector('[data-reader-action="settings"]') as HTMLElement

    it('controls are Mark read, Play/Pause, Next, settings in order', () => {
      renderControls()

      expect(screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'))).toEqual([
        'Mark read',
        'Play',
        'Next',
        'Reading settings, speed 1.2×',
      ])
    })

    it('the settings button shows the gear and the current speed', () => {
      renderControls()

      const button = screen.getByRole('button', { name: 'Reading settings, speed 1.2×' })
      expect(button).toBe(settings())
      expect(button.querySelector('svg.lucide-settings')).toHaveAttribute('aria-hidden', 'true')
      expect(button.textContent).toBe('1.2×')
      // The speed sits under the gear.
      expect(button).toHaveClass('flex-col', 'min-h-[56px]')
      expect(button.firstElementChild?.tagName.toLowerCase()).toBe('svg')
    })

    it('the settings button label follows the speed', () => {
      const props = { isPlaying: false, onPlayPause: vi.fn(), onNext: vi.fn() }
      const { rerender } = render(<ContinuousReaderControls {...settingsProps} {...props} />)
      rerender(<ContinuousReaderControls {...settingsProps} {...props} rate={1.5} />)

      expect(settings().textContent).toBe('1.5×')
      expect(settings()).toHaveAccessibleName('Reading settings, speed 1.5×')
    })

    it('names the panel it controls only while the panel exists', () => {
      const props = { isPlaying: false, onPlayPause: vi.fn(), onNext: vi.fn() }
      const { rerender } = render(<ContinuousReaderControls {...settingsProps} {...props} />)
      expect(settings()).toHaveAttribute('aria-expanded', 'false')
      expect(settings()).not.toHaveAttribute('aria-controls')

      rerender(<ContinuousReaderControls {...settingsProps} {...props} settingsOpen />)
      expect(settings()).toHaveAttribute('aria-expanded', 'true')
      expect(settings()).toHaveAttribute('aria-controls', 'reader-settings')
    })

    it('Mark read hides its icon on narrow screens and keeps its label', () => {
      renderControls()

      const markRead = screen.getByRole('button', { name: 'Mark read' })
      expect(markRead).toHaveTextContent(/^Mark read$/)
      expect(markRead.querySelector('svg')).toHaveClass('hidden', 'sm:block')
      for (const name of ['Play', 'Next']) {
        expect(screen.getByRole('button', { name }).querySelector('svg')).not.toHaveClass('hidden')
      }
    })
  })
})
