import type { StarPartKey } from './starParts'

export const CRITERIA_LIST_ID = 'criteria-list'

export function criterionStageId(criterionNumber: number): string {
  return `criterion-${criterionNumber}`
}

export function starPartHeadingId(criterionNumber: number, partKey: StarPartKey): string {
  return `${criterionStageId(criterionNumber)}-${partKey}`
}

/** HashRouter owns the URL hash, so jumps within the page cannot be plain #id links. */
export function scrollToAndFocus(targetElementId: string) {
  const targetElement = document.getElementById(targetElementId)
  if (!targetElement) throw new Error(`No element with id "${targetElementId}" to move to`)
  targetElement.scrollIntoView({ block: 'start' })
  targetElement.focus({ preventScroll: true })
}
