import type { ContentBlock } from '../content/types'
import { assetUrl } from '../lib/assetUrl'
import { Placeholder } from './Placeholder'
import { RichText } from './RichText'

/** Renders a blog-style write-up: paragraphs, sub-headings and captioned images. */
export function ContentBlocks({ blocks, placeholderPrompt }: { blocks: ContentBlock[]; placeholderPrompt: string }) {
  if (blocks.length === 0) return <Placeholder prompt={placeholderPrompt} />
  return (
    <div className="prose">
      {blocks.map((block, blockIndex) => {
        switch (block.kind) {
          case 'paragraph':
            return (
              <p key={blockIndex}>
                <RichText text={block.text} />
              </p>
            )
          case 'heading':
            return <h4 key={blockIndex}>{block.text}</h4>
          case 'image':
            return (
              <figure key={blockIndex} className="framed-figure">
                <img src={assetUrl(block.imagePathInsidePublicFolder)} alt={block.altText} loading="lazy" />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            )
        }
      })}
    </div>
  )
}
