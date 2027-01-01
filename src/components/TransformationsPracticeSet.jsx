// SPDX-License-Identifier: Apache-2.0

import { useState } from 'react';
import BrandHeading from './BrandHeading';
import PracticePlane from './PracticePlane';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../lib/constants';
import { formatNumber } from '../lib/game';
import {
  IMAGE_LABELS,
  TRANSFORM_RANGE,
  TRIANGLE_LABELS,
} from '../lib/transformations';

const STORAGE_POINT_KEYS = ['A', 'B', 'C'];

const GROUPS = [
  { id: 'abc', title: 'Triangle ABC', labels: TRIANGLE_LABELS },
  { id: 'image', title: 'Triangle A′B′C′', labels: IMAGE_LABELS },
];

function emptyAnswers() {
  return {
    explanation: '',
    relationship: '',
    abc: { A: ['', ''], B: ['', ''], C: ['', ''] },
    image: { A: ['', ''], B: ['', ''], C: ['', ''] },
  };
}

/** Merge stored answers over the expected shape so old or odd data can't break the page. */
function withDefaults(stored) {
  const base = emptyAnswers();
  if (!stored || typeof stored !== 'object') return base;

  base.explanation = typeof stored.explanation === 'string' ? stored.explanation : '';
  base.relationship = typeof stored.relationship === 'string' ? stored.relationship : '';
  for (const group of ['abc', 'image']) {
    for (const key of STORAGE_POINT_KEYS) {
      const pair = Array.isArray(stored[group]?.[key]) ? stored[group][key] : [];
      base[group][key] = [
        typeof pair[0] === 'string' ? pair[0] : '',
        typeof pair[1] === 'string' ? pair[1] : '',
      ];
    }
  }
  return base;
}

function parseCoordinate(value) {
  const text = value.trim().replace(/−/g, '-');
  if (!/^[+-]?\d+$/.test(text)) return null;
  return Number(text);
}

/** Read the three points of a group, or null when any coordinate is blank/invalid. */
function readPoints(group) {
  return STORAGE_POINT_KEYS.map((key) => {
    const x = parseCoordinate(group[key][0]);
    const y = parseCoordinate(group[key][1]);
    return x === null || y === null ? null : [x, y];
  });
}

function isIsoscelesRight(points) {
  const [a, b, c] = points;
  const side2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
  const sides = [side2(a, b), side2(b, c), side2(c, a)].sort((m, n) => m - n);
  return sides[0] > 0 && sides[0] === sides[1] && sides[0] + sides[1] === sides[2];
}

/** Check Question 3: ABC is an isosceles right triangle in quadrant 1 and A′B′C′ reflects it over the Y axis. */
function checkWork(abc, image, range) {
  if (abc.some((point) => point === null) || image.some((point) => point === null)) {
    return {
      tone: 'idle',
      message: 'Fill in a whole-number x and y for all six points, then check again.',
    };
  }

  const allPoints = [...abc, ...image];
  if (allPoints.some(([x, y]) => Math.abs(x) > range || Math.abs(y) > range)) {
    return {
      tone: 'miss',
      message: `Keep every coordinate between ${formatNumber(-range)} and ${range}.`,
    };
  }

  if (!abc.every(([x, y]) => x > 0 && y > 0)) {
    return {
      tone: 'miss',
      message: 'Triangle ABC needs to be in quadrant 1, where both x and y are positive (+x, +y).',
    };
  }

  if (new Set(abc.map((point) => point.join(','))).size !== 3) {
    return { tone: 'miss', message: 'A, B and C must be three different points.' };
  }

  if (!isIsoscelesRight(abc)) {
    return {
      tone: 'miss',
      message:
        'ABC is not an isosceles right triangle yet — it needs two equal sides and one 90° angle.',
    };
  }

  const mirrored = abc.map(([x, y]) => [-x, y]);
  if (image.some((point, index) => point[0] !== mirrored[index][0] || point[1] !== mirrored[index][1])) {
    return {
      tone: 'miss',
      message:
        'A′B′C′ is not the reflection of ABC across the Y axis yet. Reflecting across the Y axis turns each point (x, y) into (−x, y).',
    };
  }

  return {
    tone: 'hit',
    message:
      'Correct! ABC is an isosceles right triangle in quadrant 1, and A′B′C′ is its reflection across the Y axis.',
  };
}

