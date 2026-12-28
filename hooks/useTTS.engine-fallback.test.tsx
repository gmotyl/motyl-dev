import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TtsError } from 'anytts'

import { useTTS } from './useTTS'
import { useContinuousReader } from './use-continuous-reader'
import { configureOmniVoice, synthesizeSpeech } from '@/lib/tts/client'
import {
  OMNIVOICE_PROBE_MS,
  fetchRelayVoices,
  probeRelay,
  writeOmniVoiceSettings,
} from '@/lib/tts/omnivoice'
import { sectionKey, splitIntoSpeechUnits, type SpeechSection } from '@/lib/tts/speech'
import { DEFAULT_TTS_VOICE, setStoredTtsVoice } from '@/lib/tts/voices'
import { READER_LOG_FLAG, clearReaderLog, readReaderLog } from '@/lib/reader/diagnostic-log'
import type { SeamReport } from '@/lib/reader/seam-report'

/**
 * The session engine inside the reader: chosen at Play by probing the
 * OmniVoice relay, and moved OmniVoice -> Edge for the rest of the session when
 * a unit fails. Synthesis and the relay calls are mocked; the settings are the
 * real localStorage-backed ones. The carrier is the mocked-`MediaSource` one
 * from `useTTS.mse.test.tsx`, whose append order is the play order.
 */

vi.mock('@/lib/tts/client', () => ({
  synthesizeSpeech: vi.fn(async () => new ArrayBuffer(8)),
  prefetchSpeech: vi.fn(),
  restartStalledSynthesis: vi.fn(() => false),
  configureOmniVoice: vi.fn(),
}))

const relay = vi.hoisted(() => ({
  url: 'https://spock.example.ts.net',
  catalog: [
    { id: 'krystyna1', label: 'Krystyna', locale: 'pl-PL', gender: 'female' as const, multilingual: false },
    { id: 'marek2', label: 'Marek', locale: 'pl-PL', gender: 'male' as const, multilingual: false },
  ],
}))

// Only the network calls are faked; settings and `isOmniVoiceConfigured` are real.
vi.mock('@/lib/tts/omnivoice', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/tts/omnivoice')>()
  return {
    ...actual,
    probeRelay: vi.fn(async () => true),
    fetchRelayVoices: vi.fn(async () => relay.catalog),
  }
})

const mse = vi.hoisted(() => ({
  available: true,
  spanSeconds: 10,
  created: 0,
  appended: [] as number[],
  start: 0,
  end: 0,
}))

vi.mock('@/lib/reader/mse-carrier', () => ({
  isMseAudioSupported: vi.fn(() => mse.available),
  createMseCarrier: vi.fn(() => {
    mse.created += 1
    mse.appended = []
    mse.start = 0
    mse.end = 0
    return {
      src: `mse:mock/${mse.created}`,
      append: async (index: number) => {
        mse.appended.push(index)
        mse.end += mse.spanSeconds
      },
      evictBefore: async (time: number) => {
        mse.start = time
      },
      report: (): SeamReport => ({
        contiguous: true,
        ranges: mse.appended.length === 0 ? [] : [[mse.start, mse.end] as const],
        bufferedDuration: mse.end - mse.start,
        contentDuration: mse.end - mse.start,
        expectedDuration: 0,
        drift: 0,
        gapsAtBoundaries: [],
      }),
      dispose: () => {},
    }
  }),
}))

// Exercised in their own suites; spies here so nothing reaches navigator.
vi.mock('./use-media-session', () => ({ useMediaSession: vi.fn() }))
vi.mock('./useWakeLock', () => ({
  useWakeLock: vi.fn(() => ({
    isSupported: true,
    isActive: false,
    requestWakeLock: vi.fn().mockResolvedValue(undefined),
    releaseWakeLock: vi.fn().mockResolvedValue(undefined),
  })),
}))

let mediaCurrentTime = 0
let mediaPaused = true

const mediaProto = HTMLMediaElement.prototype
let patchedDescriptors: Array<[string, PropertyDescriptor | undefined]> = []

const patchProto = (name: string, descriptor: PropertyDescriptor) => {
  patchedDescriptors.push([name, Object.getOwnPropertyDescriptor(mediaProto, name)])
  Object.defineProperty(mediaProto, name, { configurable: true, ...descriptor })
}

const restoreProto = () => {
  for (const [name, descriptor] of patchedDescriptors) {
    if (descriptor) Object.defineProperty(mediaProto, name, descriptor)
    else delete (mediaProto as unknown as Record<string, unknown>)[name]
  }
  patchedDescriptors = []
}

const originalCreateObjectURL = URL.createObjectURL
const originalRevokeObjectURL = URL.revokeObjectURL

const currentAudio = () => document.querySelectorAll('audio')[0] as HTMLAudioElement

const settle = async (turns = 10) => {
  await act(async () => {
    for (let i = 0; i < turns; i += 1) await Promise.resolve()
  })
}

const emitTimeUpdate = async (currentTime: number) => {
  mediaCurrentTime = currentTime
  await act(async () => {
    currentAudio().dispatchEvent(new Event('timeupdate'))
    for (let i = 0; i < 6; i += 1) await Promise.resolve()
  })
}

