import type { Photo } from '../../content/types'
import { assetUrl } from '../../lib/assetUrl'
import styles from './PhotoFigure.module.css'

/** A full-column framed photo with its caption. */
export function PhotoFigure({ photo }: { photo: Photo }) {
  return (
    <figure className={`framed-figure ${styles.photoFigure}`}>
      <div className={styles.photoFrame}>
        <img src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} />
      </div>
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  )
}
