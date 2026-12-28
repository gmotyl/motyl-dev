import type { VoiceChoice } from '@/hooks/use-voice-setting'

/** The `<optgroup>`s of a voice select: one per language, in catalog order. */
export function VoiceOptions({ options }: { options: readonly VoiceChoice[] }) {
  const groups = new Map<string, VoiceChoice[]>()
  for (const option of options) {
    const group = groups.get(option.group)
    if (group) group.push(option)
    else groups.set(option.group, [option])
  }

  return [...groups].map(([label, voices]) => (
    <optgroup key={label} label={label}>
      {voices.map((voice) => (
        <option key={voice.id} value={voice.id}>
          {voice.label}
        </option>
      ))}
    </optgroup>
  ))
}