const EDGE_VOICE = 'pl-PL-MarekNeural'
const UNITS = ['unit zero', 'unit one', 'unit two', 'unit three']

const configureRelay = () =>
  writeOmniVoiceSettings({ enabled: true, relayUrl: relay.url, voice: 'krystyna1' })

/** Every synthesis request so far as `[text, engine, voice, priority]`. */
const requests = () =>
  vi
    .mocked(synthesizeSpeech)
    .mock.calls.map(([text, options]) => [
      text,
      options?.engine ?? 'edge',
      options?.voice,
      options?.priority ?? 'play',
    ])

/** OmniVoice synthesizes only `texts`; every other OmniVoice request fails. */
const omniVoiceServes = (texts: readonly string[]) => {
  vi.mocked(synthesizeSpeech).mockImplementation(async (text, options) => {
    if (options?.engine === 'openai' && !texts.includes(text)) {
      throw new TtsError('network', 'relay connection lost')
    }
    return new ArrayBuffer(8)
  })
}

beforeEach(() => {
  mediaCurrentTime = 0
  mediaPaused = true
  mse.available = true
  mse.created = 0
  mse.appended = []
  mse.start = 0
  mse.end = 0
  document.querySelectorAll('audio').forEach((el) => el.remove())
  window.localStorage.clear()
  window.localStorage.setItem(READER_LOG_FLAG, '1')
  clearReaderLog()

  vi.mocked(synthesizeSpeech).mockReset()
  vi.mocked(synthesizeSpeech).mockImplementation(async () => new ArrayBuffer(8))
  vi.mocked(probeRelay).mockReset()
  vi.mocked(probeRelay).mockImplementation(async () => true)
  vi.mocked(fetchRelayVoices).mockReset()
  vi.mocked(fetchRelayVoices).mockImplementation(async () => relay.catalog)

  patchProto('play', {
    value: vi.fn(() => {
      mediaPaused = false
      return Promise.resolve()
    }),
    writable: true,
  })
  patchProto('pause', {
    value: vi.fn(() => {
      mediaPaused = true
    }),
    writable: true,
  })
  patchProto('load', { value: vi.fn(), writable: true })
  patchProto('paused', { get: () => mediaPaused })
  patchProto('currentTime', {
    get: () => mediaCurrentTime,
    set: (value: number) => {
      mediaCurrentTime = value
    },
  })
  patchProto('duration', { get: () => mse.end })
  patchProto('src', {
    get(this: HTMLElement) {
      return this.getAttribute('src') ?? ''
    },
    set(this: HTMLElement, value: string) {
      mediaCurrentTime = 0
      this.setAttribute('src', value)
    },
  })

  let nextUrl = 0
  URL.createObjectURL = vi.fn(() => `blob:mock/${(nextUrl += 1)}`) as unknown as typeof URL.createObjectURL
  URL.revokeObjectURL = vi.fn() as unknown as typeof URL.revokeObjectURL

  vi.stubGlobal('requestAnimationFrame', () => 1)
  vi.stubGlobal('cancelAnimationFrame', vi.fn())
})

afterEach(() => {
  cleanup()
  restoreProto()
  URL.createObjectURL = originalCreateObjectURL
  URL.revokeObjectURL = originalRevokeObjectURL
  vi.unstubAllGlobals()
  vi.clearAllMocks()
  window.localStorage.clear()
  clearReaderLog()
  document.querySelectorAll('audio').forEach((el) => el.remove())
})

describe('session engine in useTTS', () => {
  it('a failed OmniVoice unit is replayed on edge without counting a failure', async () => {
    configureRelay()
    omniVoiceServes([UNITS[0]])
    const onError = vi.fn()

    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS, onError })
    )
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2, 3]))
    await settle()

    // The session started on OmniVoice with its stored voice, and the relay
    // client was configured with the catalog the relay served at Play.
    expect(configureOmniVoice).toHaveBeenCalledWith({ relayUrl: relay.url, catalog: relay.catalog })
    expect(requests()[0]).toEqual([UNITS[0], 'openai', 'krystyna1', 'play'])

    // Unit 1 failed on OmniVoice and was asked of Edge at once, with the Edge voice.
    const unitOne = requests().filter(([text]) => text === UNITS[1])
    expect(unitOne[0]).toEqual([UNITS[1], 'openai', 'krystyna1', 'play'])
    expect(unitOne[unitOne.length - 1]).toEqual([UNITS[1], 'edge', EDGE_VOICE, 'play'])
    // Everything that settled after the switch is Edge.
    const lastOpenAi = requests().map(([, engine]) => engine).lastIndexOf('openai')
    expect(requests().slice(lastOpenAi + 1).every(([, engine]) => engine === 'edge')).toBe(true)

    // The switch is logged, and no unit counted as failed: nothing was
    // skipped, nothing was given up on, and playback runs on in order.
    const log = readReaderLog()
    expect(log.filter((entry) => entry.type === 'engine-fallback').map((entry) => entry.detail))
      .toEqual(['1: network'])
    expect(log.some((entry) => entry.type === 'synthesis-failed')).toBe(false)
    expect(onError).not.toHaveBeenCalled()
    expect(result.current.isPlaying).toBe(true)
    expect(result.current.engine).toBe('edge')
    expect(result.current.engineFallback).toBe(true)
  })

  it('the next Play probes again and clears the fallback', async () => {
    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
    )

    // Session 1, OmniVoice not configured: no probe, plain Edge, no marker.
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended.length).toBeGreaterThan(0))
    expect(probeRelay).not.toHaveBeenCalled()
    expect(requests()[0]).toEqual([UNITS[0], 'edge', EDGE_VOICE, 'play'])
    expect(result.current.engineFallback).toBe(false)
    act(() => result.current.stop())

    // Session 2, configured but the relay does not answer: Edge, marked.
    configureRelay()
    vi.mocked(probeRelay).mockImplementation(async () => false)
    vi.mocked(synthesizeSpeech).mockClear()
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(result.current.engineFallback).toBe(true))
    expect(probeRelay).toHaveBeenCalledTimes(1)
    expect(configureOmniVoice).not.toHaveBeenCalled()
    expect(requests()[0]).toEqual([UNITS[0], 'edge', EDGE_VOICE, 'play'])
    expect(result.current.engine).toBe('edge')
    act(() => result.current.stop())

    // Session 3, the relay is back: a new probe, OmniVoice, marker gone.
    vi.mocked(probeRelay).mockImplementation(async () => true)
    vi.mocked(synthesizeSpeech).mockClear()
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(result.current.engine).toBe('openai'))
    expect(probeRelay).toHaveBeenCalledTimes(2)
    expect(result.current.engineFallback).toBe(false)
    expect(requests()[0]).toEqual([UNITS[0], 'openai', 'krystyna1', 'play'])
    expect(requests().every(([, engine]) => engine === 'openai')).toBe(true)
  })
})

