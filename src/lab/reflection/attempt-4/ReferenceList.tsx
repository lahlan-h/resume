import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { RichText } from '../../../components/RichText'
import type { RichTextString } from '../../../content/types'
import styles from './ReferenceList.module.css'

export function ReferenceList({ sectionId, references }: { sectionId: string; references: RichTextString[] }) {
  const headingId = `${sectionId}-heading`
  return (
    <PixelCard as="section" id={sectionId} className={styles.referencesCard} aria-labelledby={headingId} tabIndex={-1}>
      <h2 id={headingId}>References</h2>
      {references.length === 0 ? (
        <Placeholder prompt="APA 7 reference list, in alphabetical order." />
      ) : (
        <ul className={styles.referenceList}>
          {references.map((reference) => (
            <li key={reference} className={styles.referenceEntry}>
              <RichText text={reference} />
            </li>
          ))}
        </ul>
      )}
    </PixelCard>
  )
}
