import { Placeholder } from '../../../components/Placeholder'
import type { Photo } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './PhotoFigure.module.css'

/** A full-column framed photo, or a marked stand-in of the same shape when the photo is null. */
export function PhotoFigure({ photo }: { photo: Photo | null }) {
  return (
    <figure className={`framed-figure ${styles.photoFigure}`}>
      <div className={styles.photoFrame}>
        {photo ? (
          // Loaded eagerly: a late-loading photo would change the page height in the middle of a jump between answers.
          <img src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} />
        ) : (
          <div className={styles.photoPlaceholder}>
            <Placeholder label="Photo placeholder" prompt="Internship photo, landscape or portrait, with a short caption." />
          </div>
        )}
      </div>
      {photo?.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  )
}
