import { Placeholder } from '../../../components/Placeholder'
import { groupTimelineEntriesByYear } from '../../../components/Timeline'
import type { TimelineEntry } from '../../../content/types'
import { WideWriteUpEntry } from './WideWriteUpEntry'
import styles from './WideWriteUpTimeline.module.css'

/** The shared grouping skips years without entries; here every year on the line keeps its circle. */
function groupEntriesByEveryYearInRange(entries: TimelineEntry[]) {
  const yearGroupsWithEntries = groupTimelineEntriesByYear(entries)
  const earliestYear = yearGroupsWithEntries[0].year
  const latestYear = yearGroupsWithEntries[yearGroupsWithEntries.length - 1].year
  return Array.from({ length: latestYear - earliestYear + 1 }, (_, yearOffset) => {
    const year = earliestYear + yearOffset
    return { year, entries: yearGroupsWithEntries.find((yearGroup) => yearGroup.year === year)?.entries ?? [] }
  })
}

export function WideWriteUpTimeline({ entries }: { entries: TimelineEntry[] }) {
  if (entries.length === 0) return <Placeholder prompt="Timeline entries, added in src/content/timeline.ts." />
  const yearGroups = groupEntriesByEveryYearInRange(entries)
  const entriesOldestFirst = yearGroups.flatMap((yearGroup) => yearGroup.entries)
  return (
    <section className={styles.timeline} aria-label="Timeline">
      {yearGroups.map((yearGroup) => {
        const yearHeadingId = `timeline-year-${yearGroup.year}`
        return (
          <section key={yearGroup.year} className={styles.yearGroup} aria-labelledby={yearHeadingId}>
            <div className={styles.yearRow}>
              <h2 id={yearHeadingId} className={`timeline-year-marker ${styles.yearMarker}`}>
                {yearGroup.year}
              </h2>
              {yearGroup.entries.length === 0 && (
                <p className={`mono-label ${styles.emptyYearLabel}`}>No entries yet</p>
              )}
            </div>
            {yearGroup.entries.length > 0 && (
              <ol className={styles.entryList}>
                {yearGroup.entries.map((entry) => (
                  <li key={`${entry.date}-${entry.title}`}>
                    <WideWriteUpEntry
                      entry={entry}
                      headerSide={entriesOldestFirst.indexOf(entry) % 2 === 0 ? 'left' : 'right'}
                    />
                  </li>
                ))}
              </ol>
            )}
          </section>
        )
      })}
    </section>
  )
}
