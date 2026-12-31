import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type PixelButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
} & (
  | { internalRoutePath: string; externalUrl?: never; onClick?: never; isPressed?: never }
  | { externalUrl: string; internalRoutePath?: never; onClick?: never; isPressed?: never }
  /** isPressed marks a toggle button as on or off for assistive technology. */
  | { onClick: () => void; isPressed?: boolean; internalRoutePath?: never; externalUrl?: never }
)

/** One look for three behaviours: a router link, an external link, or a real button. */
export function PixelButton({ children, variant = 'primary', internalRoutePath, externalUrl, onClick, isPressed }: PixelButtonProps) {
  const className = `pixel-button pixel-button--${variant}`
  if (internalRoutePath !== undefined) {
    return (
      <Link className={className} to={internalRoutePath}>
        {children}
      </Link>
    )
  }
  if (externalUrl !== undefined) {
    return (
      <a className={className} href={externalUrl}>
        {children}
      </a>
    )
  }
  return (
    <button className={className} type="button" onClick={onClick} aria-pressed={isPressed}>
      {children}
    </button>
  )
}
