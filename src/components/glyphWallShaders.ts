import {
  AVERAGE_GLYPH_CHANGES_PER_SECOND,
  FASTEST_CELL_PACE_MULTIPLIER,
  GUST_LENGTH_CSS_PX,
  GUST_STRENGTH_WHERE_LIGHT_IS_FULL,
  GUST_STRENGTH_WHERE_LIGHT_STARTS,
  GUST_WIDTH_CSS_PX,
  LIGHT_GRID_SPACING_CSS_PX,
  SLOWEST_CELL_PACE_MULTIPLIER,
  WIND_HEADING_DEGREES_BELOW_HORIZONTAL,
  WIND_SPEED_CSS_PX_PER_SECOND,
} from './glyphWallSettings'

/*
 * The wall is a pure function of position and time, split across two shaders:
 *   vertex shader   - how strong the drifting light is, worked out on a coarse grid of squares because the
 *                     light is far smoother than a glyph and costs too much to compute for every pixel;
 *   fragment shader - which grid cell a pixel is in, which character that cell shows right now (it swaps
 *                     instantly, at the cell's own pace), and how brightly to draw it.
 * Neither shader reads the pointer, clicks or scroll position.
 */

/** toFixed always writes a decimal point, which GLSL needs to read a number as a float. */
const glslFloat = (value: number) => value.toFixed(3)

const SHARED_HEADER = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 u_canvasSizeDevicePx;
uniform float u_timeSeconds;

// lowbias32 integer hash by Chris Wellons (public domain).
uint hashUint(uint value) {
  value ^= value >> 16;
  value *= 0x7feb352dU;
  value ^= value >> 15;
  value *= 0x846ca68bU;
  value ^= value >> 16;
  return value;
}

float unitFloat(uint hashed) {
  return float(hashed >> 8) / 16777216.0;
}
`

export const GLYPH_WALL_VERTEX_SHADER_SOURCE = `${SHARED_HEADER}
uniform float u_devicePixelRatio;
uniform int u_lightGridColumnCount;

out float v_gustStrength;

const float LIGHT_GRID_SPACING_CSS_PX = ${glslFloat(LIGHT_GRID_SPACING_CSS_PX)};
const float WIND_SPEED_CSS_PX_PER_SECOND = ${glslFloat(WIND_SPEED_CSS_PX_PER_SECOND)};
const float WIND_HEADING_RADIANS = radians(${glslFloat(WIND_HEADING_DEGREES_BELOW_HORIZONTAL)});
const vec2 GUST_SIZE_CSS_PX = vec2(${glslFloat(GUST_LENGTH_CSS_PX)}, ${glslFloat(GUST_WIDTH_CSS_PX)});

// Each square of the light grid is drawn as two triangles; these are their six corners.
const ivec2 SQUARE_CORNERS[6] = ivec2[6](ivec2(0, 0), ivec2(1, 0), ivec2(1, 1), ivec2(0, 0), ivec2(1, 1), ivec2(0, 1));

float latticeValue(ivec2 latticePoint) {
  return unitFloat(hashUint(uint(latticePoint.x) ^ hashUint(uint(latticePoint.y))));
}

float valueNoise(vec2 point) {
  ivec2 corner = ivec2(floor(point));
  vec2 blend = fract(point);
  blend = blend * blend * (3.0 - 2.0 * blend);
  return mix(
    mix(latticeValue(corner), latticeValue(corner + ivec2(1, 0)), blend.x),
    mix(latticeValue(corner + ivec2(0, 1)), latticeValue(corner + ivec2(1, 1)), blend.x),
    blend.y
  );
}

float gustStrengthAt(vec2 positionCssPx) {
  // Measure position along and across the wind so gusts come out long and narrow.
  vec2 downwind = vec2(cos(WIND_HEADING_RADIANS), sin(WIND_HEADING_RADIANS));
  vec2 crosswind = vec2(-downwind.y, downwind.x);
  vec2 gustPosition = vec2(dot(positionCssPx, downwind), dot(positionCssPx, crosswind)) / GUST_SIZE_CSS_PX;
  float gustLengthsTravelled = WIND_SPEED_CSS_PX_PER_SECOND * u_timeSeconds / GUST_SIZE_CSS_PX.x;

  // The finer layers travel a little faster or slower than the broad one, so gusts change shape as they move
  // instead of sliding past as one rigid sheet.
  return
    0.5 * valueNoise(gustPosition - vec2(gustLengthsTravelled, 0.0)) +
    0.3 * valueNoise(gustPosition * 2.03 - vec2(gustLengthsTravelled * 2.03 * 1.3, 0.0) + 17.0) +
    0.2 * valueNoise(gustPosition * 4.01 - vec2(gustLengthsTravelled * 4.01 * 0.75, 0.0) + 43.0);
}

