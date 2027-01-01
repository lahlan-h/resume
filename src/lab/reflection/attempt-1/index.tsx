import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose, RichText } from '../../../components/RichText'
import { reflection } from '../../../content/reflection'
import type { Photo } from '../../../content/types'
import { JumpLink } from './JumpLink'
import { PhotoFigure } from './PhotoFigure'
import styles from './LongRead.module.css'

const CONTENTS_ID = 'contents'
const REFERENCES_HEADING_ID = 'references-heading'
/** Stands in for a number, so the unnumbered contents link lines up with the numbered ones. */
const NON_BREAKING_SPACE = '\u00a0'
const PHOTO_PLACEHOLDERS: null[] = [null, null, null]

const headingIdFor = (sectionAnchorId: string) => `${sectionAnchorId}-heading`

/** Spreads the photos evenly, in order, over the gaps between answers. Gap 0 follows the first answer. */
function photosInGapAfterAnswer(answerIndex: number): (Photo | null)[] {
  const photos = reflection.photos.length > 0 ? reflection.photos : PHOTO_PLACEHOLDERS
  const gapCount = reflection.sections.length - 1
  return photos.filter((_, photoIndex) => Math.floor(((photoIndex + 0.5) * gapCount) / photos.length) === answerIndex)
}

export default function LongReadReflection() {
  const { sections, references } = reflection
  return (
    <PixelCard as="article" className={styles.sheet} aria-labelledby="reflection-title">
      <header className={styles.articleHeader}>
        <h1 id="reflection-title">Internship reflection</h1>
        <nav id={CONTENTS_ID} className={styles.contents} aria-labelledby="contents-label" tabIndex={-1}>
          <p id="contents-label" className="mono-label heading-label">
            Contents
          </p>
          <ol className={styles.contentsList} role="list">
            {sections.map((section, sectionIndex) => (
              <li key={section.anchorId} className={styles.contentsItem}>
                <span className={styles.questionNumber} aria-hidden="true">
                  {sectionIndex + 1}
                </span>
                <JumpLink targetElementId={headingIdFor(section.anchorId)}>{section.heading}</JumpLink>
              </li>
            ))}
            <li className={styles.contentsItem}>
              <span className={styles.questionNumber} aria-hidden="true">
                {NON_BREAKING_SPACE}
              </span>
              <JumpLink targetElementId={REFERENCES_HEADING_ID}>References</JumpLink>
            </li>
          </ol>
        </nav>
      </header>

      {sections.map((section, sectionIndex) => {
        const nextSection = sections.at(sectionIndex + 1)
        return (
          <section
            key={section.anchorId}
            id={section.anchorId}
            className={styles.articleSection}
            aria-labelledby={headingIdFor(section.anchorId)}
          >
            <div className={styles.numberedHeading}>
              <span className={styles.questionNumber} aria-hidden="true">
                {sectionIndex + 1}
              </span>
              <h2 id={headingIdFor(section.anchorId)} tabIndex={-1}>
                <span className="visually-hidden">Question {sectionIndex + 1}: </span>
                {section.heading}
              </h2>
            </div>
            <Prose paragraphs={section.paragraphs} placeholderPrompt={section.placeholderPrompt} />
            {photosInGapAfterAnswer(sectionIndex).map((photo, photoIndex) => (
              <PhotoFigure key={photoIndex} photo={photo} />
            ))}
            <p className={styles.jumpRow}>
              <JumpLink targetElementId={CONTENTS_ID}>Back to contents</JumpLink>
              {nextSection ? (
                <JumpLink targetElementId={headingIdFor(nextSection.anchorId)}>Next: question {sectionIndex + 2}</JumpLink>
              ) : (
                <JumpLink targetElementId={REFERENCES_HEADING_ID}>Next: references</JumpLink>
              )}
            </p>
          </section>
        )
      })}

      <section className={styles.articleSection} aria-labelledby={REFERENCES_HEADING_ID}>
        <h2 id={REFERENCES_HEADING_ID} className="heading-label" tabIndex={-1}>
          References
        </h2>
        {references.length > 0 ? (
          <ul className={styles.referenceList} role="list">
            {references.map((reference) => (
              <li key={reference}>
                <RichText text={reference} />
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder prompt="APA 7 reference list, in alphabetical order by first author." />
        )}
        <p className={styles.jumpRow}>
          <JumpLink targetElementId={CONTENTS_ID}>Back to contents</JumpLink>
        </p>
      </section>
    </PixelCard>
  )
}
