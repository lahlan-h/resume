import { useId, useRef } from 'react'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from '../../../components/accentTone'
import { Badge } from '../../../components/Badge'
import { ContentBlocks } from '../../../components/ContentBlocks'
import { PixelButton } from '../../../components/PixelButton'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { TimelineEntry, TimelineEntryType } from '../../../content/types'
import { formatYearMonth } from '../../../lib/dates'
import { EntryTypeIcon } from './EntryTypeIcon'
import styles from './FoldOutEntry.module.css'

const ENTRY_TYPE_LABELS: Record<TimelineEntryType, string> = {
  project: 'Project',
  experience: 'Experience',
  random: 'Random stuff',
}

type FoldOutEntryProps = {
  entry: TimelineEntry
  sideOfLine: 'left' | 'right'
  isWriteUpOpen: boolean
  onWriteUpOpenChange: (isOpen: boolean) => void
}

/** A compact card beside the line. Its write-up unfolds below as a sheet across the full timeline width. */
export function FoldOutEntry({ entry, sideOfLine, isWriteUpOpen, onWriteUpOpenChange }: FoldOutEntryProps) {
  const titleId = useId()
  const writeUpSheetId = useId()
  const cardRef = useRef<HTMLDivElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const accentTone = ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entry.type]

  /* The sheet can be several screens tall, so closing from its far end must return the reader to the card. */
  function closeFromInsideSheet() {
    toggleButtonRef.current?.focus({ preventScroll: true })
    cardRef.current?.scrollIntoView({ block: 'nearest' })
    onWriteUpOpenChange(false)
  }

  return (
    <article
      className={`${styles.entry} ${styles[sideOfLine]} ${isWriteUpOpen ? styles.open : ''} tone-${accentTone}`}
      aria-labelledby={titleId}
    >
      <div className={styles.dateAndType}>
        <time className={styles.date} dateTime={entry.date}>
          {formatYearMonth(entry.date)}
        </time>
        <Badge accentTone={accentTone}>{ENTRY_TYPE_LABELS[entry.type]}</Badge>
      </div>
      <div className={styles.lineNode}>
        <EntryTypeIcon entryType={entry.type} />
      </div>

      <div ref={cardRef} className={styles.card}>
        <div className={styles.summary}>
          <div className={styles.titleRow}>
            {entry.icon && (
              <span className={styles.titleIcon} aria-hidden="true">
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
            <Placeholder prompt="Blurb: one or two sentences on what this was." />
          )}
        </div>
        <button
          ref={toggleButtonRef}
          className={styles.toggle}
          type="button"
          aria-expanded={isWriteUpOpen}
          aria-controls={writeUpSheetId}
          onClick={() => onWriteUpOpenChange(!isWriteUpOpen)}
        >
          <span>
            Write-up<span className="visually-hidden">: {entry.title}</span>
          </span>
          {/* aria-expanded already announces the state. */}
          <span className={styles.toggleState} aria-hidden="true">
            {isWriteUpOpen ? 'Close' : 'Open'}
            <span className={styles.plusOrMinus} />
          </span>
        </button>
      </div>

      <div id={writeUpSheetId} className={styles.sheet} hidden={!isWriteUpOpen}>
        <div className={styles.writeUp}>
          <ContentBlocks blocks={entry.body} placeholderPrompt="Write-up: the longer story, with text and images." />
        </div>
        {entry.body.length > 0 && (
          <div className={styles.sheetAside}>
            <div className={styles.sheetAsideContent}>
              <p className="mono-label">{entry.title}</p>
              <PixelButton variant="secondary" onClick={closeFromInsideSheet}>
                Close write-up<span className="visually-hidden">: {entry.title}</span>
              </PixelButton>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
