import type { StarAnswer } from '../../../content/types'
import { CRITERIA_LIST_ELEMENT_ID, CriterionAnswer, criterionElementId } from './CriterionAnswer'
import { GutterRow } from './GutterRow'
import { jumpToSection } from './jumpToSection'
import styles from './LetterSheet.module.css'

export function SelectionCriteria({ starAnswers }: { starAnswers: StarAnswer[] }) {
  return (
    <section className={styles.criteria} aria-labelledby={CRITERIA_LIST_ELEMENT_ID}>
      <GutterRow>
        <h2 id={CRITERIA_LIST_ELEMENT_ID} className={`heading-label ${styles.criteriaTitle}`} tabIndex={-1}>
          Selection criteria
        </h2>
        <ol className={styles.criteriaList}>
          {starAnswers.map((starAnswer, answerIndex) => {
            const criterionNumber = answerIndex + 1
            return (
              <li key={criterionNumber} className={styles.criteriaListItem}>
                <span className={styles.criteriaListNumber} aria-hidden="true">
                  {criterionNumber}
                </span>
                <button
                  type="button"
                  className={`${styles.jumpButton} ${styles.criteriaListButton}`}
                  onClick={() => jumpToSection(criterionElementId(criterionNumber))}
                >
                  <span className={styles.criteriaListText}>
                    {starAnswer.selectionCriterion || `Criterion ${criterionNumber}`}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </GutterRow>
      {starAnswers.map((starAnswer, answerIndex) => (
        <CriterionAnswer
          key={answerIndex}
          starAnswer={starAnswer}
          criterionNumber={answerIndex + 1}
          criterionCount={starAnswers.length}
        />
      ))}
    </section>
  )
}
