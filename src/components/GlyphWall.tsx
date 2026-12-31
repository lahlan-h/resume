import { useEffect, useRef } from 'react'
import './GlyphWall.css'
import {
  CELL_HEIGHT_CSS_PX,
  CELL_WIDTH_CSS_PX,
  GLYPH_FONT_SIZE_CSS_PX,
  GLYPH_FONT_WEIGHT,
  GLYPH_SETS,
  LIGHT_GRID_SPACING_CSS_PX,
  LONGEST_WALL_CLOCK_START_OFFSET_SECONDS,
  MINIMUM_FRAME_INTERVAL_MS,
  STATIC_FRAME_TIME_SECONDS,
  type GlyphWallVariant,
} from './glyphWallSettings'
import { GLYPH_WALL_FRAGMENT_SHADER_SOURCE, GLYPH_WALL_VERTEX_SHADER_SOURCE } from './glyphWallShaders'

/*
 * Fixed full-viewport wall of tiny glyphs, drawn by WebGL.
 * Each cell swaps its character about once a second at its own pace, and a slow drifting light
 * brightens patches of the wall. It has no pointer, click or scroll input, so nothing ripples.
 * Shared by every page and lab attempt: tune it in glyphWallSettings.ts and tokens.css only.
 */

/** Picked once per page load so each visit opens on a different patch of light. Every mount shares it, so the wall never jumps back to its start. */
const WALL_CLOCK_START_OFFSET_SECONDS = Math.random() * LONGEST_WALL_CLOCK_START_OFFSET_SECONDS

const UNIFORM_NAMES = [
  'u_canvasSizeDevicePx',
  'u_cellSizeDevicePx',
  'u_devicePixelRatio',
  'u_lightGridColumnCount',
  'u_timeSeconds',
  'u_glyphAtlas',
  'u_glyphCount',
  'u_inkColor',
  'u_restingOpacity',
  'u_peakOpacity',
] as const

type UniformLocations = Record<(typeof UNIFORM_NAMES)[number], WebGLUniformLocation | null>

function compileShader(gl: WebGL2RenderingContext, shaderType: number, source: string): WebGLShader {
  const shader = gl.createShader(shaderType)
  if (!shader) throw new Error('GlyphWall could not create a shader')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  // A lost context also fails compilation; that case is handled by the context-restored listener.
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    throw new Error(`GlyphWall shader failed to compile: ${gl.getShaderInfoLog(shader)}`)
  }
  return shader
}

function createWallProgram(gl: WebGL2RenderingContext): { program: WebGLProgram; uniformLocations: UniformLocations } {
  const program = gl.createProgram()
  if (!program) throw new Error('GlyphWall could not create a shader program')
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, GLYPH_WALL_VERTEX_SHADER_SOURCE)
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, GLYPH_WALL_FRAGMENT_SHADER_SOURCE)
  gl.attachShader(program, vertexShader)
  gl.attachShader(program, fragmentShader)
  gl.linkProgram(program)
  gl.deleteShader(vertexShader)
  gl.deleteShader(fragmentShader)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error(`GlyphWall shader program failed to link: ${gl.getProgramInfoLog(program)}`)
  }
  const uniformLocations = Object.fromEntries(
    UNIFORM_NAMES.map((uniformName) => {
      const uniformLocation = gl.getUniformLocation(program, uniformName)
      if (!uniformLocation && !gl.isContextLost()) throw new Error(`GlyphWall shaders have no uniform named ${uniformName}`)
      return [uniformName, uniformLocation]
    }),
  ) as UniformLocations
  return { program, uniformLocations }
}

/** Lets tokens.css use any CSS colour syntax for the ink. */
function resolveCssColorToUnitRgb(cssColor: string): [number, number, number] {
  // A canvas silently keeps black when given a colour it cannot parse, which would hide the wall without a word.
  if (!CSS.supports('color', cssColor.trim())) {
    throw new Error(`GlyphWall needs a valid CSS colour in --glyph-wall-ink-color in tokens.css, got "${cssColor}"`)
  }
  const onePixelCanvas = document.createElement('canvas')
  onePixelCanvas.width = 1
  onePixelCanvas.height = 1
  const drawingContext = onePixelCanvas.getContext('2d', { willReadFrequently: true })
  if (!drawingContext) throw new Error('GlyphWall could not get a 2D canvas context to read its ink colour')
  drawingContext.fillStyle = cssColor
  drawingContext.fillRect(0, 0, 1, 1)
  const [red, green, blue] = drawingContext.getImageData(0, 0, 1, 1).data
  return [red / 255, green / 255, blue / 255]
}

