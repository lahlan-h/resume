/*
 * Every number that shapes the glyph wall, in one place.
 * Colour and opacity live in src/styles/tokens.css (--glyph-wall-*).
 */

/** One grid cell. The canvas rounds these to whole device pixels so glyphs stay crisp. */
export const CELL_WIDTH_CSS_PX = 6.5
export const CELL_HEIGHT_CSS_PX = 13
export const GLYPH_FONT_SIZE_CSS_PX = 9
export const GLYPH_FONT_WEIGHT = 400

/** How often one cell swaps its character. Each cell keeps its own pace within the range below. */
export const AVERAGE_GLYPH_CHANGES_PER_SECOND = 1.2
export const SLOWEST_CELL_PACE_MULTIPLIER = 0.6
export const FASTEST_CELL_PACE_MULTIPLIER = 1.4

/**
 * Swaps are instant, so drawing on every screen refresh would only cost battery.
 * 45 ms lands on every third refresh of a 60 Hz screen: 20 frames a second.
 */
export const MINIMUM_FRAME_INTERVAL_MS = 45

/** The frame shown under prefers-reduced-motion. */
export const STATIC_FRAME_TIME_SECONDS = 0

/** Each page load starts the wall at a random moment up to this far in, so visits do not all open on the same picture. */
export const LONGEST_WALL_CLOCK_START_OFFSET_SECONDS = 3600

/** The drifting light that brightens patches of the wall. It never reacts to input. */
export const WIND_SPEED_CSS_PX_PER_SECOND = 50
export const WIND_HEADING_DEGREES_BELOW_HORIZONTAL = 30
export const GUST_LENGTH_CSS_PX = 470
export const GUST_WIDTH_CSS_PX = 155
/**
 * Gust strength runs 0..1 and sits near 0.5 on average. Raising both leaves more of the wall at rest;
 * moving them closer together gives patches a flatter inside and a harder edge.
 */
export const GUST_STRENGTH_WHERE_LIGHT_STARTS = 0.55
export const GUST_STRENGTH_WHERE_LIGHT_IS_FULL = 0.7
/** The light is worked out at the corners of squares this size and blended between them; it is far smoother than that. */
export const LIGHT_GRID_SPACING_CSS_PX = 13

export const GLYPH_SETS = {
  codeSymbols: '{}[]()<>/\\|;:=+-*&%$#@!?_~^01',
  lettersAndDigits: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
} as const

export type GlyphSetName = keyof typeof GLYPH_SETS

/** The two choices still open for review on /styleguide. */
export type GlyphWallVariant = {
  glyphSetName: GlyphSetName
  /** false hides glyphs outside the drifting light, leaving most of the wall dark. */
  areRestingGlyphsVisible: boolean
}

export const DEFAULT_GLYPH_WALL_VARIANT: GlyphWallVariant = {
  glyphSetName: 'codeSymbols',
  areRestingGlyphsVisible: true,
}
