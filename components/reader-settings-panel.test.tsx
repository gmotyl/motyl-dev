import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  ReaderSettingsPanel,
  type ReaderSettingsPanelProps,
} from '@/components/reader-settings-panel'
import { useVoiceSetting } from '@/hooks/use-voice-setting'

vi.mock('@/hooks/use-voice-setting', () => ({ useVoiceSetting: vi.fn() }))

const OPTIONS = [
  { id: 'pl-1', label: 'Marek', group: 'Polish' },
  { id: 'pl-2', label: 'Zofia', group: 'Polish' },
  { id: 'en-1', label: 'William', group: 'English' },
]
const setVoice = vi.fn()

function renderPanel(props: Partial<ReaderSettingsPanelProps> = {}) {
  const all: ReaderSettingsPanelProps = {
    id: 'reader-settings',
    rate: 1.2,
    onRateChange: vi.fn(),
    isPlaying: false,
    isSuperAdmin: true,
    onClose: vi.fn(),
    ...props,
  }
  return { ...render(<ReaderSettingsPanel {...all} />), props: all }
}

const speedButtons = () =>
  within(screen.getByRole('group', { name: 'Speed' })).getAllByRole('button')
const voiceSelect = () => screen.getByRole('combobox', { name: 'Voice' })

describe('ReaderSettingsPanel', () => {
  beforeEach(() => {
    setVoice.mockReset()
    vi.mocked(useVoiceSetting)
      .mockReset()
      .mockReturnValue({ loaded: true, voice: 'pl-2', options: OPTIONS, setVoice })
  })

  it('shows five speeds with the current one pressed', () => {
    const { container } = renderPanel()

    expect(container.querySelector('#reader-settings')).toBeInTheDocument()
    expect(speedButtons().map((button) => button.textContent)).toEqual([
      '0.8×',
      '1×',
      '1.2×',
      '1.5×',
      '2×',
    ])
    expect(speedButtons().map((button) => button.getAttribute('aria-pressed'))).toEqual([
      'false',
      'false',
      'true',
      'false',
      'false',
    ])
    // One row of five, each a full-height touch target.
    expect(screen.getByRole('group', { name: 'Speed' })).toHaveClass('grid-cols-5')
    for (const button of speedButtons()) expect(button).toHaveClass('min-h-11')
  })

  it('choosing a speed reports it and keeps the panel open', async () => {
    const user = userEvent.setup()
    const { props } = renderPanel()

    await user.click(screen.getByRole('button', { name: '1.5×' }))

    expect(props.onRateChange).toHaveBeenCalledExactlyOnceWith(1.5)
    expect(props.onClose).not.toHaveBeenCalled()
    expect(screen.getByRole('group', { name: 'Speed' })).toBeInTheDocument()
  })

  it('shows the current voice and its choices', () => {
    renderPanel()

    expect(useVoiceSetting).toHaveBeenCalledWith(true)
    expect(voiceSelect()).toHaveValue('pl-2')
    const groups = within(voiceSelect()).getAllByRole('group')
    expect(
      groups.map((group) => [
        group.getAttribute('label'),
        within(group)
          .getAllByRole('option')
          .map((option) => option.textContent),
      ])
    ).toEqual([
      ['Polish', ['Marek', 'Zofia']],
      ['English', ['William']],
    ])
  })

  it('takes the choices for the role of the viewer', () => {
    renderPanel({ isSuperAdmin: false })
    expect(useVoiceSetting).toHaveBeenCalledWith(false)
  })

  it('choosing a voice stores it', async () => {
    const user = userEvent.setup()
    renderPanel()

    await user.selectOptions(voiceSelect(), 'en-1')
    expect(setVoice).toHaveBeenCalledExactlyOnceWith('en-1')
  })

  it('says the voice applies from the next Play only while playing', () => {
    const { rerender, props } = renderPanel({ isPlaying: true })
    expect(screen.getByText('Applies from the next Play')).toBeInTheDocument()
    expect(voiceSelect()).toHaveAccessibleDescription('Applies from the next Play')

    rerender(<ReaderSettingsPanel {...props} isPlaying={false} />)
    expect(screen.queryByText('Applies from the next Play')).not.toBeInTheDocument()
  })

  it('links to all voice settings', () => {
    renderPanel()
    expect(screen.getByRole('link', { name: 'All voice settings' })).toHaveAttribute(
      'href',
      '/me#voice'
    )
  })

  it('Escape asks to close', async () => {
    const user = userEvent.setup()
    const { props } = renderPanel()

    await user.keyboard('{Escape}')
    expect(props.onClose).not.toHaveBeenCalled()

    screen.getByRole('button', { name: '1.2×' }).focus()
    await user.keyboard('{Escape}')
    expect(props.onClose).toHaveBeenCalledTimes(1)
  })

  it('leaves focus free to move out of the panel', async () => {
    const user = userEvent.setup()
    renderPanel()
    screen.getByRole('link', { name: 'All voice settings' }).focus()
    await user.tab()
    expect(document.body).toHaveFocus()
  })
})
