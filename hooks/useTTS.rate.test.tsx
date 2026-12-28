import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { TTS_RATE_STORAGE_KEY } from '@/lib/reader/rate'
import type { SeamReport } from '@/lib/reader/seam-report'
import { synthesizeSpeech } from '@/lib/tts/client'
import { sectionKey, splitIntoSpeechUnits, type SpeechSection } from '@/lib/tts/speech'
import { useContinuousReader } from './use-continuous-reader'
import { useTTS } from './useTTS'

/**
 * Reading speed is the media element's playback rate and nothing else.
 *
 * The fake element models the one piece of the media load algorithm this is
 * about: assigning `src` (and `load()`) resets `playbackRate` to
 * `defaultPlaybackRate`, so a rate set on only one of the two is lost at the
 * next source.
 */

vi.mock('@/lib/tts/client', () => ({
  synthesizeSpeech: vi.fn(async () => new ArrayBuffer(8)),
  prefetchSpeech: vi.fn(),
  restartStalledSynthesis: vi.fn(() => false),
}))

// Unit k occupies [10k, 10k + 10), as in the other MSE suites, unless a test
// sets another span.
const mse = vi.hoisted(() => ({
  available: true,
  created: 0,
  appended: [] as number[],
  end: 0,
  spanSeconds: 10,
}))

vi.mock('@/lib/reader/mse-carrier', () => ({
  isMseAudioSupported: vi.fn(() => mse.available),
  createMseCarrier: vi.fn(() => {
    mse.created += 1
    mse.appended = []
    mse.end = 0
    return {
      src: `mse:mock/${mse.created}`,
      append: async (index: number) => {
        mse.appended.push(index)
        mse.end += mse.spanSeconds
      },
      evictBefore: async () => {},
      report: (): SeamReport => ({
        contiguous: true,
        ranges: mse.appended.length === 0 ? [] : [[0, mse.end] as const],
        bufferedDuration: mse.end,
        contentDuration: mse.end,
        expectedDuration: 0,
        drift: 0,
        gapsAtBoundaries: [],
      }),
      dispose: () => {},
    }
  }),
}))

vi.mock('./useWakeLock', () => ({
  useWakeLock: vi.fn(() => ({
    isSupported: true,
    isActive: false,
    requestWakeLock: vi.fn().mockResolvedValue(undefined),
    releaseWakeLock: vi.fn().mockResolvedValue(undefined),
  })),
}))

const UNITS = ['a', 'b', 'c'].map((ch) => ch.repeat(10))
/** How many failures in a row the hook retries before it gives the session up. */
const MAX_RETRIES = 3

let mediaCurrentTime = 0
let mediaPaused = true
let currentTimeWrites: number[] = []
let srcAssignments: string[] = []
/** The element's rate at the moment of every start that had a source to play. */
let ratesAtPlay: number[] = []
let audioPlay: ReturnType<typeof vi.fn>
let audioPause: ReturnType<typeof vi.fn>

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
const ratesOf = (element: HTMLAudioElement) => [element.playbackRate, element.defaultPlaybackRate]

const settle = async () => {
  await act(async () => {
    for (let i = 0; i < 12; i += 1) await Promise.resolve()
  })
}

const emitTimeUpdate = async (currentTime: number) => {
  mediaCurrentTime = currentTime
  await act(async () => {
    currentAudio().dispatchEvent(new Event('timeupdate'))
    for (let i = 0; i < 6; i += 1) await Promise.resolve()
  })
}

/** The element says it ran out of data at `currentTime`; no tick follows. */
const emitWaiting = async (currentTime: number) => {
  mediaCurrentTime = currentTime
  await act(async () => {
    currentAudio().dispatchEvent(new Event('waiting'))
    for (let i = 0; i < 6; i += 1) await Promise.resolve()
  })
}

const endUnit = async () => {
  await act(async () => {
    currentAudio().onended?.(new Event('ended'))
    for (let i = 0; i < 12; i += 1) await Promise.resolve()
  })
}

/** A section of exactly two speech units, 20 s long on the MSE carrier. */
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

