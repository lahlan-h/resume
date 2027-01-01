import { Badge } from '../../../components/Badge'
import { PixelButton } from '../../../components/PixelButton'
import { PixelCard } from '../../../components/PixelCard'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { profile } from '../../../content/profile'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './ProfileCard.module.css'

export function ProfileCard() {
  const { photo } = profile
  return (
    <PixelCard as="section" className={styles.card} aria-labelledby="fold-out-profile-name">
      {photo ? (
        <figure className={styles.photo}>
          <img src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} />
          {photo.caption && <figcaption className="mono-label">{photo.caption}</figcaption>}
        </figure>
      ) : (
        <div className={styles.photoPlaceholder}>
          <Placeholder prompt="Profile photo" />
        </div>
      )}
      <div className={styles.details}>
        <div className={styles.nameRow}>
          <h1 id="fold-out-profile-name" className={styles.name}>
            {profile.fullName}
          </h1>
          <ul className={styles.badges} aria-label="Focus areas">
            {profile.badges.map((badge) => (
              <li key={badge}>
                <Badge>{badge}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <h2 className={styles.aboutHeading}>About me</h2>
        <Prose paragraphs={profile.aboutMeParagraphs} placeholderPrompt="A few short paragraphs introducing yourself." />
        {profile.links.length > 0 && (
          <ul className={styles.links} aria-label="Links">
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
