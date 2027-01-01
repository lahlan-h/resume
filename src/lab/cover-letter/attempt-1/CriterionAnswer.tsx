import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import type { StarAnswer } from '../../../content/types'
import { GutterRow } from './GutterRow'
import { jumpToSection } from './jumpToSection'
import styles from './LetterSheet.module.css'
import { STAR_PARTS_IN_ORDER } from './starParts'

export const CRITERIA_LIST_ELEMENT_ID = 'letter-sheet-criteria'

export function criterionElementId(criterionNumber: number): string {
  return `letter-sheet-criterion-${criterionNumber}`
}

type CriterionAnswerProps = { starAnswer: StarAnswer; criterionNumber: number; criterionCount: number }

export function CriterionAnswer({ starAnswer, criterionNumber, criterionCount }: CriterionAnswerProps) {
  const headingId = `${criterionElementId(criterionNumber)}-heading`
  const isCriterionMissing = starAnswer.selectionCriterion === ''
  return (
    <article id={criterionElementId(criterionNumber)} className={styles.criterion} aria-labelledby={headingId} tabIndex={-1}>
      <GutterRow
        gutterContent={
          <span className={styles.criterionNumber} aria-hidden="true">
            {criterionNumber}
          </span>
        }
      >
        <h3 id={headingId} className={isCriterionMissing ? 'visually-hidden' : styles.criterionHeading}>
          <span className="visually-hidden">Criterion {criterionNumber}: </span>
          {starAnswer.selectionCriterion || 'not added yet'}
        </h3>
        {isCriterionMissing && <Placeholder prompt="Paste this selection criterion from the job advertisement." />}
      </GutterRow>

      {STAR_PARTS_IN_ORDER.map(({ partKey, label, placeholderPrompt }) => (
        <GutterRow key={partKey} gutterContent={<h4 className={`mono-label ${styles.starLabel}`}>{label}</h4>}>
          <Prose paragraphs={starAnswer[partKey]} placeholderPrompt={placeholderPrompt} />
        </GutterRow>
      ))}

      <GutterRow>
        <ul className={styles.criterionMoves} aria-label={`Move from criterion ${criterionNumber}`}>
          {criterionNumber > 1 && (
            <li>
              <button type="button" className={styles.jumpButton} onClick={() => jumpToSection(criterionElementId(criterionNumber - 1))}>
                {`Previous: criterion ${criterionNumber - 1}`}
              </button>
            </li>
          )}
          {criterionNumber < criterionCount && (
            <li>
              <button type="button" className={styles.jumpButton} onClick={() => jumpToSection(criterionElementId(criterionNumber + 1))}>
                {`Next: criterion ${criterionNumber + 1}`}
              </button>
            </li>
          )}
          <li>
            <button type="button" className={styles.jumpButton} onClick={() => jumpToSection(CRITERIA_LIST_ELEMENT_ID)}>
              All criteria
            </button>
          </li>
        </ul>
      </GutterRow>
    </article>
  )
}
