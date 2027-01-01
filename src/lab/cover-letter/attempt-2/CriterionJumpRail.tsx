import { useEffect, useState } from 'react'
import type { StarAnswer } from '../../../content/types'
import styles from './CriterionJumpRail.module.css'

type CriterionJumpRailProps = {
  starAnswers: StarAnswer[]
  cardElementIds: string[]
}

/** The card crossing a line 30% of the way down the window counts as the one being read. */
const READING_LINE_ROOT_MARGIN = '-30% 0px -70% 0px'

function requireCardElement(cardElementId: string): HTMLElement {
  const cardElement = document.getElementById(cardElementId)
  if (!cardElement) throw new Error(`No criterion card with id "${cardElementId}"`)
  return cardElement
}

function jumpToCard(cardElementId: string) {
  const cardElement = requireCardElement(cardElementId)
  cardElement.scrollIntoView()
  cardElement.focus({ preventScroll: true })
}

/** Numbered tiles that stay in view beside the cards (above them on phones). */
export function CriterionJumpRail({ starAnswers, cardElementIds }: CriterionJumpRailProps) {
  const [currentCardElementId, setCurrentCardElementId] = useState(cardElementIds[0])
  const joinedCardElementIds = cardElementIds.join(' ')

  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      (observerEntries) => {
        const cardOnReadingLine = observerEntries.find((observerEntry) => observerEntry.isIntersecting)
        if (cardOnReadingLine) setCurrentCardElementId(cardOnReadingLine.target.id)
      },
      { rootMargin: READING_LINE_ROOT_MARGIN },
    )
    for (const cardElementId of joinedCardElementIds.split(' ')) {
      intersectionObserver.observe(requireCardElement(cardElementId))
    }
    return () => intersectionObserver.disconnect()
  }, [joinedCardElementIds])

  return (
    <nav className={styles.jumpRail} aria-label="Selection criteria">
      <span className={styles.jumpRailLabel}>Jump</span>
      <ol className={styles.jumpList}>
        {starAnswers.map(({ selectionCriterion }, criterionIndex) => {
          const cardElementId = cardElementIds[criterionIndex]
          const criterionNumber = criterionIndex + 1
          return (
            <li key={cardElementId} className={styles.jumpListItem}>
              <button
                type="button"
                className={styles.jumpButton}
                aria-label={`Criterion ${criterionNumber}${selectionCriterion && `: ${selectionCriterion}`}`}
                aria-current={cardElementId === currentCardElementId ? 'true' : undefined}
                onClick={() => jumpToCard(cardElementId)}
              >
                {criterionNumber}
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
