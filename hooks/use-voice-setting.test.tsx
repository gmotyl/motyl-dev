import { act, render, renderHook, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { listVoices, type VoiceInfo } from 'anytts'
import { hydrateRoot, type Root } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import TtsVoiceSettings from '@/components/tts-voice-settings'
import { useVoiceSetting } from '@/hooks/use-voice-setting'
import {
  OMNIVOICE_ENABLED_KEY,
  OMNIVOICE_PROBE_MS,
  OMNIVOICE_RELAY_URL_KEY,
  OMNIVOICE_VOICE_KEY,
  fetchRelayVoices,
  probeRelay,
} from '@/lib/tts/omnivoice'
import { DEFAULT_TTS_VOICE, TTS_VOICE_STORAGE_KEY, getStoredTtsVoice } from '@/lib/tts/voices'

vi.mock('@/lib/tts/omnivoice', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/tts/omnivoice')>()
  return { ...actual, probeRelay: vi.fn(), fetchRelayVoices: vi.fn() }
})

const RELAY_URL = 'https://relay.example.ts.net'
const RELAY_CATALOG: VoiceInfo[] = [
  { id: 'relay-pl-1', label: 'Relay one', locale: 'pl-PL', gender: 'female', multilingual: false },
  { id: 'relay-pl-2', label: 'Relay two', locale: 'pl-PL', gender: 'male', multilingual: false },
  { id: 'relay-en', label: 'Relay three', locale: 'en-GB', gender: 'male', multilingual: false },
]
const EDGE_IDS = listVoices('edge').map((voice) => voice.id)

function enableOmniVoice(voice = 'relay-pl-1') {
  localStorage.setItem(OMNIVOICE_ENABLED_KEY, '1')
  localStorage.setItem(OMNIVOICE_RELAY_URL_KEY, RELAY_URL)
  localStorage.setItem(OMNIVOICE_VOICE_KEY, voice)
}

const ids = (options: { id: string }[]) => options.map((option) => option.id)

/** A second consumer on the page, the way the reader panel is one. */
function Probe({ isSuperAdmin = false }: { isSuperAdmin?: boolean }) {
  const { loaded, voice, options, setVoice } = useVoiceSetting(isSuperAdmin)
  return (
    <div>
      <output data-testid="voice">{loaded ? voice : 'not loaded'}</output>
      <output data-testid="count">{options.length}</output>
      <button onClick={() => setVoice('pl-PL-ZofiaNeural')}>Zofia</button>
      <button onClick={() => setVoice('relay-pl-2')}>Relay two</button>
    </div>
  )
}

