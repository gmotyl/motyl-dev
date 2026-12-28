'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { detectLanguageFromContent } from '@/lib/tts/voice-map'
import { splitIntoChunks } from '@/lib/tts/chunks'
import {
  configureOmniVoice,
  restartStalledSynthesis,
  synthesizeSpeech,
  type ReaderEngine,
} from '@/lib/tts/client'
import {
  fetchRelayVoices,
  isOmniVoiceConfigured,
  OMNIVOICE_PROBE_MS,
  probeRelay,
  readOmniVoiceSettings,
} from '@/lib/tts/omnivoice'
import {
  afterFailure,
  chooseSessionEngine,
  EDGE_FALLBACK_SESSION,
  EDGE_SESSION,
  isAbortError,
  type SessionEngine,
} from '@/lib/tts/session-engine'
import { TtsError, type VoiceInfo } from 'anytts'
import {
  describeError,
  detailFor,
  isReaderLogEnabled,
  logReaderEvent,
} from '@/lib/reader/diagnostic-log'
import { usePlaybackDiagnostics } from './use-playback-diagnostics'
import type { Carrier } from '@/lib/reader/carrier'
import { createSrcSwapCarrier } from '@/lib/reader/src-swap-carrier'
import { isMseAudioSupported } from '@/lib/reader/mse-carrier'
import { createMsePlaybackCarrier } from '@/lib/reader/mse-playback-carrier'
import { createBoundaryTracker, type BoundaryTracker } from '@/lib/reader/boundary-tracker'
import { readRate, writeRate, type ReadingRate } from '@/lib/reader/rate'
import type { UnitSpan, UnitTimeline } from '@/lib/reader/unit-timeline'

export interface TTSState {
  isPlaying: boolean
  isBuffering: boolean
  progress: number
  currentTime: number
  totalEstimatedTime: number
  currentChunkIndex: number
  totalChunks: number
}

export interface UseTTSOptions {
  voice?: string
  /**
   * Pre-split speech units for `content`, in play order (title → TLDR → body
   * chunks — see `splitIntoSpeechUnits`). When provided and non-empty, these are
   * used verbatim as the chunk list instead of `splitIntoChunks(content)`, so
   * the first spoken unit is tiny (fast-start) and matches the strings the
   * prebuffer ladder warms. Must correspond to `content` (same section).
   */
  units?: string[]
  /**
   * Fired on EVERY progress tick during playback with the 0–100 progress
   * percent — that is every animation frame while the page is visible (~60Hz)
   * AND every element `timeupdate` (~4Hz, and the only one that survives a
   * hidden page). Deliberately unthrottled, which is the ONLY thing separating
   * it from the `progress` state: that one is latched to whole-percent changes,
   * so a caller needing sub-percent resolution has to come through here.
   *
   * Nothing in this repo passes one today (`use-continuous-reader` and
   * `tts-player` are the only two call sites, and neither does) — it is an
   * extension point, not a load-bearing input. Keep any handler cheap anyway; it
   * runs ~60×/second while the screen is on.
   */
  onProgress?: (progress: number) => void
  /**
   * Whether the content this render carries CONTINUES the timeline the carrier
   * already holds instead of starting a new one — i.e. whether the section that
   * just finished is handing off to this one.
   *
   * Only the MSE carrier has a timeline to extend, and only a handoff may
   * extend it. A new `MediaSource` is a `src` assignment, and a `src`
   * assignment is the moment a backgrounded phone revokes the page's media
   * exemption; per-unit boundaries are gone by construction on that carrier, so
   * a timeline rebuilt per SECTION would simply move the failure from every
   * ~18 s to every ~2 min — rarer and harder to reproduce, not safer.
   *
   * The reader therefore sets it ONLY where the section boundary is not a user
   * action: its own auto-advance. Play-from-here, stop, a voice change and a
   * queue re-seat after mark-as-read or DOM eviction all leave it false, and
   * every one of those is a tap taken with the screen on, where a boundary
   * costs nothing.
   *
   * It is read at ONE moment — the end of the commit in which the hook decided
   * to release the carrier (see `flushCarrierRelease`). That is what makes a
   * `setState` inside the caller's `onComplete` early enough to be seen: it
   * lands in the same batch as the hook's own completion state, so the release
   * reads this commit's answer rather than the previous render's.
   */
  continueTimeline?: boolean
  onComplete?: () => void
  onError?: (error: Error) => void
}

/**
 * Where the reader is inside the CURRENT SECTION, in the shape
 * `MediaSession.setPositionState` takes.
 *
 * Section-relative, because a track is a section: that is what the metadata
 * names and what `nexttrack` steps between. The element's own clock is not an
 * answer to this question on the MSE carrier — it runs for the whole reading
 * session — and neither is its `duration`, which is NaN there for as long as
 * nothing assigns `MediaSource.duration`.
 */
export interface MediaPositionSnapshot {
  /** Seconds into the current section. */
  position: number
  /** The current section's length as far as it has been appended. */
  duration: number
  playbackRate: number
}

/**
 * The position arithmetic, kept apart from the hook because a wrong answer here
 * is not a wrong number on a screen — it is a `TypeError` out of
 * `setPositionState`.
 *
 * That call throws on a duration that is negative or NaN, on a position outside
 * `[0, duration]` and on a rate of 0, so the two clamps below are the contract
 * rather than cosmetics:
 *
 *  - POSITION is clamped at 0. During a handoff the new section is current
 *    before its first unit has been appended, so its start is the buffer's end
 *    and the playhead is still a fraction behind it.
 *  - DURATION is never shorter than the position. `timeline.end()` is the last
 *    APPEND, while the playhead runs to the last decoded frame and on a stall
 *    sits past it.
 *
 * And nothing non-finite is answered at all: `element.currentTime` is NaN
 * before metadata, and an unmeasurable span would make the timeline's end
 * infinite. There is no safe number to substitute for either, so the caller is
 * told there is no answer.
 */
export function sectionRelativePosition(
  elapsedSeconds: number,
  sectionStart: number,
  timelineEnd: number,
  playbackRate: number
): MediaPositionSnapshot | null {
  if (
    !Number.isFinite(elapsedSeconds) ||
    !Number.isFinite(sectionStart) ||
    !Number.isFinite(timelineEnd)
  ) {
    return null
  }

  const position = Math.max(elapsedSeconds - sectionStart, 0)

  return {
    position,
    duration: Math.max(timelineEnd - sectionStart, position),
    // A paused reader keeps its rate — `playbackState` is what says paused —
    // so anything the API would reject falls back to the normal one rather
    // than to 0.
    playbackRate: Number.isFinite(playbackRate) && playbackRate > 0 ? playbackRate : 1,
  }
}

export interface TTSStopOptions {
  /**
   * Leave the element playing while the session and the content end. Honoured
   * on the MSE carrier only, where the caller is about to continue this very
   * timeline (the reader's auto-advance): the element sits at the end of its
   * buffer and plays straight into the next section's first append, so there is
   * no pause for the phone to see and no second `play()` to make. The src-swap
   * carrier ignores it — the next unit there is a new `src`, and an element
   * left running would only keep reading audio this stop is about to release.
   */
  keepElementRunning?: boolean
  /**
   * The next `play()` is the page's doing, not the listener's (the reader's
   * queue re-seat): it goes on with this session's engine and voice, on a
   * timeline that is rebuilt as usual.
   */
  keepSession?: boolean
}

export interface TTSPlayback extends TTSState {
  play: () => Promise<void>
  /** Abort current audio and start at `unitIndex` of the current content. */
  playFromUnit: (unitIndex: number) => Promise<void>
  pause: () => void
  stop: (options?: TTSStopOptions) => void
  resume: () => Promise<void>
  readMediaPosition: () => MediaPositionSnapshot | null
  /**
   * Whether every unit of the current content from where this session started
   * reading has been handed to the carrier — nothing is left to fetch ahead.
   * False while the chunk list is empty, and again after `stop()`, completion
   * or new content. It is a record of appends, not a sweep of what the carrier
   * still holds: retention releasing a unit the playhead has passed does not
   * clear it. The reader gates warm-ahead of the next section on it.
   */
  isFullyBuffered: boolean
  /** The engine the current (or last) session speaks with. */
  engine: ReaderEngine
  /** The OmniVoice voice of an `openai` session; null on Edge, which uses `sessionVoice`. */
  engineVoice: string | null
  /** The `voice` option as the current (or last) session took it at its Play; null before one. */
  sessionVoice: string | null
  /**
   * Edge is speaking although OmniVoice was configured: the probe at Play or a
   * unit mid-session failed. Stays up until the next Play that probes again;
   * false for a plain Edge session.
   */
  engineFallback: boolean
  /** The reading speed. 1 on the server and in the first render, then the stored one. */
  rate: ReadingRate
  /**
   * Store the reading speed and apply it to the element, playing or not. It
   * restarts nothing: speed is a playback rate, never an input to synthesis.
   */
  setRate: (rate: ReadingRate) => void
}

/** A session engine plus the voice it speaks with when that is OmniVoice. */
type ActiveEngine = { session: SessionEngine; voice: string | null }
const PLAIN_EDGE: ActiveEngine = { session: EDGE_SESSION, voice: null }

/**
 * The OmniVoice side of the probe at Play: `/health` and `/voices` in parallel,
 * so the whole check stays inside the one probe budget. Answers the relay's
 * catalog when the relay is healthy AND served a non-empty catalog, null
 * otherwise — a catalog that cannot be fetched leaves nothing to speak with.
 * The catalog is fetched at every probing Play rather than cached: the relay is
 * the only authority on which voices it has, and the settings card configures
 * the client with what it fetched too, so equal catalogs keep the client's
 * instance (and its cache) where a stale copy here would force rebuilds.
 */
async function probeOmniVoiceRelay(relayUrl: string): Promise<VoiceInfo[] | null> {
  // `probeRelay` bounds `/health` itself; `/voices` is cut at the same budget,
  // so a catalog request never outlives the probe that asked for it.
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), OMNIVOICE_PROBE_MS)
  try {
    const [healthy, catalog] = await Promise.all([
      probeRelay(relayUrl),
      fetchRelayVoices(relayUrl, controller.signal).catch(() => null),
    ])
    return healthy && catalog && catalog.length > 0 ? catalog : null
  } finally {
    clearTimeout(timer)
  }
}

/**
 * The stored OmniVoice voice when the relay still has it, else its first
 * voice; null for an empty catalog, which leaves nothing to speak with.
 */
function omniVoiceFor(stored: string | null, catalog: readonly VoiceInfo[]): string | null {
  return catalog.find((entry) => entry.id === stored)?.id ?? catalog[0]?.id ?? null
}

/**
 * What was chosen when the audio the carrier holds was made. A Play that keeps
 * that audio keeps this too, so a choice Play could not honour yet (the relay
 * is still down) is noticed by the first Play that can.
 */
interface HeldChoice {
  edgeVoice: string | null
  /** Whether OmniVoice was switched on, with a usable relay. */
  omniVoiceOn: boolean
  /** The stored OmniVoice voice. */
  omniVoice: string | null
  /** The OmniVoice voice the audio was made with; null while only Edge has spoken. */
  spokenOmniVoice: string | null
}

/**
 * Whether Play has to drop the held audio: the listener chose something else,
 * and this session speaks with it. An engine that changed on its own (the relay
 * went down or came back) is no choice. `catalog` is null for an Edge session.
 */
function choiceChanged(
  held: HeldChoice,
  now: HeldChoice,
  catalog: readonly VoiceInfo[] | null
): boolean {
  if (now.spokenOmniVoice === null || catalog === null) {
    const switchedOff = held.spokenOmniVoice !== null && !now.omniVoiceOn
    return switchedOff || held.edgeVoice !== now.edgeVoice
  }
  // A stored voice that is missing or unknown reads as the first of the
  // catalog, and the settings store that one on their own.
  const before = held.spokenOmniVoice ?? omniVoiceFor(held.omniVoice, catalog)
  return !held.omniVoiceOn || before !== now.spokenOmniVoice
}

/** What a failed synthesis says about itself in one word, for the log. */
function failureKind(error: unknown): string {
  if (error instanceof TtsError) return error.kind
  const name = (error as { name?: unknown } | null)?.name
  return typeof name === 'string' && name !== '' ? name : 'Error'
}

const detectLanguage = detectLanguageFromContent

// Number of chunks to keep buffered ahead of current playback. Exported because
// the reader's warm-ahead of the next section is the same runway, seen from the
// other side of a handoff: it warms exactly what this hook will ask for first.
export const BUFFER_AHEAD = 3

// A chunk whose synthesis fails (even after lib/tts-client's own
// fresh-connection retry — see STREAM_STALL_TIMEOUT_MS) is skipped rather than
// stopping playback outright, so a single unreadable paragraph does not force
// the user to manually resume. This caps how many *consecutive* chunks may be
// skipped before giving up: past it, the failure is treated as systemic (e.g.
// no network) and surfaced as a real stop + onError.
const MAX_CONSECUTIVE_CHUNK_FAILURES = 3

/**
 * A promise settled from outside — what a caller holds while its unit waits
 * its turn in the MSE carrier's append queue (see `appendCursorRef`). Settled
 * by the drain that appends the unit, or by the reset that gives it up.
 */
