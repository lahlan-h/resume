import { useId, type CSSProperties } from 'react'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from '../../../components/accentTone'
import { groupTimelineEntriesByYear } from '../../../components/Timeline'
import type { TimelineEntry } from '../../../content/types'
import styles from './CableTimeline.module.css'
import { TimelineEntryWindow } from './TimelineEntryWindow'

type PositionedTimelineEntry = { entry: TimelineEntry; positionInTimeline: number }
type TimelineYear = { year: number; positionedEntries: PositionedTimelineEntry[] }

/** Every calendar year from the first entry to the last, including years that have no entries. */
function buildConsecutiveTimelineYears(entries: TimelineEntry[]): TimelineYear[] {
  const timelineYears: TimelineYear[] = []
  let nextPositionInTimeline = 0
  for (const yearGroup of groupTimelineEntriesByYear(entries)) {
    for (let emptyYear = (timelineYears.at(-1)?.year ?? yearGroup.year) + 1; emptyYear < yearGroup.year; emptyYear++) {
      timelineYears.push({ year: emptyYear, positionedEntries: [] })
    }
    timelineYears.push({
      year: yearGroup.year,
      positionedEntries: yearGroup.entries.map((entry) => ({ entry, positionInTimeline: nextPositionInTimeline++ })),
    })
  }
  return timelineYears
}

function TimelineYearSection({ year, positionedEntries }: TimelineYear) {
  const yearHeadingId = useId()
  const hasEntries = positionedEntries.length > 0
  return (
    <section className={styles.yearSection} aria-labelledby={yearHeadingId}>
      <h2 id={yearHeadingId} className={`${styles.yearMarker} ${hasEntries ? '' : styles.yearMarkerWithoutEntries}`}>
        {year}
      </h2>
      {hasEntries && (
        <ol className={styles.entryList}>
          {positionedEntries.map(({ entry, positionInTimeline }, positionInYear) => (
            <li
              key={positionInTimeline}
              className={`${styles.entry} ${positionInTimeline % 2 === 0 ? styles.entryOnLeft : styles.entryOnRight}`}
              style={{ '--first-grid-row': positionInYear + 1 } as CSSProperties}
            >
              <span
                className={`${styles.connector} tone-${ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entry.type]}`}
                aria-hidden="true"
              />
              <TimelineEntryWindow entry={entry} />
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export function CableTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <section className={styles.timeline} aria-label="Timeline">
      {buildConsecutiveTimelineYears(entries).map((timelineYear) => (
        <TimelineYearSection key={timelineYear.year} {...timelineYear} />
      ))}
    </section>
  )
}