void main() {
  int squareIndex = gl_VertexID / 6;
  ivec2 square = ivec2(squareIndex % u_lightGridColumnCount, squareIndex / u_lightGridColumnCount);
  vec2 positionCssPx = vec2(square + SQUARE_CORNERS[gl_VertexID % 6]) * LIGHT_GRID_SPACING_CSS_PX;
  v_gustStrength = gustStrengthAt(positionCssPx);

  // Clip space runs from -1 to 1 with y pointing up; the page runs from the top left with y pointing down.
  vec2 fractionOfCanvas = positionCssPx * u_devicePixelRatio / u_canvasSizeDevicePx;
  gl_Position = vec4(fractionOfCanvas.x * 2.0 - 1.0, 1.0 - fractionOfCanvas.y * 2.0, 0.0, 1.0);
}
`

export const GLYPH_WALL_FRAGMENT_SHADER_SOURCE = `${SHARED_HEADER}
uniform ivec2 u_cellSizeDevicePx;
uniform sampler2D u_glyphAtlas;
uniform uint u_glyphCount;
uniform vec3 u_inkColor;
uniform float u_restingOpacity;
uniform float u_peakOpacity;

in float v_gustStrength;
out vec4 outputColor;

const float AVERAGE_GLYPH_CHANGES_PER_SECOND = ${glslFloat(AVERAGE_GLYPH_CHANGES_PER_SECOND)};
const float SLOWEST_CELL_PACE_MULTIPLIER = ${glslFloat(SLOWEST_CELL_PACE_MULTIPLIER)};
const float FASTEST_CELL_PACE_MULTIPLIER = ${glslFloat(FASTEST_CELL_PACE_MULTIPLIER)};
const float GUST_STRENGTH_WHERE_LIGHT_STARTS = ${glslFloat(GUST_STRENGTH_WHERE_LIGHT_STARTS)};
const float GUST_STRENGTH_WHERE_LIGHT_IS_FULL = ${glslFloat(GUST_STRENGTH_WHERE_LIGHT_IS_FULL)};

void main() {
  // gl_FragCoord counts up from the bottom; the grid is anchored to the top left like the page.
  ivec2 pixelFromTopLeft = ivec2(gl_FragCoord.x, u_canvasSizeDevicePx.y - gl_FragCoord.y);
  ivec2 cell = pixelFromTopLeft / u_cellSizeDevicePx;
  ivec2 pixelWithinCell = pixelFromTopLeft - cell * u_cellSizeDevicePx;

  uint cellSeed = hashUint(uint(cell.x) ^ hashUint(uint(cell.y) + 0x9e3779b9U));
  float cellPace = mix(
    SLOWEST_CELL_PACE_MULTIPLIER,
    FASTEST_CELL_PACE_MULTIPLIER,
    unitFloat(hashUint(cellSeed ^ 0xa53c9e21U))
  );
  float cellPhase = unitFloat(hashUint(cellSeed ^ 0x1b56c4e9U));
  uint changesSoFar = uint(u_timeSeconds * AVERAGE_GLYPH_CHANGES_PER_SECOND * cellPace + cellPhase);
  int glyphIndex = int(hashUint(cellSeed + changesSoFar) % u_glyphCount);

  ivec2 atlasTexel = ivec2(glyphIndex * u_cellSizeDevicePx.x + pixelWithinCell.x, pixelWithinCell.y);
  float glyphCoverage = texelFetch(u_glyphAtlas, atlasTexel, 0).a;

  float light = smoothstep(GUST_STRENGTH_WHERE_LIGHT_STARTS, GUST_STRENGTH_WHERE_LIGHT_IS_FULL, v_gustStrength);
  float opacity = glyphCoverage * mix(u_restingOpacity, u_peakOpacity, light);
  outputColor = vec4(u_inkColor * opacity, opacity);
}
`
