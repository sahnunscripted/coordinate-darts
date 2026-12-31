// SPDX-License-Identifier: Apache-2.0

import { GRID_MODE_LIST } from '../lib/constants';

/** Segmented control for Big squares (±5, default) vs Little squares (±10). */
export default function ModeToggler({ mode, onChange }) {
  return (
    <div className="mode-toggler" role="group" aria-label="Coordinate plane size">
      {GRID_MODE_LIST.map((option) => {
        const active = option.id === mode;
        return (
          <button
            key={option.id}
            type="button"
            className={`mode-option${active ? ' is-active' : ''}`}
            aria-pressed={active}
            onClick={() => onChange(option.id)}
          >
            <span className="mode-option__label">{option.label}</span>
            <span className="mode-option__hint">{option.hint}</span>
          </button>
        );
      })}
    </div>
  );
}