beforeEach(() => {
  mediaCurrentTime = 0
  mediaPaused = true
  currentTimeWrites = []
  srcAssignments = []
  ratesAtPlay = []
  mse.available = true
  mse.created = 0
  mse.appended = []
  mse.end = 0
  mse.spanSeconds = 10
  window.localStorage.clear()

  audioPlay = vi.fn(function (this: HTMLMediaElement) {
    if (this.getAttribute('src')) ratesAtPlay.push(this.playbackRate)
    mediaPaused = false
    return Promise.resolve()
  })
  audioPause = vi.fn(() => {
    mediaPaused = true
  })
  patchProto('play', { value: audioPlay, writable: true })
  patchProto('pause', { value: audioPause, writable: true })
  patchProto('load', {
    value: function (this: HTMLMediaElement) {
      this.playbackRate = this.defaultPlaybackRate
    },
    writable: true,
  })
  patchProto('paused', { get: () => mediaPaused })
  patchProto('currentTime', {
    get: () => mediaCurrentTime,
    set: (value: number) => {
      currentTimeWrites.push(value)
      mediaCurrentTime = value
    },
  })
  patchProto('duration', { get: () => (mse.available ? Number.NaN : 10) })
  patchProto('src', {
    get(this: HTMLElement) {
      return this.getAttribute('src') ?? ''
    },
    set(this: HTMLMediaElement, value: string) {
      srcAssignments.push(value)
      mediaCurrentTime = 0
      this.playbackRate = this.defaultPlaybackRate
      this.setAttribute('src', value)
    },
  })

  let nextUrl = 0
  URL.createObjectURL = vi.fn(
    () => `blob:mock/${(nextUrl += 1)}`
  ) as unknown as typeof URL.createObjectURL
  URL.revokeObjectURL = vi.fn() as unknown as typeof URL.revokeObjectURL
  vi.stubGlobal('requestAnimationFrame', () => 1)
  vi.stubGlobal('cancelAnimationFrame', vi.fn())

  vi.mocked(synthesizeSpeech).mockReset()
  vi.mocked(synthesizeSpeech).mockImplementation(async () => new ArrayBuffer(8))
})

afterEach(() => {
  cleanup()
  restoreProto()
  URL.createObjectURL = originalCreateObjectURL
  URL.revokeObjectURL = originalRevokeObjectURL
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  window.localStorage.clear()
  delete (navigator as unknown as Record<string, unknown>).mediaSession
})

const CARRIERS = [
  { carrier: 'MSE', available: true },
  { carrier: 'src-swap', available: false },
]