type Deferred = {
  promise: Promise<void>
  resolve: () => void
  reject: (error: unknown) => void
}
const createDeferred = (): Deferred => {
  let resolve!: () => void
  let reject!: (error: unknown) => void
  const promise = new Promise<void>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

// How close to the end of the appended media counts as the playhead having
// reached it — the MSE path's replacement for the exactness of `ended`.
//
// A `MediaSource` that has not been told `endOfStream()` never fires `ended`,
// and it deliberately is not told: a section handoff extends the SAME timeline
// with more appends, and an ended MediaSource accepts none. So the element
// simply runs out of media and stalls, and the last position it reports is the
// last decoded frame's — a frame short of the buffer's end rather than exactly
// on it (an MP3 frame is ~26 ms). Requiring equality would leave every article
// hanging a frame from its end forever.
//
// A tenth of a second is several frames longer than that shortfall and orders
// of magnitude shorter than any real unit, so nothing but a playhead that has
// actually consumed the last unit can be inside it.
//
// THE TRADE-OFF, accepted knowingly: a final unit shorter than the tolerance is
// booked complete without having been heard. The loss is bounded at the
// tolerance itself — 0.1 s of audio for the whole article, once, at its very
// end — because the window only ever opens against the LAST unit on the
// timeline. Tightening it would buy that tenth of a second back at the price of
// hanging every article whose decodable media ends a frame short of the
// buffer's own end, which is the failure this constant exists to remove.
const END_OF_CONTENT_TOLERANCE_SECONDS = 0.1

/**
 * How close to the end of the appended timeline a stopped playhead has to be
 * for a `waiting` there to count as the element having played everything it
 * was given (see `waitingAtAppendedEnd`).
 *
 * Wider than END_OF_CONTENT_TOLERANCE_SECONDS on purpose. That one books the
 * article COMPLETE, and a wrong yes loses audio; this one only enters the
 * starved state, whose cost is a refill that skips every unit held, cached or
 * in flight, and a retry that counts against the failure cap. And the reading
 * it measures is the one the end-of-content comment warns about: where a
 * starved element's clock stops is a property of the sink, ~0.1 s short on the
 * device that produced the log and more over Bluetooth — exactly the margin
 * 0.1 s would miss.
 *
 * The value is for playback at 1x. The sink's latency is wall-clock time and
 * the reading is in media seconds, so the gap also SCALES WITH THE RATE:
 * 0.2-0.4 s measured at 1x, 0.45 s and more at 2x. `waitingAtAppendedEnd`
 * multiplies by the element's rate, and never goes below the 1x value.
 *
 * The scaled window is only for a playhead past its unit's start. A short last
 * appended unit (up to 1 s at 2x) has its own first sample inside that window,
 * and the `waiting` every start produces would read as a starvation. That is
 * not harmless: until the first live tick clears the state, every failed
 * synthesis counts toward the failure cap, and a few quick ones end the session
 * while the unit still plays. At the start the 1x value holds, so only a unit
 * of half a second or less is still exposed.
 */
const STARVED_AT_END_TOLERANCE_SECONDS = 0.5

/** How far past a unit's first sample a browser may report a start there. */
const UNIT_START_EPSILON_SECONDS = 0.05

export function useTTS(content: string, options: UseTTSOptions = {}) {
  const { voice, units, continueTimeline, onProgress, onComplete, onError } = options

  // Latest units, read inside play() without adding array-identity churn to its
  // deps (the caller passes a fresh array per render).
  const unitsRef = useRef<string[] | undefined>(units)
  unitsRef.current = units
  // The caller's handoff declaration, read from outside a render — see the
  // option's own comment for why it is read at exactly one moment.
  const continueTimelineRef = useRef(false)
  continueTimelineRef.current = continueTimeline === true

  const [state, setState] = useState<TTSState>({
    isPlaying: false,
    isBuffering: false,
    progress: 0,
    currentTime: 0,
    totalEstimatedTime: 0,
    currentChunkIndex: 0,
    totalChunks: 0,
  })

  // Refs for audio management
  //
  // THE output device: one long-lived <audio> element per hook instance whose
  // `src` is swapped per speech unit. A real (URL-backed) media element is what
  // earns Chrome for Android the media treatment — notification, lockscreen,
  // AVRCP metadata in the car — and, crucially, the background-media exemption
  // that keeps the main thread alive with the screen off. A MediaStream-backed
  // element gets none of that, which is why the Web Audio carrier is gone.
  const audioElementRef = useRef<HTMLAudioElement | null>(null)
  /**
   * The element handed to `usePlaybackDiagnostics`, once someone is reading
   * the log — so the production reader records what the carrier spike already
   * did: the element's silent failures, the media-session state the OS shows,
   * and the heartbeat without which a stalled reader and a dead page read the
   * same. The two Read All News device logs had none of it.
   *
   * State rather than the ref above, because the diagnostics hook keys its
   * effect on the element and the ref is filled in an effect of this hook's
   * own. It is set ONLY when the log flag is on: with it off this stays null,
   * nothing re-renders for it and the diagnostics hook returns before it
   * attaches a listener or starts a timer — a reader nobody is instrumenting
   * pays a `localStorage` read at mount and at `play()`, and nothing per
   * render. Armed at mount, where `?readerlog=1` has already been applied by
   * the control bar's render, and again on the first `play()` — a gesture
   * that always comes after the flag could have been set some other way.
   */
  const [diagnosedElement, setDiagnosedElement] = useState<HTMLAudioElement | null>(null)
  const diagnosticsArmedRef = useRef(false)
  const armDiagnostics = useCallback((element: HTMLAudioElement) => {
    if (diagnosticsArmedRef.current || !isReaderLogEnabled()) return
    diagnosticsArmedRef.current = true
    setDiagnosedElement(element)
  }, [])
  usePlaybackDiagnostics(diagnosedElement)
  // Whether this element has already been poked inside a user gesture (see
  // `unlockElementForGesture`). Once true it stays true for the element's whole
  // life — WebKit's per-element unlock does not expire.
  const elementUnlockedRef = useRef(false)
  // Index of the unit currently loaded into the element, so a mid-unit resume
  // can be told apart from a fresh unit start.
  const loadedUnitIndexRef = useRef<number | null>(null)
  const chunksRef = useRef<string[]>([])
  /**
   * What this hook's unit 0 is called on the CARRIER's timeline.
   *
   * A timeline that survives a section handoff outlives the chunk list that
   * started it, and both sections number their units from 0 — so the carrier
   * would be handed unit 0 twice. It keys its appends by index and deduplicates
   * them, and `UnitTimeline.startOf` answers with the FIRST span carrying an
   * index, so the collision is not a near miss: the new section's audio would
   * be dropped on the floor and every seek to it would land in the old
   * section's media. Worse, `reachedEndOfContent` would find every unit of the
   * new section "already on the timeline" with the playhead sitting at its end,
   * and complete the article the instant the handoff began.
   *
   * So carrier indices are ABSOLUTE across a continued timeline and this is
   * where the two numberings meet. It is 0 for every timeline that starts
   * fresh, which is every timeline the src-swap carrier ever has and every one
   * the MSE carrier has outside a handoff — so with no handoff in sight nothing
   * in this file changes meaning.
   */
  const unitIndexBaseRef = useRef(0)
  /**
   * Where the CURRENT section starts on the carrier's timeline, once known.
   *
   * A section start is a fact about the section, not about what is buffered:
   * retention evicts the section's first unit long before the section ends,
   * and `startOf(0)` stops answering the moment it does. Absolute starts never
   * rewind — `end()` only accumulates and `dropBefore` keeps every remaining
   * span's start — so the first answer stays the right one for as long as this
   * is the section. It is the start of unit 0, or of the first unit to land on
   * a timeline begun mid-section. Null until a unit has landed, and again whenever
   * the section changes or the timeline is rebuilt (see `ensureChunks`,
   * `rebuildCarrier`, `stop`): a start remembered for the PREVIOUS section is
   * the same bug the other way round.
   */
  const sectionStartRef = useRef<number | null>(null)
  /** The first carrier index no section has claimed yet. */
  const nextUnitIndexRef = useRef(0)
  /**
   * Whether the carrier currently holds a timeline this hook has appended to.
   *
   * It is the `continueTimeline` the CARRIER is told (see `prepareUnit`), which
   * is a different question from the option of the same name: that one is the
   * caller's declaration about the next section, this one is the hook's own
   * record of what the carrier is holding right now.
   */
  const timelineLiveRef = useRef(false)
  /**
   * The units of the CURRENT content the carrier has accepted, in the hook's
   * own numbering (never the carrier's absolute one — a continued timeline
   * would otherwise count the previous section's units as this one's). A unit
   * given up on is not in here: it was walked over, not appended, and the
   * section still has it to fetch. Emptied with the append queue.
   */
  const appendedUnitsRef = useRef<Set<number>>(new Set())
  /**
   * Bumped whenever `appendedUnitsRef` is emptied, so an append that was
   * already in flight when the content ended cannot record itself against the
   * content that replaced it.
   */
  const appendedEpochRef = useRef(0)
  /**
   * The first unit this session reads: a jump forward skips the units below it
   * for good, so they must not keep the content "not fully buffered" forever.
   */
  const bufferFloorRef = useRef(0)
  const [isFullyBuffered, setIsFullyBuffered] = useState(false)
  const refreshFullyBuffered = useCallback(() => {
    const total = chunksRef.current.length
    let full = total > 0
    for (let index = bufferFloorRef.current; full && index < total; index += 1) {
      full = appendedUnitsRef.current.has(index)
    }
    setIsFullyBuffered(full)
  }, [])
  const forgetAppendedUnits = useCallback(() => {
    appendedUnitsRef.current = new Set()
    appendedEpochRef.current += 1
    bufferFloorRef.current = 0
    setIsFullyBuffered(false)
  }, [])
  const toCarrierIndex = useCallback(
    (index: number): number => index + unitIndexBaseRef.current,
    []
  )
  const charCountsRef = useRef<number[]>([])
  const totalCharsRef = useRef<number>(0)
  const completedCharsRef = useRef<number>(0)
  const pauseOffsetRef = useRef<number>(0)
  const abortControllerRef = useRef<AbortController | null>(null)
  const requestGenerationRef = useRef(0)
  const animationFrameRef = useRef<number | null>(null)
  const isPlayingRef = useRef(false)
  const currentChunkIndexRef = useRef(0)
  /**
   * The Edge voice of the session, taken from the `voice` option at Play: one
   * chosen while the session runs waits for the next Play. The state mirrors it
   * for the caller's warm-ahead.
   */
  const voiceRef = useRef<string | null>(null)
  const [sessionVoice, setSessionVoice] = useState<string | null>(null)
  /** The choice the held audio was made under; see `HeldChoice`. */
  const heldChoiceRef = useRef<HeldChoice | null>(null)
  /**
   * The session engine (see `lib/tts/session-engine`): chosen at Play, moved
   * OmniVoice -> Edge for the rest of the session when a unit fails. The ref is
   * what synthesis reads; the state mirrors it for the caller (warm-ahead, the
   * fallback marker). Replaced, never mutated, so an identity check tells
   * whether a session's engine changed since a request read it.
   */
  const activeEngineRef = useRef<ActiveEngine>(PLAIN_EDGE)
  const [activeEngine, setActiveEngine] = useState<ActiveEngine>(PLAIN_EDGE)
  const switchEngine = useCallback((next: ActiveEngine) => {
    activeEngineRef.current = next
    setActiveEngine(next)
  }, [])
  /**
   * Whether the next `play()` continues the session that just ended instead
   * of starting one: set by `stop()` with `keepElementRunning` (the reader's
   * section handoff) or `keepSession` (its queue re-seat), and cleared by every
   * other end of a session. A continuation keeps the voice and the engine (and
   * its fallback) and sends no probe, so an auto-advance neither waits for the
   * relay nor walks back onto an OmniVoice that just failed.
   */
  const continuesSessionRef = useRef(false)
  /** False while Play is still asking the relay: there is no engine to continue with yet. */
  const engineChosenRef = useRef(false)
  // Last integer percent emitted to setState, so progress-driven re-renders fire
  // at most ~1/percent instead of on every ~60fps rAF tick (hover flicker fix).
  const lastEmittedPctRef = useRef(-1)
  // Consecutive unreadable units within the current play session — synthesis
  // that never produced bytes, or bytes the element refused. Reset when a unit
  // actually plays to its end (and at the start of a play session), NOT when
  // synthesis merely resolves. Bounds the auto-skip below: a systemic outage
  // (no network, Edge TTS fully down, a decoder that rejects everything) must
  // still surface as a stop + onError instead of racing silently through every
  // remaining chunk.
  const consecutiveFailuresRef = useRef(0)
  // The element's `timeupdate` handler is attached once, at element creation,
  // so it has to reach the CURRENT progress emitter — whose identity changes
  // with `onProgress` — instead of closing over the one that existed at mount.
  const emitProgressRef = useRef<() => void>(() => {})
  // Where a refused start is reported, for the same reason as the progress
  // emitter above: the carrier is created once, at mount, so its callback has
  // to reach the CURRENT unit's handler — the one that still holds this call's
  // generation and abort signal — instead of the one that existed at mount.
  const reportStartRef = useRef<(index: number, started: Promise<void> | undefined) => void>(
    () => {}
  )
  // The `timeupdate`-driven unit advance, reached through a ref for the same
  // reason as the progress emitter: the listener is attached once, at element
  // creation, and the handler it has to reach carries the CURRENT session.
  // `waiting` reaches the same advance with `starved` set — see
  // `reachedEndOfContent` for why starvation is an end-of-content signal.
  const advanceUnitsRef = useRef<(starved?: boolean) => void>(() => {})
  /**
   * The generation and abort signal of the play session now running, or null
   * between sessions.
   *
   * The advance above is driven by an element listener rather than by a call
   * chain, so it cannot close over either — and without them it could not tell
   * a live crossing from one arriving after the user pressed pause.
   */
  const sessionRef = useRef<{ generation: number; signal: AbortSignal } | null>(null)
  /**
   * Where the last `timeupdate` this session ACCEPTED left the playhead, or
   * null until it has accepted one.
   *
   * This is the proof that the element has actually been playing in this
   * session, and the starvation path's guard rests on it: a `waiting` is fired
   * on EVERY start — right after `play()`, before the first frame is
   * decodable — and a one-unit section has every unit on the timeline at that
   * moment, so "all units appended AND the element starved" is true of a
   * section nobody has heard a word of. A start, a resume after pause and a
   * seek all arrive with no accepted tick behind them; only playback that has
   * entered the last unit does. Nulled when a session is seated, NOT when it
   * ends: the suppressed path reads it after a pause so the device log can
   * still say "the element starved at the end" for a session the user gave
   * up on.
   */
  const lastLiveTickRef = useRef<number | null>(null)
  /**
   * Where the element STARVED mid-article in this session, or null while it is
   * not starved.
   *
   * MSE carrier only. A starved element has played everything appended and
   * sits in `waiting` with units still to come, and nothing else will ever
   * wake it: there is no crossing left to reach `playChunk`, which is the only
   * other place a missing unit is asked for again. So the reader asks itself,
   * once, on entering the state. Entered on a `waiting` that finds either a
   * live tick behind it or the playhead at the end of the appended timeline
   * with the append cursor waiting on a unit not on the carrier — the second
   * is how a session resumed AT the gap, which never ticks, gets in (see
   * `waitingAtAppendedEnd`). Cleared by the first live tick past `at` (the
   * element is moving again) and whenever the session ends — the state belongs
   * to the session, like everything it would retry.
   */
  const starvedRef = useRef<{ at: number } | null>(null)

  // Buffer cache: pre-fetched MP3 bytes keyed by chunk index. An entry is
  // dropped once the carrier holds the unit — the carrier then owns the audio.
  const bufferCacheRef = useRef<Map<number, ArrayBuffer>>(new Map())
  // Units whose synthesis THIS session has in flight, to avoid duplicate
  // requests. The set belongs to a session: it is replaced (never cleared) when
  // one ends — by `invalidatePendingRequests`, which every end goes through —
  // and every request deletes itself only from the set it registered
  // in. A resumed session must not take its predecessor's requests — dropped by
  // their aborted signal — for units "already coming", and an old request
  // settling must not remove a marker the new session added.
  const fetchingRef = useRef<Set<number>>(new Set())

  // THE carrier: what actually gets a unit's audio out of the element. Created
  // once per hook instance and never swapped, so the element it holds — and the
  // OS media session hanging off it — survive every content change.
  const carrierRef = useRef<Carrier | null>(null)
  const getCarrier = useCallback((): Carrier => {
    if (!carrierRef.current) {
      // Chosen ONCE, on the first use (the mount effect), and never revisited:
      // the element and the OS media session hanging off it outlive every
      // content change, and a carrier swapped underneath them would take both
      // with it. iPhone Safari has no MediaSource at all, so the src-swap
      // branch is a live path on real devices rather than a legacy one.
      carrierRef.current = isMseAudioSupported()
        ? createMsePlaybackCarrier()
        : createSrcSwapCarrier({
            // The prefetch depth IS the retention window: a unit is prepared
            // BUFFER_AHEAD ahead of the playhead and released once the playhead
            // is past it.
            retainAhead: BUFFER_AHEAD,
            onStarted: (index, started) => reportStartRef.current(index, started),
          })
    }
    return carrierRef.current
  }, [])

  /**
   * Whether the carrier already holds unit `index`, i.e. whether its audio is
   * prepared and a seek to it would play something.
   *
   * `timeline()` is the interface's only view of what a carrier holds, so this
   * is the carrier-agnostic form of the `objectUrls.has(index)` check this hook
   * used to make directly — and it stays true across a strategy that has no
   * object URLs at all.
   */
  const carrierHasUnit = useCallback(
    (index: number): boolean =>
      getCarrier().timeline().startOf(toCarrierIndex(index)) !== null,
    [getCarrier, toCarrierIndex]
  )

  /**
   * A view onto whichever timeline the carrier holds RIGHT NOW.
   *
   * Both carriers REPLACE their timeline object rather than mutating one — the
   * src-swap carrier on every `seekToUnit` (its prune rebuilds it), the MSE one
   * on every teardown — so anything that cached the object returned once would
   * keep answering from a timeline nothing appends to any more. `carrierHasUnit`
   * above is safe because it re-fetches per call; this is the same discipline
   * for the one consumer that has to be handed a timeline instead of asking for
   * one, the boundary tracker.
   */
  const liveTimelineRef = useRef<UnitTimeline | null>(null)
  const getLiveTimeline = useCallback((): UnitTimeline => {
    if (!liveTimelineRef.current) {
      // It also translates between the two numberings (see `unitIndexBaseRef`),
      // which is what keeps the boundary tracker, the progress emitter and the
      // end-of-content question written in the hook's OWN unit indices across a
      // continued timeline. A span belonging to a previous section translates to
      // a negative index — never the current unit, which is exactly what those
      // three already treat as "not mine, do not measure".
      const local = (span: UnitSpan | null): UnitSpan | null =>
        span === null ? null : { ...span, index: span.index - unitIndexBaseRef.current }

      liveTimelineRef.current = {
        push: (index, duration) =>
          local(getCarrier().timeline().push(toCarrierIndex(index), duration)) as UnitSpan,
        unitAt: (time) => local(getCarrier().timeline().unitAt(time)),
        startOf: (index) => getCarrier().timeline().startOf(toCarrierIndex(index)),
        end: () => getCarrier().timeline().end(),
        dropBefore: (time) => getCarrier().timeline().dropBefore(time),
        oldest: () => local(getCarrier().timeline().oldest()),
      }
    }
    return liveTimelineRef.current
  }, [getCarrier, toCarrierIndex])

  /**
   * Turns the element's clock into unit completions — the MSE path's
   * replacement for the per-unit `ended` the src-swap carrier gets for free.
   * Created once, over the live view above, so it survives every rebuild.
   */
  const boundaryTrackerRef = useRef<BoundaryTracker | null>(null)
  const getBoundaryTracker = useCallback((): BoundaryTracker => {
    if (!boundaryTrackerRef.current) {
      boundaryTrackerRef.current = createBoundaryTracker(getLiveTimeline())
    }
    return boundaryTrackerRef.current
  }, [getLiveTimeline])

  // Every caller ends a session (pause/seek, stop, completion, an error stop),
  // so this is the one place the in-flight set is replaced: the aborted
  // requests are no longer coming for anyone, and the next session starts with
  // nothing in flight and asks again (see `fetchingRef`). An ending path that
  // replaced it on its own could be forgotten by the next one — both error
  // stops once were.
  const invalidatePendingRequests = useCallback(() => {
    requestGenerationRef.current += 1
    abortControllerRef.current?.abort()
    abortControllerRef.current = null
    fetchingRef.current = new Set()
  }, [])

  /**
   * The reading speed. The ref is what the element is given, the state is what
   * the caller shows. The ref is filled on first need — always in an effect or
   * a handler, never during render — so an element created before the state has
   * caught up with the storage still starts at the stored speed, and a speed
   * chosen while storage is unavailable still holds for this page.
   */
  const rateRef = useRef<ReadingRate | null>(null)
  const [rate, setRateState] = useState<ReadingRate>(1)
  const currentRate = useCallback((): ReadingRate => (rateRef.current ??= readRate()), [])
  const applyRate = useCallback(
    (element: HTMLAudioElement) => {
      // Both: every new source (and `load()`) resets the element's
      // `playbackRate` to its `defaultPlaybackRate`.
      element.defaultPlaybackRate = currentRate()
      element.playbackRate = currentRate()
    },
    [currentRate]
  )
  const setRate = useCallback(
    (next: ReadingRate) => {
      rateRef.current = next
      writeRate(next)
      if (audioElementRef.current) applyRate(audioElementRef.current)
      // The commit this causes is also what tells the OS media session.
      setRateState(next)
    },
    [applyRate]
  )
  // After mount rather than as the initial state: the server cannot know it.
  useEffect(() => {
    setRateState(currentRate())
  }, [currentRate])

  // Create (once) the single element every unit plays through. Created
  // imperatively rather than rendered by React so nothing about the reader's
  // render tree can remount it mid-article and drop the OS media session.
  const getAudioElement = useCallback((): HTMLAudioElement => {
    if (!audioElementRef.current) {
      const element = document.createElement('audio')
      // playsInline is not declared on HTMLMediaElement in lib.dom, but iOS
      // needs it to keep playback out of the native fullscreen player.
      ;(element as HTMLAudioElement & { playsInline: boolean }).playsInline = true
      element.controls = false
      // Unlike the old MediaStream carrier there IS something to load here, and
      // the next unit's blob is already local — 'auto' lets the element decode
      // its head immediately so the swap at `ended` is inaudible.
      element.preload = 'auto'
      applyRate(element)
      // The authoritative progress clock. requestAnimationFrame is frozen while
      // the page is hidden, so this (~4Hz) is the only thing that keeps the
      // `progress` / `currentTime` STATE moving with the screen off — the whole
      // scenario this change exists for. Concretely: the reader's media-session
      // `previoustrack` handler picks restart-vs-previous-track from
      // `playback.currentTime` (RESTART_THRESHOLD_SECONDS in
      // lib/reader/media-session-tracks), and a lock-screen or headset button
      // press is by definition a hidden-page event — with rAF alone that
      // decision would be made from a minutes-stale elapsed value, and the bar
      // would jump on return. Attached once for the element's whole life — no
      // per-unit add/remove — so a src swap can never drop it mid-article.
      // Advance FIRST, emit second: on one continuous timeline this very tick
      // may be the one that crossed a unit boundary, and the emitter has to
      // measure against the unit the crossing moved to.
      element.addEventListener('timeupdate', () => {
        advanceUnitsRef.current()
        emitProgressRef.current()
      })
      // The end of the article is NOT always a `timeupdate` away. That clock
      // fires while the playhead progresses and stops the moment the element
      // runs out of data, so the last tick before starvation lands wherever it
      // lands — on a device, 0.1–0.35 s short of the buffer's end, outside the
      // tolerance — and the position the element finally settles at is never
      // evaluated at all. `waiting` IS the element saying it settled there.
      // The listener is the hook's own and unconditional, unlike the
      // flag-gated diagnostics one on the same event: the decision hangs off
      // it. `stalled` is deliberately not here — it reports a fetch stall and
      // can fire while playback carries on from the buffer, so reading it as
      // "consumed everything" would cut the last unit short.
      element.addEventListener('waiting', () => {
        advanceUnitsRef.current(true)
      })
      document.body.appendChild(element)
      audioElementRef.current = element
      elementUnlockedRef.current = false
      // The carrier plays through THIS element, and only ever this one.
      getCarrier().attach(element)
    }
    return audioElementRef.current
  }, [applyRate, getCarrier])

  /**
   * Spend the user gesture on the element, synchronously, before anything is
   * awaited.
   *
   * WebKit (iOS Safari, and every iOS browser, since they all use it) gates
   * `play()` on the *gesture task itself*: only a call made synchronously inside
   * the handler — or a later call on an element that call already unlocked —
   * is allowed. Our real per-unit `play()` happens after
   * `await fetchUnitAudio(...)`, which is a different task, so without this poke
   * the very first unit would reject with `NotAllowedError` and the spec's
   * "Apple browsers are no longer carved out" would be a lie.
   *
   * Chrome for Android does NOT need this: its gate is *sticky* user activation,
   * which persists for the document's lifetime, so the `ended`-driven chain,
   * media-session `nexttrack` and resume-after-pause all pass on their own.
   *
   * The element has no source at this point, so nothing becomes audible; the
   * immediate `pause()` keeps it that way if the engine did start something. The
   * returned promise rejects here as a matter of course (`NotSupportedError` for
   * the empty element, `AbortError` for the pause that interrupts it) and that
   * rejection is deliberately swallowed — it is NOT the refused start that
   * `playChunk` reports through `onError`.
   */
  const unlockElementForGesture = useCallback((element: HTMLAudioElement) => {
    if (elementUnlockedRef.current) return
    elementUnlockedRef.current = true
    try {
      const attempt = element.play?.()
      // Swallow BEFORE pausing, not after: `pause()` is exactly what the `catch`
      // below is here for (older engines throw synchronously), and a throw
      // between the two statements would leave the `play()` promise — which
      // rejects as a matter of course here — with no handler at all, surfacing as
      // an unhandledrejection.
      void attempt?.catch?.(() => {})
      element.pause?.()
    } catch {
      // Older engines throw synchronously instead of rejecting; either way an
      // unlock that fails must never surface to the user.
    }
  }, [])

  /**
   * Hand a unit's MP3 to the carrier. Called as soon as the audio lands
   * (prefetch) so the swap at `ended` costs no network round-trip and, on the
   * src-swap carrier, is a local assignment.
   *
   * The duration is 0 — "unmeasurable". Nothing here decodes the media, and a
   * duration derived from byte length and a nominal bitrate would make every
   * later position report a bitrate assumption. The src-swap carrier does not
   * need one: each unit starts its element over at 0 and the element's own
   * `duration` is what progress reads.
   *
   * `continueTimeline` says whether a timeline is already LIVE. It used to be
   * hardcoded true, which left the hook with no way to say "start one" at all —
   * every restart leaned on `rebuild()` having already opened an empty source,
   * so the flag described nothing. Now the first append after a release starts
   * the timeline and every append after it extends the same one, which is the
   * carrier's own gate on when a `MediaSource` may be created. An append that
   * extends across a section boundary is not a special case here: it is simply
   * an append onto a timeline nobody released.
   */
  const appendNow = useCallback(
    async (index: number, data: ArrayBuffer): Promise<void> => {
      const epoch = appendedEpochRef.current
      await getCarrier().appendUnits(
        [{ index: toCarrierIndex(index), data, duration: 0 }],
        { continueTimeline: timelineLiveRef.current }
      )
      timelineLiveRef.current = true
      // Recorded only on success, and only for the content that asked: a unit
      // retried out of order counts when it lands, wherever that is.
      if (epoch === appendedEpochRef.current) {
        appendedUnitsRef.current.add(index)
        refreshFullyBuffered()
      }
      // The section's start is fixed the moment its first unit lands, and this
      // is the only place that can know it before retention takes the unit
      // back off the map. Asking the timeline later — at the first position
      // read — would remember nothing on a session polled only after that.
      //
      // A timeline that starts mid-section (Play from here, a resume in another
      // voice) has no unit 0: the section then starts at the first unit that
      // landed, until a jump back makes unit 0 land after all.
      if (sectionStartRef.current === null || index === 0) {
        sectionStartRef.current = getLiveTimeline().startOf(index)
      }
      // The carrier owns the audio now; holding the bytes too would double the
      // retained audio for the whole buffered window.
      bufferCacheRef.current.delete(index)
    },
    [getCarrier, getLiveTimeline, refreshFullyBuffered, toCarrierIndex]
  )

  /**
   * The next index the MSE carrier is waiting to be handed.
   *
   * On that carrier APPEND ORDER IS AUDIO ORDER: the MPEG byte stream's
   * timestamps continue from wherever the previous append ended and
   * `timestampOffset` stays 0, so whatever the buffer receives second is heard
   * second — whichever unit it is. Synthesis resolves in whatever order the
   * bytes come back, and the Read All News device log showed exactly that:
   * paragraph 3 appended before paragraph 2, and read before it. So a resolved
   * unit waits in `bufferCacheRef` until every index below it has been dealt
   * with, and this cursor is where the wait is measured from. The src-swap
   * carrier keys units by index and never reads it.
   *
   * A unit whose BACKGROUND synthesis or append failed holds its place: the
   * cursor keeps waiting for it and the units behind it wait in the cache.
   * That wait is not forever — the playhead runs to the end of the unit before
   * it, the element starves, and the starved refill asks for it again (see
   * self-heal); the retry lands in order and the queue behind it drains.
   * Skipping it instead let the next unit through at once, and the device log
   * of 2026-09-30 20:18 showed the price: 19 appended straight after 16, the
   * retry of 18 heard after it, 17 never. Only a unit that failed as the
   * CURRENT unit is skipped (see `abandonPendingAppend`): the playhead has
   * moved past it already.
   */
  const appendCursorRef = useRef(0)
  /** Indices the cursor walks over without waiting: `failUnit` moved past them. */
  const skippedAppendsRef = useRef<Set<number>>(new Set())
  /** Whoever is waiting for a queued unit's own append to settle, by index. */
  const appendWaitersRef = useRef<Map<number, Deferred>>(new Map())
  const drainingRef = useRef(false)

  /**
   * Append, in index order, every queued unit the cursor has reached.
   *
   * One drain at a time: a loop that is mid-append picks up whatever lands in
   * the cache meanwhile on its next pass, and a second loop would race it for
   * the same index. The cursor is re-read on every pass because a seek moves it
   * underneath a running append; an append that finishes after the move must
   * not advance it from where the seek put it.
   */
  const drainAppendQueue = useCallback(async (): Promise<void> => {
    if (drainingRef.current) return
    drainingRef.current = true
    try {
      for (;;) {
        const index = appendCursorRef.current
        // Nothing to wait for: the carrier holds it already (a resume walks
        // the cursor back over the units the session appended before the
        // pause), or its unit is not coming.
        if (carrierHasUnit(index) || skippedAppendsRef.current.delete(index)) {
          appendCursorRef.current = index + 1
          continue
        }

        const data = bufferCacheRef.current.get(index)
        if (data === undefined) return

        const waiter = appendWaitersRef.current.get(index)
        try {
          await appendNow(index, data)
        } catch (error) {
          // The buffer refused it. Whoever queued it is told — a `playChunk`
          // counts the failure and gives the unit up through
          // `abandonPendingAppend`, which moves the cursor on; a prefetch only
          // warns and leaves the unit holding its place for self-heal to ask
          // for again. Not here: the cursor has one rule per caller, not one
          // per way of failing.
          bufferCacheRef.current.delete(index)
          appendWaitersRef.current.delete(index)
          waiter?.reject(error)
          return
        }
        appendWaitersRef.current.delete(index)
        if (appendCursorRef.current === index) appendCursorRef.current = index + 1
        waiter?.resolve()
      }
    } finally {
      drainingRef.current = false
    }
  }, [appendNow, carrierHasUnit])

  /**
   * Stop waiting for `index`: it failed as the CURRENT unit and `failUnit` has
   * moved the playhead past it. The units queued behind it are drained at
   * once. A background failure does not come here — it holds its place until
   * self-heal re-requests it (see `appendCursorRef`).
   */
  const abandonPendingAppend = useCallback(
    (index: number) => {
      if (getCarrier().kind !== 'mse') return
      skippedAppendsRef.current.add(index)
      void drainAppendQueue()
    },
    [drainAppendQueue, getCarrier]
  )

  /**
   * Forget every queued unit and start the cursor over at 0 — the session is
   * over and nothing it fetched may outlive it. Whoever was waiting for an
   * append is told it was abandoned, with the same `AbortError` an interrupted
   * synthesis produces, so every catch in this file treats it the same way.
   */
  const resetAppendQueue = useCallback(() => {
    // Every path that ends the session empties this queue — stop, completion,
    // the carrier rebuild — and each is also where "fully buffered" must go
    // back to false: what the next session reads has to be appended again.
    forgetAppendedUnits()
    appendCursorRef.current = 0
    skippedAppendsRef.current.clear()
    bufferCacheRef.current.clear()
    const waiters = Array.from(appendWaitersRef.current.values())
    appendWaitersRef.current.clear()
    for (const waiter of waiters) waiter.reject(new DOMException('Aborted', 'AbortError'))
  }, [forgetAppendedUnits])

  const prepareUnit = useCallback(
    (index: number, data: ArrayBuffer): Promise<void> => {
      // The src-swap carrier keys its units by index: order is irrelevant there
      // and a unit goes straight in, as it always has.
      if (getCarrier().kind !== 'mse') return appendNow(index, data)

      // Below the cursor every index has been dealt with, so this is a retry of
      // a unit the session already walked over (or one the carrier evicted).
      // Nothing is queued behind it and it goes in where it lands.
      if (index < appendCursorRef.current) return appendNow(index, data)

      // A retry of a unit that was given up on: it IS coming after all.
      skippedAppendsRef.current.delete(index)
      bufferCacheRef.current.set(index, data)
      let waiter = appendWaitersRef.current.get(index)
      if (waiter === undefined) {
        waiter = createDeferred()
        appendWaitersRef.current.set(index, waiter)
      }
      void drainAppendQueue()
      return waiter.promise
    },
    [appendNow, drainAppendQueue, getCarrier]
  )

  /**
   * Detach the current unit's `ended` / `error` handlers.
   *
   * Called wherever the unit in the element is abandoned (pause, stop, give-up,
   * completion). Both handlers do check the generation and abort signal, but a
   * *structural* detach is what actually makes a late event harmless: an `ended`
   * that was already queued when the user hit pause would otherwise still run
   * `completedChars += charCounts[index]` and silently inflate progress for the
   * rest of the session. A handler that cannot run at all cannot be broken by a
   * later refactor of those guards either.
   */
  const detachUnitHandlers = useCallback(() => {
    const element = audioElementRef.current
    if (!element) return
    element.onended = null
    element.onerror = null
  }, [])

  /**
   * Drop everything the carrier holds — every unit's audio with it.
   *
   * Called wherever the session ends (completion, the give-up path, `stop()`),
   * because nothing a session prepared may outlive it: a Read All News run that
   * kept one unit's audio per paragraph would retain the whole article's.
   * Releasing a unit the playhead has merely passed is the carrier's own job,
   * at the swap.
   */
  const rebuildCarrier = useCallback(() => {
    getCarrier().rebuild()
    // Nothing is on the timeline now, so the next append STARTS one rather than
    // extending it — and a section that arrives afterwards numbers its units
    // from the carrier's own 0 again.
    timelineLiveRef.current = false
    // The start remembered for it is a position on a timeline that no longer
    // exists; the next one begins at 0 and answers for itself.
    sectionStartRef.current = null
    // Nor is anything queued for it: a unit held back for the timeline that
    // just died belongs to the session that died with it.
    resetAppendQueue()
    // The timeline the tracker was seated on is gone with it. A seat carried
    // across the rebuild would compare a dead span's index against a fresh
    // one — same index, different timeline — and swallow the first unit's
    // completion of the next session. The fresh timeline is empty, so this
    // leaves the tracker unseated and the first tick re-seats it.
    getBoundaryTracker().reseat(0)
  }, [getBoundaryTracker, getCarrier, resetAppendQueue])

  /**
   * A release the hook has decided on but has not carried out yet.
   *
   * `clearSource` is `stop()`'s extra: it drops the element's source as well,
   * which completion deliberately does not (the finished unit is still loaded
   * there with handlers this hook has not detached).
   */
  const pendingReleaseRef = useRef<{ clearSource: boolean } | null>(null)

  /**
   * Decide to drop everything the carrier holds — at the END of this commit.
   *
   * The delay is the whole mechanism, and it is a ONE-COMMIT delay, not a
   * timer. Completion and `stop()` both happen while the caller's `onComplete`
   * is still on the stack, which is BEFORE the caller can tell us whether the
   * section that just ended is handing off to another one: that answer is a
   * `setState` in the caller, and it lands in the same batch as this hook's own
   * completion state. So the decision is taken now and the ACT is taken once
   * that batch has committed, when `continueTimeline` is this commit's answer
   * rather than the previous render's.
   *
   * Nothing may append in between — `flushCarrierRelease` is called at the top
   * of `ensureChunks`, so a start that follows a release synchronously (the
   * queue re-seat does exactly that: `stop()` then `play()` in one block) still
   * rebuilds before the first unit lands.
   */
  const releaseCarrier = useCallback((clearSource: boolean) => {
    pendingReleaseRef.current = {
      clearSource: clearSource || pendingReleaseRef.current?.clearSource === true,
    }
  }, [])

  /**
   * Carry out a pending release, unless the caller has claimed the timeline.
   *
   * The carrier kind is part of the question, not a shortcut. A unit on the
   * src-swap carrier IS a file and there is no timeline to extend, so a handoff
   * there is exactly what it always was and skipping the release would leave a
   * Read All News run holding every section's object URLs for the life of the
   * page. `continueTimeline` changes nothing on that carrier, which is a
   * property of this function rather than of the flag.
   */
  const flushCarrierRelease = useCallback(() => {
    const pending = pendingReleaseRef.current
    if (pending === null) return
    pendingReleaseRef.current = null

    if (continueTimelineRef.current && getCarrier().kind === 'mse') return

    // Ordered as `stop()` used to order it: the audio under the element is
    // about to die, so the element must stop reading it first.
    if (pending.clearSource) audioElementRef.current?.removeAttribute('src')
    rebuildCarrier()
  }, [getCarrier, rebuildCarrier])

  // The backstop, and the only path a release has when nothing plays next: a
  // finished article must not keep its audio alive waiting for a start that
  // never comes. No dependency array on purpose — it is a ref check, and the
  // commit that matters is whichever one carries the caller's answer.
  useEffect(() => {
    flushCarrierRelease()
  })

  // Synthesize a single chunk. The bytes go to the carrier as-is: nothing here
  // decodes them, which is what keeps the synthesis cache's shared ArrayBuffer
  // usable for a replay (see the carrier's wrap).
  const fetchUnitAudio = useCallback(
    async (
      index: number,
      signal: AbortSignal,
      options?: { retry?: boolean }
    ): Promise<ArrayBuffer> => {
      const text = chunksRef.current[index]

      if (signal.aborted) throw new DOMException('Aborted', 'AbortError')

      // Observation only. A handoff on a hidden page once landed the next
      // section's title and nothing after it, and the log could not tell a
      // synthesis that never started from one that hung or one whose result
      // was thrown away. The index is the CARRIER's, so it matches `append N`;
      // visibility is recorded at both ends because the stall only ever
      // happened with the screen off.
      const unit = toCarrierIndex(index)

      // At most two attempts: the session's engine, and — when that was
      // OmniVoice and it failed — Edge, which the session has switched to by
      // then. The OmniVoice failure never leaves this function, so no caller
      // counts it against MAX_CONSECUTIVE_CHUNK_FAILURES, and the caller waiting
      // for this unit simply gets the Edge audio, in its place in the order.
      //
      // The client runs one synthesis at a time, so the total splits into
      // waiting for the slot and synthesizing; `onStart` marks the boundary.
      // `onFirstByte` marks the first audio chunk: after a 30 s stall on
      // 2026-09-30 the stall timeout can only be sized from how long a healthy
      // synthesis takes to its first byte. Only what the client reported is
      // claimed — a client that reports neither gets no parentheses at all.
      // All three are per attempt.
      let arrayBuffer: ArrayBuffer
      let startedAt = Date.now()
      let queueStartedAt: number | undefined
      let firstByteAt: number | undefined
      const elapsed = () => {
        const parts: string[] = []
        if (queueStartedAt !== undefined) parts.push(`queued ${queueStartedAt - startedAt}ms`)
        if (firstByteAt !== undefined) parts.push(`first byte ${firstByteAt - startedAt}ms`)
        return `${Date.now() - startedAt}ms` + (parts.length === 0 ? '' : ` (${parts.join(', ')})`)
      }
      for (;;) {
        const active = activeEngineRef.current
        const engine = active.session.engine
        const unitVoice =
          engine === 'openai' && active.voice
            ? active.voice
            : voiceRef.current || detectLanguage(content)

        startedAt = Date.now()
        queueStartedAt = undefined
        firstByteAt = undefined
        // A self-heal request is marked so a device log can tell the reader
        // recovering from a starve apart from its ordinary read-ahead; an
        // OmniVoice request is marked so the engine of every line is known.
        logReaderEvent(
          'synth-start',
          detailFor(
            unit,
            `${document.visibilityState}${options?.retry ? ' (retry)' : ''}` +
              (engine === 'openai' ? ', openai' : '')
          )
        )

        try {
          arrayBuffer = await synthesizeSpeech(text, {
            voice: unitVoice,
            engine,
            onStart: () => {
              queueStartedAt = Date.now()
            },
            onFirstByte: () => {
              firstByteAt = Date.now()
            },
          })
          break
        } catch (error) {
          // The error's name tells a stall from a closed socket; the same day's
          // log had a retry fail in 1447 ms with nothing to say which it was.
          const name = (error as { name?: unknown } | null)?.name
          const baseName = typeof name === 'string' && name !== '' ? name : 'Error'
          // anytts reports every failure as one TtsError class, so its name no
          // longer separates a refused handshake from a stall — the kind does.
          const errorName = error instanceof TtsError ? `${baseName} ${error.kind}` : baseName
          logReaderEvent(
            'synth-end',
            detailFor(unit, `failed after ${elapsed()}, ${errorName}, ${document.visibilityState}`)
          )

          // Only an OmniVoice failure of the session still running moves the
          // engine; an abort, or a session already over, leaves it alone.
          if (engine !== 'openai' || signal.aborted || isAbortError(error)) throw error
          // Only a real move of the engine is a switch: `afterFailure` hands
          // back the session itself when it has nothing to move to (an abort,
          // already on Edge), and that must never drop the OmniVoice voice.
          const next = afterFailure(active.session, error)
          if (activeEngineRef.current === active && next !== active.session) {
            switchEngine({ session: next, voice: null })
            // From here on the held audio has this session's Edge voice in it,
            // which need not be the one stored when that audio was started.
            if (heldChoiceRef.current) heldChoiceRef.current.edgeVoice = voiceRef.current
            logReaderEvent('engine-fallback', detailFor(index, failureKind(error)))
          }
          // Another unit's failure may have switched the session already; either
          // way this unit is asked of Edge now.
          if (activeEngineRef.current.session.engine !== 'edge') throw error
        }
      }

      if (signal.aborted) {
        logReaderEvent(
          'synth-end',
          detailFor(unit, `${elapsed()}, dropped (aborted), ${document.visibilityState}`)
        )
        throw new DOMException('Aborted', 'AbortError')
      }
      logReaderEvent('synth-end', detailFor(unit, `${elapsed()}, ${document.visibilityState}`))

      // The synthesis cache (lib/tts/client) hands the SAME ArrayBuffer instance
      // to every caller for a given voice+text, so this buffer is shared and
      // must stay intact. The carrier wraps it in a Blob, which COPIES —
      // unlike the old Web Audio decode step, which detached its input and
      // forced a slice(0) dance before every replay.
      return arrayBuffer
    },
    [content, switchEngine, toCarrierIndex]
  )

  /**
   * End the session on an unrecoverable failure. There is exactly one output
   * path now, so anything that reaches here would otherwise be silence with
   * `isPlaying` still true — the failure mode this change exists to prevent.
   *
   * The animation-frame handle is cancelled AND nulled: `runProgressFrame`
   * early-returns without clearing it, so a stale handle left here would make
   * the next `play()` skip re-arming the loop
   * (`if (!animationFrameRef.current)`). The `timeupdate` clock would carry
   * on, so progress would not die outright — but the smooth clock would be
   * gone for the rest of the session and the reader bar would lurch forward
   * ~4×/second instead of gliding.
   *
   * The detail goes through `describeError`, not `error.message`. The
   * parameter is typed `Error`, but the only caller that originates a
   * failure is the `play()` rejection handler, which casts (`error as
   * Error`) whatever the promise rejected with — a promise may reject with
   * anything, and a DOMException subclass or a plain object can carry no
   * message at all. Reading `.message` there leaves the one line that says
   * the reader gave up with no detail, on exactly the failure path the
   * device test exists to capture; `describeError` keeps the NAME, which is
   * the diagnostically useful half.
   */
  const stopWithError = useCallback(
    (error: Error) => {
      logReaderEvent('stop-with-error', describeError(error))
      isPlayingRef.current = false
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
      detachUnitHandlers()
      invalidatePendingRequests()
      setState((prev) => ({ ...prev, isPlaying: false, isBuffering: false }))
      onError?.(error)
    },
    [detachUnitHandlers, invalidatePendingRequests, onError]
  )

  /**
   * THE give-up: too many units in a row were unreadable — systemic (no
   * network, Edge TTS down, a decoder that rejects everything) rather than one
   * bad paragraph. The session ends here, so the whole buffered window of
   * prepared audio goes with it, and the element carries nothing this hook
   * counts as loaded. One helper for both ways past the cap — `playChunk`'s
   * `failUnit` and a failure while starved — so they cannot drift apart.
   */
  const giveUp = useCallback(
    (error: Error) => {
      rebuildCarrier()
      loadedUnitIndexRef.current = null
      stopWithError(error)
    },
    [rebuildCarrier, stopWithError]
  )

  /**
   * Trigger (b) of the starved state: a background synthesis of the CURRENT
   * session failed (the caller has already dropped a superseded session's
   * failure; the unit keeps its place in the append queue). Outside the
   * starved state that only warns — the starved refill asks for the unit again
   * when the playhead reaches the gap. While starved that refill has already
   * run, so the failure counts
   * against the same streak `failUnit` uses and the unit is asked for again;
   * past the cap the session ends loudly instead of retrying forever.
   *
   * Answers whether the caller is to request the unit again.
   */
  const retryWhileStarved = useCallback(
    (error: Error): boolean => {
      if (starvedRef.current === null) return false
      consecutiveFailuresRef.current += 1
      if (consecutiveFailuresRef.current > MAX_CONSECUTIVE_CHUNK_FAILURES) {
        giveUp(error)
        return false
      }
      return true
    },
    [giveUp]
  )

  // Fill the buffer cache for chunks [startIndex .. startIndex + BUFFER_AHEAD)
  const fillBuffer = useCallback(
    (
      startIndex: number,
      generation: number,
      signal: AbortSignal,
      // Passed through to `fetchUnitAudio`: a self-heal refill marks its
      // requests so the log tells them apart from the ordinary read-ahead.
      options?: { retry?: boolean }
    ) => {
      if (generation !== requestGenerationRef.current || signal.aborted) return

      const end = Math.min(startIndex + BUFFER_AHEAD, chunksRef.current.length)
      for (let i = startIndex; i < end; i++) {
        if (
          carrierHasUnit(i) ||
          bufferCacheRef.current.has(i) ||
          fetchingRef.current.has(i)
        ) continue

        const inFlight = fetchingRef.current
        inFlight.add(i)

        fetchUnitAudio(i, signal, options)
          .then((data) => {
            inFlight.delete(i)
            if (generation !== requestGenerationRef.current || signal.aborted) return
            // Give the unit to the carrier now, not at the swap: `ended` must
            // only have to ask for a seek.
            return prepareUnit(i, data)
          })
          .catch((err) => {
            inFlight.delete(i)
            if ((err as Error).name === 'AbortError') return
            console.warn(`[TTS] Buffer fetch failed for chunk ${i}:`, err)
            // A request can outlive its session and still fail for real —
            // synthesis is never handed the signal. It is that session's
            // failure: giving the unit up here would do it in the NEXT
            // session's append queue, whose own request for it is still coming.
            if (generation !== requestGenerationRef.current || signal.aborted) return
            // The unit holds its place: the ones queued behind it wait for
            // it, and the playhead running dry at the gap is what asks for it
            // again (the starved refill). Already starved, that refill has
            // run — so the failure is counted and the unit asked for here.
            if (retryWhileStarved(err as Error)) {
              fillBuffer(i, generation, signal, { retry: true })
            }
          })
      }
    },
    [carrierHasUnit, fetchUnitAudio, prepareUnit, retryWhileStarved]
  )

  /**
   * THE progress emitter — the single source of truth both clocks go through.
   *
   * Progress has two clocks (see the change's design.md):
   *   - `timeupdate` (~4Hz) is the AUTHORITATIVE one, because it keeps firing
   *     while the page is hidden. That is the whole point of this change: phone
   *     screen off, reader playing in the background. rAF stops there, so
   *     without this clock `progress` and `currentTime` would freeze for the
   *     entire hidden stretch and jump on return — and the reader's
   *     media-session `previoustrack` handler, which reads `currentTime` to
   *     choose restart-vs-previous-track, would answer a lock-screen press from
   *     a stale value. (The prebuffer ladder is NOT a consumer: it is keyed on
   *     `isPlaying`/`isBuffering`, not on progress.)
   *   - `requestAnimationFrame` is cosmetic: it does not tick while hidden, and
   *     exists only to move the reader bar smoothly between timeupdates.
   *
   * Both read the SAME `element.currentTime` through this one function; if the
   * percentage maths were duplicated per clock they would drift apart.
   */
  const emitProgress = useCallback(() => {
    const element = audioElementRef.current
    // Also the "stop emitting" gate: after pause/stop/completion the element
    // keeps its `timeupdate` listener attached, but this guard makes it inert.
    if (!isPlayingRef.current || !element) return

    // Only the unit the element is ACTUALLY loaded with may be measured. Between
    // `ended` for unit N and the `src` swap inside `playChunk(N+1)` there is a
    // gap — as long as N+1's synthesis takes — where `completedChars` has already
    // absorbed unit N and `currentChunkIndexRef` already points at N+1, while the
    // element still holds unit N's exhausted media (`currentTime === duration`).
    // Reading that reports "unit N+1 is 100% played", so progress spikes to the
    // end of N+1 and then falls back the instant the swap rewinds the element.
    // Progress must never go backwards, so the gap emits nothing at all.
    if (loadedUnitIndexRef.current !== currentChunkIndexRef.current) return

    let chunkProgress: number
    if (getCarrier().kind === 'mse') {
      // One continuous timeline: the element's clock is ABSOLUTE and its
      // `duration` is the whole buffer, so a unit's own progress can only be
      // measured against that unit's span.
      const span = getLiveTimeline().unitAt(element.currentTime)
      // Null is a gap, dropped media, or a playhead past the last append; a
      // span belonging to a DIFFERENT unit means the playhead has crossed a
      // boundary the tracker has not reported yet. Both are the same "do not
      // measure" case as the loaded-unit guard above — progress read against a
      // span this unit does not own is the spike-then-fall this emitter exists
      // to prevent. (A zero-length span never wins a `unitAt` lookup at all, so
      // the guarded division below cannot be reached with one; the fallback is
      // there because the division must not depend on that being true.)
      if (span === null || span.index !== currentChunkIndexRef.current) return
      chunkProgress =
        span.duration > 0
          ? Math.min((element.currentTime - span.start) / span.duration, 1)
          : 0
    } else {
      // duration is NaN until the element has metadata, and the element rewinds
      // to 0 on every src swap — so an unknown duration reads as "just started"
      // rather than poisoning the percentage with NaN.
      const duration = element.duration
      chunkProgress =
        Number.isFinite(duration) && duration > 0
          ? Math.min(element.currentTime / duration, 1)
          : 0
    }

    const completedChars = completedCharsRef.current
    const currentChunkChars = charCountsRef.current[currentChunkIndexRef.current] || 0
    const currentProgress = completedChars + currentChunkChars * chunkProgress
    const totalProgress = (currentProgress / totalCharsRef.current) * 100

    const clamped = Math.min(totalProgress, 100)
    // Callers see EVERY tick: this is the hook's only unthrottled view of
    // progress, deliberately outside the whole-percent latch guarding setState
    // below.
    onProgress?.(clamped)

    // Only re-render (setState) when the rounded percent actually changes,
    // cutting progress-driven re-renders from ~60/sec to ~1 per 1%. This keeps
    // the backdrop-blur reader bar from re-rendering at 60fps (hover flicker).
    // The latch lives here, shared by both clocks, so a timeupdate and a frame
    // landing on the same percent cost exactly one re-render between them.
    const pct = Math.round(clamped)
    if (pct !== lastEmittedPctRef.current) {
      lastEmittedPctRef.current = pct
      setState((prev) => ({
        ...prev,
        progress: clamped,
        currentTime: prev.totalEstimatedTime * (clamped / 100),
        currentChunkIndex: currentChunkIndexRef.current,
      }))
    }
  }, [getCarrier, getLiveTimeline, onProgress])

  emitProgressRef.current = emitProgress

  // The cosmetic clock: emit, then re-arm. Self-rescheduling stops on its own
  // as soon as playback does, and pause()/stop()/completion additionally cancel
  // the frame already in flight.
  const runProgressFrame = useCallback(() => {
    if (!isPlayingRef.current || !audioElementRef.current) return
    emitProgress()
    animationFrameRef.current = requestAnimationFrame(runProgressFrame)
  }, [emitProgress])

  // Play a single chunk
  const playChunk = useCallback(
    async (index: number, offset: number, generation: number, signal: AbortSignal) => {
      // ABOVE the entry guard, like every other call in this file: the one
      // thing the device log has to be able to say is "the chain reached here",
      // and a call that recorded only after passing the guard could not say it.
      // Read into a boolean first so the entry can be written before the guard
      // is applied and can carry `suppressed` — `||` still short-circuits and
      // both refs are read at the same moment, so playback is untouched.
      //
      // The detail is `index/total`, not a bare index, because the completion
      // path below enters this function once more with `index ===
      // chunksRef.current.length`. `unit-start 6/6` reads as "past the last
      // unit" (the article finished); `unit-start 6/12` is a real next unit —
      // and a real next unit with no `play-called` after it is precisely the
      // screen-off death this instrument is hunting. A bare index made those
      // two outcomes produce an identical log tail. `chunksRef.current` is the
      // live list (`stop()` clears it, `ensureChunks()` fills it), so the count
      // is this call's, not a stale capture.
      const entryRejected = generation !== requestGenerationRef.current || signal.aborted
      logReaderEvent('unit-start', `${index}/${chunksRef.current.length}`, {
        suppressed: entryRejected,
      })

      if (entryRejected) return

      if (index >= chunksRef.current.length) {
        // All chunks played
        isPlayingRef.current = false
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
          animationFrameRef.current = null
        }
        detachUnitHandlers()
        invalidatePendingRequests()
        setState((prev) => ({ ...prev, isPlaying: false, progress: 100 }))
        onComplete?.()

        currentChunkIndexRef.current = 0
        completedCharsRef.current = 0
        loadedUnitIndexRef.current = null
        pauseOffsetRef.current = 0
        resetAppendQueue()
        starvedRef.current = null
        // The last unit is consumed: nothing may outlive the article — unless
        // the caller's `onComplete`, which has just run, is handing this
        // timeline to the next section. That answer arrives with this commit,
        // so the release is decided here and taken there.
        releaseCarrier(false)
        return
      }

      const element = getAudioElement()
      const carrier = getCarrier()

      /**
       * A unit can fail two ways — synthesis never produced bytes, or the element
       * refused the bytes it was handed (`error`: undecodable MP3, dead object
       * URL). Both mean "this unit is unreadable", so both get the same
       * treatment: drop it, count its characters complete so progress does not
       * stall on it, and continue — bounded by the same streak counter, so a
       * systemic outage still stops loudly instead of racing silently through
       * the rest of the article.
       */
      const failUnit = (failedIndex: number, error: Error) => {
        // The index leads the detail, `: ` separates it from anything free-form
        // (see `detailFor`): which unit was dropped is the first thing the log
        // is read for. The remainder goes through `describeError` for the same
        // reason as `stopWithError`: the `fetchUnitAudio` catch hands this the
        // original rejection under an `error as Error` cast, so a rejection
        // without a message would otherwise reduce the line to a bare index.
        logReaderEvent('synthesis-failed', detailFor(failedIndex, describeError(error)))
        consecutiveFailuresRef.current += 1

        // The unit is abandoned, so the element is no longer carrying anything
        // this hook counts as loaded. Its audio is released by the carrier the
        // moment the next unit is sought — and on the give-up path below, where
        // there is no next unit, by the rebuild.
        if (loadedUnitIndexRef.current === failedIndex) {
          loadedUnitIndexRef.current = null
        }

        if (consecutiveFailuresRef.current > MAX_CONSECUTIVE_CHUNK_FAILURES) {
          giveUp(error)
          return
        }

        // A single unreadable unit must not strand playback waiting for the user
        // to press Play again.
        completedCharsRef.current += charCountsRef.current[failedIndex] || 0
        // Nor may it strand the units queued behind it on the MSE carrier: the
        // next unit's append is what the cursor was waiting on this one for.
        abandonPendingAppend(failedIndex)
        void playChunk(failedIndex + 1, 0, generation, signal)
      }

      currentChunkIndexRef.current = index

      // Eagerly start buffering upcoming chunks
      fillBuffer(index + 1, generation, signal)

      // Resuming the unit the element already holds: keep its source (a src
      // assignment rewinds) and just seek back to where pause() left off.
      //
      // On the MSE carrier there is no offset to come back to — the element
      // keeps its own `currentTime` across a pause on one continuous timeline —
      // so what makes this a resume is ONLY that the element is already
      // positioned inside this unit. A natural unit advance arrives here the
      // same way, which is exactly what keeps it free of a seek: the playhead
      // walked into the span on its own and re-pointing it could only rewind.
      const resuming =
        loadedUnitIndexRef.current === index &&
        carrierHasUnit(index) &&
        (carrier.kind === 'mse' || offset > 0)

      if (!resuming) {
        // The previous unit is abandoned the moment this branch commits to a new
        // one — and it stays abandoned across the `await` below, which can be
        // arbitrarily long when this unit is not buffered yet. Without a detach
        // here the OLD unit's `onended`/`onerror` stay live for that whole
        // window, and every one of their guards (generation, abort signal,
        // `isPlaying`) still passes: a stray element `error` would run
        // `failUnit(previous)` a SECOND time, double-counting that unit's
        // characters into `completedChars` for the rest of the session and
        // issuing a duplicate `playChunk` for this index. This is the case
        // `detachUnitHandlers` exists to make structurally impossible. The
        // resuming branch deliberately skips it: there the element keeps its
        // `src` and position, and the handlers below are simply re-pointed at
        // the same unit.
        detachUnitHandlers()

        if (!carrierHasUnit(index)) {
          let data = bufferCacheRef.current.get(index)

          if (!data) {
            // Not buffered yet — fetch inline and show buffering state
            setState((prev) => ({ ...prev, isBuffering: true }))

            try {
              data = await fetchUnitAudio(index, signal)
            } catch (error) {
              if (
                generation !== requestGenerationRef.current ||
                signal.aborted ||
                (error as Error).name === 'AbortError'
              ) return
              console.warn(`[TTS] Chunk ${index} failed:`, error)

              // Synthesis stalled even after lib/tts-client's own retry.
              failUnit(index, error as Error)
              return
            }
          }

          try {
            await prepareUnit(index, data)
          } catch (error) {
            // The src-swap carrier cannot refuse a unit; the MSE one can — a
            // SourceBuffer that rejects an append poisons its own queue, and
            // `appendUnits` rejects to say so. Without this catch that refusal
            // escapes as an unhandled rejection (nothing awaits `playChunk`)
            // and the unit is never counted against the failure streak, so a
            // buffer refusing everything would leave the reader silent with
            // `isPlaying` still true — the exact failure this change exists to
            // remove. It is a unit failure of the same kind as synthesis never
            // producing bytes, and is treated as one.
            if (
              generation !== requestGenerationRef.current ||
              signal.aborted ||
              (error as Error).name === 'AbortError'
            ) return
            console.warn(`[TTS] Chunk ${index} could not be prepared:`, error)
            failUnit(index, error as Error)
            return
          }
        }

        if (
          generation !== requestGenerationRef.current ||
          signal.aborted ||
          !isPlayingRef.current
        ) return // Stopped while fetching

        setState((prev) => ({ ...prev, isBuffering: false, currentChunkIndex: index }))

        // The unit the element will carry from here on. The carrier is asked
        // for it below, once this unit's handlers are in place — it releases
        // the units the playhead has left behind as part of the same swap.
        loadedUnitIndexRef.current = index
      } else {
        setState((prev) => ({ ...prev, isBuffering: false, currentChunkIndex: index }))
        // Only the src-swap path has an offset to restore — see `resuming`. On
        // the MSE carrier the element's position is already the right one, and
        // writing 0 over it would rewind the whole timeline.
        if (offset > 0) element.currentTime = offset
      }

      /**
       * The shared early-return guard of all three handlers below, evaluated
       * ONCE so the log can be written before it is applied.
       *
       * Reading it into a boolean changes nothing about playback — `||` still
       * short-circuits and every ref is read at the same moment — but it is what
       * lets the entry go in ABOVE the guard and carry `suppressed`. Logged
       * below the guard instead, a suppressed event would leave no trace at all,
       * and on a device that is byte-for-byte identical to a page that never
       * resumed executing — the exact ambiguity this instrument exists to
       * remove.
       */
      const guardRejects = () =>
        !isPlayingRef.current ||
        generation !== requestGenerationRef.current ||
        signal.aborted

      // A unit's completion, on the carrier that HAS one per unit.
      //
      // There is no `ended` at a seam inside one MSE buffer — `advanceUnits`
      // reads the crossing off the clock instead — so on that carrier this
      // handler is not merely unreachable, it is a SECOND counter for the same
      // event. An `ended` that did arrive there (a truncated append, a source
      // ended by a future caller) would add the unit's characters on top of the
      // crossing's and issue a duplicate `playChunk` for the next unit; today
      // only the progress span-guard hides it. So the MSE path detaches the
      // handler rather than resting on it never firing.
      element.onended =
        carrier.kind === 'mse'
          ? null
          : () => {
              const suppressed = guardRejects()
              logReaderEvent('unit-ended', detailFor(index), { suppressed })
              if (suppressed) return
              // A unit that played all the way through is the only real proof
              // the pipeline is healthy, so THAT is what clears the failure
              // streak. Synthesis merely resolving is not proof: an element
              // `error` means the bytes were unusable, and resetting the streak
              // on those would let a systemic decode failure skip every unit in
              // the article without ever reaching
              // MAX_CONSECUTIVE_CHUNK_FAILURES.
              consecutiveFailuresRef.current = 0
              completedCharsRef.current += charCountsRef.current[index] || 0
              void playChunk(index + 1, 0, generation, signal)
            }

      // The element could not use the media it was handed. With the Web Audio
      // carrier gone there is nothing to retry on, so this is a unit failure of
      // exactly the same kind as a synthesis failure.
      element.onerror = () => {
        const suppressed = guardRejects()
        logReaderEvent('element-error', detailFor(index), { suppressed })
        if (suppressed) return
        detachUnitHandlers()
        const mediaError = element.error
        failUnit(
          index,
          new Error(
            `[TTS] Media element failed on unit ${index}` +
              (mediaError?.message ? `: ${mediaError.message}` : '')
          )
        )
      }

      // A refused start is the one thing that must never be swallowed: there is
      // no second output path, so silence with `isPlaying` left true is the only
      // other outcome. (The gesture-unlock poke in play() is a separate call and
      // swallows its own, expected, rejection.)
      //
      // It reads the same whether the carrier started the element (a new unit)
      // or this call did (a mid-unit resume, where re-seeking would reassign the
      // source and rewind), so both go through one reporter.
      const reportStart = (startedIndex: number, started: Promise<void> | undefined) => {
        void started?.catch?.((error: unknown) => {
          const suppressed = guardRejects()
          logReaderEvent('play-rejected', detailFor(startedIndex, describeError(error)), {
            suppressed,
          })
          if (suppressed) return
          console.warn(`[TTS] Element refused to play unit ${startedIndex}:`, error)
          stopWithError(error as Error)
        })
      }
      reportStartRef.current = reportStart

      // `play-called` is written on exactly the paths that call `play()`, and
      // ABOVE the call on each of them, so the device log's "play-called with
      // no start after it" reading stays honest. It used to sit here
      // unconditionally, and on the MSE carrier's natural advance — where
      // nothing below calls `play()` at all — the log claimed a start the
      // element never made. The two Read All News device logs read like the
      // phone had started every unit, when it had started one.
      if (carrier.kind === 'mse') {
        // One continuous timeline, so a unit is a POSITION and this call has at
        // most two things to do — and on a natural advance, neither.
        //
        // The element is re-pointed only when the playhead is not already
        // inside this unit (a session start, or a "play from here" jump), and
        // it is STARTED only when it is not already running. Every `src`
        // assignment and every `play()` is a boundary at which a backgrounded
        // phone can revoke the page's media status, and having none of them per
        // unit is the whole reason this carrier exists.
        if (!resuming) {
          // Also taken on a handoff that kept the element running (see
          // `TTSStopOptions`). The seek is kept there on purpose: the playhead
          // sits at, or within the completion tolerance short of, the end of
          // the finished section, which IS this unit's start — so the write
          // lands on the same position or moves forward over a tail already
          // counted as read. It never rewinds audio that played, and without
          // it a playhead parked short of the boundary would be left outside
          // this unit's span.
          carrier.seekToUnit(toCarrierIndex(index))
          // The seek MOVED the playhead; nothing was read on the way. Re-seat
          // so the next tick does not report every span between the old
          // position and the new one as completed.
          getBoundaryTracker().reseat(element.currentTime)
        }
        if (element.paused) {
          logReaderEvent('play-called', detailFor(index))
          reportStart(index, element.play?.())
        } else {
          // The element is already running and simply carries on into this
          // unit — the boundary the carrier makes free. Recorded under its own
          // name so every unit still leaves a line, and so a log can tell a
          // natural advance from the seek a running "play from here" makes.
          logReaderEvent('unit-resume', resuming ? detailFor(index) : detailFor(index, 'seek'))
        }
      } else if (resuming) {
        logReaderEvent('play-called', detailFor(index))
        reportStart(index, element.play?.())
      } else {
        // THE unit swap: the carrier points the element at unit `index`,
        // releases what is behind the playhead, and starts it.
        logReaderEvent('play-called', detailFor(index))
        carrier.seekToUnit(toCarrierIndex(index))
      }

      // Only the smooth-bar clock needs starting here; `timeupdate` is already
      // wired to the element and starts emitting on its own once it plays.
      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(runProgressFrame)
      }
    },
    [
      abandonPendingAppend,
      carrierHasUnit,
      detachUnitHandlers,
      fetchUnitAudio,
      fillBuffer,
      getAudioElement,
      getBoundaryTracker,
      getCarrier,
      giveUp,
      invalidatePendingRequests,
      onComplete,
      prepareUnit,
      releaseCarrier,
      resetAppendQueue,
      runProgressFrame,
      stopWithError,
      toCarrierIndex,
    ]
  )

  /**
   * Whether the playhead has read the article out — the MSE path's replacement
   * for the `ended` the src-swap path gets from the element.
   *
   * There is no `ended` here and there deliberately will not be one:
   * `endOfStream()` would close the `MediaSource`, and a section handoff
   * extends the SAME timeline with more appends, which an ended source refuses.
   * The end of the CONTENT is therefore a question only the hook can answer,
   * because only the hook knows whether more units are coming. It asks two
   * independent ones:
   *
   * 1. IS EVERY UNIT STILL AHEAD OF ME ON THE TIMELINE? Not "is the timeline
   *    finished" — it never is, it only stops growing for a while. So the
   *    question is asked about the CHUNK LIST instead: every index from the one
   *    being read through the last one must have media. That is what separates
   *    the article ending from the ordinary mid-article stall where the
   *    pipeline outran the appender and the playhead is parked at the buffer's
   *    end waiting for the next unit to synthesise. It is asked over a RANGE,
   *    not just about the last index, because prefetch is parallel and resolves
   *    in whatever order the bytes come back: the buffer can hold the final
   *    unit while an earlier one is still in flight, and finishing there would
   *    drop a unit nobody read. The range starts at the current unit rather
   *    than at 0 so that a retention trim, which evicts only media far behind
   *    the playhead, cannot make a finished article look unfinished.
   *
   * 2. HAS THE PLAYHEAD CONSUMED EVERYTHING APPENDED? `end()` is the buffer's
   *    own absolute end (the spans telescope onto it and a retention trim
   *    cannot rewind it), so this is a fact about the playhead, not a claim
   *    that nothing more will ever be appended.
   *
   * That is what makes it race-free and what makes it compose with a timeline
   * that keeps growing. Mid-article the first question is false while units are
   * still arriving; across a section handoff the chunk list is replaced, the
   * new section's units are not on the timeline yet, and `end()` starts moving
   * again — so the answer goes back to false on its own without anything here
   * assuming the timeline ever stops.
   *
   * The loop is bounded in practice as well as in principle: it only runs at a
   * buffer stall, and the buffer never holds more than `BUFFER_AHEAD` units
   * beyond the one being read, so either the last index is within a few of the
   * current one or the very first lookup answers null.
   */
  const reachedEndOfContent = useCallback(
    (currentTime: number, starved = false): boolean => {
      const lastIndex = chunksRef.current.length - 1
      if (lastIndex < 0) return false

      const timeline = getLiveTimeline()
      // The loop is the ONE place presence is checked; the start it leaves
      // behind is the last unit's, and the starvation branch below measures
      // against it without asking a second time.
      let lastStart: number | null = null
      for (let index = currentChunkIndexRef.current; index <= lastIndex; index += 1) {
        lastStart = timeline.startOf(index)
        if (lastStart === null) return false
      }

      if (currentTime >= timeline.end() - END_OF_CONTENT_TOLERANCE_SECONDS) return true

      // STARVATION, the second way in, and the one that does not depend on the
      // tolerance at all. An element that has run out of data with every
      // remaining unit on the timeline has consumed everything there is; how
      // far short of the buffer's end its final position reads is a property
      // of the sink (~0.1 s on the device that produced the log, more over
      // Bluetooth), which is exactly why widening the tolerance is not a fix.
      //
      // The guard is that a tick this session accepted has already put the
      // playhead inside the last unit: the element has been HEARD reading it.
      // Strictly inside — a seek to the last unit lands a tick exactly on its
      // start, and the `waiting` every start produces must not finish it.
      if (!starved) return false
      const lastTick = lastLiveTickRef.current
      return lastTick !== null && lastStart !== null && lastTick > lastStart
    },
    [getLiveTimeline]
  )

  /**
   * Whether the element stands at the end of everything appended while the
   * append cursor waits on a unit the carrier does not hold — the starved
   * state by its definition, read from position rather than from a tick.
   *
   * The cursor is walked read-only, the way `drainAppendQueue` would walk it:
   * a resume puts it back at the start unit and it only moves on the next
   * drain, so its stored value may still point at a unit the carrier holds.
   */
  const waitingAtAppendedEnd = useCallback(
    ({ currentTime, playbackRate }: HTMLMediaElement): boolean => {
      const timeline = getLiveTimeline()
      const unitStart = timeline.startOf(currentChunkIndexRef.current)
      const atUnitStart =
        unitStart !== null && currentTime <= unitStart + UNIT_START_EPSILON_SECONDS
      const tolerance =
        STARVED_AT_END_TOLERANCE_SECONDS * (atUnitStart ? 1 : Math.max(1, playbackRate))
      if (timeline.end() - currentTime > tolerance) return false
      let index = appendCursorRef.current
      while (carrierHasUnit(index) || skippedAppendsRef.current.has(index)) index += 1
      return index < chunksRef.current.length
    },
    [carrierHasUnit, getLiveTimeline]
  )

  /**
   * THE unit advance on the MSE carrier.
   *
   * One continuous timeline has no `ended` at a seam, so "unit N has been read"
   * can only be observed by the playhead crossing out of N's span. `timeupdate`
   * is the clock to observe it on — it is driven by the media pipeline, which a
   * backgrounded page keeps running long after rAF and timers are throttled —
   * and the boundary tracker turns a tick into completions, several at once
   * when a throttled page skipped ticks entirely.
   *
   * The bookkeeping is the same `onended` does on the src-swap path. What comes
   * after it is not: `playChunk` is entered for the new unit with the element
   * ALREADY carrying it, so that call neither seeks nor starts anything — it
   * only re-points the handlers, refills the buffer and moves the state.
   */
  const advanceUnits = useCallback((starved = false) => {
    if (getCarrier().kind !== 'mse') return

    const element = audioElementRef.current
    if (element === null) return

    const session = sessionRef.current
    // The same guard the element handlers apply, leg for leg, and for the same
    // reason: a tick delivered after a pause or a superseded session must not
    // count a unit complete. The window is real rather than theoretical —
    // `playFromUnit` calls `interrupt()` and deliberately leaves the element
    // RUNNING, so ticks keep arriving until the next session is seated.
    //
    // The fifth leg is `emitProgress`'s, for the identical reason: only the
    // unit the element is ACTUALLY loaded with may be measured, and only its
    // boundaries may be counted. The four session legs do NOT cover that case.
    // `playFromUnit` ends the session, seeds `completedChars` from the units
    // before its target, clears `loadedUnitIndex` and then starts a NEW,
    // perfectly valid session — which sits in `playChunk`'s synthesis `await`
    // with the element still running at the OLD position and the boundary
    // tracker still seated on the old unit. Every session leg passes there, so
    // a crossing in that window is booked against the new session: its unit's
    // characters are added on top of the seed and counted twice for the rest of
    // the article, and `playChunk` is entered for a unit nobody asked for.
    // `playChunk` closes the window itself — it sets `loadedUnitIndex` and
    // reseats the tracker in the same synchronous block as the seek — so this
    // leg is exactly "the element is not yet where the hook is".
    //
    // Read into a boolean, like `playChunk`'s own entry guard, so the log can
    // be written before the guard is applied.
    const suppressed =
      !isPlayingRef.current ||
      session === null ||
      session.generation !== requestGenerationRef.current ||
      session.signal.aborted ||
      loadedUnitIndexRef.current !== currentChunkIndexRef.current

    if (suppressed) {
      // Recorded ABOVE the guard's effect, matching every other entry in this
      // file: a crossing dropped here is otherwise byte-for-byte identical, in
      // the log, to a page that never resumed executing — the exact ambiguity
      // the instrument was built to remove.
      //
      // The tracker is deliberately NOT consulted: `advance` moves the seat,
      // and consuming the very crossing the guard is refusing would lose it for
      // the session that resumes. The timeline is peeked at instead — a
      // read-only question — so the entry is written on the ticks that WOULD
      // have reported something and on no others.
      //
      // BOTH things this tick would have done, not just the crossing: past the
      // last append `unitAt` answers null, which is the END of the article —
      // the one moment the instrument most needs to see, because a reader that
      // stops there is indistinguishable in the log from a page that never
      // resumed executing unless the suppressed tick leaves a trace of its own.
      // `reachedEndOfContent` is read-only too, so asking it here consumes
      // nothing either.
      const span = getLiveTimeline().unitAt(element.currentTime)
      const wouldHaveReported =
        (span !== null && span.index !== currentChunkIndexRef.current) ||
        reachedEndOfContent(element.currentTime, starved)
      if (wouldHaveReported) {
        logReaderEvent(
          'unit-ended',
          detailFor(currentChunkIndexRef.current, starved ? 'starved' : undefined),
          { suppressed: true }
        )
      }
      return
    }

    // A tick that passed every leg of the guard is the element playing in this
    // session; recorded BEFORE the questions below so the starvation guard can
    // see the very tick that entered the last unit. A `waiting` is not a tick:
    // it says where the element STOPPED, and must not count as having played.
    if (!starved) lastLiveTickRef.current = element.currentTime
    // The element is moving again: whatever it starved on has arrived.
    if (!starved && starvedRef.current !== null && element.currentTime > starvedRef.current.at) {
      starvedRef.current = null
    }

    const completed = getBoundaryTracker().advance(element.currentTime)

    if (completed.length > 0) {
      for (const finished of completed) {
        logReaderEvent('unit-ended', detailFor(finished), { suppressed: false })
        // A unit read all the way through is the only real proof the pipeline
        // is healthy — the same reason `onended` clears the streak on the other
        // path.
        consecutiveFailuresRef.current = 0
        completedCharsRef.current += charCountsRef.current[finished] || 0
      }

      // The LAST completion, not the first. The tracker returns several indices
      // precisely because a hidden page skips ticks, so one tick can land whole
      // units later — and entering `playChunk` for a unit the playhead has
      // already left would make that call a "resume" of a span nothing is
      // reading, with the progress span-guard then suppressing every emission
      // for the rest of the article.
      const next = completed[completed.length - 1] + 1
      // The element is already carrying it: the playhead walked in on its own.
      // Saying so here is what makes the `playChunk` below a resume rather than
      // a jump, and therefore what keeps the advance free of a seek.
      loadedUnitIndexRef.current = next
      void playChunk(next, 0, session.generation, session.signal)
      // NO return: a tick that crossed a boundary can ALSO be the tick that ran
      // out of article. "Crossed" and "reached the end" are not exclusive — a
      // crossing puts the playhead strictly before `end()`, but the question
      // below is whether it is within END_OF_CONTENT_TOLERANCE_SECONDS of it,
      // and a tick landing in the FINAL unit's last tenth of a second answers
      // both yes. Returning here left that tick booking its crossings and
      // nothing else, so the article hung with `isPlaying` true a fraction of a
      // second from its end — and it needs the tick that enters the last unit
      // to be the last tick the element delivers, which is exactly the skipped
      // tick this whole path exists to survive, and is near-certain when the
      // final unit is shorter than the gap between ticks.
    }

    // Either the playhead is still inside the unit it was in, or it has run off
    // the end of everything appended, or the crossing above landed it in the
    // last unit's final moments.
    if (!reachedEndOfContent(element.currentTime, starved)) {
      // STARVED mid-article: the element has run out of appended media with
      // units still to come. Nothing else will ever ask for the one it waits
      // on — a prefetch that failed while media was still playing only warned,
      // and the crossing that would reach `playChunk` cannot happen on a
      // stopped clock — so the reader refills the window itself, once per
      // starvation. `fillBuffer` skips units the carrier holds, units buffered
      // and units in flight, so a `waiting` from a mere decoder hiccup costs
      // nothing.
      //
      // Two ways to know the element has played everything appended. A tick
      // this session accepted is one — and it is also what keeps out the
      // start-up `waiting` every start produces, before a frame has played.
      // The other is where the element stands: at the end of the appended
      // timeline, with the append cursor waiting on a unit the carrier does
      // not hold. A session seated AT the gap — a resume after a pause there —
      // has no tick behind it and never gets one (its clock is stopped), so
      // without this leg nothing would ever ask for the unit again. A start
      // does not pass it: the playhead is then at the new unit's first sample,
      // a whole unit short of the timeline's end (for a very short unit, see
      // STARVED_AT_END_TOLERANCE_SECONDS).
      if (
        starved &&
        starvedRef.current === null &&
        (lastLiveTickRef.current !== null || waitingAtAppendedEnd(element))
      ) {
        starvedRef.current = { at: element.currentTime }
        logReaderEvent('starved', detailFor(currentChunkIndexRef.current))
        fillBuffer(currentChunkIndexRef.current + 1, session.generation, session.signal, {
          retry: true,
        })
      }
      return
    }

    // The tail the tracker will never report: `unitAt` past the final append
    // returns null and the seat is KEPT, so the pipeline outrunning the
    // appender mid-article is not mistaken for a completion — which also means
    // the last unit's own crossing never arrives. It is booked here instead,
    // exactly as `onended` books it on the other path. Everything from the
    // current unit to the last, not just the last: the same throttled page that
    // makes a crossing several units wide can skip the whole tail of an article
    // in one tick, and `reachedEndOfContent` has already established that every
    // one of them had media.
    //
    // `currentChunkIndexRef` is the right lower bound on BOTH ways in, and on
    // the fall-through it is already the unit after the last crossing: nothing
    // in `playChunk` awaits before `currentChunkIndexRef.current = index`, so
    // that assignment has run by the time the synchronous `void` call above
    // returns. The units the crossing booked are therefore strictly below this
    // bound and cannot be booked a second time here. (Were the crossing's
    // `next` already past the last unit, `playChunk` completed the article on
    // the spot — and its rebuild empties the timeline, so `reachedEndOfContent`
    // answered false above and this loop was never reached at all.)
    for (
      let finished = currentChunkIndexRef.current;
      finished < chunksRef.current.length;
      finished += 1
    ) {
      // `starved` is the WHY, and the field instrument needs it: a tail booked
      // by starvation and one booked by the tolerance read identically without
      // it, and it is the former that distinguishes the fixed reader from one
      // that happened to stop inside the tolerance.
      logReaderEvent('unit-ended', detailFor(finished, starved ? 'starved' : undefined), {
        suppressed: false,
      })
      completedCharsRef.current += charCountsRef.current[finished] || 0
    }
    consecutiveFailuresRef.current = 0

    // The one entry into the completion branch on this carrier. It runs
    // synchronously — no `await` precedes it — so `isPlaying` is already false
    // and the generation already bumped by the time this tick returns, and the
    // guard above rejects every later tick. The rebuild it performs empties the
    // timeline too, so `reachedEndOfContent` cannot answer true a second time
    // either.
    void playChunk(chunksRef.current.length, 0, session.generation, session.signal)
  }, [
    fillBuffer,
    getBoundaryTracker,
    getCarrier,
    getLiveTimeline,
    playChunk,
    reachedEndOfContent,
    waitingAtAppendedEnd,
  ])

  advanceUnitsRef.current = advanceUnits

  // Initialize chunks on first play or after completion reset. Prefer pre-split
  // speech units (title → TLDR → body) when the caller supplies them; otherwise
  // fall back to length-based chunking of the raw content. No-op once
  // initialized — `stop()` clears the list.
  const ensureChunks = useCallback(() => {
    // Before anything is appended, never after: the queue re-seat path calls
    // `stop()` and `play()` in one synchronous block, so a release still owed
    // has to be settled here or the first unit of the new section would land on
    // the timeline the rebuild is about to throw away.
    flushCarrierRelease()

    if (chunksRef.current.length > 0) return

    // A section numbers its units from 0; the CARRIER numbers them from
    // wherever the timeline it is continuing left off. Continuing needs both
    // halves to be true: the caller has to have declared the handoff AND a
    // timeline has to have survived it — after a release there is nothing to
    // extend and the numbering starts over with the buffer.
    const continuing = continueTimelineRef.current && timelineLiveRef.current
    unitIndexBaseRef.current = continuing ? nextUnitIndexRef.current : 0
    // A re-based unit 0 is a different unit at a different absolute position:
    // whatever start was remembered belonged to the section that just ended.
    // Today `stop()` has already forgotten it (it is what empties the list
    // this branch fills), so this line is the invariant's anchor rather than
    // its only guard: the memory belongs to the base, and a path that moved
    // the base without a stop would still forget with it.
    sectionStartRef.current = null

    // New content: nothing of it has been appended yet.
    forgetAppendedUnits()
    const providedUnits = unitsRef.current
    chunksRef.current =
      providedUnits && providedUnits.length > 0
        ? providedUnits
        : splitIntoChunks(content)
    nextUnitIndexRef.current = unitIndexBaseRef.current + chunksRef.current.length
    charCountsRef.current = chunksRef.current.map((c) => c.length)
    totalCharsRef.current = charCountsRef.current.reduce((a, b) => a + b, 0)

    const estimatedSeconds = totalCharsRef.current / 15
    setState((prev) => ({
      ...prev,
      totalChunks: chunksRef.current.length,
      totalEstimatedTime: estimatedSeconds,
    }))
  }, [content, flushCarrierRelease, forgetAppendedUnits])

  /**
   * Where the OS should be told the reader is — section-relative, or nothing.
   *
   * Only the MSE carrier needs this. There, a section is a stretch of one
   * continuous timeline that survives handoffs, so the element's clock says
   * "41 minutes" on a track the OS was just told is new, against a duration of
   * NaN; a car head unit forwards that over AVRCP and fragile implementations
   * wedge on it. The src-swap carrier is left exactly as it was: one unit per
   * `src`, so the element already describes the media it is playing and Chrome
   * derives a coherent position from it on its own.
   *
   * `sectionStartRef` is this section's first unit in the hook's own
   * numbering, translated to the carrier's absolute timeline and remembered at
   * the append that put it there (`appendNow`) — so this is the section start
   * whatever the timeline was continued from. It is NOT read off the timeline
   * here: `startOf(0)` answers only while unit 0 is still mapped, and retention
   * unmaps it once the playhead is a window past it. Reading it live fell
   * through to the handoff fallback below, and the lock screen showed 0 s of
   * 0 s for the rest of every section longer than the window.
   *
   * Nothing is remembered for the moment between a handoff and the new
   * section's first append; `end()` is where that append will land, which is
   * where the section starts. The playhead is still a hair behind it, so that
   * window publishes a track at 0 s of 0 s rather than the previous section's
   * minutes.
   *
   * Null means "no track to be in": the src-swap carrier, an element that does
   * not exist yet, or a timeline the reader has released (stop, teardown) —
   * the last of which is what clears a stale position off the lock screen.
   */
  const readMediaPosition = useCallback((): MediaPositionSnapshot | null => {
    const element = audioElementRef.current
    if (element === null) return null
    if (getCarrier().kind !== 'mse') return null
    // Nothing has been appended to this timeline, or it has been released: an
    // empty timeline maps no media, and "0 s of 0 s" on a track nothing is
    // playing is a scrubber that lies.
    if (!timelineLiveRef.current) return null

    const timeline = getLiveTimeline()
    const sectionStart = sectionStartRef.current ?? timeline.end()

    return sectionRelativePosition(
      element.currentTime,
      sectionStart,
      timeline.end(),
      element.playbackRate
    )
  }, [getCarrier, getLiveTimeline])

  // Play / resume
  const play = useCallback(async () => {
    if (isPlayingRef.current) return

    // FIRST, and before any await: this call may be running inside the user's
    // tap, and on WebKit that is the only moment the element can be unlocked.
    unlockElementForGesture(getAudioElement())
    armDiagnostics(getAudioElement())

    ensureChunks()

    // Consumed here, by this session alone: whatever ends it decides anew.
    const continuing = continuesSessionRef.current
    continuesSessionRef.current = false

    isPlayingRef.current = true
    lastEmittedPctRef.current = -1
    // A new play session starts with a clean failure streak: whatever went wrong
    // before was already surfaced (or skipped past), and a user pressing Play
    // again deserves the same tolerance as the first time.
    consecutiveFailuresRef.current = 0
    const generation = requestGenerationRef.current + 1
    requestGenerationRef.current = generation
    const abortController = new AbortController()
    abortControllerRef.current = abortController
    const signal = abortController.signal
    // What the `timeupdate`-driven advance judges a crossing against; it has no
    // call chain of its own to carry them.
    sessionRef.current = { generation, signal }
    // Nothing has played in THIS session yet, whatever the element's position
    // says — a resume sits exactly where the last one stopped.
    lastLiveTickRef.current = null
    // Nor has it starved yet. The starved state belongs to the session that
    // entered it, and not every session ends through a path that clears it —
    // one that stops with an error does not — so the guarantee is taken here,
    // where a session is seated. A stale `at` would otherwise swallow this
    // session's first starvation whenever it starves short of that position.
    starvedRef.current = null

    setState((prev) => ({ ...prev, isPlaying: true, isBuffering: true }))

    // The session engine, before anything is synthesized. A continuation (the
    // reader's section handoff) keeps the engine the session already had; any
    // other Play starts over: the marker of a previous fallback drops, and with
    // OmniVoice configured the relay is probed — bounded at OMNIVOICE_PROBE_MS
    // by `chooseSessionEngine`, so Play never hangs longer than that. Not
    // configured, no probe is sent and nothing here awaits, so a plain Edge
    // Play reaches its first synthesis exactly as before.
    if (!continuing) {
      engineChosenRef.current = false
      setSessionVoice(voice || null)
      switchEngine(PLAIN_EDGE)
      const settings = readOmniVoiceSettings()
      const omniVoiceOn = isOmniVoiceConfigured(settings)
      let catalog: VoiceInfo[] | null = null
      // A plain Edge session logs nothing new: its log reads as it always did.
      if (omniVoiceOn) {
        // Holder object, not a `let`: TypeScript cannot see the assignment made
        // inside the probe callback and would narrow a `let` to null.
        const relay: { catalog: VoiceInfo[] | null } = { catalog: null }
        const session = await chooseSessionEngine(settings, async (url) => {
          relay.catalog = await probeOmniVoiceRelay(url)
          return relay.catalog !== null
        })
        // Paused, stopped or superseded while the relay was asked: the probe
        // belongs to a session that is over, and configures nothing. A pause
        // there leaves no session at all, so its buffering state goes too.
        if (generation !== requestGenerationRef.current || signal.aborted) {
          if (!isPlayingRef.current) setState((prev) => ({ ...prev, isBuffering: false }))
          return
        }
        catalog = relay.catalog
        const omniVoice = catalog ? omniVoiceFor(settings.voice, catalog) : null
        if (session.engine === 'openai' && relay.catalog && settings.relayUrl && omniVoice) {
          // The relay client is (re)configured here, between sessions, with the
          // catalog this probe just fetched: no request of this session has
          // been made yet, and an equal URL + catalog keeps the instance.
          configureOmniVoice({ relayUrl: settings.relayUrl, catalog: relay.catalog })
          switchEngine({ session, voice: omniVoice })
          logReaderEvent('session-engine', `openai ${omniVoice}`)
        } else {
          switchEngine({ session: EDGE_FALLBACK_SESSION, voice: null })
          logReaderEvent('session-engine', 'edge (fallback)')
        }
      }
      engineChosenRef.current = true

      voiceRef.current = voice || null
      const choice: HeldChoice = {
        edgeVoice: voiceRef.current,
        omniVoiceOn,
        omniVoice: settings.voice,
        spokenOmniVoice: activeEngineRef.current.voice,
      }
      const held =
        timelineLiveRef.current || bufferCacheRef.current.size > 0 ? heldChoiceRef.current : null
      if (held === null) {
        heldChoiceRef.current = choice
      } else if (choiceChanged(held, choice, catalog)) {
        // A resume after a new choice: drop the held audio, so the unit under
        // the playhead is spoken anew instead of the old voice reading on to
        // the end of the buffer.
        heldChoiceRef.current = choice
        loadedUnitIndexRef.current = null
        pauseOffsetRef.current = 0
        audioElementRef.current?.removeAttribute('src')
        rebuildCarrier()
      } else if (choice.spokenOmniVoice !== null) {
        held.spokenOmniVoice = choice.spokenOmniVoice
      }
    }

    // Pre-buffer: fetch the first few chunks before starting playback
    const startIdx = currentChunkIndexRef.current
    const preBufferEnd = Math.min(startIdx + BUFFER_AHEAD, chunksRef.current.length)
    // The timeline is read on from here, so this is where the MSE carrier's
    // append cursor waits from: a seek must not wait for the units it skipped,
    // a fresh section must not wait for the previous one's count, and a resume
    // simply walks back over what the carrier already holds. Every unit gets
    // its retry with the new session, so nothing stays given up on either.
    appendCursorRef.current = startIdx
    skippedAppendsRef.current.clear()
    // The same floor for "fully buffered": a jump past units never appended
    // leaves nothing behind it to fetch, and a resume onto held units may
    // already be done.
    bufferFloorRef.current = startIdx
    refreshFullyBuffered()

    // Fetch first chunk (must have it to start playing)
    if (
      pauseOffsetRef.current === 0 &&
      !carrierHasUnit(startIdx) &&
      !bufferCacheRef.current.has(startIdx)
    ) {
      try {
        const data = await fetchUnitAudio(startIdx, signal)
        if (generation !== requestGenerationRef.current || signal.aborted) return
        await prepareUnit(startIdx, data)
      } catch (error) {
        if (
          generation !== requestGenerationRef.current ||
          signal.aborted ||
          (error as Error).name === 'AbortError'
        ) return
        isPlayingRef.current = false
        invalidatePendingRequests()
        onError?.(error as Error)
        setState((prev) => ({ ...prev, isPlaying: false, isBuffering: false }))
        return
      }
    }

    // Kick off prefetch for upcoming chunks (don't await)
    for (let i = startIdx + 1; i < preBufferEnd; i++) {
      if (
        !carrierHasUnit(i) &&
        !bufferCacheRef.current.has(i) &&
        !fetchingRef.current.has(i)
      ) {
        const inFlight = fetchingRef.current
        inFlight.add(i)
        fetchUnitAudio(i, signal)
          .then((data) => {
            inFlight.delete(i)
            if (generation !== requestGenerationRef.current || signal.aborted) return
            return prepareUnit(i, data)
          })
          .catch((err) => {
            inFlight.delete(i)
            if ((err as Error).name === 'AbortError') return
            // As in `fillBuffer`: a failure of a session already over is that
            // session's, and otherwise the unit holds its place in the append
            // queue until self-heal asks for it again.
            if (generation !== requestGenerationRef.current || signal.aborted) return
            if (retryWhileStarved(err as Error)) {
              fillBuffer(i, generation, signal, { retry: true })
            }
          })
      }
    }

    setState((prev) => ({ ...prev, isBuffering: false }))

    const offset = pauseOffsetRef.current
    pauseOffsetRef.current = 0
    void playChunk(startIdx, offset, generation, signal)
  }, [
    armDiagnostics,
    carrierHasUnit,
    ensureChunks,
    fetchUnitAudio,
    fillBuffer,
    getAudioElement,
    invalidatePendingRequests,
    onError,
    playChunk,
    prepareUnit,
    rebuildCarrier,
    refreshFullyBuffered,
    retryWhileStarved,
    switchEngine,
    unlockElementForGesture,
    voice,
  ])

  /**
   * End the current play session — with or without stopping the ELEMENT.
   *
   * `pause()` is this with the element paused, and that is the only form the
   * src-swap path ever uses. An interrupting skip on the MSE carrier is the
   * other form: one continuous timeline makes the jump a seek, and pausing
   * first would only force a second `play()` at the far end of it — the exact
   * boundary this carrier exists to remove.
   */
  const interrupt = useCallback(
    (pauseElement: boolean) => {
      isPlayingRef.current = false
      // Every interrupt ends the session for good; only a `stop()` that says so
      // re-arms a continuation, after this.
      continuesSessionRef.current = false
      invalidatePendingRequests()
      sessionRef.current = null
      // A starvation is this session's (as is what it had in flight — see
      // `invalidatePendingRequests`), and the next one judges its own from its
      // own ticks.
      starvedRef.current = null

      const element = audioElementRef.current
      if (element) {
        if (getCarrier().kind === 'mse') {
          // No offset, deliberately. On one continuous timeline the element
          // keeps its own `currentTime` across a pause, so `play()` resumes
          // exactly where it stopped; an offset could only be restored by a
          // seek, and a seek is the one thing a resume here must not do.
          pauseOffsetRef.current = 0
        } else {
          // The element keeps its currentTime across a pause; remember it anyway
          // so play() can seek back explicitly even if something else moved the
          // playhead in between. It has to: the next `src` assignment rewinds
          // the element to 0.
          const duration = element.duration
          const elapsed = Number.isFinite(element.currentTime) ? element.currentTime : 0
          pauseOffsetRef.current =
            Number.isFinite(duration) && duration > 0 ? Math.min(elapsed, duration) : elapsed
        }
        // Detach BEFORE pausing: an `ended` already queued for this unit would
        // otherwise still run and count the unit complete, inflating progress by
        // a whole unit's characters for the rest of the session. play()
        // re-attaches handlers for whichever unit it resumes.
        detachUnitHandlers()
        if (pauseElement) element.pause?.()
      }

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }

      setState((prev) => ({ ...prev, isPlaying: false }))
    },
    [detachUnitHandlers, getCarrier, invalidatePendingRequests]
  )

  // Pause
  const pause = useCallback(() => {
    interrupt(true)
  }, [interrupt])

  /**
   * Interrupting skip ("play from here"): abort whatever is playing and start at
   * `unitIndex` of the current content. Progress is seeded from the units BEFORE
   * `unitIndex`, so it reflects the skipped audio instead of restarting at 0.
   */
  const playFromUnit = useCallback(
    async (unitIndex: number) => {
      // Aborts in-flight synthesis and ends the session. The mid-unit offset it
      // records belongs to the OLD unit, so it is dropped below.
      //
      // On the MSE carrier the element is deliberately left RUNNING: the jump
      // is a seek on one continuous timeline, and a pause here could only be
      // undone by a second `play()` at the other end of it.
      interrupt(getCarrier().kind !== 'mse')

      ensureChunks()
      if (chunksRef.current.length === 0) return

      // Normalise before clamping: a fractional index would index `chunksRef`
      // to undefined and surface as a synthesis error via onError. NaN carries
      // no position, so it falls back to 0; infinities are left to the clamp
      // below, which reads +Infinity as the last unit and -Infinity as the first.
      const requested = Number.isNaN(unitIndex) ? 0 : Math.trunc(unitIndex)
      const index = Math.min(Math.max(requested, 0), chunksRef.current.length - 1)
      currentChunkIndexRef.current = index
      completedCharsRef.current = charCountsRef.current
        .slice(0, index)
        .reduce((a, b) => a + b, 0)
      // Forget which unit the element holds so the jump always re-points it,
      // even when landing on the unit that was already loaded.
      loadedUnitIndexRef.current = null
      pauseOffsetRef.current = 0

      await play()
    },
    [ensureChunks, getCarrier, interrupt, play]
  )

  // Stop
  const stop = useCallback((options?: TTSStopOptions) => {
    // `pause()` unless the caller is continuing the MSE timeline — see
    // `TTSStopOptions`. The session guards do not depend on the pause: the
    // interrupt clears `sessionRef` and `isPlayingRef`, and the lines below
    // clear `loadedUnitIndexRef`, so a tick from the still-running element is
    // inert until the next session seats itself, exactly as it is after a
    // running "play from here" interrupt.
    interrupt(!(options?.keepElementRunning === true && getCarrier().kind === 'mse'))
    // The caller is continuing this reading (the reader's handoff or re-seat), on
    // either carrier: the next `play()` keeps the session's engine and voice.
    continuesSessionRef.current =
      engineChosenRef.current &&
      (options?.keepElementRunning === true || options?.keepSession === true)

    chunksRef.current = []
    charCountsRef.current = []
    totalCharsRef.current = 0
    completedCharsRef.current = 0
    currentChunkIndexRef.current = 0
    loadedUnitIndexRef.current = null
    pauseOffsetRef.current = 0
    sectionStartRef.current = null
    resetAppendQueue()
    starvedRef.current = null
    lastEmittedPctRef.current = -1
    consecutiveFailuresRef.current = 0

    detachUnitHandlers()
    // The audio is about to die and the element must not keep reading it, so
    // this path drops the source as well — the carrier leaves it alone, because
    // completion releases too and the finished unit is still loaded there.
    //
    // Both happen at the end of this commit rather than here, and for one
    // reason: the reader reaches `stop()` from inside its own `onComplete`, on
    // its way to the next section, and that single call is the one that may not
    // tear the timeline down. Every other caller — the Stop button, a
    // play-from-here jump, a queue re-seat — has its answer committed by then
    // too, and gets the rebuild it always got.
    releaseCarrier(true)

    setState({
      isPlaying: false,
      isBuffering: false,
      progress: 0,
      currentTime: 0,
      totalEstimatedTime: 0,
      currentChunkIndex: 0,
      totalChunks: 0,
    })
  }, [detachUnitHandlers, getCarrier, interrupt, releaseCarrier, resetAppendQueue])

  // Exactly one <audio> element per hook instance, created on mount and torn
  // down (with every unit the carrier ever prepared) on unmount.
  useEffect(() => {
    const element = getAudioElement()
    const carrier = getCarrier()
    armDiagnostics(element)
    return () => {
      stop()
      detachUnitHandlers()
      element.pause?.()
      element.removeAttribute('src')
      element.remove()
      audioElementRef.current = null
      carrier.dispose()
    }
  }, [armDiagnostics, detachUnitHandlers, getAudioElement, getCarrier, stop])

  // Restart on wake. Device logs show a starved reader sitting out a dead
  // synthesis attempt with the screen on and the listener waiting: waking the
  // page changed nothing until the next natural attempt. So turning the screen
  // on while starved (MSE carrier; only it starves) asks the client to abandon
  // an attempt that has not delivered its first byte and start a fresh one at
  // once. A restart that ends the synthesis in a failure goes through the
  // ordinary starved-retry path, counted against the same cap. Not starved:
  // buffered audio is playing, so nothing is asked and nothing is logged.
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return
      if (starvedRef.current === null || getCarrier().kind !== 'mse') return
      const restarted = restartStalledSynthesis()
      logReaderEvent(
        'restart-on-wake',
        restarted ? detailFor(currentChunkIndexRef.current) : 'none'
      )
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [getCarrier])

  const playback: TTSPlayback = {
    ...state,
    play,
    playFromUnit,
    pause,
    stop,
    resume: play,
    readMediaPosition,
    isFullyBuffered,
    engine: activeEngine.session.engine,
    engineVoice: activeEngine.voice,
    sessionVoice,
    engineFallback: activeEngine.session.fallback,
    rate,
    setRate,
  }

  return playback
}

export default useTTS
