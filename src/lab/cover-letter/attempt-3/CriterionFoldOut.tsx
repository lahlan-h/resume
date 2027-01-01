import type { AccentTone } from '../../../components/accentTone'
import { Prose } from '../../../components/RichText'
import type { StarAnswer } from '../../../content/types'
import styles from './CoverLetterCriteriaIndex.module.css'
import { PixelIcon } from './PixelIcon'

type StarPart = {
  partKey: 'situation' | 'task' | 'action' | 'result'
  label: string
  accentTone: AccentTone
  placeholderPrompt: string
}

const STAR_PARTS: StarPart[] = [
  { partKey: 'situation', label: 'Situation', accentTone: 'cyan', placeholderPrompt: 'Where and when this happened.' },
  { partKey: 'task', label: 'Task', accentTone: 'amber', placeholderPrompt: 'What you were responsible for.' },
  { partKey: 'action', label: 'Action', accentTone: 'green', placeholderPrompt: 'What you did, step by step.' },
  { partKey: 'result', label: 'Result', accentTone: 'pink', placeholderPrompt: 'What came of it.' },
]

type CriterionFoldOutProps = {
  starAnswer: StarAnswer
  criterionNumber: number
  disclosureButtonId: string
  isOpen: boolean
  onToggle: () => void
}

export function CriterionFoldOut({ starAnswer, criterionNumber, disclosureButtonId, isOpen, onToggle }: CriterionFoldOutProps) {
  const answerPanelId = `${disclosureButtonId}-answer`
  return (
    <article className={styles.foldOut} aria-labelledby={disclosureButtonId}>
      <h3>
        <button
          id={disclosureButtonId}
          type="button"
          className={styles.foldOutButton}
          aria-expanded={isOpen}
          aria-controls={answerPanelId}
          onClick={onToggle}
        >
          <span className={`${styles.numberTile} ${isOpen ? styles.numberTileOpen : ''}`}>
            <span className="visually-hidden">Criterion </span>
            {criterionNumber}
          </span>
          {starAnswer.selectionCriterion ? (
            <span className={styles.criterionText}>{starAnswer.selectionCriterion}</span>
          ) : (
            // The shared Placeholder renders a div, which is not valid inside a button.
            <span className="placeholder">
              <span className="placeholder__label">Placeholder</span>
              <span className="placeholder__prompt">Paste selection criterion {criterionNumber} from the job advertisement.</span>
            </span>
          )}
          <PixelIcon iconName={isOpen ? 'minus' : 'plus'} />
        </button>
      </h3>
      <div id={answerPanelId} className={styles.answerPanel} hidden={!isOpen}>
        {STAR_PARTS.map(({ partKey, label, accentTone, placeholderPrompt }) => (
          <section key={partKey} className={`${styles.starPart} tone-${accentTone}`}>
            <h4 className={styles.starPartLabel}>{label}</h4>
            <Prose paragraphs={starAnswer[partKey]} placeholderPrompt={placeholderPrompt} />
          </section>
        ))}
      </div>
    </article>
  )
}
