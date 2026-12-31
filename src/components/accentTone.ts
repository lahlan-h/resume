import type { TimelineEntryType } from '../content/types'

export type AccentTone = 'green' | 'amber' | 'cyan' | 'pink'

export const ACCENT_TONE_BY_TIMELINE_ENTRY_TYPE: Record<TimelineEntryType, AccentTone> = {
  project: 'cyan',
  experience: 'green',
  random: 'pink',
}
