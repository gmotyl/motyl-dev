import { act, render, renderHook, screen } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const STORAGE_KEY = 'unseen-news-count'

type Store = typeof import('./use-unseen-count')

let store: Store
let fetchMock: ReturnType<typeof vi.fn>
let visibility: DocumentVisibilityState

const answer = (count: number) => new Response(JSON.stringify({ count }), { status: 200 })

/** Lets pending fetch and body promises settle inside act. */
const settle = () => act(async () => void (await vi.advanceTimersByTimeAsync(0)))

function changeVisibility(next: DocumentVisibilityState) {
  visibility = next
  document.dispatchEvent(new Event('visibilitychange'))
}

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((r) => (resolve = r))
  return { promise, resolve }
}

function Badge({ id, enabled = true }: { id: string; enabled?: boolean }) {
  return <span data-testid={id}>{store.useUnseenCount(enabled) ?? 'unknown'}</span>
}

describe('useUnseenCount', () => {
  beforeEach(async () => {
    vi.useFakeTimers()
    window.sessionStorage.clear()
    fetchMock = vi.fn(async () => answer(12))
    vi.stubGlobal('fetch', fetchMock)
    visibility = 'visible'
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility)
    // The store is module-level state: a fresh module is a fresh page load.
    vi.resetModules()
    store = await import('./use-unseen-count')
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('makes no request when disabled', async () => {
    window.sessionStorage.setItem(STORAGE_KEY, '7')
    const { result } = renderHook(() => store.useUnseenCount(false))
    await settle()
    await act(async () => {
      changeVisibility('hidden')
      changeVisibility('visible')
      store.invalidateUnseenCount()
    })
    await settle()

    expect(result.current).toBeNull()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('starts when enabled turns on and stops when it turns off', async () => {
    const { result, rerender } = renderHook(({ enabled }) => store.useUnseenCount(enabled), {
      initialProps: { enabled: false },
    })
    rerender({ enabled: true })
    await settle()
    expect(result.current).toBe(12)

    rerender({ enabled: false })
    expect(result.current).toBeNull()
    await vi.advanceTimersByTimeAsync(61_000)
    changeVisibility('visible')
    await settle()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('shares one request between subscribers', async () => {
    render(
      <>
        <Badge id="header" />
        <Badge id="menu" />
        <Badge id="bottom" />
      </>
    )
    expect(screen.getByTestId('header')).toHaveTextContent('unknown')
    await settle()

    for (const id of ['header', 'menu', 'bottom']) {
      expect(screen.getByTestId(id)).toHaveTextContent('12')
    }
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock.mock.calls[0][0]).toBe('/api/content/unseen-count')
    expect(window.sessionStorage.getItem(STORAGE_KEY)).toBe('12')
  })

  it('serves the stored count without fetching', async () => {
    window.sessionStorage.setItem(STORAGE_KEY, '7')
    const seen: (number | null)[] = []
    renderHook(() => seen.push(store.useUnseenCount(true)))
    await settle()

    expect(new Set(seen)).toEqual(new Set([7]))
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('ignores a stored value that is not a count', async () => {
    window.sessionStorage.setItem(STORAGE_KEY, 'NaN')
    const { result } = renderHook(() => store.useUnseenCount(true))
    await settle()

    expect(result.current).toBe(12)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('hydrates without a mismatch when a count is stored', async () => {
    window.sessionStorage.setItem(STORAGE_KEY, '7')
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = renderToString(<Badge id="ssr" />)
    expect(container).toHaveTextContent('unknown')

    const onRecoverableError = vi.fn()
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const root = await act(async () =>
      hydrateRoot(container, <Badge id="ssr" />, { onRecoverableError })
    )
    expect(container).toHaveTextContent('7')
    expect(onRecoverableError).not.toHaveBeenCalled()
    expect(consoleError).not.toHaveBeenCalled()

    act(() => root.unmount())
    container.remove()
  })

  it('invalidate refetches and notifies', async () => {
    render(
      <>
        <Badge id="header" />
        <Badge id="menu" />
      </>
    )
    await settle()

    fetchMock.mockImplementation(async () => answer(9))
    act(() => store.invalidateUnseenCount())
    // A page load before the answer must not bring the old number back.
    expect(window.sessionStorage.getItem(STORAGE_KEY)).toBeNull()
    await settle()

    expect(screen.getByTestId('header')).toHaveTextContent('9')
    expect(screen.getByTestId('menu')).toHaveTextContent('9')
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(window.sessionStorage.getItem(STORAGE_KEY)).toBe('9')
  })

  it.each(['old answer first', 'new answer first'])(
    'invalidate during a request drops the older number (%s)',
    async (order) => {
      const before = deferred<Response>()
      const after = deferred<Response>()
      fetchMock.mockReturnValueOnce(before.promise).mockReturnValueOnce(after.promise)
      const seen: (number | null)[] = []
      const { result } = renderHook(() => {
        const value = store.useUnseenCount(true)
        seen.push(value)
        return value
      })
      act(() => store.invalidateUnseenCount())
      expect(fetchMock).toHaveBeenCalledTimes(2)

      const answers = [
        () => before.resolve(answer(12)),
        () => after.resolve(answer(9)),
      ]
      if (order === 'new answer first') answers.reverse()
      for (const resolve of answers) {
        resolve()
        await settle()
      }

      expect(result.current).toBe(9)
      expect(seen).not.toContain(12)
      expect(window.sessionStorage.getItem(STORAGE_KEY)).toBe('9')
    }
  )

  it('invalidate with nothing mounted leaves the request to the next mount', async () => {
    const first = renderHook(() => store.useUnseenCount(true))
    await settle()
    first.unmount()

    fetchMock.mockImplementation(async () => answer(9))
    store.invalidateUnseenCount()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    const second = renderHook(() => store.useUnseenCount(true))
    expect(second.result.current).toBeNull()
    await settle()
    expect(second.result.current).toBe(9)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('invalidate with nothing mounted drops an answer still on its way', async () => {
    const old = deferred<Response>()
    fetchMock.mockReturnValueOnce(old.promise)
    const first = renderHook(() => store.useUnseenCount(true))
    first.unmount()
    store.invalidateUnseenCount()
    old.resolve(answer(12))
    await settle()
    expect(window.sessionStorage.getItem(STORAGE_KEY)).toBeNull()

    fetchMock.mockImplementation(async () => answer(9))
    const seen: (number | null)[] = []
    const second = renderHook(() => {
      const value = store.useUnseenCount(true)
      seen.push(value)
      return value
    })
    await settle()
    expect(second.result.current).toBe(9)
    expect(seen).not.toContain(12)
    expect(window.sessionStorage.getItem(STORAGE_KEY)).toBe('9')
  })

  it('refetches on tab visible, at most once per minute', async () => {
    const { result } = renderHook(() => store.useUnseenCount(true))
    await settle()
    fetchMock.mockImplementation(async () => answer(15))

    await vi.advanceTimersByTimeAsync(59_000)
    changeVisibility('hidden')
    changeVisibility('visible')
    await settle()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    await vi.advanceTimersByTimeAsync(1_000)
    changeVisibility('hidden')
    await settle()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    changeVisibility('visible')
    changeVisibility('visible')
    await settle()
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(result.current).toBe(15)

    changeVisibility('visible')
    await settle()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it.each([
    ['network error', () => Promise.reject(new TypeError('offline'))],
    ['non-200', async () => new Response(JSON.stringify({ count: 5 }), { status: 500 })],
    ['not JSON', async () => new Response('<html>', { status: 200 })],
    ['no count', async () => new Response('{}', { status: 200 })],
  ])('a failed request leaves the count unknown (%s)', async (_name, fail) => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    fetchMock.mockImplementation(fail)
    const { result } = renderHook(() => store.useUnseenCount(true))
    await settle()

    expect(result.current).toBeNull()
    expect(consoleError).not.toHaveBeenCalled()
    expect(window.sessionStorage.getItem(STORAGE_KEY)).toBeNull()

    // Another mount does not retry; the next invalidation does.
    renderHook(() => store.useUnseenCount(true))
    await settle()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    fetchMock.mockImplementation(async () => answer(3))
    act(() => store.invalidateUnseenCount())
    await settle()
    expect(result.current).toBe(3)
  })

  it('works when session storage is unavailable', async () => {
    const denied = vi.spyOn(window, 'sessionStorage', 'get').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError')
    })
    const { result } = renderHook(() => store.useUnseenCount(true))
    await settle()
    expect(result.current).toBe(12)

    fetchMock.mockImplementation(async () => answer(9))
    act(() => store.invalidateUnseenCount())
    await settle()
    expect(result.current).toBe(9)
    // Proves the stub was the one the store hit.
    expect(denied).toHaveBeenCalled()
  })
})
