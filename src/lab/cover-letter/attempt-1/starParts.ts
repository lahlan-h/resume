import type { StarAnswer } from '../../../content/types'

type StarPartKey = Exclude<keyof StarAnswer, 'selectionCriterion'>

export const STAR_PARTS_IN_ORDER: { partKey: StarPartKey; label: string; placeholderPrompt: string }[] = [
  { partKey: 'situation', label: 'Situation', placeholderPrompt: 'Where and when this happened, and the background a reader needs.' },
  { partKey: 'task', label: 'Task', placeholderPrompt: 'What you were responsible for.' },
  { partKey: 'action', label: 'Action', placeholderPrompt: 'What you did, step by step.' },
  { partKey: 'result', label: 'Result', placeholderPrompt: 'What came of it, with a measure if there is one.' },
]

const EMPTY_STAR_ANSWER: StarAnswer = { selectionCriterion: '', situation: [], task: [], action: [], result: [] }

/** Shown only while the content file has no answers, so the layout can be judged. */
export const PLACEHOLDER_STAR_ANSWERS: StarAnswer[] = [EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER, EMPTY_STAR_ANSWER]
