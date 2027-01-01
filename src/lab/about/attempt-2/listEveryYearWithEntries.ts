import { groupTimelineEntriesByYear } from '../../../components/Timeline'
import type { TimelineEntry } from '../../../content/types'

/** entryIndex counts across the whole timeline, oldest entry first. */
type NumberedEntry = { entry: TimelineEntry; entryIndex: number }

/** One item per calendar year from the earliest entry to the latest, including years with no entries. */
export function listEveryYearWithEntries(entries: TimelineEntry[]): { year: number; numberedEntries: NumberedEntry[] }[] {
  const years: { year: number; numberedEntries: NumberedEntry[] }[] = []
  let nextEntryIndex = 0
  for (const yearGroup of groupTimelineEntriesByYear(entries)) {
    const previousYear = years.at(-1)?.year ?? yearGroup.year - 1
    for (let emptyYear = previousYear + 1; emptyYear < yearGroup.year; emptyYear++) {
      years.push({ year: emptyYear, numberedEntries: [] })
    }
    years.push({
      year: yearGroup.year,
      numberedEntries: yearGroup.entries.map((entry) => ({ entry, entryIndex: nextEntryIndex++ })),
    })
  }
  return years
}
