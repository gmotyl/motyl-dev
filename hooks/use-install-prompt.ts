"use client"

import { useSyncExternalStore } from "react"

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
}

/**
 * The browser offers installation once per page load, often before the control
 * that shows it exists (the avatar menu mounts only when the session is known).
 * The offer is therefore kept at module level and shared by every consumer.
 */
let offer: BeforeInstallPromptEvent | null = null
const listeners = new Set<() => void>()

function setOffer(next: BeforeInstallPromptEvent | null) {
  offer = next
  for (const listener of listeners) listener()
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault()
    setOffer(event as BeforeInstallPromptEvent)
  })
  // Also fires for an install from the browser's own menu, which leaves the offer unused.
  window.addEventListener("appinstalled", () => setOffer(null))
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

async function handleInstallClick() {
  const current = offer
  // An offer can be used once, whatever the answer.
  setOffer(null)
  await current?.prompt()
}

export function useInstallPrompt() {
  const canInstall = useSyncExternalStore(
    subscribe,
    () => offer !== null,
    () => false
  )
  return { canInstall, handleInstallClick }
}