export default function TransformationsPracticeSet() {
  const [stored, setStored] = useLocalStorage(STORAGE_KEYS.practiceAnswers, emptyAnswers);
  const [result, setResult] = useState(null);

  const answers = withDefaults(stored);
  const range = TRANSFORM_RANGE;

  const updateExplanation = (value) => {
    setStored((prev) => ({ ...withDefaults(prev), explanation: value }));
  };

  const updateRelationship = (value) => {
    setStored((prev) => ({ ...withDefaults(prev), relationship: value }));
  };

  const updateCoordinate = (group, key, index, value) => {
    setResult(null);
    setStored((prev) => {
      const next = withDefaults(prev);
      const pair = [...next[group][key]];
      pair[index] = value;
      next[group][key] = pair;
      return next;
    });
  };

  const abc = readPoints(answers.abc);
  const image = readPoints(answers.image);
  const inRange = (point) =>
    point !== null && Math.abs(point[0]) <= range && Math.abs(point[1]) <= range;
  const plottedAbc = abc.map((point) => (inRange(point) ? point : null));
  const plottedImage = image.map((point) => (inRange(point) ? point : null));
  const correct = result?.tone === 'hit';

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
              30m Transformations <span className="brand__accent">Practice Set</span>
            </h1>
            <p>Three questions to work through at your own pace.</p>
          </div>
        </div>
      </header>

      <main id="main" className="main" tabIndex={-1}>
        <div className="practice-stack">
          <section className="practice-card" aria-labelledby="practice-q1">
            <div className="choice-card__head">
              <span className="choice-card__step">Question 1</span>
              <h2 id="practice-q1">Explain translation in your own words</h2>
            </div>
            <p className="practice-question">
              Write down how you would explain what a Translation is to your Grandmother.
            </p>
            <label className="practice-label" htmlFor="practice-explanation">
              Your explanation
            </label>
            <textarea
              id="practice-explanation"
              className="practice-textarea"
              rows="6"
              placeholder="A translation is like…"
              value={answers.explanation}
              onChange={(event) => updateExplanation(event.target.value)}
            />
            <p className="practice-note">Saved on this device as you type.</p>
          </section>

          <section className="practice-card" aria-labelledby="practice-q2">
            <div className="choice-card__head">
              <span className="choice-card__step">Question 2</span>
              <h2 id="practice-q2">What's the relationship between a translation and a transformation?</h2>
            </div>
            <p className="practice-question">
              Explain in your own words how a translation relates to a transformation. Which one
              is the broader idea, and which one is a specific example?
            </p>
            <label className="practice-label" htmlFor="practice-relationship">
              Your answer
            </label>
            <textarea
              id="practice-relationship"
              className="practice-textarea"
              rows="4"
              placeholder="A translation is a type of…"
              value={answers.relationship}
              onChange={(event) => updateRelationship(event.target.value)}
            />
            <p className="practice-note">Saved on this device as you type.</p>
          </section>

          <section className="practice-card" aria-labelledby="practice-q3">
            <div className="choice-card__head">
              <span className="choice-card__step">Question 3</span>
              <h2 id="practice-q3">Reflect an isosceles right triangle</h2>
            </div>
            <p className="practice-question">
              Draw an isosceles right triangle in quadrant 1 (+x, +y), write down the coordinates
              for A, B and C. Then, reflect the triangle across the Y axis and draw A′B′C′ and
              also write down the coordinates for A′, B′ and C′.
            </p>
            <p className="practice-note">
              Enter whole-number coordinates from {formatNumber(-range)} to {range}. The triangles
              are drawn on the grid as you type.
            </p>

            <div className="practice-workspace">
              <PracticePlane
                range={range}
                abc={plottedAbc}
                image={plottedImage}
                correct={correct}
              />

              <div className="practice-side">
                {GROUPS.map((group) => (
                  <fieldset key={group.id} className="practice-group">
                    <legend>{group.title}</legend>
                    {STORAGE_POINT_KEYS.map((key, index) => {
                      const label = group.labels[index];
                      const pair = answers[group.id][key];
                      return (
                        <div className="practice-point-row" key={key}>
                          <span className="practice-point-label" aria-hidden="true">
                            {label}
                          </span>
                          <span className="coord-form__paren" aria-hidden="true">
                            (
                          </span>
                          <input
                            type="text"
                            className="coord-form__input"
                            aria-label={`${label} x-coordinate`}
                            placeholder="x"
                            autoComplete="off"
                            spellCheck={false}
                            maxLength={3}
                            value={pair[0]}
                            onChange={(event) =>
                              updateCoordinate(group.id, key, 0, event.target.value)
                            }
                          />
                          <span className="coord-form__comma" aria-hidden="true">
                            ,
                          </span>
                          <input
                            type="text"
                            className="coord-form__input"
                            aria-label={`${label} y-coordinate`}
                            placeholder="y"
                            autoComplete="off"
                            spellCheck={false}
                            maxLength={3}
                            value={pair[1]}
                            onChange={(event) =>
                              updateCoordinate(group.id, key, 1, event.target.value)
                            }
                          />
                          <span className="coord-form__paren" aria-hidden="true">
                            )
                          </span>
                        </div>
                      );
                    })}
                  </fieldset>
                ))}

                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => setResult(checkWork(abc, image, range))}
                >
                  Check my work
                </button>

                {result && (
                  <p
                    className={`practice-feedback practice-feedback--${result.tone}`}
                    role="status"
                    aria-live="polite"
                  >
                    {result.message}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
