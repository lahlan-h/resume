import type { ReactNode } from 'react'
import styles from './LetterSheet.module.css'

/** One line of the letter: a narrow left gutter and the text column. Stacks on mobile. */
export function GutterRow({ gutterContent, children }: { gutterContent?: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.gutterRow}>
      {gutterContent && <div className={styles.gutter}>{gutterContent}</div>}
      <div className={styles.textColumn}>{children}</div>
    </div>
  )
}
