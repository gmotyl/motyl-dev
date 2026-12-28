import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  RATE_PRESETS,
  TTS_RATE_STORAGE_KEY,
  formatRate,
  readRate,
  writeRate,
} from '@/lib/reader/rate'

const originalLocalStorage = Object.getOwnPropertyDescriptor(window, 'localStorage')

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  if (originalLocalStorage) Object.defineProperty(window, 'localStorage', originalLocalStorage)
  window.localStorage.clear()
})

describe('reading speed', () => {
  it('reads 1 when nothing is stored', () => {
    expect(readRate()).toBe(1)
  })

  it('reads 1 for values that are not presets', () => {
    for (const stored of ['abc', '0', '1.3', '3', '']) {
      window.localStorage.setItem(TTS_RATE_STORAGE_KEY, stored)
      expect(readRate(), `stored ${JSON.stringify(stored)}`).toBe(1)
    }
  })

  it('round-trips a preset', () => {
    writeRate(1.5)
    expect(readRate()).toBe(1.5)
    expect(window.localStorage.getItem('tts-rate')).toBe('1.5')

    for (const preset of RATE_PRESETS) {
      writeRate(preset)
      expect(readRate()).toBe(preset)
    }
  })

  it('survives unavailable storage', () => {
    // An instance that throws on every call; the calls are asserted, so the
    // test cannot pass against an implementation that never reached storage.
    const refuse = () => {
      throw new DOMException('denied', 'SecurityError')
    }
    const storage = { getItem: vi.fn(refuse), setItem: vi.fn(refuse), clear: vi.fn() }
    Object.defineProperty(window, 'localStorage', { configurable: true, value: storage })

    expect(readRate()).toBe(1)
    expect(() => writeRate(2)).not.toThrow()
    expect(storage.getItem).toHaveBeenCalledWith(TTS_RATE_STORAGE_KEY)
    expect(storage.setItem).toHaveBeenCalledWith(TTS_RATE_STORAGE_KEY, '2')

    // And a browser that throws on the property itself.
    Object.defineProperty(window, 'localStorage', { configurable: true, get: refuse })
    expect(readRate()).toBe(1)
    expect(() => writeRate(2)).not.toThrow()
  })

  it('formats presets with a multiplication sign and no trailing zero', () => {
    expect([1, 1.2, 1.5, 0.8, 2].map(formatRate)).toEqual(['1×', '1.2×', '1.5×', '0.8×', '2×'])
  })
})
