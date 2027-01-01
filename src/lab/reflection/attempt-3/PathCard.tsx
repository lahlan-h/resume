import type { ReactNode } from 'react'
import { PixelCard } from '../../../components/PixelCard'
import styles from './PathCard.module.css'

type PathCardProps = {
  elementId: string
  heading: string
  /** Decorative: the numeral or icon that marks this stop on the path. */
  railMarker: ReactNode
  /** The path stops at this card's marker instead of running on down the rail. */
  isPathEnd?: boolean
  children: ReactNode
}

/** One stop on the path. The accent colour comes from the nearest tone-* ancestor. */
export function PathCard({ elementId, heading, railMarker, isPathEnd = false, children }: PathCardProps) {
  const headingElementId = `${elementId}-heading`
  return (
    <PixelCard as="section" id={elementId} tabIndex={-1} aria-labelledby={headingElementId} className={styles.card}>
      <div className={`${styles.rail} ${isPathEnd ? styles.railAtPathEnd : ''}`} aria-hidden="true">
        <div className={styles.marker}>{railMarker}</div>
      </div>
      <div className={styles.headingBand}>
        <h2 id={headingElementId} className={styles.heading}>
          {heading}
        </h2>
      </div>
      <div className={styles.body}>{children}</div>
    </PixelCard>
  )
}
