import { Placeholder } from '../../../components/Placeholder'
import type { CoverLetter } from '../../../content/types'
import { GutterRow } from './GutterRow'
import styles from './LetterSheet.module.css'

/** The job this letter answers, set out like the reference lines at the top of a letter. */
export function JobDetails({ jobAdvertisement }: { jobAdvertisement: CoverLetter['jobAdvertisement'] }) {
  if (!jobAdvertisement) {
    return (
      <GutterRow gutterContent={<span className="mono-label">Job</span>}>
        <Placeholder prompt="The assigned job advertisement: position title, organisation and a link to it." />
      </GutterRow>
    )
  }
  return (
    <dl className={styles.jobDetails}>
      <div className={styles.gutterRow}>
        <dt className="mono-label">Position</dt>
        <dd className={styles.positionTitle}>{jobAdvertisement.positionTitle}</dd>
      </div>
      <div className={styles.gutterRow}>
        <dt className="mono-label">Organisation</dt>
        <dd className={styles.jobDetail}>{jobAdvertisement.organisation}</dd>
      </div>
      {jobAdvertisement.sourceUrl && (
        <div className={styles.gutterRow}>
          <dt className="mono-label">Source</dt>
          <dd className={styles.jobDetail}>
            <a className={styles.advertisementLink} href={jobAdvertisement.sourceUrl}>View the job advertisement</a>
          </dd>
        </div>
      )}
    </dl>
  )
}
