import { useId } from 'react'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from '../../../components/accentTone'
import { ContentBlocks } from '../../../components/ContentBlocks'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { TimelineEntry, TimelineEntryType } from '../../../content/types'
import { formatYearMonth } from '../../../lib/dates'
import windowStyles from './desktopWindow.module.css'
import { PixelIcon } from './PixelIcon'
import styles from './TimelineEntryWindow.module.css'
import { WindowTitleBar } from './WindowTitleBar'

const TIMELINE_ENTRY_TYPE_LABELS: Record<TimelineEntryType, string> = {
  project: 'Project',
  experience: 'Experience',
  random: 'Random stuff',
}

export function TimelineEntryWindow({ entry }: { entry: TimelineEntry }) {
  const titleElementId = useId()
  return (
    <article
      className={`${windowStyles.window} tone-${ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entry.type]}`}
      aria-labelledby={titleElementId}
    >
      <WindowTitleBar iconName={entry.type} label={TIMELINE_ENTRY_TYPE_LABELS[entry.type]}>
        <time dateTime={entry.date}>{formatYearMonth(entry.date)}</time>
      </WindowTitleBar>
      <div className={styles.entryBody}>
        <div className={styles.titleRow}>
          {entry.icon && (
            <span className={styles.iconTile} aria-hidden="true">
              {entry.icon}
            </span>
          )}
          <h3 id={titleElementId} className={styles.entryTitle}>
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
        <div className={styles.documentPane}>
          <div className={styles.documentPaneLabel}>
            <PixelIcon iconName="document" />
            Write-up
          </div>
          <div className={styles.documentPaneContent}>
            <ContentBlocks blocks={entry.body} placeholderPrompt="Blog-style write-up with text and images." />
          </div>
        </div>
      </div>
    </article>
  )
}
