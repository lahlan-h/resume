import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import type { StarAnswer } from '../../../content/types'
import styles from './CoverLetterLedger.module.css'
import { CLOSING_ROW_ID, CRITERIA_HEADING_ID, criterionRowId, JumpButton } from './JumpButton'

export const RESPONSE_COLUMN_HEADING = 'My response'

const STAR_PARTS = [
  { partKey: 'situation', label: 'Situation', placeholderPrompt: 'Where you were and what was going on.' },
  { partKey: 'task', label: 'Task', placeholderPrompt: 'What you were responsible for.' },
  { partKey: 'action', label: 'Action', placeholderPrompt: 'What you did, step by step.' },
  { partKey: 'result', label: 'Result', placeholderPrompt: 'What came of it, with a measure if you have one.' },
] as const

function PixelChevron({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg className={styles.chevron} viewBox="0 0 7 4" shapeRendering="crispEdges" aria-hidden="true">
      <path
        d="M3 0h1v1h1v1h1v1h1v1H5V3H4V2H3v1H2v1H0V3h1V2h1V1h1z"
        transform={direction === 'down' ? 'matrix(1 0 0 -1 0 4)' : undefined}
      />
    </svg>
  )
}

/** Points from the criterion across the column rule to its response. */
function PixelPointer() {
  return (
    <svg className={styles.pointer} viewBox="0 0 4 7" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M0 0h1v1h1v1h1v1h1v1H3v1H2v1H1v1H0z" />
    </svg>
  )
}

type LedgerRowProps = { starAnswer: StarAnswer; criterionNumber: number; criterionCount: number }

export function LedgerRow({ starAnswer, criterionNumber, criterionCount }: LedgerRowProps) {
  const rowId = criterionRowId(criterionNumber)
  const headingId = `${rowId}-heading`
  const isFirstCriterion = criterionNumber === 1
  const isLastCriterion = criterionNumber === criterionCount

  return (
    <article id={rowId} className={styles.row} aria-labelledby={headingId} tabIndex={-1}>
      <div className={styles.criterionCell}>
        <div className={styles.criterionSticky}>
          <div className={styles.criterionBar}>
            <p className={styles.criterionCounter}>
              <span className="mono-label">Criterion</span>
              <span>
                <span className={styles.criterionNumber}>{String(criterionNumber).padStart(2, '0')}</span>{' '}
                <span className="mono-label">of {criterionCount}</span>
              </span>
            </p>
            <div className={styles.stepButtons}>
              <JumpButton targetElementId={isFirstCriterion ? CRITERIA_HEADING_ID : criterionRowId(criterionNumber - 1)}>
                <PixelChevron direction="up" />
                <span className="visually-hidden">
                  {isFirstCriterion ? 'Back to the list of criteria' : `Previous: criterion ${criterionNumber - 1}`}
                </span>
              </JumpButton>
              <JumpButton targetElementId={isLastCriterion ? CLOSING_ROW_ID : criterionRowId(criterionNumber + 1)}>
                <PixelChevron direction="down" />
                <span className="visually-hidden">
                  {isLastCriterion ? 'On to the closing' : `Next: criterion ${criterionNumber + 1}`}
                </span>
              </JumpButton>
            </div>
            <PixelPointer />
          </div>
          <div className={styles.criterionText}>
            {starAnswer.selectionCriterion ? (
              <h3 id={headingId} className={styles.criterionHeading}>
                <span className="visually-hidden">Criterion {criterionNumber}: </span>
                {starAnswer.selectionCriterion}
              </h3>
            ) : (
              <>
                <h3 id={headingId} className="visually-hidden">
                  Criterion {criterionNumber}
                </h3>
                <Placeholder prompt="Paste this criterion from the job advertisement." />
              </>
            )}
          </div>
        </div>
      </div>

      <p className={styles.stackedResponseHeading}>{RESPONSE_COLUMN_HEADING}</p>
      <div className={styles.responseCell}>
        {STAR_PARTS.map(({ partKey, label, placeholderPrompt }) => (
          <section key={partKey} className={styles.starPart} aria-labelledby={`${rowId}-${partKey}`}>
            <span className={styles.starLetter} aria-hidden="true">
              {label[0]}
            </span>
            <h4 id={`${rowId}-${partKey}`}>{label}</h4>
            <div className={styles.starText}>
              <Prose paragraphs={starAnswer[partKey]} placeholderPrompt={placeholderPrompt} />
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}
