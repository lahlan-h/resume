import { useEffect, useRef } from 'react'
import './GlyphWall.css'

/*
 * Fixed full-viewport wall of code glyphs that slowly change on their own.
 * Deliberately has no pointer, click or scroll input: nothing ripples.
 * Shared by every page and lab attempt; tune it here and in tokens.css only.
 */

const CODE_GLYPHS = Array.from('{}[]()<>/\\|;:=+-*&%$#@!?_~^01')
const CELL_WIDTH_PX = 22
const CELL_HEIGHT_PX = 28
const GLYPH_FONT_SIZE_PX = 15
const BLANK_CELL_PROBABILITY = 0.3
const GLYPH_CHANGES_PER_SECOND_PER_THOUSAND_CELLS = 6
const GLYPH_TRANSITION_DURATION_MS = 1600
const MINIMUM_FRAME_INTERVAL_MS = 50
const BRIGHTNESS_TIER_TOKEN_NAMES = [
  '--glyph-wall-color-dim',
  '--glyph-wall-color-mid',
  '--glyph-wall-color-bright',
] as const
const BRIGHTNESS_TIER_CUMULATIVE_WEIGHTS = [0.6, 0.9, 1]

type CellAppearance = { glyph: string; brightnessTier: number }
type CellTransition = { startedAtMs: number; nextAppearance: CellAppearance }

/** Deterministic 0..1 value per grid position, so a resize keeps the same starting wall. */
function hashGridPositionToUnitInterval(columnIndex: number, rowIndex: number, salt: number): number {
  let hash = (columnIndex * 374761393 + rowIndex * 668265263 + salt * 2147483647) | 0
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177)
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296
}

function appearanceFromUnitValues(blankRoll: number, glyphRoll: number, tierRoll: number): CellAppearance {
  const glyph = blankRoll < BLANK_CELL_PROBABILITY ? '' : CODE_GLYPHS[Math.floor(glyphRoll * CODE_GLYPHS.length)]
  const brightnessTier = BRIGHTNESS_TIER_CUMULATIVE_WEIGHTS.findIndex((cumulativeWeight) => tierRoll < cumulativeWeight)
  return { glyph, brightnessTier }
}

