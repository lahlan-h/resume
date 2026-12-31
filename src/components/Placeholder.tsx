/** Clearly marked stand-in for text or media Lachlan has not supplied yet. Never fill these with invented prose. */
export function Placeholder({ prompt, label = 'Placeholder' }: { prompt: string; label?: string }) {
  return (
    <div className="placeholder">
      <span className="placeholder__label">{label}</span>
      <span className="placeholder__prompt">{prompt}</span>
    </div>
  )
}
