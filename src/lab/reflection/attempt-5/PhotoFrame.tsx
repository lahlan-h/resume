import type { ReactNode } from 'react'
import { Placeholder } from '../../../components/Placeholder'
import type { Photo } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './PhotoFrame.module.css'

export type PhotoPlaceholderShape = 'landscape' | 'portrait'

const CORNER_POSITION_CLASS_NAMES = [
  styles.cornerTopLeft,
  styles.cornerTopRight,
  styles.cornerBottomLeft,
  styles.cornerBottomRight,
]

function PixelFrame({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <figure className={styles.frame}>
      <div className={styles.mount}>
        {children}
        {CORNER_POSITION_CLASS_NAMES.map((cornerPositionClassName) => (
          <svg
            key={cornerPositionClassName}
            className={`${styles.corner} ${cornerPositionClassName}`}
            viewBox="0 0 6 6"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <path d="M0 0H6V1H5V2H4V3H3V4H2V5H1V6H0Z" />
          </svg>
        ))}
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  )
}

export function FramedPhoto({ photo }: { photo: Photo }) {
  return (
    <PixelFrame caption={photo.caption}>
      {/* Loaded eagerly: a photo arriving late would push the answer someone just jumped to out of place. */}
      <img className={styles.photo} src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} />
    </PixelFrame>
  )
}

export function FramedPhotoPlaceholder({ shape }: { shape: PhotoPlaceholderShape }) {
  return (
    <PixelFrame caption="Caption goes here.">
      <div className={`${styles.emptyPhoto} ${shape === 'portrait' ? styles.emptyPhotoPortrait : ''}`}>
        <Placeholder label="Photo placeholder" prompt={`Internship photo, ${shape} or any other shape.`} />
      </div>
    </PixelFrame>
  )
}
