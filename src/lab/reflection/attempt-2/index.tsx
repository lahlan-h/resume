import { Placeholder } from '../../../components/Placeholder'
import { Prose, RichText } from '../../../components/RichText'
import { reflection } from '../../../content/reflection'
import type { Photo, RichTextString } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import { ContentsRail, type ContentsItem } from './ContentsRail'
import { SectionCard } from './SectionCard'
import { PhotosIcon, ReferencesIcon } from './SectionMarkerIcons'
import styles from './ReflectionPage.module.css'
import { useSectionBeingRead } from './useSectionBeingRead'

const ANSWER_ITEMS: ContentsItem[] = reflection.sections.map(({ anchorId, heading }, sectionIndex) => ({
  anchorId,
  heading,
  marker: sectionIndex + 1,
}))
const PHOTOS_ITEM: ContentsItem = { anchorId: 'photos', heading: 'Photos', marker: <PhotosIcon /> }
const REFERENCES_ITEM: ContentsItem = { anchorId: 'references', heading: 'References', marker: <ReferencesIcon /> }
const CONTENTS_ITEMS = [...ANSWER_ITEMS, PHOTOS_ITEM, REFERENCES_ITEM]
const ANCHOR_IDS = CONTENTS_ITEMS.map(({ anchorId }) => anchorId)

const PHOTO_PLACEHOLDER_LABELS = ['Photo 1', 'Photo 2', 'Photo 3']

export default function ReflectionContentsRailPage() {
  const { anchorIdBeingRead, jumpToSection } = useSectionBeingRead(ANCHOR_IDS)
  return (
    <div className={styles.page}>
      <h1>Internship reflection</h1>
      <div className={styles.railAndSections}>
        <ContentsRail contentsItems={CONTENTS_ITEMS} anchorIdBeingRead={anchorIdBeingRead} onSectionChosen={jumpToSection} />
        <div className={styles.sections}>
          {reflection.sections.map(({ anchorId, paragraphs, placeholderPrompt }, sectionIndex) => (
            <SectionCard key={anchorId} contentsItem={ANSWER_ITEMS[sectionIndex]} isBeingRead={anchorId === anchorIdBeingRead}>
              <Prose paragraphs={paragraphs} placeholderPrompt={placeholderPrompt} />
            </SectionCard>
          ))}
          <SectionCard contentsItem={PHOTOS_ITEM} isBeingRead={PHOTOS_ITEM.anchorId === anchorIdBeingRead}>
            <PhotoGrid photos={reflection.photos} />
          </SectionCard>
          <SectionCard contentsItem={REFERENCES_ITEM} isBeingRead={REFERENCES_ITEM.anchorId === anchorIdBeingRead}>
            <ReferenceList references={reflection.references} />
          </SectionCard>
        </div>
      </div>
    </div>
  )
}

function PhotoGrid({ photos }: { photos: Photo[] }) {
  return (
    <ul className={styles.photoGrid}>
      {photos.length === 0
        ? PHOTO_PLACEHOLDER_LABELS.map((label) => (
            <li key={label} className={styles.photoPlaceholder}>
              <Placeholder label={label} prompt="Internship photo, with an optional caption." />
            </li>
          ))
        : photos.map(({ imagePathInsidePublicFolder, altText, caption }) => (
            <li key={imagePathInsidePublicFolder}>
              <figure className={`framed-figure ${styles.photo}`}>
                <img src={assetUrl(imagePathInsidePublicFolder)} alt={altText} loading="lazy" />
                {caption && <figcaption>{caption}</figcaption>}
              </figure>
            </li>
          ))}
    </ul>
  )
}

function ReferenceList({ references }: { references: RichTextString[] }) {
  if (references.length === 0) return <Placeholder prompt="APA 7 reference list, alphabetical by first author." />
  return (
    <ul className={styles.referenceList}>
      {references.map((reference) => (
        <li key={reference}>
          <RichText text={reference} />
        </li>
      ))}
    </ul>
  )
}
