"use client"

import Link from "next/link"
import { type LucideIcon } from "lucide-react"
import { UnseenCountBadge } from "@/components/unseen-count-badge"
import { cn } from "@/lib/utils"

interface BottomNavItemProps {
  href: string
  icon: LucideIcon
  label: string
  isActive: boolean
  /** The raised, filled centre tab. */
  primary?: boolean
  /** Unread number shown on a primary tab; nothing at zero or while unknown. */
  count?: number | null
}

export function BottomNavItem({
  href,
  icon: Icon,
  label,
  isActive,
  primary = false,
  count = null,
}: BottomNavItemProps) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        // Reversed so the label comes first in the DOM: the tab is then read
        // "Read, 12 unread" although the count sits on the icon above the label.
        "flex-1 flex flex-col-reverse items-center justify-center py-2 px-1 relative",
        "transition-colors duration-200",
        isActive
          ? "text-primary"
          : primary
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
      )}
    >
      <span
        className={cn("text-xs mt-1", isActive ? "font-medium" : "font-normal")}
      >
        {label}
      </span>
      {primary ? (
        // 48px circle pulled up by 24px: it takes the height of a plain icon,
        // so the label lines up with the other tabs.
        <span
          data-raised
          className="relative -mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white ring-4 ring-background"
        >
          <Icon className="h-5 w-5 fill-current" aria-hidden="true" />
          {/* Anchored on the left, so a longer number grows away from the icon. */}
          <UnseenCountBadge
            count={count}
            className="absolute -top-1.5 left-8 border border-primary bg-primary-foreground text-foreground"
          />
        </span>
      ) : (
        <Icon className="h-6 w-6" aria-hidden="true" />
      )}
    </Link>
  )
}
