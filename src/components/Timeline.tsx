import type { TimelineEntry } from '../content/types'
import { formatYearMonth, yearOf } from '../lib/dates'
import { ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE } from './accentTone'
import { Badge } from './Badge'
import { ContentBlocks } from './ContentBlocks'
import { PixelCard } from './PixelCard'
import { Placeholder } from './Placeholder'
import { RichText } from './RichText'

const TIMELINE_ENTRY_TYPE_LABELS: Record<TimelineEntry['type'], string> = {
  project: 'Project',
  experience: 'Experience',
  random: 'Random stuff',
}

/** Oldest first, split into one group per calendar year. */
export function groupTimelineEntriesByYear(entries: TimelineEntry[]): { year: number; entries: TimelineEntry[] }[] {
  const entriesOldestFirst = [...entries].sort((first, second) => first.date.localeCompare(second.date))
  const yearGroups: { year: number; entries: TimelineEntry[] }[] = []
  for (const entry of entriesOldestFirst) {
    const year = yearOf(entry.date)
    const latestGroup = yearGroups.at(-1)
    if (latestGroup?.year === year) latestGroup.entries.push(entry)
    else yearGroups.push({ year, entries: [entry] })
  }
  return yearGroups
}

/** The circle that sits on the line at the start of each year. */
export function TimelineYearMarker({ year }: { year: number }) {
  return (
    <h3 className="timeline-year-marker">
      <span className="visually-hidden">Year </span>
      {year}
    </h3>
  )
}

/** Title row, blurb, then the larger write-up box. */
export function TimelineEntryCard({ entry }: { entry: TimelineEntry }) {
  const accentTone = ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE[entry.type]
  return (
    <PixelCard as="article" accentTone={accentTone} className="timeline-entry-card">
      <header className="timeline-entry-card__header">
        <div className="timeline-entry-card__meta">
          <Badge accentTone={accentTone}>{TIMELINE_ENTRY_TYPE_LABELS[entry.type]}</Badge>
          <time className="mono-label" dateTime={entry.date}>
            {formatYearMonth(entry.date)}
          </time>
        </div>
        <h4 className="timeline-entry-card__title">
          {entry.icon && (
            <span className="timeline-entry-card__icon" aria-hidden="true">
              {entry.icon}
            </span>
          )}
          {entry.title}
        </h4>
      </header>
      {entry.blurb ? (
        <p>
          <RichText text={entry.blurb} />
        </p>
      ) : (
        <Placeholder prompt="Short blurb: one or two sentences on what this was." />
      )}
      <PixelCard elevation="flat" className="timeline-entry-card__write-up">
        <ContentBlocks blocks={entry.body} placeholderPrompt="Blog-style write-up with text and images." />
      </PixelCard>
    </PixelCard>
  )
}

/**
 * Baseline timeline from the wireframe: line down the centre, year circles on the line,
 * entries alternating left and right, collapsing to one column with the line on the left on mobile.
 */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  let entryPosition = 0
  return (
    <div className="timeline">
      {groupTimelineEntriesByYear(entries).map((yearGroup) => (
        <section key={yearGroup.year} className="timeline__year-group" aria-label={`${yearGroup.year}`}>
          <TimelineYearMarker year={yearGroup.year} />
          <ol className="timeline__entries">
            {yearGroup.entries.map((entry) => {
              const side = entryPosition++ % 2 === 0 ? 'left' : 'right'
              return (
                <li key={`${entry.date}-${entry.title}`} className={`timeline__entry timeline__entry--${side}`}>
                  <TimelineEntryCard entry={entry} />
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}
