import type { ReactNode } from 'react'
import type { AccentTone } from '../../../components/accentTone'
import styles from './DateRail.module.css'

type RailSectionProps = {
  headingId: string
  heading: string
  /** Colours the nodes and cards; omit for a section that has no dates. */
  accentTone?: AccentTone
  children: ReactNode
}

/** One stretch of rail: a large node beside the heading, then whatever hangs below it. */
export function RailSection({ headingId, heading, accentTone, children }: RailSectionProps) {
  const toneClassName = accentTone ? `tone-${accentTone}` : ''
  return (
    <section className={`${styles.railSection} ${toneClassName}`} aria-labelledby={headingId}>
      <div className={styles.sectionHeadingRow}>
        <span className={styles.sectionNode} aria-hidden="true" />
        <h2 id={headingId}>{heading}</h2>
      </div>
      {children}
    </section>
  )
}
