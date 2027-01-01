import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import { reflection } from '../../../content/reflection'
import { AnswerEntry } from './AnswerEntry'
import { jumpToElement } from './jumpToElement'
import { FramedPhoto, FramedPhotoPlaceholder, type PhotoPlaceholderShape } from './PhotoFrame'
import styles from './PhotoJournalPage.module.css'

const QUESTION_LIST_ELEMENT_ID = 'photo-journal-questions'
const REFERENCES_ELEMENT_ID = 'references'
const PLACEHOLDER_SHAPES: PhotoPlaceholderShape[] = ['landscape', 'portrait', 'landscape']

function PixelCameraIcon() {
  return (
    <svg className={styles.cameraIcon} viewBox="0 0 16 12" shapeRendering="crispEdges" aria-hidden="true">
      <path className={styles.cameraBody} d="M5 0H11V2H15V3H16V11H15V12H1V11H0V3H1V2H5Z" />
      <path className={styles.cameraLensRing} d="M6 3H10V4H11V5H12V9H11V10H10V11H6V10H5V9H4V5H5V4H6ZM13 4H15V5H13Z" />
      <path className={styles.cameraLens} d="M6 5H10V9H6Z" />
      <path className={styles.cameraLensGlint} d="M7 6H8V7H7Z" />
    </svg>
  )
}

function QuestionButton({ elementId, heading, marker }: { elementId: string; heading: string; marker: string }) {
  return (
    <button type="button" className={styles.questionButton} onClick={() => jumpToElement(elementId)}>
      <span className={styles.questionNumber} aria-hidden="true">
        {marker}
      </span>
      <span className={styles.questionHeading}>{heading}</span>
    </button>
  )
}

export default function PhotoJournalPage() {
  const { sections, photos, references } = reflection
  const framedPhotos =
    photos.length > 0
      ? photos.map((photo) => <FramedPhoto key={photo.imagePathInsidePublicFolder} photo={photo} />)
      : PLACEHOLDER_SHAPES.map((shape, placeholderIndex) => <FramedPhotoPlaceholder key={placeholderIndex} shape={shape} />)
  const galleryPhotos = framedPhotos.slice(sections.length)
  const answerJumpTargets = sections.map(({ anchorId, heading }) => ({ elementId: anchorId, heading }))
  const referencesJumpTarget = { elementId: REFERENCES_ELEMENT_ID, heading: 'References' }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.titleRow}>
          <PixelCameraIcon />
          <h1>Internship reflection</h1>
        </div>
        <nav id={QUESTION_LIST_ELEMENT_ID} className={styles.questionNavigation} aria-label="Questions" tabIndex={-1}>
          <ol className={styles.questionList}>
            {answerJumpTargets.map(({ elementId, heading }, answerIndex) => (
              <li key={elementId} className={answerIndex % 2 === 0 ? 'tone-green' : 'tone-pink'}>
                <QuestionButton elementId={elementId} heading={heading} marker={`${answerIndex + 1}`} />
              </li>
            ))}
            <li>
              <QuestionButton {...referencesJumpTarget} marker="R" />
            </li>
          </ol>
        </nav>
      </header>

      {sections.map((section, sectionIndex) => (
        <AnswerEntry
          key={section.anchorId}
          section={section}
          answerNumber={sectionIndex + 1}
          framedPhoto={framedPhotos[sectionIndex]}
          previousTarget={answerJumpTargets[sectionIndex - 1]}
          nextTarget={answerJumpTargets[sectionIndex + 1] ?? referencesJumpTarget}
          questionListElementId={QUESTION_LIST_ELEMENT_ID}
        />
      ))}

      {galleryPhotos.length > 0 && (
        <section className={`${styles.gallery} tone-green`} aria-labelledby="photo-journal-gallery-heading">
          <h2 id="photo-journal-gallery-heading">More photos</h2>
          <ul className={styles.galleryList}>
            {galleryPhotos.map((framedPhoto) => (
              <li key={framedPhoto.key}>{framedPhoto}</li>
            ))}
          </ul>
        </section>
      )}

      <PixelCard
        as="section"
        id={REFERENCES_ELEMENT_ID}
        className={styles.references}
        aria-labelledby="photo-journal-references-heading"
        tabIndex={-1}
      >
        <h2 id="photo-journal-references-heading">References</h2>
        {references.length > 0 ? (
          <ul className={styles.referenceList}>
            {references.map((reference) => (
              <li key={reference}>
                <RichText text={reference} />
              </li>
            ))}
          </ul>
        ) : (
          <Placeholder prompt="APA 7 reference list, in alphabetical order by first author." />
        )}
      </PixelCard>
    </div>
  )
}
