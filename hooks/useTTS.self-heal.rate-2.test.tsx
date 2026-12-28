import { afterAll, afterEach, beforeEach, describe, expect } from 'vitest'

import { TTS_RATE_STORAGE_KEY } from '@/lib/reader/rate'

/**
 * The whole self-heal suite again, with the element playing at rate 2: the
 * same scenarios, collected a second time from `useTTS.self-heal.test.tsx`,
 * so the two can never drift apart. Starvation is event-driven, so nothing in
 * it may depend on how fast the playhead moves.
 */
describe('self-heal behaves the same at rate 2', async () => {
  // Imported inside the describe, so its tests and its hooks are scoped here.
  // Its `beforeEach` clears the storage; the one below is registered after it.
  await import('./useTTS.self-heal.test')

  let elementsAtRate2 = 0

  beforeEach(() => {
    window.localStorage.setItem(TTS_RATE_STORAGE_KEY, '2')
  })

  // Runs before the suite's own cleanup (last registered, first run), while
  // the element is still there. A test that unmounted on its own has none.
  afterEach(() => {
    for (const element of document.querySelectorAll('audio')) {
      expect(element.playbackRate).toBe(2)
      expect(element.defaultPlaybackRate).toBe(2)
      elementsAtRate2 += 1
    }
  })

  // Without this the file would pass at rate 1 had the elements gone missing.
  afterAll(() => {
    expect(elementsAtRate2).toBeGreaterThan(10)
  })
})