describe('useTTS reading speed', () => {
  it.each(CARRIERS)('a new element starts at the stored rate ($carrier)', async ({ available }) => {
    mse.available = available
    window.localStorage.setItem(TTS_RATE_STORAGE_KEY, '1.2')
    const { result } = renderHook(() => useTTS('content', { units: UNITS }))

    // Before anything plays, on the element itself and in the returned value.
    expect(ratesOf(currentAudio())).toEqual([1.2, 1.2])
    expect(result.current.rate).toBe(1.2)

    await act(async () => {
      await result.current.play()
    })
    await settle()
    expect(ratesAtPlay).toEqual([1.2])
  })

  it('the first render matches the server, then shows the stored rate', () => {
    window.localStorage.setItem(TTS_RATE_STORAGE_KEY, '1.5')
    const rendered: number[] = []
    const Probe = () => {
      const { rate } = useTTS('content', { units: UNITS })
      rendered.push(rate)
      return <span>{rate}</span>
    }
    expect(renderToString(<Probe />)).toBe('<span>1</span>')

    rendered.length = 0
    renderHook(() => Probe())
    expect(rendered[0]).toBe(1)
    expect(rendered.at(-1)).toBe(1.5)
  })

  it.each(CARRIERS)(
    'setRate changes the element without pausing, seeking or synthesizing ($carrier)',
    async ({ available }) => {
      mse.available = available
      const { result } = renderHook(() => useTTS('content', { units: UNITS }))
      await act(async () => {
        await result.current.play()
      })
      await settle()
      if (available) await emitTimeUpdate(12)
      else await endUnit()
      await settle()
      expect(result.current.currentChunkIndex).toBe(1)

      audioPlay.mockClear()
      audioPause.mockClear()
      vi.mocked(synthesizeSpeech).mockClear()
      currentTimeWrites = []
      srcAssignments = []
      const { setRate } = result.current

      act(() => result.current.setRate(1.5))
      await settle()

      expect(ratesOf(currentAudio())).toEqual([1.5, 1.5])
      expect(result.current.rate).toBe(1.5)
      expect(window.localStorage.getItem(TTS_RATE_STORAGE_KEY)).toBe('1.5')
      expect(result.current.isPlaying).toBe(true)
      expect(result.current.currentChunkIndex).toBe(1)
      expect(audioPlay).not.toHaveBeenCalled()
      expect(audioPause).not.toHaveBeenCalled()
      expect(currentTimeWrites).toEqual([])
      expect(srcAssignments).toEqual([])
      expect(synthesizeSpeech).not.toHaveBeenCalled()
      expect(result.current.setRate).toBe(setRate)
    }
  )

  it.each(['available', 'unavailable'])(
    'a rate chosen before Play is applied when the element is created (storage %s)',
    async (storage) => {
      const stored = Object.getOwnPropertyDescriptor(window, 'localStorage')
      if (storage === 'unavailable') {
        Object.defineProperty(window, 'localStorage', {
          configurable: true,
          get: () => {
            throw new DOMException('denied', 'SecurityError')
          },
        })
      }
      try {
        const elementsAtChoice: number[] = []
        const { result } = renderHook(() => {
          const playback = useTTS('content', { units: UNITS })
          const { setRate } = playback
          // Layout effects run before the passive one that creates the element.
          useLayoutEffect(() => {
            elementsAtChoice.push(document.querySelectorAll('audio').length)
            setRate(1.2)
          }, [setRate])
          return playback
        })
        expect(elementsAtChoice).toEqual([0])
        expect(ratesOf(currentAudio())).toEqual([1.2, 1.2])
        expect(result.current.rate).toBe(1.2)

        await act(async () => {
          await result.current.play()
        })
        await settle()
        expect(ratesAtPlay).toEqual([1.2])
      } finally {
        cleanup()
        if (stored) Object.defineProperty(window, 'localStorage', stored)
      }
      if (storage === 'available') {
        expect(window.localStorage.getItem(TTS_RATE_STORAGE_KEY)).toBe('1.2')
      }
    }
  )

  it('the rate survives a stop and the source that follows it', async () => {
    const { result } = renderHook(() => useTTS('content', { units: UNITS }))
    await act(async () => {
      await result.current.play()
    })
    act(() => result.current.setRate(2))
    act(() => result.current.stop())
    await settle()
    await act(async () => {
      await result.current.play()
    })
    await settle()

    // A second timeline, so a second source: the reset really happened.
    expect(mse.created).toBeGreaterThan(1)
    expect(ratesAtPlay).toEqual([1, 2])
    expect(ratesOf(currentAudio())).toEqual([2, 2])
  })

  it('the synthesis cache key does not include the rate', async () => {
    // The real client and the real anytts cache; only the network is fake. The
    // relay engine is used because one synthesis there is one fetch.
    const client = await vi.importActual<typeof import('@/lib/tts/client')>('@/lib/tts/client')
    const relayUrl = 'https://relay.example.test'
    const voice = 'test-voice'
    client.configureOmniVoice({
      relayUrl,
      catalog: [{ id: voice, label: voice, engine: 'openai', lang: 'pl' }] as never,
    })
    const fetchSpy = vi.fn(
      async () =>
        new Response(new Uint8Array([1, 2, 3]), { headers: { 'content-type': 'audio/mpeg' } })
    )
    vi.stubGlobal('fetch', fetchSpy)
    vi.mocked(synthesizeSpeech).mockImplementation((text, options) =>
      client.synthesizeSpeech(text, { ...options, engine: 'openai', voice })
    )

    const { result } = renderHook(() => useTTS('content', { units: UNITS }))
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2]))
    expect(fetchSpy).toHaveBeenCalledTimes(UNITS.length)
    act(() => result.current.stop())
    await settle()

    act(() => result.current.setRate(1.5))
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2]))

    // Asked for again, and answered without another request.
    expect(synthesizeSpeech).toHaveBeenCalledTimes(UNITS.length * 2)
    expect(ratesOf(currentAudio())).toEqual([1.5, 1.5])
    expect(fetchSpy).toHaveBeenCalledTimes(UNITS.length)
  })
})

