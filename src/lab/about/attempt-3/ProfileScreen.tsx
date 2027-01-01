import { Badge } from '../../../components/Badge'
import { Placeholder } from '../../../components/Placeholder'
import { Prose } from '../../../components/RichText'
import { profile } from '../../../content/profile'
import { assetUrl } from '../../../lib/assetUrl'
import styles from './ProfileScreen.module.css'

function Portrait() {
  const { photo } = profile
  return (
    <figure className={styles.portrait}>
      <div className={styles.portraitSlot}>
        {photo ? (
          <img
            className={styles.portraitPhoto}
            src={assetUrl(photo.imagePathInsidePublicFolder)}
            alt={photo.altText}
          />
        ) : (
          <div className={styles.portraitPlaceholder}>
            <Placeholder prompt="Profile photo" />
          </div>
        )}
      </div>
      {photo?.caption && <figcaption className={styles.portraitCaption}>{photo.caption}</figcaption>}
    </figure>
  )
}

/** The top card, laid out like a character screen: portrait slot, name plate, then a dialogue box. */
export function ProfileScreen() {
  return (
    <section className={styles.screen} aria-labelledby="quest-log-profile-name">
      <Portrait />
      <div className={styles.details}>
        <div className={styles.namePlate}>
          <h1 id="quest-log-profile-name">{profile.fullName}</h1>
          {profile.badges.length > 0 && (
            <ul className={styles.badgeList} aria-label="Badges">
              {profile.badges.map((badgeText) => (
                <li key={badgeText}>
                  <Badge>{badgeText}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={styles.dialogueBox}>
          <h2 className={styles.dialogueHeading}>About me</h2>
          <Prose
            paragraphs={profile.aboutMeParagraphs}
            placeholderPrompt="About me: a few short paragraphs introducing yourself."
          />
        </div>
      </div>
      {profile.links.length > 0 && (
        <ul className={styles.linkMenu} aria-label="Links">
          {profile.links.map((link) => (
            <li key={link.url}>
              <a className={styles.linkMenuItem} href={link.url}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
