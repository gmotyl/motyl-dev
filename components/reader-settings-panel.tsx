'use client'

import Link from 'next/link'

import { VoiceOptions } from '@/components/voice-options'
import { useVoiceSetting } from '@/hooks/use-voice-setting'
import { RATE_PRESETS, formatRate, type ReadingRate } from '@/lib/reader/rate'
import { cn } from '@/lib/utils'

export type ReaderSettingsPanelProps = {
  /** The `aria-controls` target of the settings button. */
  id: string
  rate: ReadingRate
  onRateChange(rate: ReadingRate): void
  isPlaying: boolean
  isSuperAdmin: boolean
  /** Escape was pressed inside the panel. */
  onClose(): void
}

/**
 * Speed and voice, opened from the reader control bar. A non-modal disclosure:
 * it traps no focus and closes on the settings button or on Escape. The button
 * that opened it gets focus back from the owner of the open state.
 */
export function ReaderSettingsPanel({
  id,
  rate,
  onRateChange,
  isPlaying,
  isSuperAdmin,
  onClose,
}: ReaderSettingsPanelProps) {
  const { loaded, voice, options, setVoice } = useVoiceSetting(isSuperAdmin)
  const speedLabelId = `${id}-speed-label`
  const voiceId = `${id}-voice`
  const voiceNoteId = `${id}-voice-note`

  return (
    <div
      id={id}
      role="group"
      aria-label="Reading settings"
      onKeyDown={(event) => {
        // An Escape already used up inside the panel is not a request to close it.
        if (event.key === 'Escape' && !event.defaultPrevented) onClose()
      }}
      // The one part of the bar that gives way on a short screen (see the bar).
      className="mb-2 min-h-16 space-y-2 overflow-y-auto overscroll-contain rounded-lg border border-border bg-background p-2.5 text-sm"
    >
      <div className="flex items-center gap-3">
        <span id={speedLabelId} className="w-12 shrink-0 text-muted-foreground">
          Speed
        </span>
        <div
          role="group"
          aria-labelledby={speedLabelId}
          className="grid min-w-0 flex-1 grid-cols-5 divide-x divide-border overflow-hidden rounded-md border border-border"
        >
          {RATE_PRESETS.map((preset) => {
            const current = preset === rate
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={current}
                onClick={() => onRateChange(preset)}
                className={cn(
                  'min-h-11 min-w-0 tabular-nums transition-colors',
                  // Inset: the group clips whatever is drawn outside a button.
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                  current
                    ? 'bg-primary font-bold text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                {formatRate(preset)}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label htmlFor={voiceId} className="w-12 shrink-0 text-muted-foreground">
          Voice
        </label>
        <select
          id={voiceId}
          value={voice ?? ''}
          onChange={(event) => setVoice(event.target.value)}
          disabled={!loaded}
          aria-describedby={isPlaying ? voiceNoteId : undefined}
          className="min-h-11 min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <VoiceOptions options={options} />
        </select>
      </div>
      {/* The running session keeps the voice it started with. */}
      {isPlaying && (
        <p id={voiceNoteId} className="pl-[3.75rem] text-xs text-muted-foreground">
          Applies from the next Play
        </p>
      )}

      <div className="flex justify-end">
        <Link
          href="/me#voice"
          className="inline-flex min-h-11 items-center px-1 underline underline-offset-4"
        >
          All voice settings
        </Link>
      </div>
    </div>
  )
}

export default ReaderSettingsPanel
