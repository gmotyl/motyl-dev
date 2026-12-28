"use client"

import { useId } from "react"
import {
  BarChart2,
  Bookmark,
  CheckCheck,
  Download,
  LogOut,
  Play,
  RotateCcw,
  Volume2,
  type LucideIcon,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { UnseenCountBadge } from "@/components/unseen-count-badge"
import { useInstallPrompt } from "@/hooks/use-install-prompt"
import { useUnseenCount } from "@/hooks/use-unseen-count"
import { menuGroups, roleOf } from "@/lib/shell/navigation"
import { signOut } from "next-auth/react"
import Link from "next/link"

/** Icons by navigation item id. */
const ICONS: Record<string, LucideIcon> = {
  "read-all-news": Play,
  bookmarks: Bookmark,
  "mark-all-read": CheckCheck,
  "pattern-stats": BarChart2,
  "reset-votes": RotateCcw,
  voice: Volume2,
}

interface UserMenuProps {
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
    isSuperAdmin?: boolean
  }
}

export function UserMenu({ user }: UserMenuProps) {
  const role = roleOf({ user })
  const unseenCount = useUnseenCount(role === "owner")
  const { canInstall, handleInstallClick } = useInstallPrompt()
  const labelId = useId()

  const initials = user.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "U"

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Account menu"
          className="relative h-10 w-10 rounded-full border-2 border-primary/20 hover:border-primary/40 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <Avatar className="h-full w-full">
            <AvatarImage src={user.image || ""} alt={user.name || ""} />
            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            {user.email && (
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {menuGroups(role).map((group) => (
          <DropdownMenuGroup key={group.id} aria-labelledby={`${labelId}-${group.id}`}>
            <DropdownMenuLabel
              id={`${labelId}-${group.id}`}
              className="text-xs font-medium text-muted-foreground"
            >
              {group.label}
            </DropdownMenuLabel>
            {group.items.map((item) => {
              const Icon = ICONS[item.id]
              return (
                <DropdownMenuItem key={item.id} asChild>
                  <Link href={item.href} className="cursor-pointer">
                    {Icon && <Icon aria-hidden="true" />}
                    <span>{item.label}</span>
                    {item.showsUnseenCount && (
                      <UnseenCountBadge
                        count={unseenCount}
                        className="ml-auto bg-primary/20 text-foreground"
                      />
                    )}
                  </Link>
                </DropdownMenuItem>
              )
            })}
            {group.id === "app" && canInstall && (
              <DropdownMenuItem className="cursor-pointer" onSelect={handleInstallClick}>
                <Download aria-hidden="true" />
                <span>Install app</span>
              </DropdownMenuItem>
            )}
          </DropdownMenuGroup>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer text-red-600 focus:text-red-600"
          onSelect={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut aria-hidden="true" />
          <span>Sign out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
