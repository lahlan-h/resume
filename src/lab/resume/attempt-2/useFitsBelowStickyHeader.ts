import { useLayoutEffect, useRef, useState } from 'react'

/**
 * Whether an element can be pinned under the site header with all of it on screen.
 * A pinned element taller than the window would keep its lower part out of reach, and CSS cannot test for that.
 * The element's scroll-margin-top and scroll-margin-bottom give the clear space it needs above and below.
 */
export function useFitsBelowStickyHeader<MeasuredElement extends HTMLElement>() {
  const elementRef = useRef<MeasuredElement>(null)
  const [fitsBelowStickyHeader, setFitsBelowStickyHeader] = useState(false)

  useLayoutEffect(() => {
    const element = elementRef.current
    if (!element) throw new Error('useFitsBelowStickyHeader: elementRef is not attached to an element')

    const measureFit = () => {
      const { scrollMarginTop, scrollMarginBottom } = getComputedStyle(element)
      const clearSpace = parseFloat(scrollMarginTop) + parseFloat(scrollMarginBottom)
      setFitsBelowStickyHeader(element.offsetHeight + clearSpace <= window.innerHeight)
    }

    const resizeObserver = new ResizeObserver(measureFit)
    resizeObserver.observe(element)
    window.addEventListener('resize', measureFit)
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', measureFit)
    }
  }, [])

  return { elementRef, fitsBelowStickyHeader }
}
