import { useId, type ReactNode } from 'react'
import type { AccentTone } from '../../../components/accentTone'
import { PixelCard } from '../../../components/PixelCard'
import styles from './CharacterSheet.module.css'
import { PixelIcon, type PixelIconName } from './PixelIcon'

type SheetPanelProps = {
  heading: string
  iconName: PixelIconName
  accentTone: AccentTone
  children: ReactNode
}

/** A framed section of the sheet: filled title bar on top, content below. */
export function SheetPanel({ heading, iconName, accentTone, children }: SheetPanelProps) {
  const headingId = useId()
  return (
    <PixelCard as="section" accentTone={accentTone} className={styles.panel} aria-labelledby={headingId}>
      <div className={styles.titleBar}>
        <PixelIcon iconName={iconName} />
        <h2 id={headingId} className={styles.panelHeading}>
          {heading}
        </h2>
      </div>
      <div className={styles.panelBody}>{children}</div>
    </PixelCard>
  )
}
