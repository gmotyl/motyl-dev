import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'

const { refresh } = vi.hoisted(() => ({ refresh: vi.fn() }))
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }))

import { TrendsResetPanel } from './trends-reset-panel'

const fetchMock = vi.fn()

const answer = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

const resetButton = () => screen.getByRole('button', { name: 'Reset weekly votes' })

async function confirmReset() {
  await userEvent.click(resetButton())
  await userEvent.click(screen.getByRole('button', { name: 'Yes, reset votes' }))
}

beforeEach(() => {
  // The browser is already in Monday of 2026-w53 while the server is still in
  // 2026-w52. Only the date is faked: user-event needs real timers.
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 28, 0, 30) })
  fetchMock.mockReset()
  refresh.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('TrendsResetPanel', () => {
  it('shows the week the server is in, not the browser, beside the button', () => {
    render(<TrendsResetPanel week="2026-w52" />)

    expect(screen.getByText('Week 2026-W52')).toBeVisible()
    expect(resetButton()).toBeEnabled()
  })

  it('has the week label in the server HTML already', () => {
    expect(renderToString(<TrendsResetPanel week="2026-w52" />)).toContain('Week 2026-W52')
  })

  it('Reset weekly votes opens the confirmation dialog', async () => {
    render(<TrendsResetPanel week="2026-w52" />)
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()

    await userEvent.click(resetButton())

    const dialog = screen.getByRole('alertdialog', { name: 'Reset weekly votes?' })
    expect(dialog).toHaveTextContent('This will archive current week 2026-w52 votes')
    expect(fetchMock).not.toHaveBeenCalled()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('confirming posts the reset and shows the success message', async () => {
    fetchMock.mockResolvedValue(answer(200, { success: true }))
    render(<TrendsResetPanel week="2026-w52" />)

    await confirmReset()

    expect(await screen.findByText(/were archived and reset successfully/)).toHaveTextContent(
      'Weekly votes for 2026-w52 were archived and reset successfully.'
    )
    expect(fetchMock.mock.calls).toEqual([['/api/trends/reset', { method: 'POST' }]])
    expect(resetButton()).toBeDisabled()
  })

  it('names the week the API archived when the page was left open into the next one', async () => {
    fetchMock.mockResolvedValue(
      answer(200, { success: true, archived: { week: '2026-w53', archivedCount: 2, totalVotes: 5 } })
    )
    render(<TrendsResetPanel week="2026-w52" />)

    await confirmReset()

    expect(await screen.findByText(/were archived and reset successfully/)).toHaveTextContent(
      'Weekly votes for 2026-w53 were archived and reset successfully.'
    )
  })

  it('a failed reset shows the failure message', async () => {
    fetchMock.mockResolvedValue(answer(500, { error: 'Failed to reset weekly votes' }))
    render(<TrendsResetPanel week="2026-w52" />)

    await confirmReset()

    expect(await screen.findByText('Reset failed: Failed to reset weekly votes')).toBeVisible()
    expect(resetButton()).toBeEnabled()
  })

  it('refreshes the page once after a successful reset and keeps the success message', async () => {
    fetchMock.mockResolvedValue(answer(200, { success: true }))
    const { rerender } = render(<TrendsResetPanel week="2026-w52" />)

    await confirmReset()

    expect(await screen.findByText(/were archived and reset successfully/)).toBeVisible()
    expect(refresh).toHaveBeenCalledTimes(1)

    rerender(<TrendsResetPanel week="2026-w52" />)
    expect(screen.getByText(/were archived and reset successfully/)).toBeVisible()
  })

  it('does not refresh the page after a failed reset', async () => {
    fetchMock.mockResolvedValue(answer(500, { error: 'Failed to reset weekly votes' }))
    render(<TrendsResetPanel week="2026-w52" />)

    await confirmReset()

    expect(await screen.findByText(/^Reset failed:/)).toBeVisible()
    expect(refresh).not.toHaveBeenCalled()
  })

  it('does not refresh the page when the reset request is rejected', async () => {
    fetchMock.mockRejectedValue(new Error('offline'))
    render(<TrendsResetPanel week="2026-w52" />)

    await confirmReset()

    expect(await screen.findByText(/^Reset failed: Network error/)).toBeVisible()
    expect(refresh).not.toHaveBeenCalled()
  })
})