/** A promise settled from the test, to hold a relay call or a synthesis open. */
const deferred = <T,>() => {
  let resolve!: (value: T) => void
  let reject!: (error: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

const fallbackLog = () => readReaderLog().filter((entry) => entry.type === 'engine-fallback')
const sessionEngineLog = () =>
  readReaderLog()
    .filter((entry) => entry.type === 'session-engine')
    .map((entry) => entry.detail)

describe('session engine edges in useTTS', () => {
  it('a pause during an OmniVoice synthesis that then aborts keeps the engine', async () => {
    configureRelay()
    const held = deferred<ArrayBuffer>()
    vi.mocked(synthesizeSpeech).mockImplementation(async (text, options) => {
      if (options?.engine === 'openai' && text === UNITS[0] && held) {
        return held.promise
      }
      return new ArrayBuffer(8)
    })

    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
    )
    act(() => {
      void result.current.play()
    })
    await waitFor(() => expect(requests()[0]).toEqual([UNITS[0], 'openai', 'krystyna1', 'play']))

    // Paused while unit 0 is on the relay; the synthesis then rejects with the abort.
    act(() => result.current.pause())
    await act(async () => {
      held.reject(new DOMException('Aborted', 'AbortError'))
      for (let i = 0; i < 10; i += 1) await Promise.resolve()
    })

    // The abort said nothing about the relay: no switch, nothing logged.
    expect(result.current.engine).toBe('openai')
    expect(result.current.engineVoice).toBe('krystyna1')
    expect(result.current.engineFallback).toBe(false)
    expect(fallbackLog()).toEqual([])
    expect(requests().some(([, engine]) => engine === 'edge')).toBe(false)

    // Resumed, the units are still asked of OmniVoice with its voice.
    vi.mocked(synthesizeSpeech).mockClear()
    vi.mocked(synthesizeSpeech).mockImplementation(async () => new ArrayBuffer(8))
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended.length).toBeGreaterThan(0))
    await settle()
    expect(requests().length).toBeGreaterThan(0)
    expect(requests().every(([, engine, voice]) => engine === 'openai' && voice === 'krystyna1'))
      .toBe(true)
    expect(fallbackLog()).toEqual([])
  })

  it('OmniVoice disabled after an openai or fallback session: plain edge, no probe', async () => {
    configureRelay()
    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
    )

    // Session 1 on OmniVoice.
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(result.current.engine).toBe('openai'))
    act(() => result.current.stop())

    // Session 2 falls back: the relay does not answer.
    vi.mocked(probeRelay).mockImplementation(async () => false)
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(result.current.engineFallback).toBe(true))
    act(() => result.current.stop())
    expect(probeRelay).toHaveBeenCalledTimes(2)

    // OmniVoice switched off in the settings: Play is plain Edge, unmarked, unprobed.
    writeOmniVoiceSettings({ enabled: false })
    vi.mocked(synthesizeSpeech).mockClear()
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(requests().length).toBeGreaterThan(0))
    expect(probeRelay).toHaveBeenCalledTimes(2)
    expect(fetchRelayVoices).toHaveBeenCalledTimes(2)
    expect(result.current.engine).toBe('edge')
    expect(result.current.engineVoice).toBeNull()
    expect(result.current.engineFallback).toBe(false)
    expect(requests().every(([, engine, voice]) => engine === 'edge' && voice === EDGE_VOICE))
      .toBe(true)
  })

  it('a probe that answers after Pause configures and plays nothing', async () => {
    configureRelay()
    const health = deferred<boolean>()
    vi.mocked(probeRelay).mockImplementation(() => health.promise)

    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
    )
    act(() => {
      void result.current.play()
    })
    await waitFor(() => expect(probeRelay).toHaveBeenCalledTimes(1))
    expect(result.current.isBuffering).toBe(true)

    act(() => result.current.pause())
    await act(async () => {
      health.resolve(true)
      for (let i = 0; i < 10; i += 1) await Promise.resolve()
    })
    await settle()

    expect(configureOmniVoice).not.toHaveBeenCalled()
    expect(synthesizeSpeech).not.toHaveBeenCalled()
    expect(sessionEngineLog()).toEqual([])
    expect(result.current.engine).toBe('edge')
    expect(result.current.isPlaying).toBe(false)
    expect(result.current.isBuffering).toBe(false)
  })

  it('a stale probe that answers after a new Play leaves the new session alone', async () => {
    configureRelay()
    const stale = deferred<boolean>()
    vi.mocked(probeRelay).mockImplementationOnce(() => stale.promise)

    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
    )
    act(() => {
      void result.current.play()
    })
    await waitFor(() => expect(probeRelay).toHaveBeenCalledTimes(1))
    act(() => result.current.pause())

    // A new Play probes afresh and gets OmniVoice.
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(result.current.engine).toBe('openai'))
    expect(configureOmniVoice).toHaveBeenCalledTimes(1)

    // The first probe now answers "unhealthy": it belongs to a session that is over.
    await act(async () => {
      stale.resolve(false)
      for (let i = 0; i < 10; i += 1) await Promise.resolve()
    })
    await settle()

    expect(sessionEngineLog()).toEqual(['openai krystyna1'])
    expect(configureOmniVoice).toHaveBeenCalledTimes(1)
    expect(result.current.engine).toBe('openai')
    expect(result.current.engineFallback).toBe(false)
    expect(result.current.isPlaying).toBe(true)
    expect(requests().every(([, engine]) => engine === 'openai')).toBe(true)
  })

  it('an empty relay catalog falls back to edge', async () => {
    configureRelay()
    vi.mocked(fetchRelayVoices).mockImplementation(async () => [])

    const { result } = renderHook(() =>
      useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
    )
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(requests().length).toBeGreaterThan(0))

    expect(configureOmniVoice).not.toHaveBeenCalled()
    expect(sessionEngineLog()).toEqual(['edge (fallback)'])
    expect(result.current.engine).toBe('edge')
    expect(result.current.engineFallback).toBe(true)
    expect(requests().every(([, engine, voice]) => engine === 'edge' && voice === EDGE_VOICE))
      .toBe(true)
  })

  it('the /voices fetch is aborted at the probe budget', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    try {
      configureRelay()
      let voicesSignal: AbortSignal | undefined
      vi.mocked(fetchRelayVoices).mockImplementation((_url, signal) => {
        voicesSignal = signal
        return new Promise((_resolve, reject) => {
          signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')))
        })
      })

      const { result } = renderHook(() =>
        useTTS(UNITS.join(' '), { voice: EDGE_VOICE, units: UNITS })
      )
      act(() => {
        void result.current.play()
      })
      await act(async () => {
        await vi.advanceTimersByTimeAsync(0)
      })
      expect(fetchRelayVoices).toHaveBeenCalledWith(relay.url, expect.any(AbortSignal))
      expect(voicesSignal?.aborted).toBe(false)

      await act(async () => {
        await vi.advanceTimersByTimeAsync(OMNIVOICE_PROBE_MS - 1)
      })
      expect(voicesSignal?.aborted).toBe(false)
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1)
      })
      expect(voicesSignal?.aborted).toBe(true)

      await act(async () => {
        await vi.advanceTimersByTimeAsync(0)
      })
      expect(result.current.engine).toBe('edge')
      expect(result.current.engineFallback).toBe(true)
      expect(sessionEngineLog()).toEqual(['edge (fallback)'])
    } finally {
      vi.useRealTimers()
    }
  })
})

