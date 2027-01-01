import type { ReactNode } from 'react'
import { PixelIcon, type PixelIconName } from './PixelIcon'
import styles from './desktopWindow.module.css'

const DECORATIVE_CONTROL_ICON_NAMES: PixelIconName[] = ['minimise', 'maximise', 'close']

/** The control squares are drawings, not buttons, so assistive technology never hears about them. */
export function WindowTitleBar({ iconName, label, children }: { iconName: PixelIconName; label: string; children?: ReactNode }) {
  return (
    <div className={styles.titleBar}>
      <PixelIcon iconName={iconName} className={styles.titleBarIcon} />
      <span>{label}</span>
      <span className={styles.titleBarDither} aria-hidden="true" />
      {children}
      <span className={styles.controls} aria-hidden="true">
        {DECORATIVE_CONTROL_ICON_NAMES.map((controlIconName) => (
          <span key={controlIconName} className={styles.controlSquare}>
            <PixelIcon iconName={controlIconName} />
          </span>
        ))}
      </span>
    </div>
  )
}
