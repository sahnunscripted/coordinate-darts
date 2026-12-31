// SPDX-License-Identifier: Apache-2.0

import { BALLOON_COLORS } from './constants';
import { hitRadiusFor } from './geometry';

const MINUS_SIGN = '\u2212';

let balloonSequence = 0;

/** Format a number using a true minus sign for negative values. */
export function formatNumber(value) {
  return value < 0 ? `${MINUS_SIGN}${Math.abs(value)}` : String(value);
}

/** Format a plane point as "(x, y)". */
export function formatPoint(x, y) {
  return `(${formatNumber(x)}, ${formatNumber(y)})`;
}

/**
 * Create a balloon whose origin is an integer grid intersection within
 * [-range, range] on both axes. Never repeats the previous position or color.
 */
export function createBalloon(range, previous = null, random = Math.random) {
  const span = range * 2 + 1;
  let x;
  let y;
  do {
    x = Math.floor(random() * span) - range;
    y = Math.floor(random() * span) - range;
  } while (previous && x === previous.x && y === previous.y);

  let colorIndex;
  do {
    colorIndex = Math.floor(random() * BALLOON_COLORS.length);
  } while (previous && colorIndex === previous.colorIndex);

  balloonSequence += 1;
  return { x, y, colorIndex, id: balloonSequence };
}

/**
 * Decide whether a throw at plane coordinate (x, y) pops the balloon.
 * The check is centered on the balloon's origin (the grid intersection).
 */
export function isHit(balloon, x, y, pxPerUnit) {
  if (!balloon) return false;
  const radius = hitRadiusFor(pxPerUnit);
  return Math.hypot(x - balloon.x, y - balloon.y) <= radius;
}
