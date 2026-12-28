import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

// React ignores a late notification to an unmounted component, so a leaked
// subscriber is only visible at the subscribe function React is handed.
type Subscribe = (listener: () => void) => () => void
const store = vi.hoisted(() => ({ subscribe: (() => () => {}) as Subscribe }))
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>()
  return {
    ...actual,
    useSyncExternalStore: ((subscribe, ...rest) => {
      store.subscribe = subscribe
      return actual.useSyncExternalStore(subscribe, ...rest)
    }) as typeof actual.useSyncExternalStore,
  }
})

import { useInstallPrompt } from './use-install-prompt'

/** What the browser fires when the app can be installed. */
function offerInstall() {
  const prompt = vi.fn(async () => {})
  const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), { prompt })
  act(() => void window.dispatchEvent(event))
  return { event, prompt }
}

const appInstalled = () => act(() => void window.dispatchEvent(new Event('appinstalled')))

describe('useInstallPrompt', () => {
  // The offer lives at module level; do not leak it into the next test.
  afterEach(appInstalled)

  it("keeps the browser's own install banner away and offers the entry instead", () => {
    const { result } = renderHook(() => useInstallPrompt())
    expect(result.current.canInstall).toBe(false)

    const { event } = offerInstall()

    expect(event.defaultPrevented).toBe(true)
    expect(result.current.canInstall).toBe(true)
  })

  it("drops the offer once the app is installed from the browser's own menu", async () => {
    const { result } = renderHook(() => useInstallPrompt())
    const { prompt } = offerInstall()

    appInstalled()

    expect(result.current.canInstall).toBe(false)
    await act(() => result.current.handleInstallClick())
    expect(prompt).not.toHaveBeenCalled()
  })

  it('stops notifying a consumer that unsubscribed, and only that one', () => {
    renderHook(() => useInstallPrompt())
    const leaving = vi.fn()
    const staying = vi.fn()
    const unsubscribeLeaving = store.subscribe(leaving)
    const unsubscribeStaying = store.subscribe(staying)

    unsubscribeLeaving()
    offerInstall()

    expect(leaving).not.toHaveBeenCalled()
    expect(staying).toHaveBeenCalledTimes(1)
    unsubscribeStaying()
  })
})