/** Two speech units per section (title, one punctuation-free paragraph). */
const makeItem = (index: number): SpeechSection => ({
  sourceSlug: `news-${index}`,
  sourceTitle: `Article ${index}`,
  title: `Section ${index}`,
  markdown: `## Section ${index}\n\n${String.fromCharCode(97 + index)}${'x'.repeat(210)}`,
  ordinal: index,
  startLine: 1,
  speechText: `prepared speech ${index}`,
  key: sectionKey(`news-${index}`, index),
})

const unitTexts = (item: SpeechSection) => splitIntoSpeechUnits(item).map((unit) => unit.text)

describe('session engine in the continuous reader', () => {
  it('warm-ahead of an openai session speaks with the OmniVoice voice', async () => {
    configureRelay()
    const items = [makeItem(0), makeItem(1)]
    const section1 = unitTexts(items[1])

    const { result } = renderHook(() => useContinuousReader(items))
    act(() => result.current.play())
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    await settle()
    expect(result.current.engineFallback).toBe(false)

    const warms = () => requests().filter(([, , , priority]) => priority === 'warm')
    await waitFor(() => expect(warms().map(([text]) => text)).toEqual(section1))
    expect(warms().every(([, engine, voice]) => engine === 'openai' && voice === 'krystyna1'))
      .toBe(true)
    expect(warms().some(([, , voice]) => voice === DEFAULT_TTS_VOICE)).toBe(false)
  })

  it('warm-ahead follows the session engine after a switch', async () => {
    configureRelay()
    const items = [makeItem(0), makeItem(1)]
    const [title0, body0] = unitTexts(items[0])
    const section1 = unitTexts(items[1])
    // OmniVoice reads the first title and then dies.
    omniVoiceServes([title0])

    const { result } = renderHook(() => useContinuousReader(items))
    act(() => result.current.play())
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    await settle()

    expect(requests()[0]).toEqual([title0, 'openai', 'krystyna1', 'play'])
    expect(requests().filter(([text]) => text === body0).at(-1)).toEqual([
      body0,
      'edge',
      DEFAULT_TTS_VOICE,
      'play',
    ])
    expect(result.current.engineFallback).toBe(true)

    // Section 0 is fully buffered, so warm-ahead warms section 1 — on Edge.
    const warms = () => requests().filter(([, , , priority]) => priority === 'warm')
    await waitFor(() => expect(warms().map(([text]) => text)).toEqual(section1))
    expect(warms().every(([, engine, voice]) => engine === 'edge' && voice === DEFAULT_TTS_VOICE))
      .toBe(true)

    // The handoff keeps the session's engine: section 1 is read on Edge, with
    // no new probe and the marker still up.
    await emitTimeUpdate(12)
    await emitTimeUpdate(2 * mse.spanSeconds - 0.05)
    await waitFor(() => expect(result.current.currentIndex).toBe(1))
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2, 3]))
    expect(probeRelay).toHaveBeenCalledTimes(1)
    expect(result.current.engineFallback).toBe(true)
    expect(
      requests()
        .filter(([text, , , priority]) => section1.includes(text as string) && priority === 'play')
        .every(([, engine]) => engine === 'edge')
    ).toBe(true)
  })
})

