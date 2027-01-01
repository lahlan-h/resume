import { profile } from '../../../content/profile'
import { timelineEntries } from '../../../content/timeline'
import { AboutCard } from './AboutCard'
import { CentredTimeline } from './CentredTimeline'
import styles from './AboutPage.module.css'

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <AboutCard profile={profile} />
      <CentredTimeline entries={timelineEntries} />
    </div>
  )
}