export function GlyphWall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const drawingContext = canvas?.getContext('2d')
    if (!canvas || !drawingContext) {
      throw new Error('GlyphWall could not get a 2D canvas context')
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let columnCount = 0
    let rowCount = 0
    let cellAppearances: CellAppearance[] = []
    let brightnessTierColors: string[] = []
    let glyphFontFamily = 'monospace'
    const cellTransitions = new Map<number, CellTransition>()
    let animationFrameId: number | null = null
    let previousFrameAtMs: number | null = null
    let pendingGlyphChangeBudget = 0

    function drawCell(cellIndex: number, appearance: CellAppearance, opacity: number) {
      const cellLeftPx = (cellIndex % columnCount) * CELL_WIDTH_PX
      const cellTopPx = Math.floor(cellIndex / columnCount) * CELL_HEIGHT_PX
      drawingContext!.clearRect(cellLeftPx, cellTopPx, CELL_WIDTH_PX, CELL_HEIGHT_PX)
      if (!appearance.glyph || opacity <= 0) return
      drawingContext!.globalAlpha = opacity
      drawingContext!.fillStyle = brightnessTierColors[appearance.brightnessTier]
      drawingContext!.fillText(appearance.glyph, cellLeftPx + CELL_WIDTH_PX / 2, cellTopPx + CELL_HEIGHT_PX / 2)
      drawingContext!.globalAlpha = 1
    }

    function rebuildWallAndDrawStaticFrame() {
      const devicePixelRatio = window.devicePixelRatio || 1
      const viewportWidthPx = window.innerWidth
      const viewportHeightPx = window.innerHeight
      canvas!.width = Math.round(viewportWidthPx * devicePixelRatio)
      canvas!.height = Math.round(viewportHeightPx * devicePixelRatio)
      drawingContext!.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)

      const computedStyle = getComputedStyle(canvas!)
      brightnessTierColors = BRIGHTNESS_TIER_TOKEN_NAMES.map((tokenName) => computedStyle.getPropertyValue(tokenName).trim())
      glyphFontFamily = computedStyle.getPropertyValue('--font-mono').trim() || 'monospace'
      drawingContext!.font = `${GLYPH_FONT_SIZE_PX}px ${glyphFontFamily}`
      drawingContext!.textAlign = 'center'
      drawingContext!.textBaseline = 'middle'

      columnCount = Math.ceil(viewportWidthPx / CELL_WIDTH_PX)
      rowCount = Math.ceil(viewportHeightPx / CELL_HEIGHT_PX)
      cellTransitions.clear()
      cellAppearances = Array.from({ length: columnCount * rowCount }, (_, cellIndex) => {
        const columnIndex = cellIndex % columnCount
        const rowIndex = Math.floor(cellIndex / columnCount)
        return appearanceFromUnitValues(
          hashGridPositionToUnitInterval(columnIndex, rowIndex, 1),
          hashGridPositionToUnitInterval(columnIndex, rowIndex, 2),
          hashGridPositionToUnitInterval(columnIndex, rowIndex, 3),
        )
      })
      cellAppearances.forEach((appearance, cellIndex) => drawCell(cellIndex, appearance, 1))
    }

    function startRandomCellTransitions(elapsedMs: number, nowMs: number) {
      pendingGlyphChangeBudget +=
        (cellAppearances.length / 1000) * GLYPH_CHANGES_PER_SECOND_PER_THOUSAND_CELLS * (elapsedMs / 1000)
      while (pendingGlyphChangeBudget >= 1) {
        pendingGlyphChangeBudget -= 1
        const cellIndex = Math.floor(Math.random() * cellAppearances.length)
        if (cellTransitions.has(cellIndex)) continue
        cellTransitions.set(cellIndex, {
          startedAtMs: nowMs,
          nextAppearance: appearanceFromUnitValues(Math.random(), Math.random(), Math.random()),
        })
      }
    }

    /** Each changing cell fades its old glyph out, then fades the new one in. */
    function advanceCellTransitions(nowMs: number) {
      for (const [cellIndex, transition] of cellTransitions) {
        const progress = (nowMs - transition.startedAtMs) / GLYPH_TRANSITION_DURATION_MS
        if (progress >= 1) {
          cellAppearances[cellIndex] = transition.nextAppearance
          cellTransitions.delete(cellIndex)
          drawCell(cellIndex, transition.nextAppearance, 1)
        } else if (progress < 0.5) {
          drawCell(cellIndex, cellAppearances[cellIndex], 1 - progress * 2)
        } else {
          drawCell(cellIndex, transition.nextAppearance, progress * 2 - 1)
        }
      }
    }

    function renderAnimationFrame(nowMs: number) {
      animationFrameId = requestAnimationFrame(renderAnimationFrame)
      if (previousFrameAtMs === null) {
        previousFrameAtMs = nowMs
        return
      }
      const elapsedMs = nowMs - previousFrameAtMs
      if (elapsedMs < MINIMUM_FRAME_INTERVAL_MS) return
      previousFrameAtMs = nowMs
      startRandomCellTransitions(elapsedMs, nowMs)
      advanceCellTransitions(nowMs)
    }

    function stopAnimation() {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
      animationFrameId = null
      previousFrameAtMs = null
    }

    function syncAnimationWithVisibilityAndMotionPreference() {
      stopAnimation()
      if (document.hidden) return
      if (reducedMotionQuery.matches) {
        // Settle any half-faded cells so the static frame is clean.
        rebuildWallAndDrawStaticFrame()
        return
      }
      animationFrameId = requestAnimationFrame(renderAnimationFrame)
    }

    rebuildWallAndDrawStaticFrame()
    syncAnimationWithVisibilityAndMotionPreference()
    // The mono webfont may arrive after first paint; redraw once so the wall uses it.
    document.fonts.ready.then(rebuildWallAndDrawStaticFrame)

    window.addEventListener('resize', rebuildWallAndDrawStaticFrame)
    document.addEventListener('visibilitychange', syncAnimationWithVisibilityAndMotionPreference)
    reducedMotionQuery.addEventListener('change', syncAnimationWithVisibilityAndMotionPreference)
    return () => {
      stopAnimation()
      window.removeEventListener('resize', rebuildWallAndDrawStaticFrame)
      document.removeEventListener('visibilitychange', syncAnimationWithVisibilityAndMotionPreference)
      reducedMotionQuery.removeEventListener('change', syncAnimationWithVisibilityAndMotionPreference)
    }
  }, [])

  return <canvas ref={canvasRef} className="glyph-wall" aria-hidden="true" />
}
