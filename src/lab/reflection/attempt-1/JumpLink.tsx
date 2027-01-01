import type { MouseEvent, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

/**
 * Moves the reader to an element on this page. The router owns the URL hash, so the link's address is the page
 * itself (which keeps "open in new tab" working) and the click handler does the jump.
 * The target element needs tabIndex={-1} to take focus.
 */
export function JumpLink({ targetElementId, children }: { targetElementId: string; children: ReactNode }) {
  const { pathname } = useLocation()

  function jumpToTargetElement(event: MouseEvent) {
    const isOpeningElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (isOpeningElsewhere) return
    event.preventDefault()
    const targetElement = document.getElementById(targetElementId)
    if (!targetElement) throw new Error(`Jump target "#${targetElementId}" is not on the page`)
    targetElement.focus({ preventScroll: true })
    targetElement.scrollIntoView()
  }

  return (
    <Link to={pathname} onClick={jumpToTargetElement}>
      {children}
    </Link>
  )
}
