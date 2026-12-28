/**
 * The one definition of every navigation surface, by viewer role.
 *
 * Plain data, free of React: components render these items and map icons by
 * `id`. The role only chooses what to show, it is not an access check; the
 * server guards on each route stay the gate.
 */

export type ViewerRole = 'visitor' | 'reader' | 'owner'

export type NavItem = {
  /** Stable key; components map icons by id. */
  id: string
  label: string
  href: string
  showsUnseenCount?: boolean
  tone?: 'primary' | 'danger'
}

export type NavGroup = {
  id: 'reading' | 'admin' | 'app' | 'site'
  label: string
  items: NavItem[]
}

const HOME: NavItem = { id: 'home', label: 'Home', href: '/' }
const NEWSLETTER: NavItem = { id: 'newsletter', label: 'Newsletter', href: '/newsletter' }
const BLOG: NavItem = { id: 'blog', label: 'Blog', href: '/articles' }
const NEWS: NavItem = { id: 'news', label: 'News', href: '/news?unseen=true' }
const TRENDING: NavItem = { id: 'trending', label: 'Trending', href: '/trending' }
const ABOUT: NavItem = { id: 'about', label: 'About', href: '/about' }
const ME: NavItem = { id: 'me', label: 'Me', href: '/me' }

const READ_ALL_NEWS: NavItem = {
  id: 'read-all-news',
  label: 'Read all news',
  href: '/read-all-news',
  showsUnseenCount: true,
}
const BOOKMARKS: NavItem = { id: 'bookmarks', label: 'Bookmarks', href: '/bookmarks' }
const MARK_ALL_READ: NavItem = {
  id: 'mark-all-read',
  label: 'Mark everything as read',
  href: '/visit-all',
}
const PATTERN_STATS: NavItem = { id: 'pattern-stats', label: 'Pattern stats', href: '/admin/stats' }
// A link to where the votes are visible; the reset itself runs on that page.
const RESET_VOTES: NavItem = { id: 'reset-votes', label: 'Reset weekly votes', href: '/trending' }
const VOICE: NavItem = { id: 'voice', label: 'Voice', href: '/me#voice' }

export function roleOf(
  session: { user?: { isSuperAdmin?: boolean } } | null | undefined
): ViewerRole {
  if (!session) return 'visitor'
  return session.user?.isSuperAdmin ? 'owner' : 'reader'
}

export function headerLinks(role: ViewerRole): NavItem[] {
  return role === 'owner' ? [NEWSLETTER, BLOG, NEWS, TRENDING] : [NEWSLETTER, BLOG, ABOUT]
}

export function headerAction(role: ViewerRole): NavItem | null {
  return role === 'owner' ? { ...READ_ALL_NEWS, tone: 'primary' } : null
}

/** Install app is not listed: the components add it when the app is installable. */
export function menuGroups(role: ViewerRole): NavGroup[] {
  switch (role) {
    case 'visitor':
      return []
    case 'reader':
      return [
        { id: 'reading', label: 'Reading', items: [BOOKMARKS] },
        { id: 'app', label: 'App', items: [VOICE] },
      ]
    case 'owner':
      return [
        { id: 'reading', label: 'Reading', items: [READ_ALL_NEWS, BOOKMARKS, MARK_ALL_READ] },
        { id: 'admin', label: 'Admin', items: [PATTERN_STATS, RESET_VOTES] },
        { id: 'app', label: 'App', items: [VOICE] },
      ]
  }
}

export function bottomTabs(role: ViewerRole): NavItem[] {
  return role === 'owner'
    ? [HOME, NEWS, { ...READ_ALL_NEWS, label: 'Read', tone: 'primary' }, BLOG, ME]
    : [HOME, NEWSLETTER, BLOG, ME]
}

/**
 * The menu's groups plus the header links the bottom bar does not carry.
 * Derived, so no header destination can be stranded where the header hides its links.
 */
export function meSections(role: ViewerRole): NavGroup[] {
  const tabHrefs = new Set(bottomTabs(role).map((tab) => tab.href))
  const items = headerLinks(role).filter((link) => !tabHrefs.has(link.href))
  return [...menuGroups(role), { id: 'site', label: 'Site', items }]
}
