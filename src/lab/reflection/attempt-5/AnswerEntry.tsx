import type { ReactNode } from 'react'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Prose } from '../../../components/RichText'
import type { ReflectionSection } from '../../../content/types'
import styles from './AnswerEntry.module.css'
import { jumpToElement } from './jumpToElement'

type JumpTarget = { elementId: string; heading: string }

type AnswerEntryProps = {
  section: ReflectionSection
  answerNumber: number
  /** Omit to run the answer at full reading width. */
  framedPhoto?: ReactNode
  previousTarget?: JumpTarget
  nextTarget: JumpTarget
  questionListElementId: string
}

export function AnswerEntry({
  section,
  answerNumber,
  framedPhoto,
  previousTarget,
  nextTarget,
  questionListElementId,
}: AnswerEntryProps) {
  const headingElementId = `${section.anchorId}-heading`
  const isOddAnswer = answerNumber % 2 === 1
  const entryClassNames = [
    styles.entry,
    isOddAnswer ? 'tone-green' : 'tone-pink',
    framedPhoto && styles.entryWithPhoto,
    framedPhoto && !isOddAnswer && styles.entryWithPhotoOnRight,
  ]
  return (
    <section
      id={section.anchorId}
      className={entryClassNames.filter(Boolean).join(' ')}
      aria-labelledby={headingElementId}
      tabIndex={-1}
    >
      {framedPhoto && <div className={styles.photoColumn}>{framedPhoto}</div>}
      <PixelCard className={`${styles.answerCard} ${framedPhoto ? '' : styles.answerCardFullWidth}`}>
        <div className={styles.answerHeader}>
          <span className={styles.answerNumber} aria-hidden="true">
            {answerNumber}
          </span>
          <h2 id={headingElementId}>{section.heading}</h2>
        </div>
        <div className={styles.answerBody}>
          <Prose paragraphs={section.paragraphs} placeholderPrompt={section.placeholderPrompt} />
          <div className={styles.jumpButtons}>
            {previousTarget && (
              <PixelButton variant="secondary" onClick={() => jumpToElement(previousTarget.elementId)}>
                Previous<span className="visually-hidden">: {previousTarget.heading}</span>
              </PixelButton>
            )}
            <PixelButton variant="secondary" onClick={() => jumpToElement(nextTarget.elementId)}>
              Next<span className="visually-hidden">: {nextTarget.heading}</span>
            </PixelButton>
            <PixelButton variant="ghost" onClick={() => jumpToElement(questionListElementId)}>
              Top<span className="visually-hidden">: list of questions</span>
            </PixelButton>
          </div>
        </div>
      </PixelCard>
    </section>
  )
}
