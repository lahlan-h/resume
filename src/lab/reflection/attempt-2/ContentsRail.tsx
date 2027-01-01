import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'
import styles from './ReflectionPage.module.css'

export type ContentsItem = { anchorId: string; heading: string; marker: ReactNode }

type ContentsRailProps = {
  contentsItems: ContentsItem[]
  anchorIdBeingRead: string
  onSectionChosen: (anchorId: string) => void
}

/** A rail beside the answers on wide screens. On phones the same list folds into a menu that sticks to the top. */
export function ContentsRail({ contentsItems, anchorIdBeingRead, onSectionChosen }: ContentsRailProps) {
  const [isPhoneMenuOpen, setIsPhoneMenuOpen] = useState(false)
  const phoneMenuButton = useRef<HTMLButtonElement>(null)
  const railElement = useRef<HTMLElement>(null)
  const contentsListId = useId()
  const itemBeingRead = contentsItems.find((contentsItem) => contentsItem.anchorId === anchorIdBeingRead)

  /* In a very short window the rail itself scrolls. scrollIntoView would also move the page and cut a jump short. */
  useEffect(() => {
    const rail = railElement.current
    const buttonBeingRead = rail?.querySelector<HTMLElement>('[aria-current]')
    if (!rail || !buttonBeingRead) return
    rail.scrollTop = buttonBeingRead.offsetTop - (rail.clientHeight - buttonBeingRead.offsetHeight) / 2
  }, [anchorIdBeingRead])

  function closePhoneMenuOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !isPhoneMenuOpen) return
    setIsPhoneMenuOpen(false)
    phoneMenuButton.current?.focus()
  }

  function closePhoneMenuWhenFocusLeaves(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsPhoneMenuOpen(false)
  }

  return (
    /* tabIndex: Safari does not focus a clicked button, so focus must land on the nav instead of leaving it and closing the menu. */
    <nav
      ref={railElement}
      className={styles.contentsRail}
      aria-label="Contents"
      tabIndex={-1}
      onKeyDown={closePhoneMenuOnEscape}
      onBlur={closePhoneMenuWhenFocusLeaves}
    >
      <p className={styles.railTitle}>Contents</p>
      <button
        ref={phoneMenuButton}
        type="button"
        className={styles.phoneMenuButton}
        aria-expanded={isPhoneMenuOpen}
        aria-controls={contentsListId}
        onClick={() => setIsPhoneMenuOpen(!isPhoneMenuOpen)}
      >
        <span className={styles.phoneMenuLabel}>Contents</span>
        <span className={styles.phoneMenuSectionBeingRead}>{itemBeingRead?.heading}</span>
        <svg className={styles.phoneMenuArrow} viewBox="0 0 7 4" width="21" height="12" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
          <path d="M0 0h7v1H6v1H5v1H4v1H3V3H2V2H1V1H0z" />
        </svg>
      </button>
      <ul id={contentsListId} className={`${styles.contentsList} ${isPhoneMenuOpen ? styles.contentsListOpenOnPhone : ''}`}>
        {contentsItems.map(({ anchorId, heading, marker }) => (
          <li key={anchorId}>
            <button
              type="button"
              className={styles.contentsButton}
              aria-current={anchorId === anchorIdBeingRead ? 'true' : undefined}
              onClick={() => {
                setIsPhoneMenuOpen(false)
                onSectionChosen(anchorId)
              }}
            >
              <span className={styles.contentsMarker} aria-hidden="true">
                {marker}
              </span>
              <span>{heading}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
