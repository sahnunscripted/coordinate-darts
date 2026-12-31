// SPDX-License-Identifier: Apache-2.0

import { useEffect, useRef, useState } from 'react';
import BrandHeading from './BrandHeading';
import Scoreboard from './Scoreboard';
import SoundToggler from './SoundToggler';
import TransformPlane from './TransformPlane';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS, TRANSFORM_POINTS } from '../lib/constants';
import { playPop, playWhiff, primeAudio } from '../lib/sound';
import {
  TRANSFORM_TYPES,
  createPuzzle,
  describePuzzle,
  triangleCentroid,
} from '../lib/transformations';

const CORRECT_ANIMATION_MS = 1300;
const WRONG_ANIMATION_MS = 2600;
const SUCCESS_HOLD_MS = 2200;
const RETRY_HOLD_MS = 2400;
const BURST_DURATION_MS = 640;

const PROMPT_TYPE = {
  tone: 'idle',
  title: 'Pick the transformation type',
  detail: 'Which single transformation maps triangle ABC onto the dashed outline?',
};

function animationDuration(kind) {
  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return 0;
  return kind === 'correct' ? CORRECT_ANIMATION_MS : WRONG_ANIMATION_MS;
}

function FeedbackIcon({ tone }) {
  const shared = {
    viewBox: '0 0 24 24',
    width: 24,
    height: 24,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (tone === 'hit') {
    return (
      <svg {...shared}>
        <path
          d="M12 2.3l2.35 6.05 6.3.55-4.75 4.15 1.4 6.2L12 15.95 6.7 19.25l1.4-6.2L3.35 8.9l6.3-.55z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (tone === 'miss') {
    return (
      <svg {...shared}>
        <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
        <path d="M3.5 4.5v4h4" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2.9" />
      <path d="M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4" />
    </svg>
  );
}

function TransformFeedback({ feedback }) {
  return (
    <div
      className={`feedback-box feedback-box--${feedback.tone}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="feedback-box__icon" aria-hidden="true">
        <FeedbackIcon tone={feedback.tone} />
      </span>
      <div className="feedback-box__body" key={feedback.stamp}>
        <p className="feedback-box__title">{feedback.title}</p>
        <p className="feedback-box__detail">{feedback.detail}</p>
      </div>
    </div>
  );
}

export default function TransformationWizard() {
  // Persistent game state (localStorage, per device).
  const [muted, setMuted] = useLocalStorage(STORAGE_KEYS.transformMuted, false);
  const [score, setScore] = useLocalStorage(STORAGE_KEYS.transformScore, 0);
  const [highScore, setHighScore] = useLocalStorage(STORAGE_KEYS.transformHighScore, 0);
  const [solved, setSolved] = useLocalStorage(STORAGE_KEYS.transformSolved, 0);
  const [misses, setMisses] = useLocalStorage(STORAGE_KEYS.transformMisses, 0);
  const [streak, setStreak] = useLocalStorage(STORAGE_KEYS.transformStreak, 0);

  // Session state (not persisted).
  const [puzzle, setPuzzle] = useState(() => createPuzzle());
  // choose-type -> choose-details -> animating -> solved | wrong
  const [phase, setPhase] = useState('choose-type');
  const [chosenType, setChosenType] = useState(null);
  const [wrongType, setWrongType] = useState(null);
  const [chosenDetail, setChosenDetail] = useState(null);
  const [outcome, setOutcome] = useState(null);
  const [progress, setProgress] = useState(0);
  const [burst, setBurst] = useState(null);
  const [feedback, setFeedback] = useState(() => ({ ...PROMPT_TYPE, stamp: 0 }));

  const stampRef = useRef(0);
  const rafRef = useRef(null);
  const retryTimerRef = useRef(null);
  const nextTimerRef = useRef(null);
  const burstTimerRef = useRef(null);

  const nextStamp = () => {
    stampRef.current += 1;
    return stampRef.current;
  };

  const clearTimers = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = null;
    window.clearTimeout(nextTimerRef.current);
    nextTimerRef.current = null;
    window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = null;
  };

  // Cancel a running animation or pending reset if the page unmounts.
  useEffect(() => () => clearTimers(), []);

  const resetForPuzzle = (retry = false) => {
    setPhase('choose-type');
    setChosenType(null);
    setWrongType(null);
    setChosenDetail(null);
    setOutcome(null);
    setProgress(0);
    setBurst(null);
    setFeedback(
      retry
        ? {
            tone: 'idle',
            title: 'Try again',
            detail: 'Pick the transformation type, then the exact details.',
            stamp: nextStamp(),
          }
        : { ...PROMPT_TYPE, stamp: nextStamp() },
    );
  };

  const finishAnimation = (kind, detail) => {
    if (kind === 'correct') {
      setPhase('solved');
      const nextScore = (Number(score) || 0) + TRANSFORM_POINTS;
      const nextStreak = (Number(streak) || 0) + 1;
      setScore(nextScore);
      setHighScore((best) => Math.max(Number(best) || 0, nextScore));
      setSolved((count) => count + 1);
      setStreak(nextStreak);
      setFeedback({
        tone: 'hit',
        title: 'Transformation complete!',
        detail:
          nextStreak > 1
            ? `+${TRANSFORM_POINTS} points · ${detail.label} · ${nextStreak} in a row`
            : `+${TRANSFORM_POINTS} points · ${detail.label}`,
        stamp: nextStamp(),
      });
      if (!muted) playPop();

      const [burstX, burstY] = triangleCentroid(puzzle.target);
      setBurst({ x: burstX, y: burstY, id: nextStamp() });
      window.clearTimeout(burstTimerRef.current);
      burstTimerRef.current = window.setTimeout(() => {
        burstTimerRef.current = null;
        setBurst(null);
      }, BURST_DURATION_MS);

      window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = window.setTimeout(() => {
        nextTimerRef.current = null;
        setPuzzle(createPuzzle(puzzle));
        resetForPuzzle(false);
      }, SUCCESS_HOLD_MS);
      return;
    }

    setPhase('wrong');
    setMisses((count) => count + 1);
    setStreak(0);
    setFeedback({
      tone: 'miss',
      title: "Not quite — it doesn't fit",
      detail: `${detail.label} lands the triangle there, not on the dashed outline. Try again.`,
      stamp: nextStamp(),
    });
    if (!muted) playWhiff();

    window.clearTimeout(retryTimerRef.current);
    retryTimerRef.current = window.setTimeout(() => {
      retryTimerRef.current = null;
      resetForPuzzle(true);
    }, RETRY_HOLD_MS);
  };

  const handleTypeSelect = (typeId) => {
    if (phase !== 'choose-type') return;
    const type = TRANSFORM_TYPES.find((item) => item.id === typeId);
    if (!type) return;

    if (typeId === puzzle.type) {
      setChosenType(typeId);
      setWrongType(null);
      setPhase('choose-details');
      setFeedback({
        tone: 'idle',
        title: `${type.label} — now choose the details`,
        detail: 'Pick the exact transformation that maps triangle ABC onto the dashed outline.',
        stamp: nextStamp(),
      });
      return;
    }

    setWrongType(typeId);
    setMisses((count) => count + 1);
    setStreak(0);
    setFeedback({
      tone: 'miss',
      title: 'Not quite',
      detail: `${type.label} is not the right type of transformation. Try again.`,
      stamp: nextStamp(),
    });
    if (!muted) {
      primeAudio();
      playWhiff();
    }
  };

  const handleDetailSelect = (detail) => {
    if (phase !== 'choose-details') return;

    const kind = detail.id === puzzle.detailId ? 'correct' : 'wrong';
    const duration = animationDuration(kind);

    setChosenDetail(detail);
    setPhase('animating');
    setOutcome(kind);
    setProgress(0);
    setFeedback({
      tone: 'idle',
      title: 'Transforming…',
      detail: 'Watch where the triangle lands.',
      stamp: nextStamp(),
    });
    if (!muted) primeAudio();

    if (duration <= 0) {
      setProgress(1);
      finishAnimation(kind, detail);
      return;
    }

    const startedAt = performance.now();
    const tick = (now) => {
      const linear = Math.min(1, Math.max(0, (now - startedAt) / duration));
      // Smoothstep keeps the slow-motion path readable at both ends.
      setProgress(linear * linear * (3 - 2 * linear));
      if (linear < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        finishAnimation(kind, detail);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleNewGame = () => {
    clearTimers();
    setScore(0);
    setSolved(0);
    setMisses(0);
    setStreak(0);
    setPuzzle(createPuzzle(puzzle));
    resetForPuzzle(false);
  };

  const handleToggleSound = () => {
    if (muted) {
      primeAudio();
      playPop();
    }
    setMuted((value) => !value);
  };

  const selectedType = chosenType
    ? TRANSFORM_TYPES.find((item) => item.id === chosenType)
    : null;
  const typeLocked = phase !== 'choose-type';
  const detailsLocked = phase === 'choose-type';
  const detailsSettled = phase === 'wrong' || phase === 'solved';
  const detailsBusy = phase === 'animating' || detailsSettled;
  const moving =
    chosenDetail && detailsBusy
      ? {
          detail: chosenDetail,
          progress,
          state: phase === 'animating' ? 'moving' : outcome,
        }
      : null;

  const typePrompt = typeLocked && selectedType
    ? `${selectedType.label} selected — details unlocked below.`
    : 'Which type of transformation maps triangle ABC onto the dashed outline?';

  const detailsPrompt = detailsLocked
    ? 'Pick the transformation type first — the exact details will unlock here.'
    : phase === 'choose-details'
      ? `You chose ${selectedType?.label ?? 'a type'}. Now pick the exact transformation.`
      : `Chosen: ${chosenDetail?.label ?? ''} — watch where it lands.`;

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="topbar">
        <div className="brand">
          <BrandHeading />
          <div>
            <a className="back-link" href="#/">
              ← All games
            </a>
            <h1>
              Transformation <span className="brand__accent">Wizard</span>
            </h1>
            <p>Transform the triangle onto the dashed outline.</p>
          </div>
        </div>

        <div className="topbar__controls">
          <SoundToggler muted={muted} onToggle={handleToggleSound} />
        </div>
      </header>

      <p className="sr-only" aria-live="polite">
        {`New puzzle. ${describePuzzle(puzzle)}`}
      </p>

      <main id="main" className="main" tabIndex={-1}>
        <div className="layout">
          <section className="board-card" aria-label="Transformation puzzle">
            <TransformFeedback feedback={feedback} />

            <TransformPlane puzzle={puzzle} moving={moving} burst={burst} />

            <div className="transform-cards">
              <section className="choice-card" aria-labelledby="transform-type-heading">
                <div className="choice-card__head">
                  <span className="choice-card__step">Step 1</span>
                  <h2 id="transform-type-heading">Transformation type</h2>
                </div>
                <p className="choice-card__prompt">{typePrompt}</p>
                <div
                  className="choice-grid"
                  role="group"
                  aria-label="Transformation type choices"
                >
                  {TRANSFORM_TYPES.map((type) => {
                    const isPicked = chosenType === type.id;
                    const classes = ['choice-option'];
                    if (isPicked) classes.push('is-correct');
                    else if (wrongType === type.id) classes.push('is-wrong');

                    return (
                      <button
                        key={type.id}
                        type="button"
                        className={classes.join(' ')}
                        disabled={typeLocked}
                        aria-pressed={isPicked}
                        onClick={() => handleTypeSelect(type.id)}
                      >
                        <span className="choice-option__label">{type.label}</span>
                        <span className="choice-option__hint">{type.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section
                className={`choice-card${detailsLocked ? ' is-locked' : ''}`}
                aria-labelledby="transform-details-heading"
              >
                <div className="choice-card__head">
                  <span className="choice-card__step">Step 2</span>
                  <h2 id="transform-details-heading">Transformation details</h2>
                </div>
                <p className="choice-card__prompt">{detailsPrompt}</p>
                {detailsLocked ? (
                  <p className="choice-card__placeholder">
                    Locked — choose the transformation type first.
                  </p>
                ) : (
                  <div
                    className="choice-grid choice-grid--details"
                    role="group"
                    aria-label="Transformation detail choices"
                  >
                    {puzzle.detailOptions.map((detail) => {
                      const isPicked = chosenDetail?.id === detail.id;
                      const classes = ['choice-option', 'choice-option--detail'];
                      if (isPicked) {
                        classes.push(detailsSettled ? `is-${outcome}` : 'is-selected');
                      }

                      return (
                        <button
                          key={detail.id}
                          type="button"
                          className={classes.join(' ')}
                          disabled={detailsBusy}
                          aria-pressed={isPicked}
                          onClick={() => handleDetailSelect(detail)}
                        >
                          <span className="choice-option__label">{detail.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          </section>

          <aside className="sidebar">
            <Scoreboard
              score={score}
              highScore={highScore}
              hits={solved}
              misses={misses}
              streak={streak}
              onNewGame={handleNewGame}
              hitsLabel="Solved"
              note={`Each solved transformation is worth ${TRANSFORM_POINTS} points. Your progress is saved on this device.`}
            />

            <section className="tips-card" aria-label="How to play">
              <h2>How to play</h2>
              <ol>
                <li>
                  <b>01</b>
                  <span>Read triangle ABC and the dashed target triangle on the grid. Both are scalene.</span>
                </li>
                <li>
                  <b>02</b>
                  <span>Pick the transformation type first. A wrong type resets your streak — try again.</span>
                </li>
                <li>
                  <b>03</b>
                  <span>Pick the exact details. Both right and the triangle transforms onto the outline for {TRANSFORM_POINTS} points.</span>
                </li>
                <li>
                  <b>04</b>
                  <span>Wrong combination? Watch it play out in slow motion and land in the wrong spot, then try again.</span>
                </li>
                <li>
                  <b>05</b>
                  <span>Rotations and dilations use the origin (0, 0). Dilations stay in the same quadrant; other transformations switch quadrants.</span>
                </li>
              </ol>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
