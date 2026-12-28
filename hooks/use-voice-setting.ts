'use client'

import { listVoices, type VoiceInfo } from 'anytts'
import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'

import { resolveStoredVoice } from '@/lib/tts/client'
import {
  OMNIVOICE_CHANGE_EVENT,
  OMNIVOICE_PROBE_MS,
  fetchRelayVoices,
  isOmniVoiceConfigured,
  probeRelay,
  readOmniVoiceSettings,
  writeOmniVoiceSettings,
  type OmniVoiceSettings,
} from '@/lib/tts/omnivoice'
import {
  DEFAULT_TTS_ENGINE,
  DEFAULT_TTS_VOICE,
  TTS_VOICE_CHANGE_EVENT,
  getStoredTtsEngine,
  getStoredTtsVoice,
  readStoredTtsVoice,
  setStoredTtsVoice,
} from '@/lib/tts/voices'

/**
 * The stored voices as React state, shared by every place that shows them: the
 * settings card on `/me` and the reader's settings panel. Browser storage is
 * the single source of truth; each hook re-reads it on the same-tab change
 * event and on `storage` from other tabs.
 */

export type VoiceChoice = { id: string; label: string; group: string }

function languageName(language: string): string {
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' }).of(language) ?? language
  } catch {
    return language
  }
}

/** Catalog order; `group` is the language (locale prefix) in English. */
function toChoices(voices: readonly VoiceInfo[]): VoiceChoice[] {
  const names = new Map<string, string>()
  return voices.map(({ id, label, locale }) => {
    const language = locale.split('-')[0]
    let group = names.get(language)
    if (group === undefined) {
      group = languageName(language)
      names.set(language, group)
    }
    return { id, label, group }
  })
}

function subscribeTo(event: string) {
  return (listener: () => void) => {
    window.addEventListener(event, listener)
    window.addEventListener('storage', listener)
    return () => {
      window.removeEventListener(event, listener)
      window.removeEventListener('storage', listener)
    }
  }
}

const subscribeEdgeVoice = subscribeTo(TTS_VOICE_CHANGE_EVENT)
const subscribeOmniVoice = subscribeTo(OMNIVOICE_CHANGE_EVENT)
const subscribeNever = () => () => {}

/** False on the server and while hydrating, when storage cannot be read yet. */
function useStorageLoaded(): boolean {
  return useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )
}

/** The voice under `tts-voice`, with the catalog of the stored engine (Edge is the only one). */
export function useEdgeVoice() {
  const engine = useSyncExternalStore(
    subscribeEdgeVoice,
    getStoredTtsEngine,
    () => DEFAULT_TTS_ENGINE
  )
  const stored = useSyncExternalStore(subscribeEdgeVoice, readStoredTtsVoice, () => null)
  const voice = useSyncExternalStore(
    subscribeEdgeVoice,
    getStoredTtsVoice,
    () => DEFAULT_TTS_VOICE
  )
  const options = useMemo(() => toChoices(listVoices(engine)), [engine])

  // A stored voice outside the catalog is replaced in storage too, here and
  // never during render.
  useEffect(() => {
    const resolved = resolveStoredVoice(engine, stored)
    if (resolved.fellBack) setStoredTtsVoice(resolved.voice)
  }, [engine, stored])

  return { engine, voice, options, setVoice: setStoredTtsVoice }
}

// --- The relay's catalog ---------------------------------------------------

/** `undefined` while the relay is being asked, null when it is unreachable. */
type RelayAnswer = VoiceInfo[] | null | undefined

interface RelayLoad {
  answer: RelayAnswer
  listeners: Set<() => void>
  stop: () => void
}

/**
 * One load per relay URL, shared by all mounted consumers and dropped with the
 * last of them, so mounting together sends one probe and a later mount asks again.
 */
const relayLoads = new Map<string, RelayLoad>()

/**
 * `/health` and `/voices` run in parallel, and the catalog is aborted after
 * OMNIVOICE_PROBE_MS, so a relay that hangs on `/voices` settles as unreachable.
 */
function startRelayLoad(url: string): RelayLoad {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), OMNIVOICE_PROBE_MS)
  const load: RelayLoad = {
    answer: undefined,
    listeners: new Set(),
    stop: () => {
      clearTimeout(timer)
      controller.abort()
    },
  }
  void Promise.all([
    probeRelay(url),
    fetchRelayVoices(url, controller.signal).catch(() => null),
  ]).then(([healthy, voices]) => {
    clearTimeout(timer)
    // Dropped meanwhile (and possibly started anew): this answer is stale.
    if (relayLoads.get(url) !== load) return
    load.answer = healthy && voices && voices.length > 0 ? voices : null
    for (const listener of load.listeners) listener()
  })
  return load
}

