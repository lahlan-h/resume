import { Placeholder } from '../../../components/Placeholder'
import type { Photo } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './ReflectionPhoto.module.css'

export function ReflectionPhoto({ photo }: { photo: Photo }) {
  return (
    <figure className={`framed-figure ${styles.photo}`}>
      <img src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} loading="lazy" />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  )
}

export function ReflectionPhotoPlaceholder({ photoNumber }: { photoNumber: number }) {
  return (
    <div className={styles.photoPlaceholder}>
      <Placeholder label="Photo placeholder" prompt={`Internship photo ${photoNumber}, with an optional caption.`} />
    </div>
  )
}
