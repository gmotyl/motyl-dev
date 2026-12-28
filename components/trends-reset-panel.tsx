"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type ResetState = "idle" | "loading" | "success" | "error"

interface TrendsResetPanelProps {
  /**
   * The server's current week ("2026-w52"), the one the reset API archives.
   * The browser's clock may be in another week around Monday midnight.
   */
  week: string
}

export function TrendsResetPanel({ week }: TrendsResetPanelProps) {
  const router = useRouter()
  const [state, setState] = useState<ResetState>("idle")
  const [errorMessage, setErrorMessage] = useState<string>("")
  /** From the API: a page left open past midnight may archive a later week. */
  const [archivedWeek, setArchivedWeek] = useState(week)

  async function handleReset() {
    setState("loading")
    setErrorMessage("")

    try {
      const response = await fetch("/api/trends/reset", { method: "POST" })
      const data = await response.json()

      if (!response.ok) {
        setErrorMessage(data.error ?? "Unexpected error")
        setState("error")
        return
      }

      setArchivedWeek(data.archived?.week ?? week)
      setState("success")
      // The vote list on the page is server-rendered and still holds the deleted votes.
      router.refresh()
    } catch {
      setErrorMessage("Network error — could not reach server")
      setState("error")
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm tabular-nums text-muted-foreground">
          {`Week ${week.toUpperCase()}`}
        </span>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="destructive"
              size="sm"
              className="gap-2"
              disabled={state === "loading" || state === "success"}
            >
              <RotateCcw className="h-4 w-4" />
              {state === "loading" ? "Resetting…" : "Reset weekly votes"}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset weekly votes?</AlertDialogTitle>
              <AlertDialogDescription>
                This will archive current week{" "}
                <span className="font-mono font-medium">{week}</span> votes
                and reset the counter. Archived votes remain accessible in the
                trends archive. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleReset}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Yes, reset votes
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {state === "success" && (
        <p className="text-sm text-green-600 dark:text-green-400 bg-green-500/10 rounded px-3 py-2">
          Weekly votes for <span className="font-mono">{archivedWeek}</span> were
          archived and reset successfully.
        </p>
      )}

      {state === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400 bg-red-500/10 rounded px-3 py-2">
          Reset failed: {errorMessage}
        </p>
      )}
    </div>
  )
}
