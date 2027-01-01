import { Badge } from '../../../components/Badge'
import { PixelButton } from '../../../components/PixelButton'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { profile } from '../../../content/profile'
import type { Photo } from '../../../content/types'
import { assetUrl } from '../../../lib/assetUrl'
import windowStyles from './desktopWindow.module.css'
import styles from './ProfileWindow.module.css'
import { WindowTitleBar } from './WindowTitleBar'

function ProfilePhoto({ photo }: { photo: Photo | null }) {
  if (!photo) {
    return (
      <div className={`${styles.photoCircle} ${styles.photoCircleEmpty}`}>
        <Placeholder prompt="Your photo" />
      </div>
    )
  }
  return (
    <figure className={styles.photoFigure}>
      <img className={styles.photoCircle} src={assetUrl(photo.imagePathInsidePublicFolder)} alt={photo.altText} />
      {photo.caption && <figcaption className={styles.photoCaption}>{photo.caption}</figcaption>}
    </figure>
  )
}

export function ProfileWindow() {
  return (
    <div className={windowStyles.window}>
      <WindowTitleBar iconName="profile" label="Profile" />
      <div className={styles.profileBody}>
        <div className={styles.photoPane}>
          <ProfilePhoto photo={profile.photo} />
        </div>
        <div className={styles.details}>
          <div className={styles.nameRow}>
            <h1>{profile.fullName}</h1>
            <ul className={styles.badgeList} aria-label="Badges">
              {profile.badges.map((badgeLabel) => (
                <li key={badgeLabel}>
                  <Badge accentTone="green">{badgeLabel}</Badge>
                </li>
              ))}
            </ul>
          </div>
          <section className={styles.aboutMe} aria-labelledby="desktop-windows-about-me">
            <h2 id="desktop-windows-about-me" className={styles.aboutMeHeading}>
              About me
            </h2>
            <Prose
              paragraphs={profile.aboutMeParagraphs}
              placeholderPrompt="About me: a few short paragraphs on who you are and what you are working towards."
            />
          </section>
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
      </div>
    </div>
  )
}
