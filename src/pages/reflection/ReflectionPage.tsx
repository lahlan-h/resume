import { PixelCard } from '../../components/PixelCard'
import { Placeholder } from '../../components/Placeholder'
import { Prose, RichText } from '../../components/RichText'
import { reflection } from '../../content/reflection'
import type { Photo } from '../../content/types'
import { PhotoFigure } from './PhotoFigure'
import styles from './LongRead.module.css'

const REFERENCES_HEADING_ID = 'references-heading'

const headingIdFor = (sectionAnchorId: string) => `${sectionAnchorId}-heading`

/** Spreads the photos evenly, in order, over the gaps between answers. Gap 0 follows the first answer. */
function photosInGapAfterAnswer(answerIndex: number): Photo[] {
  const { photos, sections } = reflection
  const gapCount = sections.length - 1
  return photos.filter((_, photoIndex) => Math.floor(((photoIndex + 0.5) * gapCount) / photos.length) === answerIndex)
}

export function ReflectionPage() {
  const { sections, references } = reflection
  return (
    <PixelCard as="article" className={styles.sheet} aria-labelledby="reflection-title">
      <header className={styles.articleHeader}>
        <h1 id="reflection-title">Internship reflection</h1>
      </header>

      {sections.map((section, sectionIndex) => (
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
            <h2 id={headingIdFor(section.anchorId)}>
              <span className="visually-hidden">Question {sectionIndex + 1}: </span>
              {section.heading}
            </h2>
          </div>
          <Prose paragraphs={section.paragraphs} placeholderPrompt={section.placeholderPrompt} />
          {photosInGapAfterAnswer(sectionIndex).map((photo) => (
            <PhotoFigure key={photo.imagePathInsidePublicFolder} photo={photo} />
          ))}
        </section>
      ))}

      <section className={styles.articleSection} aria-labelledby={REFERENCES_HEADING_ID}>
        <h2 id={REFERENCES_HEADING_ID} className="heading-label">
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
      </section>
    </PixelCard>
  )
}
