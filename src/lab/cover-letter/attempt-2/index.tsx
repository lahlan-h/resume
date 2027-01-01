import type { ReactNode } from 'react'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { coverLetter } from '../../../content/coverLetter'
import { profile } from '../../../content/profile'
import type { StarAnswer } from '../../../content/types'
import styles from './CoverLetterStarCards.module.css'
import { CriterionCard } from './CriterionCard'
import { CriterionJumpRail } from './CriterionJumpRail'

const EMPTY_STAR_ANSWER: StarAnswer = { selectionCriterion: '', situation: [], task: [], action: [], result: [] }

/** Shown only while the content file has no answers, so the layout can be judged. */
const PLACEHOLDER_STAR_ANSWERS: StarAnswer[] = [EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER]

type LabelledCardProps = {
  heading: string
  headingElementId: string
  elevation: 'raised' | 'flat'
  children: ReactNode
}

function LabelledCard({ heading, headingElementId, elevation, children }: LabelledCardProps) {
  return (
    <PixelCard as="section" elevation={elevation} aria-labelledby={headingElementId} className={styles.labelledCard}>
      <h2 id={headingElementId} className={styles.labelledCardHeading}>
        {heading}
      </h2>
      <div className="stack">{children}</div>
    </PixelCard>
  )
}

export default function CoverLetterStarCards() {
  const { jobAdvertisement, openingParagraphs, closingParagraphs } = coverLetter
  const starAnswers = coverLetter.starAnswers.length > 0 ? coverLetter.starAnswers : PLACEHOLDER_STAR_ANSWERS
  const cardElementIds = starAnswers.map((_, criterionIndex) => `star-card-${criterionIndex + 1}`)

  return (
    <div className={styles.page}>
      <h1>Cover letter</h1>

      <LabelledCard heading="Position" headingElementId="cover-letter-position" elevation="raised">
        {jobAdvertisement ? (
          <>
            <div>
              <p className={styles.positionTitle}>{jobAdvertisement.positionTitle}</p>
              <p className={styles.organisation}>{jobAdvertisement.organisation}</p>
            </div>
            {jobAdvertisement.sourceUrl && (
              <div>
                <PixelButton variant="secondary" externalUrl={jobAdvertisement.sourceUrl}>
                  View advertisement
                </PixelButton>
              </div>
            )}
          </>
        ) : (
          <Placeholder prompt="Add the assigned job advertisement: position title, organisation and link." />
        )}
      </LabelledCard>

      <LabelledCard heading="Opening" headingElementId="cover-letter-opening" elevation="flat">
        <Prose paragraphs={openingParagraphs} placeholderPrompt="Opening paragraphs of the letter." />
      </LabelledCard>

      <section className={styles.criteriaSection} aria-labelledby="cover-letter-criteria">
        <h2 id="cover-letter-criteria">Selection criteria</h2>
        <div className={styles.railAndCards}>
          <CriterionJumpRail starAnswers={starAnswers} cardElementIds={cardElementIds} />
          <ol className={styles.criterionList}>
            {starAnswers.map((starAnswer, criterionIndex) => (
              <li key={cardElementIds[criterionIndex]}>
                <CriterionCard
                  starAnswer={starAnswer}
                  criterionNumber={criterionIndex + 1}
                  cardElementId={cardElementIds[criterionIndex]}
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <LabelledCard heading="Closing" headingElementId="cover-letter-closing" elevation="flat">
        <Prose paragraphs={closingParagraphs} placeholderPrompt="Closing paragraphs of the letter." />
        <p className={styles.authorName}>{profile.fullName}</p>
      </LabelledCard>
    </div>
  )
}
