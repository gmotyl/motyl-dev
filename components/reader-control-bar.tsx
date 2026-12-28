'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'

import {
  ContinuousReaderControls,
  type ContinuousReaderControlsProps,
} from '@/components/continuous-reader-controls'
import { ReaderDiagnosticPanel } from '@/components/reader-diagnostic-panel'
import { ReaderSettingsPanel } from '@/components/reader-settings-panel'
import { ReaderVoteStrip, type ReaderVoteStripProps } from '@/components/reader-vote-strip'
import { useReaderLifecycleLog } from '@/hooks/use-reader-lifecycle-log'
import { applyReaderLogParam } from '@/lib/reader/diagnostic-flag'
import type { ReadingRate } from '@/lib/reader/rate'
import { cn } from '@/lib/utils'

export type ReaderControlBarProps = Omit<
  ContinuousReaderControlsProps,
  'settingsOpen' | 'settingsPanelId' | 'onToggleSettings' | 'settingsButtonRef'
> & {
  onRateChange: (rate: ReadingRate) => void
  isSuperAdmin: boolean
  /** The reader's current error, shown above the controls and in the diagnostic panel. */
  error?: Error | null
  /**
   * The Section being read, voted for from a strip above the controls. Omitted,
   * the bar renders exactly as it did without the strip (no extra element).
   */
  vote?: ReaderVoteStripProps
}

/**
 * Persists `?readerlog=1|0` ONCE per mount, DURING render — deliberately not in
 * an effect.
 *
 * React runs child effects before parent effects. `ReaderDiagnosticPanel`
 * resolves the flag during its own render (via `useSyncExternalStore`) and
 * subscribes to nothing, so if this bar wrote the flag from a `useEffect` the
 * panel would already have rendered as "off" and nothing would ever re-render
 * it: visiting `?readerlog=1` would need a second page load. The operator's
 * screen is off for the run that matters, so a reload is not an option.
 *
 * A lazy `useState` initialiser is React's supported "compute once per mount"
 * slot, and it runs before this component's children render — which is exactly
 * the ordering the panel needs. The state value itself is unused; the flag's
 * single source of truth stays `localStorage`, read by the panel.
 *
 * What is relied upon here is the ORDERING, not an exactly-once guarantee — and
 * React does not offer one: StrictMode deliberately double-invokes initialisers
 * in development. That is a no-op here because `applyReaderLogParam` is
 * idempotent: `?readerlog=1` written twice is the same single stored flag, and
 * `?readerlog=0` removed twice is the same absence. There is no counter, no
 * append, nothing that composes. So do not "harden" this with a module-level
 * applied-once guard: it would add cross-mount global state every test then has
 * to reset, to defend against a repeat that costs nothing.
 */
function usePersistedReaderLogParam(): void {
  useState(() =>
    // SSR: this is a client component that is still server-rendered, and there
    // is no URL or storage to act on there.
    typeof window === 'undefined' ? false : applyReaderLogParam(window.location.search),
  )
}

export function ReaderControlBar({
  error = null,
  vote,
  onRateChange,
  isSuperAdmin,
  ...controlsProps
}: ReaderControlBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const settingsPanelId = useId()
  const settingsButtonRef = useRef<HTMLButtonElement>(null)
  const closeSettings = () => {
    setSettingsOpen(false)
    // Safari does not focus a button on click, so this is not only for Escape.
    settingsButtonRef.current?.focus()
  }
  // The panel handles its own Escape, which then bubbles up here. Skipping what
  // comes from inside it closes once per keypress and leaves its rules to it.
  const handleBarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!settingsOpen || event.key !== 'Escape' || event.defaultPrevented) return
    if (document.getElementById(settingsPanelId)?.contains(event.target as Node)) return
    closeSettings()
  }

  usePersistedReaderLogParam()
  // Mounted HERE, once, because this bar is the single floating control used by
  // BOTH the single News page and Read All News. Per host it would attach a
  // duplicate listener set and double every lifecycle entry.
  useReaderLifecycleLog()

  return (
    // Below lg it sits above the bottom bar and its raised Read tab, not on the
    // bar's edge: the tab is on top and would take taps meant for Play.
    <div
      data-reader-floating
      onKeyDown={handleBarKeyDown}
      className={cn(
        'fixed bottom-[var(--reader-bar-offset)] left-2 right-2 z-40 rounded-xl border border-border bg-background/95 p-2 shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:left-auto sm:right-4 sm:w-[min(42rem,calc(100vw-2rem))] lg:bottom-6',
        // Anchored at the bottom, the open bar would grow off the top of a short
        // screen: it stops 0.5rem below it, and the settings panel scrolls.
        settingsOpen &&
          'flex max-h-[calc(100dvh-var(--reader-bar-offset)-0.5rem)] flex-col overflow-y-auto lg:max-h-[calc(100dvh-2rem)]'
      )}
    >
      {/* Above the controls: the panel brings its own `mb-2` and no
          positioning, and below them it would push the thumb targets off the
          bottom of a phone screen. It renders nothing unless the flag is set. */}
      <ReaderDiagnosticPanel error={error} />
      {/* Visible to every listener, not only behind the diagnostic flag: a
          synthesis outage (e.g. the endpoint refusing every request) used to
          end playback with no message at all. */}
      {error && (
        <p
          role="alert"
          data-reader-error
          className="mb-2 break-words rounded-md border border-destructive/40 px-3 py-2 text-xs text-destructive"
        >
          Read-aloud stopped: {error.message || error.name || 'unknown error'}
        </p>
      )}
      {/* Between the panel and the controls, spaced like the panel (`mb-2`).
          The wrapper exists only with a strip, so a bar without one is
          unchanged. */}
      {vote && (
        <div className="mb-2">
          <ReaderVoteStrip {...vote} />
        </div>
      )}
      {settingsOpen && (
        <ReaderSettingsPanel
          id={settingsPanelId}
          rate={controlsProps.rate}
          onRateChange={onRateChange}
          isPlaying={controlsProps.isPlaying}
          isSuperAdmin={isSuperAdmin}
          onClose={closeSettings}
        />
      )}
      <ContinuousReaderControls
        {...controlsProps}
        settingsOpen={settingsOpen}
        settingsPanelId={settingsPanelId}
        onToggleSettings={() => (settingsOpen ? closeSettings() : setSettingsOpen(true))}
        settingsButtonRef={settingsButtonRef}
      />
    </div>
  )
}

export default ReaderControlBar
