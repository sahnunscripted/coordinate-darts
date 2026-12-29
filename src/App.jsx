import { useEffect, useRef, useState } from 'react';
import CoordinatePlane from './components/CoordinatePlane';
import CoordinateEntry from './components/CoordinateEntry';
import FeedbackBox from './components/FeedbackBox';
import Scoreboard from './components/Scoreboard';
import ModeToggler from './components/ModeToggler';
import SoundToggler from './components/SoundToggler';
import BrandHeading from './components/BrandHeading';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  DEFAULT_MODE,
  GRID_MODES,
  POINTS_PER_POP,
  STORAGE_KEYS,
} from './lib/constants';
import { createBalloon, isHit } from './lib/game';
import { cellSize } from './lib/geometry';
import { playPop, playWhiff, primeAudio } from './lib/sound';

const NEXT_BALLOON_DELAY_MS = 640;
const BURST_DURATION_MS = 520;
const FLIGHT_DURATION_MS = 1600;

// The dart's slow-motion flight is skippable for reduced-motion users.
function dartFlightDuration() {
  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return reduced ? 0 : FLIGHT_DURATION_MS;
}

export default function App() {
  // Persistent game state (localStorage, per device).
  const [savedModeId, setModeId] = useLocalStorage(STORAGE_KEYS.mode, DEFAULT_MODE);
  const [muted, setMuted] = useLocalStorage(STORAGE_KEYS.muted, false);
  const [score, setScore] = useLocalStorage(STORAGE_KEYS.score, 0);
  const [highScore, setHighScore] = useLocalStorage(STORAGE_KEYS.highScore, 0);
  const [hits, setHits] = useLocalStorage(STORAGE_KEYS.hits, 0);
  const [misses, setMisses] = useLocalStorage(STORAGE_KEYS.misses, 0);
  const [streak, setStreak] = useLocalStorage(STORAGE_KEYS.streak, 0);

  const modeId = GRID_MODES[savedModeId] ? savedModeId : DEFAULT_MODE;
  const mode = GRID_MODES[modeId];

  // Session state (not persisted).
  const [balloon, setBalloon] = useState(() => createBalloon(mode.range));
  const [dart, setDart] = useState(null);
  const [flying, setFlying] = useState(false);
  const [burst, setBurst] = useState(null);
  const [feedback, setFeedback] = useState({ tone: 'idle', stamp: 0 });
  const stampRef = useRef(0);
  const spawnTimerRef = useRef(null);
  const burstTimerRef = useRef(null);
  const flightTimerRef = useRef(null);

  const nextStamp = () => {
    stampRef.current += 1;
    return stampRef.current;
  };

  // Clear pending timers if the app unmounts.
  useEffect(
    () => () => {
      window.clearTimeout(spawnTimerRef.current);
      window.clearTimeout(burstTimerRef.current);
      window.clearTimeout(flightTimerRef.current);
    },
    [],
  );

  const handleModeChange = (nextModeId) => {
    if (!GRID_MODES[nextModeId] || nextModeId === modeId) return;

    window.clearTimeout(spawnTimerRef.current);
    spawnTimerRef.current = null;
    window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = null;
    window.clearTimeout(flightTimerRef.current);
    flightTimerRef.current = null;

    setModeId(nextModeId);
    setBalloon(createBalloon(GRID_MODES[nextModeId].range));
    setDart(null);
    setFlying(false);
    setBurst(null);
    setFeedback({ tone: 'idle', stamp: nextStamp() });
  };

  const handleNewGame = () => {
    window.clearTimeout(spawnTimerRef.current);
    spawnTimerRef.current = null;
    window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = null;
    window.clearTimeout(flightTimerRef.current);
    flightTimerRef.current = null;

    setScore(0);
    setHits(0);
    setMisses(0);
    setStreak(0);
    setDart(null);
    setFlying(false);
    setBurst(null);
    setBalloon(createBalloon(mode.range));
    setFeedback({ tone: 'idle', stamp: nextStamp() });
  };

  const handleThrow = (x, y) => {
    // One dart in the air at a time, and only at a balloon that exists.
    if (flying || !balloon) return;

    const durationMs = dartFlightDuration();
    // Plane units are passed as the pixel-per-unit scale: the hit radius is
    // the fixed 0.56-unit tolerance used for tapped coordinates.
    const hit = isHit(balloon, x, y, cellSize(mode.range));
    const popped = balloon;
    const stamp = nextStamp();

    // Create/resume the AudioContext during the submit gesture so the pop
    // or whiff sound can still play when the dart lands a moment later.
    if (!muted) primeAudio();

    setDart({ x, y, durationMs, id: stamp });
    setFlying(true);
    setFeedback({ tone: 'idle', stamp });

    window.clearTimeout(flightTimerRef.current);
    flightTimerRef.current = window.setTimeout(() => {
      flightTimerRef.current = null;
      setFlying(false);

      if (hit) {
        const nextScore = score + POINTS_PER_POP;

        setBalloon(null);
        setScore(nextScore);
        setHighScore((best) => Math.max(Number(best) || 0, nextScore));
        setHits((count) => count + 1);
        setStreak((count) => count + 1);
        setFeedback({ tone: 'hit', stamp });
        setBurst({
          x: popped.x,
          y: popped.y,
          colorIndex: popped.colorIndex,
          id: stamp,
        });
        if (!muted) playPop();

        window.clearTimeout(burstTimerRef.current);
        burstTimerRef.current = window.setTimeout(() => {
          burstTimerRef.current = null;
          setBurst(null);
        }, BURST_DURATION_MS);

        window.clearTimeout(spawnTimerRef.current);
        spawnTimerRef.current = window.setTimeout(() => {
          spawnTimerRef.current = null;
          setBalloon(createBalloon(mode.range, popped));
          setFeedback({ tone: 'idle', stamp: nextStamp() });
        }, NEXT_BALLOON_DELAY_MS);
      } else {
        setMisses((count) => count + 1);
        setStreak(0);
        setFeedback({ tone: 'miss', stamp });
        if (!muted) playWhiff();
      }
    }, durationMs);
  };

  const handleToggleSound = () => {
    // Confirm sound is back on with a little pop when unmuting.
    if (muted) playPop();
    setMuted((value) => !value);
  };

  return (
    <div className="app">
      <a className="skip-link" href="#game-board">
        Skip to the game board
      </a>
      <header className="topbar">
        <div className="brand">
          <BrandHeading />
          <div>
            <h1>
              Coordinate <span className="brand__accent">Darts</span>
            </h1>
            <p>Pop the balloons where the grid lines cross.</p>
          </div>
        </div>

        <div className="topbar__controls">
          <ModeToggler mode={modeId} onChange={handleModeChange} />
          <SoundToggler muted={muted} onToggle={handleToggleSound} />
        </div>
      </header>

      <main className="layout">
        <section className="board-card" id="game-board" tabIndex={-1} aria-label="Game board">
          <FeedbackBox
            tone={feedback.tone}
            balloon={balloon}
            streak={streak}
            stamp={feedback.stamp}
            flying={flying}
          />
          <CoordinateEntry
            range={mode.range}
            disabled={flying || !balloon}
            onThrow={handleThrow}
          />
          <CoordinatePlane
            range={mode.range}
            balloon={balloon}
            dart={dart}
            burst={burst}
          />
        </section>

        <aside className="sidebar">
          <Scoreboard
            score={score}
            highScore={highScore}
            hits={hits}
            misses={misses}
            streak={streak}
            onNewGame={handleNewGame}
          />

          <section className="tips-card" aria-label="How to play">
            <h2>How to play</h2>
            <ol>
              <li>
                <b>01</b>
                <span>Every balloon sits on a grid intersection, like (3, 2) — never in the middle of a square.</span>
              </li>
              <li>
                <b>02</b>
                <span>Type the balloon's coordinates into the two boxes and press Throw. A pop is worth {POINTS_PER_POP} points.</span>
              </li>
              <li>
                <b>03</b>
                <span>Miss the balloon and it's a whiff — the balloon stays where it is.</span>
              </li>
              <li>
                <b>04</b>
                <span>Use Big squares (±5) or Little squares (±10) any time. Scores are saved on this device.</span>
              </li>
            </ol>
          </section>
        </aside>
      </main>
    </div>
  );
}
