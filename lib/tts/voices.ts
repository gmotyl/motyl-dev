import { listEngines, listVoices, type EngineInfo } from 'anytts'

export const TTS_VOICE_STORAGE_KEY = 'tts-voice'
export const TTS_ENGINE_STORAGE_KEY = 'tts-engine'
export const TTS_VOICE_CHANGE_EVENT = 'tts-voice-change'
export const DEFAULT_TTS_VOICE = 'en-AU-WilliamMultilingualNeural'
export const DEFAULT_TTS_ENGINE = 'edge'

/** A voice id from the anytts catalog of the chosen engine. */
export type TtsVoice = string

function getBrowserStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    return window.localStorage
  } catch {
    return null
  }
}

/** Reads a browser preference; null when it is absent or storage is unavailable. */
export function readStorage(key: string): string | null {
  try {
    return getBrowserStorage()?.getItem(key) ?? null
  } catch {
    return null
  }
}

/** Writes a browser preference; false, and nothing else, when storage is unavailable. */
export function writeStorage(key: string, value: string): boolean {
  try {
    const storage = getBrowserStorage()
    storage?.setItem(key, value)
    return storage !== null
  } catch {
    // Preferences remain usable when browser storage is unavailable.
    return false
  }
}

/**
 * The engines motyl offers. anytts 0.6 registers keyed and relay engines too
 * (elevenlabs, openai, cascade, ...), but readers only ever pick Edge here; a
 * stored id for any other engine reads back as the default.
 */
export const MOTYL_ENGINES: readonly EngineInfo[] = Object.freeze(
  listEngines().filter((engine) => engine.id === DEFAULT_TTS_ENGINE)
)

function isKnownEngine(value: string | null): value is string {
  return value !== null && MOTYL_ENGINES.some((engine) => engine.id === value)
}

function isCatalogVoice(engine: string, value: string | null): value is string {
  return value !== null && listVoices(engine).some((voice) => voice.id === value)
}

/** A chosen voice storage did not take: it holds for this page, so the next Play still uses it. */
let unsavedVoice: string | null = null

/** The raw stored voice id, unchecked — for the `resolveStoredVoice` pass of the voice setting. */
export function readStoredTtsVoice(): string | null {
  return unsavedVoice ?? readStorage(TTS_VOICE_STORAGE_KEY)
}

export function getStoredTtsEngine(): string {
  const stored = readStorage(TTS_ENGINE_STORAGE_KEY)
  return isKnownEngine(stored) ? stored : DEFAULT_TTS_ENGINE
}

/** Tells every mounted reader of the voice, or of its engine, to read it again. */
function notifyVoiceChange(): void {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(TTS_VOICE_CHANGE_EVENT))
}

export function setStoredTtsEngine(value: string): string {
  if (!isKnownEngine(value)) return getStoredTtsEngine()

  writeStorage(TTS_ENGINE_STORAGE_KEY, value)
  notifyVoiceChange()
  return value
}

/**
 * The stored voice when it is in the chosen engine's catalog, else the default.
 * Synthesis rejects a voice outside the catalog (`unknown-voice`), so a stale
 * id saved by an older build must never reach it; this check needs no anytts
 * instance and matches `resolveVoice` with `voices.default` = the default voice.
 */
export function getStoredTtsVoice(): TtsVoice {
  const stored = readStoredTtsVoice()
  return isCatalogVoice(getStoredTtsEngine(), stored) ? stored : DEFAULT_TTS_VOICE
}

export function setStoredTtsVoice(value: string): TtsVoice {
  if (!isCatalogVoice(getStoredTtsEngine(), value)) return getStoredTtsVoice()

  unsavedVoice = writeStorage(TTS_VOICE_STORAGE_KEY, value) ? null : value
  notifyVoiceChange()
  return value
}
