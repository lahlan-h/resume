import type { AccentTone } from '../../../components/accentTone'
import { PixelCard } from '../../../components/PixelCard'
import type { ReflectionSection } from '../../../content/types'
import { scrollAndFocusElementById } from './scrollAndFocusElementById'
import styles from './StageMap.module.css'

type StageMapProps = {
  elementId: string
  sections: ReflectionSection[]
  accentToneForStage: (stageIndex: number) => AccentTone
}

/** The whole path in miniature: one button per question. */
export function StageMap({ elementId, sections, accentToneForStage }: StageMapProps) {
  const labelElementId = `${elementId}-label`
  return (
    <nav id={elementId} tabIndex={-1} aria-labelledby={labelElementId} className={styles.map}>
      <PixelCard className={styles.mapCard}>
        <p id={labelElementId} className="mono-label">
          Jump to a question
        </p>
        <ol className={styles.stops} role="list">
          {sections.map((section, stageIndex) => (
            <li key={section.anchorId} className={`${styles.stop} tone-${accentToneForStage(stageIndex)}`}>
              <button type="button" className={styles.stopButton} onClick={() => scrollAndFocusElementById(section.anchorId)}>
                <span className={styles.stopNumeral}>{stageIndex + 1}</span>
                <span className={styles.stopQuestion}>{section.heading}</span>
              </button>
            </li>
          ))}
        </ol>
      </PixelCard>
    </nav>
  )
}
