/** HashRouter owns the URL hash, so jumps within the page scroll and move focus by hand. */
export function scrollAndFocusElementById(elementId: string) {
  const targetElement = document.getElementById(elementId)
  if (!targetElement) throw new Error(`No element with id "${elementId}" to jump to`)
  targetElement.scrollIntoView()
  targetElement.focus({ preventScroll: true })
}
