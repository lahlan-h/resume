import type { ReactNode } from 'react'
import type { RichTextString } from '../content/types'
import { Placeholder } from './Placeholder'

const INLINE_MARKUP_PATTERN = /\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g

/** Renders the two inline conventions content files may use: *italic* and [text](url). */
export function RichText({ text }: { text: RichTextString }) {
  const renderedParts: ReactNode[] = []
  let previousMatchEndIndex = 0
  for (const match of text.matchAll(INLINE_MARKUP_PATTERN)) {
    const [matchedText, italicText, linkText, linkUrl] = match
    renderedParts.push(text.slice(previousMatchEndIndex, match.index))
    renderedParts.push(
      italicText ? <em key={match.index}>{italicText}</em> : <a key={match.index} href={linkUrl}>{linkText}</a>,
    )
    previousMatchEndIndex = match.index + matchedText.length
  }
  renderedParts.push(text.slice(previousMatchEndIndex))
  return <>{renderedParts}</>
}

/** A run of paragraphs, or a marked placeholder when the content file has none yet. */
export function Prose({ paragraphs, placeholderPrompt }: { paragraphs: RichTextString[]; placeholderPrompt: string }) {
  if (paragraphs.length === 0) return <Placeholder prompt={placeholderPrompt} />
  return (
    <div className="prose">
      {paragraphs.map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex}>
          <RichText text={paragraph} />
        </p>
      ))}
    </div>
  )
}
