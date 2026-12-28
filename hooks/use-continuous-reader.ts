'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { splitIntoSpeechUnits, type SpeechSection } from '@/lib/tts/speech'
import { synthesizeSpeech, type ReaderEngine } from '@/lib/tts/client'
import { OMNIVOICE_CHANGE_EVENT, readOmniVoiceSettings } from '@/lib/tts/omnivoice'
import { DEFAULT_TTS_VOICE, getStoredTtsVoice, TTS_VOICE_CHANGE_EVENT } from '@/lib/tts/voices'
import {
  resolveArticleTitle,
  resolveNextTrackIndex,
  resolvePreviousTrackIndex,
} from '@/lib/reader/media-session-tracks'
import { logReaderEvent } from '@/lib/reader/diagnostic-log'
import { useMediaSession } from './use-media-session'
import { BUFFER_AHEAD, useTTS } from './useTTS'
import { useWakeLock } from './useWakeLock'
import type { TTSPlayback } from './useTTS'

/** Shown as the album on every OS media control. */
const MEDIA_SESSION_ALBUM = 'Motyl.dev'

// Where the consumer should anchor the scroll for this change:
//  - { line }  paragraph play → scroll to that exact paragraph.
//  - { link: true }  Next → scroll to the section's source link (bottom "Link:"),
//    so its link stays at the top and the next section's title appears below it.
//  - undefined  section-level change (heading play, section click, auto-advance) →
//    scroll to the section heading.
export type ScrollHint = { line: number } | { link: true }

export interface ContinuousReaderOptions {
  onItemChange?: (item: SpeechSection, index: number, scroll?: ScrollHint) => void
  /**
   * More sections may still be appended to `items` (Read All News loads
   * articles as the reader moves). When the last section ends while this is
   * true the reader HOLDS instead of stopping — see `holdPhase`. Absent (the
   * single News page) means the end of `items` is the end of the content.
   */
  moreMayCome?: boolean
  /**
   * Ask the page for more articles. Called when the hold begins, again when an
   * answer added nothing playable, and once more after a first failure.
   * Whatever it appends arrives through `items`; the result only says whether
   * to keep asking.
   */
  requestMore?: () => Promise<'appended' | 'exhausted' | 'failed'>
  /** Spoken when the queue ends with nothing more to come. */
  closingLine?: string
}

/**
 * How long the reader holds at the end of the queue for a section to arrive
 * before it stops. Long enough for a slow fetch plus its one retry, short
 * enough that a starved element is not left running silent for minutes.
 */
export const QUEUE_HOLD_TIMEOUT_MS = 30_000

/**
 * Where the reader is relative to the end of the queue: `idle` everywhere but
 * there, `holding` while it waits for more sections with the timeline kept,
 * `closing` while it says there is nothing more (see `closingLine`).
 */
type HoldPhase = 'idle' | 'holding' | 'closing'

type RequestMoreResult = Awaited<ReturnType<NonNullable<ContinuousReaderOptions['requestMore']>>>

/**
 * Where the reader is. The section is addressed by its stable key, never by a
 * numeric index into the queue, so removing articles (mark-as-read, DOM
 * eviction) cannot silently shift what is being read.
 */
export interface ReadingPosition {
  /** `sectionKey(sourceSlug, ordinal)` */
  sectionKey: string
  /**
   * Command-time, NOT live: the unit the reader was last told to start at.
   * Nothing feeds `useTTS`'s `currentChunkIndex` back here, so this does not
   * track where the voice currently is — read `currentChunkIndex` for that.
   */
  unitIndex: number
}

const NO_POSITION: ReadingPosition = { sectionKey: '', unitIndex: 0 }

/**
 * Resolve the position's section to an index in the CURRENT sections. When its
 * key is gone, fall back per the PREVIOUS order: the first survivor that
 * followed it, else the last survivor before it. Returns -1 for an empty queue.
 */
function resolvePositionIndex(
  items: readonly SpeechSection[],
  positionKey: string,
  previousKeys: readonly string[]
): number {
  if (items.length === 0) return -1

  const direct = items.findIndex((section) => section.key === positionKey)
  if (direct >= 0) return direct

  const liveIndexByKey = new Map(items.map((section, index) => [section.key, index] as const))
  const wasAt = previousKeys.indexOf(positionKey)
  // The position's key is in neither order: either the queue was fully replaced
  // rather than filtered, or this is the first resolve against a populated queue
  // (no position yet, so no previous keys). Policy either way: start at the top.
  if (wasAt < 0) return 0

  for (let index = wasAt + 1; index < previousKeys.length; index += 1) {
    const survivor = liveIndexByKey.get(previousKeys[index])
    if (survivor !== undefined) return survivor
  }
  for (let index = wasAt - 1; index >= 0; index -= 1) {
    const survivor = liveIndexByKey.get(previousKeys[index])
    if (survivor !== undefined) return survivor
  }

  // No survivor either side of where it sat: the queue was fully replaced.
  // Same policy as above — restart at the top.
  return 0
}

// How many prebuffer warm requests the ladder hands over at a time. The
// synthesis client now runs one anytts synthesis at a time, playback lane
// first, so a second worker would only queue behind the first: one keeps the
// warm lane short, and a Play pressed meanwhile waits behind at most one warm.
const PREBUFFER_CONCURRENCY = 1

/**
 * Warm the synthesis cache for a tier of unit texts with bounded concurrency.
 * Best-effort: `synthesizeSpeech` caches + dedupes, so already-warm texts are
 * skipped and failures are ignored (the real playback request retries). Every
 * request is `warm` priority: whatever playback asks for is served first.
 */
async function warmTier(
  texts: readonly string[],
  { voice, engine }: { voice: string; engine: ReaderEngine },
  concurrency: number,
  signal: AbortSignal,
  // Observation only: told how each text settled, in the order given.
  onSettled?: (position: number, ms: number, failed: boolean) => void
): Promise<void> {
  const queue = texts.map((text, position) => ({ text, position }))
  const worker = async (): Promise<void> => {
    while (queue.length > 0) {
      if (signal.aborted) return
      const next = queue.shift()
      if (!next?.text) continue
      const startedAt = Date.now()
      try {
        await synthesizeSpeech(next.text, { voice, engine, priority: 'warm' })
        onSettled?.(next.position, Date.now() - startedAt, false)
      } catch {
        /* best-effort warm; the real request will retry */
        onSettled?.(next.position, Date.now() - startedAt, true)
      }
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, worker))
}

