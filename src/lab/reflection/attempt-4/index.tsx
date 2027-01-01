import { PixelButton } from '../../../components/PixelButton'
import { reflection } from '../../../content/reflection'
import { AnswerTabs } from './AnswerTabs'
import { PhotoGallery } from './PhotoGallery'
import { ReferenceList } from './ReferenceList'
import styles from './ReflectionPage.module.css'
import { scrollToAndFocusElement } from './scrollToAndFocusElement'

const PHOTOS_SECTION_ID = 'internship-photos'
const REFERENCES_SECTION_ID = 'references'

export default function OneAtATimeReflectionPage() {
  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1>Internship reflection</h1>
        <div className={styles.jumpButtons} role="group" aria-label="Jump to">
          <PixelButton variant="secondary" onClick={() => scrollToAndFocusElement({ elementIdToFocus: PHOTOS_SECTION_ID })}>
            Photos
          </PixelButton>
          <PixelButton variant="secondary" onClick={() => scrollToAndFocusElement({ elementIdToFocus: REFERENCES_SECTION_ID })}>
            References
          </PixelButton>
        </div>
      </header>
      <AnswerTabs sections={reflection.sections} />
      <PhotoGallery sectionId={PHOTOS_SECTION_ID} photos={reflection.photos} />
      <ReferenceList sectionId={REFERENCES_SECTION_ID} references={reflection.references} />
    </div>
  )
}
