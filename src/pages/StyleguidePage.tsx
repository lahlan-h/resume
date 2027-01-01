import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import type { AccentTone } from '../components/accentTone'
import { Badge } from '../components/Badge'
import { PixelButton } from '../components/PixelButton'
import { PixelCard } from '../components/PixelCard'
import { Placeholder } from '../components/Placeholder'
import type { GlyphWallReviewContext } from '../components/SiteLayout'
import { Timeline, TimelineEntryCard, TimelineYearMarker } from '../components/Timeline'
import type { TimelineEntry } from '../content/types'
import './StyleguidePage.css'

const PALETTE_TOKENS = [
  { tokenName: '--color-background', role: 'Page background' },
  { tokenName: '--color-surface', role: 'Cards, header, footer' },
  { tokenName: '--color-surface-raised', role: 'Nested boxes' },
  { tokenName: '--color-text', role: 'Text and borders' },
  { tokenName: '--color-text-muted', role: 'Dates, captions' },
  { tokenName: '--color-accent-green', role: 'Primary, experience' },
  { tokenName: '--color-accent-amber', role: 'Focus, hover, placeholders' },
  { tokenName: '--color-accent-cyan', role: 'Links, projects' },
  { tokenName: '--color-accent-pink', role: 'Random stuff' },
  { tokenName: '--glyph-wall-ink-color', role: 'Wall glyph ink, shown at low opacity' },
]

const TYPE_SCALE_SAMPLES = [
  { tokenName: '--font-size-display-1', fontToken: '--font-display', usage: 'h1, page title' },
  { tokenName: '--font-size-display-2', fontToken: '--font-display', usage: 'h2, section heading' },
  { tokenName: '--font-size-display-3', fontToken: '--font-display', usage: 'h3, card title' },
  { tokenName: '--font-size-display-4', fontToken: '--font-display', usage: 'h4, sub-heading in a write-up' },
  { tokenName: '--font-size-body-large', fontToken: '--font-body', usage: 'Lead paragraph' },
  { tokenName: '--font-size-body', fontToken: '--font-body', usage: 'Body text' },
  { tokenName: '--font-size-small', fontToken: '--font-mono', usage: 'Dates, labels, captions' },
  { tokenName: '--font-size-tiny', fontToken: '--font-mono', usage: 'Badges' },
]

const DISPLAY_FONT_CANDIDATES = [
  { fontFamilyName: 'IBM Plex Mono', fontWeight: 600, note: 'in use, same as the navigation' },
  { fontFamilyName: 'Pixelify Sans', fontWeight: 500, note: 'candidate' },
  { fontFamilyName: 'Silkscreen', fontWeight: 400, note: 'candidate' },
  { fontFamilyName: 'VT323', fontWeight: 400, note: 'candidate' },
  { fontFamilyName: 'Press Start 2P', fontWeight: 400, note: 'the earlier choice' },
]

const ACCENT_TONES: AccentTone[] = ['green', 'amber', 'cyan', 'pink']

const SAMPLE_TEXT = 'The quick brown fox jumps over the lazy dog 0123456789'

/* Sample entries exist only to show the timeline pieces; the real entries live in src/content/timeline.ts. */
const SAMPLE_TIMELINE_ENTRIES: TimelineEntry[] = [
  { date: '2023-02', type: 'experience', title: 'Sample experience', icon: '▲', blurb: '', body: [] },
  { date: '2023-09', type: 'project', title: 'Sample project', icon: '◆', blurb: '', body: [] },
  { date: '2024-04', type: 'random', title: 'Sample random stuff', blurb: '', body: [] },
]

const IDEAS_TO_TRY = [
  'Swap the heading font: compare the candidates under Type.',
  'CRT scanline overlay on cards or on the photo only.',
  'Dithered or duotone treatment for photos so they sit inside the palette.',
  'Pixel-art icons (16×16) for timeline entry types instead of text glyphs.',
  'A blinking block cursor after page titles.',
  'One accent colour per page, taken from the four accents.',
  'Brighter wall glyphs in the page margins, dimmer behind the content column.',
  'Year markers that fill in as you scroll past them.',
  'A light "paper terminal" palette as an alternative theme.',
]

