import type { AccentTone } from '../../../components/accentTone'
import { Badge } from '../../../components/Badge'
import type { RichTextString } from '../../../content/types'
import type { YearMonth } from '../../../lib/dates'
import { DateRange } from './DateRange'
import { DotPoints } from './DotPoints'
import styles from './SidebarSplit.module.css'

type ResumeEntryCardProps = {
  title: string
  /** The organisation for a job, or the role held for a project. */
  subtitle?: string
  location?: string
  startDate: YearMonth
  endDate?: YearMonth
  technologies: string[]
  highlights: RichTextString[]
  accentTone: AccentTone
}

export function ResumeEntryCard({
  title,
  subtitle,
  location,
  startDate,
  endDate,
  technologies,
  highlights,
  accentTone,
}: ResumeEntryCardProps) {
  return (
    <article className={styles.entryCard}>
      <header className={styles.entryHeader}>
        <div className={styles.entryTitles}>
          <h3 className={styles.entryTitle}>{title}</h3>
          {subtitle && <p className={styles.entrySubtitle}>{subtitle}</p>}
          {location && <p className={styles.entryLocation}>{location}</p>}
        </div>
        <DateRange startDate={startDate} endDate={endDate} />
      </header>
      <div className={styles.entryBody}>
        {technologies.length > 0 && (
          <ul className={styles.technologies} aria-label="Technologies">
            {technologies.map((technology) => (
              <li key={technology}>
                <Badge accentTone={accentTone}>{technology}</Badge>
              </li>
            ))}
          </ul>
        )}
        <DotPoints points={highlights} placeholderPrompt="Dot points: what you did and the outcome." />
      </div>
    </article>
  )
}
