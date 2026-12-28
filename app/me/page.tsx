"use client"

import { useEffect, useId, useRef } from "react"
import { useSession, signOut, signIn } from "next-auth/react"
import Link from "next/link"
import {
  BarChart2,
  Bookmark,
  CheckCheck,
  ChevronRight,
  Download,
  Github,
  Info,
  LogOut,
  Mail,
  Play,
  RotateCcw,
  TrendingUp,
  User,
  type LucideIcon,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"
import TtsVoiceSettings from "@/components/tts-voice-settings"
import { UnseenCountBadge } from "@/components/unseen-count-badge"
import { useInstallPrompt } from "@/hooks/use-install-prompt"
import { useUnseenCount } from "@/hooks/use-unseen-count"
import { meSections, roleOf, type NavGroup, type ViewerRole } from "@/lib/shell/navigation"

/** Icons by navigation item id. */
const ICONS: Record<string, LucideIcon> = {
  "read-all-news": Play,
  bookmarks: Bookmark,
  "mark-all-read": CheckCheck,
  "pattern-stats": BarChart2,
  "reset-votes": RotateCcw,
  newsletter: Mail,
  trending: TrendingUp,
  about: Info,
}

/** Second lines by navigation item id; only this page has room for them. */
const DESCRIPTIONS: Record<string, string> = {
  "read-all-news": "Browse through unvisited news articles",
  bookmarks: "Saved external links from articles",
  "mark-all-read": "Mark every article as read",
  "pattern-stats": "Newsletter pattern processing statistics",
  "reset-votes": "Runs on the Trending page",
}

/**
 * The definition's sections, with an App group whenever the app is installable:
 * a visitor has none of their own, yet can install too.
 */
function sectionsFor(role: ViewerRole, canInstall: boolean): NavGroup[] {
  const sections = meSections(role)
  if (!canInstall || sections.some((group) => group.id === "app")) return sections
  const site = sections.findIndex((group) => group.id === "site")
  return [
    ...sections.slice(0, site),
    { id: "app", label: "App", items: [] },
    ...sections.slice(site),
  ]
}

interface MenuLinkProps {
  href: string
  icon?: LucideIcon
  label: string
  description?: string
  count?: number | null
}

function MenuLink({ href, icon: Icon, label, description, count = null }: MenuLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
          {Icon && <Icon aria-hidden="true" className="h-5 w-5 text-primary" />}
        </div>
        <div>
          <span className="font-medium">{label}</span>
          <UnseenCountBadge count={count} className="ml-2 bg-primary/20 text-foreground" />
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </Link>
  )
}

interface MenuButtonProps {
  icon: React.ElementType
  label: string
  description?: string
  onClick: () => void
}

function MenuButton({ icon: Icon, label, description, onClick }: MenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors text-left"
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <span className="font-medium">{label}</span>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground" />
    </button>
  )
}

/**
 * The Voice entry on this page is the settings card itself, under the anchor the
 * menu links to. It mounts only once the session is known, after the browser has
 * already looked for the hash on a fresh load, so it scrolls itself into view.
 */
function VoiceSettings({ isSuperAdmin }: { isSuperAdmin: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.location.hash === "#voice") ref.current?.scrollIntoView()
  }, [])

  return (
    // The margin clears the sticky h-16 header.
    <div id="voice" ref={ref} className="scroll-mt-20">
      <TtsVoiceSettings isSuperAdmin={isSuperAdmin} />
    </div>
  )
}

export default function MePage() {
  const { data: session, status } = useSession()
  const { canInstall, handleInstallClick } = useInstallPrompt()
  const role = roleOf(session)
  const unseenCount = useUnseenCount(role === "owner")
  const labelId = useId()
  // Nothing until the role is known: a visitor's groups would flash for the owner.
  const sections = status === "loading" ? [] : sectionsFor(role, canInstall)

  const initials = session?.user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "U"

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 container py-8 px-4 max-w-lg mx-auto">
        {/* User Profile Section */}
        <section className="mb-8">
          {status === "loading" ? (
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
              <div className="h-16 w-16 rounded-full bg-muted animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-32 bg-muted animate-pulse rounded" />
                <div className="h-4 w-48 bg-muted animate-pulse rounded" />
              </div>
            </div>
          ) : session ? (
            <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
              <Avatar className="h-16 w-16 border-2 border-primary/20">
                <AvatarImage
                  src={session.user?.image || ""}
                  alt={session.user?.name || ""}
                />
                <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xl">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-bold text-lg">{session.user?.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {session.user?.email}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center p-6 rounded-lg bg-muted/30">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted mx-auto mb-4">
                <User className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="font-bold text-lg mb-2">Welcome</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Sign in to access bookmarks and personalized features
              </p>
              <Button
                onClick={() => signIn("github")}
                className="w-full gap-2"
              >
                <Github className="h-4 w-4" />
                Sign in with GitHub
              </Button>
            </div>
          )}
        </section>

        {sections.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`${labelId}-${group.id}`}
            className="space-y-3 mb-8"
          >
            <h3
              id={`${labelId}-${group.id}`}
              className="text-sm font-medium text-muted-foreground uppercase tracking-wider px-1"
            >
              {group.label}
            </h3>
            <div className="space-y-2">
              {group.items.map((item) =>
                item.id === "voice" ? (
                  <VoiceSettings key={item.id} isSuperAdmin={role === "owner"} />
                ) : (
                  <MenuLink
                    key={item.id}
                    href={item.href}
                    icon={ICONS[item.id]}
                    label={item.label}
                    description={DESCRIPTIONS[item.id]}
                    count={item.showsUnseenCount ? unseenCount : null}
                  />
                )
              )}
              {group.id === "app" && canInstall && (
                <MenuButton
                  icon={Download}
                  label="Install app"
                  description="Add to your home screen"
                  onClick={handleInstallClick}
                />
              )}
            </div>
          </section>
        ))}

        {/* Sign Out */}
        {session && (
          <section className="mt-8 pt-6 border-t border-border/40">
            <Button
              variant="outline"
              className="w-full gap-2 text-red-500 hover:text-red-600 hover:bg-red-500/10"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
