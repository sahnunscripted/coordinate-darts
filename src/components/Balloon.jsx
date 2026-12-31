// SPDX-License-Identifier: Apache-2.0

import { useId } from 'react';

const BALLOON_RX = 0.4;
const BALLOON_RY = 0.46;
const STRING_LENGTH = 0.2;

/**
 * A balloon anchored on a grid intersection.
 * `cx` / `cy` are the SVG pixels of that intersection and the body is centered
 * there, so the balloon's origin is the intersection itself (e.g. (3, 2)),
 * never the middle of a grid square.
 */
export default function Balloon({ cx, cy, unit, color }) {
  const gradientId = `balloon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const rx = BALLOON_RX * unit;
  const ry = BALLOON_RY * unit;
  const knotY = ry + 0.085 * unit;
  const stringEndY = ry + STRING_LENGTH * unit;

  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g className="balloon">
        <defs>
          <radialGradient id={gradientId} cx="34%" cy="26%" r="82%">
            <stop offset="0%" stopColor={color.light} />
            <stop offset="46%" stopColor={color.base} />
            <stop offset="100%" stopColor={color.dark} />
          </radialGradient>
        </defs>

        <path
          className="balloon__string"
          d={`M 0 ${knotY} C ${0.08 * unit} ${knotY + 0.045 * unit}, ${-0.07 * unit} ${
            knotY + 0.11 * unit
          }, ${0.015 * unit} ${stringEndY}`}
        />
        <ellipse
          className="balloon__body"
          cx="0"
          cy="0"
          rx={rx}
          ry={ry}
          fill={`url(#${gradientId})`}
        />
        <path
          className="balloon__knot"
          d={`M ${-0.075 * unit} ${ry - 1.5} L 0 ${knotY} L ${0.075 * unit} ${ry - 1.5} Z`}
          fill={color.dark}
        />

        {/* glossy highlights */}
        <ellipse
          cx={-0.16 * unit}
          cy={-0.2 * unit}
          rx={0.085 * unit}
          ry={0.14 * unit}
          fill="rgba(255, 255, 255, 0.55)"
          transform={`rotate(-28 ${-0.16 * unit} ${-0.2 * unit})`}
        />
        <ellipse
          cx={-0.225 * unit}
          cy={-0.08 * unit}
          rx={0.035 * unit}
          ry={0.052 * unit}
          fill="rgba(255, 255, 255, 0.36)"
          transform={`rotate(-28 ${-0.225 * unit} ${-0.08 * unit})`}
        />
        <ellipse
          cx="0"
          cy="0"
          rx={rx}
          ry={ry}
          fill="none"
          stroke="rgba(6, 12, 26, 0.38)"
          strokeWidth={Math.max(1, 0.022 * unit)}
        />
      </g>
    </g>
  );
}