describe('a voice chosen while the continuous reader is mounted', () => {
  const CHOSEN = 'pl-PL-ZofiaNeural'
  const items = [makeItem(0), makeItem(1), makeItem(2)]

  /** `[text, voice]` of every request since the last clear. */
  const spoken = () => requests().map(([text, , voice]) => [text, voice])
  const voicesUsed = () => Array.from(new Set(requests().map(([, , voice]) => voice)))

  const startReading = async (queue = items) => {
    const view = renderHook(({ queue: current }) => useContinuousReader(current), {
      initialProps: { queue },
    })
    act(() => view.result.current.play())
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    await settle()
    return view
  }

  it('waits for the next Play, across warm-ahead and the section handoff', async () => {
    const { result } = await startReading()
    vi.mocked(synthesizeSpeech).mockClear()
    act(() => setStoredTtsVoice(CHOSEN))
    // Long enough for a ladder restarted by the change to have warmed something.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 20))
    })

    await emitTimeUpdate(12)
    await emitTimeUpdate(2 * mse.spanSeconds - 0.05)
    await waitFor(() => expect(result.current.currentIndex).toBe(1))
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2, 3]))
    // Section 2 warmed ahead from section 1: still the session's voice.
    await waitFor(() =>
      expect(spoken()).toEqual(
        expect.arrayContaining(unitTexts(items[2]).map((text) => [text, DEFAULT_TTS_VOICE]))
      )
    )
    expect(voicesUsed()).toEqual([DEFAULT_TTS_VOICE])
  })

  it('applies when Play resumes a pause, to the unit under the playhead too', async () => {
    const { result } = await startReading()
    await emitTimeUpdate(12)
    act(() => result.current.pause())
    act(() => setStoredTtsVoice(CHOSEN))
    vi.mocked(synthesizeSpeech).mockClear()
    const sources = mse.created

    act(() => result.current.play())
    // The audio held in the old voice is dropped: a new timeline, from this unit on.
    await waitFor(() => expect(mse.created).toBe(sources + 1))
    await waitFor(() => expect(mse.appended).toEqual([1]))
    await settle()
    expect(spoken()[0]).toEqual([unitTexts(items[0])[1], CHOSEN])
    expect(voicesUsed()).toEqual([CHOSEN])
    expect(result.current.isPlaying).toBe(true)
  })

  it('an OmniVoice voice applies when Play resumes a pause', async () => {
    configureRelay()
    const { result } = await startReading()
    await emitTimeUpdate(12)
    act(() => result.current.pause())
    act(() => {
      writeOmniVoiceSettings({ voice: 'marek2' })
    })
    vi.mocked(synthesizeSpeech).mockClear()

    // Idle again: what is warmed now is for the next Play.
    await waitFor(() => expect(requests().length).toBeGreaterThan(0))
    expect(voicesUsed()).toEqual(['marek2'])

    vi.mocked(synthesizeSpeech).mockClear()
    act(() => result.current.play())
    await waitFor(() => expect(mse.appended).toEqual([1]))
    await settle()
    expect(spoken()[0]).toEqual([unitTexts(items[0])[1], 'marek2'])
  })

  it('warms with the chosen voice while paused', async () => {
    const { result } = await startReading()
    act(() => result.current.pause())
    await settle()
    vi.mocked(synthesizeSpeech).mockClear()
    act(() => setStoredTtsVoice(CHOSEN))
    await waitFor(() => expect(requests().length).toBeGreaterThan(0))
    await settle()
    expect(voicesUsed()).toEqual([CHOSEN])
  })

  it('applies to Play from here', async () => {
    const { result } = await startReading()
    act(() => setStoredTtsVoice(CHOSEN))
    vi.mocked(synthesizeSpeech).mockClear()
    act(() => result.current.playFromHere(2))
    await waitFor(() => expect(result.current.currentIndex).toBe(2))
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    expect(voicesUsed()).toEqual([CHOSEN])
  })

  it('waits when the article being read is marked read and reading moves on', async () => {
    const { result, rerender } = await startReading()
    act(() => setStoredTtsVoice(CHOSEN))
    vi.mocked(synthesizeSpeech).mockClear()

    rerender({ queue: items.slice(1) })
    await waitFor(() => expect(result.current.currentSlug).toBe('news-1'))
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    await settle()
    expect(result.current.isPlaying).toBe(true)
    expect(voicesUsed()).toEqual([DEFAULT_TTS_VOICE])
  })

  it('a session moved to Edge speaks with the Edge voice it started with', async () => {
    configureRelay()
    omniVoiceServes(unitTexts(items[0]))
    const { result } = await startReading()
    act(() => setStoredTtsVoice(CHOSEN))

    await emitTimeUpdate(12)
    await emitTimeUpdate(2 * mse.spanSeconds - 0.05)
    await waitFor(() => expect(result.current.currentIndex).toBe(1))
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2, 3]))
    const edge = requests().filter(([, engine]) => engine === 'edge')
    expect(edge.length).toBeGreaterThan(0)
    expect(edge.every(([, , voice]) => voice === DEFAULT_TTS_VOICE)).toBe(true)
  })

  it('a re-seat while the relay is still being asked asks it again', async () => {
    configureRelay()
    const first = deferred<boolean>()
    vi.mocked(probeRelay).mockImplementationOnce(() => first.promise)
    const { result, rerender } = renderHook(({ queue }) => useContinuousReader(queue), {
      initialProps: { queue: items },
    })
    act(() => result.current.play())
    await settle()

    rerender({ queue: items.slice(1) })
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    expect(probeRelay).toHaveBeenCalledTimes(2)
    expect(
      requests().filter(([, , , priority]) => priority === 'play').every(([, engine]) => engine === 'openai')
    ).toBe(true)
    first.resolve(true)
    await settle()
  })

  describe('against the audio held from an earlier choice', () => {
    /** Paused inside unit 1 of a session that Edge read because the relay was down. */
    const pausedAfterFallback = async () => {
      vi.mocked(probeRelay).mockImplementation(async () => false)
      const view = await startReading()
      expect(view.result.current.engineFallback).toBe(true)
      await emitTimeUpdate(12)
      act(() => view.result.current.pause())
      return view
    }

    /** Play, once what is requested from here on is all that counts. */
    const playAgain = async (result: Awaited<ReturnType<typeof startReading>>['result']) => {
      await settle()
      vi.mocked(synthesizeSpeech).mockClear()
      const sources = mse.created
      act(() => result.current.play())
      await waitFor(() => expect(result.current.isPlaying).toBe(true))
      await settle(30)
      return { rebuilt: mse.created - sources }
    }

    const playRequests = () => requests().filter(([, , , priority]) => priority === 'play')
    const underPlayhead = unitTexts(items[0])[1]

    it('an OmniVoice voice chosen after a fallback applies at Play', async () => {
      configureRelay()
      const { result } = await pausedAfterFallback()
      vi.mocked(probeRelay).mockImplementation(async () => true)
      act(() => {
        writeOmniVoiceSettings({ voice: 'marek2' })
      })

      expect(await playAgain(result)).toEqual({ rebuilt: 1 })
      expect(mse.appended).toEqual([1])
      expect(playRequests()).toEqual([[underPlayhead, 'openai', 'marek2', 'play']])
    })

    it('a choice made during an outage still applies when the relay is back later', async () => {
      configureRelay()
      const { result } = await pausedAfterFallback()
      act(() => {
        writeOmniVoiceSettings({ voice: 'marek2' })
      })

      // Still down: Edge would only speak the same words again.
      expect(await playAgain(result)).toEqual({ rebuilt: 0 })
      act(() => result.current.pause())
      vi.mocked(probeRelay).mockImplementation(async () => true)
      expect(await playAgain(result)).toEqual({ rebuilt: 1 })
      expect(playRequests()).toEqual([[underPlayhead, 'openai', 'marek2', 'play']])
    })

    it('a relay that recovers without a new choice keeps the held audio', async () => {
      configureRelay()
      const { result } = await pausedAfterFallback()
      vi.mocked(probeRelay).mockImplementation(async () => true)

      expect(await playAgain(result)).toEqual({ rebuilt: 0 })
      expect(mse.appended).toEqual([0, 1])
      expect(playRequests()).toEqual([])
    })

    it.each([
      ['none was stored', null],
      ['the stored one is gone', 'removed-voice'],
    ])('the first catalog voice stored because %s is not a choice', async (_, stored) => {
      configureRelay()
      writeOmniVoiceSettings({ voice: stored })
      const { result } = await pausedAfterFallback()
      vi.mocked(probeRelay).mockImplementation(async () => true)
      // What `useOmniVoice` writes once the catalog is there.
      act(() => {
        writeOmniVoiceSettings({ voice: relay.catalog[0].id })
      })

      expect(await playAgain(result)).toEqual({ rebuilt: 0 })
      expect(playRequests()).toEqual([])
    })

    it('OmniVoice switched on for the first time applies at Play', async () => {
      const { result } = await startReading()
      await emitTimeUpdate(12)
      act(() => result.current.pause())
      act(() => {
        configureRelay()
      })

      expect(await playAgain(result)).toEqual({ rebuilt: 1 })
      expect(playRequests()).toEqual([[underPlayhead, 'openai', 'krystyna1', 'play']])
    })

    it('OmniVoice switched off applies at Play, the Edge voice unchanged', async () => {
      configureRelay()
      const { result } = await startReading()
      await emitTimeUpdate(12)
      act(() => result.current.pause())
      act(() => {
        writeOmniVoiceSettings({ enabled: false })
      })

      expect(await playAgain(result)).toEqual({ rebuilt: 1 })
      expect(playRequests()).toEqual([[underPlayhead, 'edge', DEFAULT_TTS_VOICE, 'play']])
    })

    it('a choice already applied does not rebuild again at the next Play', async () => {
      const { result } = await startReading()
      await emitTimeUpdate(12)
      act(() => result.current.pause())
      act(() => setStoredTtsVoice(CHOSEN))
      expect(await playAgain(result)).toEqual({ rebuilt: 1 })

      act(() => result.current.pause())
      expect(await playAgain(result)).toEqual({ rebuilt: 0 })
      expect(playRequests()).toEqual([])
    })

    it('OmniVoice audio is kept when the relay is merely down at the resume', async () => {
      configureRelay()
      const { result } = await startReading()
      await emitTimeUpdate(12)
      act(() => result.current.pause())
      vi.mocked(probeRelay).mockImplementation(async () => false)

      expect(await playAgain(result)).toEqual({ rebuilt: 0 })
      expect(result.current.engineFallback).toBe(true)
      expect(playRequests()).toEqual([])
    })

    it('Edge audio of a fallback is kept when OmniVoice is then switched off', async () => {
      configureRelay()
      const { result } = await pausedAfterFallback()
      act(() => {
        writeOmniVoiceSettings({ enabled: false })
      })

      expect(await playAgain(result)).toEqual({ rebuilt: 0 })
      expect(playRequests()).toEqual([])
    })
  })

  it('applies when a paused article is marked read and Play is pressed', async () => {
    const { result, rerender } = await startReading()
    act(() => result.current.pause())
    act(() => setStoredTtsVoice(CHOSEN))
    rerender({ queue: items.slice(1) })
    await waitFor(() => expect(result.current.currentSlug).toBe('news-1'))
    await settle()
    expect(result.current.isPlaying).toBe(false)
    vi.mocked(synthesizeSpeech).mockClear()

    act(() => result.current.play())
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    await settle()
    expect(voicesUsed()).toEqual([CHOSEN])
  })

  it('an OmniVoice voice waits for the next Play in warm-ahead too', async () => {
    configureRelay()
    const { result } = await startReading()
    vi.mocked(synthesizeSpeech).mockClear()
    act(() => {
      writeOmniVoiceSettings({ voice: 'marek2' })
    })

    await emitTimeUpdate(12)
    await emitTimeUpdate(2 * mse.spanSeconds - 0.05)
    await waitFor(() => expect(result.current.currentIndex).toBe(1))
    // Section 2, warmed ahead from section 1.
    await waitFor(() =>
      expect(requests()).toEqual(
        expect.arrayContaining(
          unitTexts(items[2]).map((text) => [text, 'openai', 'krystyna1', 'warm'])
        )
      )
    )
    expect(voicesUsed()).toEqual(['krystyna1'])
  })

  it('waits through the moment between two sections', async () => {
    const { result } = await startReading()
    act(() => setStoredTtsVoice(CHOSEN))
    // Between the sections nothing plays for one commit. An idle callback that
    // runs at once makes the ladder of that very commit visible.
    vi.stubGlobal('requestIdleCallback', (run: () => void) => {
      run()
      return 1
    })
    vi.stubGlobal('cancelIdleCallback', vi.fn())
    vi.mocked(synthesizeSpeech).mockClear()

    await emitTimeUpdate(12)
    await emitTimeUpdate(2 * mse.spanSeconds - 0.05)
    await waitFor(() => expect(result.current.currentIndex).toBe(1))
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2, 3]))
    expect(voicesUsed()).toEqual([DEFAULT_TTS_VOICE])
  })

  it('waits while the reader holds for more articles', async () => {
    const { result, rerender } = renderHook(
      ({ queue }) =>
        useContinuousReader(queue, {
          moreMayCome: true,
          requestMore: () => new Promise<never>(() => {}),
        }),
      { initialProps: { queue: items.slice(0, 1) } }
    )
    act(() => result.current.play())
    await waitFor(() => expect(mse.appended).toEqual([0, 1]))
    await emitTimeUpdate(12)
    await emitTimeUpdate(2 * mse.spanSeconds - 0.05)
    await settle()
    expect(readReaderLog().some((entry) => entry.type === 'queue-hold')).toBe(true)
    vi.mocked(synthesizeSpeech).mockClear()

    act(() => setStoredTtsVoice(CHOSEN))
    await settle()
    rerender({ queue: items })
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2, 3]))
    await settle()
    expect(voicesUsed()).toEqual([DEFAULT_TTS_VOICE])
  })
})

