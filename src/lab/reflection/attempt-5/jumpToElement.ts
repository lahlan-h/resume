/** Plain #id links would be read as routes by HashRouter, so in-page jumps scroll and move focus by hand. */
export function jumpToElement(elementId: string) {
  const targetElement = document.getElementById(elementId)
  if (!targetElement) throw new Error(`No element with id "${elementId}" to jump to`)
  targetElement.scrollIntoView()
  targetElement.focus({ preventScroll: true })
}
