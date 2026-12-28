"use client"

import { useSession } from "next-auth/react"
import { BookOpen, Home, Mail, Newspaper, Play, User, type LucideIcon } from "lucide-react"
import { useBottomNav } from "@/hooks/use-bottom-nav"
import { useUnseenCount } from "@/hooks/use-unseen-count"
import { bottomTabs, roleOf } from "@/lib/shell/navigation"
import { BottomNavItem } from "./bottom-nav-item"

/** Icons by navigation item id. */
const ICONS: Record<string, LucideIcon> = {
  home: Home,
  newsletter: Mail,
  news: Newspaper,
  "read-all-news": Play,
  blog: BookOpen,
  me: User,
}

export function BottomNav() {
  const { data: session } = useSession()
  // While the session loads this is the visitor's bar, like the header.
  const role = roleOf(session)
  const tabs = bottomTabs(role)
  const unseenCount = useUnseenCount(role === "owner")
  const { activeIndex, isTabActive } = useBottomNav(tabs)
  const tabCount = tabs.length

  return (
    // Safe-area padding is a class, not an inline style: React's hydration check
    // compares the server-rendered `style` attribute byte-for-byte against its own
    // client serialization, so an inline declaration is one more string that has
    // to survive the round trip untouched. The `0px` fallback keeps the
    // declaration valid where env() is unsupported, as in app/globals.css.
    // Shown below lg, where the header hides its links. Page, footer and reader
    // bar clearance for it (app/globals.css and `lg:` classes) ends there too.
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex lg:hidden h-16 border-t border-border/40 backdrop-blur-sm bg-background/80 pb-[env(safe-area-inset-bottom,0px)]">
      {/* Sliding indicator — single element that moves between tabs */}
      {activeIndex >= 0 && (
        <div
          className="absolute top-0 h-0.5 w-8 rounded-full bg-primary pointer-events-none"
          style={{
            left: `calc(${(activeIndex / tabCount) * 100 + 100 / tabCount / 2}% - 16px)`,
            transition: "left 280ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      )}
      {tabs.map((tab) => (
        <BottomNavItem
          key={tab.id}
          href={tab.href}
          icon={ICONS[tab.id]}
          label={tab.label}
          isActive={isTabActive(tab)}
          primary={tab.tone === "primary"}
          count={tab.showsUnseenCount ? unseenCount : null}
        />
      ))}
    </nav>
  )
}
