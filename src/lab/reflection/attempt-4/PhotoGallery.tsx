import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import type { Photo } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './PhotoGallery.module.css'

const PLACEHOLDER_PHOTO_NUMBERS = [1, 2, 3]

/** One, two or four photos sit better two across; three, five or six sit better three across. */
function shouldShowTwoPhotosAcross(photoCount: number): boolean {
  return photoCount === 1 || photoCount === 2 || photoCount === 4
}

export function PhotoGallery({ sectionId, photos }: { sectionId: string; photos: Photo[] }) {
  const headingId = `${sectionId}-heading`
  return (
    <section id={sectionId} className={styles.gallerySection} aria-labelledby={headingId} tabIndex={-1}>
      <h2 id={headingId}>Internship photos</h2>
      <ul className={`${styles.photoGrid} ${shouldShowTwoPhotosAcross(photos.length) ? styles.twoAcross : ''}`}>
        {photos.length === 0
          ? PLACEHOLDER_PHOTO_NUMBERS.map((photoNumber) => (
              <PixelCard as="li" key={photoNumber} className={styles.photoCard}>
                <div className={styles.photoFrame}>
                  <Placeholder prompt={`Internship photo ${photoNumber}, landscape or portrait.`} />
                </div>
              </PixelCard>
            ))
          : photos.map((photo) => (
              <PixelCard as="li" key={photo.imagePathInsidePublicFolder} className={styles.photoCard}>
                <figure className={styles.photoFigure}>
                  <div className={styles.photoFrame}>
                    <img src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} loading="lazy" />
                  </div>
                  {photo.caption && <figcaption className={styles.photoCaption}>{photo.caption}</figcaption>}
                </figure>
              </PixelCard>
            ))}
      </ul>
    </section>
  )
}
