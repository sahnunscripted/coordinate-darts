// SPDX-License-Identifier: Apache-2.0

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * Touch-friendly keypad for coordinate entry on phones and tablets. The
 * negative sign is styled as a prominent key beside the digits so negative
 * coordinates are as easy to enter as positive ones.
 */
export default function CoordinateKeypad({
  activeField,
  disabled,
  onSelectField,
  onDigit,
  onToggleSign,
  onBackspace,
}) {
  // Keep focus on the active coordinate box instead of moving it to the key.
  const keepFocus = (event) => event.preventDefault();

  return (
    <div className="keypad" role="group" aria-label="On-screen keypad">
      <div className="keypad__fields" role="group" aria-label="Coordinate box">
        <button
          type="button"
          className="keypad__field"
          aria-pressed={activeField === 'first'}
          disabled={disabled}
          onMouseDown={keepFocus}
          onClick={() => onSelectField('first')}
        >
          First
        </button>
        <button
          type="button"
          className="keypad__field"
          aria-pressed={activeField === 'second'}
          disabled={disabled}
          onMouseDown={keepFocus}
          onClick={() => onSelectField('second')}
        >
          Second
        </button>
      </div>

      <div className="keypad__grid">
        {DIGITS.map((digit) => (
          <button
            key={digit}
            type="button"
            className="keypad__key"
            disabled={disabled}
            onMouseDown={keepFocus}
            onClick={() => onDigit(digit)}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          className="keypad__key keypad__key--minus"
          aria-label="Toggle negative sign"
          disabled={disabled}
          onMouseDown={keepFocus}
          onClick={onToggleSign}
        >
          −
        </button>
        <button
          type="button"
          className="keypad__key"
          disabled={disabled}
          onMouseDown={keepFocus}
          onClick={() => onDigit('0')}
        >
          0
        </button>
        <button
          type="button"
          className="keypad__key keypad__key--backspace"
          aria-label="Backspace"
          disabled={disabled}
          onMouseDown={keepFocus}
          onClick={onBackspace}
        >
          ⌫
        </button>
      </div>
    </div>
  );
}
