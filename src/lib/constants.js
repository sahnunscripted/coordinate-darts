// SPDX-License-Identifier: Apache-2.0

export const POINTS_PER_POP = 10;

// Transformation Wizard awards the same points per solved puzzle.
export const TRANSFORM_POINTS = 10;

// The Games navigation tab is hidden for now. Set to true to show it again.
export const SHOW_GAMES_TAB = false;

// The app-wide About page and its navigation link are hidden for now.
// Set to true to show them again.
export const SHOW_ABOUT_PAGE = false;

// The Coordinate Darts game-specific About tab is hidden for now.
// Set to true to show it again.
export const SHOW_ABOUT = false;

// The two grid sizes. "Big squares" is the default and covers -5..5 on both
// axes (so each square is large); "Little squares" covers -10..10.
export const GRID_MODES = {
  big: {
    id: 'big',
    label: 'Big squares',
    hint: '±5',
    range: 5,
  },
  little: {
    id: 'little',
    label: 'Little squares',
    hint: '±10',
    range: 10,
  },
};

export const GRID_MODE_LIST = [GRID_MODES.big, GRID_MODES.little];
export const DEFAULT_MODE = 'big';

export const BALLOON_COLORS = [
  { name: 'rose', light: '#ffc2cd', base: '#ff5c7a', dark: '#c81e4a' },
  { name: 'amber', light: '#ffe8a3', base: '#ffb020', dark: '#c97a06' },
  { name: 'emerald', light: '#b9f6cf', base: '#34d67a', dark: '#128a4a' },
  { name: 'sky', light: '#b9deff', base: '#4aa8ff', dark: '#1c63c9' },
  { name: 'violet', light: '#e0c8ff', base: '#a274ff', dark: '#6934cc' },
  { name: 'pink', light: '#ffc6ea', base: '#f06cbc', dark: '#b02a80' },
];

export const STORAGE_KEYS = {
  mode: 'coordinate-darts:mode',
  muted: 'coordinate-darts:muted',
  score: 'coordinate-darts:score',
  highScore: 'coordinate-darts:high-score',
  hits: 'coordinate-darts:hits',
  misses: 'coordinate-darts:misses',
  streak: 'coordinate-darts:streak',
  transformMuted: 'transformation-wizard:muted',
  transformScore: 'transformation-wizard:score',
  transformHighScore: 'transformation-wizard:high-score',
  transformSolved: 'transformation-wizard:solved',
  transformMisses: 'transformation-wizard:misses',
  transformStreak: 'transformation-wizard:streak',
  practiceAnswers: 'practice-set:answers',
};
