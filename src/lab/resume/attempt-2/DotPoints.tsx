import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { RichTextString } from '../../../content/types'
import styles from './SidebarSplit.module.css'

export function DotPoints({ points, placeholderPrompt }: { points: RichTextString[]; placeholderPrompt: string }) {
  if (points.length === 0) return <Placeholder prompt={placeholderPrompt} />
  return (
    <ul className={styles.dotPoints}>
      {points.map((point, pointIndex) => (
        <li key={pointIndex}>
          <RichText text={point} />
        </li>
      ))}
    </ul>
  )
}
