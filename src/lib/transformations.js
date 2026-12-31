// SPDX-License-Identifier: Apache-2.0

// Transformation Wizard puzzle logic. Every transformation is centred on the
// origin (0, 0). A puzzle is a scalene source triangle ABC, the dashed target
// triangle (its image under one transformation), and the answer choices the
// player picks from: first a transformation type, then its exact details.

import { formatPoint } from './game';

export const TRANSFORM_RANGE = 7;

export const TRIANGLE_LABELS = ['A', 'B', 'C'];
export const IMAGE_LABELS = ['A′', 'B′', 'C′'];

// Images stay inside ±6 so they never touch the edge of the ±7 board.
const MAX_IMAGE_COORD = 6;

export const TRANSFORM_TYPES = [
  { id: 'reflection', label: 'Reflection', hint: 'Flip over an axis' },
  { id: 'translation', label: 'Translation', hint: 'Slide without turning' },
  { id: 'rotation', label: 'Rotation', hint: 'Turn about the origin' },
  { id: 'dilation', label: 'Dilation', hint: 'Resize from the origin' },
];

export const QUADRANT_NAMES = {
  1: 'first quadrant (top right)',
  2: 'second quadrant (top left)',
  3: 'third quadrant (bottom left)',
  4: 'fourth quadrant (bottom right)',
};

const REFLECTION_DETAILS = [
  { id: 'reflect-x', kind: 'reflect-x', label: 'Reflect across the X-axis' },
  { id: 'reflect-y', kind: 'reflect-y', label: 'Reflect across the Y-axis' },
];

const ROTATION_DETAILS = [
  { id: 'rotate-90', kind: 'rotate', degrees: 90, label: 'Rotate 90° counterclockwise' },
  { id: 'rotate-180', kind: 'rotate', degrees: 180, label: 'Rotate 180°' },
  { id: 'rotate-270', kind: 'rotate', degrees: 270, label: 'Rotate 270° counterclockwise' },
];

const DILATION_DETAILS = [
  { id: 'dilate-2', kind: 'dilate', factor: 2, label: 'Dilate by a factor of 2' },
  { id: 'dilate-3', kind: 'dilate', factor: 3, label: 'Dilate by a factor of 3' },
];

// Every non-zero combination of ±1..±5 in each component. Correct translation
// answers use components of 4 or 5 so they always cross from one quadrant into
// another; distractors are drawn from the wider pool and filtered so their
// wrong landings stay inside the ±6 image limit on the ±7 board.
const TRANSLATION_STEPS = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5];
const TRANSLATION_VECTORS = TRANSLATION_STEPS.flatMap((dx) =>
  TRANSLATION_STEPS.map((dy) => [dx, dy]),
);
const CORRECT_TRANSLATION_VECTORS = TRANSLATION_VECTORS.filter(
  ([dx, dy]) => Math.abs(dx) >= 4 && Math.abs(dy) >= 4,
);

// A known scalene triangle (sides √1, √5, √8) used if random sampling ever
// fails to produce one. Scaled into each quadrant by quadrantPoint().
const FALLBACK_TRIANGLE = [
  [1, 1],
  [2, 3],
  [3, 3],
];

let puzzleSequence = 0;

function pick(list, random) {
  return list[Math.floor(random() * list.length)];
}

