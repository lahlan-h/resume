import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import type { StarAnswer } from '../../../content/types'
import { CRITERIA_LIST_ID, criterionStageId, scrollToAndFocus, starPartHeadingId } from './pathTargets'
import { STAR_PARTS } from './starParts'
import styles from './CoverLetter.module.css'

type CriterionStageProps = {
  starAnswer: StarAnswer
  criterionNumber: number
  criterionCount: number
}

/** One numbered stage: the criterion, the S-T-A-R tracker, then the four parts down the rail. */
export function CriterionStage({ starAnswer, criterionNumber, criterionCount }: CriterionStageProps) {
  const stageHeadingId = `${criterionStageId(criterionNumber)}-heading`
  return (
    <PixelCard
      as="article"
      id={criterionStageId(criterionNumber)}
      className={styles.pathCard}
      aria-labelledby={stageHeadingId}
      tabIndex={-1}
    >
      <header className={`${styles.railRow} ${styles.stageHeader}`}>
        <span className={styles.stageNumber} aria-hidden="true">
          {criterionNumber}
        </span>
        <div className={styles.stageHeaderText}>
          <h3 id={stageHeadingId} className={styles.stageHeading}>
            <span className="mono-label">
              Criterion {criterionNumber} of {criterionCount}
            </span>
            {starAnswer.selectionCriterion && (
              <>
                <span className="visually-hidden">: </span>
                <span>{starAnswer.selectionCriterion}</span>
              </>
            )}
          </h3>
          {!starAnswer.selectionCriterion && (
            <Placeholder prompt="Paste this selection criterion from the job advertisement." />
          )}
        </div>
      </header>

      <ol className={styles.tracker} aria-label={`Parts of the answer to criterion ${criterionNumber}`}>
        {STAR_PARTS.map(({ partKey, label, accentTone }) => (
          <li key={partKey} className={`${styles.trackerStep} tone-${accentTone}`}>
            <button
              type="button"
              className={styles.trackerButton}
              onClick={() => scrollToAndFocus(starPartHeadingId(criterionNumber, partKey))}
            >
              <span className={styles.partNode} aria-hidden="true">
                {label[0]}
              </span>
              <span className={styles.trackerLabel}>{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <ol className={styles.partList}>
        {STAR_PARTS.map(({ partKey, label, accentTone, placeholderPrompt }) => (
          <li key={partKey} className={`${styles.railRow} ${styles.partRow} tone-${accentTone}`}>
            <span className={styles.partNode} aria-hidden="true">
              {label[0]}
            </span>
            <div className={styles.labelledText}>
              <h4 id={starPartHeadingId(criterionNumber, partKey)} className={styles.partHeading} tabIndex={-1}>
                {label}
              </h4>
              <Prose paragraphs={starAnswer[partKey]} placeholderPrompt={placeholderPrompt} />
            </div>
          </li>
        ))}
      </ol>

      <footer className={`${styles.railRow} ${styles.stageFooter}`}>
        <div className={styles.stageButtons}>
          {criterionNumber < criterionCount && (
            <PixelButton onClick={() => scrollToAndFocus(criterionStageId(criterionNumber + 1))}>
              Next<span className="visually-hidden"> criterion</span>
            </PixelButton>
          )}
          {criterionNumber > 1 && (
            <PixelButton variant="secondary" onClick={() => scrollToAndFocus(criterionStageId(criterionNumber - 1))}>
              Previous<span className="visually-hidden"> criterion</span>
            </PixelButton>
          )}
          <PixelButton variant="secondary" onClick={() => scrollToAndFocus(CRITERIA_LIST_ID)}>
            All criteria
          </PixelButton>
        </div>
      </footer>
    </PixelCard>
  )
}