function readRequiredNumberToken(computedStyle: CSSStyleDeclaration, tokenName: string): number {
  const tokenValue = Number.parseFloat(computedStyle.getPropertyValue(tokenName))
  if (Number.isNaN(tokenValue)) throw new Error(`GlyphWall needs a numeric ${tokenName} in tokens.css`)
  return tokenValue
}

export function GlyphWall({ variant }: { variant: GlyphWallVariant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { glyphSetName, areRestingGlyphsVisible } = variant

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) throw new Error('GlyphWall canvas was not mounted')
    const gl = canvas.getContext('webgl2', { antialias: false, depth: false, stencil: false, powerPreference: 'low-power' })
    if (!gl) {
      // The wall is decoration: without WebGL2 the page simply keeps its plain background.
      console.warn('GlyphWall: WebGL2 is unavailable, so the background wall is not drawn.')
      return
    }

    const glyphCharacters = Array.from(GLYPH_SETS[glyphSetName])
    const glyphAtlasCanvas = document.createElement('canvas')
    const glyphAtlasDrawingContext = glyphAtlasCanvas.getContext('2d')
    if (!glyphAtlasDrawingContext) throw new Error('GlyphWall could not get a 2D canvas context for its glyph atlas')

    const computedStyle = getComputedStyle(canvas)
    const fontFamily = computedStyle.getPropertyValue('--font-mono').trim() || 'monospace'
    const inkColor = resolveCssColorToUnitRgb(computedStyle.getPropertyValue('--glyph-wall-ink-color'))
    const peakOpacity = readRequiredNumberToken(computedStyle, '--glyph-wall-peak-opacity')
    const restingOpacity = areRestingGlyphsVisible ? readRequiredNumberToken(computedStyle, '--glyph-wall-resting-opacity') : 0

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let wallProgram: WebGLProgram | null = null
    let uniformLocations: UniformLocations | null = null
    let glyphAtlasTexture: WebGLTexture | null = null
    let appliedLayoutSignature = ''
    let lightGridVertexCount = 0
    let exactCanvasSizeDevicePx: { width: number; height: number } | null = null
    let animationFrameId: number | null = null
    let previousFrameDrawnAtMs = Number.NEGATIVE_INFINITY
    let devicePixelRatioQuery: MediaQueryList | null = null

    function createGlResources() {
      const created = createWallProgram(gl!)
      wallProgram = created.program
      uniformLocations = created.uniformLocations
      glyphAtlasTexture = gl!.createTexture()
      gl!.useProgram(wallProgram)
      gl!.activeTexture(gl!.TEXTURE0)
      gl!.bindTexture(gl!.TEXTURE_2D, glyphAtlasTexture)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.NEAREST)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.NEAREST)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE)
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE)
      gl!.uniform1i(uniformLocations.u_glyphAtlas, 0)
      gl!.uniform1ui(uniformLocations.u_glyphCount, glyphCharacters.length)
      gl!.uniform3fv(uniformLocations.u_inkColor, inkColor)
      gl!.uniform1f(uniformLocations.u_restingOpacity, restingOpacity)
      gl!.uniform1f(uniformLocations.u_peakOpacity, peakOpacity)
      appliedLayoutSignature = ''
    }

    /** One row of glyphs, each drawn once in white inside its own cell; the shader copies texels from it one to one. */
    function drawGlyphAtlas(cellWidthDevicePx: number, cellHeightDevicePx: number, devicePixelRatio: number) {
      glyphAtlasCanvas.width = cellWidthDevicePx * glyphCharacters.length
      glyphAtlasCanvas.height = cellHeightDevicePx
      glyphAtlasDrawingContext!.font = `${GLYPH_FONT_WEIGHT} ${GLYPH_FONT_SIZE_CSS_PX * devicePixelRatio}px ${fontFamily}`
      glyphAtlasDrawingContext!.fillStyle = '#ffffff'
      glyphAtlasDrawingContext!.textAlign = 'center'
      glyphAtlasDrawingContext!.textBaseline = 'middle'
      glyphCharacters.forEach((glyphCharacter, glyphIndex) => {
        const cellLeftDevicePx = glyphIndex * cellWidthDevicePx
        // Clip so a wide glyph in a fallback font cannot spill into its neighbour's cell.
        glyphAtlasDrawingContext!.save()
        glyphAtlasDrawingContext!.beginPath()
        glyphAtlasDrawingContext!.rect(cellLeftDevicePx, 0, cellWidthDevicePx, cellHeightDevicePx)
        glyphAtlasDrawingContext!.clip()
        glyphAtlasDrawingContext!.fillText(glyphCharacter, cellLeftDevicePx + cellWidthDevicePx / 2, cellHeightDevicePx / 2)
        glyphAtlasDrawingContext!.restore()
      })
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, glyphAtlasCanvas)
    }

    /** Matches the drawing buffer, atlas and uniforms to the canvas's current size, pixel ratio and font. */
    function applyLayoutIfChanged() {
      const devicePixelRatio = window.devicePixelRatio || 1
      const canvasBox = canvas!.getBoundingClientRect()
      const roundedCanvasWidthDevicePx = Math.round(canvasBox.width * devicePixelRatio)
      const roundedCanvasHeightDevicePx = Math.round(canvasBox.height * devicePixelRatio)
      // The browser's exact device-pixel box avoids a one-pixel rounding error at fractional pixel ratios.
      // DevTools device emulation reports that box in the real screen's pixels, which disagrees with the
      // emulated ratio, so use it only when the two agree to within a pixel.
      const isExactSizeConsistentWithPixelRatio =
        exactCanvasSizeDevicePx !== null &&
        Math.abs(exactCanvasSizeDevicePx.width - roundedCanvasWidthDevicePx) <= 1 &&
        Math.abs(exactCanvasSizeDevicePx.height - roundedCanvasHeightDevicePx) <= 1
      const canvasWidthDevicePx = isExactSizeConsistentWithPixelRatio ? exactCanvasSizeDevicePx!.width : roundedCanvasWidthDevicePx
      const canvasHeightDevicePx = isExactSizeConsistentWithPixelRatio ? exactCanvasSizeDevicePx!.height : roundedCanvasHeightDevicePx
      const isMonoFontLoaded = document.fonts.check(`${GLYPH_FONT_WEIGHT} ${GLYPH_FONT_SIZE_CSS_PX}px ${fontFamily}`)
      const layoutSignature = [canvasWidthDevicePx, canvasHeightDevicePx, devicePixelRatio, isMonoFontLoaded].join('|')
      if (layoutSignature === appliedLayoutSignature) return
      appliedLayoutSignature = layoutSignature

      const cellWidthDevicePx = Math.max(1, Math.round(CELL_WIDTH_CSS_PX * devicePixelRatio))
      const cellHeightDevicePx = Math.max(1, Math.round(CELL_HEIGHT_CSS_PX * devicePixelRatio))
      const lightGridSpacingDevicePx = LIGHT_GRID_SPACING_CSS_PX * devicePixelRatio
      const lightGridColumnCount = Math.ceil(canvasWidthDevicePx / lightGridSpacingDevicePx)
      const lightGridRowCount = Math.ceil(canvasHeightDevicePx / lightGridSpacingDevicePx)
      lightGridVertexCount = lightGridColumnCount * lightGridRowCount * 6

      canvas!.width = canvasWidthDevicePx
      canvas!.height = canvasHeightDevicePx
      gl!.viewport(0, 0, canvasWidthDevicePx, canvasHeightDevicePx)
      drawGlyphAtlas(cellWidthDevicePx, cellHeightDevicePx, devicePixelRatio)
      gl!.uniform2f(uniformLocations!.u_canvasSizeDevicePx, canvasWidthDevicePx, canvasHeightDevicePx)
      gl!.uniform2i(uniformLocations!.u_cellSizeDevicePx, cellWidthDevicePx, cellHeightDevicePx)
      gl!.uniform1f(uniformLocations!.u_devicePixelRatio, devicePixelRatio)
      gl!.uniform1i(uniformLocations!.u_lightGridColumnCount, lightGridColumnCount)
    }

    function drawFrame() {
      if (gl!.isContextLost()) return
      const wallTimeSeconds = reducedMotionQuery.matches
        ? STATIC_FRAME_TIME_SECONDS
        : WALL_CLOCK_START_OFFSET_SECONDS + performance.now() / 1000
      gl!.uniform1f(uniformLocations!.u_timeSeconds, wallTimeSeconds)
      gl!.drawArrays(gl!.TRIANGLES, 0, lightGridVertexCount)
    }

    /** For anything that can change size, pixel ratio or font. The animation loop itself only calls drawFrame. */
    function applyLayoutAndDraw() {
      if (gl!.isContextLost()) return
      applyLayoutIfChanged()
      drawFrame()
    }

    function renderAnimationFrame(nowMs: number) {
      animationFrameId = requestAnimationFrame(renderAnimationFrame)
      if (nowMs - previousFrameDrawnAtMs < MINIMUM_FRAME_INTERVAL_MS) return
      previousFrameDrawnAtMs = nowMs
      drawFrame()
    }

    function stopAnimation() {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
      animationFrameId = null
    }

    /** Animates only while the tab is visible and motion is allowed; otherwise leaves one still frame. */
    function syncAnimationWithVisibilityAndMotionPreference() {
      stopAnimation()
      if (document.hidden) return
      applyLayoutAndDraw()
      if (!reducedMotionQuery.matches) animationFrameId = requestAnimationFrame(renderAnimationFrame)
    }

    function handleCanvasResize(resizeEntries: ResizeObserverEntry[]) {
      const exactSize = resizeEntries[0]?.devicePixelContentBoxSize?.[0]
      exactCanvasSizeDevicePx = exactSize ? { width: exactSize.inlineSize, height: exactSize.blockSize } : null
      // Setting canvas.width clears the drawing buffer, so every size change must be followed by a draw.
      applyLayoutAndDraw()
    }

    /** Dragging the window to a screen with a different pixel density changes neither size nor layout, so watch for it. */
    function watchDevicePixelRatio() {
      devicePixelRatioQuery?.removeEventListener('change', handleDevicePixelRatioChange)
      devicePixelRatioQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      devicePixelRatioQuery.addEventListener('change', handleDevicePixelRatioChange)
    }

    function handleDevicePixelRatioChange() {
      watchDevicePixelRatio()
      applyLayoutAndDraw()
    }

    function handleContextLost(event: Event) {
      // Without preventDefault the browser never restores the context.
      event.preventDefault()
      stopAnimation()
    }

    function handleContextRestored() {
      createGlResources()
      syncAnimationWithVisibilityAndMotionPreference()
    }

    createGlResources()
    syncAnimationWithVisibilityAndMotionPreference()
    watchDevicePixelRatio()

    const canvasResizeObserver = new ResizeObserver(handleCanvasResize)
    try {
      // The exact device-pixel box keeps glyphs crisp at fractional pixel ratios such as 125% display scaling.
      canvasResizeObserver.observe(canvas, { box: 'device-pixel-content-box' })
    } catch {
      // Safari does not offer that box; applyLayoutIfChanged then works the size out from the CSS box.
      canvasResizeObserver.observe(canvas)
    }
    // The mono webfont may arrive after first paint; redraw so the atlas uses it.
    document.fonts.addEventListener('loadingdone', applyLayoutAndDraw)
    document.addEventListener('visibilitychange', syncAnimationWithVisibilityAndMotionPreference)
    reducedMotionQuery.addEventListener('change', syncAnimationWithVisibilityAndMotionPreference)
    canvas.addEventListener('webglcontextlost', handleContextLost)
    canvas.addEventListener('webglcontextrestored', handleContextRestored)

    return () => {
      stopAnimation()
      canvasResizeObserver.disconnect()
      document.fonts.removeEventListener('loadingdone', applyLayoutAndDraw)
      document.removeEventListener('visibilitychange', syncAnimationWithVisibilityAndMotionPreference)
      reducedMotionQuery.removeEventListener('change', syncAnimationWithVisibilityAndMotionPreference)
      devicePixelRatioQuery?.removeEventListener('change', handleDevicePixelRatioChange)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored)
      gl.deleteProgram(wallProgram)
      gl.deleteTexture(glyphAtlasTexture)
    }
  }, [glyphSetName, areRestingGlyphsVisible])

  return <canvas ref={canvasRef} className="glyph-wall" aria-hidden="true" />
}
