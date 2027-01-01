import type { ReactNode } from 'react'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { coverLetter } from '../../../content/coverLetter'
import { profile } from '../../../content/profile'
import type { CoverLetter, StarAnswer } from '../../../content/types'
import styles from './CoverLetterLedger.module.css'
import { CLOSING_ROW_ID, CRITERIA_HEADING_ID, criterionRowId, JumpButton } from './JumpButton'
import { LedgerRow, RESPONSE_COLUMN_HEADING } from './LedgerRow'

const EMPTY_STAR_ANSWER: StarAnswer = { selectionCriterion: '', situation: [], task: [], action: [], result: [] }

/** Shown only while the content file has no answers, so the layout can be judged. */
const PLACEHOLDER_STAR_ANSWERS = [EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER]

/** A labelled row outside the criteria, on the same two columns as the ledger. */
function LetterRow({ heading, rowId, children }: { heading: string; rowId: string; children: ReactNode }) {
  const headingId = `${rowId}-heading`
  return (
    <section id={rowId} className={styles.row} aria-labelledby={headingId} tabIndex={-1}>
      <div className={styles.letterRowLabel}>
        <h2 id={headingId}>{heading}</h2>
      </div>
      <div className={styles.letterRowBody}>{children}</div>
    </section>
  )
}

function JobAdvertisementDetails({ jobAdvertisement }: Pick<CoverLetter, 'jobAdvertisement'>) {
  if (!jobAdvertisement) {
    return <Placeholder prompt="Position title, organisation and link from the assigned job advertisement." />
  }
  return (
    <>
      <p className={styles.positionTitle}>{jobAdvertisement.positionTitle}</p>
      <p>{jobAdvertisement.organisation}</p>
      {jobAdvertisement.sourceUrl && (
        <p>
          <a href={jobAdvertisement.sourceUrl}>View the job advertisement</a>
        </p>
      )}
    </>
  )
}

export default function CoverLetterLedgerPage() {
  const { jobAdvertisement, openingParagraphs, closingParagraphs } = coverLetter
  const starAnswers = coverLetter.starAnswers.length > 0 ? coverLetter.starAnswers : PLACEHOLDER_STAR_ANSWERS

  return (
    <div className={styles.page}>
      <h1>Cover letter</h1>

      <div className={styles.sheet}>
        <LetterRow heading="The job" rowId="cover-letter-job">
          <JobAdvertisementDetails jobAdvertisement={jobAdvertisement} />
        </LetterRow>
        <LetterRow heading="Opening" rowId="cover-letter-opening">
          <Prose paragraphs={openingParagraphs} placeholderPrompt="Opening paragraphs: the role, and why you are applying." />
        </LetterRow>
      </div>

      <section className={styles.criteriaSection} aria-labelledby={CRITERIA_HEADING_ID}>
        <div className={styles.criteriaHeader}>
          <h2 id={CRITERIA_HEADING_ID} className={styles.criteriaHeading} tabIndex={-1}>
            Selection criteria
          </h2>
          <nav className={styles.criteriaJumpList} aria-label="Selection criteria">
            <span className="mono-label">Jump to</span>
            <ol>
              {starAnswers.map((_, answerIndex) => (
                <li key={answerIndex}>
                  <JumpButton targetElementId={criterionRowId(answerIndex + 1)}>
                    <span className="visually-hidden">Criterion </span>
                    {answerIndex + 1}
                  </JumpButton>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className={styles.sheet}>
          <div className={styles.columnHeadings}>
            <p className={styles.criterionColumnHeading}>The job asks for</p>
            <p className={styles.responseColumnHeading}>{RESPONSE_COLUMN_HEADING}</p>
          </div>
          {starAnswers.map((starAnswer, answerIndex) => (
            <LedgerRow
              key={answerIndex}
              starAnswer={starAnswer}
              criterionNumber={answerIndex + 1}
              criterionCount={starAnswers.length}
            />
          ))}
        </div>
      </section>

      <div className={styles.sheet}>
        <LetterRow heading="Closing" rowId={CLOSING_ROW_ID}>
          <Prose paragraphs={closingParagraphs} placeholderPrompt="Closing paragraphs: how you want to end the letter." />
          <p className={styles.applicantName}>{profile.fullName}</p>
        </LetterRow>
      </div>
    </div>
  )
}
