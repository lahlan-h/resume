import { useId } from 'react'
import { Badge } from '../../../components/Badge'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { AccentTone } from '../../../components/accentTone'
import type { RichTextString } from '../../../content/types'
import { formatDateRange, type YearMonth } from '../../../lib/dates'
import styles from './DateRail.module.css'

type DatedRailItemProps = {
  title: string
  subtitle?: string
  location?: string
  startDate: YearMonth
  endDate?: YearMonth
  accentTone: AccentTone
  /** Omit for items that have no technologies field at all, such as education. */
  technologies?: string[]
  dotPoints: RichTextString[]
  dotPointsPlaceholderPrompt: string
}

/** Date in the gutter, square node on the rail, and a card joined to the node. */
export function DatedRailItem({
  title,
  subtitle,
  location,
  startDate,
  endDate,
  accentTone,
  technologies,
  dotPoints,
  dotPointsPlaceholderPrompt,
}: DatedRailItemProps) {
  const titleId = useId()
  return (
    <li>
      <article className={styles.datedItem} aria-labelledby={titleId}>
        <time className={styles.dateRange} dateTime={startDate}>
          {formatDateRange(startDate, endDate)}
        </time>
        <span className={styles.itemNode} aria-hidden="true" />
        <PixelCard className={styles.itemCard} accentTone={accentTone}>
          <header className={styles.itemHeader}>
            <h3 id={titleId}>{title}</h3>
            {(subtitle || location) && (
              <div className={styles.itemSubheading}>
                {subtitle && <p className={styles.itemSubtitle}>{subtitle}</p>}
                {location && <p className={styles.itemLocation}>{location}</p>}
              </div>
            )}
          </header>
          {technologies && <TechnologyList technologies={technologies} accentTone={accentTone} />}
          {dotPoints.length === 0 ? (
            <Placeholder prompt={dotPointsPlaceholderPrompt} />
          ) : (
            <ul className={styles.dotPoints}>
              {dotPoints.map((dotPoint, dotPointIndex) => (
                <li key={dotPointIndex}>
                  <RichText text={dotPoint} />
                </li>
              ))}
            </ul>
          )}
        </PixelCard>
      </article>
    </li>
  )
}

function TechnologyList({ technologies, accentTone }: { technologies: string[]; accentTone: AccentTone }) {
  if (technologies.length === 0) return <Placeholder prompt="List the technologies used." />
  return (
    <ul className={styles.technologies} aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology}>
          <Badge accentTone={accentTone}>{technology}</Badge>
        </li>
      ))}
    </ul>
  )
}