describe('a resume in another voice', () => {
  const OTHER = 'pl-PL-ZofiaNeural'

  const pausedInUnitOne = async (moveToUnitOne: () => Promise<void>) => {
    const view = renderHook(({ voice }) => useTTS('content', { voice, units: UNITS }), {
      initialProps: { voice: EDGE_VOICE },
    })
    await act(async () => {
      await view.result.current.play()
    })
    await settle()
    await moveToUnitOne()
    expect(view.result.current.currentChunkIndex).toBe(1)
    act(() => view.result.current.pause())
    view.rerender({ voice: OTHER })
    vi.mocked(synthesizeSpeech).mockClear()
    await act(async () => {
      await view.result.current.play()
    })
    await settle(30)
    return view.result
  }

  it('keeps reporting a position on the rebuilt timeline', async () => {
    const result = await pausedInUnitOne(() => emitTimeUpdate(12))
    expect(mse.appended).toEqual([1, 2, 3])
    await emitTimeUpdate(5)
    expect(result.current.readMediaPosition()).toEqual({
      position: 5,
      duration: 30,
      playbackRate: 1,
    })
  })

  it('switching OmniVoice off drops what it added to audio Edge had started', async () => {
    const units = ['0', '1', '2', '3', '4', '5'].map((n) => `unit ${n}`)
    configureRelay()
    vi.mocked(probeRelay).mockImplementation(async () => false)
    const { result } = renderHook(() => useTTS('content', { voice: EDGE_VOICE, units }))
    const play = async () => {
      await act(async () => {
        await result.current.play()
      })
      await settle(30)
    }
    await play()
    await emitTimeUpdate(5)
    act(() => result.current.pause())

    // The relay is back: the held Edge audio stays, OmniVoice speaks what follows.
    vi.mocked(probeRelay).mockImplementation(async () => true)
    await play()
    await emitTimeUpdate(15)
    await emitTimeUpdate(25)
    await settle(30)
    expect(mse.appended).toEqual([0, 1, 2, 3, 4, 5])
    expect(requests().at(-1)).toEqual([units[5], 'openai', 'krystyna1', 'play'])
    act(() => result.current.pause())

    writeOmniVoiceSettings({ enabled: false })
    vi.mocked(synthesizeSpeech).mockClear()
    await play()
    expect(mse.appended).toEqual([2, 3, 4, 5])
    expect(requests().every(([, engine]) => engine === 'edge')).toBe(true)
  })

  it('the first Edge voice chosen again replaces what a fallback read in another', async () => {
    const units = ['0', '1', '2', '3', '4', '5'].map((n) => `unit ${n}`)
    configureRelay()
    const { result, rerender } = renderHook(({ voice }) => useTTS('content', { voice, units }), {
      initialProps: { voice: EDGE_VOICE },
    })
    const play = async () => {
      await act(async () => {
        await result.current.play()
      })
      await settle(30)
    }
    await play()
    await emitTimeUpdate(5)
    act(() => result.current.pause())

    // Another Edge voice changes nothing for OmniVoice: its audio stays.
    rerender({ voice: OTHER })
    await play()
    expect(mse.created).toBe(1)

    // OmniVoice dies, and the session reads on in the Edge voice of this Play.
    const held = mse.appended.length
    omniVoiceServes([])
    for (let unit = 1; unit <= held; unit += 1) await emitTimeUpdate(unit * 10 + 5)
    await settle(30)
    expect(result.current.currentChunkIndex).toBe(held)
    expect(requests().find(([text, engine]) => text === units[held] && engine === 'edge')).toEqual([
      units[held],
      'edge',
      OTHER,
      'play',
    ])
    act(() => result.current.pause())

    rerender({ voice: EDGE_VOICE })
    vi.mocked(probeRelay).mockImplementation(async () => false)
    vi.mocked(synthesizeSpeech).mockClear()
    await play()
    expect(mse.created).toBe(2)
    expect(mse.appended[0]).toBe(held)
    expect(requests()[0]).toEqual([units[held], 'edge', EDGE_VOICE, 'play'])
    expect(requests().every(([, , voice]) => voice === EDGE_VOICE)).toBe(true)
  })

  it('speaks the unit under the playhead anew on the src-swap carrier', async () => {
    mse.available = false
    const result = await pausedInUnitOne(async () => {
      await act(async () => {
        currentAudio().onended?.(new Event('ended'))
        for (let i = 0; i < 12; i += 1) await Promise.resolve()
      })
      mediaCurrentTime = 4
    })
    expect(requests()[0]).toEqual([UNITS[1], 'edge', OTHER, 'play'])
    expect(requests().map(([text]) => text)).toEqual(UNITS.slice(1))
    expect(requests().every(([, , voice]) => voice === OTHER)).toBe(true)
    // From its beginning: the old offset belongs to the old voice's audio.
    expect(mediaCurrentTime).toBe(0)
    expect(result.current.isPlaying).toBe(true)
    expect(result.current.currentChunkIndex).toBe(1)
  })
})
