import { Badge } from '../../../components/Badge'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import type { Photo, Profile } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './AboutCard.module.css'

function CircularPhoto({ photo }: { photo: Photo | null }) {
  if (!photo) {
    return (
      <div className={styles.photoPlaceholder}>
        <Placeholder prompt="Add a square photo of you" />
      </div>
    )
  }
  return (
    <figure className={styles.photoFigure}>
      <img className={styles.photo} src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} />
      {photo.caption && <figcaption className={styles.photoCaption}>{photo.caption}</figcaption>}
    </figure>
  )
}

export function AboutCard({ profile }: { profile: Profile }) {
  return (
    <PixelCard as="section" aria-labelledby="about-name" className={styles.card}>
      <CircularPhoto photo={profile.photo} />
      <div className={styles.details}>
        <div className={styles.nameRow}>
          <h1 id="about-name" className={styles.name}>
            {profile.fullName}
          </h1>
          <ul className={styles.inlineList} aria-label="Badges">
            {profile.badges.map((badgeLabel) => (
              <li key={badgeLabel}>
                <Badge accentTone="green">{badgeLabel}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.aboutText}>
          <Prose paragraphs={profile.aboutMeParagraphs} placeholderPrompt="About me: a few short paragraphs introducing yourself." />
        </div>
        {profile.links.length > 0 && (
          <ul className={styles.inlineList} aria-label="Links">
            {profile.links.map((link) => (
              <li key={link.url}>
                <PixelButton variant="secondary" externalUrl={link.url}>
                  {link.label}
                </PixelButton>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PixelCard>
  )
}
