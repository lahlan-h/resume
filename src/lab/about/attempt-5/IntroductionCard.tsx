import { Badge } from '../../../components/Badge'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import type { Photo, Profile } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './IntroductionCard.module.css'

function ProfilePhoto({ photo }: { photo: Photo | null }) {
  if (!photo) {
    return (
      <div className={styles.photoPlaceholder}>
        <Placeholder label="Photo" prompt="Your portrait goes here." />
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

/** The wide card at the top: photo, name with badges, About me text and links. */
export function IntroductionCard({ profile }: { profile: Profile }) {
  return (
    <PixelCard as="section" aria-labelledby="introduction-name" className={styles.introductionCard}>
      <ProfilePhoto photo={profile.photo} />
      <div className={styles.introduction}>
        <div className={styles.nameRow}>
          <h1 id="introduction-name">{profile.fullName}</h1>
          <ul className={styles.badgeList} aria-label="Study areas and university">
            {profile.badges.map((badgeLabel) => (
              <li key={badgeLabel}>
                <Badge accentTone="green">{badgeLabel}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.aboutMe}>
          <h2 className={styles.aboutMeHeading}>About me</h2>
          <Prose paragraphs={profile.aboutMeParagraphs} placeholderPrompt="A few paragraphs introducing yourself." />
        </div>
        {profile.links.length > 0 && (
          <ul className={styles.linkList} aria-label="Links">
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