/** The two wall choices that are still Lachlan's to make. Remove this once both are settled. */
function GlyphWallReviewControls() {
  const { glyphWallVariant, setGlyphWallVariant } = useOutletContext<GlyphWallReviewContext>()
  const { glyphSetName, areRestingGlyphsVisible } = glyphWallVariant
  return (
    <div className="styleguide-wall-controls">
      <div className="styleguide-row" role="group" aria-label="Glyph set">
        <span className="mono-label">Glyph set</span>
        <PixelButton
          variant={glyphSetName === 'codeSymbols' ? 'primary' : 'secondary'}
          isPressed={glyphSetName === 'codeSymbols'}
          onClick={() => setGlyphWallVariant({ ...glyphWallVariant, glyphSetName: 'codeSymbols' })}
        >
          Code symbols
        </PixelButton>
        <PixelButton
          variant={glyphSetName === 'lettersAndDigits' ? 'primary' : 'secondary'}
          isPressed={glyphSetName === 'lettersAndDigits'}
          onClick={() => setGlyphWallVariant({ ...glyphWallVariant, glyphSetName: 'lettersAndDigits' })}
        >
          Letters and digits
        </PixelButton>
      </div>
      <div className="styleguide-row" role="group" aria-label="Glyphs outside the drifting light">
        <span className="mono-label">Outside the light</span>
        <PixelButton
          variant={areRestingGlyphsVisible ? 'primary' : 'secondary'}
          isPressed={areRestingGlyphsVisible}
          onClick={() => setGlyphWallVariant({ ...glyphWallVariant, areRestingGlyphsVisible: true })}
        >
          Faintly visible
        </PixelButton>
        <PixelButton
          variant={areRestingGlyphsVisible ? 'secondary' : 'primary'}
          isPressed={!areRestingGlyphsVisible}
          onClick={() => setGlyphWallVariant({ ...glyphWallVariant, areRestingGlyphsVisible: false })}
        >
          Hidden
        </PixelButton>
      </div>
    </div>
  )
}

