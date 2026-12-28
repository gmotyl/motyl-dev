'use client'

import { useCallback, useMemo } from 'react'
import { useSession } from 'next-auth/react'
import { ArticleSectionToggle } from '@/components/article-section-toggle'
import { ReaderControlBar } from '@/components/reader-control-bar'
import { MarkdownContent } from '@/components/markdown-content'
import { MarkdownWithCTA } from '@/components/markdown-with-cta'
import { ShareAIButton } from '@/components/share-ai-button'
import { TTSPlayer } from '@/components/tts-player'
import { useContinuousReader } from '@/hooks/use-continuous-reader'
import { filterHiddenSections } from '@/lib/content/section-filter'
import { ItemType } from '@/lib/content/types'
import { getContentCategory } from '@/lib/content/og'
import { prepareSpeechSections, stripMarkdown, type SpeechSection } from '@/lib/tts/speech'
import { headingToId } from '@/lib/content/heading-slug'
import { scrollHeadingIntoView } from '@/lib/reader/scroll-heading'
import { firstExternalLink } from '@/lib/reader/section-link'
import type { ReaderVoteStripProps } from '@/components/reader-vote-strip'
import { detectLanguageFromHashtags } from '@/lib/tts/voice-map'
import { useSectionVisibility } from '@/hooks/use-section-visibility'

interface ArticleWrapperProps {
  article: {
    slug: string
    content: string
    title: string
    itemType: ItemType
    hashtags?: string[]
    sourcePattern?: string
  }
  translatePrompt: string
}

export function ArticleWrapper({ article, translatePrompt }: ArticleWrapperProps) {
  const { data: session } = useSession()
  const isNews = article.itemType === ItemType.News
  const { hiddenSections, toggleSection, isHydrated } = useSectionVisibility()

  const filteredContent = useMemo(() => {
    return isNews ? filterHiddenSections(article.content, hiddenSections) : article.content
  }, [article.content, hiddenSections, isNews])

  const voice = detectLanguageFromHashtags(article.hashtags)

  const speechSections = useMemo(
    () => isNews
      ? prepareSpeechSections([{ slug: article.slug, title: article.title, content: filteredContent }])
      : [],
    [article.slug, article.title, filteredContent, isNews]
  )

  const scrollToSection = useCallback((section: SpeechSection, index: number) => {
    const title = stripMarkdown(section.title)
    const occurrence = speechSections
      .slice(0, index)
      .filter((candidate) => stripMarkdown(candidate.title) === title).length
    const headings = Array.from(document.querySelectorAll<HTMLElement>('.prose h2'))
    // First occurrence carries the plain rehype-slug id; later duplicates get -1/-2
    // suffixes, so fall back to textContent matching for those.
    const target = (occurrence === 0
      ? headings.find((heading) => heading.id === headingToId(title))
      : undefined)
      ?? headings.filter((heading) => stripMarkdown(heading.textContent ?? '') === title)[occurrence]
    scrollHeadingIntoView(target)
  }, [speechSections])

  const reader = useContinuousReader(speechSections, { onItemChange: scrollToSection })

  // Section-stable: only changes on section advance / play / pause, NOT on the
  // ~60fps progress ticks, so passing it to the memoized MarkdownContent below
  // does not reintroduce 60fps re-renders.
  const readingActive = reader.isPlaying || reader.isBuffering || (reader.progress > 0 && reader.progress < 100)
  const activeSectionIndex = readingActive ? reader.currentIndex : null

  // Highlight by heading id (mirrors the working scroll, which matches by
  // element id). Section-stable: only changes when the active section / section
  // set changes, so it does not reintroduce 60fps re-renders.
  const activeSection = activeSectionIndex != null ? speechSections[activeSectionIndex] : undefined
  const currentSectionId = activeSection ? headingToId(stripMarkdown(activeSection.title)) : null

  // Stable identity so the memoized MarkdownContent is not re-rendered by the
  // reader's ~60fps progress ticks. Only re-created when playback wiring, the
  // section set, or the active section actually changes.
  const markdownReader = useMemo(
    () => ({
      onPlayFromHere: reader.playFromHere,
      // Lines are article-local, so the owning slug disambiguates them.
      onPlayFromLine: (line: number) => reader.playFromLine(article.slug, line),
      getSectionIndex: (heading: string) => {
        const index = speechSections.findIndex(
          (section) => stripMarkdown(section.title) === stripMarkdown(heading)
        )
        return index < 0 ? null : index
      },
      currentSectionId,
    }),
    [reader.playFromHere, reader.playFromLine, article.slug, speechSections, currentSectionId]
  )

  // Same values the article's MarkdownContent gets, so a strip vote and an
  // inline vote send the same payload.
  const category = getContentCategory(article.hashtags ?? [])

  // The bar's vote strip targets the Section being READ (`currentItem`) —
  // playing, paused or not yet started — never the eye Next cascades while
  // playing. `firstExternalLink` parses markdown, so it runs once per Section,
  // not on every progress tick.
  const currentMarkdown = reader.currentItem?.markdown
  const currentTitle = reader.currentItem?.title
  const currentLink = useMemo(
    () => (currentMarkdown == null ? null : firstExternalLink(currentMarkdown)),
    [currentMarkdown]
  )
  const vote = useMemo<ReaderVoteStripProps | undefined>(
    () => (currentTitle == null
      ? undefined
      : { heading: currentTitle, link: currentLink, category, patternName: article.sourcePattern }),
    [currentTitle, currentLink, category, article.sourcePattern]
  )

  return (
    <>
      {isNews && isHydrated && (
        <ArticleSectionToggle hiddenSections={hiddenSections} onToggle={toggleSection} />
      )}

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <ShareAIButton
          prompt={translatePrompt}
          articleSlug={article.slug}
          articleContent={filteredContent}
          buttonLabel="AI Review"
          shareTitle="Review article with AI"
          successMessage="Shared successfully! Now send the message and tap Read Aloud"
          desktopSuccessMessage="Copied! Open ChatGPT or Gemini, paste, and use Read Aloud"
        />

        {!isNews && (
          <TTSPlayer content={filteredContent} title={article.title} voice={voice} compact />
        )}
      </div>

      {isNews && (
        <ReaderControlBar
          markReadDisabled
          canPlay={speechSections.length > 0}
          canNext={reader.canNext}
          isPlaying={reader.isPlaying}
          isBuffering={reader.isBuffering}
          engineFallback={reader.engineFallback}
          onPlayPause={() => (reader.isPlaying ? reader.pause() : reader.play())}
          onNext={reader.next}
          onMarkRead={() => undefined}
          error={reader.error}
          vote={vote}
          rate={reader.rate}
          onRateChange={reader.setRate}
          isSuperAdmin={session?.user?.isSuperAdmin === true}
        />
      )}

      {isNews ? (
        <MarkdownContent
          content={filteredContent}
          itemType={article.itemType}
          category={category}
          patternName={article.sourcePattern}
          reader={markdownReader}
        />
      ) : (
        <MarkdownWithCTA
          content={filteredContent}
          itemType={article.itemType}
          articleSlug={article.slug}
          category={category}
          patternName={article.sourcePattern}
        />
      )}
    </>
  )
}
