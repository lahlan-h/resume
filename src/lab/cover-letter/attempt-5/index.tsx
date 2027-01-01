import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { coverLetter } from '../../../content/coverLetter'
import { profile } from '../../../content/profile'
import type { CoverLetter, StarAnswer } from '../../../content/types'
import { CriterionStage } from './CriterionStage'
import { CRITERIA_LIST_ID, criterionStageId, scrollToAndFocus } from './pathTargets'
import styles from './CoverLetter.module.css'

const EMPTY_STAR_ANSWER: StarAnswer = { selectionCriterion: '', situation: [], task: [], action: [], result: [] }

/** Shown only until coverLetter.starAnswers has real entries. */
const PLACEHOLDER_STAR_ANSWERS: StarAnswer[] = [EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER]

function JobAdvertisementCard({ jobAdvertisement }: Pick<CoverLetter, 'jobAdvertisement'>) {
  return (
    <PixelCard as="section" className={styles.introCard} aria-labelledby="job-advertisement-heading">
      <h2 id="job-advertisement-heading" className="mono-label">
        Job advertisement
      </h2>
      {jobAdvertisement ? (
        <>
          <p className={styles.positionTitle}>{jobAdvertisement.positionTitle}</p>
          <p>{jobAdvertisement.organisation}</p>
          {jobAdvertisement.sourceUrl && (
            <div>
              <PixelButton variant="secondary" externalUrl={jobAdvertisement.sourceUrl}>
                View advertisement
              </PixelButton>
            </div>
          )}
        </>
      ) : (
        <Placeholder prompt="Add the assigned job advertisement: position title, organisation and link." />
      )}
    </PixelCard>
  )
}

function CriteriaList({ starAnswers }: { starAnswers: StarAnswer[] }) {
  return (
    <PixelCard
      as="section"
      id={CRITERIA_LIST_ID}
      className={styles.criteriaCard}
      aria-labelledby="criteria-heading"
      tabIndex={-1}
    >
      <h2 id="criteria-heading">Selection criteria</h2>
      <nav aria-labelledby="criteria-heading">
        <ol className={styles.criteriaList}>
          {starAnswers.map(({ selectionCriterion }, criterionIndex) => {
            const criterionNumber = criterionIndex + 1
            return (
              <li key={criterionNumber} className={styles.criteriaListItem}>
                <button
                  type="button"
                  className={styles.criterionButton}
                  onClick={() => scrollToAndFocus(criterionStageId(criterionNumber))}
                >
                  <span className={styles.criterionButtonNumber}>
                    <span className="visually-hidden">Criterion </span>
                    {criterionNumber}
                  </span>
                  {selectionCriterion ? (
                    <span className={styles.criterionButtonText}>{selectionCriterion}</span>
                  ) : (
                    <span className={`${styles.criterionButtonText} ${styles.missingCriterion}`}>Placeholder: criterion text</span>
                  )}
                </button>
              </li>
            )
          })}
        </ol>
      </nav>
    </PixelCard>
  )
}

function FinishFlagIcon() {
  return (
    <svg viewBox="0 0 12 12" width="24" height="24" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M1 0h2v12H1zM3 1h8v2H9v2h2v2H3z" />
    </svg>
  )
}

export default function CoverLetterStarPath() {
  const starAnswers = coverLetter.starAnswers.length > 0 ? coverLetter.starAnswers : PLACEHOLDER_STAR_ANSWERS
  return (
    <div className={styles.page}>
      <h1>Cover letter</h1>

      <div className={styles.intro}>
        <JobAdvertisementCard jobAdvertisement={coverLetter.jobAdvertisement} />
        <PixelCard as="section" className={styles.introCard} aria-labelledby="opening-heading">
          <h2 id="opening-heading" className="mono-label">
            Opening
          </h2>
          <Prose
            paragraphs={coverLetter.openingParagraphs}
            placeholderPrompt="Opening paragraphs: the role you are applying for and why."
          />
        </PixelCard>
      </div>

      <CriteriaList starAnswers={starAnswers} />

      <div>
        <ol className={styles.stageList}>
          {starAnswers.map((starAnswer, criterionIndex) => (
            <li key={criterionIndex} className={styles.stageListItem}>
              <CriterionStage
                starAnswer={starAnswer}
                criterionNumber={criterionIndex + 1}
                criterionCount={starAnswers.length}
              />
            </li>
          ))}
        </ol>

        <PixelCard as="section" className={styles.pathCard} aria-labelledby="closing-heading">
          <div className={`${styles.railRow} ${styles.closingRow}`}>
            <span className={styles.stageNumber}>
              <FinishFlagIcon />
            </span>
            <div className={styles.labelledText}>
              <h2 id="closing-heading" className={`mono-label ${styles.closingHeading}`}>
                Closing
              </h2>
              <div className={styles.closingText}>
                <Prose
                  paragraphs={coverLetter.closingParagraphs}
                  placeholderPrompt="Closing paragraphs: what you would like to happen next."
                />
                <p className={styles.applicantName}>{profile.fullName}</p>
              </div>
            </div>
          </div>
        </PixelCard>
      </div>
    </div>
  )
}
