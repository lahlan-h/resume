import type { ReactNode } from 'react'
import { PixelCard } from '../../../components/PixelCard'
import type { ContentsItem } from './ContentsRail'
import styles from './ReflectionPage.module.css'

type SectionCardProps = { contentsItem: ContentsItem; isBeingRead: boolean; children: ReactNode }

/** One section of the page. Its title bar repeats the marker shown beside it in the contents rail. */
export function SectionCard({ contentsItem: { anchorId, heading, marker }, isBeingRead, children }: SectionCardProps) {
  const headingId = `${anchorId}-heading`
  return (
    <PixelCard
      as="section"
      id={anchorId}
      tabIndex={-1}
      aria-labelledby={headingId}
      accentTone={isBeingRead ? 'green' : undefined}
      className={`${styles.sectionCard} ${isBeingRead ? styles.sectionCardBeingRead : ''}`}
    >
      <div className={styles.sectionTitleBar}>
        <span className={styles.sectionMarker} aria-hidden="true">
          {marker}
        </span>
        <h2 id={headingId} className={styles.sectionHeading}>
          {heading}
        </h2>
      </div>
      <div className={styles.sectionBody}>{children}</div>
    </PixelCard>
  )
}