function shuffle(list, random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTranslation(dx, dy) {
  const parts = [];
  if (dx !== 0) parts.push(`${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'}`);
  if (dy !== 0) parts.push(`${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}`);
  return `Translate ${parts.join(' and ')}`;
}

function makeTranslationDetail(dx, dy) {
  return { id: `translate-${dx}-${dy}`, kind: 'translate', dx, dy, label: formatTranslation(dx, dy) };
}

/** Order-independent key for comparing triangle images. */
function vertexKey(points) {
  return points
    .map(([x, y]) => `${x},${y}`)
    .sort()
    .join('|');
}

/** Apply a transformation detail to a plane point, returning exact integers. */
export function transformPoint(detail, point) {
  const [x, y] = point;
  switch (detail.kind) {
    case 'reflect-x':
      return [x, -y];
    case 'reflect-y':
      return [-x, y];
    case 'rotate':
      // Counterclockwise about the origin.
      if (detail.degrees === 90) return [-y, x];
      if (detail.degrees === 180) return [-x, -y];
      if (detail.degrees === 270) return [y, -x];
      throw new Error(`Unsupported rotation: ${detail.degrees}`);
    case 'dilate':
      return [x * detail.factor, y * detail.factor];
    case 'translate':
      return [x + detail.dx, y + detail.dy];
    default:
      throw new Error(`Unsupported transformation: ${detail.kind}`);
  }
}

/**
 * The position of a point partway through the transformation (t = 0 is the
 * source, t = 1 is the image). Each kind follows its own geometric path:
 * reflections collapse onto the mirror line, rotations sweep an arc, dilations
 * grow from the origin, translations slide in a straight line.
 */
export function interpolatePoint(detail, point, t) {
  if (t <= 0) return point;
  if (t >= 1) return transformPoint(detail, point);

  const [x, y] = point;
  switch (detail.kind) {
    case 'reflect-x':
      return [x, y * (1 - 2 * t)];
    case 'reflect-y':
      return [x * (1 - 2 * t), y];
    case 'rotate': {
      const angle = (detail.degrees * Math.PI * t) / 180;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x * cos - y * sin, x * sin + y * cos];
    }
    case 'dilate': {
      const factor = 1 + (detail.factor - 1) * t;
      return [x * factor, y * factor];
    }
    case 'translate':
      return [x + detail.dx * t, y + detail.dy * t];
    default:
      throw new Error(`Unsupported transformation: ${detail.kind}`);
  }
}

/** Which quadrant a point is in: 1..4, or 0 when it lies on an axis. */
export function quadrantOfPoint([x, y]) {
  if (x === 0 || y === 0) return 0;
  if (x > 0 && y > 0) return 1;
  if (x < 0 && y > 0) return 2;
  if (x < 0 && y < 0) return 3;
  return 4;
}

/** The quadrant containing every point of a triangle, or 0 if it straddles an axis. */
export function quadrantOfTriangle(points) {
  const quadrants = points.map(quadrantOfPoint);
  if (quadrants.some((quadrant) => quadrant === 0)) return 0;
  return quadrants.every((quadrant) => quadrant === quadrants[0]) ? quadrants[0] : 0;
}

/**
 * The quadrant whose corner contains every point, allowing points on the axes.
 * Used for dilation puzzles, whose small source triangles can touch the axes
 * while still lying on one side of the origin.
 */
export function quadrantOfClosure(points) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const sx = xs.every((x) => x >= 0) ? 1 : xs.every((x) => x <= 0) ? -1 : 0;
  const sy = ys.every((y) => y >= 0) ? 1 : ys.every((y) => y <= 0) ? -1 : 0;
  if (sx === 0 || sy === 0) return 0;
  if (sx > 0) return sy > 0 ? 1 : 4;
  return sy > 0 ? 2 : 3;
}

/** True when the three points form a non-degenerate scalene triangle. */
export function isScaleneTriangle(points) {
  if (points.length !== 3) return false;
  const [a, b, c] = points;
  const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  if (cross === 0) return false;

  const side2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
  const sides = [side2(a, b), side2(b, c), side2(c, a)];
  return sides[0] !== sides[1] && sides[1] !== sides[2] && sides[0] !== sides[2];
}

/**
 * Scalene triangles with vertices in {0,1,2}². Small enough that both their
 * 2× and 3× images (max coordinate 6) stay inside the ±7 board's ±6 image
 * limit, so a wrong dilation factor still lands on the plane. A vertex may sit
 * on an axis or at the origin; the triangle still lies in one quadrant corner.
 */
function buildDilationPool() {
  const points = [];
  for (let x = 0; x <= 2; x += 1) {
    for (let y = 0; y <= 2; y += 1) points.push([x, y]);
  }
  const pool = [];
  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      for (let k = j + 1; k < points.length; k += 1) {
        const triangle = [points[i], points[j], points[k]];
        if (isScaleneTriangle(triangle)) pool.push(triangle);
      }
    }
  }
  return pool;
}

