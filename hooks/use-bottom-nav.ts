"use client"

import { usePathname } from "next/navigation"
import type { NavItem } from "@/lib/shell/navigation"

export function useBottomNav(tabs: NavItem[]) {
  const pathname = usePathname()

  const isTabActive = (tab: NavItem): boolean => {
    // The primary tab is an action entry, not a section the indicator rests on.
    if (tab.tone === "primary") return false
    const path = tab.href.split(/[?#]/)[0]
    // Whole segments only: /news must not match /newsletter, nor "/" everything.
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return { activeIndex: tabs.findIndex(isTabActive), isTabActive }
}