export function useContinuousReader(
  items: readonly SpeechSection[],
  { onItemChange, moreMayCome, requestMore, closingLine }: ContinuousReaderOptions = {}
) {
  const [position, setPosition] = useState<ReadingPosition>(() =>
    items[0] ? { sectionKey: items[0].key, unitIndex: 0 } : NO_POSITION
  )
  // The eye: the preview pointer Next cascades and `canNext` is read from. Like
  // the reading position it is addressed by a stable section key, never by a
  // numeric index, so removing articles cannot silently shift what Next
  // advances from. `previewKeyRef` is the SYNCHRONOUS source of truth — two
  // rapid `next()` presses must cascade without waiting for a render — while
  // the state exists only to drive the render-phase derivation below.
  const [previewKey, setPreviewKey] = useState<string>(() => items[0]?.key ?? '')
  const previewKeyRef = useRef(previewKey)
  const [error, setError] = useState<Error | null>(null)
  const positionRef = useRef(position)
  const currentIndexRef = useRef(0)
  const itemsRef = useRef(items)
  const onItemChangeRef = useRef(onItemChange)
  const pendingStartRef = useRef<ReadingPosition | null>(null)
  // The reader is BETWEEN sections: `useTTS` has already reported the finished
  // section (dropping `isPlaying`) and the next section's start is queued in
  // `pendingStartRef`, waiting for the position to commit before it can run. So
  // playback has not stopped — it is mid-stride — and anything scoped to "the
  // voice is running" must span this gap instead of seeing a true → false → true
  // blip once per section. State, not a ref, because the wake-lock effect below
  // has to re-key on it.
  const [isHandingOff, setIsHandingOff] = useState(false)
  const playbackRef = useRef<TTSPlayback | null>(null)
  // The section keys of the previously rendered queue, in order — the only way
  // to tell where a removed section used to sit when resolving the fallback.
  const previousKeysRef = useRef<readonly string[]>([])
  // The stored voices: what the next Play will speak with, not the running
  // session (see `warmVoice`). The OmniVoice one is tracked only once it changes.
  const [voice, setVoice] = useState<string>(DEFAULT_TTS_VOICE)
  const [chosenOmniVoice, setChosenOmniVoice] = useState<string | null>(null)
  /**
   * Whether the section about to be handed to `useTTS` continues the timeline
   * the carrier is already playing, rather than starting a new one.
   *
   * True on exactly one path — the auto-advance in `onComplete` below — because
   * that is the only section boundary the user did not ask for. Every other way
   * into a section (play-from-here, a queue re-seat after mark-as-read or DOM
   * eviction, the Stop button) is a tap taken with the screen on, where
   * rebuilding costs nothing. An auto-advance happens with the phone in a
   * pocket, and a `MediaSource` created there is exactly where the OS revokes
   * the page's media exemption.
   *
   * Cleared again as soon as the handed-off section is audible, so the next
   * boundary has to claim it for itself. `useTTS`'s own option documents the
   * one moment it is read.
   */
  const [continuesTimeline, setContinuesTimeline] = useState(false)

  const updatePosition = useCallback((sectionKey: string, unitIndex: number) => {
    positionRef.current = { sectionKey, unitIndex }
    setPosition((previous) =>
      previous.sectionKey === sectionKey && previous.unitIndex === unitIndex
        ? previous
        : { sectionKey, unitIndex }
    )
  }, [])

  /**
   * The hold at the end of the queue.
   *
   * On Read All News the last section ending is usually not the end of the
   * content, only the end of what has arrived so far. Stopping there pauses
   * the element and releases the timeline, so the article that lands a second
   * later has to start a new `MediaSource` — with the phone in a pocket, which
   * is the one boundary the carrier exists to avoid. So the reader treats the
   * end as a handoff whose next section is late: the element keeps running at
   * the end of its buffer and the first section to arrive is started on the
   * same timeline. `continuesTimeline` is claimed through the entry commit
   * only — long enough for the completion's release to be dropped — and then
   * lowered; the timeline stays live because nothing releases it after entry,
   * and the arrival (or the closing line) re-claims the flag for its own start.
   * `isHandingOff` stays up throughout, so the wake lock and the media session
   * behave as they do mid-handoff. It ends on an arrival, on "nothing more"
   * (the closing line, when there is one), on the deadline, or the moment the
   * user does anything else (`abortHold`).
   *
   * State drives the returned `isPlaying`/`isBuffering`; the ref is what the
   * callbacks and the late `requestMore` results read synchronously.
   */
  const [holdPhase, setHoldPhaseState] = useState<HoldPhase>('idle')
  const holdPhaseRef = useRef<HoldPhase>('idle')
  // Wall-clock deadline, re-checked on every queue commit: the timer below is
  // throttled on a hidden page, which is exactly where the hold happens.
  const holdDeadlineRef = useRef(0)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // One retry per hold, so a failing server is not asked every few ms.
  const holdRetriedRef = useRef(false)
  // Bumped whenever a hold begins or ends: a `requestMore` result carrying an
  // older generation belongs to a hold that is already over and is dropped.
  const holdGenerationRef = useRef(0)
  // An answer the arrival effect still has to judge — it can only do so once
  // the items the page appended alongside it have committed.
  const holdAnswerRef = useRef<Exclude<RequestMoreResult, 'failed'> | null>(null)
  // Re-runs the arrival effect for an answer that changed no items at all
  // (a page of articles whose sections are all hidden).
  const [holdAnswerTick, setHoldAnswerTick] = useState(0)
  const moreMayComeRef = useRef(moreMayCome === true)
  const requestMoreRef = useRef(requestMore)
  const closingLineRef = useRef(closingLine)
  // The closing line has been swapped in and its start is owed to the effect
  // that runs once the swap has committed (see `enterClosing`).
  const closingStartPendingRef = useRef(false)
  // Whether the units `useTTS` holds right now are the closing line's — i.e.
  // the last COMMITTED phase was `closing`. `holdPhaseRef` cannot answer that:
  // it turns `idle` the moment a hold is aborted, a render before `useTTS`
  // sees the section's units again.
  const closingUnitsLiveRef = useRef(false)

  useEffect(() => {
    moreMayComeRef.current = moreMayCome === true
  }, [moreMayCome])

  useEffect(() => {
    requestMoreRef.current = requestMore
  }, [requestMore])

  useEffect(() => {
    closingLineRef.current = closingLine
  }, [closingLine])

  const setHoldPhase = useCallback((phase: HoldPhase) => {
    holdPhaseRef.current = phase
    setHoldPhaseState(phase)
  }, [])

  /** Leave the hold, whatever comes next: no timer, no late answers. */
  const endHold = useCallback(() => {
    if (holdTimerRef.current !== null) {
      clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
    holdGenerationRef.current += 1
    holdAnswerRef.current = null
    closingStartPendingRef.current = false
    setHoldPhase('idle')
  }, [setHoldPhase])

  /**
   * The user (or the page) did something else while the reader was holding.
   * Returns whether there was a hold to abort, so a caller whose own action
   * means something different mid-hold (Pause) can tell. Callers then carry on
   * exactly as they would outside a hold.
   */
  const abortHold = useCallback(
    (cause: string): boolean => {
      if (holdPhaseRef.current === 'idle') return false
      endHold()
      logReaderEvent('queue-hold', `aborted:${cause}`)
      return true
    },
    [endHold]
  )

  /**
   * The end of the queue is final. A CLEAN stop: the claim on the timeline is
   * dropped first, so `stop()`'s release actually rebuilds the carrier and the
   * next Play starts the current section afresh.
   */
  const stopAtQueueEnd = useCallback(
    (reason: 'timeout' | 'no-more') => {
      endHold()
      setContinuesTimeline(false)
      setIsHandingOff(false)
      playbackRef.current?.stop()
      logReaderEvent('queue-end', reason)
    },
    [endHold]
  )

  /**
   * Nothing more will come: say so. Called from `onComplete` (the last section
   * ended with nothing more to come) or from the hold's judge (the page found
   * out there is nothing more while the reader held). Either way the timeline
   * is live and the element is running at the end of its buffer, so the line
   * is appended to it like the next section of a handoff: the claim on the
   * timeline is taken here — in the completion's batch on the first path, so
   * its release is dropped — and the start itself waits for the commit that
   * hands `useTTS` the swapped units.
   *
   * Not a section: `items`, the position and everything derived from them stay
   * on the last section; only the units handed to `useTTS` change.
   */
  const enterClosing = useCallback(() => {
    // Coming from a hold, its deadline and any answer still in flight are over.
    if (holdTimerRef.current !== null) {
      clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
    holdGenerationRef.current += 1
    holdAnswerRef.current = null
    closingStartPendingRef.current = true
    setHoldPhase('closing')
    setContinuesTimeline(true)
    setIsHandingOff(true)
  }, [setHoldPhase])

  /** Ask for more on behalf of the hold that is running now. */
  const requestMoreDuringHold = useCallback(() => {
    const generation = holdGenerationRef.current

    const ask = () => {
      const request = requestMoreRef.current
      if (!request) return
      let answer: Promise<RequestMoreResult>
      try {
        answer = request()
      } catch {
        answer = Promise.resolve('failed')
      }
      answer.then(onAnswer, () => onAnswer('failed'))
    }

    const onAnswer = (result: RequestMoreResult) => {
      if (generation !== holdGenerationRef.current) return
      if (result === 'failed') {
        // A second failure is final: the hold waits out its deadline.
        if (holdRetriedRef.current) return
        holdRetriedRef.current = true
        logReaderEvent('queue-hold', 'retry')
        ask()
        return
      }
      holdAnswerRef.current = result
      setHoldAnswerTick((tick) => tick + 1)
    }

    ask()
  }, [])

  /**
   * Enter the hold. Called from `onComplete`, so the two claims below land in
   * the same batch as `useTTS`'s completion — the batch whose commit decides
   * the carrier release — exactly as the auto-advance's do. The timeline claim
   * is held through that entry commit only (an effect lowers it right after);
   * the timeline stays live because nothing releases it after entry, and the
   * arrival (or the closing line) re-claims it. `isHandingOff` stays up.
   */
  const enterHold = useCallback(() => {
    if (holdTimerRef.current !== null) clearTimeout(holdTimerRef.current)
    holdGenerationRef.current += 1
    holdRetriedRef.current = false
    holdAnswerRef.current = null
    holdDeadlineRef.current = Date.now() + QUEUE_HOLD_TIMEOUT_MS
    setHoldPhase('holding')
    setContinuesTimeline(true)
    setIsHandingOff(true)
    logReaderEvent('queue-hold', 'start')
    holdTimerRef.current = setTimeout(() => {
      holdTimerRef.current = null
      if (holdPhaseRef.current === 'holding') stopAtQueueEnd('timeout')
    }, QUEUE_HOLD_TIMEOUT_MS)
    requestMoreDuringHold()
  }, [requestMoreDuringHold, setHoldPhase, stopAtQueueEnd])

  // `currentIndex` is DERIVED from the position, never the other way round: the
  // queue mutating re-derives the index instead of renumbering what is read.
  // `previousKeysRef.current` is deliberately not a dep of the memo below. The
  // ref's writer is an effect, so it only runs post-commit: the render-phase
  // memo therefore always reads the LAST COMMITTED key order — exactly the
  // "previous order" the fallback needs — and the ref can never be ahead of
  // `items`. Listing `.current` would not even be inert: it is a fresh array on
  // every write, so it would re-run the memo after every commit.
  const resolvedIndex = useMemo(
    () => resolvePositionIndex(items, position.sectionKey, previousKeysRef.current),
    [items, position.sectionKey]
  )
  const currentIndex = Math.max(resolvedIndex, 0)
  const currentItem = items[currentIndex]
  const currentKey = currentItem?.key ?? ''

  // The eye's index is derived the same way, through the same resolver and with
  // the same previous-order snapshot, so a queue mutation re-seats it on its own
  // section instead of leaving it pointing a slot too far.
  const resolvedPreviewIndex = useMemo(
    () => resolvePositionIndex(items, previewKey, previousKeysRef.current),
    [items, previewKey]
  )
  const previewIndex = Math.max(resolvedPreviewIndex, 0)
  const previewItem = items[previewIndex]

  useEffect(() => {
    previousKeysRef.current = items.map((section) => section.key)
  }, [items])

  useEffect(() => {
    positionRef.current = position
  }, [position])

  useEffect(() => {
    setVoice(getStoredTtsVoice())
  }, [])

  // Speech units per section (title → TLDR → body units), each with the source
  // line range it speaks. Recomputed only when the loaded section set changes.
  const unitsBySection = useMemo(
    () => items.map((section) => splitIntoSpeechUnits(section)),
    [items]
  )
  // Unit texts only: these exact strings are the synthesis-cache keys that feed
  // useTTS and the prebuffer ladder.
  const unitTextsBySection = useMemo(
    () => unitsBySection.map((units) => units.map((unit) => unit.text)),
    [unitsBySection]
  )
  const unitTextsBySectionRef = useRef(unitTextsBySection)
  useEffect(() => {
    unitTextsBySectionRef.current = unitTextsBySection
  }, [unitTextsBySection])
  // Units with their line ranges — what `playFromLine` searches.
  const unitsBySectionRef = useRef(unitsBySection)
  useEffect(() => {
    unitsBySectionRef.current = unitsBySection
  }, [unitsBySection])

  useEffect(() => {
    currentIndexRef.current = currentIndex
  }, [currentIndex])

  // Adopt the survivor the render above resolved the eye to. This is the eye's
  // mirror of the position-drift effect below, and it upholds the invariant the
  // rest of the hook leans on: `previewKeyRef.current` is always a key that is
  // LIVE in the last committed queue. Only the render-phase resolve can still
  // see where a removed section sat (it reads the previous-order snapshot
  // pre-commit); unless that resolution is WRITTEN BACK here it is lost, the
  // snapshot is rewritten post-commit from the NEW queue, and the next resolve
  // finds the dead key in neither order and restarts the eye at index 0. Delete
  // this effect and `resolves the eye to the following survivor when the eye's
  // own section is removed` fails with 'news-1#1' instead of 'news-3#3'.
  // Declared BEFORE the drift effect, so when the read section is removed in the
  // same commit drift's write lands last and the eye follows the reading
  // position onto its survivor. `next()` consumes this invariant — see there.
  useEffect(() => {
    const liveKey = previewItem?.key ?? ''
    if (liveKey === previewKeyRef.current) return
    previewKeyRef.current = liveKey
    setPreviewKey(liveKey)
  }, [previewItem])

  useEffect(() => {
    itemsRef.current = items
  }, [items])

  useEffect(() => {
    onItemChangeRef.current = onItemChange
  }, [onItemChange])

  useEffect(() => {
    const syncVoice = () => setVoice(getStoredTtsVoice())
    window.addEventListener(TTS_VOICE_CHANGE_EVENT, syncVoice)
    window.addEventListener('storage', syncVoice)
    const syncOmniVoice = () => setChosenOmniVoice(readOmniVoiceSettings().voice)
    window.addEventListener(OMNIVOICE_CHANGE_EVENT, syncOmniVoice)
    window.addEventListener('storage', syncOmniVoice)
    return () => {
      window.removeEventListener(TTS_VOICE_CHANGE_EVENT, syncVoice)
      window.removeEventListener('storage', syncVoice)
      window.removeEventListener(OMNIVOICE_CHANGE_EVENT, syncOmniVoice)
      window.removeEventListener('storage', syncOmniVoice)
    }
  }, [])

  const selectAndStart = useCallback(
    (
      index: number,
      unitIndex: number,
      reportChange: boolean,
      scroll?: ScrollHint,
      /**
       * Whether this start continues the timeline the carrier is playing. The
       * default is what every caller but one wants — a user asked for this
       * section, so the boundary is free and the timeline starts over. The
       * auto-advance in `onComplete` is the exception and says so.
       */
      continuesTheTimeline = false
    ) => {
      const selectedItem = itemsRef.current[index]
      if (!selectedItem) return

      // Any start the user asked for ends a hold. The arrival path has already
      // left it by the time it gets here, so this is a no-op for it.
      abortHold('play-from-here')
      // `useTTS` still holds the closing line's units until the abort above has
      // re-rendered — read synchronously, a start right here would say the
      // closing line again (see `closingUnitsLiveRef`).
      const unitsAreStale = closingUnitsLiveRef.current

      previewKeyRef.current = selectedItem.key
      setPreviewKey(selectedItem.key)

      // Declared BEFORE the stop, though the order does not matter: `stop()`
      // only decides on the release, and the release reads this value once the
      // commit carrying it has landed.
      setContinuesTimeline(continuesTheTimeline)
      // A continued timeline also keeps the ELEMENT running: it is at the end
      // of its buffer and plays into the next section's first append, so the
      // phone sees neither a pause nor a second start at the boundary (device
      // logs put most dead synthesis clusters right after that pair). Every
      // other start rebuilds, and pausing first keeps the abandoned buffer
      // silent until the new one lands.
      playbackRef.current?.stop(continuesTheTimeline ? { keepElementRunning: true } : undefined)
      setError(null)

      if (reportChange) {
        // Only forward a scroll hint when one applies (paragraph play); section-level
        // changes stay a 2-arg call (heading scroll).
        if (scroll === undefined) onItemChangeRef.current?.(selectedItem, index)
        else onItemChangeRef.current?.(selectedItem, index, scroll)
      }

      // Already on this section: `useTTS` holds its units, so start right away.
      if (selectedItem.key === positionRef.current.sectionKey && !unitsAreStale) {
        pendingStartRef.current = null
        updatePosition(selectedItem.key, unitIndex)
        void (unitIndex > 0
          ? playbackRef.current?.playFromUnit(unitIndex)
          : playbackRef.current?.play())
        return
      }

      // Another section — or this one with the closing line still swapped in:
      // `useTTS` only sees its units after the next commit, so hand the start to
      // the effect below. From here until playback actually resumes the reader
      // counts as running — see `isHandingOff`.
      pendingStartRef.current = { sectionKey: selectedItem.key, unitIndex }
      setIsHandingOff(true)
      updatePosition(selectedItem.key, unitIndex)
    },
    [abortHold, updatePosition]
  )

  // The closing line is a swap of the units, nothing more: the content, the
  // position and the section list all stay on the last section.
  const closingUnits = useMemo(() => (closingLine ? [closingLine] : undefined), [closingLine])
  const ttsUnits =
    holdPhase === 'closing' && closingUnits ? closingUnits : unitTextsBySection[currentIndex]

  const playback = useTTS(currentItem?.speechText ?? '', {
    voice,
    continueTimeline: continuesTimeline,
    units: ttsUnits,
    onComplete: useCallback(() => {
      // Stale completion: the position moved on since this section started.
      if (positionRef.current.sectionKey !== currentKey) return

      // The closing line has been said: the end of the queue, for real.
      if (holdPhaseRef.current === 'closing') {
        stopAtQueueEnd('no-more')
        return
      }

      const nextIndex = itemsRef.current.findIndex((section) => section.key === currentKey) + 1
      if (nextIndex > 0 && nextIndex < itemsRef.current.length) {
        // Observation only. The detail is the STABLE key, never `nextIndex`: the
        // queue mutates while the reader runs (mark-as-read, DOM eviction), so a
        // numeric index would name a different section by the time the log is
        // read off the device.
        logReaderEvent('section-advance', itemsRef.current[nextIndex].key)
        // THE handoff, and the only place the timeline is continued. The
        // section ended on its own with the phone most likely in a pocket, so
        // the next one has to reach the same buffer: a rebuild here is a `src`
        // assignment, and that is where a backgrounded page loses the media
        // exemption this carrier exists to keep.
        selectAndStart(nextIndex, 0, true, undefined, true)
        return
      }
      // The last section ended on its own, but the page may still be loading
      // more: hold the timeline for it instead of stopping (see `holdPhase`).
      // Without the option this is today's end of the queue, untouched.
      if (nextIndex > 0 && moreMayComeRef.current) {
        enterHold()
        return
      }
      // Nothing more will come: say so, if the page gave the reader the words.
      if (nextIndex > 0 && closingLineRef.current) enterClosing()
    }, [currentKey, enterClosing, enterHold, selectAndStart, stopAtQueueEnd]),
    onError: useCallback((nextError: Error) => {
      // `onError` is a public callback contract, so what actually arrives is
      // whatever the caller passed — today always a real `Error` built by
      // `useTTS`'s `stopWithError`, but nothing enforces that. `||`, not `??`:
      // an Error with an EMPTY-STRING message must fall through to the name,
      // which `??` would keep.
      logReaderEvent('reader-error', nextError?.message || nextError?.name || String(nextError))
      abortHold('error')
      // A failed start is not a handoff either, so the timeline it was going to
      // continue is released with everything else.
      setContinuesTimeline(false)
      playbackRef.current?.stop()
      // A start that failed is not a handoff in progress: without this the
      // reader would look eternally "about to play" and never drop the lock.
      setIsHandingOff(false)
      setError(nextError)
    }, [abortHold]),
  })

  useEffect(() => {
    playbackRef.current = playback
  }, [playback])

  // Read by `selectAndStart` alone: play-from-here, play-from-line, the
  // auto-advance and the hold's arrival all start through it. Declared above
  // the one effect that reaches it in the same commit (the hold's judge
  // below), so that start reads this commit's answer. The re-seat does NOT
  // read it: it learns the closing line was playing from `abortHold`'s return
  // value (`leftQueueEnd`).
  useEffect(() => {
    closingUnitsLiveRef.current = holdPhase === 'closing'
  }, [holdPhase])

  // Start the closing line once `useTTS` has its units. The pending-start
  // effect's twin: `stop()` with the element kept running, then `play()` — the
  // same pair the auto-advance makes — so `ensureChunks` appends the one unit
  // on the live timeline instead of starting a new one. After the
  // `playbackRef` sync, so it drives this commit's playback.
  useEffect(() => {
    if (holdPhase !== 'closing' || !closingStartPendingRef.current) return
    closingStartPendingRef.current = false
    playbackRef.current?.stop({ keepElementRunning: true })
    void playbackRef.current?.play()
  }, [holdPhase])

  // Destructured here, above the prebuffer ladder, so the ladder can depend on
  // `isPlaying`/`isBuffering` as VALUES: `playback`'s identity churns every
  // progress tick, these do not. The other bindings are not ladder deps — they
  // came along because the whole destructuring statement was hoisted as one.
  const {
    isPlaying,
    isBuffering,
    isFullyBuffered,
    progress,
    currentTime,
    totalEstimatedTime,
    currentChunkIndex,
    totalChunks,
    stop: playbackStop,
    resume: playbackResume,
    engine,
    engineVoice,
    sessionVoice,
    engineFallback,
    rate,
    setRate,
  } = playback

  // What every warm speaks with: the session engine `useTTS` chose at Play
  // (or moved to Edge mid-session), with that engine's voice, so a warmed
  // entry is the one the next request asks for. While the session runs that is
  // the voice it started with; a voice chosen meanwhile waits for the next Play.
  // Between sessions it is the last session's engine with the stored voice; the
  // next Play's probe decides anew. Primitives, so the ladder below re-runs on a
  // switch and warms on Edge from there.
  const sessionRuns = isPlaying || isBuffering || isHandingOff || holdPhase !== 'idle'
  const edgeWarmVoice = sessionRuns ? (sessionVoice ?? voice) : voice
  const omniWarmVoice = sessionRuns ? engineVoice : (chosenOmniVoice ?? engineVoice)
  const warmVoice = engine === 'openai' && omniWarmVoice ? omniWarmVoice : edgeWarmVoice

  // The hold's claim on the timeline has done its job once the commit that
  // entered the hold has landed: `useTTS`'s release backstop (an effect of its
  // own, so it runs before this one) has seen it and dropped the completion's
  // release. Left up, it would also swallow the release of a start the user
  // takes mid-hold — play-from-here on the same section, or a Previous that
  // restarts it, both `stop()` and `play()` in one block, before any render
  // could lower the flag — and continue a timeline they are entitled to have
  // rebuilt. The timeline itself stays live, since nothing releases it; the
  // arrival re-claims the flag for its own handoff.
  useEffect(() => {
    if (holdPhase !== 'holding') return
    setContinuesTimeline(false)
  }, [holdPhase])

  const { isActive: isWakeLockActive, requestWakeLock, releaseWakeLock } = useWakeLock()

  // The voice is running again, so the handoff that was bridging the gap is
  // over. Deliberately keyed on `isPlaying` turning true — NOT cleared where the
  // queued start is consumed below — because `play()` only flips `isPlaying` as
  // part of that same commit's batch; clearing on the call site would reopen the
  // very gap this flag exists to close.
  useEffect(() => {
    if (!isPlaying) return
    setIsHandingOff(false)
    // The handoff has been honoured: the next section is audible on the
    // timeline the last one was on. Claiming a continuation is per-boundary, so
    // whatever ends this section — the Stop button, a jump, a queue mutation —
    // finds the flag back down and gets the rebuild it is entitled to.
    setContinuesTimeline(false)
  }, [isPlaying])

  // The lock is scoped to PLAYBACK, not to the page: held while the voice runs,
  // dropped on pause/stop/unmount, so a reader left paused on screen does not
  // keep burning battery. Read All News gets no control for it — it is entirely
  // derived from playback state.
  //
  // "Playing" here spans a section handoff. `useTTS` drops `isPlaying` when a
  // section's last unit ends and the next section can only start a commit later,
  // so a lock keyed on `isPlaying` alone would churn once per section. That is
  // not merely wasteful: with the page hidden (screen off — the exact scenario
  // this lock exists for) the re-request calls `wakeLock.request('screen')`
  // while `visibilityState !== 'visible'`, which the spec rejects with
  // NotAllowedError, so `useWakeLock` logs an error per section. Per design.md's
  // state diagram, Held → Released is for pause / stop / unmount only.
  //
  // Keyed on VALUES, never on `playback`: that object's identity churns on every
  // progress tick (~1%/render), and an effect keyed on it would
  // release-and-re-request the lock several times a second. The two callbacks
  // are `useCallback`-stable by `useWakeLock`'s contract, so they are honest
  // deps that never fire the effect on their own.
  const holdsScreenAwake = isPlaying || isHandingOff
  useEffect(() => {
    if (!holdsScreenAwake) return
    // No `.catch` here, deliberately. `useWakeLock.acquire()` swallows the
    // rejection — a refused lock is non-fatal and the reader keeps reading — so
    // this promise RESOLVES even on a refusal and a handler here could never
    // run. `wakelock-failed` is logged at the rejection, inside `useWakeLock`.
    void requestWakeLock()
    // Runs on a real pause/stop (playback ended and nothing queued behind it)
    // and on unmount alike.
    return () => {
      void releaseWakeLock()
    }
  }, [holdsScreenAwake, requestWakeLock, releaseWakeLock])

  // A GRANT, not a request: `isActive` turns true only once a sentinel has been
  // taken and kept, so this cannot report a swallowed failure as a success the
  // way "the request promise settled" would. Observation only — it records the
  // re-acquire after the browser's auto-release on hide as its own entry, which
  // is exactly the sequence a screen-off log is read for.
  useEffect(() => {
    if (isWakeLockActive) logReaderEvent('wakelock-acquired')
  }, [isWakeLockActive])

  // The position's section disappeared (mark-as-read, DOM eviction): the derived
  // index has already resolved to a survivor per the previous order, so adopt it
  // as the new position, re-seat `useTTS` on it, and — only when audio was
  // running — continue there from unit 0.
  // Declared after the `playbackRef` sync so it sees this commit's playback.
  useEffect(() => {
    if (position.sectionKey === currentKey) return

    // A re-seat is the page's doing, not an arrival: the section the hold was
    // waiting behind is gone, so the hold goes with it.
    const leftQueueEnd = abortHold('reseat')

    // Reaching here means the section under the position vanished, which also
    // voids any queued handoff — its target may be one of the removed sections,
    // in which case the start below never fires and the flag would stick.
    // Whether audio continues on the survivor is decided by `wasActive` below.
    setIsHandingOff(false)
    // A queue mutation is not a handoff. The section the timeline was built for
    // is gone, so its audio goes with it — and the re-seat below calls `stop()`
    // and `play()` in one block, which is exactly the case `useTTS` settles a
    // pending release for before it appends anything.
    setContinuesTimeline(false)

    if (!currentItem) {
      playbackRef.current?.stop()
      updatePosition(NO_POSITION.sectionKey, NO_POSITION.unitIndex)
      return
    }

    // Past the end of the queue nothing was being read — the closing line is
    // playing, but it is not the section — so nothing resumes on the survivor.
    const wasActive = !leftQueueEnd && Boolean(
      playbackRef.current?.isPlaying || playbackRef.current?.isBuffering
    )
    updatePosition(currentItem.key, 0)
    previewKeyRef.current = currentItem.key
    setPreviewKey(currentItem.key)
    onItemChangeRef.current?.(currentItem, currentIndex)

    // Re-seat `useTTS` on the survivor on BOTH paths. It has no
    // reset-on-content-change (`ensureChunks` no-ops while chunks exist) and
    // `pause()` retains its chunks by contract, so skipping this would leave a
    // paused reader's next Play speaking the section that was just removed.
    // Nobody pressed Play, so audio that runs on keeps its engine and voice.
    playbackRef.current?.stop(wasActive ? { keepSession: true } : undefined)
    setError(null)

    // Only a reader that was already playing continues playing. Without this
    // gate an empty → populated queue would start speaking section 0 on its own.
    if (!wasActive) return
    void playbackRef.current?.play()
  }, [abortHold, currentIndex, currentItem, currentKey, position.sectionKey, updatePosition])

  // The hold's judge, run whenever the queue or an answer to `requestMore`
  // commits. Declared after the drift effect, so a commit that both removes the
  // read section and appends new ones has already aborted the hold as a
  // re-seat and is not mistaken for an arrival.
  useEffect(() => {
    if (holdPhaseRef.current !== 'holding') return

    // The deadline is judged FIRST. The timer may not have fired on a hidden
    // page — throttled — but the commit still happens, and a section that lands
    // after the 30 s are up must not be taken as an arrival: the hold would
    // then outlive its own limit. Late is late, whatever the commit carries.
    if (Date.now() >= holdDeadlineRef.current) {
      stopAtQueueEnd('timeout')
      return
    }

    // Arrived: a section now follows the one the hold sits on. Measured by
    // index, so an answer whose articles are all hidden — nothing new in
    // `items` — does not count.
    const nextIndex = items.findIndex((section) => section.key === currentKey) + 1
    if (nextIndex > 0 && nextIndex < items.length) {
      endHold()
      logReaderEvent('queue-hold', 'arrived')
      logReaderEvent('section-advance', items[nextIndex].key)
      // The same handoff `onComplete` makes, only late: the element has been
      // running at the end of its buffer all along, and the timeline is
      // continued exactly as if the section had been there on time.
      selectAndStart(nextIndex, 0, true, undefined, true)
      return
    }

    const answer = holdAnswerRef.current
    holdAnswerRef.current = null
    if (answer === 'exhausted' || !moreMayCome) {
      // Nothing more is coming: say so on the timeline the hold kept, or stop
      // as the end of the queue always has when there are no words for it.
      if (closingLineRef.current) enterClosing()
      else stopAtQueueEnd('no-more')
      return
    }
    // Something was appended, none of it playable, and more may still come.
    if (answer === 'appended') requestMoreDuringHold()
  }, [
    items, currentKey, moreMayCome, holdAnswerTick,
    endHold, enterClosing, requestMoreDuringHold, selectAndStart, stopAtQueueEnd,
  ])

  // An unmount mid-hold drops the deadline and any answer still in flight.
  useEffect(() => () => {
    abortHold('unmount')
  }, [abortHold])

  // Prebuffer ladder: warm the synthesis cache ahead of user intent so
  // play-from-here on any section starts from cache. Order: current section's
  // title + TLDR first (secures playback runway = "T1 buffered"), THEN every
  // loaded section's title, THEN every loaded section's TLDR. Restarts on voice or engine
  // change, section-set change, or current-section change; idempotent (warm
  // requests hit the cache and skip). Non-current bodies are not prebuffered
  // here — they load on demand as playback approaches them.
  //
  // IDLE-ONLY: playback has absolute priority over warming. While audio is
  // running or waiting the wide tiers are skipped and the ladder does only
  // WARM-AHEAD: once `useTTS` reports the current section fully buffered — so
  // nothing it still needs can queue behind a warm — it warms the next
  // section's first BUFFER_AHEAD units, one at a time, which is exactly what
  // `useTTS` asks for first after the handoff. Before that it warms nothing: the
  // current section's runway is `useTTS`'s own. `isPlaying` / `isBuffering` /
  // `isFullyBuffered` are the destructured values, NOT `playback` — its identity
  // changes on every progress tick, which would restart the ladder constantly.
  // Entering `isBuffering` therefore re-runs the effect, whose cleanup aborts
  // the warms not yet handed to the synthesis queue.
  //
  // AT THE QUEUE END: an article appended while the last section plays changes
  // `unitTextsBySection`, so the ladder re-runs and warms the new next section
  // like any other. With no next section, nothing more to come and a closing
  // line, the line is what `useTTS` will ask for next, so it is warmed instead.
  // The hold counts as active audio: `useTTS` is done with the section and its
  // raw flags are down, but the element is still running on a claimed timeline
  // and the idle tiers would compete with the arrival the hold is waiting for.
  // The section it finished is fully buffered by definition, so the hold warms
  // ahead too — an arrival's first units, should one come, but never the
  // closing line: ending the hold requests that line itself. During the closing
  // line nothing is warmed: `isFullyBuffered` then describes the line, which
  // is already being read.
  useEffect(() => {
    if (unitTextsBySection.length === 0) return

    const controller = new AbortController()
    const { signal } = controller
    const holding = holdPhase === 'holding'
    // Any hold phase is active audio: the closing gap is as much a claimed
    // timeline as the hold, so the idle tiers cannot fire in it.
    const audioActive = isPlaying || isBuffering || holdPhase !== 'idle'

    // Warm-ahead is the one tier that is logged: the 2026-09-30 device log had a
    // handoff whose next title was cold after 80 s of runway, and nothing said
    // whether warm-ahead was scheduled, held back, found no next section, or
    // missed. The idle tiers stay silent — dozens of lines per pause.
    const warmingAhead = audioActive && (isFullyBuffered || holding) && holdPhase !== 'closing'
    const scheduledAt = Date.now()
    // Never from the hold: when it ends with nothing more to come, the switch
    // to the closing phase asks for the line at play priority and would cancel
    // this warm on the next render, orphaning its `scheduled closing` line.
    const closingText = !holding && !moreMayCome && closingLine ? closingLine : null
    if (warmingAhead) {
      const nextKey = itemsRef.current[currentIndexRef.current + 1]?.key
      logReaderEvent(
        'warm-ahead',
        nextKey ? `scheduled ${nextKey}` : closingText ? 'scheduled closing' : 'scheduled none'
      )
    }

    const run = async (): Promise<void> => {
      const all = unitTextsBySectionRef.current
      if (audioActive) {
        if (!warmingAhead) return
        const nextKey = itemsRef.current[currentIndexRef.current + 1]?.key
        const next = all[currentIndexRef.current + 1]
        if (!nextKey) {
          if (!closingText) return
          logReaderEvent('warm-ahead', `start closing, ${Date.now() - scheduledAt}ms after scheduled`)
          await warmTier([closingText], { voice: warmVoice, engine }, 1, signal, (position, ms, failed) => {
            logReaderEvent('warm-ahead', `unit ${position}: ${failed ? `failed after ${ms}ms` : `${ms}ms`}`)
          })
          if (signal.aborted) logReaderEvent('warm-ahead', 'aborted')
          return
        }
        if (!next || next.length === 0) {
          // The next section is in the queue but its units are not: exactly the
          // case where the log would otherwise go quiet.
          logReaderEvent('warm-ahead', `start ${nextKey}: no units loaded`)
          return
        }
        const texts = next.slice(0, BUFFER_AHEAD)
        logReaderEvent(
          'warm-ahead',
          `start ${nextKey}: ${texts.length} units, ${Date.now() - scheduledAt}ms after scheduled`
        )
        await warmTier(texts, { voice: warmVoice, engine }, 1, signal, (position, ms, failed) => {
          logReaderEvent('warm-ahead', `unit ${position}: ${failed ? `failed after ${ms}ms` : `${ms}ms`}`)
        })
        if (signal.aborted) logReaderEvent('warm-ahead', 'aborted')
        return
      }
      // T1: current section's title + TLDR.
      const current = all[currentIndexRef.current]
      if (current) {
        await warmTier(current.slice(0, 2), { voice: warmVoice, engine }, PREBUFFER_CONCURRENCY, signal)
      }
      if (signal.aborted) return
      // T2: every loaded section's title unit.
      const titles = all.map((u) => u[0]).filter((t): t is string => Boolean(t))
      await warmTier(titles, { voice: warmVoice, engine }, PREBUFFER_CONCURRENCY, signal)
      if (signal.aborted) return
      // T3: every loaded section's TLDR (second) unit — only after all titles.
      const tldrs = all.map((u) => u[1]).filter((t): t is string => Boolean(t))
      await warmTier(tldrs, { voice: warmVoice, engine }, PREBUFFER_CONCURRENCY, signal)
    }

    // Warm-ahead runs on a timer, never an idle callback: the 2026-09-30 19:41
    // device log (Edge Android, screen off) logged `warm-ahead scheduled` and
    // then no `start` in the 50 s before the handoff — a hidden page does not
    // fire `requestIdleCallback`, and a reader playing with the screen off is
    // exactly when warm-ahead matters. The idle tiers keep the idle callback:
    // they are speculative and belong in idle time.
    const useIdle = !warmingAhead && typeof requestIdleCallback === 'function'
    const handle = useIdle
      ? requestIdleCallback(() => void run())
      : setTimeout(() => void run(), 0)

    return () => {
      controller.abort()
      if (useIdle && typeof cancelIdleCallback === 'function') {
        cancelIdleCallback(handle as number)
      } else {
        clearTimeout(handle as ReturnType<typeof setTimeout>)
      }
    }
  }, [
    unitTextsBySection, warmVoice, engine, currentIndex, isPlaying, isBuffering, isFullyBuffered,
    holdPhase, moreMayCome, closingLine,
  ])

  // Keyed on `holdPhase` as well: a start on the SAME section, taken while the
  // closing line was swapped in, waits here for the commit that hands `useTTS`
  // the section's units back — the key does not change for it.
  useEffect(() => {
    const pending = pendingStartRef.current
    if (pending?.sectionKey !== currentKey) return

    pendingStartRef.current = null
    void (pending.unitIndex > 0 ? playback.playFromUnit(pending.unitIndex) : playback.play())
  }, [currentKey, holdPhase, playback.play, playback.playFromUnit])

  const play = useCallback(() => {
    setError(null)
    const currentSectionKey = itemsRef.current[currentIndexRef.current]?.key ?? ''
    previewKeyRef.current = currentSectionKey
    setPreviewKey(currentSectionKey)
    void playbackRef.current?.play()
  }, [])

  const pause = useCallback(() => {
    if (abortHold('pause')) {
      // A hold has no unit under the playhead to pause on — the section has
      // already finished — so Pause there is the clean stop the end of the
      // queue would have been, without the claim on the timeline.
      setContinuesTimeline(false)
      setIsHandingOff(false)
      playbackRef.current?.stop()
      return
    }
    playbackRef.current?.pause()
  }, [abortHold])

  // The Stop button mid-hold: the same clean stop, so the reader is not left
  // claiming a timeline (and spinning) until the deadline.
  const stop = useCallback(() => {
    if (abortHold('stop')) {
      setContinuesTimeline(false)
      setIsHandingOff(false)
    }
    playbackStop()
  }, [abortHold, playbackStop])

  const next = useCallback(() => {
    const currentItems = itemsRef.current
    const lastIndex = currentItems.length - 1
    if (lastIndex < 0) return

    const audioActive = Boolean(
      playbackRef.current?.isPlaying || playbackRef.current?.isBuffering
    )

    // Address the eye by key, never by a remembered index: sections may have
    // been removed since the last press. The resolver's previous-order fallback
    // is NOT what saves us here — `next()` is an event handler, so it runs
    // post-commit and `previousKeysRef.current` already holds the CURRENT order;
    // a dead key would be in neither order and take the "restart at 0" branch.
    // Correctness comes from the eye-adoption effect above, which keeps
    // `previewKeyRef.current` live in the last committed queue — so this call
    // degenerates to a findIndex. It still goes through the resolver so every
    // key→index read in this hook takes one path and satisfies its contract.
    const leaving = Math.max(
      resolvePositionIndex(currentItems, previewKeyRef.current, previousKeysRef.current),
      0
    )

    if (audioActive) {
      // Non-interrupting: playback keeps going. Advance the eye forward one
      // section, but anchor the section we're LEAVING at the top — its link stays
      // at the top and the next section's title appears just below it. Each Next
      // cascades down to the following boundary.
      if (leaving >= lastIndex) return // already at the last section
      const advancedItem = currentItems[leaving + 1]
      // Written synchronously, before the state update, so a second press in the
      // same tick cascades from here instead of repeating this one.
      previewKeyRef.current = advancedItem.key
      setPreviewKey(advancedItem.key)
      const leavingItem = currentItems[leaving]
      // Anchor the leaving section's source link at the top (not its heading), so
      // its link stays visible and the next section's title appears just below it.
      if (leavingItem) onItemChangeRef.current?.(leavingItem, leaving, { link: true })
      return
    }

    // Audio not active: move the start pointer to the next section (pressing Play
    // afterwards begins there) but anchor the section being LEFT by its source
    // link — the same forward-cascade framing as while playing. Use previewIndex
    // (the eye) here too, so a paused reader whose eye was cascaded ahead of the
    // playback position keeps advancing from the eye rather than jumping back.
    if (leaving >= lastIndex) return // already at the last section
    const nextIndex = leaving + 1
    const nextItem = currentItems[nextIndex]
    const leavingItem = currentItems[leaving]
    if (!nextItem) return

    previewKeyRef.current = nextItem.key
    setPreviewKey(nextItem.key)
    updatePosition(nextItem.key, 0)
    if (leavingItem) onItemChangeRef.current?.(leavingItem, leaving, { link: true })
  }, [updatePosition])

  const playFromHere = useCallback(
    (sectionIndex: number, unitIndex = 0) => {
      selectAndStart(sectionIndex, unitIndex, true)
    },
    [selectAndStart]
  )

  /**
   * Resolve an article line to its section + unit and start there.
   *
   * A unit that COVERS the line (`startLine <= line <= endLine`) wins: units can
   * share a `startLine` while spanning different ranges (the no-TLDR
   * first-sentence unit keeps its paragraph's start line, and its remainder is
   * merged with following paragraphs, widening only the remainder's `endLine`),
   * so the sharing unit that actually speaks the clicked line is the target.
   * Among covering units the greatest `startLine` wins, and the FIRST of those
   * on a tie, so a paragraph click starts at the paragraph's beginning rather
   * than mid-way through it.
   *
   * When no unit covers the line (a blank line between units, or a line past the
   * last unit) the target falls back to the unit with the greatest `startLine`
   * <= `line`, first on ties. A line before the first unit's `startLine` matches
   * nothing and is a no-op.
   */
  const playFromLine = useCallback(
    (sourceSlug: string, line: number) => {
      const currentItems = itemsRef.current
      const unitsBySectionValue = unitsBySectionRef.current
      let covering: { sectionIndex: number; unitIndex: number } | null = null
      let coveringLine = -1
      let fallback: { sectionIndex: number; unitIndex: number } | null = null
      let fallbackLine = -1

      for (let sectionIndex = 0; sectionIndex < currentItems.length; sectionIndex += 1) {
        if (currentItems[sectionIndex].sourceSlug !== sourceSlug) continue

        const units = unitsBySectionValue[sectionIndex] ?? []
        for (let unitIndex = 0; unitIndex < units.length; unitIndex += 1) {
          const { startLine, endLine } = units[unitIndex]
          if (startLine > line) continue

          // Strictly greater: ties keep the earlier unit.
          if (line <= endLine && startLine > coveringLine) {
            coveringLine = startLine
            covering = { sectionIndex, unitIndex }
          }
          if (startLine > fallbackLine) {
            fallbackLine = startLine
            fallback = { sectionIndex, unitIndex }
          }
        }
      }

      const target = covering ?? fallback
      if (!target) return
      // Pass the clicked line so the consumer scrolls to that exact paragraph,
      // not the section heading (which could be the article top).
      selectAndStart(target.sectionIndex, target.unitIndex, true, { line })
    },
    [selectAndStart]
  )

  const retry = useCallback(() => {
    setError(null)
    void playbackRef.current?.play()
  }, [])

  /**
   * Interrupting Media-session skip backwards. A track is a section, so this
   * restarts the current section past `RESTART_THRESHOLD_SECONDS` and otherwise
   * steps back exactly one section — across an article boundary like any other
   * step, never rewinding to the top of the article being read.
   *
   * That is also why `currentTime` can be handed to the resolver as-is: it is
   * time-in-section, and a section IS the track, so it needs no translation.
   * It is read off the last committed playback because `playback`'s identity
   * churns every progress tick — the ref keeps a fresh `currentTime` here
   * without this callback depending on it.
   *
   * It goes through `playFromHere`, so from a PAUSED reader it does not merely
   * move the position — it starts speaking the target. That is the OS transport
   * contract: a skip on a lock screen is expected to play what it skipped to.
   */
  const previous = useCallback(() => {
    const currentItems = itemsRef.current
    if (currentItems.length === 0) return

    // Named here rather than left to `selectAndStart`, so the log says which
    // control ended the hold.
    abortHold('previous')

    const target = resolvePreviousTrackIndex(
      currentItems,
      currentIndexRef.current,
      playbackRef.current?.currentTime ?? 0
    )
    playFromHere(target, 0)
  }, [abortHold, playFromHere])

  /**
   * Interrupting Media-session skip forwards — NOT the in-app `next`, which is a
   * non-interrupting soft advance. At the end of the queue it does nothing,
   * leaving the current audio running.
   *
   * It targets the adjacent section — the same step in-app `next` takes, however
   * many md files the queue spans: one press on a head unit can no longer discard
   * a digest's unheard sections.
   *
   * The step is shared; the point it steps FROM is not. This advances from
   * `currentIndexRef`, the playback position, while in-app `next` advances from
   * the eye (`previewKeyRef`). Those coincide while reading straight through and
   * diverge once the eye has run ahead — see the "stopped Next continues from the
   * eye, not the playback position, after a paused cascade" test — so the two are
   * the same rule applied to two different cursors, not the same destination.
   *
   * Deliberately internal: it is reachable only through the media-session
   * `nexttrack` handler below. `previous`/`canPrevious` ARE returned because the
   * in-app transport contract asks for them; nothing in the app drives a
   * skip-forward, so nothing exposes one. Same paused-reader caveat as
   * `previous`: it starts playback at the target.
   */
  const nextTrack = useCallback(() => {
    const currentItems = itemsRef.current
    if (currentItems.length === 0) return

    const target = resolveNextTrackIndex(currentItems, currentIndexRef.current)
    if (target === null) return
    playFromHere(target, 0)
  }, [playFromHere])

  const canNext = Math.max(currentIndex, previewIndex) < items.length - 1
  // Is there anything to drive at all? This is what makes the OS controls appear.
  const hasQueue = items.length > 0
  // Only an empty queue has nothing to go back to: the first track restarts.
  // Equal to `hasQueue` by the skip-back rule, not by being the same question.
  const canPrevious = hasQueue

  // A track is a section, so the line a head unit renders largest — `title` —
  // names the section, and the md file it came from is the smaller `artist`
  // line. That is what makes the prominent line the one that changes on every
  // skip. With the fields the other way round the two lines went incoherent from
  // an article's second section onward: `sourceTitle ?? title` fell through to
  // the section heading exactly where `sourceTitle` is absent, so the driver read
  // the article name on top and the same section heading twice from there on.
  //
  // `mediaTitle === null` is the seam that publishes no metadata at all, so it is
  // driven off the ABSENCE of an item rather than off a falsy title: a section
  // title is always present (it is the `##` heading), so a falsy-title test would
  // never fire and an empty queue would leak a metadata object.
  const mediaTitle = currentItem ? currentItem.title : null
  // NOT `currentItem.sourceTitle`: production stamps that on an article's first
  // section only, so reading it here blanked the artist line on every later
  // section of a digest. `resolveArticleTitle` recovers it from the queue, whose
  // per-article runs are contiguous — see that function for why the field is not
  // simply copied onto every section instead (it is the SPOKEN title unit and a
  // synthesis-cache key). Memoized because it walks backwards through the queue
  // and this sits in a render path that re-runs on every progress tick.
  const mediaArtist = useMemo(
    () => resolveArticleTitle(items, currentIndex),
    [items, currentIndex]
  )
  // Memoized on the primitives it is built from. `useMediaSession` keys its
  // effects on those primitives too, so a fresh object here would be inert —
  // this only avoids handing a new literal to the hook on every progress tick.
  const mediaMetadata = useMemo(
    () =>
      mediaTitle === null
        ? null
        : { title: mediaTitle, artist: mediaArtist, album: MEDIA_SESSION_ALBUM },
    [mediaTitle, mediaArtist]
  )

  const mediaHandlers = useMemo(
    () => ({ play, pause, nexttrack: nextTrack, previoustrack: previous }),
    [play, pause, nextTrack, previous]
  )

  // Where the reader is inside the section the metadata names. Handed over as
  // the QUESTION rather than an answer: `useMediaSession` asks it once per
  // commit, which is the only moment at which the timeline behind it has
  // settled — `useTTS` releases a finished timeline in an effect of its own,
  // and a position read during the render that ordered that release describes a
  // timeline that is already gone.
  //
  // It cannot come from `playback`'s state either: `currentTime` there is an
  // ESTIMATE over the whole article, while the OS needs the element's own clock
  // measured against the current SECTION, which is what a track is here.
  //
  // `?? null` because `useTTS` is mocked with a partial playback object in some
  // suites: a reader with no clock publishes no position at all.
  const readMediaPosition = playback.readMediaPosition ?? null

  useMediaSession({
    active: hasQueue,
    metadata: mediaMetadata,
    // A handoff is not a pause, for the same reason it does not drop the wake
    // lock (see `isHandingOff`): `useTTS` reports the finished section a commit
    // or two before the next one starts, and the OS controls — the lock screen,
    // a car head unit over AVRCP — would see `paused` then `playing` at every
    // section boundary of a run nobody stopped.
    playbackState: isPlaying || isHandingOff ? 'playing' : hasQueue ? 'paused' : 'none',
    readPosition: readMediaPosition,
    handlers: mediaHandlers,
  })

  // What the controls see. A hold is playback waiting for audio, so it reads as
  // playing AND buffering — Pause plus a spinner, and `readingActive` stays up
  // on the page. Only the returned values say so: every effect above keeps the
  // raw `useTTS` values, because the voice really has stopped.
  const readerIsPlaying = isPlaying || holdPhase !== 'idle'
  const readerIsBuffering = isBuffering || holdPhase === 'holding'

  return useMemo(() => ({
    isPlaying: readerIsPlaying,
    isBuffering: readerIsBuffering,
    progress,
    currentTime,
    totalEstimatedTime,
    currentChunkIndex,
    totalChunks,
    play,
    pause,
    stop,
    resume: playbackResume,
    currentIndex,
    currentItem,
    position,
    currentSlug: currentItem?.sourceSlug ?? null,
    error,
    next,
    canNext,
    previous,
    canPrevious,
    playFrom: playFromHere,
    playFromHere,
    playFromLine,
    retry,
    engineFallback,
    rate,
    setRate,
  }), [
    readerIsPlaying, readerIsBuffering, progress, currentTime, totalEstimatedTime,
    currentChunkIndex, totalChunks, stop, playbackResume, currentIndex,
    currentItem, position, error, play, pause, next, canNext,
    previous, canPrevious, playFromHere, playFromLine, retry, engineFallback,
    rate, setRate,
  ])
}

export default useContinuousReader
