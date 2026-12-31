// SPDX-License-Identifier: Apache-2.0

// The board is drawn in an 800 x 800 SVG viewBox. The square plot area sits
// inside margins that leave room for tick labels, axis arrows and balloons.
export const VIEW_SIZE = 800;

export const PLOT = {
  left: 64,
  top: 76,
  size: 672,
};

export const PLOT_RIGHT = PLOT.left + PLOT.size;
export const PLOT_BOTTOM = PLOT.top + PLOT.size;

// Hit testing is done in plane (coordinate) units, with a minimum radius in
// screen pixels so small grids stay tappable on phones.
export const HIT_RADIUS_UNITS = 0.56;
export const MIN_HIT_RADIUS_PX = 18;

export function cellSize(range) {
  return PLOT.size / (range * 2);
}

/** Convert a plane coordinate (x, y) into SVG user-space pixels. */
export function toPlanePixel(x, y, range) {
  const unit = cellSize(range);
  return {
    x: PLOT.left + (x + range) * unit,
    y: PLOT.top + (range - y) * unit,
  };
}

/**
 * Radius (in plane units) around a balloon's origin that counts as a hit.
 * `pxPerUnit` is the on-screen size of one coordinate unit.
 */
export function hitRadiusFor(pxPerUnit) {
  return Math.max(HIT_RADIUS_UNITS, MIN_HIT_RADIUS_PX / pxPerUnit);
}
