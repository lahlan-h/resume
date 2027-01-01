import type { CSSProperties } from 'react'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from '../../../components/accentTone'
import { groupTimelineEntriesByYear } from '../../../components/Timeline'
import type { TimelineEntry } from '../../../content/types'
import { OpenEntryCard } from './OpenEntryCard'
import styles from './CentredTimeline.module.css'

type PlacedEntry = { entry: TimelineEntry; side: 'left' | 'right'; rowWithinYear: number }

/** One group for every calendar year from the earliest entry to the latest, with sides alternating across years. */
function placeEntriesInEveryYear(entries: TimelineEntry[]): { year: number; placedEntries: PlacedEntry[] }[] {
  const yearGroups: { year: number; placedEntries: PlacedEntry[] }[] = []
  let placedEntryCount = 0
  for (const { year, entries: entriesInYear } of groupTimelineEntriesByYear(entries)) {
    const previousYear = yearGroups.at(-1)?.year ?? year - 1
    for (let emptyYear = previousYear + 1; emptyYear < year; emptyYear++) {
      yearGroups.push({ year: emptyYear, placedEntries: [] })
    }
    const placedEntries = entriesInYear.map((entry, entryIndex): PlacedEntry => ({
      entry,
      side: (placedEntryCount + entryIndex) % 2 === 0 ? 'left' : 'right',
      rowWithinYear: entryIndex + 1,
    }))
    placedEntryCount += entriesInYear.length
    yearGroups.push({ year, placedEntries })
  }
  return yearGroups
}

export function CentredTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <section className={styles.timelineSection} aria-labelledby="timeline-heading">
      <h2 id="timeline-heading" className={`heading-label ${styles.timelineHeading}`}>
        Timeline
      </h2>
      <div className={styles.timeline}>
        {placeEntriesInEveryYear(entries).map(({ year, placedEntries }) => (
          <section key={year} className={styles.yearGroup} aria-labelledby={`timeline-year-${year}`}>
            <h3 id={`timeline-year-${year}`} className="timeline-year-marker">
              {year}
            </h3>
            {placedEntries.length > 0 && (
              <ol className={styles.entries}>
                {placedEntries.map(({ entry, side, rowWithinYear }) => (
                  <li
                    key={`${entry.date}-${entry.title}`}
                    className={`${styles.entry} ${styles[side]} tone-${ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entry.type]}`}
                    style={{ '--row-within-year': rowWithinYear } as CSSProperties}
                  >
                    <OpenEntryCard entry={entry} />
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
