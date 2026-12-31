// SPDX-License-Identifier: Apache-2.0

/** Speaker toggle. aria-pressed reflects whether sound is ON. */
export default function SoundToggler({ muted, onToggle }) {
  return (
    <button
      type="button"
      className="icon-button"
      onClick={onToggle}
      aria-pressed={!muted}
      aria-label="Sound"
      title={muted ? 'Unmute sound' : 'Mute sound'}
    >
      <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 9.4h3.3L12.2 5v14l-4.9-4.4H4z" fill="currentColor" fillOpacity="0.16" />
        {muted ? (
          <>
            <path d="M16 9.4l5.2 5.2" />
            <path d="M21.2 9.4L16 14.6" />
          </>
        ) : (
          <>
            <path d="M15.6 8.9a4.3 4.3 0 0 1 0 6.2" />
            <path d="M18.5 6.4a8 8 0 0 1 0 11.2" />
          </>
        )}
      </svg>
    </button>
  );
}
