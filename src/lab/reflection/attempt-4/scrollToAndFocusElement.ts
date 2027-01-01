/** Stands in for a hash link, which HashRouter would treat as a route change. */
export function scrollToAndFocusElement({
  elementIdToFocus,
  elementIdToScrollTo = elementIdToFocus,
}: {
  elementIdToFocus: string
  elementIdToScrollTo?: string
}) {
  const elementToFocus = document.getElementById(elementIdToFocus)
  const elementToScrollTo = document.getElementById(elementIdToScrollTo)
  if (!elementToFocus || !elementToScrollTo) {
    throw new Error(`Cannot jump to "${elementIdToFocus}": element not found`)
  }
  elementToFocus.focus({ preventScroll: true })
  elementToScrollTo.scrollIntoView({ block: 'start' })
}