export function StyleguidePage() {
  const [isWallOnlyViewActive, setIsWallOnlyViewActive] = useState(false)

  if (isWallOnlyViewActive) {
    return (
      <div className="styleguide-wall-only">
        <PixelCard className="stack">
          <GlyphWallReviewControls />
          <div>
            <PixelButton variant="ghost" onClick={() => setIsWallOnlyViewActive(false)}>
              Show styleguide
            </PixelButton>
          </div>
        </PixelCard>
      </div>
    )
  }

  return (
    <div className="stack stack--loose">
      <header className="stack">
        <h1>Styleguide</h1>
        <p>
          The shared look every page is built from. Values live in <code>src/styles/tokens.css</code>.
        </p>
      </header>

      <section className="stack" aria-labelledby="styleguide-palette">
        <h2 id="styleguide-palette">Palette</h2>
        <ul className="card-grid styleguide-swatches">
          {PALETTE_TOKENS.map(({ tokenName, role }) => (
            <li key={tokenName} className="styleguide-swatch">
              <span className="styleguide-swatch__chip" style={{ background: `var(${tokenName})` }} />
              <code>{tokenName}</code>
              <span>{role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="stack" aria-labelledby="styleguide-type">
        <h2 id="styleguide-type">Type</h2>
        <PixelCard className="stack">
          {TYPE_SCALE_SAMPLES.map(({ tokenName, fontToken, usage }) => (
            <div key={tokenName} className="styleguide-type-row">
              <span className="mono-label">
                {tokenName} · {usage}
              </span>
              <span
                style={{
                  fontFamily: `var(${fontToken})`,
                  fontSize: `var(${tokenName})`,
                  fontWeight: fontToken === '--font-display' ? 'var(--font-weight-display)' : undefined,
                }}
              >
                {SAMPLE_TEXT}
              </span>
            </div>
          ))}
        </PixelCard>
        <h3>Display font candidates</h3>
        <PixelCard className="stack">
          {DISPLAY_FONT_CANDIDATES.map(({ fontFamilyName, fontWeight, note }) => (
            <div key={fontFamilyName} className="styleguide-type-row">
              <span className="mono-label">
                {fontFamilyName} · {note}
              </span>
              <span style={{ fontFamily: `'${fontFamilyName}'`, fontWeight, fontSize: 'var(--font-size-display-2)' }}>
                Lachlan Head · Internship reflection
              </span>
              <span className="heading-label" style={{ fontFamily: `'${fontFamilyName}'`, fontWeight, fontSize: 'var(--font-size-display-3)' }}>
                Technical skills
              </span>
            </div>
          ))}
        </PixelCard>
      </section>

      <section className="stack" aria-labelledby="styleguide-buttons">
        <h2 id="styleguide-buttons">Buttons</h2>
        <div className="styleguide-row">
          <PixelButton onClick={() => {}}>Primary</PixelButton>
          <PixelButton variant="secondary" onClick={() => {}}>
            Secondary
          </PixelButton>
          <PixelButton variant="ghost" onClick={() => {}}>
            Ghost
          </PixelButton>
          <a href="#styleguide-buttons">A text link</a>
        </div>
      </section>

      <section className="stack" aria-labelledby="styleguide-badges">
        <h2 id="styleguide-badges">Badges</h2>
        <div className="styleguide-row">
          <Badge>Default</Badge>
          {ACCENT_TONES.map((accentTone) => (
            <Badge key={accentTone} accentTone={accentTone}>
              {accentTone}
            </Badge>
          ))}
        </div>
      </section>

      <section className="stack" aria-labelledby="styleguide-cards">
        <h2 id="styleguide-cards">Cards</h2>
        <div className="card-grid">
          <PixelCard className="stack">
            <h3>Raised card</h3>
            <p>Default border with the hard shadow. Body text sits on an opaque surface so the wall never shows through it.</p>
          </PixelCard>
          <PixelCard accentTone="cyan" className="stack">
            <h3>Toned card</h3>
            <p>Same card with an accent border.</p>
            <PixelCard elevation="flat">A flat card nested inside.</PixelCard>
          </PixelCard>
          <PixelCard className="stack">
            <h3>Placeholder</h3>
            <Placeholder prompt="One line saying what Lachlan will write here." />
          </PixelCard>
        </div>
      </section>

      <section className="stack" aria-labelledby="styleguide-timeline">
        <h2 id="styleguide-timeline">Timeline pieces</h2>
        <div className="styleguide-row">
          <TimelineYearMarker year={2023} />
          <div className="styleguide-timeline-card">
            <TimelineEntryCard entry={SAMPLE_TIMELINE_ENTRIES[1]} />
          </div>
        </div>
        <h3>Assembled</h3>
        <Timeline entries={SAMPLE_TIMELINE_ENTRIES} />
      </section>

      <section className="stack" aria-labelledby="styleguide-background">
        <h2 id="styleguide-background">Background</h2>
        <PixelCard className="stack">
          <p>
            The glyph wall on its own. Every cell swaps to a new character about once a second, each at its own pace,
            and a slow drifting light brightens patches of the wall. Nothing responds to the cursor, clicks or
            scrolling. It pauses when the tab is hidden and holds a static frame under reduced motion. Tune it in{' '}
            <code>src/components/glyphWallSettings.ts</code> and the <code>--glyph-wall-*</code> tokens.
          </p>
          <GlyphWallReviewControls />
        </PixelCard>
        <div className="styleguide-wall-window" role="img" aria-label="Window showing the glyph wall with no content over it" />
        <div>
          <PixelButton variant="secondary" onClick={() => setIsWallOnlyViewActive(true)}>
            View wall full screen
          </PixelButton>
        </div>
      </section>

      <section className="stack" aria-labelledby="styleguide-ideas">
        <h2 id="styleguide-ideas">Ideas to try</h2>
        <PixelCard>
          <ul className="styleguide-ideas">
            {IDEAS_TO_TRY.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
        </PixelCard>
      </section>
    </div>
  )
}
