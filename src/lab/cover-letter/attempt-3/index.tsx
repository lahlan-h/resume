import { useId, useState } from 'react'
import { flushSync } from 'react-dom'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { coverLetter } from '../../../content/coverLetter'
import { profile } from '../../../content/profile'
import type { StarAnswer } from '../../../content/types'
import styles from './CoverLetterCriteriaIndex.module.css'
import { CriterionFoldOut } from './CriterionFoldOut'
import { PixelIcon } from './PixelIcon'

const EMPTY_STAR_ANSWER: StarAnswer = { selectionCriterion: '', situation: [], task: [], action: [], result: [] }
const PLACEHOLDER_STAR_ANSWERS = [EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER]

/** Plain hash links would make HashRouter leave the page, so jumps move scroll and focus by hand. */
function scrollToAndFocus(elementId: string) {
  const targetElement = document.getElementById(elementId)
  if (!targetElement) throw new Error(`No element with id "${elementId}" to jump to`)
  targetElement.focus({ preventScroll: true })
  targetElement.scrollIntoView({ block: 'start' })
}

export default function CoverLetterCriteriaIndex() {
  const { jobAdvertisement, openingParagraphs, closingParagraphs } = coverLetter
  const starAnswers = coverLetter.starAnswers.length > 0 ? coverLetter.starAnswers : PLACEHOLDER_STAR_ANSWERS

  const pageElementId = useId()
  const indexHeadingId = `${pageElementId}-index`
  const disclosureButtonIdFor = (criterionIndex: number) => `${pageElementId}-criterion-${criterionIndex + 1}`

  const [criterionOpenStates, setCriterionOpenStates] = useState(() =>
    starAnswers.map((_, criterionIndex) => criterionIndex === 0),
  )
  const areAllCriteriaOpen = criterionOpenStates.every(Boolean)

  const setCriterionOpen = (changedCriterionIndex: number, isOpen: boolean) =>
    setCriterionOpenStates((previousOpenStates) =>
      previousOpenStates.map((wasOpen, criterionIndex) => (criterionIndex === changedCriterionIndex ? isOpen : wasOpen)),
    )

  const openAndJumpToCriterion = (criterionIndex: number) => {
    // The browser limits scrolling to the current page height, so the opened answer must be rendered before the jump.
    flushSync(() => setCriterionOpen(criterionIndex, true))
    scrollToAndFocus(disclosureButtonIdFor(criterionIndex))
  }

  return (
    <div className={styles.page}>
      <h1>Cover letter</h1>

      <PixelCard as="section" className={styles.labelledCard} aria-labelledby={`${pageElementId}-job`}>
        <h2 id={`${pageElementId}-job`}>The job</h2>
        {jobAdvertisement ? (
          <div className={styles.jobDetails}>
            <p className={styles.positionTitle}>{jobAdvertisement.positionTitle}</p>
            <p>{jobAdvertisement.organisation}</p>
            {jobAdvertisement.sourceUrl && <a href={jobAdvertisement.sourceUrl}>View the job advertisement</a>}
          </div>
        ) : (
          <Placeholder prompt="Add the assigned job advertisement: position title, organisation and link." />
        )}
      </PixelCard>

      <nav className={styles.criteriaIndex} aria-labelledby={indexHeadingId}>
        <h2 id={indexHeadingId} className={styles.criteriaIndexHeading} tabIndex={-1}>
          Criteria index
        </h2>
        <ol className={styles.criteriaIndexList}>
          {starAnswers.map(({ selectionCriterion }, criterionIndex) => (
            <li key={criterionIndex}>
              <button type="button" className={styles.criteriaIndexButton} onClick={() => openAndJumpToCriterion(criterionIndex)}>
                <span className={`${styles.numberTile} ${criterionOpenStates[criterionIndex] ? styles.numberTileOpen : ''}`}>
                  {criterionIndex + 1}
                </span>
                {selectionCriterion ? (
                  <span className={styles.criterionText}>{selectionCriterion}</span>
                ) : (
                  <span className={styles.emptyIndexEntry}>
                    <span className="placeholder__label">Placeholder</span> Selection criterion {criterionIndex + 1}
                  </span>
                )}
                <PixelIcon iconName="arrowDown" />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <PixelCard as="section" className={styles.labelledCard} aria-labelledby={`${pageElementId}-opening`}>
        <h2 id={`${pageElementId}-opening`}>Opening</h2>
        <Prose paragraphs={openingParagraphs} placeholderPrompt="Opening paragraphs: the role you are applying for and why." />
      </PixelCard>

      <section className={styles.criteria} aria-labelledby={`${pageElementId}-criteria`}>
        <header className={styles.criteriaHeader}>
          <h2 id={`${pageElementId}-criteria`}>Selection criteria</h2>
          <PixelButton variant="secondary" onClick={() => setCriterionOpenStates(starAnswers.map(() => !areAllCriteriaOpen))}>
            {areAllCriteriaOpen ? 'Close all' : 'Open all'}
          </PixelButton>
        </header>
        <nav className={styles.jumpRail} aria-label="Jump between criteria">
          <ol className={styles.jumpRailList}>
            {starAnswers.map((_, criterionIndex) => (
              <li key={criterionIndex}>
                <button
                  type="button"
                  className={`${styles.jumpRailButton} ${criterionOpenStates[criterionIndex] ? styles.jumpRailButtonOpen : ''}`}
                  onClick={() => openAndJumpToCriterion(criterionIndex)}
                >
                  <span className="visually-hidden">Go to criterion </span>
                  {criterionIndex + 1}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className={styles.jumpRailButton} onClick={() => scrollToAndFocus(indexHeadingId)}>
            <span className="visually-hidden">Back to criteria index</span>
            <PixelIcon iconName="arrowUp" />
          </button>
        </nav>
        <div className={styles.foldOuts}>
          {starAnswers.map((starAnswer, criterionIndex) => (
            <CriterionFoldOut
              key={criterionIndex}
              starAnswer={starAnswer}
              criterionNumber={criterionIndex + 1}
              disclosureButtonId={disclosureButtonIdFor(criterionIndex)}
              isOpen={criterionOpenStates[criterionIndex]}
              onToggle={() => setCriterionOpen(criterionIndex, !criterionOpenStates[criterionIndex])}
            />
          ))}
        </div>
      </section>

      <PixelCard as="section" className={styles.labelledCard} aria-labelledby={`${pageElementId}-closing`}>
        <h2 id={`${pageElementId}-closing`}>Closing</h2>
        <div className={styles.closingContent}>
          <Prose paragraphs={closingParagraphs} placeholderPrompt="Closing paragraphs: what you would like to happen next." />
          <p className={styles.signatureName}>{profile.fullName}</p>
        </div>
      </PixelCard>
    </div>
  )
}
