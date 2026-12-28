'use client'

import { useSyncExternalStore } from 'react'

/**
 * Unseen news count, shared by every navigation surface that shows it.
 *
 * One module-level store: only enabled hooks subscribe, the first subscriber
 * triggers the only request, and the number is mirrored to `sessionStorage` so
 * a later page load in the same browser session does not ask again. A failure
 * is silent and leaves the count unknown until the next invalidation or until
 * the tab becomes visible again.
 */

const ENDPOINT = '/api/content/unseen-count'
const STORAGE_KEY = 'unseen-news-count'
const VISIBLE_REFETCH_INTERVAL_MS = 60_000

const listeners = new Set<() => void>()

let count: number | null = null
let storageRead = false
/** True until a stored count is found or a request is started. */
let needsLoad = true
let inFlight = false
/** Identifies the newest request; answers to older ones are dropped. */
let latestRequest = 0
let lastFinishedAt = Number.NEGATIVE_INFINITY

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function readStorageOnce() {
  if (storageRead) return
  storageRead = true
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    if (stored !== null && /^\d+$/.test(stored)) {
      count = Number(stored)
      needsLoad = false
    }
  } catch {
    // Storage unavailable: work from memory.
  }
}

function writeStorage(value: number | null) {
  try {
    if (value === null) window.sessionStorage.removeItem(STORAGE_KEY)
    else window.sessionStorage.setItem(STORAGE_KEY, String(value))
  } catch {
    // Storage unavailable: work from memory.
  }
}

function setCount(next: number | null) {
  writeStorage(next)
  if (next === count) return
  count = next
  for (const listener of listeners) listener()
}

async function requestCount(): Promise<number | null> {
  try {
    const response = await fetch(ENDPOINT, { cache: 'no-store' })
    if (!response.ok) return null
    const body = await response.json()
    return isCount(body?.count) ? body.count : null
  } catch {
    return null
  }
}

async function refresh() {
  const request = ++latestRequest
  needsLoad = false
  inFlight = true
  const next = await requestCount()
  // Superseded by an invalidation: this number may predate it.
  if (request !== latestRequest) return
  inFlight = false
  lastFinishedAt = Date.now()
  setCount(next)
}

function handleVisibilityChange() {
  if (document.visibilityState !== 'visible' || inFlight) return
  if (Date.now() - lastFinishedAt < VISIBLE_REFETCH_INTERVAL_MS) return
  void refresh()
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    document.addEventListener('visibilitychange', handleVisibilityChange)
  }
  listeners.add(listener)
  readStorageOnce()
  if (needsLoad) void refresh()

  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }
}

function getSnapshot() {
  readStorageOnce()
  return count
}

const subscribeToNothing = () => () => {}
/** Also the server snapshot, so the first client render matches the server HTML. */
const unknown = () => null

/** null = unknown (not owner, not loaded yet, or failed). */
export function useUnseenCount(enabled: boolean): number | null {
  return useSyncExternalStore(
    enabled ? subscribe : subscribeToNothing,
    enabled ? getSnapshot : unknown,
    unknown
  )
}

/**
 * Call when the set of seen news changed. The old number stays on screen until
 * the new one arrives, but is dropped from storage at once so a page load in
 * between cannot bring it back. With no subscriber nothing is requested; the
 * next one to mount loads the count.
 */
export function invalidateUnseenCount(): void {
  storageRead = true
  writeStorage(null)
  if (listeners.size > 0) {
    void refresh()
    return
  }
  latestRequest++
  inFlight = false
  needsLoad = true
  count = null
}
