import { useEffect, useRef, useState } from 'react'

/** Distance from the top of the window to the line that decides which section is being read. Clears the sticky header. */
const READING_LINE_OFFSET_PX = 160

const SCROLL_INPUT_EVENT_NAMES = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const

/**
 * The reading line stays near the top of the window, then slides to the bottom over the last screenful of scrolling.
 * Without the slide, short sections at the end of the page could never reach the line.
 */
function getReadingLinePosition(): number {
  const maximumScrollDistance = document.documentElement.scrollHeight - window.innerHeight
  if (maximumScrollDistance <= 0) return READING_LINE_OFFSET_PX
  const slideDistance = Math.min(window.innerHeight, maximumScrollDistance)
  const remainingScrollDistance = maximumScrollDistance - window.scrollY
  const slideProgress = Math.min(1, Math.max(0, 1 - remainingScrollDistance / slideDistance))
  return READING_LINE_OFFSET_PX + (window.innerHeight - READING_LINE_OFFSET_PX) * slideProgress
}

/** Tracks the section being read, and jumps to a section on request. Keep the anchorIds array stable between renders. */
export function useSectionBeingRead(anchorIds: string[]) {
  const [anchorIdBeingRead, setAnchorIdBeingRead] = useState(anchorIds[0])
  /* A chosen section near the end of the page may not reach the reading line, so the choice stands until the reader scrolls. */
  const isHoldingChosenSection = useRef(false)

  useEffect(() => {
    const sectionsInView = new Set<Element>()

    function markSectionAtReadingLine() {
      if (isHoldingChosenSection.current || sectionsInView.size === 0) return
      const readingLinePosition = getReadingLinePosition()
      const lastAnchorIdAboveReadingLine = anchorIds
        .map(getSectionElement)
        .filter((section) => sectionsInView.has(section) && section.getBoundingClientRect().top <= readingLinePosition)
        .at(-1)?.id
      if (lastAnchorIdAboveReadingLine) setAnchorIdBeingRead(lastAnchorIdAboveReadingLine)
    }

    const sectionObserver = new IntersectionObserver((observerEntries) => {
      for (const observerEntry of observerEntries) {
        if (observerEntry.isIntersecting) sectionsInView.add(observerEntry.target)
        else sectionsInView.delete(observerEntry.target)
      }
      markSectionAtReadingLine()
    })
    for (const anchorId of anchorIds) sectionObserver.observe(getSectionElement(anchorId))

    function releaseChosenSection() {
      isHoldingChosenSection.current = false
    }
    for (const eventName of SCROLL_INPUT_EVENT_NAMES) {
      window.addEventListener(eventName, releaseChosenSection, { passive: true })
    }
    window.addEventListener('scroll', markSectionAtReadingLine, { passive: true })

    return () => {
      sectionObserver.disconnect()
      for (const eventName of SCROLL_INPUT_EVENT_NAMES) window.removeEventListener(eventName, releaseChosenSection)
      window.removeEventListener('scroll', markSectionAtReadingLine)
    }
  }, [anchorIds])

  function jumpToSection(anchorId: string) {
    const section = getSectionElement(anchorId)
    isHoldingChosenSection.current = true
    setAnchorIdBeingRead(anchorId)
    section.focus({ preventScroll: true })
    section.scrollIntoView({ block: 'start' })
  }

  return { anchorIdBeingRead, jumpToSection }
}

function getSectionElement(anchorId: string): HTMLElement {
  const section = document.getElementById(anchorId)
  if (!section) throw new Error(`No section on the page has the id "${anchorId}"`)
  return section
}
