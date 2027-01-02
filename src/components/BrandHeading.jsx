// SPDX-License-Identifier: Apache-2.0

import { useId } from 'react';

/** Coordinate Darts logo: a mini coordinate grid with a balloon sitting on an intersection. */
export default function BrandHeading() {
  const gradientId = `brand-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <span className="brand-heading" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#214685" />
            <stop offset="100%" stopColor="#0b1830" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="14"
          fill={`url(#${gradientId})`}
          stroke="rgba(140, 190, 255, 0.4)"
        />
        <path
          d="M10 17H38M10 31H38M17 10V38M31 10V38"
          stroke="rgba(159, 207, 255, 0.24)"
          strokeWidth="1"
        />
        <path
          d="M10 24H38M24 10V38"
          stroke="rgba(159, 207, 255, 0.55)"
          strokeWidth="1.6"
        />
        <path
          d="M31 24c0 2.2-1 3.3-1 5.6"
          stroke="rgba(230, 240, 255, 0.65)"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="31" cy="17" rx="6" ry="6.8" fill="#ff5c7a" />
        <ellipse cx="29.2" cy="15.2" rx="1.8" ry="2.2" fill="rgba(255, 255, 255, 0.55)" />
      </svg>
    </span>
  );
}
