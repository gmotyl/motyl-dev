import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth/auth'
import { getContentPageData } from '@/lib/content/articles'
import { getUserViewedArticles } from '@/lib/engagement/article-views'

export const dynamic = 'force-dynamic'

const NO_STORE = { headers: { 'Cache-Control': 'no-store' } }

/** Unseen news total for the owner; the same lookup the Read all news page reports. */
export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.isSuperAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403, ...NO_STORE })
    }

    // Without the seen list every item would count as unseen, so a failure must surface.
    const viewedSlugs = await getUserViewedArticles({ throwOnError: true })
    const { totalItems } = await getContentPageData({
      // Only the total is read, so keep the page slice minimal.
      limit: 1,
      filters: { showUnseen: true },
      visitedSlugs: new Set(viewedSlugs),
      contentType: 'news',
    })

    return NextResponse.json({ count: totalItems }, NO_STORE)
  } catch (error) {
    console.error('Failed to count unseen news:', error)
    return NextResponse.json({ error: 'Failed to count unseen news' }, { status: 500, ...NO_STORE })
  }
}