const DILATION_TRIANGLES = buildDilationPool();

export function triangleCentroid(points) {
  const sum = points.reduce((acc, [x, y]) => [acc[0] + x, acc[1] + y], [0, 0]);
  return [sum[0] / points.length, sum[1] / points.length];
}

/** A screen-reader description of both triangles in a puzzle (no answer spoilers). */
export function describePuzzle(puzzle) {
  const formatVertices = (points, labels) =>
    points.map(([x, y], index) => `${labels[index]} at ${formatPoint(x, y)}`).join(', ');
  const sourceQuadrant = quadrantOfClosure(puzzle.source);
  const targetQuadrant = quadrantOfClosure(puzzle.target);
  return (
    `Solid source triangle with ${formatVertices(puzzle.source, TRIANGLE_LABELS)} ` +
    `in the ${QUADRANT_NAMES[sourceQuadrant]}. ` +
    `Dashed target triangle with ${formatVertices(puzzle.target, IMAGE_LABELS)} ` +
    `in the ${QUADRANT_NAMES[targetQuadrant]}.`
  );
}

function quadrantSigns(quadrant) {
  return {
    x: quadrant === 1 || quadrant === 4 ? 1 : -1,
    y: quadrant === 1 || quadrant === 2 ? 1 : -1,
  };
}

function quadrantPoint(quadrant, maxAbs, random) {
  const signs = quadrantSigns(quadrant);
  return [
    signs.x * (1 + Math.floor(random() * maxAbs)),
    signs.y * (1 + Math.floor(random() * maxAbs)),
  ];
}

function randomTriangle(quadrant, maxAbs, random) {
  const signs = quadrantSigns(quadrant);
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const points = [
      quadrantPoint(quadrant, maxAbs, random),
      quadrantPoint(quadrant, maxAbs, random),
      quadrantPoint(quadrant, maxAbs, random),
    ];
    const distinct = new Set(points.map((point) => point.join(','))).size === 3;
    if (distinct && isScaleneTriangle(points)) return points;
  }
  return FALLBACK_TRIANGLE.map(([x, y]) => [signs.x * x, signs.y * y]);
}

function randomDilationTriangle(quadrant, random) {
  const signs = quadrantSigns(quadrant);
  const template = pick(DILATION_TRIANGLES, random);
  return template.map(([x, y]) => [signs.x * x, signs.y * y]);
}

function fitsPuzzle(type, source, target) {
  const inBounds = target.every(
    ([x, y]) => Math.abs(x) <= MAX_IMAGE_COORD && Math.abs(y) <= MAX_IMAGE_COORD,
  );
  if (!inBounds) return false;

  // Dilations scale from the origin and keep the image in the same quadrant
  // corner (axis-touching vertices allowed); every other transformation moves
  // the triangle strictly into a different quadrant.
  if (type === 'dilation') {
    const sourceQuadrant = quadrantOfClosure(source);
    const targetQuadrant = quadrantOfClosure(target);
    return sourceQuadrant !== 0 && sourceQuadrant === targetQuadrant;
  }

  const sourceQuadrant = quadrantOfTriangle(source);
  const targetQuadrant = quadrantOfTriangle(target);
  if (sourceQuadrant === 0 || targetQuadrant === 0) return false;
  return targetQuadrant !== sourceQuadrant;
}

/**
 * Build translation options around the correct vector. Distractors are chosen
 * after the source exists so every wrong landing can be checked: it must stay
 * inside the ±6 image limit, and clean landings in another quadrant (strictly
 * away from the axes) are preferred.
 */
