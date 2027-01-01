import type { AccentTone } from '../../../components/accentTone'
import { PixelButton } from '../../../components/PixelButton'
import { Placeholder } from '../../../components/Placeholder'
import { Prose, RichText } from '../../../components/RichText'
import { reflection } from '../../../content/reflection'
import { PathCard } from './PathCard'
import styles from './FiveStages.module.css'
import { ReflectionPhoto, ReflectionPhotoPlaceholder } from './ReflectionPhoto'
import { StageMap } from './StageMap'
import { StageNumeral } from './StageNumeral'
import { FinishFlagIcon, PhotoIcon, PixelArrowIcon } from './pixelIcons'
import { scrollAndFocusElementById } from './scrollAndFocusElementById'

const ACCENT_TONES_IN_STAGE_ORDER: AccentTone[] = ['green', 'amber', 'cyan', 'pink']
const PHOTO_PLACEHOLDER_COUNT = 3
const STAGE_MAP_ELEMENT_ID = 'question-map'
const REFERENCES_ELEMENT_ID = 'references'

const { sections, photos, references } = reflection
const photosAfterTheLastStage = photos.slice(sections.length)

function accentToneForStage(stageIndex: number): AccentTone {
  return ACCENT_TONES_IN_STAGE_ORDER[stageIndex % ACCENT_TONES_IN_STAGE_ORDER.length]
}

function StagePhoto({ stageIndex }: { stageIndex: number }) {
  if (photos.length === 0) {
    return stageIndex < PHOTO_PLACEHOLDER_COUNT ? <ReflectionPhotoPlaceholder photoNumber={stageIndex + 1} /> : null
  }
  return stageIndex < photos.length ? <ReflectionPhoto photo={photos[stageIndex]} /> : null
}

function StageNavigation({ stageIndex }: { stageIndex: number }) {
  const isFirstStage = stageIndex === 0
  const isLastStage = stageIndex === sections.length - 1
  return (
    <div className={styles.stageNavigation} role="group" aria-label={`Move on from question ${stageIndex + 1}`}>
      {!isFirstStage && (
        <PixelButton variant="secondary" onClick={() => scrollAndFocusElementById(sections[stageIndex - 1].anchorId)}>
          <PixelArrowIcon direction="up" />
          Previous<span className="visually-hidden"> question</span>
        </PixelButton>
      )}
      {isLastStage ? (
        <PixelButton variant="secondary" onClick={() => scrollAndFocusElementById(REFERENCES_ELEMENT_ID)}>
          <PixelArrowIcon direction="down" />
          References
        </PixelButton>
      ) : (
        <PixelButton variant="secondary" onClick={() => scrollAndFocusElementById(sections[stageIndex + 1].anchorId)}>
          <PixelArrowIcon direction="down" />
          Next<span className="visually-hidden"> question</span>
        </PixelButton>
      )}
      <div className={styles.returnToMap}>
        <PixelButton variant="ghost" onClick={() => scrollAndFocusElementById(STAGE_MAP_ELEMENT_ID)}>
          All questions
        </PixelButton>
      </div>
    </div>
  )
}

export default function FiveStagesReflectionPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Internship reflection</h1>

      <div className={styles.pathStep}>
        <StageMap elementId={STAGE_MAP_ELEMENT_ID} sections={sections} accentToneForStage={accentToneForStage} />
      </div>

      {/* Safari drops list semantics from unstyled lists unless the role is explicit. */}
      <ol className={styles.stages} role="list">
        {sections.map((section, stageIndex) => (
          <li key={section.anchorId} className={`${styles.pathStep} tone-${accentToneForStage(stageIndex)}`}>
            <PathCard
              elementId={section.anchorId}
              heading={section.heading}
              railMarker={<StageNumeral stageNumber={stageIndex + 1} stageCount={sections.length} />}
            >
              <div className={styles.answerWithPhoto}>
                <div className={styles.answer}>
                  <Prose paragraphs={section.paragraphs} placeholderPrompt={section.placeholderPrompt} />
                </div>
                <StagePhoto stageIndex={stageIndex} />
              </div>
              <StageNavigation stageIndex={stageIndex} />
            </PathCard>
          </li>
        ))}
      </ol>

      {photosAfterTheLastStage.length > 0 && (
        <div className={styles.pathStep}>
          <PathCard elementId="more-photos" heading="More photos" railMarker={<PhotoIcon />}>
            <div className={styles.closingPhotos}>
              {photosAfterTheLastStage.map((photo) => (
                <ReflectionPhoto key={photo.imagePathInsidePublicFolder} photo={photo} />
              ))}
            </div>
          </PathCard>
        </div>
      )}

      <PathCard elementId={REFERENCES_ELEMENT_ID} heading="References" railMarker={<FinishFlagIcon />} isPathEnd>
        {references.length === 0 ? (
          <div className={styles.answer}>
            <Placeholder prompt="APA 7 reference list, alphabetical by first author." />
          </div>
        ) : (
          <ul className={styles.references} role="list">
            {references.map((reference) => (
              <li key={reference}>
                <RichText text={reference} />
              </li>
            ))}
          </ul>
        )}
      </PathCard>
    </div>
  )
}
