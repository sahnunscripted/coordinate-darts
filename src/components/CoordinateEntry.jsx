// SPDX-License-Identifier: Apache-2.0

import { useEffect, useId, useRef, useState } from 'react';
import CoordinateKeypad from './CoordinateKeypad';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { formatNumber } from '../lib/game';

// Phones and tablets type with the on-screen keypad instead of the native
// keyboard (whose decimal layout often hides the minus sign).
const KEYPAD_MEDIA_QUERY = '(max-width: 720px), (hover: none) and (pointer: coarse)';

/**
 * Two-field coordinate entry for a throw. The fields are deliberately not
 * labelled x/y: reading the ordered pair in the right order is part of the
 * challenge. The first field is x (horizontal) and the second is y (vertical).
 * Accessible names ("First coordinate" / "Second coordinate") are provided for
 * screen readers without giving away the visual x/y hint.
 */
export default function CoordinateEntry({ range, disabled, onThrow }) {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [error, setError] = useState('');
  const [activeField, setActiveField] = useState('first');
  const showKeypad = useMediaQuery(KEYPAD_MEDIA_QUERY);
  const hintId = useId();
  const errorId = useId();
  const formRef = useRef(null);
  const firstInputRef = useRef(null);
  const secondInputRef = useRef(null);
  const wasDisabledRef = useRef(disabled);

  // When the dart lands (or the next balloon appears), return keyboard focus
  // to the first box instead of dropping it on the page body.
  useEffect(() => {
    const active = document.activeElement;
    const focusLost =
      !active || active === document.body || formRef.current?.contains(active);
    if (wasDisabledRef.current && !disabled && focusLost) {
      firstInputRef.current?.focus();
    }
    wasDisabledRef.current = disabled;
  }, [disabled]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (disabled) return;

    const firstEmpty = first.trim() === '';
    const secondEmpty = second.trim() === '';
    const x = Number(first);
    const y = Number(second);
    const xValid = !firstEmpty && Number.isFinite(x);
    const yValid = !secondEmpty && Number.isFinite(y);

    if (!xValid || !yValid) {
      setError('Enter two numbers, like (3, 2).');
      if (!xValid) firstInputRef.current?.focus();
      else secondInputRef.current?.focus();
      return;
    }

    const xOut = x < -range || x > range;
    const yOut = y < -range || y > range;
    if (xOut || yOut) {
      setError(`Keep both numbers between ${formatNumber(-range)} and ${range}.`);
      if (xOut) firstInputRef.current?.focus();
      else secondInputRef.current?.focus();
      return;
    }

    setError('');
    setFirst('');
    setSecond('');
    setActiveField('first');
    onThrow(x, y);
  };

  const handleChange = (setter) => (event) => {
    setter(event.target.value);
    if (error) setError('');
  };

  const focusField = (field) => {
    const ref = field === 'first' ? firstInputRef : secondInputRef;
    ref.current?.focus({ preventScroll: true });
  };

  const handleSelectField = (field) => {
    setActiveField(field);
    focusField(field);
  };

  const activeValue = activeField === 'first' ? first : second;
  const setActiveValue = activeField === 'first' ? setFirst : setSecond;

  const updateActiveValue = (next) => {
    if (disabled) return;
    setActiveValue(next);
    if (error) setError('');
    focusField(activeField);
  };

  const handleDigit = (digit) => updateActiveValue(activeValue + digit);

  const handleToggleSign = () =>
    updateActiveValue(
      activeValue.startsWith('-') ? activeValue.slice(1) : `-${activeValue}`,
    );

  const handleBackspace = () => updateActiveValue(activeValue.slice(0, -1));

  const describedBy = error ? `${hintId} ${errorId}` : hintId;

  return (
    <form
      ref={formRef}
      className="coord-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Coordinate entry"
    >
      <p id={hintId} className="sr-only">
        Enter the balloon's two coordinates in order, first then second, and press Throw.
      </p>
      <div className="coord-form__row">
        <span className="coord-form__paren" aria-hidden="true">
          (
        </span>
        <input
          ref={firstInputRef}
          className={`coord-form__input${showKeypad && activeField === 'first' ? ' is-active' : ''}`}
          type="text"
          inputMode={showKeypad ? 'none' : 'decimal'}
          autoComplete="off"
          spellCheck="false"
          placeholder="?"
          aria-label="First coordinate"
          aria-describedby={describedBy}
          aria-invalid={error ? 'true' : undefined}
          aria-errormessage={error ? errorId : undefined}
          value={first}
          onChange={handleChange(setFirst)}
          onFocus={() => setActiveField('first')}
          disabled={disabled}
        />
        <span className="coord-form__comma" aria-hidden="true">
          ,
        </span>
        <input
          ref={secondInputRef}
          className={`coord-form__input${showKeypad && activeField === 'second' ? ' is-active' : ''}`}
          type="text"
          inputMode={showKeypad ? 'none' : 'decimal'}
          autoComplete="off"
          spellCheck="false"
          placeholder="?"
          aria-label="Second coordinate"
          aria-describedby={describedBy}
          aria-invalid={error ? 'true' : undefined}
          aria-errormessage={error ? errorId : undefined}
          value={second}
          onChange={handleChange(setSecond)}
          onFocus={() => setActiveField('second')}
          disabled={disabled}
        />
        <span className="coord-form__paren" aria-hidden="true">
          )
        </span>
        <button type="submit" className="button coord-form__throw" disabled={disabled}>
          Throw
        </button>
      </div>
      {error && (
        <p className="coord-form__error" id={errorId} role="alert">
          {error}
        </p>
      )}
      {showKeypad && (
        <CoordinateKeypad
          activeField={activeField}
          disabled={disabled}
          onSelectField={handleSelectField}
          onDigit={handleDigit}
          onToggleSign={handleToggleSign}
          onBackspace={handleBackspace}
        />
      )}
    </form>
  );
}