function buildTranslationOptions(detail, source, target, random) {
  const sourceQuadrant = quadrantOfTriangle(source);
  const targetKey = vertexKey(target);
  const inBounds = TRANSLATION_VECTORS.filter(
    ([dx, dy]) =>
      !(dx === detail.dx && dy === detail.dy) &&
      source.every(
        ([x, y]) => Math.abs(x + dx) <= MAX_IMAGE_COORD && Math.abs(y + dy) <= MAX_IMAGE_COORD,
      ),
  );

  const clean = inBounds.filter(([dx, dy]) => {
    const image = source.map(([x, y]) => [x + dx, y + dy]);
    const quadrant = quadrantOfTriangle(image);
    return quadrant !== 0 && quadrant !== sourceQuadrant && vertexKey(image) !== targetKey;
  });

  const distractors = [];
  const used = new Set([detail.id]);
  const addFrom = (vectors) => {
    for (const [dx, dy] of shuffle(vectors, random)) {
      const candidate = makeTranslationDetail(dx, dy);
      if (used.has(candidate.id)) continue;
      used.add(candidate.id);
      distractors.push(candidate);
      if (distractors.length === 3) return true;
    }
    return false;
  };

  if (!addFrom(clean)) addFrom(inBounds);
  return shuffle([detail, ...distractors], random);
}

function chooseSetup(type, random) {
  if (type === 'reflection') {
    return {
      detail: pick(REFLECTION_DETAILS, random),
      detailOptions: REFLECTION_DETAILS,
      maxAbs: 5,
      sourceQuadrant: 1 + Math.floor(random() * 4),
    };
  }
  if (type === 'rotation') {
    return {
      detail: pick(ROTATION_DETAILS, random),
      detailOptions: ROTATION_DETAILS,
      maxAbs: 5,
      sourceQuadrant: 1 + Math.floor(random() * 4),
    };
  }
  if (type === 'dilation') {
    return {
      detail: pick(DILATION_DETAILS, random),
      detailOptions: DILATION_DETAILS,
      sourceQuadrant: 1 + Math.floor(random() * 4),
    };
  }

  const [dx, dy] = pick(CORRECT_TRANSLATION_VECTORS, random);
  const detail = makeTranslationDetail(dx, dy);

  // Start opposite the translation direction so the image lands in the
  // quadrant the vector points to — a different quadrant from the source.
  const signs = { x: dx > 0 ? -1 : 1, y: dy > 0 ? -1 : 1 };
  const sourceQuadrant =
    signs.x < 0 ? (signs.y < 0 ? 3 : 2) : signs.y < 0 ? 4 : 1;

  return {
    detail,
    detailOptions: null,
    maxAbs: 3,
    sourceQuadrant,
  };
}

/**
 * Build one puzzle. `previous` is the last puzzle (optional); the new puzzle
 * never repeats its transformation type, so all four types come around.
 */
export function createPuzzle(previous = null, random = Math.random) {
  let type = pick(TRANSFORM_TYPES, random).id;
  if (previous && previous.type) {
    while (type === previous.type) type = pick(TRANSFORM_TYPES, random).id;
  }

  const setup = chooseSetup(type, random);

  for (let attempt = 0; attempt < 50; attempt += 1) {
    const source =
      type === 'dilation'
        ? randomDilationTriangle(setup.sourceQuadrant, random)
        : randomTriangle(setup.sourceQuadrant, setup.maxAbs, random);
    const target = source.map((point) => transformPoint(setup.detail, point));
    if (!fitsPuzzle(type, source, target)) continue;

    puzzleSequence += 1;
    return {
      id: puzzleSequence,
      type,
      detailId: setup.detail.id,
      detailLabel: setup.detail.label,
      source,
      target,
      detailOptions:
        type === 'translation'
          ? buildTranslationOptions(setup.detail, source, target, random)
          : shuffle(setup.detailOptions, random),
    };
  }

  // Unreachable with the setups above (their bounds guarantee a fit), but
  // keep a deterministic fallback rather than returning null.
  const signs = quadrantSigns(setup.sourceQuadrant);
  const template = type === 'dilation' ? DILATION_TRIANGLES[0] : FALLBACK_TRIANGLE;
  const source = template.map(([x, y]) => [signs.x * x, signs.y * y]);
  const target = source.map((point) => transformPoint(setup.detail, point));
  puzzleSequence += 1;
  return {
    id: puzzleSequence,
    type,
    detailId: setup.detail.id,
    detailLabel: setup.detail.label,
    source,
    target,
    detailOptions:
      type === 'translation'
        ? buildTranslationOptions(setup.detail, source, target, random)
        : shuffle(setup.detailOptions, random),
  };
}
