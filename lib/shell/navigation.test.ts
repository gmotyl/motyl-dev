import { describe, expect, it } from 'vitest'
import {
  bottomTabs,
  headerAction,
  headerLinks,
  meSections,
  menuGroups,
  roleOf,
  type NavGroup,
  type NavItem,
  type ViewerRole,
} from './navigation'

const ROLES: ViewerRole[] = ['visitor', 'reader', 'owner']

const labels = (items: NavItem[]) => items.map((item) => item.label)
const outline = (groups: NavGroup[]) =>
  groups.map((group) => ({ label: group.label, items: labels(group.items) }))

/** Every item of every surface, tagged with the surface it came from. */
function allItems(role: ViewerRole): { surface: string; item: NavItem }[] {
  const action = headerAction(role)
  const surfaces: Record<string, NavItem[]> = {
    headerLinks: headerLinks(role),
    headerAction: action ? [action] : [],
    menuGroups: menuGroups(role).flatMap((group) => group.items),
    bottomTabs: bottomTabs(role),
    meSections: meSections(role).flatMap((group) => group.items),
  }
  return Object.entries(surfaces).flatMap(([surface, items]) =>
    items.map((item) => ({ surface, item }))
  )
}

/** Matches on whole path segments, so /newsletter does not count as /news. */
function isOwnerDestination(href: string): boolean {
  const { pathname } = new URL(href, 'https://example.com')
  return ['/news', '/trending', '/read-all-news', '/visit-all', '/admin'].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )
}

describe('navigation', () => {
  it('roleOf maps no session, a plain session and a SuperAdmin session to visitor, reader and owner', () => {
    expect(roleOf(null)).toBe('visitor')
    expect(roleOf(undefined)).toBe('visitor')
    expect(roleOf({ user: {} })).toBe('reader')
    expect(roleOf({ user: { isSuperAdmin: false } })).toBe('reader')
    expect(roleOf({ user: { isSuperAdmin: true } })).toBe('owner')
  })

  it('header links per role', () => {
    expect(headerLinks('owner').map(({ label, href }) => [label, href])).toEqual([
      ['Newsletter', '/newsletter'],
      ['Blog', '/articles'],
      ['News', '/news?unseen=true'],
      ['Trending', '/trending'],
    ])
    for (const role of ['visitor', 'reader'] as const) {
      expect(headerLinks(role).map(({ label, href }) => [label, href])).toEqual([
        ['Newsletter', '/newsletter'],
        ['Blog', '/articles'],
        ['About', '/about'],
      ])
    }
  })

  it('only the owner gets the Read all news header action', () => {
    expect(headerAction('owner')).toMatchObject({
      label: 'Read all news',
      href: '/read-all-news',
      showsUnseenCount: true,
      tone: 'primary',
    })
    expect(headerAction('reader')).toBeNull()
    expect(headerAction('visitor')).toBeNull()
  })

  it('owner menu groups are Reading, Admin, App in order with exact labels', () => {
    const groups = menuGroups('owner')
    expect(groups.map((group) => group.id)).toEqual(['reading', 'admin', 'app'])
    expect(outline(groups)).toEqual([
      { label: 'Reading', items: ['Read all news', 'Bookmarks', 'Mark everything as read'] },
      { label: 'Admin', items: ['Pattern stats', 'Reset weekly votes'] },
      { label: 'App', items: ['Voice'] },
    ])
    const items = groups.flatMap((group) => group.items)
    expect(items.map((item) => item.href)).toEqual([
      '/read-all-news',
      '/bookmarks',
      '/visit-all',
      '/admin/stats',
      '/trending',
      '/me#voice',
    ])
    expect(labels(items.filter((item) => item.showsUnseenCount))).toEqual(['Read all news'])
  })

  it('reader menu has Bookmarks and Voice and no Admin group', () => {
    expect(outline(menuGroups('reader'))).toEqual([
      { label: 'Reading', items: ['Bookmarks'] },
      { label: 'App', items: ['Voice'] },
    ])
    expect(menuGroups('visitor')).toEqual([])
  })

  it('bottom tabs per role, with Read in the centre for the owner', () => {
    const owner = bottomTabs('owner')
    expect(owner.map(({ label, href }) => [label, href])).toEqual([
      ['Home', '/'],
      ['News', '/news?unseen=true'],
      ['Read', '/read-all-news'],
      ['Blog', '/articles'],
      ['Me', '/me'],
    ])
    expect(owner[2]).toMatchObject({ showsUnseenCount: true, tone: 'primary' })
    for (const role of ['visitor', 'reader'] as const) {
      expect(bottomTabs(role).map(({ label, href }) => [label, href])).toEqual([
        ['Home', '/'],
        ['Newsletter', '/newsletter'],
        ['Blog', '/articles'],
        ['Me', '/me'],
      ])
    }
  })

  it('the Site group is the header links missing from the bottom bar', () => {
    for (const role of ROLES) {
      const sections = meSections(role)
      expect(sections.slice(0, -1)).toEqual(menuGroups(role))

      const tabHrefs = bottomTabs(role).map((tab) => tab.href)
      const site = sections[sections.length - 1]
      expect(site).toMatchObject({ id: 'site', label: 'Site' })
      expect(site.items).toEqual(headerLinks(role).filter((link) => !tabHrefs.includes(link.href)))
    }
    expect(labels(meSections('owner').at(-1)!.items)).toEqual(['Newsletter', 'Trending'])
    expect(labels(meSections('reader').at(-1)!.items)).toEqual(['About'])
    expect(labels(meSections('visitor').at(-1)!.items)).toEqual(['About'])
  })

  it('owner-only destinations never appear for visitor or reader on any surface', () => {
    for (const role of ['visitor', 'reader'] as const) {
      expect(allItems(role).filter(({ item }) => isOwnerDestination(item.href))).toEqual([])
    }
    // Guards the matcher itself: the owner does get them, on every surface.
    const ownerSurfaces = allItems('owner')
      .filter(({ item }) => isOwnerDestination(item.href))
      .map(({ surface }) => surface)
    expect(new Set(ownerSurfaces)).toEqual(
      new Set(['headerLinks', 'headerAction', 'menuGroups', 'bottomTabs', 'meSections'])
    )
  })

  it('Install app is left to the components for every role', () => {
    for (const role of ROLES) {
      expect(allItems(role).filter(({ item }) => /install/i.test(item.label))).toEqual([])
    }
  })

  it('item ids are unique within each surface', () => {
    for (const role of ROLES) {
      for (const items of [
        headerLinks(role),
        bottomTabs(role),
        meSections(role).flatMap((group) => group.items),
      ]) {
        const ids = items.map((item) => item.id)
        expect(new Set(ids).size).toBe(ids.length)
      }
    }
  })
})
