import { cn } from '@/lib/utils'

interface UnseenCountBadgeProps {
  count: number | null
  className?: string
}

/**
 * The unread number on a Read entry; nothing at zero or while unknown.
 * Assistive technology gets a phrase (", 12 unread") instead of a bare number
 * run into the entry's label. The pill grows with the number, never wraps.
 */
export function UnseenCountBadge({ count, className }: UnseenCountBadgeProps) {
  if (!count) return null

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex h-5 min-w-5 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-1.5 text-xs font-semibold tabular-nums',
          className
        )}
      >
        {count}
      </span>
      <span className="sr-only">{`, ${count} unread`}</span>
    </>
  )
}
