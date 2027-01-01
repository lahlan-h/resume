/** Moves scroll and keyboard focus without touching the URL hash, which the router owns. */
export function jumpToSection(targetElementId: string) {
  const targetElement = document.getElementById(targetElementId)
  if (!targetElement) throw new Error(`No element with id "${targetElementId}" to jump to`)
  targetElement.focus({ preventScroll: true })
  targetElement.scrollIntoView({ block: 'start' })
}
