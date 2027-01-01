import type { AccentTone } from '../../../components/accentTone'
import type { StarAnswer } from '../../../content/types'

export type StarPartKey = Exclude<keyof StarAnswer, 'selectionCriterion'>

type StarPart = {
  partKey: StarPartKey
  label: string
  accentTone: AccentTone
  placeholderPrompt: string
}

export const STAR_PARTS: StarPart[] = [
  { partKey: 'situation', label: 'Situation', accentTone: 'cyan', placeholderPrompt: 'Where and when this happened, and who was involved.' },
  { partKey: 'task', label: 'Task', accentTone: 'pink', placeholderPrompt: 'What you were responsible for.' },
  { partKey: 'action', label: 'Action', accentTone: 'amber', placeholderPrompt: 'What you did, step by step.' },
  { partKey: 'result', label: 'Result', accentTone: 'green', placeholderPrompt: 'What changed because of it, and what you learned.' },
]
