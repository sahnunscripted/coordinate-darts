// SPDX-License-Identifier: Apache-2.0

import BrandHeading from '../components/BrandHeading';
import CoordinateDarts from '../components/CoordinateDarts';
import AboutPanel from '../components/AboutPanel';
import TransformationWizard from '../components/TransformationWizard';
import TransformationsPracticeSet from '../components/TransformationsPracticeSet';
import {
  DartsThumbnail,
  PracticeThumbnail,
  TransformThumbnail,
} from '../components/GameThumbnails';
import { SHOW_ABOUT } from '../lib/constants';

// Add a game here once: the dashboard card, game route and shared header all
// come from this metadata. Games with their own tabs declare them here using
// ids prefixed with the game id.
export const GAME_REGISTRY = [
  {
    id: 'coordinate-darts',
    title: 'Coordinate Darts',
    heading: { lead: 'Coordinate', accent: 'Darts' },
    subtitle: 'Pop the balloons where the grid lines cross.',
    description:
      'Pop balloons by reading their coordinates on the grid. Every balloon sits on a grid intersection — type its ordered pair and throw a dart.',
    tags: ['Ordered pairs', '±5 and ±10 grids', 'Slow-motion darts'],
    cta: 'Play Coordinate Darts',
    logo: BrandHeading,
    thumbnail: DartsThumbnail,
    Component: CoordinateDarts,
    tabs: [
      { id: 'coordinate-darts-play', label: 'Play Coordinate Darts', path: '' },
      ...(SHOW_ABOUT
        ? [
            {
              id: 'coordinate-darts-about',
              label: 'About Coordinate Darts',
              path: 'about',
              Component: AboutPanel,
            },
          ]
        : []),
    ],
  },
  {
    id: 'transformation-wizard',
    title: 'Transformation Wizard',
    heading: { lead: 'Transformation', accent: 'Wizard' },
    subtitle: 'Transform the triangle onto the dashed outline.',
    description:
      'Match scalene triangles on the coordinate plane. Pick the transformation type, then the exact details, and watch the triangle transform onto the dashed outline.',
    tags: ['Reflection', 'Translation', 'Rotation', 'Dilation'],
    cta: 'Play Transformation Wizard',
    thumbnail: TransformThumbnail,
    Component: TransformationWizard,
  },
  {
    id: 'transformations-practice',
    title: '30m Transformations Practice Set',
    heading: { lead: '30m Transformations', accent: 'Practice Set' },
    subtitle: 'Three questions to work through at your own pace.',
    description:
      'A 30-minute practice set: explain translation in your own words, relate translation to transformation, then plot an isosceles right triangle in quadrant 1 and reflect it across the Y axis.',
    tags: ['Translation', 'Isosceles right triangles', 'Reflection'],
    cta: 'Start the practice set',
    thumbnail: PracticeThumbnail,
    Component: TransformationsPracticeSet,
  },
];
