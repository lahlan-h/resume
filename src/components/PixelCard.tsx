import type { HTMLAttributes } from 'react'
import type { AccentTone } from './accentTone'

type PixelCardProps = {
  as?: 'div' | 'section' | 'article' | 'li' | 'aside'
  /** Colours the border; omit for the default off-white border. */
  accentTone?: AccentTone
  /** 'flat' drops the hard shadow, for cards nested inside other cards. */
  elevation?: 'raised' | 'flat'
} & HTMLAttributes<HTMLElement>

export function PixelCard({ as: RenderedElement = 'div', accentTone, elevation = 'raised', className, ...elementProps }: PixelCardProps) {
  const classNames = ['pixel-card', `pixel-card--${elevation}`, accentTone && `tone-${accentTone}`, className]
  return <RenderedElement className={classNames.filter(Boolean).join(' ')} {...elementProps} />
}
