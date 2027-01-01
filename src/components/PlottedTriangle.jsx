// SPDX-License-Identifier: Apache-2.0

import { toPlanePixel } from '../lib/geometry';

const LABEL_OFFSET = 22;

/** Pixel positions of a triangle's vertices plus outward-offset label anchors. */
function layoutTriangle(points, range) {
  const vertices = points.map(([x, y]) => toPlanePixel(x, y, range));
  const center = vertices.reduce(
    (acc, vertex) => ({
      x: acc.x + vertex.x / vertices.length,
      y: acc.y + vertex.y / vertices.length,
    }),
    { x: 0, y: 0 },
  );

  return vertices.map((vertex) => {
    const dx = vertex.x - center.x;
    const dy = vertex.y - center.y;
    const length = Math.hypot(dx, dy) || 1;
    return {
      x: vertex.x,
      y: vertex.y,
      labelX: vertex.x + (dx / length) * LABEL_OFFSET,
      labelY: vertex.y + (dy / length) * LABEL_OFFSET,
    };
  });
}

/**
 * One triangle plotted on a plane. `variant` is "source", "target", "moving",
 * "moving is-correct" or "moving is-wrong"; colors and fills live in CSS.
 * Pass `labels` (e.g. ['A', 'B', 'C']) to show vertex letters.
 */
export default function PlottedTriangle({ points, range, variant, labels = null, className = '' }) {
  const vertices = layoutTriangle(points, range);
  return (
    <g
      className={`transform-shape transform-shape--${variant}${className ? ` ${className}` : ''}`}
      pointerEvents="none"
      aria-hidden="true"
    >
      <polygon points={vertices.map((vertex) => `${vertex.x},${vertex.y}`).join(' ')} />
      {vertices.map((vertex, index) => (
        <circle key={`dot-${index}`} cx={vertex.x} cy={vertex.y} r="5.2" />
      ))}
      {labels &&
        vertices.map((vertex, index) => (
          <text
            key={`label-${labels[index]}`}
            x={vertex.labelX}
            y={vertex.labelY}
            textAnchor="middle"
            dominantBaseline="central"
            className="transform-label"
          >
            {labels[index]}
          </text>
        ))}
    </g>
  );
}
