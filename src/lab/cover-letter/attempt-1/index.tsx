import { PixelCard } from '../../../components/PixelCard'
import { Prose } from '../../../components/RichText'
import { coverLetter } from '../../../content/coverLetter'
import { profile } from '../../../content/profile'
import { GutterRow } from './GutterRow'
import { JobDetails } from './JobDetails'
import { Letterhead } from './Letterhead'
import styles from './LetterSheet.module.css'
import { SelectionCriteria } from './SelectionCriteria'
import { PLACEHOLDER_STAR_ANSWERS } from './starParts'

export default function LetterSheetCoverLetter() {
  const { jobAdvertisement, openingParagraphs, starAnswers, closingParagraphs } = coverLetter
  return (
    <div className={styles.page}>
      <PixelCard className={styles.sheet}>
        <Letterhead />
        <div className={styles.letterBody}>
          <JobDetails jobAdvertisement={jobAdvertisement} />
          <section aria-labelledby="letter-sheet-opening">
            <h2 id="letter-sheet-opening" className="visually-hidden">
              Opening
            </h2>
            <GutterRow>
              <Prose paragraphs={openingParagraphs} placeholderPrompt="Opening paragraphs: the role you are applying for and why." />
            </GutterRow>
          </section>
          <SelectionCriteria starAnswers={starAnswers.length > 0 ? starAnswers : PLACEHOLDER_STAR_ANSWERS} />
          <section className={styles.closing} aria-labelledby="letter-sheet-closing">
            <h2 id="letter-sheet-closing" className="visually-hidden">
              Closing
            </h2>
            <GutterRow>
              <Prose paragraphs={closingParagraphs} placeholderPrompt="Closing paragraphs: how you want to finish the letter." />
              <p className={styles.closingName}>{profile.fullName}</p>
            </GutterRow>
          </section>
        </div>
      </PixelCard>
    </div>
  )
}
