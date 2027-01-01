import { timelineEntries } from '../../../content/timeline'
import { CableTimeline } from './CableTimeline'
import { ProfileWindow } from './ProfileWindow'

export default function DesktopWindowsAboutPage() {
  return (
    <>
      <ProfileWindow />
      <CableTimeline entries={timelineEntries} />
    </>
  )
}