describe('useTTS starvation at the reading speed', () => {
  /**
   * A starved element's clock stops short of the buffer's end by the sink's
   * latency, and in media seconds that shortfall grows with the rate. 0.6 s is
   * a normal stop at 2x and is outside the tolerance at 1x.
   */
  const resumeShortOfTheGap = async (rate: number, stoppedAt = 9.4) => {
    window.localStorage.setItem(TTS_RATE_STORAGE_KEY, String(rate))
    // Unit 1 never comes; each request for it is failed by hand.
    const requests: Array<(error: Error) => void> = []
    vi.mocked(synthesizeSpeech).mockImplementation(async (text: string) => {
      if (text !== UNITS[1]) return new ArrayBuffer(8)
      return new Promise<ArrayBuffer>((_, reject) => requests.push(reject))
    })
    const failLast = async () => {
      requests.at(-1)?.(new Error('[test] synthesis failed'))
      await settle()
    }
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const onError = vi.fn()
    const { result } = renderHook(() => useTTS('content', { units: UNITS, onError }))
    await act(async () => {
      await result.current.play()
    })
    await settle()
    expect(mse.appended).toEqual([0])

    await emitTimeUpdate(5)
    await emitWaiting(stoppedAt)
    act(() => result.current.pause())
    await act(async () => {
      await result.current.play()
    })
    await settle()
    // The resumed session's own request, and an element with nothing to play.
    expect(requests).toHaveLength(2)
    await emitWaiting(stoppedAt)
    expect(requests).toHaveLength(2)
    return { result, requests, failLast, onError }
  }

  it('a resume at the gap retries the failed unit and counts it toward the cap at rate 2', async () => {
    const { result, requests, failLast, onError } = await resumeShortOfTheGap(2)

    await failLast()
    expect(requests).toHaveLength(3)
    expect(result.current.isPlaying).toBe(true)
    expect(onError).not.toHaveBeenCalled()

    // Every further failure is retried until the cap ends the session.
    for (let i = 0; i < 10 && onError.mock.calls.length === 0; i += 1) await failLast()
    expect(onError).toHaveBeenCalledTimes(1)
    expect(requests).toHaveLength(2 + MAX_RETRIES)
    expect(result.current.isPlaying).toBe(false)
  })

  it('the same position at rate 1 is outside the tolerance', async () => {
    const { requests, failLast, onError } = await resumeShortOfTheGap(1)

    await failLast()
    expect(requests).toHaveLength(2)
    expect(onError).not.toHaveBeenCalled()
  })

  it('the tolerance does not shrink below its 1x value at rate 0.8', async () => {
    // 0.45 s short: inside 0.5 s, outside 0.8 of it.
    const { requests, failLast } = await resumeShortOfTheGap(0.8, 9.55)

    await failLast()
    expect(requests).toHaveLength(3)
  })

  // A browser may report a start slightly past the unit's first sample.
  it.each([0, 0.04])(
    'a short first unit still plays when every prefetch fails at rate 2 (waiting at %s s)',
    async (startedAt) => {
      window.localStorage.setItem(TTS_RATE_STORAGE_KEY, '2')
      mse.spanSeconds = 0.9
      vi.mocked(synthesizeSpeech).mockImplementation(async (text: string) => {
        if (text === UNITS[0]) return new ArrayBuffer(8)
        throw new Error('[test] synthesis failed')
      })
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      const onError = vi.fn()
      const { result } = renderHook(() => useTTS('content', { units: UNITS, onError }))
      await act(async () => {
        await result.current.play()
      })
      await settle()
      expect(mse.appended).toEqual([0])

      // The `waiting` every start produces, before a frame has played.
      await emitWaiting(startedAt)
      for (let i = 0; i < 5; i += 1) await settle()

      expect(onError).not.toHaveBeenCalled()
      expect(result.current.isPlaying).toBe(true)
    }
  )

  it('a short first unit of the next section still plays when every prefetch fails at rate 2', async () => {
    // On a continued timeline the section's unit 0 is not the carrier's unit 0,
    // so its start has to be looked up in the section's own numbering.
    window.localStorage.setItem(TTS_RATE_STORAGE_KEY, '2')
    const NEXT_UNITS = ['d', 'e', 'f'].map((ch) => ch.repeat(10))
    vi.mocked(synthesizeSpeech).mockImplementation(async (text: string) => {
      if (text === NEXT_UNITS[1] || text === NEXT_UNITS[2]) {
        throw new Error('[test] synthesis failed')
      }
      return new ArrayBuffer(8)
    })
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const onError = vi.fn()
    const { result } = renderHook(() => {
      const [section, setSection] = useState({ units: UNITS, continues: false })
      const playbackRef = useRef<ReturnType<typeof useTTS> | null>(null)
      const playback = useTTS('content', {
        units: section.units,
        continueTimeline: section.continues,
        onError,
        onComplete: useCallback(() => {
          playbackRef.current?.stop()
          setSection({ units: NEXT_UNITS, continues: true })
        }, []),
      })
      playbackRef.current = playback
      return playback
    })
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2]))
    await emitTimeUpdate(12)
    await emitTimeUpdate(22)
    await emitTimeUpdate(29.95)
    expect(result.current.isPlaying).toBe(false)

    mse.spanSeconds = 0.9
    await act(async () => {
      await result.current.play()
    })
    await settle()
    // The same timeline, continued: the new unit occupies [30, 30.9).
    expect(mse.created).toBe(1)
    expect(mse.appended).toEqual([0, 1, 2, 3])
    const requestsFor = (unit: string) =>
      vi.mocked(synthesizeSpeech).mock.calls.filter(([text]) => text === unit).length
    expect(NEXT_UNITS.map(requestsFor)).toEqual([1, 1, 1])

    await emitWaiting(30)
    for (let i = 0; i < 5; i += 1) await settle()

    expect(onError).not.toHaveBeenCalled()
    expect(result.current.isPlaying).toBe(true)
    expect(result.current.currentChunkIndex).toBe(0)
    // Not taken for a starvation, so nothing was retried toward the cap.
    expect(NEXT_UNITS.map(requestsFor)).toEqual([1, 1, 1])
  })

  it('completes the article when the element starves short of the tolerance at rate 2', async () => {
    window.localStorage.setItem(TTS_RATE_STORAGE_KEY, '2')
    const onComplete = vi.fn()
    const { result } = renderHook(() => useTTS('content', { units: UNITS, onComplete }))
    await act(async () => {
      await result.current.play()
    })
    await waitFor(() => expect(mse.appended).toEqual([0, 1, 2]))

    await emitTimeUpdate(12)
    await emitTimeUpdate(22)
    // Twice the shortfall of the rate 1 test, with no tick after it.
    await emitTimeUpdate(29.4)
    expect(onComplete).not.toHaveBeenCalled()
    await emitWaiting(29.5)

    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(result.current.isPlaying).toBe(false)
    expect(result.current.progress).toBe(100)
  })
})

