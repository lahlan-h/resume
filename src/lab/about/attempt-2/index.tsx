import { useState } from 'react'
import { PixelButton } from '../../../components/PixelButton'
import { timelineEntries } from '../../../content/timeline'
import styles from './AboutPage.module.css'
import { FoldOutEntry } from './FoldOutEntry'
import { ProfileCard } from './ProfileCard'
import { listEveryYearWithEntries } from './listEveryYearWithEntries'

export default function AboutPage() {
  const [openEntryIndexes, setOpenEntryIndexes] = useState<ReadonlySet<number>>(new Set())
  const years = listEveryYearWithEntries(timelineEntries)
  const entryCount = timelineEntries.length
  const areAllWriteUpsOpen = openEntryIndexes.size === entryCount

  function setIsWriteUpOpen(entryIndex: number, isOpen: boolean) {
    setOpenEntryIndexes((previousIndexes) => {
      const nextIndexes = new Set(previousIndexes)
      if (isOpen) nextIndexes.add(entryIndex)
      else nextIndexes.delete(entryIndex)
      return nextIndexes
    })
  }

  return (
    <div className={styles.page}>
      <ProfileCard />
      <section className={styles.timelineSection} aria-labelledby="fold-out-timeline-heading">
        <div className={styles.toolbar}>
          <h2 id="fold-out-timeline-heading" className={styles.toolbarHeading}>
            Timeline
          </h2>
          <span className="mono-label">
            {openEntryIndexes.size} of {entryCount} write-ups open
          </span>
          <PixelButton
            variant="secondary"
            onClick={() => setOpenEntryIndexes(new Set(areAllWriteUpsOpen ? [] : timelineEntries.keys()))}
          >
            {areAllWriteUpsOpen ? 'Close all' : 'Open all'}
          </PixelButton>
        </div>

        <div className={styles.timeline}>
          {years.map(({ year, numberedEntries }) => (
            <section key={year} className={styles.yearGroup} aria-label={`${year}`}>
              <div className={styles.yearRow}>
                <p className={styles.yearCircle}>{year}</p>
                {numberedEntries.length === 0 && <p className={`mono-label ${styles.emptyYearLabel}`}>No entries yet</p>}
              </div>
              {numberedEntries.length > 0 && (
                <ol className={styles.entries}>
                  {numberedEntries.map(({ entry, entryIndex }) => (
                    <li key={entryIndex}>
                      <FoldOutEntry
                        entry={entry}
                        sideOfLine={entryIndex % 2 === 0 ? 'left' : 'right'}
                        isWriteUpOpen={openEntryIndexes.has(entryIndex)}
                        onWriteUpOpenChange={(isOpen) => setIsWriteUpOpen(entryIndex, isOpen)}
                      />
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}
