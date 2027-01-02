import { useId } from 'react'
import { Badge } from '../../components/Badge'
import { ContentBlocks } from '../../components/ContentBlocks'
import { PixelCard } from '../../components/PixelCard'
import { Placeholder } from '../../components/Placeholder'
import { RichText } from '../../components/RichText'
import type { TimelineEntry, TimelineEntryType } from '../../content/types'
import { formatDateRange, formatYearMonth } from '../../lib/dates'
import styles from './OpenEntryCard.module.css'

const ENTRY_TYPE_LABELS: Record<TimelineEntryType, string> = {
  project: 'Project',
  experience: 'Experience',
  random: 'Random stuff',
}

/** 'Aug 2023' for a single month, 'Oct 2026 – Nov 2026' for a span, 'Aug 2026 – Present' while still going. */
function formatTimelineEntryDates({ date, endDate }: TimelineEntry): string {
  if (endDate === undefined) return formatYearMonth(date)
  return formatDateRange(date, endDate === 'present' ? undefined : endDate)
}

/** Takes its accent colour from the tone class on the timeline item around it. */
export function OpenEntryCard({ entry }: { entry: TimelineEntry }) {
  const titleId = useId()
  return (
    <PixelCard as="article" aria-labelledby={titleId} className={styles.card}>
      <header className={styles.header}>
        <div className="timeline-entry-card__meta">
          <Badge>{ENTRY_TYPE_LABELS[entry.type]}</Badge>
          <time className="mono-label" dateTime={entry.date}>
            {formatTimelineEntryDates(entry)}
          </time>
        </div>
        <div className={styles.titleRow}>
          {entry.icon && (
            <span className={styles.icon} aria-hidden="true">
              {entry.icon}
            </span>
          )}
          <h4 id={titleId} className={styles.title}>{entry.title}</h4>
        </div>
      </header>
      {entry.blurb ? (
        <p>
          <RichText text={entry.blurb} />
        </p>
      ) : (
        <Placeholder prompt="Short blurb: one or two sentences." />
      )}
      <PixelCard elevation="flat" className={styles.writeUpBox}>
        <ContentBlocks blocks={entry.body} placeholderPrompt="Write-up: blog-style text and images." />
      </PixelCard>
    </PixelCard>
  )
}
