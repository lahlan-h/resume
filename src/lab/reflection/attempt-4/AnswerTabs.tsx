import { useRef, useState, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Prose } from '../../../components/RichText'
import type { ReflectionSection } from '../../../content/types'
import styles from './AnswerTabs.module.css'
import { scrollToAndFocusElement } from './scrollToAndFocusElement'

const TAB_LIST_ID = 'reflection-question-tabs'

function tabIdFor(section: ReflectionSection): string {
  return `${section.anchorId}-tab`
}

function tabIndexAfterKeyPress(pressedKey: string, currentIndex: number, tabCount: number): number | null {
  switch (pressedKey) {
    case 'ArrowRight':
      return (currentIndex + 1) % tabCount
    case 'ArrowLeft':
      return (currentIndex - 1 + tabCount) % tabCount
    case 'Home':
      return 0
    case 'End':
      return tabCount - 1
    default:
      return null
  }
}

export function AnswerTabs({ sections }: { sections: ReflectionSection[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const tabElementsRef = useRef<(HTMLButtonElement | null)[]>([])

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const nextIndex = tabIndexAfterKeyPress(event.key, selectedIndex, sections.length)
    if (nextIndex === null) return
    event.preventDefault()
    setSelectedIndex(nextIndex)
    tabElementsRef.current[nextIndex]?.focus()
  }

  function openAnswerFromItsStart(sectionIndex: number) {
    // The new panel must be visible before it can take focus.
    flushSync(() => setSelectedIndex(sectionIndex))
    scrollToAndFocusElement({ elementIdToFocus: sections[sectionIndex].anchorId, elementIdToScrollTo: TAB_LIST_ID })
  }

  return (
    <div>
      <div id={TAB_LIST_ID} className={styles.tabList} role="tablist" aria-label="Reflection questions">
        {sections.map((section, sectionIndex) => {
          const isSelected = sectionIndex === selectedIndex
          return (
            <button
              key={section.anchorId}
              ref={(tabElement) => {
                tabElementsRef.current[sectionIndex] = tabElement
              }}
              id={tabIdFor(section)}
              className={styles.tab}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={section.anchorId}
              aria-label={`Question ${sectionIndex + 1}: ${section.heading}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedIndex(sectionIndex)}
              onKeyDown={handleTabKeyDown}
            >
              <span className={styles.tabWord}>Question</span>
              <span className={styles.tabNumber}>{sectionIndex + 1}</span>
            </button>
          )
        })}
      </div>

      <PixelCard accentTone="green" className={styles.answerSheet}>
        {sections.map((section, sectionIndex) => (
          <section
            key={section.anchorId}
            id={section.anchorId}
            className={styles.answerPanel}
            role="tabpanel"
            aria-labelledby={tabIdFor(section)}
            tabIndex={0}
            hidden={sectionIndex !== selectedIndex}
          >
            <p className={styles.answerPosition}>
              <span className={styles.answerPositionNumber}>{sectionIndex + 1}</span>
              <span className="mono-label">of {sections.length}</span>
            </p>
            <div className={styles.answer}>
              <h2>{section.heading}</h2>
              <Prose paragraphs={section.paragraphs} placeholderPrompt={section.placeholderPrompt} />
            </div>
          </section>
        ))}

        <nav className={styles.pager} aria-label="Previous and next question">
          {selectedIndex > 0 && (
            <div className={styles.previousButton}>
              <PixelButton variant="secondary" onClick={() => openAnswerFromItsStart(selectedIndex - 1)}>
                <PagerButtonText directionLabel="Previous" section={sections[selectedIndex - 1]} />
              </PixelButton>
            </div>
          )}
          {selectedIndex < sections.length - 1 && (
            <div className={styles.nextButton}>
              <PixelButton onClick={() => openAnswerFromItsStart(selectedIndex + 1)}>
                <PagerButtonText directionLabel="Next" section={sections[selectedIndex + 1]} />
              </PixelButton>
            </div>
          )}
        </nav>
      </PixelCard>
    </div>
  )
}

function PagerButtonText({ directionLabel, section }: { directionLabel: 'Previous' | 'Next'; section: ReflectionSection }) {
  return (
    <span className={styles.pagerButtonText}>
      <span>
        {directionLabel}
        <span className="visually-hidden">: </span>
      </span>
      <span className={styles.pagerQuestion}>{section.heading}</span>
    </span>
  )
}
