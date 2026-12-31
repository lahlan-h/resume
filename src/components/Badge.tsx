import type { ReactNode } from 'react'
import type { AccentTone } from './accentTone'

export function Badge({ children, accentTone }: { children: ReactNode; accentTone?: AccentTone }) {
  return <span className={`badge ${accentTone ? `tone-${accentTone}` : ''}`}>{children}</span>
}
