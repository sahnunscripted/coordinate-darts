// SPDX-License-Identifier: Apache-2.0

import { useId } from 'react';

function cleanId(id) {
  return id.replace(/[^a-zA-Z0-9_-]/g, '');
}

const GRID_X = [40, 80, 120, 160, 240, 280, 320, 360];
const GRID_Y = [30, 70, 150, 190];
const CENTER_X = 200;
const CENTER_Y = 110;

function GridBackdrop({ idPrefix }) {
  return (
    <>
      <defs>
        <linearGradient id={`${idPrefix}-surface`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1b3a6b" />
          <stop offset="100%" stopColor="#0a162e" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="398"
        height="218"
        rx="20"
        fill={`url(#${idPrefix}-surface)`}
        stroke="rgba(126, 178, 255, 0.34)"
        strokeWidth="1.5"
      />
      <path
        d={[
          ...GRID_X.map((x) => `M${x} 16V204`),
          ...GRID_Y.map((y) => `M16 ${y}H384`),
        ].join(' ')}
        stroke="rgba(128, 178, 255, 0.36)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d={`M16 ${CENTER_Y}H384 M${CENTER_X} 16V204`}
        stroke="#76c4ff"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

/** Fallback thumbnail for games that do not have custom artwork yet. */
export function DefaultThumbnail() {
  const idPrefix = `thumb-default-${cleanId(useId())}`;

  return (
    <svg
      className="thumb-svg"
      viewBox="0 0 400 220"
      role="img"
      aria-label="Math game thumbnail: a coordinate grid with math symbols."
    >
      <GridBackdrop idPrefix={idPrefix} />
      <g transform="translate(200 110)">
        <circle r="44" fill="rgba(124, 199, 255, 0.12)" stroke="#8fd8ff" strokeWidth="2.5" />
        <path
          d="M-24 0H24M0 -24V24"
          stroke="#8fd8ff"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="-64" cy="-32" r="6" fill="#ffcf4a" />
        <circle cx="66" cy="34" r="5" fill="#ff5c9a" />
        <circle cx="56" cy="-40" r="4" fill="#34d67a" />
      </g>
    </svg>
  );
}

/** Thumbnail illustration for Coordinate Darts. */
export function DartsThumbnail() {
  const idPrefix = `thumb-darts-${cleanId(useId())}`;

  return (
    <svg
      className="thumb-svg"
      viewBox="0 0 400 220"
      role="img"
      aria-label="Coordinate Darts thumbnail: balloons sitting on intersections of a coordinate grid, with a dart flying toward one."
    >
      <GridBackdrop idPrefix={idPrefix} />
      <defs>
        <radialGradient id={`${idPrefix}-rose`} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#ffc2cd" />
          <stop offset="46%" stopColor="#ff5c7a" />
          <stop offset="100%" stopColor="#c81e4a" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-emerald`} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#b9f6cf" />
          <stop offset="46%" stopColor="#34d67a" />
          <stop offset="100%" stopColor="#128a4a" />
        </radialGradient>
      </defs>

      {/* Balloon at the intersection (120, 150) */}
      <g transform="translate(120 150)">
        <path
          d="M0 21 C3 26 -3 30 0 38"
          stroke="rgba(214, 228, 255, 0.62)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="0" cy="0" rx="16" ry="18.5" fill={`url(#${idPrefix}-emerald)`} />
        <path d="M-3 16.5 L0 22 L3 16.5 Z" fill="#128a4a" />
        <ellipse cx="-6.5" cy="-8" rx="3.4" ry="5.4" fill="rgba(255,255,255,0.55)" transform="rotate(-28 -6.5 -8)" />
      </g>

      {/* Balloon at the intersection (280, 70), about to be popped */}
      <g transform="translate(280 70)">
        <path
          d="M0 21 C3 26 -3 30 0 38"
          stroke="rgba(214, 228, 255, 0.62)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="0" cy="0" rx="16" ry="18.5" fill={`url(#${idPrefix}-rose)`} />
        <path d="M-3 16.5 L0 22 L3 16.5 Z" fill="#c81e4a" />
        <ellipse cx="-6.5" cy="-8" rx="3.4" ry="5.4" fill="rgba(255,255,255,0.55)" transform="rotate(-28 -6.5 -8)" />
        <circle r="26" fill="none" stroke="rgba(255, 144, 164, 0.55)" strokeWidth="1.6" strokeDasharray="4 5" />
      </g>

      {/* Dart flying in from the lower right, tip at the rose balloon */}
      <g transform="translate(280 70) rotate(38)">
        <path d="M0 0 L13 -3.3 L13 3.3 Z" fill="#eef4fd" />
        <path d="M0 0 L13 -3.3 L13 -0.8 Z" fill="#ffffff" opacity="0.65" />
        <rect x="12" y="-3.7" width="17" height="7.4" rx="3.4" fill="#f4b63f" />
        <rect x="29" y="-1.9" width="17" height="3.8" rx="1.9" fill="#b7c6dd" />
        <path d="M45 -1.7 L61 -9.5 L61 0.4 L51 1 Z" fill="#63bdff" />
        <path d="M45 1.7 L61 9.5 L61 0.4 L51 -1 Z" fill="#2f8be6" />
      </g>

      <text x="366" y="104" textAnchor="middle" fill="#e4f0ff" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="17">
        X
      </text>
      <text x="200" y="34" textAnchor="middle" fill="#e4f0ff" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="17">
        Y
      </text>
    </svg>
  );
}

/** Thumbnail illustration for the 30m Transformations Practice Set. */
export function PracticeThumbnail() {
  const idPrefix = `thumb-practice-${cleanId(useId())}`;

  return (
    <svg
      className="thumb-svg"
      viewBox="0 0 400 220"
      role="img"
      aria-label="Transformations Practice Set thumbnail: a right triangle in quadrant 1 reflected across the y-axis, with a 30 minute badge."
    >
      <GridBackdrop idPrefix={idPrefix} />

      {/* 30 minute badge */}
      <rect x="18" y="16" width="62" height="26" rx="13" fill="#8fd8ff" />
      <text
        x="49"
        y="30"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#06101f"
        fontFamily="ui-monospace, monospace"
        fontWeight="800"
        fontSize="14"
      >
        30m
      </text>

      {/* Reflected triangle A'B'C' in the second quadrant, dashed amber */}
      <path
        d="M168 96 L88 96 L168 56 Z"
        fill="rgba(255, 209, 102, 0.12)"
        stroke="#ffd166"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeDasharray="8 7"
        strokeLinecap="round"
      />
      {[
        { x: 168, y: 96, label: 'A′', lx: 11, ly: 9 },
        { x: 88, y: 96, label: 'B′', lx: -11, ly: 9 },
        { x: 168, y: 56, label: 'C′', lx: 11, ly: -9 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r="3.2" fill="#0a162e" stroke="#ffd166" strokeWidth="1.8" />
          <text
            x={v.x + v.lx}
            y={v.y + v.ly}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ffe3a3"
            fontFamily="ui-monospace, monospace"
            fontWeight="700"
            fontSize="13"
          >
            {v.label}
          </text>
        </g>
      ))}

      {/* Source triangle ABC in the first quadrant, solid blue */}
      <path
        d="M232 96 L312 96 L232 56 Z"
        fill="rgba(124, 199, 255, 0.22)"
        stroke="#8fd8ff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {[
        { x: 232, y: 96, label: 'A', lx: -10, ly: 9 },
        { x: 312, y: 96, label: 'B', lx: 10, ly: 9 },
        { x: 232, y: 56, label: 'C', lx: -10, ly: -9 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r="4" fill="#eaf6ff" stroke="#8fd8ff" strokeWidth="2" />
          <text
            x={v.x + v.lx}
            y={v.y + v.ly}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#d9ecff"
            fontFamily="ui-monospace, monospace"
            fontWeight="700"
            fontSize="13"
          >
            {v.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Thumbnail illustration for Transformation Wizard. */
export function TransformThumbnail() {
  const idPrefix = `thumb-transform-${cleanId(useId())}`;

  return (
    <svg
      className="thumb-svg"
      viewBox="0 0 400 220"
      role="img"
      aria-label="Transformation Wizard thumbnail: a solid scalene triangle in the third quadrant and a dashed image of it in the first quadrant, joined by a curved arrow."
    >
      <GridBackdrop idPrefix={idPrefix} />

      {/* Curved arrow from the source triangle to its rotated image */}
      <path
        d="M164 140 Q198 90 230 76"
        fill="none"
        stroke="rgba(143, 216, 255, 0.75)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="1 7"
      />
      <path d="M232 77 L221 70 L222 82 Z" fill="#8fd8ff" />

      {/* Source triangle ABC in the third quadrant */}
      <path
        d="M132 132 L152 170 L180 148 Z"
        fill="rgba(124, 199, 255, 0.22)"
        stroke="#8fd8ff"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {[
        { x: 132, y: 132, label: 'A', lx: -10, ly: -8 },
        { x: 152, y: 170, label: 'B', lx: -4, ly: 17 },
        { x: 180, y: 148, label: 'C', lx: 14, ly: 2 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r="4" fill="#eaf6ff" stroke="#8fd8ff" strokeWidth="2" />
          <text x={v.x + v.lx} y={v.y + v.ly} textAnchor="middle" fill="#d9ecff" fontFamily="ui-monospace, monospace" fontWeight="700" fontSize="13">
            {v.label}
          </text>
        </g>
      ))}

      {/* Dashed target triangle A'B'C' in the first quadrant */}
      <path
        d="M268 88 L248 50 L220 72 Z"
        fill="rgba(255, 209, 102, 0.12)"
        stroke="#ffd166"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeDasharray="8 7"
        strokeLinecap="round"
      />
      {[
        { x: 268, y: 88, label: 'A′', lx: 14, ly: 4 },
        { x: 248, y: 50, label: 'B′', lx: 4, ly: -12 },
        { x: 220, y: 72, label: 'C′', lx: -15, ly: 2 },
      ].map((v) => (
        <g key={v.label}>
          <circle cx={v.x} cy={v.y} r="3.2" fill="#0a162e" stroke="#ffd166" strokeWidth="1.8" />
          <text x={v.x + v.lx} y={v.y + v.ly} textAnchor="middle" fill="#ffe3a3" fontFamily="ui-monospace, monospace" fontWeight="700" fontSize="13">
            {v.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
