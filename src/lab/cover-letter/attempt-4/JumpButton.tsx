import type { ReactNode } from 'react'
import { PixelButton } from '../../../components/PixelButton'

export const CRITERIA_HEADING_ID = 'cover-letter-criteria-heading'
export const CLOSING_ROW_ID = 'cover-letter-closing'

export function criterionRowId(criterionNumber: number): string {
  return `cover-letter-criterion-${criterionNumber}`
}

/** A button, not an anchor: HashRouter owns the URL hash, so in-page links would leave the page. */
export function JumpButton({ targetElementId, children }: { targetElementId: string; children: ReactNode }) {
  function scrollToTargetAndMoveFocus() {
    const targetElement = document.getElementById(targetElementId)
    if (!targetElement) throw new Error(`Jump target "${targetElementId}" is not on the page`)
    targetElement.scrollIntoView({ block: 'start' })
    targetElement.focus({ preventScroll: true })
  }
  return (
    <PixelButton variant="secondary" onClick={scrollToTargetAndMoveFocus}>
      {children}
    </PixelButton>
  )
}