function subscribeRelay(url: string, listener: () => void): () => void {
  let load = relayLoads.get(url)
  if (!load) {
    load = startRelayLoad(url)
    relayLoads.set(url, load)
  }
  const joined = load
  joined.listeners.add(listener)
  return () => {
    joined.listeners.delete(listener)
    if (joined.listeners.size > 0) return
    joined.stop()
    if (relayLoads.get(url) === joined) relayLoads.delete(url)
  }
}

// --- OmniVoice --------------------------------------------------------------

const OMNIVOICE_OFF: OmniVoiceSettings = { enabled: false, relayUrl: null, voice: null }
let settingsSnapshot = OMNIVOICE_OFF

/** The stored settings, as the same object for as long as they are equal. */
function getOmniVoiceSnapshot(): OmniVoiceSettings {
  const next = readOmniVoiceSettings()
  if (
    next.enabled !== settingsSnapshot.enabled ||
    next.relayUrl !== settingsSnapshot.relayUrl ||
    next.voice !== settingsSnapshot.voice
  ) {
    settingsSnapshot = next
  }
  return settingsSnapshot
}

const getOmniVoiceOff = () => OMNIVOICE_OFF

export type RelayStatus = 'off' | 'not-configured' | 'checking' | 'reachable' | 'unreachable'

/**
 * The OmniVoice settings with the relay's live catalog, which is null unless
 * the relay answered. `active: false` (not the owner) reads as switched off, so
 * it never probes.
 */
export function useOmniVoice(active: boolean) {
  const settings = useSyncExternalStore(
    subscribeOmniVoice,
    active ? getOmniVoiceSnapshot : getOmniVoiceOff,
    getOmniVoiceOff
  )
  const usableUrl = isOmniVoiceConfigured(settings) ? settings.relayUrl : null
  const subscribe = useCallback(
    (listener: () => void) => (usableUrl ? subscribeRelay(usableUrl, listener) : () => {}),
    [usableUrl]
  )
  const answer = useSyncExternalStore<RelayAnswer>(
    subscribe,
    () => (usableUrl ? relayLoads.get(usableUrl)?.answer : undefined),
    () => undefined
  )
  const catalog = answer ?? null

  let status: RelayStatus = 'off'
  if (settings.enabled) {
    if (!usableUrl) status = 'not-configured'
    else if (answer === undefined) status = 'checking'
    else status = answer ? 'reachable' : 'unreachable'
  }

  // A saved voice the relay no longer has reads as its first one. Without a
  // catalog there is nothing to check it against, so it stays as saved.
  const voice =
    !catalog || catalog.some((entry) => entry.id === settings.voice)
      ? settings.voice
      : catalog[0].id
  // The fallback is written back here, never during render.
  useEffect(() => {
    if (voice !== settings.voice) writeOmniVoiceSettings({ voice })
  }, [voice, settings.voice])

  const options = useMemo(() => (catalog ? toChoices(catalog) : []), [catalog])

  return { settings, status, catalog, voice, options }
}

// --- The voice of the next Play ---------------------------------------------

/**
 * The voice the next Play will use, for the engine the viewer's settings
 * select: OmniVoice for the owner once its relay has answered, Edge otherwise.
 * While the relay is still being asked, or is down, the Edge voices are offered,
 * so there is always something to choose from.
 */
export function useVoiceSetting(isSuperAdmin: boolean): {
  loaded: boolean
  voice: string | null
  options: VoiceChoice[]
  setVoice(id: string): void
} {
  const loaded = useStorageLoaded()
  const edge = useEdgeVoice()
  const omniVoice = useOmniVoice(isSuperAdmin)
  const { catalog } = omniVoice
  const current = catalog ? omniVoice : edge

  const setVoice = useCallback(
    (id: string) => {
      // By catalog, not by engine alone: a list opened just before the relay
      // answered still holds Edge voices, and storage refuses unknown ones.
      if (catalog?.some((entry) => entry.id === id)) writeOmniVoiceSettings({ voice: id })
      else setStoredTtsVoice(id)
    },
    [catalog]
  )

  return { loaded, voice: loaded ? current.voice : null, options: current.options, setVoice }
}
