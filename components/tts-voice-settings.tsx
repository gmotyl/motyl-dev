'use client'

import { useEffect, useId, useRef, useState } from 'react'

import { VoiceOptions } from '@/components/voice-options'
import { useEdgeVoice, useOmniVoice, type RelayStatus } from '@/hooks/use-voice-setting'
import { configureOmniVoice } from '@/lib/tts/client'
import { isOmniVoiceConfigured, writeOmniVoiceSettings } from '@/lib/tts/omnivoice'
import { MOTYL_ENGINES, setStoredTtsEngine } from '@/lib/tts/voices'

const SELECT_CLASS_NAME =
  'mt-3 min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm'

interface TtsVoiceSettingsProps {
  /** SuperAdmins get the two-engine card (OmniVoice + Edge fallback). */
  isSuperAdmin?: boolean
}

export function TtsVoiceSettings({ isSuperAdmin = false }: TtsVoiceSettingsProps) {
  return isSuperAdmin ? <EngineSettings /> : <EdgeVoiceSettings />
}

/** The card everyone else sees: Edge only. */
function EdgeVoiceSettings() {
  const { engine, voice, options, setVoice } = useEdgeVoice()

  return (
    <div className="rounded-lg bg-muted/30 p-4">
      <label htmlFor="tts-engine" className="font-medium">
        Engine
      </label>
      <select
        id="tts-engine"
        value={engine}
        onChange={(event) => setStoredTtsEngine(event.target.value)}
        className={SELECT_CLASS_NAME}
      >
        {MOTYL_ENGINES.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>

      <label htmlFor="tts-voice" className="mt-4 block font-medium">
        Reader voice
      </label>
      <p id="tts-voice-description" className="mt-1 text-sm text-muted-foreground">
        Choose the voice used for continuous news reading.
      </p>
      <select
        id="tts-voice"
        value={voice}
        onChange={(event) => setVoice(event.target.value)}
        aria-describedby="tts-voice-description"
        className={SELECT_CLASS_NAME}
      >
        <VoiceOptions options={options} />
      </select>
    </div>
  )
}

const CHIP_BASE_CLASS_NAME = 'rounded-full px-2 py-0.5 text-xs font-medium'
const CHIP_CLASS_NAMES: Record<RelayStatus, string> = {
  off: 'bg-muted text-muted-foreground',
  'not-configured': 'bg-muted text-muted-foreground',
  checking: 'bg-muted text-muted-foreground',
  reachable: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
  unreachable: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
}
const CHIP_LABELS: Record<RelayStatus, string> = {
  off: 'off',
  'not-configured': 'not configured',
  checking: 'checking…',
  reachable: 'reachable',
  unreachable: 'unreachable: Edge will read',
}

/**
 * The SuperAdmin card: row 1 OmniVoice (relay URL, status chip, voice from the
 * relay's catalog), row 2 Edge (its own voice under `tts-voice`), used whenever
 * OmniVoice is off, unconfigured or does not answer.
 */
function EngineSettings() {
  const ids = useId()
  const edge = useEdgeVoice()
  const omniVoice = useOmniVoice(true)
  const { settings, status, catalog } = omniVoice
  const { enabled, relayUrl } = settings
  // `relayUrl` is the committed (stored) URL; the draft is what is typed, null
  // when nothing is being edited.
  const [relayUrlDraft, setRelayUrlDraft] = useState<string | null>(null)

  // Set by a Relay URL edit: the next settled load for that URL reconfigures the client.
  const configureFor = useRef<string | null>(null)
  useEffect(() => {
    if (!relayUrl || configureFor.current !== relayUrl) return
    if (status !== 'reachable' && status !== 'unreachable') return
    configureFor.current = null
    // An empty catalog leaves OmniVoice unconfigured in the client.
    configureOmniVoice({ relayUrl, catalog: catalog ?? [] })
  }, [relayUrl, status, catalog])

  const handleToggle = () => {
    writeOmniVoiceSettings({ enabled: !enabled })
  }

  // The URL commits on blur or Enter, so typing does not probe per keystroke.
  const commitRelayUrl = () => {
    if (relayUrlDraft === null) return
    const next = writeOmniVoiceSettings({ relayUrl: relayUrlDraft })
    setRelayUrlDraft(null)
    if (next.relayUrl === relayUrl) return
    if (next.relayUrl && isOmniVoiceConfigured(next)) {
      configureFor.current = next.relayUrl
    } else {
      configureFor.current = null
      configureOmniVoice(null)
    }
  }

  const catalogReady = status === 'reachable'
  const edgeInUse = status !== 'reachable' && status !== 'checking'
  const titleId = `${ids}-title`
  const omniNameId = `${ids}-omni-name`
  const omniVoiceLabelId = `${ids}-omni-voice-label`
  const relayUrlId = `${ids}-relay-url`
  const edgeNameId = `${ids}-edge-name`
  const edgeVoiceLabelId = `${ids}-edge-voice-label`

  return (
    <section aria-labelledby={titleId} className="rounded-lg bg-muted/30 p-4">
      <div className="flex items-center justify-between gap-3">
        <h4 id={titleId} className="font-medium">
          Read-aloud engines
        </h4>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={handleToggle}
          className="flex min-h-11 items-center gap-2 text-sm"
        >
          <span
            aria-hidden="true"
            className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
              enabled ? 'bg-primary' : 'bg-input'
            }`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-background shadow transition-transform ${
                enabled ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </span>
          Use OmniVoice
        </button>
      </div>

      <div role="group" aria-labelledby={omniNameId} className="mt-4 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">1</span>
          <span id={omniNameId} className="font-medium">
            OmniVoice
          </span>
          <span className="text-sm text-muted-foreground">SPOCK · tailnet</span>
          <span className={`${CHIP_BASE_CLASS_NAME} ${CHIP_CLASS_NAMES[status]}`}>
            {CHIP_LABELS[status]}
          </span>
        </div>

        <label htmlFor={relayUrlId} className="mt-3 block text-sm font-medium">
          Relay URL
        </label>
        <input
          id={relayUrlId}
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          placeholder="https://spock.example.ts.net"
          value={relayUrlDraft ?? relayUrl ?? ''}
          onChange={(event) => setRelayUrlDraft(event.target.value)}
          onBlur={commitRelayUrl}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              commitRelayUrl()
            }
          }}
          className="mt-1 min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        />

        <span id={omniVoiceLabelId} className="mt-3 block text-sm font-medium">
          Voice
        </span>
        <select
          aria-labelledby={`${omniNameId} ${omniVoiceLabelId}`}
          value={omniVoice.voice ?? ''}
          onChange={(event) => writeOmniVoiceSettings({ voice: event.target.value })}
          disabled={!catalogReady}
          className={`${SELECT_CLASS_NAME} mt-1 disabled:opacity-60`}
        >
          {catalogReady ? (
            <VoiceOptions options={omniVoice.options} />
          ) : (
            <option value={omniVoice.voice ?? ''}>
              {omniVoice.voice ? `${omniVoice.voice} (saved; catalog unavailable)` : 'No voice saved'}
            </option>
          )}
        </select>
      </div>

      <div role="group" aria-labelledby={edgeNameId} className="mt-4 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">2</span>
          <span id={edgeNameId} className="font-medium">
            Edge
          </span>
          <span className="text-sm text-muted-foreground">fallback</span>
          {edgeInUse && (
            <span className={`${CHIP_BASE_CLASS_NAME} bg-muted text-muted-foreground`}>
              in use
            </span>
          )}
        </div>

        <span id={edgeVoiceLabelId} className="mt-3 block text-sm font-medium">
          Voice
        </span>
        <select
          aria-labelledby={`${edgeNameId} ${edgeVoiceLabelId}`}
          value={edge.voice}
          onChange={(event) => edge.setVoice(event.target.value)}
          className={`${SELECT_CLASS_NAME} mt-1`}
        >
          <VoiceOptions options={edge.options} />
        </select>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Voices are listed live from SPOCK. When SPOCK does not answer at Play, or fails
        mid-session, the rest of the session reads with Edge.
      </p>
      {status === 'unreachable' && (
        <p className="mt-2 text-sm text-muted-foreground">
          Is this phone on the tailnet and is SPOCK awake? The saved OmniVoice voice stays
          selected and is used again once SPOCK answers.
        </p>
      )}
      <p className="mt-2 text-xs text-muted-foreground">Visible to SuperAdmin only.</p>
    </section>
  )
}

export default TtsVoiceSettings
