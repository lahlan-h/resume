import { useId } from 'react'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from '../../../components/accentTone'
import { Badge } from '../../../components/Badge'
import { ContentBlocks } from '../../../components/ContentBlocks'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { TimelineEntry, TimelineEntryType } from '../../../content/types'
import { formatYearMonth } from '../../../lib/dates'
import styles from './WideWriteUpEntry.module.css'

const ENTRY_TYPE_LABELS: Record<TimelineEntryType, string> = {
  project: 'Project',
  experience: 'Experience',
  random: 'Random stuff',
}

/**
 * A half-width header beside the line, opening into a wide write-up panel that crosses it.
 * The two share one outline, like a folder and its tab, so a panel always reads as its header's.
 */
export function WideWriteUpEntry({ entry, headerSide }: { entry: TimelineEntry; headerSide: 'left' | 'right' }) {
  const titleId = useId()
  const accentTone = ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entry.type]
  const headerSideClass = headerSide === 'right' ? styles.headerOnRight : ''
  return (
    <article className={`tone-${accentTone} ${styles.entry} ${headerSideClass}`} aria-labelledby={titleId}>
      <div className={styles.headerRow}>
        <header className={styles.header}>
          <div className={styles.typeAndDate}>
            <Badge accentTone={accentTone}>{ENTRY_TYPE_LABELS[entry.type]}</Badge>
            <time className="mono-label" dateTime={entry.date}>
              {formatYearMonth(entry.date)}
            </time>
          </div>
          <div className={styles.titleRow}>
            {entry.icon && (
              <span className={styles.icon} aria-hidden="true">
                {entry.icon}
              </span>
            )}
            <h3 id={titleId} className={styles.title}>
              {entry.title}
            </h3>
          </div>
          {entry.blurb ? (
            <p>
              <RichText text={entry.blurb} />
            </p>
          ) : (
            <Placeholder prompt="Short blurb: one or two sentences on what this was." />
          )}
        </header>
      </div>
      <div className={styles.writeUpRow}>
        <div className={styles.writeUpPanel}>
          <ContentBlocks blocks={entry.body} placeholderPrompt="Blog-style write-up with text and images." />
        </div>
      </div>
    </article>
  )
}
