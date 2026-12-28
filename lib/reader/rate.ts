import { readStorage, writeStorage } from '@/lib/tts/voices'

/** The reading speeds on offer, as media element playback rates. */
export const RATE_PRESETS = [0.8, 1, 1.2, 1.5, 2] as const
export type ReadingRate = (typeof RATE_PRESETS)[number]

export const TTS_RATE_STORAGE_KEY = 'tts-rate'

/** The stored reading speed; 1 when it is missing or is not a preset. */
export function readRate(): ReadingRate {
  const stored = readStorage(TTS_RATE_STORAGE_KEY)
  return RATE_PRESETS.find((preset) => String(preset) === stored) ?? 1
}

export function writeRate(rate: ReadingRate): void {
  writeStorage(TTS_RATE_STORAGE_KEY, String(rate))
}

/** `1.2` → `1.2×`. */
export function formatRate(rate: number): string {
  return `${rate}×`
}
