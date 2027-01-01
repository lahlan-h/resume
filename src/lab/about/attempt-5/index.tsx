import { profile } from '../../../content/profile'
import { timelineEntries } from '../../../content/timeline'
import { IntroductionCard } from './IntroductionCard'
import { WideWriteUpTimeline } from './WideWriteUpTimeline'

export default function AboutPageWithWideWriteUps() {
  return (
    <>
      <IntroductionCard profile={profile} />
      <WideWriteUpTimeline entries={timelineEntries} />
    </>
  )
}