describe('useVoiceSetting', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.mocked(probeRelay).mockReset().mockResolvedValue(true)
    vi.mocked(fetchRelayVoices).mockReset().mockResolvedValue(RELAY_CATALOG)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('a voice set through the hook shows in the settings card', async () => {
    const user = userEvent.setup()
    const { unmount } = render(
      <>
        <TtsVoiceSettings />
        <Probe />
      </>
    )
    await user.click(screen.getByRole('button', { name: 'Zofia' }))
    expect(screen.getByRole('combobox', { name: 'Reader voice' })).toHaveValue('pl-PL-ZofiaNeural')
    unmount()

    enableOmniVoice()
    render(
      <>
        <TtsVoiceSettings isSuperAdmin />
        <Probe isSuperAdmin />
      </>
    )
    await waitFor(() => expect(screen.getByTestId('voice')).toHaveTextContent('relay-pl-1'))
    await user.click(screen.getByRole('button', { name: 'Relay two' }))
    expect(screen.getByRole('combobox', { name: 'OmniVoice Voice' })).toHaveValue('relay-pl-2')
  })

  it('a voice set in the card shows through the hook', async () => {
    const user = userEvent.setup()
    const { unmount } = render(
      <>
        <TtsVoiceSettings />
        <Probe />
      </>
    )
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Reader voice' }),
      'pl-PL-MarekNeural'
    )
    expect(screen.getByTestId('voice')).toHaveTextContent('pl-PL-MarekNeural')
    unmount()

    enableOmniVoice()
    render(
      <>
        <TtsVoiceSettings isSuperAdmin />
        <Probe isSuperAdmin />
      </>
    )
    const select = screen.getByRole('combobox', { name: 'OmniVoice Voice' })
    await waitFor(() => expect(select).toBeEnabled())
    await user.selectOptions(select, 'relay-en')
    expect(screen.getByTestId('voice')).toHaveTextContent('relay-en')
  })

  it('the owner with a reachable relay chooses from the relay catalog', async () => {
    enableOmniVoice()
    const { result } = renderHook(() => useVoiceSetting(true))

    await waitFor(() => expect(ids(result.current.options)).toEqual(ids(RELAY_CATALOG)))
    expect(result.current.options[0]).toEqual({
      id: 'relay-pl-1',
      label: 'Relay one',
      group: 'Polish',
    })
    expect(result.current.voice).toBe('relay-pl-1')

    act(() => result.current.setVoice('relay-pl-2'))
    expect(result.current.voice).toBe('relay-pl-2')
    expect(localStorage.getItem(OMNIVOICE_VOICE_KEY)).toBe('relay-pl-2')
    expect(localStorage.getItem(TTS_VOICE_STORAGE_KEY)).toBeNull()
  })

  it('without OmniVoice the choices are the Edge voices', () => {
    const { result } = renderHook(() => useVoiceSetting(true))

    expect(ids(result.current.options)).toEqual(EDGE_IDS)
    expect(result.current.voice).toBe(DEFAULT_TTS_VOICE)
    act(() => result.current.setVoice('pl-PL-ZofiaNeural'))
    expect(result.current.voice).toBe('pl-PL-ZofiaNeural')
    expect(localStorage.getItem(TTS_VOICE_STORAGE_KEY)).toBe('pl-PL-ZofiaNeural')
    expect(localStorage.getItem(OMNIVOICE_VOICE_KEY)).toBeNull()
    expect(probeRelay).not.toHaveBeenCalled()
  })

  it('a stale stored voice falls back', async () => {
    localStorage.setItem(TTS_VOICE_STORAGE_KEY, 'gone-voice')
    const edge = renderHook(() => useVoiceSetting(false))
    expect(edge.result.current.voice).toBe(DEFAULT_TTS_VOICE)
    expect(localStorage.getItem(TTS_VOICE_STORAGE_KEY)).toBe(DEFAULT_TTS_VOICE)
    edge.unmount()

    enableOmniVoice('gone-voice')
    const relay = renderHook(() => useVoiceSetting(true))
    await waitFor(() => expect(relay.result.current.voice).toBe('relay-pl-1'))
    expect(localStorage.getItem(OMNIVOICE_VOICE_KEY)).toBe('relay-pl-1')
  })

  it('a non-owner gets Edge and never probes the relay', () => {
    enableOmniVoice()
    const { result } = renderHook(() => useVoiceSetting(false))

    expect(ids(result.current.options)).toEqual(EDGE_IDS)
    expect(probeRelay).not.toHaveBeenCalled()
    expect(fetchRelayVoices).not.toHaveBeenCalled()
  })

  it('consumers mounted together share one relay probe', async () => {
    enableOmniVoice()
    render(
      <>
        <TtsVoiceSettings isSuperAdmin />
        <Probe isSuperAdmin />
        <Probe isSuperAdmin />
      </>
    )

    await waitFor(() => {
      for (const count of screen.getAllByTestId('count')) expect(count).toHaveTextContent('3')
    })
    expect(probeRelay).toHaveBeenCalledTimes(1)
    expect(fetchRelayVoices).toHaveBeenCalledTimes(1)
  })

  it('the OmniVoice switch in the card changes the engine of the hook', async () => {
    enableOmniVoice()
    const user = userEvent.setup()
    render(
      <>
        <TtsVoiceSettings isSuperAdmin />
        <Probe isSuperAdmin />
      </>
    )
    await waitFor(() => expect(screen.getByTestId('voice')).toHaveTextContent('relay-pl-1'))

    const toggle = screen.getByRole('switch', { name: 'Use OmniVoice' })
    await user.click(toggle)
    expect(screen.getByTestId('voice')).toHaveTextContent(DEFAULT_TTS_VOICE)
    await user.click(toggle)
    await waitFor(() => expect(screen.getByTestId('voice')).toHaveTextContent('relay-pl-1'))
  })

  it('a slow or down relay leaves the Edge voices usable', async () => {
    vi.useFakeTimers()
    // Never answers by itself; only the abort at the probe budget ends it.
    vi.mocked(fetchRelayVoices).mockImplementation(
      (_url, signal) =>
        new Promise((_resolve, reject) => {
          signal?.addEventListener('abort', () => reject(new Error('aborted')))
        })
    )
    enableOmniVoice()
    const { result } = renderHook(() => useVoiceSetting(true))

    expect(result.current.loaded).toBe(true)
    expect(ids(result.current.options)).toEqual(EDGE_IDS)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(OMNIVOICE_PROBE_MS)
    })
    expect(ids(result.current.options)).toEqual(EDGE_IDS)
    act(() => result.current.setVoice('pl-PL-ZofiaNeural'))
    expect(result.current.voice).toBe('pl-PL-ZofiaNeural')
    // The saved OmniVoice voice waits for the relay to answer again.
    expect(localStorage.getItem(OMNIVOICE_VOICE_KEY)).toBe('relay-pl-1')
  })

  it('a change in another tab is followed', () => {
    const { result } = renderHook(() => useVoiceSetting(false))
    act(() => {
      localStorage.setItem(TTS_VOICE_STORAGE_KEY, 'pl-PL-ZofiaNeural')
      window.dispatchEvent(new StorageEvent('storage', { key: TTS_VOICE_STORAGE_KEY }))
    })
    expect(result.current.voice).toBe('pl-PL-ZofiaNeural')
  })

  it('without browser storage a voice still holds for the page', async () => {
    const refuse = () => {
      throw new DOMException('denied', 'SecurityError')
    }
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(refuse)
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(refuse)
    const user = userEvent.setup()
    render(
      <>
        <TtsVoiceSettings isSuperAdmin />
        <Probe isSuperAdmin />
      </>
    )
    await user.click(screen.getByRole('button', { name: 'Zofia' }))

    expect(getItem).toHaveBeenCalled()
    expect(setItem).toHaveBeenCalled()
    expect(screen.getByTestId('voice')).toHaveTextContent('pl-PL-ZofiaNeural')
    // What the next Play reads.
    expect(getStoredTtsVoice()).toBe('pl-PL-ZofiaNeural')

    await user.click(screen.getByRole('switch', { name: 'Use OmniVoice' }))
    await user.type(screen.getByRole('textbox', { name: 'Relay URL' }), `${RELAY_URL}{Enter}`)
    await waitFor(() => expect(screen.getByTestId('voice')).toHaveTextContent('relay-pl-1'))

    // Leave nothing held in memory: writes that reach storage take over again.
    vi.restoreAllMocks()
    await user.click(screen.getByRole('button', { name: 'Relay two' }))
    const relayUrl = screen.getByRole('textbox', { name: 'Relay URL' })
    await user.clear(relayUrl)
    await user.tab()
    await user.click(screen.getByRole('switch', { name: 'Use OmniVoice' }))
    await user.click(screen.getByRole('button', { name: 'Zofia' }))
    expect(localStorage.getItem(TTS_VOICE_STORAGE_KEY)).toBe('pl-PL-ZofiaNeural')
  })

  it('hydrates as not loaded, then reports the stored voice', async () => {
    localStorage.setItem(TTS_VOICE_STORAGE_KEY, 'pl-PL-ZofiaNeural')
    const consoleError = vi.spyOn(console, 'error')
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = renderToString(<Probe isSuperAdmin />)
    expect(within(container).getByTestId('voice')).toHaveTextContent('not loaded')

    let root!: Root
    await act(async () => {
      root = hydrateRoot(container, <Probe isSuperAdmin />)
    })
    expect(within(container).getByTestId('voice')).toHaveTextContent('pl-PL-ZofiaNeural')
    expect(consoleError).not.toHaveBeenCalled()
    act(() => root.unmount())
    container.remove()
  })
})
