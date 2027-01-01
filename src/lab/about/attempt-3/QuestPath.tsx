import { useId, type CSSProperties } from 'react'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from '../../../components/accentTone'
import { ContentBlocks } from '../../../components/ContentBlocks'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import { groupTimelineEntriesByYear } from '../../../components/Timeline'
import { timelineEntries } from '../../../content/timeline'
import type { TimelineEntry, TimelineEntryType } from '../../../content/types'
import { formatYearMonth } from '../../../lib/dates'
import { EntryTypeIcon, YearMarkerDisc } from './PixelArt'
import styles from './QuestPath.module.css'

const ENTRY_TYPE_LABELS: Record<TimelineEntryType, string> = {
  project: 'Project',
  experience: 'Experience',
  random: 'Random stuff',
}

const ENTRY_TYPES_IN_KEY_ORDER: TimelineEntryType[] = ['project', 'experience', 'random']

type PathStage = { year: number; entries: { entry: TimelineEntry; side: 'left' | 'right' }[] }

/** One stage per calendar year from the first entry to the last, keeping years that have no entries. */
function buildPathStages(entries: TimelineEntry[]): PathStage[] {
  const yearGroups = groupTimelineEntriesByYear(entries)
  if (yearGroups.length === 0) return []
  const earliestYear = yearGroups[0].year
  const latestYear = yearGroups[yearGroups.length - 1].year
  let entryPosition = 0
  return Array.from({ length: latestYear - earliestYear + 1 }, (_, yearOffset) => {
    const year = earliestYear + yearOffset
    const entriesInYear = yearGroups.find((yearGroup) => yearGroup.year === year)?.entries ?? []
    return {
      year,
      entries: entriesInYear.map((entry) => ({ entry, side: entryPosition++ % 2 === 0 ? 'left' : 'right' })),
    }
  })
}

function toneClassName(entryType: TimelineEntryType): string {
  return `tone-${ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entryType]}`
}

function QuestCard({ entry }: { entry: TimelineEntry }) {
  const entryTitleId = useId()
  return (
    <article className={styles.card} aria-labelledby={entryTitleId}>
      <p className={styles.cardBar}>
        <span>{ENTRY_TYPE_LABELS[entry.type]}</span>
        <time dateTime={entry.date}>{formatYearMonth(entry.date)}</time>
      </p>
      <div className={styles.cardContent}>
        <h4 id={entryTitleId} className={styles.cardTitle}>
          {entry.icon && (
            <span className={styles.cardTitleIcon} aria-hidden="true">
              {entry.icon}
            </span>
          )}
          <span>{entry.title}</span>
        </h4>
        {entry.blurb ? (
          <p>
            <RichText text={entry.blurb} />
          </p>
        ) : (
          <Placeholder prompt="Short blurb: one or two sentences on what this was." />
        )}
        <div className={styles.journalPage}>
          <ContentBlocks blocks={entry.body} placeholderPrompt="Blog-style write-up with text and images." />
        </div>
      </div>
    </article>
  )
}

function StageMarker({ year, hasEntries }: { year: number; hasEntries: boolean }) {
  return (
    <h3 className={`${styles.stageMarker} ${hasEntries ? '' : styles.stageMarkerEmpty}`}>
      <YearMarkerDisc hasEntries={hasEntries} />
      <span className={styles.stageMarkerYear}>{year}</span>
      {!hasEntries && <span className="visually-hidden"> (no entries)</span>}
    </h3>
  )
}

/** The timeline as a map path: a key at the trailhead, a stage marker per year, a waypoint per entry. */
export function QuestPath() {
  return (
    <section className={styles.map} aria-labelledby="quest-log-timeline-heading">
      <header className={styles.mapKey}>
        <h2 id="quest-log-timeline-heading">Timeline</h2>
        <ul className={styles.mapKeyList} aria-label="Entry types">
          {ENTRY_TYPES_IN_KEY_ORDER.map((entryType) => (
            <li key={entryType} className={`${styles.mapKeyItem} ${toneClassName(entryType)}`}>
              <span className={styles.mapKeyIcon}>
                <EntryTypeIcon entryType={entryType} />
              </span>
              {ENTRY_TYPE_LABELS[entryType]}
            </li>
          ))}
        </ul>
      </header>
      <div className={styles.path}>
        {buildPathStages(timelineEntries).map((stage) => (
          <section key={stage.year} className={styles.stage} aria-label={`${stage.year}`}>
            <StageMarker year={stage.year} hasEntries={stage.entries.length > 0} />
            {stage.entries.length > 0 && (
              <ol className={styles.entryList}>
                {stage.entries.map(({ entry, side }, entryIndex) => (
                  <li
                    key={`${entry.date}-${entry.title}`}
                    className={`${styles.entry} ${side === 'left' ? styles.entryLeft : styles.entryRight} ${toneClassName(entry.type)}`}
                    style={{ '--entry-start-row': entryIndex + 1 } as CSSProperties}
                  >
                    <span className={styles.waypoint}>
                      <EntryTypeIcon entryType={entry.type} />
                    </span>
                    <QuestCard entry={entry} />
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </div>
    </section>
  )
}
