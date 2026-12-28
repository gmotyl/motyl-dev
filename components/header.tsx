'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Coffee, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSession } from 'next-auth/react'
import { UserMenu } from '@/components/user-menu'
import { SignInButton } from '@/components/sign-in-button'
import { DevSignInButton } from '@/components/dev-sign-in-button'
import { UnseenCountBadge } from '@/components/unseen-count-badge'
import { useUnseenCount } from '@/hooks/use-unseen-count'
import { cn } from '@/lib/utils'
import { headerAction, headerLinks, roleOf } from '@/lib/shell/navigation'

const SUPPORT_URL = 'https://www.buymeacoffee.com/motyl.dev'

export default function Header() {
  const { data: session, status } = useSession()
  // While the session loads this is the visitor's header: public links only.
  const role = roleOf(session)
  const action = headerAction(role)
  const unseenCount = useUnseenCount(role === 'owner')
  const pathname = usePathname()

  const isActive = (href: string) => {
    const path = href.split(/[?#]/)[0]
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 lg:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
        >
          <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
            motyl.dev
          </span>
        </Link>

        {/* Links from lg; the bottom bar and /me carry navigation below it */}
        <nav
          className="ml-8 hidden lg:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {headerLinks(role).map(({ id, label, href }) => (
            <Link
              key={id}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                isActive(href)
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-2">
          {action && (
            <Button asChild size="sm" className="hidden lg:inline-flex">
              <Link href={action.href}>
                <Play className="fill-current" aria-hidden="true" />
                <span>{action.label}</span>
                {action.showsUnseenCount && (
                  <UnseenCountBadge
                    count={unseenCount}
                    className="bg-primary-foreground text-foreground"
                  />
                )}
              </Link>
            </Button>
          )}

          {/* Support CTA */}
          {role !== 'owner' && (
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-white transition-all hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              style={{
                background: 'linear-gradient(135deg, #BD5FFF 0%, #9d3dff 100%)',
                boxShadow: '0 2px 10px rgba(189, 95, 255, 0.35)',
              }}
              aria-label="Support on Buy Me a Coffee"
            >
              <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Support</span>
            </a>
          )}

          {/* Auth from lg; below it /me signs in and out */}
          <div className="hidden lg:flex items-center gap-2">
            {session ? (
              <UserMenu user={session.user} />
            ) : status === 'loading' ? (
              <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
            ) : (
              <>
                <DevSignInButton />
                <SignInButton />
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
