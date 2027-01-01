import type { AccentTone } from '../../../components/accentTone'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import type { StarAnswer } from '../../../content/types'
import styles from './CriterionCard.module.css'

type StarPart = {
  answerField: 'situation' | 'task' | 'action' | 'result'
  label: string
  accentTone: AccentTone
  placeholderPrompt: string
}

const STAR_PARTS: StarPart[] = [
  { answerField: 'situation', label: 'Situation', accentTone: 'cyan', placeholderPrompt: 'Where and when this happened.' },
  { answerField: 'task', label: 'Task', accentTone: 'amber', placeholderPrompt: 'What you were responsible for.' },
  { answerField: 'action', label: 'Action', accentTone: 'pink', placeholderPrompt: 'What you did, step by step.' },
  { answerField: 'result', label: 'Result', accentTone: 'green', placeholderPrompt: 'What came of it.' },
]

type CriterionCardProps = {
  starAnswer: StarAnswer
  criterionNumber: number
  cardElementId: string
}

export function CriterionCard({ starAnswer, criterionNumber, cardElementId }: CriterionCardProps) {
  const headingElementId = `${cardElementId}-heading`
  return (
    <PixelCard as="article" id={cardElementId} className={styles.criterionCard} aria-labelledby={headingElementId} tabIndex={-1}>
      <header className={styles.criterionHeader}>
        <span className={styles.criterionNumber} aria-hidden="true">
          {criterionNumber}
        </span>
        {starAnswer.selectionCriterion ? (
          <h3 id={headingElementId} className={styles.criterionText}>
            <span className="visually-hidden">Criterion {criterionNumber}: </span>
            {starAnswer.selectionCriterion}
          </h3>
        ) : (
          <div className={styles.criterionPlaceholder}>
            <h3 id={headingElementId} className="visually-hidden">
              Criterion {criterionNumber}
            </h3>
            <Placeholder prompt="Paste this selection criterion from the job advertisement." />
          </div>
        )}
      </header>
      <div className={styles.starGrid}>
        {STAR_PARTS.map(({ answerField, label, accentTone, placeholderPrompt }) => (
          <section
            key={answerField}
            className={`${styles.starPanel} tone-${accentTone}`}
            aria-labelledby={`${cardElementId}-${answerField}`}
          >
            <div className={styles.starPanelHeader}>
              <span className={styles.letterTile} aria-hidden="true">
                {label[0]}
              </span>
              <h4 id={`${cardElementId}-${answerField}`} className={styles.starPanelLabel}>
                {label}
              </h4>
            </div>
            <div className={styles.starPanelBody}>
              <Prose paragraphs={starAnswer[answerField]} placeholderPrompt={placeholderPrompt} />
            </div>
          </section>
        ))}
      </div>
    </PixelCard>
  )
}
