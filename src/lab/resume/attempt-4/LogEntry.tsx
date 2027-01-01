import { useId, type ReactNode } from 'react'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { RichTextString } from '../../../content/types'
import { formatDateRange, type YearMonth } from '../../../lib/dates'
import styles from './CharacterSheet.module.css'

type LogEntryProps = {
  title: string
  /** The organisation, institution or role shown under the title. */
  subtitle?: string
  location?: string
  startDate: YearMonth
  endDate?: YearMonth
  children: ReactNode
}

/** One dated record in a log panel. */
export function LogEntry({ title, subtitle, location, startDate, endDate, children }: LogEntryProps) {
  const titleId = useId()
  return (
    <li className={styles.logEntry}>
      <article className={styles.logEntryContent} aria-labelledby={titleId}>
        <header className={styles.logEntryHeader}>
          <time className={styles.dateTag} dateTime={startDate}>
            {formatDateRange(startDate, endDate)}
          </time>
          <h3 id={titleId} className={styles.logEntryTitle}>
            {title}
          </h3>
          {(subtitle || location) && (
            <p className={styles.logEntrySubtitle}>
              {subtitle && <span className={styles.subtitleName}>{subtitle}</span>}
              {location && <span className={styles.location}>{location}</span>}
            </p>
          )}
        </header>
        <div className={styles.logEntryDetails}>{children}</div>
      </article>
    </li>
  )
}

export function DotPoints({ dotPoints, placeholderPrompt }: { dotPoints: RichTextString[]; placeholderPrompt: string }) {
  if (dotPoints.length === 0) return <Placeholder prompt={placeholderPrompt} />
  return (
    <ul className={styles.dotPoints}>
      {dotPoints.map((dotPoint, dotPointIndex) => (
        <li key={dotPointIndex} className={styles.dotPoint}>
          <RichText text={dotPoint} />
        </li>
      ))}
    </ul>
  )
}

export function Technologies({ technologies }: { technologies: string[] }) {
  if (technologies.length === 0) return <Placeholder prompt="Technologies used." />
  return (
    <ul className={styles.technologies} aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology} className={styles.technologyChip}>
          {technology}
        </li>
      ))}
    </ul>
  )
}
