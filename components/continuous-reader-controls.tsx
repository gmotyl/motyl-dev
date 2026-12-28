'use client'

import type { Ref } from 'react'
import { BookCheck, ChevronDown, Loader2, Pause, Play, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatRate, type ReadingRate } from '@/lib/reader/rate'
import { cn } from '@/lib/utils'

export interface ContinuousReaderControlsProps {
  isPlaying: boolean
  isBuffering?: boolean
  markReadDisabled?: boolean
  canPlay?: boolean
  canNext?: boolean
  /**
   * The session reads with Edge because SPOCK (OmniVoice) did not answer. Marks
   * Play/Pause with an amber `Edge` under its label; nothing is rendered otherwise.
   */
  engineFallback?: boolean
  onMarkRead?: () => void
  onPlayPause: () => void
  onNext: () => void
  rate: ReadingRate
  settingsOpen: boolean
  /** The settings panel's id. The panel exists only while `settingsOpen`. */
  settingsPanelId: string
  onToggleSettings: () => void
  /** Lets the owner of the panel give the settings button its focus back. */
  settingsButtonRef?: Ref<HTMLButtonElement>
  className?: string
}

export function ContinuousReaderControls({
  isPlaying,
  isBuffering = false,
  markReadDisabled = false,
  canPlay = true,
  canNext = true,
  engineFallback = false,
  onMarkRead,
  onPlayPause,
  onNext,
  rate,
  settingsOpen,
  settingsPanelId,
  onToggleSettings,
  settingsButtonRef,
  className,
}: ContinuousReaderControlsProps) {
  const playLabel = isPlaying ? 'Pause' : 'Play'
  // The full reason lives in the accessible name and tooltip; the visible
  // marker stays one short word so the button keeps its height.
  const playName = engineFallback ? `${playLabel}, reading with Edge: SPOCK did not answer` : playLabel

  return (
    <div
      role="group"
      aria-label="Continuous reader controls"
      className={cn('flex w-full items-stretch gap-2 sm:flex-row', className)}
    >
      <Button
        type="button"
        variant="outline"
        onClick={onMarkRead}
        disabled={markReadDisabled}
        className="min-h-[56px] flex-1 gap-2 px-1 sm:px-4"
        aria-label="Mark read"
        data-reader-action="mark-read"
      >
        {/* Without the icon the label stays on one line beside three controls. */}
        <BookCheck className="hidden h-5 w-5 sm:block" aria-hidden="true" />
        Mark read
      </Button>

      <Button
        type="button"
        variant={isPlaying ? 'default' : 'outline'}
        onClick={onPlayPause}
        disabled={!canPlay}
        className="min-h-[56px] flex-1 gap-2 px-1 sm:px-4"
        aria-label={playName}
        title={engineFallback ? playName : undefined}
        aria-pressed={isPlaying}
        aria-busy={isBuffering}
        data-reader-action="play-pause"
      >
        {isBuffering ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : isPlaying ? (
          <Pause className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Play className="h-5 w-5" aria-hidden="true" />
        )}
        {/* Label and marker stack in one column INSIDE the button, so the
            marker adds no element to the bar and no height to the row. */}
        <span className="flex flex-col items-center leading-tight">
          {playLabel}
          {engineFallback && (
            <span
              data-reader-engine-marker
              aria-hidden="true"
              className={cn(
                'text-[10px] font-semibold',
                // Shade per variant so the 10px marker keeps >= 4.5:1 on every
                // background, hover included: playing sits on bg-primary
                // (near-black light / near-white dark), paused on bg-background.
                isPlaying ? 'text-amber-300 dark:text-amber-800' : 'text-amber-700 dark:text-amber-400'
              )}
            >
              Edge
            </span>
          )}
        </span>
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={onNext}
        disabled={!canNext}
        className="min-h-[56px] flex-1 gap-2 px-1 sm:px-4"
        aria-label="Next"
        data-reader-action="next"
      >
        Next
        <ChevronDown className="h-5 w-5" aria-hidden="true" />
      </Button>

      <Button
        ref={settingsButtonRef}
        type="button"
        variant="outline"
        onClick={onToggleSettings}
        className="min-h-[56px] w-14 shrink-0 flex-col gap-0.5 border-primary/35 px-0 text-xs font-bold tabular-nums text-primary"
        aria-label={`Reading settings, speed ${formatRate(rate)}`}
        aria-expanded={settingsOpen}
        aria-controls={settingsOpen ? settingsPanelId : undefined}
        data-reader-action="settings"
      >
        <Settings aria-hidden="true" />
        {formatRate(rate)}
      </Button>
    </div>
  )
}

export default ContinuousReaderControls