describe('continuous reader reading speed', () => {
  const items = [makeItem(0), makeItem(1)]
  const unitsPerSection = splitIntoSpeechUnits(items[0]).length

  it('the media session reports the chosen rate', async () => {
    const setPositionState = vi.fn()
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      value: { metadata: null, playbackState: 'none', setActionHandler: vi.fn(), setPositionState },
    })
    const { result } = renderHook(() => useContinuousReader(items))
    act(() => result.current.play())
    await waitFor(() => expect(mse.appended.length).toBe(unitsPerSection))
    await emitTimeUpdate(4)
    expect(setPositionState.mock.calls.at(-1)?.[0]).toMatchObject({ playbackRate: 1 })

    // No tick after the change: the OS extrapolates from this rate, so it has
    // to hear about it at once.
    setPositionState.mockClear()
    act(() => result.current.setRate(1.5))
    expect(setPositionState.mock.calls).toEqual([
      [{ position: 4, duration: unitsPerSection * 10, playbackRate: 1.5 }],
    ])
    expect(result.current.rate).toBe(1.5)
  })

  it.each(CARRIERS)('the rate survives a section handoff ($carrier)', async ({ available }) => {
    mse.available = available
    const { result } = renderHook(() => useContinuousReader(items))
    act(() => result.current.play())
    await settle()
    await waitFor(() => expect(result.current.isPlaying).toBe(true))
    act(() => result.current.setRate(1.5))

    // `items` are two articles, so this is an article handoff as well.
    if (available) {
      await emitTimeUpdate(12)
      await emitTimeUpdate(unitsPerSection * 10 - 0.05)
    } else {
      for (let unit = 0; unit < unitsPerSection; unit += 1) await endUnit()
    }
    await waitFor(() => expect(result.current.currentIndex).toBe(1))
    await waitFor(() => expect(result.current.isPlaying).toBe(true))
    await settle()

    expect(result.current.rate).toBe(1.5)
    expect(ratesOf(currentAudio())).toEqual([1.5, 1.5])
    if (!available) {
      // Every source assigned after the choice was started at it.
      expect(ratesAtPlay.length).toBeGreaterThan(unitsPerSection)
      expect(ratesAtPlay.slice(1).every((rate) => rate === 1.5)).toBe(true)
    }
  })
})
